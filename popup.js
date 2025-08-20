document.getElementById("length").addEventListener("change", e => {
  chrome.storage.sync.set({ summaryLength: e.target.value });
});
