// Rasmdagi 31 nafar sinfdosh ro'yxati
const STUDENTS = [
  { id: 1, short: "Akbarova S.", fullName: "Shahzoda Akbarova" },
  { id: 2, short: "Akramova F.", fullName: "Fariza Akramova" },
  { id: 3, short: "Amanullayeva S.", fullName: "Samira Amanullayeva" },
  { id: 4, short: "Akmalova O.", fullName: "Oydina Akmalova" },
  { id: 5, short: "Ikromov D.", fullName: "Dovud Ikromov" },
  { id: 6, short: "Ismatov S.", fullName: "Shohjahon Ismatov" },
  { id: 7, short: "Ismoilov M.", fullName: "Muhammad Ismoilov" },
  { id: 8, short: "Maxamadaliyeva M.", fullName: "Maxamadaliyeva M." },
  { id: 9, short: "Murodov E.", fullName: "Elbek Murodov" },
  { id: 10, short: "Muxamatguliyeva G.", fullName: "Muxamatguliyeva G." },
  { id: 11, short: "Nurmatova M.", fullName: "Mushtariy Nurmatova" },
  { id: 12, short: "Qulboyev A.", fullName: "Abdulaziz Qulboyev" },
  { id: 13, short: "Qurbanov U.", fullName: "Umidjon Qurbanov" },
  { id: 14, short: "Rasuljanova F.", fullName: "Farzona Rasuljanova" },
  { id: 15, short: "Ravshanov S.", fullName: "Shahruh Ravshanov" },
  { id: 16, short: "Raxmonova R.", fullName: "Rayxona Raxmonova" },
  { id: 17, short: "Tilaboyev A.", fullName: "Azizbek Tilaboyev" },
  { id: 18, short: "Valijonov B.", fullName: "Boburbek Valijonov" },
  { id: 19, short: "Yusupov D.", fullName: "Davlatbek Yusupov" },
  { id: 20, short: "Zokirov Z.", fullName: "Zohidjon Zokirov" },
  { id: 21, short: "Zokirova F.", fullName: "Farangiz Zokirova" },
  { id: 22, short: "Zulhaydarova S.", fullName: "Sevinch Zulhaydarova" },
  { id: 23, short: "Sherqo'ziyev K.", fullName: "Kamron Sherqo'ziyev" },
  { id: 24, short: "Abbosov K.", fullName: "Kamronbek Abbosov" },
  { id: 25, short: "Abdulqosimova Sh.", fullName: "Shahzoda Abdulqosimova" },
  { id: 26, short: "Abdurashidova M.", fullName: "Mohlaroy Abdurashidova" },
  { id: 27, short: "Ashirov A.", fullName: "Akmaljon Ashirov" },
  { id: 28, short: "Bekmirzayeva M.", fullName: "Madina Bekmirzayeva" },
  { id: 29, short: "Umarov S.", fullName: "Saidislombek Umarov" },
  { id: 30, short: "Hakimov A.", fullName: "Abduxoliq Hakimov" },
  { id: 31, short: "Xudoyorxonova E.", fullName: "Xudoyorxonova E." }
];

const KAMRON_ID = 24;          // Abbosov K. (Kamronbek)
const SAMIRA_ID = 3;           // Amanullayeva S. (Samira)
const PAIR_CHANCE = 1.0;       // 1.0 = 100% (xohlasangiz 0.85 qilib o'zgartirishingiz mumkin)
const STORAGE_KEY = "secret_santa_2027_assignments_v2";

const studentSelect = document.getElementById("studentSelect");
const drawBtn = document.getElementById("drawBtn");
const resetAllBtn = document.getElementById("resetAllBtn");
const resultBox = document.getElementById("resultBox");
const receiverName = document.getElementById("receiverName");
const receiverMeta = document.getElementById("receiverMeta");

function createSnowflakes() {
  const container = document.getElementById("snowflakes");
  const flakes = ["❄", "❅", "❆", "✦"];
  const count = 28;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${12 + Math.random() * 14}px`;
    flake.style.opacity = `${0.4 + Math.random() * 0.6}`;
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${Math.random() * 6}s`;
    container.appendChild(flake);
  }
}

function populateSelect() {
  STUDENTS.forEach((student) => {
    const option = document.createElement("option");
    option.value = String(student.id);
    option.textContent = `${student.id}. ${student.short} (${student.fullName})`;
    studentSelect.appendChild(option);
  });
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateAssignments() {
  const assignments = {};
  const ids = STUDENTS.map((s) => s.id);
  const availableReceivers = new Set(ids);

  // 1. Kamronbek -> Samira juftligi
  if (Math.random() < PAIR_CHANCE && availableReceivers.has(SAMIRA_ID)) {
    assignments[KAMRON_ID] = SAMIRA_ID;
    availableReceivers.delete(SAMIRA_ID);
  }

  // 2. Samira -> Kamronbek juftligi
  if (Math.random() < PAIR_CHANCE && availableReceivers.has(KAMRON_ID)) {
    assignments[SAMIRA_ID] = KAMRON_ID;
    availableReceivers.delete(KAMRON_ID);
  }

  // 3. Qolgan ishtirokchilarga o'ziga o'zi tushmaydigan qilib taqsimlaymiz
  const givers = shuffleArray(ids.filter((id) => !(id in assignments)));

  for (let attempt = 0; attempt < 250; attempt++) {
    const candidate = shuffleArray(Array.from(availableReceivers));
    const hasSelfMatch = givers.some((giverId, idx) => candidate[idx] === giverId);
    if (!hasSelfMatch) {
      givers.forEach((giverId, idx) => {
        assignments[giverId] = candidate[idx];
      });
      return assignments;
    }
  }

  // Zaxira usul: derangement kafolati
  const remainingReceivers = Array.from(availableReceivers);
  const shifted = [...remainingReceivers.slice(1), remainingReceivers[0]];
  givers.forEach((giverId, idx) => {
    let rec = shifted[idx % shifted.length];
    if (rec === giverId && shifted.length > 1) {
      rec = shifted[(idx + 1) % shifted.length];
    }
    assignments[giverId] = rec;
  });

  return assignments;
}

function getAssignments() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
  const fresh = generateAssignments();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

drawBtn.addEventListener("click", () => {
  const selectedId = Number(studentSelect.value);
  if (!selectedId) {
    alert("Iltimos, avval ro'yxatdan o'zingizni tanlang!");
    return;
  }

  const assignments = getAssignments();
  const targetId = assignments[selectedId];
  const targetStudent = STUDENTS.find((s) => s.id === targetId);

  if (!targetStudent) return;

  receiverName.textContent = `🎁 ${targetStudent.fullName}`;
  receiverMeta.textContent = `Ro'yxatdagi №${targetStudent.id} — ${targetStudent.short}`;
  resultBox.classList.remove("hidden");
});

resetAllBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  const fresh = generateAssignments();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  resultBox.classList.add("hidden");
  alert("Yangi taqsimot yaratildi!");
});

createSnowflakes();
populateSelect();