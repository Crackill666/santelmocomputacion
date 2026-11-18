(function(){
  const topbar = document.querySelector(".topbar");
  if(!topbar) return;

  function updateScrollState(){
    topbar.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", updateScrollState, { passive:true });
  window.addEventListener("pageshow", updateScrollState);
  updateScrollState();
})();
