const tabLinks = document.querySelectorAll("[data-tab-link]");
const tabPanels = document.querySelectorAll("[data-tab-panel]");

function activateTab(tabName) {
  tabPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.tabPanel === tabName);
  });

  document.querySelectorAll(".tab-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.tabLink === tabName);
  });

  if (location.hash !== `#${tabName}`) {
    history.replaceState(null, "", `#${tabName}`);
  }

  window.scrollTo(0, 0);
}

tabLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activateTab(link.dataset.tabLink);
  });
});

const initialTab = location.hash.replace("#", "");
if (initialTab && document.querySelector(`[data-tab-panel="${initialTab}"]`)) {
  activateTab(initialTab);
}
