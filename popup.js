const input = document.getElementById("siteInput");
const list = document.getElementById("siteList");
const addBtn = document.getElementById("addBtn");

function render() {
  chrome.storage.sync.get(["blockedSites"], (data) => {
    const sites = data.blockedSites || [];
    list.innerHTML = "";

    sites.forEach((site, index) => {
      const li = document.createElement("li");
      li.textContent = site;

      const btn = document.createElement("button");
      btn.textContent = "X";
      btn.onclick = () => removeSite(index);

      li.appendChild(btn);
      list.appendChild(li);
    });
  });
}

function addSite() {
  const site = input.value.trim();
  if (!site) return;

  chrome.storage.sync.get(["blockedSites"], (data) => {
    const sites = data.blockedSites || [];
    sites.push(site);
    chrome.storage.sync.set({ blockedSites: sites }, render);
  });

  input.value = "";
}

function removeSite(index) {
  chrome.storage.sync.get(["blockedSites"], (data) => {
    const sites = data.blockedSites || [];
    sites.splice(index, 1);
    chrome.storage.sync.set({ blockedSites: sites }, render);
  });
}

addBtn.onclick = addSite;
render();
