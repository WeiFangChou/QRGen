function createQRCode(container, text) {
  const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
  new QRCode(container, {
    text: text,
    width: 200,
    height: 200,
    colorDark: isDarkMode ? "#ffffff" : "#000000",
    colorLight: isDarkMode ? "#000000" : "#ffffff"
  });
}

async function getCurrentTabUrl() {
  const api = typeof browser !== 'undefined' ? browser : chrome;
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  return tab.url || "no-url";
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const qrcodeDiv = document.getElementById("qrcode");
    const url = await getCurrentTabUrl();
    createQRCode(qrcodeDiv, url);
  } catch (err) {
    console.error("QR Code 生成失敗:", err);
    const qrcodeDiv = document.getElementById("qrcode");
    qrcodeDiv.innerHTML = '<p style="text-align: center; color: #888;">無法產生 QR Code</p>';
  }
});
