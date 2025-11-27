import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc } 
    from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "YOUR_KEY",
    authDomain: "YOUR_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_BUCKET",
    messagingSenderId: "YOUR_SENDER",
    appId: "YOUR_APPID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.getElementById("waitlistForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const interest = document.getElementById("interest").value;
    const feedback = document.getElementById("feedback").value;

    const country = Intl.DateTimeFormat().resolvedOptions().locale;
    const device = navigator.userAgent;

    await addDoc(collection(db, "waitlist"), {
        email,
        interest,
        feedback,
        country,
        device,
        date: new Date().toISOString()
    });

    document.getElementById("successMsg").classList.remove("hidden");
    document.getElementById("waitlistForm").reset();
});
