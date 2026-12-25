document.querySelectorAll("[data-current-year], #year").forEach(function (element) {
  element.textContent = new Date().getFullYear();
});
