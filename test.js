const input = document.getElementById("nomor");
const countEl = document.getElementById("count");

// load counter dari localStorage
let count = localStorage.getItem("wa_count") || 0;
countEl.textContent = count;

window.onload = () => input.focus();

// autosubmit setelah paste
input.addEventListener("paste", () => {
  setTimeout(() => {
    if (input.value.trim()) {
      kirimWA();
    }
  }, 0);
});

function kirimWA() {
  let nomor = input.value.trim();
  if (!nomor) return;

  // bersihkan input
  nomor = nomor.replace(/\D/g, "");

  if (nomor.startsWith("0")) {
    nomor = "62" + nomor.slice(1);
  }

  // update counter
  count++;
  localStorage.setItem("wa_count", count);
  countEl.textContent = count;

  // tandai redirect
  sessionStorage.setItem("wa_redirect", "1");

  // buka WhatsApp (HARUS langsung)
  window.location.href = `whatsapp://send?phone=${nomor}`;
}

// reset input saat balik dari WhatsApp
document.addEventListener("visibilitychange", () => {
  if (
    document.visibilityState === "visible" &&
    sessionStorage.getItem("wa_redirect")
  ) {
    input.value = "";
    input.focus();
    sessionStorage.removeItem("wa_redirect");
  }
});