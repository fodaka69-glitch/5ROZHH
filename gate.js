// غيّر كلمة السر من السطر التالي
const SECRET_PASSWORD = "2/9";

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openEnvelope");
const panel = document.getElementById("passwordPanel");
const input = document.getElementById("passwordInput");
const error = document.getElementById("errorMessage");

function openEnvelope() {
  envelope.classList.add("open");
  openButton.hidden = true;
  panel.classList.add("show");
  panel.setAttribute("aria-hidden", "false");
  setTimeout(() => input.focus(), 350);
}
openButton.addEventListener("click", openEnvelope);
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") openEnvelope();
});

document.getElementById("togglePassword").addEventListener("click", () => {
  input.type = input.type === "password" ? "text" : "password";
});
function verifyPassword() {
  if (input.value === SECRET_PASSWORD) {
    sessionStorage.setItem("loveStoryUnlocked", "yes");
    window.location.href = "story.html";
  } else {
    error.textContent = "دي مش الكلمة الصح... جرّبي تاني ❤️";
    input.classList.remove("shake");
    void input.offsetWidth;
    input.classList.add("shake");
    input.select();
  }
}
document.getElementById("enterButton").addEventListener("click", verifyPassword);
input.addEventListener("keydown", event => {
  if (event.key === "Enter") verifyPassword();
});

// قلوب خفيفة متحركة في خلفية شاشة البداية
const hearts = document.querySelector(".floating-hearts");
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > .5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (7 + Math.random() * 7) + "s";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 14500);
}
setInterval(makeHeart, 850);
