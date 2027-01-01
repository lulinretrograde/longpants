const switches = document.querySelectorAll("input");

function setTrouserLength() {
  document.body.dataset.length = document.querySelectorAll("input:checked").length;
}

const settings = await chrome.storage.local.get({ hide: true, redirect: true });
for (const input of switches) {
  input.checked = settings[input.name];
  input.addEventListener("change", () => {
    chrome.storage.local.set({ [input.name]: input.checked });
    document.body.classList.add("clicked");
    setTrouserLength();
  });
}
setTrouserLength();
