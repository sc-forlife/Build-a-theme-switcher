const themes = [
  { name: "light", message: "Let there be light" },
  { name: "dark", message: "Deep in the dark" },
];

const themeSwitch = document.getElementById("theme-switcher-button");
const themeDropdown = document.getElementById("theme-dropdown");
const listTheme = document.querySelectorAll("li");
const bodyEl = document.querySelector("body");
const messageEl = document.querySelector(".message");

// const darktheme = document.getElementById("theme-dark");
// const lighttheme = document.getElementById("theme-light");

themeSwitch.addEventListener("click", () => {
  const hiddenState = !themeDropdown.hidden;
  themeDropdown.hidden = hiddenState;
  themeSwitch.setAttribute("aria-expanded", !hiddenState);
});

listTheme.forEach((list) => {
  list.addEventListener("click", () => {
    const id = list.getAttribute("id");

    //add class to the body
    bodyEl.classList.forEach((item) => {
      bodyEl.classList.remove(item);
    });
    bodyEl.classList.add(id);

    for (const theme of themes) {
      if (list.innerText === theme.name) {
        messageEl.innerText = theme.message;
      }
    }
  });
});
