const lightBox = document.querySelector("#lightbox");

const lightBoxImg = document.querySelector("#lightbox img");

lightBox?.addEventListener("click", () => lightBox.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightBoxImg.src = evt.target.dataset.fullImg;
  lightBoxImg.alt = evt.target.alt;
  lightBox.showModal();
});

const carrousel = document.querySelector("#carrousel");

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-carte]")) return;
  carrousel.dataset.carte = evt.target.dataset.carte;
});
