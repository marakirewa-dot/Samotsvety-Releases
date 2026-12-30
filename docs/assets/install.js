// scripts/web/install.js
var e = (e) => document.getElementById(e), t = (e, t) => document.documentElement.lang === "en" ? t : e, n = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1, r = !!navigator.standalone || matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches, i = e("homeUpdate"), a = document.createElement("details");
a.id = "webAccess";
var o = document.createElement("summary");
o.textContent = t("Установка и игра без сети", "Installation and offline play");
var s = document.createElement("p");
s.textContent = r ? t("Игра запущена со значка.", "You opened the game from its icon.") : n ? t("В Safari открой «Поделиться» → «На экран Домой». Включи «Открывать как веб-приложение», если такой переключатель есть. Нажми «Добавить».", "In Safari, tap Share → Add to Home Screen. Turn on Open as Web App if available, then tap Add.") : t("Если браузер поддерживает установку, выбери «Установить приложение» в его меню. На iPhone и iPad открой сайт в Safari и нажми «Поделиться» → «На экран Домой».", "Use Install app in your browser menu if available. On iPhone or iPad, open this site in Safari and choose Share → Add to Home Screen.");
var c = document.createElement("p");
c.textContent = r ? t("Прогресс хранится на устройстве. Сохрани код достижений перед очисткой данных.", "Progress is stored on this device. Save your achievement code before clearing data.") : t("Открой игру со значка с интернетом и дождись готовности. Вкладка и значок могут хранить разные партии. Звёзды и реликвии можно перенести через код достижений.", "Open the new icon while online and wait for the game to be ready. The icon and browser may keep separate saves. Use the achievement code to move stars and relics.");
var l = document.createElement("p");
l.id = "webStatus", l.setAttribute("role", "status");
var u = document.createElement("button");
u.id = "webAction", u.type = "button", u.hidden = !0;
var d = document.createElement("p");
d.textContent = t("Сайт размещён на GitHub Pages. При загрузке игры GitHub получает сетевой адрес и технические данные запроса.", "GitHub Pages hosts this game. When the game loads, GitHub receives a network address and request details."), a.append(o, l, s, c, u), e("optionsTitle").after(a), e("privacyDetails").after(d), i.href = "#webAccess", i.onclick = function(t) {
	t.preventDefault(), e("preferences").click(), a.open = !0, o.focus({ preventScroll: !0 }), e("options").closest("dialog").scrollTop = 0;
}, i.textContent = t("Как добавить на экран «Домой»", "Add to Home Screen"), i.hidden = !n || r, document.documentElement.lang === "en" && (document.querySelector("[rel=manifest]").href = "./game-en.webmanifest"), document.querySelectorAll("link[rel=apple-touch-icon]").forEach((e) => {
	e.href = "./icon-192.png";
});
function f(e, t) {
	l.dataset.state = e, l.textContent = t;
}
var p = !1, m;
function h(e) {
	e.waiting && navigator.serviceWorker.controller && (p = !0, i.hidden = !1, i.textContent = t("Есть обновление", "Update available"), u.hidden = !1, u.textContent = t("Обновить и перезапустить", "Update and restart"), f("update", t("Загружена новая версия.", "The new version has downloaded.")), u.onclick = () => {
		e.waiting ? (u.disabled = !0, navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: !0 }), e.waiting.postMessage("activate")) : location.reload();
	});
}
window.addEventListener("beforeinstallprompt", (e) => {
	e.preventDefault(), r || p || (m = e, u.hidden = !1, u.textContent = t("Добавить значок", "Install app"), u.onclick = async () => {
		if (!m) return;
		let e = m;
		m = void 0, u.hidden = !0;
		try {
			await e.prompt();
		} catch {}
	});
}), async function() {
	f("loading", t("Сохраняем игру для запуска без сети…", "Saving the game for offline play…"));
	let e = () => f("unavailable", t("Для игры может понадобиться сеть. Проверь соединение и свободное место, затем открой игру ещё раз.", "You may need a connection to play. Check your network and free space, then reopen the game."));
	if (!("serviceWorker" in navigator) || !("caches" in window)) {
		e();
		return;
	}
	let n = setTimeout(e, 9e4);
	try {
		let r = await navigator.serviceWorker.register("./sw.js"), i = () => {
			let t = r.installing;
			t && t.addEventListener("statechange", () => {
				t.state === "installed" && h(r), t.state === "redundant" && !r.active && (clearTimeout(n), e());
			});
		};
		r.addEventListener("updatefound", i), i(), await navigator.serviceWorker.ready, clearTimeout(n), p || f("ready", t("✓ Готово для игры без сети", "✓ Ready for offline play")), h(r);
	} catch {
		clearTimeout(n), e();
	}
}();
