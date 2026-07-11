import { renderHeaderComponent } from "./header-component.js";
import { renderUploadImageComponent } from "./upload-image-component.js";

export function renderAddPostPageComponent({ appEl, onAddPostClick }) {
  const render = () => {
    // @TODO: Реализовать страницу добавления поста

    let imageUrl = "";

    const appHtml = `
      <div class="page-container">
        <div class="form">
          <div class="header-container"></div>
          <div class="upload-image-container"></div>
          <input type="text" id="description-input" class="input" placeholder="Подпись к фото" />
        <button class="button" id="add-button">Добавить</button>
      </div>
    </div>
  `;

    appEl.innerHTML = appHtml;

    renderHeaderComponent({
      element: document.querySelector(".header-container"),
    });

    const uploadImageContainer = appEl.querySelector(".upload-image-container");
    if (uploadImageContainer) {
      renderUploadImageComponent({
        element: uploadImageContainer,
        onImageUrlChange(newImageUrl) {
          imageUrl = newImageUrl;
        },
        imgSize: 500,
      });
    }

    const descEl = document.getElementById("description-input");
    const addButtEl = document.getElementById("add-button");
    addButtEl.addEventListener("click", () => {
      onAddPostClick({
        description: descEl.value,
        imageUrl: imageUrl,
      });
    });
  };

  render();
}
