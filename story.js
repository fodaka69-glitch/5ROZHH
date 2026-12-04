const SUPABASE_URL =
  "https://ovnyutqycesqqczhrcsb.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_kf4iMO62yQ0t4ahyzHLVZg_2RZbr_sm";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

async function saveResponse(choice) {
  const { error } = await supabaseClient
    .from("love_responses")
    .insert([{ choice: choice }]);

  if (error) {
    console.error("فشل تسجيل الاختيار:", error);
    alert("حصلت مشكلة في تسجيل الرد، حاولي مرة تانية");
    return false;
  }

  return true;
}

// عدّل تاريخ بداية علاقتكم هنا بصيغة YYYY-MM-DD
const START_DATE = "2024-09-02";

// حماية انتقال بسيطة بين الصفحتين فقط، وليست حماية أمنية حقيقية.
if (sessionStorage.getItem("loveStoryUnlocked") !== "yes") {
  window.location.replace("index.html");
}

const start = new Date(START_DATE + "T00:00:00");
const dateLabel = document.getElementById("startDateLabel");
dateLabel.textContent = start.toLocaleDateString("ar-EG", {year:"numeric", month:"long", day:"numeric"});

function updateCounter() {
  let diff = Math.max(0, Date.now() - start.getTime());
  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor(diff / 1000) % 60;
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCounter();
setInterval(updateCounter, 1000);

// إظهار العناصر تدريجيًا أثناء التمرير
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// شريط يوضح تقدم التمرير
const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (total > 0 ? window.scrollY / total * 100 : 0) + "%";
}, {passive:true});

// قائمة الموبايل
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("siteNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

// فتح الصور بالحجم الكامل: ضع ملفاتك داخل مجلد images وعدّل أسماءها في story.html
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".photo-open").forEach(button => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.full;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

// تفاعل ختام الصفحة مع احترام اختيارها
const response = document.getElementById("finalResponse");

// اختيار نجرب من جديد
document.getElementById("yesButton").addEventListener("click", async () => {

    const saved = await saveResponse("yes");

    if (!saved) return;

    response.textContent = "فرصة جديدة لحكايتنا ❤️";
    burstHearts();

});

// اختيار محتاجة وقت
document.getElementById("timeButton").addEventListener("click", async () => {

    const saved = await saveResponse("time");

    if (!saved) return;

    response.textContent = "خدي وقتك، أنا هحترم قرارك ❤️";

});

function burstHearts() {
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > .5 ? "♥" : "♡";
    heart.style.cssText = `position:fixed;z-index:80;left:${35+Math.random()*30}%;top:${48+Math.random()*12}%;font-size:${14+Math.random()*22}px;color:#d982a3;pointer-events:none;transition:transform 1.5s ease,opacity 1.5s ease`;
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random()-.5)*420}px,${-100-Math.random()*420}px) rotate(${Math.random()*240}deg)`;
      heart.style.opacity = "0";
    });
    setTimeout(() => heart.remove(), 1700);
  }
}
