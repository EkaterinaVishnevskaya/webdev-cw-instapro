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
    console.log(appHtml);

    appEl.innerHTML = appHtml;

    const uploadImageContainer = appEl.querySelector(".upload-image-container");
    if (uploadImageContainer) {
      renderUploadImageComponent({
        element: uploadImageContainer,
        onImageUrlChange(newImageUrl) {
          imageUrl = newImageUrl;
        },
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
