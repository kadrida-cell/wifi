if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/wifi/sw.js")
      .then(reg => console.log("SW aktif:", reg.scope))
      .catch(err => console.error("SW gagal:", err));
  });
}
