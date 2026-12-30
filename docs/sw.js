// scripts/web/worker.js
var e = "samotsvety:" + self.registration.scope + ":", t = e + "f21621506625b790", n = /* @__PURE__ */ "Onest-LICENSE.txt,Vollkorn-LICENSE.txt,areas/amber.mp3,areas/amber.webp,areas/basic.mp3,areas/basic.webp,areas/core.mp3,areas/core.webp,areas/cues.mp3,areas/echo.mp3,areas/echo.webp,areas/ice.mp3,areas/ice.webp,areas/magma.mp3,areas/magma.webp,areas/mirror.mp3,areas/mirror.webp,areas/rune.mp3,areas/rune.webp,areas/storm.mp3,areas/storm.webp,areas/tide.mp3,areas/tide.webp,areas/winter.mp3,areas/winter.webp,assets/index-BHKdTL61.css,assets/index-QO7Dj0Uv.js,assets/install.css,assets/install.js,assets/onest-cyrillic-wght-normal-B1unPqxC.woff2,assets/onest-latin-wght-normal-BQU5jOw5.woff2,assets/vollkorn-cyrillic-wght-normal-DuxxV0yO.woff2,assets/vollkorn-latin-wght-normal-DV2z9sRU.woff2,bomb.svg,cart.svg,cave.webp,chest.svg,citadel.webp,clock.svg,coin.svg,compass.svg,cut/gem-0.svg,cut/gem-1.svg,cut/gem-2.svg,cut/gem-3.svg,cut/gem-4.svg,dragon.webp,extra.svg,fox.webp,game-en.webmanifest,game.webmanifest,gem-0.svg,gem-1.svg,gem-2.svg,gem-3.svg,gem-4.svg,guardian.svg,ice.svg,icon-192.png,icon-512.png,index.html,lake.mp3,map.svg,miner.webp,modes.svg,opal.svg,pick.png,pulse.svg,rock.svg,shatter.mp3,tasks.svg".split(",");
self.addEventListener("install", (e) => e.waitUntil((async () => {
	let e = await caches.open(t), r = n.slice(), i = async () => {
		for (; r.length;) {
			let t = r.shift(), n = new URL(t, self.registration.scope), i = new Request(n, {
				cache: "reload",
				credentials: "same-origin"
			}), a = await fetch(i);
			if (!a.ok || a.redirected) throw Error("Incomplete offline package");
			await e.put(i, a);
		}
	};
	await Promise.all([
		i(),
		i(),
		i(),
		i()
	]);
})())), self.addEventListener("activate", (n) => n.waitUntil((async () => {
	for (let n of await caches.keys()) n.startsWith(e) && n !== t && await caches.delete(n);
	await self.clients.claim();
})())), self.addEventListener("message", (e) => {
	e.data === "activate" && e.waitUntil(self.skipWaiting());
}), self.addEventListener("fetch", (e) => {
	if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
	let n = e.request.mode === "navigate" ? new URL("index.html", self.registration.scope).href : e.request;
	e.respondWith(caches.open(t).then(async (t) => await t.match(n, { ignoreVary: !0 }) || fetch(e.request)));
});
