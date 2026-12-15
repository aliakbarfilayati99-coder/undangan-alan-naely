// Firebase Web SDK — project Alan & Naely Wedding (Spark/free plan).
const firebaseConfig = {
  apiKey: "AIzaSyBqhTmEK_CVknWHPyPHWaCNXqCs3GVjat0",
  authDomain: "alan-naely-wedding.firebaseapp.com",
  projectId: "alan-naely-wedding",
  storageBucket: "alan-naely-wedding.firebasestorage.app",
  messagingSenderId: "730419876830",
  appId: "1:730419876830:web:488b79a8d4ea09fee5834f"
};

const params = new URLSearchParams(location.search);
const guest = params.get("to");
if (guest) document.getElementById("guestName").textContent = guest;

const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");
const music = document.getElementById("bgMusic");
document.getElementById("openInvitation").addEventListener("click", async () => {
  cover.classList.add("fade-out");
  setTimeout(() => { cover.style.display = "none"; invitation.classList.remove("hidden"); }, 450);
  try { await music.play(); document.getElementById("musicToggle").classList.add("playing"); } catch (_) {}
});
document.getElementById("musicToggle").addEventListener("click", async () => {
  if (music.paused) { try { await music.play(); } catch (_) {} }
  else music.pause();
  document.getElementById("musicToggle").classList.toggle("playing", !music.paused);
});

let firestoreReady = false;
let db;
try {
  const [{ initializeApp }, { getFirestore }] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js")
  ]);
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  firestoreReady = true;
} catch (error) {
  console.error("Firebase initialization failed:", error);
}

const form = document.getElementById("rsvpForm");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const note = document.getElementById("formNote");
  const submit = form.querySelector('button[type="submit"]');
  const data = {
    name: document.getElementById("rsvpName").value.trim(),
    attendance: document.getElementById("attendance").value,
    message: document.getElementById("message").value.trim(),
    createdAt: new Date().toISOString()
  };
  if (!data.name || !data.attendance) return;
  if (!firestoreReady) {
    note.textContent = "Koneksi database belum siap. Coba lagi beberapa saat lagi.";
    return;
  }
  submit.disabled = true;
  note.textContent = "Mengirim konfirmasi…";
  try {
    const { collection, addDoc } = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js");
    await addDoc(collection(db, "rsvp"), data);
    note.textContent = "Terima kasih. Konfirmasi dan ucapan berhasil dikirim.";
    form.reset();
  } catch (err) {
    console.error("RSVP submission failed:", err);
    note.textContent = "Belum berhasil mengirim. Periksa Firestore Rules dan koneksi internet.";
  } finally {
    submit.disabled = false;
  }
});
