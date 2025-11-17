import { fetchImages } from "./js/pixabay-api.js";
import { renderImages, initLightbox } from "./js/render-functions.js";

import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector("#search-form");
const gallery = document.querySelector("#gallery");
const loader = document.querySelector("#loader");
const loadMoreBtn = document.querySelector("#load-more");

let query = "";
let page = 1;
const perPage = 15;

let totalHits = 0;
let lightbox = null;

// ------------------- SUBMIT FORM -------------------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  query = e.target.query.value.trim();

  if (!query) {
    iziToast.error({
      message: "Enter search query!",
      position: "topRight",
    });
    return;
  }

  gallery.innerHTML = "";
  page = 1;
  loadMoreBtn.classList.add("hidden");
  loader.classList.remove("hidden");

  try {
    const data = await fetchImages(query, page, perPage);
    totalHits = data.totalHits;

    if (data.hits.length === 0) {
      iziToast.warning({
        message: "No results, try different search!",
        position: "topRight",
      });
      return;
    }

    gallery.insertAdjacentHTML("beforeend", renderImages(data.hits));

    if (lightbox) lightbox.destroy();
    lightbox = initLightbox();

    if (data.hits.length === perPage) {
      loadMoreBtn.classList.remove("hidden");
    }

  } catch (err) {
    iziToast.error({
      message: "Server error, try again!",
      position: "topRight",
    });
  } finally {
    loader.classList.add("hidden");
  }
});

// ------------------- LOAD MORE -------------------
loadMoreBtn.addEventListener("click", async () => {
  page += 1;
  loader.classList.remove("hidden");
  loadMoreBtn.classList.add("hidden");

  try {
    const data = await fetchImages(query, page, perPage);

    gallery.insertAdjacentHTML("beforeend", renderImages(data.hits));

    lightbox.refresh();

    smoothScroll();

    if (page * perPage >= totalHits) {
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
        position: "topRight",
      });
      loadMoreBtn.classList.add("hidden");
    } else {
      loadMoreBtn.classList.remove("hidden");
    }

  } catch (err) {
    iziToast.error({
      message: "Server error, try again!",
      position: "topRight",
    });
  } finally {
    loader.classList.add("hidden");
  }
});

// ------------------- SMOOTH SCROLL -------------------
function smoothScroll() {
  const card = gallery.firstElementChild.getBoundingClientRect();
  window.scrollBy({
    top: card.height * 2,
    behavior: "smooth",
  });
}
