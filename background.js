let activeTab = null;
let startTime = null;

// 🔹 When user switches tabs
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);

    // Save previous tab time
    if (activeTab && startTime) {
      const timeSpent = Date.now() - startTime;
      sendData(activeTab, timeSpent);
    }

    // Start tracking new tab
    if (tab.url && tab.url.startsWith("http")) {
      activeTab = new URL(tab.url).hostname;
      startTime = Date.now();
    }

  } catch (err) {
    console.log("Activation Error:", err);
  }
});

// 🔹 When page reloads or URL changes
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  try {
    if (changeInfo.status === "complete" && tab.active) {

      if (activeTab && startTime) {
        const timeSpent = Date.now() - startTime;
        sendData(activeTab, timeSpent);
      }

      if (tab.url && tab.url.startsWith("http")) {
        activeTab = new URL(tab.url).hostname;
        startTime = Date.now();
      }
    }
  } catch (err) {
    console.log("Update Error:", err);
  }
});

// 🔹 Send data to backend
async function sendData(site, timeSpent) {
  try {
    await fetch("http://127.0.0.1:4000/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        site: site,
        timeSpent: timeSpent,
      }),
    });

    console.log("✅ Data sent:", site, Math.round(timeSpent / 1000), "sec");

  } catch (err) {
    console.log("❌ Send error:", err);
  }
}