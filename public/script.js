const gallery = document.getElementById("gallery");
const viewer = document.getElementById("viewer");
const viewerImg = viewer.querySelector("img");

fetch("images.json")
  .then(r => r.json())
  .then(images => {
    images.forEach(img => {
      const div = document.createElement("div");
      div.className = "photo";

      const image = document.createElement("img");
      image.src = img.src;
      image.loading = "lazy";

      div.appendChild(image);
      gallery.appendChild(div);

      div.onclick = () => {
        viewerImg.src = img.src;
        viewer.classList.add("show");
      };
    });
  });

viewer.onclick = () => viewer.classList.remove("show");
