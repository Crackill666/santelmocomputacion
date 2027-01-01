const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

process.env.NODE_ENV = "test";
process.env.APP_BASE_URL = "http://127.0.0.1";
process.env.MERCADO_PAGO_MODE = "mock";
process.env.MERCADO_PAGO_ACCESS_TOKEN = "";
process.env.MERCADO_PAGO_TEST_TOKEN_FORCE_MOCK = "true";
process.env.MERCADO_PAGO_FALLBACK_TO_MOCK = "true";
process.env.SHIPPING_PROVIDER = "mock";
process.env.CORREO_ARG_ENABLED = "false";
process.env.CORREO_ARG_API_KEY = "";
process.env.CORREO_ARGENTINO_API_TOKEN = "";
process.env.SHIPPING_FALLBACK_TO_MOCK = "true";
process.env.SHIPPING_AUTO_CREATE_ON_CUSTOMER_FORM = "false";
process.env.EMAIL_ENABLED = "false";
process.env.RESEND_API_KEY = "";
process.env.SMTP_USER = "";
process.env.SMTP_PASS = "";
process.env.FLOW_DIAGNOSTIC = "false";
process.env.ADMIN_TOKEN_REQUIRED = "true";
process.env.ADMIN_TOKEN = "stc-smoke-test-token";

const config = require("../server/config");
const { createOrder } = require("../server/models/orderModel");

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
const JSON_HEADERS = { "Content-Type": "application/json" };

let server;
let baseUrl = "";
let tempDir;
let store;

async function jsonRequest(route, options = {}){
  const method = options.method || "GET";
  const headers = {
    ...(options.headers || {}),
  };
  let body = options.body;

  if(body && typeof body === "object"){
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }

  const response = await fetch(`${baseUrl}${route}`, {
    method,
    headers,
    body,
  });
  const text = await response.text();
  let data = null;
  if(text){
    data = JSON.parse(text);
  }
  return { response, data };
}

test.before(async ()=>{
  // El almacén captura la ruta al importarse. Aislar los datos antes de
  // cargar la aplicación, sin leer ni restaurar los pedidos del negocio.
  tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "stc-smoke-"));
  config.ROOT_DIR = path.join(tempDir, "web");
  config.ORDERS_FILE = path.join(tempDir, "orders.json");
  config.LABELS_DIR = path.join(tempDir, "labels");
  const catalogDir = path.join(config.ROOT_DIR, "assets", "data");
  await fs.mkdir(catalogDir, { recursive: true });
  await fs.writeFile(path.join(catalogDir, "products.json"), JSON.stringify({
    products: [{ id: "smoke-pickup", name: "Producto Smoke Test", category: "Varios", price_usd: 10 }],
  }));
  assert.equal(config.MERCADO_PAGO_MODE, "mock");
  assert.equal(config.SHIPPING_PROVIDER, "mock");
  assert.ok(!require.cache[require.resolve("../server/data/ordersStore")]);
  store = require("../server/data/ordersStore");
  const email = require("../server/services/emailService");
  for(const method of ["sendOrderEmail", "sendAdminEmail", "sendOrderConfirmationEmail"]){
    test.mock.method(email, method, async ()=> ({ sent: false, reason: "mock" }));
  }

  const { createApp } = require("../server/app");
  const app = createApp();
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve, reject)=>{
    server.once("listening", resolve);
    server.once("error", reject);
  });

  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

test.after(async ()=>{
  if(server){
    await new Promise((resolve)=> server.close(resolve));
  }

  test.mock.restoreAll();
  if(tempDir && path.dirname(tempDir) === path.resolve(os.tmpdir()) && path.basename(tempDir).startsWith("stc-smoke-")){
    await fs.rm(tempDir, { recursive: true, force: true });
  }
});

function newPreference(delivery){
  return jsonRequest("/api/checkout/create-preference", {
    method: "POST",
    headers: JSON_HEADERS,
    body: {
      source: "smoke_test",
      product_id: "smoke-pickup",
      product_name: "Producto Smoke Test",
      category: "Varios",
      price_ars: 15000,
      ...delivery,
    },
  });
}

test("rechaza envíos, métodos ausentes o contradictorios y cargos de envío sin crear pedidos", async ()=>{
  const before = await store.listOrders();
  for(const delivery of [
    {}, { delivery_method: "correo_argentino", delivery_type: "homeDelivery" },
    { deliveryMethod: "correo_argentino" },
    { delivery_method: "retail_pickup", deliveryMethod: "correo_argentino" },
    { delivery_method: "retail_pickup", delivery_type: "agency" },
    { delivery_method: "retail_pickup", shipping_cost: 500 },
    { deliveryMethod: "retail_pickup", shippingCost: 500 },
  ]){
    const { response, data } = await newPreference(delivery);
    assert.equal(response.status, 400, JSON.stringify(delivery));
    assert.match(data.error, /retiro personal/i);
  }
  assert.deepEqual(await store.listOrders(), before);
});

test("crea una compra con retiro sin cargo y admite confirmar los datos de quien retira", async ()=>{
  const createPreference = await newPreference({ delivery_method: "retail_pickup", delivery_type: "homeDelivery" });
  assert.equal(createPreference.response.status, 200);
  assert.equal(createPreference.data.ok, true);
  assert.equal(typeof createPreference.data.checkout_url, "string");
  assert.equal(createPreference.data.mode, "mock");

  const orderId = createPreference.data.order_id;
  const accessToken = createPreference.data.access_token;
  assert.ok(orderId);
  assert.ok(accessToken);

  const order = await store.getOrderById(orderId);
  assert.equal(order.deliveryMethod, "retail_pickup");
  assert.equal(order.shippingCost, 0);
  assert.equal(order.total, 15000);
  const confirm = await confirmMockPayment(orderId, accessToken);
  assert.equal(confirm.response.status, 200);
  assert.equal(confirm.data.order.paymentStatus, "approved");
  const pickup = await jsonRequest(`/api/orders/${encodeURIComponent(orderId)}/pickup-contact`, {
    method: "POST",
    body: {
      access_token: accessToken, pickup_contact_name: "Cliente Prueba",
      pickup_contact_phone: "1100000000", pickup_contact_email: "retiro@example.test",
    },
  });
  assert.equal(pickup.response.status, 200);
  assert.equal(pickup.data.order.deliveryMethod, "retail_pickup");
  assert.equal(pickup.data.order.shippingCost, 0);
  assert.equal(pickup.data.order.total, 15000);
  assert.equal(pickup.data.shipment, null);
});

async function confirmMockPayment(orderId, accessToken){
  return jsonRequest("/api/checkout/confirm", {
    method: "POST",
    headers: JSON_HEADERS,
    body: {
      order_id: orderId,
      access_token: accessToken,
      payment_id: `SMOKE-PAY-${orderId}`,
      status: "approved",
    },
  });
}

test("conserva el flujo histórico de pedidos con envío, seguimiento y etiqueta", async ()=>{
  const historical = await store.createOrder(createOrder({
    item: { productId: "smoke-legacy", title: "Producto anterior", unitPrice: 15000, quantity: 1 },
    source: "smoke_test", subtotal: 15000, shippingCost: 5000,
    deliveryMethod: "correo_argentino", deliveryType: "homeDelivery",
  }));
  const orderId = historical.id;
  const accessToken = historical.accessToken;
  const confirm = await confirmMockPayment(orderId, accessToken);
  assert.equal(confirm.response.status, 200);
  assert.equal(confirm.data.ok, true);
  assert.equal(confirm.data.order.paymentStatus, "approved");
  assert.equal(confirm.data.order.deliveryMethod, "correo_argentino");
  assert.equal(confirm.data.order.shippingCost, 5000);

  const shipping = await jsonRequest(`/api/orders/${encodeURIComponent(orderId)}/shipping`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: {
      access_token: accessToken,
      deliveryType: "homeDelivery",
      receiverName: "Cliente Smoke",
      streetName: "San Martin",
      streetNumber: "50",
      cityName: "CABA",
      state: "Buenos Aires",
      zipCode: "1004",
      phone: "1140000000",
      cellphone: "1140000000",
      email: "smoke@example.com",
      observation: "Prueba automatizada",
    },
  });

  assert.equal(shipping.response.status, 200);
  assert.equal(shipping.data.ok, true);
  assert.equal(shipping.data.already_submitted, false);
  assert.equal(shipping.data.order.shippingStatus, "ready_to_create_shipment");

  const adminHeaders = {
    ...JSON_HEADERS,
    "x-admin-token": ADMIN_TOKEN,
  };

  const createShipment = await jsonRequest(
    `/api/admin/orders/${encodeURIComponent(orderId)}/create-shipment`,
    {
      method: "POST",
      headers: adminHeaders,
      body: { force: false },
    }
  );

  assert.equal(createShipment.response.status, 200);
  assert.equal(createShipment.data.ok, true);
  assert.equal(createShipment.data.shipment.success, true);
  assert.match(createShipment.data.shipment.trackingNumber, /^TRK-/);

  const createLabel = await jsonRequest(`/api/admin/orders/${encodeURIComponent(orderId)}/label`, {
    method: "POST",
    headers: adminHeaders,
    body: { force: false },
  });

  assert.equal(createLabel.response.status, 200);
  assert.equal(createLabel.data.ok, true);
  assert.equal(createLabel.data.label.success, true);
  assert.equal(typeof createLabel.data.label.labelPath, "string");
  assert.ok(createLabel.data.label.labelPath.length > 0);

  const downloadLabel = await fetch(
    `${baseUrl}/api/admin/orders/${encodeURIComponent(orderId)}/label`,
    { headers: { "x-admin-token": ADMIN_TOKEN } }
  );
  assert.equal(downloadLabel.status, 200);
  const fileBuffer = Buffer.from(await downloadLabel.arrayBuffer());
  assert.ok(fileBuffer.length > 0);

  const adminList = await jsonRequest(`/api/admin/orders?order_id=${encodeURIComponent(orderId)}`, {
    method: "GET",
    headers: { "x-admin-token": ADMIN_TOKEN },
  });

  assert.equal(adminList.response.status, 200);
  assert.equal(adminList.data.ok, true);
  assert.ok(adminList.data.total >= 1);
  assert.ok(
    adminList.data.orders.some((order)=> String(order.id || order.id_pedido) === String(orderId))
  );
});
