import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

export function renderImages(images) {
  return images
    .map((img) => {
      return `
      <li class="gallery-item">
        <a href="${img.largeImageURL}" class="gallery-link">
          <img src="${img.webformatURL}" alt="${img.tags}" />
        </a>

        <div class="info">
          <p><b>Likes:</b> ${img.likes}</p>
          <p><b>Views:</b> ${img.views}</p>
          <p><b>Comments:</b> ${img.comments}</p>
          <p><b>Downloads:</b> ${img.downloads}</p>
        </div>
      </li>
    `;
    })
    .join("");
}

export function initLightbox() {
  return new SimpleLightbox(".gallery-link", {
    captions: true,
    captionsData: "alt",
    captionDelay: 250,
  });
}
