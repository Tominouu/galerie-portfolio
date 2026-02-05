const gallery = document.getElementById("gallery");
const loader = document.getElementById("loader");
const emptyState = document.getElementById("emptyState");
const photoCount = document.getElementById("photoCount");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const themeToggle = document.getElementById("themeToggle");
const themeLabel = themeToggle.querySelector(".toggle-label");

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

const setTheme = (isDark) => {
  document.body.classList.toggle("dark", isDark);
  themeLabel.textContent = isDark ? "Dark" : "Light";
  localStorage.setItem("theme", isDark ? "dark" : "light");
};

const initTheme = () => {
  const saved = localStorage.getItem("theme");
  if (saved) {
    setTheme(saved === "dark");
    return;
  }
  setTheme(prefersDark.matches);
};

const showLoader = (show) => {
  loader.classList.toggle("active", show);
  loader.setAttribute("aria-hidden", String(!show));
};

const openLightbox = (src, title) => {
  lightboxImg.src = src;
  lightboxImg.alt = title || "Photo";
  lightboxCaption.textContent = title || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
};

const closeLightbox = () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
};

const buildCard = (item, index) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.animationDelay = `${index * 90}ms`;

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = item.title || "Photo";
  img.loading = "lazy";

  const overlay = document.createElement("div");
  overlay.className = "card-overlay";

  const title = document.createElement("div");
  title.className = "card-title";
  title.textContent = item.title || "";

  const action = document.createElement("div");
  action.className = "card-action";
  action.innerHTML = "➜";

  overlay.appendChild(title);
  overlay.appendChild(action);
  card.appendChild(img);
  card.appendChild(overlay);

  card.addEventListener("click", () => openLightbox(item.src, item.title));

  return card;
};

const loadGallery = async () => {
  showLoader(true);

  try {
    const response = await fetch("images.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("images.json not found");
    }
    const data = await response.json();
    const items = Array.isArray(data) ? data : data.items;

    gallery.innerHTML = "";

    if (!items || items.length === 0) {
      emptyState.hidden = false;
      photoCount.textContent = "0";
      return;
    }

    emptyState.hidden = true;
    photoCount.textContent = String(items.length);

    const fragment = document.createDocumentFragment();
    items.forEach((item, index) => {
      fragment.appendChild(buildCard(item, index));
    });
    gallery.appendChild(fragment);
  } catch (error) {
    emptyState.hidden = false;
    emptyState.innerHTML =
      "<p>Impossible de charger images.json.</p><p>Lancez un petit serveur local.</p>";
    photoCount.textContent = "0";
  } finally {
    showLoader(false);
  }
};

const initEvents = () => {
  themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    setTheme(isDark);
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  prefersDark.addEventListener("change", (event) => {
    const saved = localStorage.getItem("theme");
    if (!saved) {
      setTheme(event.matches);
    }
  });
};

initTheme();
initEvents();
loadGallery();
