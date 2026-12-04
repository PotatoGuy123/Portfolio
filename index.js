/* -----------------------------------------
  Have focus outline only for keyboard users 
 ---------------------------------------- */

const handleFirstTab = (e) => {
  if(e.key === 'Tab') {
    document.body.classList.add('user-is-tabbing')

    window.removeEventListener('keydown', handleFirstTab)
    window.addEventListener('mousedown', handleMouseDownOnce)
  }

}

const handleMouseDownOnce = () => {
  document.body.classList.remove('user-is-tabbing')

  window.removeEventListener('mousedown', handleMouseDownOnce)
  window.addEventListener('keydown', handleFirstTab)
}

window.addEventListener('keydown', handleFirstTab)

const backToTopButton = document.querySelector(".back-to-top");
let isBackToTopRendered = false;

let alterStyles = (isBackToTopRendered) => {
  backToTopButton.style.visibility = isBackToTopRendered ? "visible" : "hidden";
  backToTopButton.style.opacity = isBackToTopRendered ? 1 : 0;
  backToTopButton.style.transform = isBackToTopRendered
    ? "scale(1)"
    : "scale(0)";
};

window.addEventListener("scroll", () => {
  if (window.scrollY > 700) {
    isBackToTopRendered = true;
    alterStyles(isBackToTopRendered);
  } else {
    isBackToTopRendered = false;
    alterStyles(isBackToTopRendered);
  }
  
});

(() => {
  const modal = document.getElementById("project-modal");
  const content = modal.querySelector(".modal__content");
  const imgEl = modal.querySelector(".modal__image");
  const titleEl = modal.querySelector("#modal-title");
  const tagsEl = modal.querySelector(".modal__tags");
  const detailsEl = modal.querySelector(".modal__details");
  const linksEl = modal.querySelector(".modal__links");
  let lastFocused = null;

  function openModal(box) {
    const img = box.querySelector(".work__image");
    lastFocused = document.activeElement;

    imgEl.src = img.src;
    imgEl.alt = img.alt;
    titleEl.textContent = box.querySelector("h3").textContent;
    tagsEl.innerHTML = box.querySelector(".work__list").innerHTML;
    linksEl.innerHTML = box.querySelector(".work__links").innerHTML;

    const tpl = box.querySelector("template.work__details");
    detailsEl.innerHTML = "";
    if (tpl) {
      detailsEl.appendChild(tpl.content.cloneNode(true));
    } else {
      detailsEl.innerHTML = box.querySelector(".work__text p").outerHTML;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    content.scrollTop = 0;
    content.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll(".work__box").forEach((box) => {
    const imageBox = box.querySelector(".work__image-box");
    imageBox.setAttribute("tabindex", "0");
    imageBox.setAttribute("role", "button");
    imageBox.setAttribute("aria-label", "View project details");
    imageBox.addEventListener("click", () => openModal(box));
    imageBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(box);
      }
    });
  });

  modal.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-close")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });
})();
