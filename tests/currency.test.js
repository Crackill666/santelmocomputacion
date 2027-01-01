const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const code = fs.readFileSync(require.resolve("../assets/js/currency.js"), "utf8");
const quote = {
  currency: "USD", origin: "BNA", buy: 1530, sell: 1580,
  updatedAt: new Date(Date.now()-4*3600000).toISOString(),
  lastScrapedAt: new Date().toISOString(),
};

function setup(responses){
  const calls = [];
  let refresh;
  const window = {};
  vm.runInNewContext(code, {
    window, Date, AbortController, setTimeout, clearTimeout,
    setInterval(fn){ refresh = fn; return 1; },
    async fetch(url, options){
      calls.push({ url, options });
      const response = responses.shift();
      if(response instanceof Error) throw response;
      return { ok: true, json: async()=> response };
    },
  });
  const classes = new Set();
  const el = {
    style: {}, title: "",
    classList: {
      add: name=> classes.add(name),
      toggle(name, enabled){ enabled ? classes.add(name) : classes.delete(name); },
    },
  };
  const textEl = {};
  window.Currency.mountBadge({ el, textEl });
  return { currency: window.Currency, calls, refresh: ()=> refresh(), classes, el, textEl };
}

const settle = ()=> new Promise(resolve=> setImmediate(resolve));

test("usa la venta de BNA y la misma tasa para convertir los productos", async()=>{
  const app = setup([quote]);
  app.currency.startAutoRefresh();
  await settle();
  assert.equal(app.calls[0].url, "https://monedapi.ar/api/v2/usd/bna");
  assert.equal(app.currency.getState().rate, 1580);
  assert.equal(app.currency.usdToArs(11.35), 17933);
  assert.equal(app.currency.usdToArs(12.6), 19908);
  assert.equal(app.currency.getState().updatedAt, Date.parse(quote.lastScrapedAt));
  assert.match(app.textEl.textContent, /BNA: \$ 1\.580,00/);
  assert.equal(app.classes.has("is-error"), false);
});

test("rechaza cotizaciones invalidas o de otro origen", async()=>{
  for(const data of [
    {...quote, sell: 0}, {...quote, sell: -1}, {...quote, sell: "invalido"},
    {...quote, origin: "OFICIAL"}, {...quote, currency: "EUR"},
    {...quote, sell: undefined}, {...quote, lastScrapedAt: "invalido"},
    {...quote, sell: "1420.505"}, {...quote, sell: true},
    {...quote, lastScrapedAt: new Date(Date.now()-8*86400000).toISOString()},
    {...quote, lastScrapedAt: new Date(Date.now()+2*3600000).toISOString()},
  ]){
    const app = setup([data]);
    app.currency.startAutoRefresh();
    await settle();
    assert.equal(app.currency.getState().rate, null);
    assert.equal(app.currency.usdToArs(10), null);
    assert.ok(app.currency.getState().error);
  }
});

test("si la cotización vence durante un corte se deja de mostrar el precio en pesos", async t=>{
  const app=setup([quote,new Error("Sin red")]);
  app.currency.startAutoRefresh();
  await settle();
  assert.equal(app.currency.getState().rate,1580);
  const later=Date.now()+8*86400000;
  t.mock.method(Date,"now",()=>later);
  await app.refresh();
  assert.equal(app.currency.getState().rate,null);
  assert.equal(app.currency.usdToArs(11.35),null);
  assert.match(app.textEl.textContent,/BNA: —/);
});

test("una falla inicial no inventa una cotizacion", async()=>{
  const app = setup([new Error("Sin conexion")]);
  app.currency.startAutoRefresh();
  await settle();
  assert.equal(app.currency.getState().rate, null);
  assert.match(app.el.title, /No se pudo consultar/);
});

test("conserva la ultima cotizacion ante una falla y se recupera", async()=>{
  const app = setup([quote, new Error("Sin conexion"), {...quote, sell: 1590}]);
  app.currency.startAutoRefresh();
  await settle();
  await app.refresh();
  assert.equal(app.currency.getState().rate, 1580);
  assert.equal(app.classes.has("is-error"), true);
  assert.match(app.el.title, /No se pudo actualizar/);
  await app.refresh();
  assert.equal(app.currency.getState().rate, 1590);
  assert.equal(app.currency.getState().error, null);
  assert.equal(app.classes.has("is-error"), false);
});
