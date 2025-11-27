import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getFirestore, collection, getDocs 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

import { 
    getAuth, signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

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
const auth = getAuth(app);

// LOGIN
document.getElementById("loginBtn").addEventListener("click", () => {
    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;

    signInWithEmailAndPassword(auth, email, password)
    .then(() => {
        document.getElementById("loginBox").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");
        loadAnalytics();
    })
    .catch(() => {
        document.getElementById("loginError").classList.remove("hidden");
    });
});

// ANALYTICS
async function loadAnalytics() {
    const snapshot = await getDocs(collection(db, "waitlist"));
    const table = document.querySelector("#usersTable tbody");

    let totalUsers = snapshot.size;
    let countries = {};
    let devices = {};
    let interests = {};

    snapshot.forEach(doc => {
        let data = doc.data();

        // Count countries
        countries[data.country] = (countries[data.country] || 0) + 1;

        // Count devices
        let deviceName = data.device.split("(")[0];
        devices[deviceName] = (devices[deviceName] || 0) + 1;

        // Count interest
        interests[data.interest] = (interests[data.interest] || 0) + 1;

        // Add row
        table.innerHTML += `
            <tr>
                <td>${data.email}</td>
                <td>${data.interest}</td>
                <td>${data.feedback}</td>
                <td>${data.country}</td>
                <td>${deviceName}</td>
                <td>${data.date}</td>
            </tr>
        `;
    });

    document.getElementById("totalUsers").innerHTML = totalUsers;
    document.getElementById("countries").innerHTML = JSON.stringify(countries);
    document.getElementById("devices").innerHTML = JSON.stringify(devices);
    document.getElementById("interests").innerHTML = JSON.stringify(interests);
}
