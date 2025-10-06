/* index */

function goLogin() {
  alert("Login button clicked!");
  // later → window.location.href = "login.html";
}

function goSignup() {
  alert("Sign Up button clicked!");
  // later → window.location.href = "signup.html";
}


/* log in */

// Login function
function loginUser() {
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  if (email === "" || password === "") {
    alert("Please enter both email and password.");
    return;
  }

  // For now, just simulate successful login
  alert("Login successful!");
  window.location.href = "translator.html"; // redirect to translator page
}


function goLogin() {
  window.location.href = "login.html";
}

function goSignup() {
  window.location.href = "signup.html";
}

function goBack() {
  window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const signupBtn = document.querySelector(".signup-btn");
  if (signupBtn) {
    signupBtn.addEventListener("click", () => {
      const username = document.getElementById("username").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (!username || !email || !password || !confirmPassword) {
        alert("Please fill in all fields.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      // You can replace this with backend API call later
      alert("Registration successful for " + username + "!");
      window.location.href = "login.html"; // redirect after signup
    });
  }
});


/* FORGOT PASS */

function goBack() {
  window.history.back();
}

function goForgot() {
  window.location.href = "forgot-password.html";
}



/* FIREBASE */
// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDfkQ2LSbksJ9xvq0dwuA52bfQyQyJAZN0",
  authDomain: "webapp-2424c.firebaseapp.com",
  projectId: "webapp-2424c",
  storageBucket: "webapp-2424c.firebasestorage.app",
  messagingSenderId: "905725715873",
  appId: "1:905725715873:web:62cdc756685bc345f3d7e0",
  measurementId: "G-S99Q7T4RFV"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Elements
const inputBox = document.querySelectorAll("textarea")[0];
const outputBox = document.querySelectorAll("textarea")[1];
const fromSelect = document.querySelectorAll("select")[0];
const toSelect = document.querySelectorAll("select")[1];

// Listen for typing
inputBox.addEventListener("input", async () => {
  const text = inputBox.value.trim().toLowerCase();
  const fromLang = fromSelect.value.toLowerCase();
  const toLang = toSelect.value.toLowerCase();

  if (!text) {
    outputBox.value = "";
    return;
  }

  try {
    const q = query(
      collection(db, "translations"),
      where("input", "==", text),
      where("from", "==", fromLang),
      where("to", "==", toLang)
    );

    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      snapshot.forEach(doc => {
        console.log("Found:", doc.data());
        outputBox.value = doc.data().output;
      });
    } else {
      console.log("No match found for", text);
      outputBox.value = "[No translation found]";
    }
  } catch (err) {
    console.error("Firestore error:", err);
    outputBox.value = "[Error fetching translation]";
  }
});
