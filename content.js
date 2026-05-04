(async () => {
  if ("caches" in self) {
    const names = await caches.keys();
    await Promise.all(names.map(async name => {
      const cache = await caches.open(name);
      const reqs = await cache.keys();
      await Promise.all(
        reqs
          .filter(r => new URL(r.url).pathname === "/account/user")
          .map(r => cache.delete(r))
      );
    }));
  }
  await new Promise(resolve => {
    const script = document.createElement("script");
    script.src = chrome.runtime.getURL("inject.js");
    script.onload = () => { script.remove(); resolve(); };
    (document.head || document.documentElement).appendChild(script);
  });
})();
