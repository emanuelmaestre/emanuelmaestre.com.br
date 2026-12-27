// Home: roda no <head>, antes de pintar. A abertura aparece ao entrar no site e ao recarregar.
// Não aparece em links para uma seção, ao voltar de página nem ao vir de outra página do próprio site.
(function () {
  var h = document.documentElement;
  h.classList.add("tem-js");
  try {
    var nav = performance.getEntriesByType("navigation")[0];
    var tipo = nav ? nav.type : "navigate";
    var interno = document.referrer.indexOf(location.origin + "/") === 0;
    if (!location.hash && (tipo === "reload" || (tipo !== "back_forward" && !interno))) h.classList.add("com-loader");
  } catch (e) {}
})();
