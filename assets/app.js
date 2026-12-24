(function () {
  const onlineBadge = document.getElementById("onlineBadge");
  const statusText = document.getElementById("statusText");
  const cacheStatusBtn = document.getElementById("cacheStatusBtn");
  const clearLocalBtn = document.getElementById("clearLocalBtn");
  const reloadBtn = document.getElementById("reloadBtn");
  const restoreMsg = document.getElementById("restoreMsg");

  function updateOnlineState() {
    const isOnline = navigator.onLine;
    if (onlineBadge) {
      onlineBadge.textContent = isOnline ? "الاتصال: متصل (Online)" : "الاتصال: غير متصل (Offline)";
    }
  }

  updateOnlineState();
  window.addEventListener("online", updateOnlineState);
  window.addEventListener("offline", updateOnlineState);

  document.querySelectorAll(".card[data-fw]").forEach((card) => {
    card.addEventListener("click", () => {
      const fw = card.getAttribute("data-fw");
      try {
        localStorage.setItem("raid_gallery_last_fw", fw);
      } catch (_) {}
    });
  });

  if (cacheStatusBtn && statusText) {
    cacheStatusBtn.addEventListener("click", () => {
      let lastFw = null;
      try {
        lastFw = localStorage.getItem("raid_gallery_last_fw");
      } catch (_) {}
      statusText.textContent = lastFw
        ? `آخر اختيار محفوظ: ${lastFw} — الحالة: ${navigator.onLine ? "Online" : "Offline"}`
        : `لم يتم اختيار إصدار بعد — الحالة: ${navigator.onLine ? "Online" : "Offline"}`;
    });
  }

  if (clearLocalBtn) {
    clearLocalBtn.addEventListener("click", async () => {
      try {
        localStorage.clear();
        sessionStorage.clear();
        if ("caches" in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if (restoreMsg) restoreMsg.textContent = "تم مسح التخزين المحلي والذاكرة المؤقتة بنجاح.";
      } catch (err) {
        if (restoreMsg) restoreMsg.textContent = "تعذر مسح بعض البيانات تلقائيًا.";
      }
    });
  }

  if (reloadBtn) {
    reloadBtn.addEventListener("click", () => window.location.reload(true));
  }
})();
