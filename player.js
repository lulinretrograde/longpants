// YouTube sends signed-in users from /watch?v=ID back to /shorts/ID when the
// page loads, so the video has to be opened inside YouTube's own app. The app
// ignores yt-navigate until its first yt-navigate-finish.
let appReady = false;
let waitingId;

// "reload" makes YouTube reuse the Short's history entry, but it keeps the
// entry's address, so that changes first. Otherwise Back would return to the
// Short and bounce forward again.
function openVideo(id) {
  const url = `/watch?v=${id}`;
  history.replaceState(history.state, "", url);
  document.querySelector("ytd-app").dispatchEvent(new CustomEvent("yt-navigate", {
    bubbles: true,
    composed: true,
    detail: {
      reload: true,
      endpoint: {
        commandMetadata: {
          webCommandMetadata: { url, webPageType: "WEB_PAGE_TYPE_WATCH", rootVe: 3832 },
        },
        watchEndpoint: { videoId: id },
      },
    },
  }));
}

document.addEventListener("longpants:open", (event) => {
  if (appReady) openVideo(event.detail);
  else waitingId = event.detail;
});

document.addEventListener("yt-navigate-finish", () => {
  appReady = true;
  if (waitingId) openVideo(waitingId);
  waitingId = undefined;
});
