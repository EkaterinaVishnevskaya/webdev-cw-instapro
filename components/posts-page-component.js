import { USER_POSTS_PAGE } from "../routes.js";
import { renderHeaderComponent } from "./header-component.js";
import { posts, goToPage, getToken } from "../index.js";
import { like, dislike } from "../api.js";
import { formatDistanceToNow } from "../node_modules/date-fns/formatDistanceToNow.js";
import { ru } from "../node_modules/date-fns/locale/ru.js";

export function renderPostsPageComponent({ appEl }) {
  // @TODO: реализовать рендер постов из api
  console.log("Актуальный список постов:", posts);

  let postsHtml = posts
    .map((post) => {
      return `<li class="post">
                    <div class="post-header" data-user-id="${post.user.id}">
                        <img src="${post.user.imageUrl}" class="post-header__user-image">
                        <p class="post-header__user-name">${post.user.name}</p>
                    </div>
                    <div class="post-image-container">
                      <img class="post-image" src="${post.imageUrl}">
                    </div>
                    <div class="post-likes">
                      <button data-post-id="${post.id}" class="like-button ${post.isLiked ? "liked" : "not-liked"}">
                        <img src="./assets/images/${post.isLiked ? "like-active.svg" : "like-not-active.svg"}">
                      </button>
                      <p class="post-likes-text">
                        Нравится: <strong>${post.likes.length}</strong>
                      </p>
                    </div>
                    <p class="post-text">
                      <span class="user-name">${post.user.name}</span>
                      ${post.description}
                    </p>
                    <p class="post-date">
                      ${formatDistanceToNow(post.createdAt, { includeSeconds: true, locale: ru })} назад
                    </p>
                  </li>`;
    })
    .join("\n");
  /**
   * @TODO: чтобы отформатировать дату создания поста в виде "19 минут назад"
   * можно использовать https://date-fns.org/v2.29.3/docs/formatDistanceToNow˝
   */
  const appHtml = `
              <div class="page-container">
                <div class="header-container"></div>
                <ul class="posts">
                  ${postsHtml}
                </ul>
              </div>`;

  appEl.innerHTML = appHtml;

  renderHeaderComponent({
    element: document.querySelector(".header-container"),
  });

  for (let userEl of document.querySelectorAll(".post-header")) {
    userEl.addEventListener("click", () => {
      goToPage(USER_POSTS_PAGE, {
        userId: userEl.dataset.userId,
      });
    });
  }

  for (let likeEl of document.querySelectorAll(".like-button")) {
    likeEl.addEventListener("click", async () => {
      if (likeEl.classList.contains("not-liked")) {
        let post = await like({ token: getToken(), postId: likeEl.dataset.postId });
        let index = posts.findIndex((curr) => {return curr.id == post.post.id});
        posts[index] = post.post;
        likeEl.classList.remove("not-liked");
        likeEl.classList.add("liked");
        likeEl.children[0].src = "./assets/images/like-active.svg";
        let countEl = likeEl.closest(".post-likes").querySelector(".post-likes-text");
        countEl.innerHTML = `Нравится: <strong>${post.post.likes.length}</strong>`
      } else {
        let post = await dislike({ token: getToken(), postId: likeEl.dataset.postId });
        let index = posts.findIndex((curr) => {return curr.id == post.post.id});
        posts[index] = post.post;
        likeEl.classList.remove("liked");
        likeEl.classList.add("not-liked");
        likeEl.children[0].src = "./assets/images/like-not-active.svg";
        console.log(post);
        let countEl = likeEl.closest(".post-likes").querySelector(".post-likes-text");
        countEl.innerHTML = `Нравится: <strong>${post.post.likes.length}</strong>`
      }
    });
  }
}
