const defaults = { hide: true, redirect: true };
let settings;

async function loadSettings() {
  settings = await chrome.storage.local.get(defaults);
  document.documentElement.dataset.shorts = settings.hide ? "hide" : "show";
}

function openShortAsVideo() {
  const id = location.pathname.match(/^\/shorts\/([\w-]{11})(?:\/|$)/)?.[1];
  if (id && settings?.redirect) {
    document.dispatchEvent(new CustomEvent("longpants:open", { detail: id }));
  }
}

chrome.storage.onChanged.addListener(loadSettings);
document.addEventListener("yt-navigate-start", openShortAsVideo);
loadSettings().then(openShortAsVideo);
