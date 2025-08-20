chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "fetchSummary") {
    (async () => {
      try {
        const res = await fetch("https://api.quotable.io/random");
        const data = await res.json();
        sendResponse({
          success: true,
          summary: `💡 "${data.content}" — ${data.author}`
        });
      } catch (err) {
        sendResponse({ success: false, summary: "⚠️ Failed to fetch summary" });
      }
    })();
    return true; // <-- super important! keeps channel open for async
  }
});
