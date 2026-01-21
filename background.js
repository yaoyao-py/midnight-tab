// ✅ 1. 打印一条日志，证明后台脚本启动了
console.log("Midnight Tab: Background script is running!");

chrome.runtime.onInstalled.addListener(() => {
  console.log("Midnight Tab: Creating context menu...");
  chrome.contextMenus.create({
    id: "add-to-midnight",
    title: "添加到 Midnight Tab 收藏",
    contexts: ["page"] 
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  // ✅ 2. 打印日志，看看点击有没有被捕捉到
  console.log("Midnight Tab: Right-click detected!", info);

  if (info.menuItemId === "add-to-midnight") {
    const pendingData = {
      title: tab.title || "New Link",
      url: tab.url || "",
      timestamp: Date.now()
    };
    
    console.log("Midnight Tab: Saving data...", pendingData);

    chrome.storage.local.set({ "pending_bookmark": pendingData }, () => {
      console.log("Midnight Tab: Data saved. Opening new tab...");
      chrome.tabs.create({ url: "index.html" });
    });
  }
});