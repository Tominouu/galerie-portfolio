const grid = document.getElementById("grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

fetch("images.json")
  .then(res => res.json())
  .then(images => {
    images.forEach(({ src, title }) => {
      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.src = src;
      img.alt = title;
      img.loading = "lazy";

      card.appendChild(img);
      grid.appendChild(card);

      card.onclick = () => {
        lightboxImg.src = src;
        lightbox.classList.add("show");
      };
    });
  });

lightbox.onclick = () => {
  lightbox.classList.remove("show");
};
