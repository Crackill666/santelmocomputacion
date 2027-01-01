const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { runInNewContext } = require("node:vm");

const read = file => readFileSync(join(__dirname, "..", file), "utf8");
const hours = "Lunes a viernes de 10 a 17 h, sin cita previa";

test("Inicio, Catálogo, Novedades y Contacto anuncian el mismo retiro", () => {
  const fields = { "[data-address]": {}, "[data-hours]": {}, a: {} };
  const banner = { querySelector: key => fields[key] };
  const contact = {};
  const document = { querySelector: key => ({
    "[data-pickup-info]": banner, "[data-contact-hours]": contact
  })[key] };
  const window = { document };
  for(const name of ["config", "checkout", "contacto"]){
    runInNewContext(read("assets/js/" + name + ".js"), { window, document });
  }
  assert.equal(fields["[data-hours]"].textContent, hours);
  assert.equal(contact.textContent, hours);
  assert.equal(fields["[data-address]"].textContent, "San Martín 50, piso 8, oficina 166, CABA");
  assert.equal(fields.a.href, window.STORE_CONFIG.googleMapsUrl);
  for(const page of ["index", "catalogo", "novedades", "contacto"]){
    const html = read(page + ".html");
    assert.match(html, /Solo retiro personal sin cargo/);
    assert.match(html, page === "contacto" ? /data-contact-hours/ : /data-pickup-info/);
    assert.doesNotMatch(html, /con cita previa|env[ií]os a todo el pa[ií]s/i);
  }
});

// Comprobante de la tienda anterior. Todos los datos y respuestas son locales.
async function receipt(deliveryMethod) {
  const window = { location: { search: "?order_id=ejemplo" } };
  let init;
  const fields = {
    "[data-shipping-wrap]": {style: {display: "none"}},
    "[data-pickup-wrap]": {style: {display: "none"}},
    "[data-pickup-showroom]": {},
    "[data-order-summary]": {}
  };
  const document = {
    querySelector: key => fields[key],
    addEventListener(event, callback) { if(event === "DOMContentLoaded") init = callback; }
  };
  runInNewContext(read("assets/js/config.js"), {window});
  const order = { id_pedido: "ejemplo", estado_pago: "pago_aprobado", deliveryMethod };
  runInNewContext(read("assets/js/checkout-success.js"), {
    window, document, URLSearchParams, fetch: async () => Response.json({ok:true, order})
  });
  await init();
  return {
    shipping: fields["[data-shipping-wrap]"].style.display,
    pickup: fields["[data-pickup-wrap]"].style.display,
    summary: fields["[data-order-summary]"].innerHTML,
    store: fields["[data-pickup-showroom]"].innerHTML
  };
}

test("el comprobante de retiro no pide domicilio ni muestra estados o cargos de envío", async () => {
  assert.match(read("checkout-success.html"), /data-shipping-wrap style="display:none;/);
  const result = await receipt("retail_pickup");
  assert.equal(result.shipping, "none");
  assert.equal(result.pickup, "block");
  assert.ok(result.store.includes(hours));
  assert.doesNotMatch(result.summary, /shipping|env[ií]o|domicilio/i);
});

test("se conserva el envío histórico y un método desconocido no se convierte en envío", async () => {
  const previous = await receipt("correo_argentino");
  assert.equal(previous.shipping, "block");
  assert.equal(previous.pickup, "none");
  assert.equal((await receipt(undefined)).shipping, "none");
});
