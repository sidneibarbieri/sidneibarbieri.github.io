// A raiz detecta o idioma. Links diretos para /pt/ sempre abrem em português.
// A troca feita no seletor fica guardada e passa a valer sobre o idioma do navegador.
(function () {
  var seletor = document.querySelector("a[data-idioma]");
  var CHAVE = "idioma";

  function guardar(idioma) {
    try { localStorage.setItem(CHAVE, idioma); } catch (bloqueado) { /* sem armazenamento, vale o navegador */ }
  }

  function escolhido() {
    try { return localStorage.getItem(CHAVE); } catch (bloqueado) { return null; }
  }

  if (!seletor) return;
  seletor.addEventListener("click", function () { guardar(seletor.dataset.idioma); });
  if (/bot|crawl|spider|slurp/i.test(navigator.userAgent)) return;

  var doNavegador = (navigator.language || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  if (seletor.dataset.idioma === "pt" && (escolhido() || doNavegador) === "pt") {
    location.replace(seletor.href + location.hash);
    return;
  }
  if (seletor.hasAttribute("data-preservar-secao")) {
    var links = document.querySelectorAll('nav a[href^="#"]');
    function sincronizarSecao() {
      seletor.hash = location.hash;
      links.forEach(function (link) {
        if (link.hash === location.hash) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    sincronizarSecao();
    window.addEventListener("hashchange", sincronizarSecao);
  }
})();
