// ---------------- تشغيل الصوت عند الضغط على البطاقة ----------------
function playNumberAudio(number) {
  const info = document.getElementById(`num${number}`);
  const audio = document.getElementById(`audio${number}`);

  // عرض النص عند الضغط
  info.style.display = "block";

  // تشغيل الصوت من البداية
  audio.currentTime = 0;
  audio.play().catch(e => console.log("Audio playback failed:", e));

  /* كومنت:
     - عند الضغط على الرقم، يظهر النص مباشرة بدون Toggle.
     - play() يقوم بتشغيل الصوت.
     - catch يستخدم لتجنب توقف المتصفح عند أي خطأ.
     - currentTime = 0 يجعل الصوت يبدأ من البداية كل مرة.
     - هذا الجزء يسهل عليك شرح المشروع عند المناقشة.
  */
}

// ---------------- تغيير الثيم نهاري / ليلي ----------------
function toggleTheme() {
  document.body.classList.toggle("dark");

  /* كومنت:
     - يضيف أو يزيل كلاس "dark" على الـ body
     - CSS يتحكم في الألوان حسب الكلاس
     - يسمح للطفل بتغيير الألوان بسهولة
     - إذا سألت الدكتورة: هذا يجعل الصفحة أكثر جاذبية للأطفال.
  */
}
