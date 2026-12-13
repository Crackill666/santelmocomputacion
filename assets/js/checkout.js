(function(){
  // Gestión y el regreso del pago comparten origen y almacenamiento de pestaña.
  // Unificar antes de abrir el formulario, sin transportar datos del pedido.
  if(window.STORE_CONFIG?.onlineCheckout === true && window.STORE_CONFIG.syncStock === true &&
     window.location?.origin === "https://www.santelmocomputacion.com.ar"){
    const destination = new URL(window.location.href);
    destination.hostname = "santelmocomputacion.com.ar";
    window.location.replace(destination.href);
    return;
  }

  const live = window.location?.origin === "https://santelmocomputacion.com.ar";
  const ars = new Intl.NumberFormat("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = cents => "ARS " + ars.format(cents / 100);

  // El catálogo y el formulario muestran los mismos datos antes de pedir el contacto.
  const pickupInfo = window.document?.querySelector("[data-pickup-info]");
  if(pickupInfo){
    const {pickupShowroom, googleMapsUrl} = window.STORE_CONFIG;
    pickupInfo.querySelector("[data-address]").textContent = pickupShowroom.address + ", CABA";
    pickupInfo.querySelector("[data-hours]").textContent = pickupShowroom.hours;
    pickupInfo.querySelector("a").href = googleMapsUrl;
  }

  function paymentUrl(value){
    const redirect = /^https:\/\/www\.mercadopago\.com\.ar\/checkout\/v1\/redirect\/?\?order_id=(?:ORDTST|ORD)[A-Z0-9]{26}(?:&pref_id=[A-Za-z0-9_-]{1,128})?$/;
    if(typeof value !== "string" || !redirect.test(value) || (live && value.includes("order_id=ORDTST"))){
      throw new Error("Enlace de pago inválido.");
    }
    return value;
  }

  async function request(action, payload){
    const response = await fetch("/sistemaGestion/api/checkout/" + action, {
      method: "POST", mode: "same-origin", credentials: "omit", redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)
    });
    const data = await response.json();
    if(!response.ok){
      const error = new Error(data.error);
      error.notice = data.error;
      error.quote = data.quote;
      error.code = data.code;
      error.validation = response.status === 400;
      throw error;
    }
    return data;
  }

  async function requestPayment(operation_id){
    const result = await request("payment", {operation_id});
    return result.paid === true ? null : paymentUrl(result.checkout_url);
  }

  function bindActions(product, whatsapp){
    if(!whatsapp) return;
    const available = window.StoreData.hasStock(product);
    const cfg = window.STORE_CONFIG;
    if(cfg?.onlineCheckout !== true || cfg.syncStock !== true){
      whatsapp.textContent = available ? "Comprar por WhatsApp" : "Consultar por WhatsApp";
      return;
    }
    const buy = document.createElement("button");
    buy.type = "button";
    buy.className = "btn whatsapp btn-comprar";
    buy.setAttribute("data-buy-future", "");
    buy.textContent = "Comprar ahora";
    buy.disabled = !available;
    buy.addEventListener("click", () => start(product));
    whatsapp.after(buy);
  }

  function start(product){
    if(window.STORE_CONFIG?.onlineCheckout === false) return;
    if(document.querySelector("dialog.compra")) return;
    const sku = product.id;
    // Conservar el valor visible al abrir el pedido, aunque se actualice el catálogo de fondo.
    const shown = window.Currency?.usdToArs?.(Number(product.price_usd));
    const catalogCents = Number.isFinite(shown) ? Math.round(shown * 100) : null;
    const store = window.STORE_CONFIG.pickupShowroom;
    const dialog = document.createElement("dialog");
    dialog.className = "compra";
    dialog.setAttribute("aria-labelledby", "compra-titulo");
    dialog.innerHTML = `
      <header>
        <h2 id="compra-titulo">Tu pedido</h2>
        <button type="button" data-close aria-label="Cerrar pedido" autofocus>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </header>
      <div class="compra-producto">
        <img alt="" width="62" height="62">
        <div><strong data-name></strong><span data-unit></span></div>
        <div class="compra-cantidad" role="group" aria-label="Cantidad" hidden>
          <button type="button" aria-label="Restar una unidad" data-minus>−</button>
          <output aria-label="Unidades">1</output>
          <button type="button" aria-label="Sumar una unidad" data-plus>+</button>
        </div>
      </div>
      <div class="compra-local">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>
        </svg>
        <div><strong>Solo retiro personal</strong> <span>Sin cargo</span>
          <p data-address></p><p data-hours></p>
        </div>
      </div>
      <p role="status">Consultando precio y disponibilidad…</p>
      <button class="compra-accion" type="button" data-retry hidden>Volver a intentar</button>
      <div class="compra-prueba" hidden>
        <strong>Prueba de Mercado Pago</strong>
        <p>Usá solo datos y cuentas de prueba. No se usa dinero real.</p>
      </div>
      <form method="post" hidden>
        <fieldset>
          <legend>Datos de contacto</legend>
          <label>Nombre y apellido
            <input name="customer" autocomplete="name" required maxlength="120">
          </label>
          <label>Correo electrónico
            <input name="email" type="email" autocomplete="email" required maxlength="254">
          </label>
          <label>Teléfono con código de área
            <input name="phone" type="tel" autocomplete="tel" required maxlength="40">
          </label>
        </fieldset>
        <div class="compra-total"><span>Total</span><strong aria-live="polite"></strong></div>
        <p role="alert" hidden></p>
        <button class="compra-accion" type="submit">Confirmar pedido</button>
        <p class="compra-nota">El pago queda pendiente. En este paso no se realiza ningún cobro.</p>
      </form>
      <section class="compra-recibo" hidden>
        <div class="compra-total"><strong data-number></strong><strong data-total></strong></div>
        <p data-payment-status aria-live="polite">Pago pendiente</p>
        <p data-reminder>Guardá el número de tu pedido. El retiro se habilita cuando se confirma el pago.</p>
        <p data-payment-error role="alert" hidden></p>
        <button type="button" class="compra-accion compra-mp" hidden>
          <span>Pagar con Mercado Pago</span><strong>PRUEBA</strong>
        </button>
        <button type="button" class="compra-accion" data-done>Listo</button>
      </section>`;

    const $ = selector => dialog.querySelector(selector);
    const close = $("[data-close]");
    const retry = $("[data-retry]");
    const status = $("[role=status]");
    const warning = $("[role=alert]");
    const quantityBox = $(".compra-cantidad");
    const minus = $("[data-minus]");
    const plus = $("[data-plus]");
    const form = $("form");
    const submit = $("button[type=submit]");
    const receipt = $(".compra-recibo");
    const testNotice = $(".compra-prueba");
    const pay = $(".compra-mp");
    const payLabel = $(".compra-mp span");
    const payError = $("[data-payment-error]");
    const done = $("[data-done]");
    let quote;
    let quantity = 1;
    let saving = false;
    let reservationMinutes;
    let invalidContact = false;
    // Mantener el identificador si se pierde la respuesta al enviar el pedido.
    const operation = crypto.randomUUID();

    $("[data-name]").textContent = product.name;
    $("img").src = product.images?.[0] || "./assets/img/placeholder.jpg";
    $("[data-address]").textContent = store.address + ", CABA";
    $("[data-hours]").textContent = store.hours;

    function render(){
      $("[data-name]").textContent = quote.name;
      $("[data-unit]").textContent = money(quote.unit_cents) + " c/u";
      quantity = Math.min(quote.max_quantity, Math.max(1, quantity));
      $("output").textContent = quantity;
      minus.disabled = saving || quantity <= 1;
      plus.disabled = saving || quantity >= quote.max_quantity;
      $(".compra-total strong").textContent = money(quantity * quote.unit_cents);
    }

    function warnChange(previous, message){
      invalidContact = false;
      warning.textContent = previous && previous !== quote.unit_cents
        ? "El precio por unidad cambió de " + money(previous) + " a " + money(quote.unit_cents) +
          ". Revisá el total antes de confirmar."
        : message;
      warning.hidden = !warning.textContent;
    }

    async function load(){
      retry.hidden = true;
      status.textContent = "Consultando precio y disponibilidad…";
      try{
        const previous = quote?.unit_cents ?? catalogCents;
        quote = await request("quote", { sku });
        reservationMinutes = quote.reservation_minutes;
        if(quote.mercadopago_test === true){
          testNotice.hidden = false;
          for(const input of form.querySelectorAll("input")) input.autocomplete = "off";
        }
        warnChange(previous, "");
        render();
        quantityBox.hidden = false;
        status.hidden = true;
        form.hidden = false;
      }catch(err){
        status.textContent = err.notice || "No pudimos consultar el precio. Volvé a intentar o consultanos por WhatsApp.";
        retry.hidden = false;
      }
    }

    minus.onclick = () => { quantity--; render(); };
    plus.onclick = () => { quantity++; render(); };
    retry.onclick = load;
    close.onclick = done.onclick = () => dialog.close();
    dialog.addEventListener("keydown", e => {
      if(e.key === "Escape") e.stopPropagation();
    });
    dialog.addEventListener("cancel", e => { if(saving) e.preventDefault(); });
    dialog.addEventListener("close", () => {
      window.removeEventListener("pageshow", restorePayment);
      dialog.remove();
    });

    function restorePayment(){
      saving = pay.disabled = close.disabled = done.disabled = false;
      payLabel.textContent = "Pagar con Mercado Pago";
    }

    async function startPayment(order){
      if(saving || pay.hidden) return;
      saving = pay.disabled = close.disabled = done.disabled = true;
      payLabel.textContent = "Abriendo Mercado Pago…";
      payError.hidden = true;
      let saved = false;
      try{
        sessionStorage.setItem(live ? "stc_mp_store" : "stc_mp_test", JSON.stringify({
          operation_id: operation, number: order.number, total_cents: order.total_cents
        }));
        saved = true;
        const link = await requestPayment(operation);
        if(link === null){
          restorePayment();
          pay.hidden = true;
          $("[data-payment-status]").textContent = live ? "Pago aprobado" : "Pago de prueba registrado";
          $("[data-reminder]").textContent = live ? "Tu pedido ya figura como abonado." : "El pedido de prueba ya figura como abonado.";
          done.textContent = "Listo";
          done.focus();
          return;
        }
        window.location.assign(link);
      }catch(err){
        restorePayment();
        if(err.code === "reservation_expired"){
          pay.hidden = true;
          $("[data-payment-status]").textContent = "Reserva vencida";
          $("[data-reminder]").textContent = err.notice;
          done.textContent = "Volver al catálogo";
          done.focus();
          return;
        }
        payLabel.textContent = "Reintentar pago";
        payError.textContent = err.notice || (saved
          ? "No pudimos abrir Mercado Pago. El pedido sigue registrado. Podés reintentar con el mismo número."
          : "El pedido sigue registrado. Habilitá el almacenamiento de este sitio en tu navegador y volvé a intentar.");
        payError.hidden = false;
        pay.focus();
      }
    }

    form.addEventListener("input", () => {
      if(invalidContact) warning.hidden = true;
    });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if(saving || !quote || form.hidden) return;
      const payload = {
        operation_id: operation, sku, quantity, expected_unit_cents: quote.unit_cents,
        customer: form.elements.customer.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim()
      };
      warning.hidden = true;
      saving = close.disabled = submit.disabled = $("fieldset").disabled = true;
      submit.textContent = "Registrando pedido…";
      render();
      try{
        const order = await request("order", payload);
        if(order.total_cents !== payload.quantity * payload.expected_unit_cents){
          const mismatch = new Error("Total distinto al confirmado");
          mismatch.notice = "El total registrado difiere del que confirmaste. No se inició el pago. Consultanos por WhatsApp.";
          throw mismatch;
        }
        form.hidden = quantityBox.hidden = true;
        form.reset();
        $("#compra-titulo").textContent = "Pedido registrado";
        $("[data-unit]").textContent = quantity === 1 ? "1 unidad" : quantity + " unidades";
        $("[data-number]").textContent = order.number;
        $("[data-total]").textContent = money(order.total_cents);
        if(live ? order.mercadopago === true && quote.mercadopago === true : order.mercadopago_test === true){
          pay.hidden = false;
          testNotice.hidden = live;
          $(".compra-mp strong").hidden = live;
          $("[data-reminder]").textContent = Number.isInteger(reservationMinutes)
            ? "Guardá el número del pedido. Tenés " + reservationMinutes + " minutos desde la confirmación para iniciar el pago."
            : "Guardá el número del pedido antes de continuar.";
          done.textContent = "Cerrar";
          pay.onclick = () => startPayment(order);
          window.addEventListener("pageshow", restorePayment);
        }
        receipt.hidden = false;
        dialog.scrollTop = 0;
        (pay.hidden ? done : pay).focus();
      }catch(err){
        invalidContact = err.validation;
        if(err.code === "sold_out"){
          form.hidden = quantityBox.hidden = true;
          status.textContent = err.notice;
          status.hidden = retry.hidden = false;
          retry.focus();
          return;
        }
        if(err.quote){
          quote = err.quote;
          warnChange(payload.expected_unit_cents, err.notice);
        }else{
          warning.textContent = err.notice || "No pudimos verificar el pedido. Volvé a confirmar con los mismos datos.";
          warning.hidden = false;
        }
      }finally{
        saving = close.disabled = submit.disabled = $("fieldset").disabled = false;
        submit.textContent = "Confirmar pedido";
        if(!form.hidden) render();
      }
    });
    document.body.appendChild(dialog);
    dialog.showModal();
    load();
  }

  window.Checkout = { bindActions, start, testPayment: requestPayment };
})();
