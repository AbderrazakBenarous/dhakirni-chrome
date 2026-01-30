importScripts("adhkar.js");

function createAlarm(interval) {
  chrome.alarms.clear("dhikrAlarm", () => {
    chrome.alarms.create("dhikrAlarm", {
      periodInMinutes: interval
    });
  });
}

chrome.runtime.onInstalled.addListener(() => {
  createAlarm(12); // default
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name !== "dhikrAlarm") return;

  const dhikr = ADHKAR[Math.floor(Math.random() * ADHKAR.length)];

  chrome.notifications.create({
    type: "basic",
    iconUrl: "128.png",
    title: "Dhakirni",
    message: dhikr
  });
});
