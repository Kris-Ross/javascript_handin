
// Show the back to top button after scrolling down a little
const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Full screen button on the element pages
const fullscreenButton = document.getElementById("fullscreenButton");
const sceneFrame = document.getElementById("sceneFrame");

if (fullscreenButton && sceneFrame) {
  fullscreenButton.addEventListener("click", () => {
    if (sceneFrame.requestFullscreen) {
      sceneFrame.requestFullscreen();
    }
  });
}
