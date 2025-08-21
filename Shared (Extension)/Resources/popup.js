const bodyWidth = document.body.clientWidth;

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const qrcodeDiv = document.getElementById("qrcode")
    // 取得目前 tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = tab.url || "no-url";
    const width = await getBodyWidth();
    // 插入 QR Code
    new QRCode(qrcodeDiv, { text: url });
  } catch (err) {
    console.error("QR Code 生成失敗:", err);
  }
});


function getBodyWidth() {
    if (document.readyState === 'loading') {
        return new Promise((resolve) => {
            document.addEventListener('DOMContentLoaded', () => {
                resolve(document.body.getBoundingClientRect().width);
            });
        });
    } else {
        return document.body.getBoundingClientRect().width;
    }
}
