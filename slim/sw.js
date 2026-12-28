/*
 * SampleLog Slim was taken down on 2026-12-27. A device that opened it keeps a stored copy, which
 * fetches this file: it deletes that copy (caches slim-app-… only), removes itself and shows the
 * page that says so. It leaves IndexedDB alone, and SampleLog under /app/.
 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith("slim-app-")) await caches.delete(key);
    await self.clients.claim();
    const pages = await self.clients.matchAll({ type: "window" });
    await self.registration.unregister();
    for (const page of pages) await page.navigate("/slim/").catch(() => {});
  })());
});
