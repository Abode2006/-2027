const users = {
  "يوسف": {
    message: "حبيبي، إن شاء الله كل سنة وكل عام وإنت بخير، وأنشأ الله أشوفك هالسنة أحسن الناس وأحسن العازفين، يا أحسن بيانيست بالعراق! هابي نيو يير 🥳"
  },
  "محمد": {
    message: "أخي الغالي، عِشرة عمري ورفيق الدرب وعِشرة السنين… 18 سنة جماعتنا سوة وتربّينا سوة. أتمنى الأيام تحفظك وتحقق أمنياتك، وأشوفك أحلى خريج إن شاء الله. نضل طول العمر كلّه سوية، وما يفرّقنا غير الموت. إخوية اللي ما جابته أمي، الروح والرية والسند."
  },
  "احمد": {
    message: "ميدو، الروح والرية، الحب الأول والأخير… حمودي، إنت غالي عليّ فوگ ما تتصور، أحبك محبة بس الله يعلم بيها. إن شاء الله كل سنة وكل عام وإنت بخير، وأشوفك أحسن الناس وأحسن المهندسين؛ هاي السنة الأخيرة يا المهندس! يا رب يديم خوتنا وصداقتنا العمر كله، وما يفرّقنا غير الموت. يا روحي إنت، مخزن أسراري ورفيق دروب الشدايد."
  },
  "ياسين": {
    message: "BRO، كل عام وإنت السند والغالي والروح. كل عام وأشوفك أحسن الناس وتحقق اللي تتمناه، إن شاء الله. ربي يديم خوتنا ومحبتنا طول العمر، وأشوفك بأحسن حال يا روحي. أخوية الصغير وبيت أسراري."
  },
  "تبارك": {
    message: "حبيبتي وروحي، أختي اللي ما جابتها أمي… الأيام ما رزقتني بأخت من دمي، بس رزقتني بيج يا أم القلب الأبيض، يا أنقى وأحن وأطيب خلق الله. يا رب أشوفج أحسن الناس وأحسن المهندسات. سنة خير عليج يا أغلى إنسانة على قلبي. أحبج، أخوج الصغير والخبل 😂 عبد."
  }
};

const loginScreen = document.getElementById("loginScreen");
const greetingScreen = document.getElementById("greetingScreen");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const greetingName = document.getElementById("greetingName");
const greetingMessage = document.getElementById("greetingMessage");
const greetingKicker = document.getElementById("greetingKicker");
const backButton = document.getElementById("backButton");
const confetti = document.getElementById("confetti");
const midnightMessage = document.getElementById("midnightMessage");
const fireworksCanvas = document.getElementById("fireworks");
const fireworksContext = fireworksCanvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

togglePassword.addEventListener("click", () => {
  const visible = passwordInput.type === "text";
  passwordInput.type = visible ? "password" : "text";
  togglePassword.setAttribute("aria-label", visible ? "إظهار الباسورد" : "إخفاء الباسورد");
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!Object.prototype.hasOwnProperty.call(users, name)) {
    loginError.textContent = "اسم المستخدم غير صحيح";
    return;
  }
  if (password !== "2027") {
    loginError.textContent = "الباسورد غير صحيح";
    return;
  }

  loginError.textContent = "";
  openGreeting(name);
});

function openGreeting(name) {
  const details = users[name];
  greetingName.textContent = name;
  greetingMessage.textContent = details.message;
  if (name === "يوسف") {
    greetingKicker.textContent = "معايدة اخوي الغالي من القلب";
  } else if (name === "تبارك") {
    greetingKicker.textContent = "معايدة اختي الغالية";
  } else {
    greetingKicker.textContent = "معايدة خاصة من القلب";
  }

  loginScreen.classList.add("hidden");
  greetingScreen.classList.remove("hidden");
  greetingScreen.scrollTop = 0;
  createConfetti();
  startFireworks();
  updateCountdown();
  if (!window.countdownTimer) {
    window.countdownTimer = setInterval(updateCountdown, 1000);
  }
}

backButton.addEventListener("click", () => {
  greetingScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  passwordInput.value = "";
  usernameInput.value = "";
  usernameInput.focus();
});

function updateCountdown() {
  const target = new Date("2027-01-01T00:00:00");
  const distance = target.getTime() - Date.now();

  if (distance <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    midnightMessage.classList.remove("hidden");
    celebrateMidnight();
    return;
  }

  const totalSeconds = Math.floor(distance / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

function createConfetti() {
  confetti.innerHTML = "";
  const colors = ["#dfc77b", "#9d90ca", "#fff5cf", "#7e91bd"];

  for (let i = 0; i < 38; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.right = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${5 + Math.random() * 7}s`;
    piece.style.animationDelay = `${Math.random() * -8}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    confetti.appendChild(piece);
  }
}

let fireworksRunning = false;
let midnightCelebrated = false;
let fireworks = [];
let lastFirework = 0;

function resizeFireworks() {
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  fireworksCanvas.width = Math.floor(window.innerWidth * scale);
  fireworksCanvas.height = Math.floor(window.innerHeight * scale);
  fireworksContext.setTransform(scale, 0, 0, scale, 0, 0);
}

function burstFirework(x, y) {
  const colors = ["#ffe38b", "#ff8fc7", "#9ae5ff", "#d4a9ff", "#ffffff"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const count = 56 + Math.floor(Math.random() * 28);
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.5 + Math.random() * 4.2;
    fireworks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 80 + Math.random() * 35,
      color
    });
  }
}

function animateFireworks(timestamp) {
  if (!fireworksRunning) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  fireworksContext.clearRect(0, 0, width, height);

  if (timestamp - lastFirework > (midnightCelebrated ? 520 : 1450)) {
    burstFirework(width * (0.12 + Math.random() * 0.76), height * (0.12 + Math.random() * 0.42));
    lastFirework = timestamp;
  }

  fireworks = fireworks.filter((particle) => particle.life > 0);
  fireworks.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.018;
    particle.vx *= 0.992;
    particle.life -= 1;
    fireworksContext.globalAlpha = Math.min(particle.life / 40, 1);
    fireworksContext.fillStyle = particle.color;
    fireworksContext.shadowBlur = 8;
    fireworksContext.shadowColor = particle.color;
    fireworksContext.fillRect(particle.x, particle.y, 3, 3);
  });
  fireworksContext.globalAlpha = 1;
  fireworksContext.shadowBlur = 0;
  window.requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  if (reducedMotion || fireworksRunning) return;
  fireworksRunning = true;
  resizeFireworks();
  window.requestAnimationFrame(animateFireworks);
}

function celebrateMidnight() {
  if (midnightCelebrated) return;
  midnightCelebrated = true;
  if (!reducedMotion) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    for (let i = 0; i < 7; i += 1) {
      window.setTimeout(() => {
        burstFirework(width * (0.12 + Math.random() * 0.76), height * (0.12 + Math.random() * 0.4));
      }, i * 320);
    }
  }
}

window.addEventListener("resize", resizeFireworks);
startFireworks();
