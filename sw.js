// The workout app that used this address before kept itself on people's phones.
// This replaces that copy, then removes itself. Saved workouts aren't touched.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith("leancut")) await caches.delete(name);
      }
      await self.registration.unregister();
      for (const page of await self.clients.matchAll({ type: "window" })) {
        page.navigate(page.url);
      }
    })(),
  );
});
