(function(){
  const pickupInfo = window.document?.querySelector("[data-pickup-info]");
  if(pickupInfo){
    const {pickupShowroom, googleMapsUrl} = window.STORE_CONFIG;
    pickupInfo.querySelector("[data-address]").textContent = pickupShowroom.address + ", CABA";
    pickupInfo.querySelector("[data-hours]").textContent = pickupShowroom.hours;
    pickupInfo.querySelector("a").href = googleMapsUrl;
  }

  function bindActions(product, whatsapp){
    if(!whatsapp) return;
    whatsapp.textContent = window.StoreData.hasStock(product) ? "Comprar por WhatsApp" : "Consultar por WhatsApp";
  }
  window.Checkout = { bindActions };
})();
