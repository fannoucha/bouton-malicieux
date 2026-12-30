const liberer = document.querySelector(".restart");
function recommencer() {
    essais = 0;
     window.location.href = "index.html";
}
liberer.addEventListener("click", recommencer);