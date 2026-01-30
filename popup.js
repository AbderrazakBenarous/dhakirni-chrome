const toggleBtn = document.getElementById("toggle");
const countEl = document.getElementById("count");
const intervalInput = document.getElementById("interval");

let count = 0;

chrome.storage.local.get(["running", "interval"], (data) => {
  toggleBtn.textContent = data.running ? "Stop" : "Start";
  intervalInput.value = data.interval || 15;
});

toggleBtn.addEventListener("click", () => {
  chrome.storage.local.get(["running"], (data) => {
    if (data.running) {
      chrome.alarms.clear("dhikrAlarm");
      chrome.storage.local.set({ running: false });
      toggleBtn.textContent = "Start";
    } else {
      const interval = parseInt(intervalInput.value);
      chrome.alarms.create("dhikrAlarm", {
        periodInMinutes: interval
      });
      chrome.storage.local.set({ running: true, interval });
      toggleBtn.textContent = "Stop";
    }
  });
});

document.getElementById("dhikr").addEventListener("click", () => {
  count++;
  countEl.textContent = count;
});
