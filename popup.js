const popup = document.querySelector("#follow-popup");
const closeButton = document.querySelector("#popup-close");
const shownKey = "mastodonPopupShown";

if (popup && closeButton && !sessionStorage.getItem(shownKey)) {
  setTimeout(() => {
    // The popup may have been shown already while the timer was running.
    if (!sessionStorage.getItem(shownKey)) {
      popup.showModal();
      sessionStorage.setItem(shownKey, "true");
    }
  }, 5000);
}

closeButton?.addEventListener("click", () => {
  popup.close();
});

// Close when the user clicks the shaded area outside the popup.
popup?.addEventListener("click", (event) => {
  if (event.target === popup) {
    popup.close();
  }
});
