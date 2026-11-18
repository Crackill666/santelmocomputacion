const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const code = fs.readFileSync(require.resolve("../assets/js/currency.js"), "utf8");
const quote = {
  currency: "USD", origin: "BNA", buy: 1530, sell: 1580,
  updatedAt: "2026-11-18T11:05:00-03:00",
  lastScrapedAt: "2026-11-18T14:55:00-03:00",
};

function setup(responses){
  const calls = [];
  let refresh;
  const window = {};
  vm.runInNewContext(code, {
    window, AbortController, setTimeout, clearTimeout,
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
  ]){
    const app = setup([data]);
    app.currency.startAutoRefresh();
    await settle();
    assert.equal(app.currency.getState().rate, null);
    assert.equal(app.currency.usdToArs(10), null);
    assert.ok(app.currency.getState().error);
  }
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
