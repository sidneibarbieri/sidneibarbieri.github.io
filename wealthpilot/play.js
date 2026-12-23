// Sem este arquivo, os vídeos continuam com os controles do navegador.
document.querySelectorAll(".film").forEach(function (film) {
  var video = film.querySelector("video");
  var button = film.querySelector(".play");
  video.controls = false;
  button.hidden = false;
  button.addEventListener("click", function () {
    button.hidden = true;
    video.controls = true;
    video.focus();
    video.play();
  });
});
