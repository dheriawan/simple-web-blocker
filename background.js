chrome.storage.sync.get(["blockedSites"], (data) => {
  const sites = data.blockedSites || [];
  updateRules(sites);
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.blockedSites) {
    updateRules(changes.blockedSites.newValue || []);
  }
});

function updateRules(sites) {
  chrome.declarativeNetRequest.getDynamicRules((rules) => {
    const ruleIds = rules.map(r => r.id);

    chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: ruleIds,
      addRules: sites.map((site, index) => ({
        id: index + 1,
        priority: 1,
        action: { type: "block" },
        condition: {
          urlFilter: site,
          resourceTypes: ["main_frame"]
        }
      }))
    });
  });
}
