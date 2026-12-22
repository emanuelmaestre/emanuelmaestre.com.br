// Home: roda no <head>, antes de pintar. A abertura aparece uma vez por visita e nunca em links para uma seção.
(function () {
  var h = document.documentElement;
  h.classList.add("tem-js");
  try {
    if (!location.hash && !sessionStorage.getItem("abertura")) h.classList.add("com-loader");
    sessionStorage.setItem("abertura", "1");
  } catch (e) {}
})();
