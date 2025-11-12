const keyInput = document.getElementById("keyInput");
const checkKeyBtn = document.getElementById("checkKeyBtn");
const keyStatus = document.getElementById("keyStatus");
const loginScreen = document.getElementById("login-screen");
const menuScreen = document.getElementById("menu-screen");
const timeLeft = document.getElementById("timeLeft");
const keyState = document.getElementById("keyState");
const logoutBtn = document.getElementById("logout");
const openFF = document.getElementById("openFF");
const funcCheckboxes = document.querySelectorAll(".functions input[type='checkbox']");

const chatBubble = document.getElementById("chat-bubble");
const chatBox = document.getElementById("chat-box");
const closeChat = document.getElementById("close-chat");

let timer;
let keyExpireTime;

// Key hợp lệ mẫu
function isValidKey(key) {
  return /^Phong-\d+(phút|ngày|tháng|năm)$/.test(key);
}

checkKeyBtn.addEventListener("click", () => {
  const key = keyInput.value.trim();
  if (!isValidKey(key)) {
    keyStatus.textContent = "❌ Key sai! Mua key mới từ admin.";
    return;
  }

  keyStatus.textContent = "✅ Key hợp lệ! Đang vào menu...";
  setTimeout(() => {
    loginScreen.classList.add("hidden");
    menuScreen.classList.remove("hidden");
    startKeyCountdown(key);
    showDeviceInfo();
  }, 1500);
});

function startKeyCountdown(key) {
  let duration = 0;
  if (key.includes("phút")) duration = 60;
  if (key.includes("ngày")) duration = 86400;
  if (key.includes("tháng")) duration = 2592000;
  if (key.includes("năm")) duration = 31536000;

  keyExpireTime = Date.now() + duration * 1000;

  timer = setInterval(() => {
    const now = Date.now();
    const diff = Math.floor((keyExpireTime - now) / 1000);
    if (diff <= 0) {
      clearInterval(timer);
      alert("⛔ Key đã hết hạn! Liên hệ admin để mua mới.");
      menuScreen.classList.add("hidden");
      loginScreen.classList.remove("hidden");
      keyInput.value = "";
      keyState.textContent = "OFFLINE";
      keyState.style.color = "red";
      return;
    }
    const mins = Math.floor(diff / 60);
    const secs = diff % 60;
    timeLeft.textContent = `${mins}p ${secs}s`;
  }, 1000);
}

function showDeviceInfo() {
  document.getElementById("deviceName").textContent = navigator.platform;
  document.getElementById("deviceVersion").textContent = navigator.userAgent;
}

// Lưu trạng thái bật/tắt
funcCheckboxes.forEach(chk => {
  chk.addEventListener("change", () => {
    const name = chk.dataset.func.toUpperCase();
    alert(`${chk.checked ? '✅ Bật' : '❌ Tắt'} chức năng ${name}`);
  });
});

// Đăng xuất
logoutBtn.addEventListener("click", () => {
  alert("🚫 Đã đăng xuất. Key này không thể dùng lại.");
  menuScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  keyInput.value = "";
});

// Mở game
openFF.addEventListener("click", () => {
  window.location.href = "freefire://";
});

// Bóng chat
chatBubble.addEventListener("click", () => {
  chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
});

closeChat.addEventListener("click", () => {
  chatBox.style.display = "none";
});