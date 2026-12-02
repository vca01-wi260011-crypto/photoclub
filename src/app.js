const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "メニューを開く");
    navigation.classList.remove("is-open");
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector("p");

document.querySelectorAll("[data-image]").forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.dataset.title || "写真";
    lightboxCaption.textContent = [item.dataset.title, item.dataset.credit].filter(Boolean).join("　/　");
    lightbox.showModal();
  });
});

lightbox?.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.querySelector("#join-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get("name") || "");
  const email = String(data.get("email") || "");
  const phone = String(data.get("phone") || "");
  const message = String(data.get("message") || "");
  const subject = encodeURIComponent(`写真部へのお問い合わせ（${name}さん）`);
  const body = encodeURIComponent(`お名前：${name}\nメールアドレス：${email}\n電話番号：${phone || "未記入"}\n\nメッセージ：\n${message}`);
  const status = document.querySelector("#form-status");
  if (status) status.textContent = "メールアプリを開きます。送信内容をご確認のうえ、メールを送信してください。";
  window.location.href = `mailto:photoclub@example.com?subject=${subject}&body=${body}`;
});
