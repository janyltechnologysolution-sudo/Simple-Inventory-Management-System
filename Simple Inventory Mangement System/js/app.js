// js/app.js  ← ONLY ONE FILE FOR EVERYTHING
const COMPANY_CODE = "HOSPITAL2025"; // ← Change this to your secret code

// Login
function login() {
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value;

  if (!email || !password) {
    showMessage("Please fill email and password");
    return;
  }

  auth.signInWithEmailAndPassword(email, password)
    .then(() => window.location.href = "dashboard.html")
    .catch(err => showMessage("Login failed: " + err.message));
}

// Secure Register (only with secret code)
function showRegister() {
  const code = prompt("Enter company access code:");
  if (code !== COMPANY_CODE) {
    alert("Wrong code. Contact admin.");
    return;
  }

  const email = prompt("New staff email:");
  const pass = prompt("New password (6+ characters):");
  if (email && pass && pass.length >= 6) {
    auth.createUserWithEmailAndPassword(email, pass)
      .then(cred => {
        return db.collection("users").doc(cred.user.uid).set({
          email: email,
          role: "user",
          createdAt: new Date()
        });
      })
      .then(() => alert("Staff account created! They can now login."))
      .catch(err => alert("Error: " + err.message));
  }
}

// Logout
function logout() {
  auth.signOut().then(() => window.location.href = "index.html");
}

// Show message (used on all pages)
function showMessage(text) {
  const msg = document.getElementById("message");
  if (msg) msg.textContent = text;
}

// DASHBOARD: Check role and show/hide admin section
function checkRoleAndUpdateDashboard() {
  auth.onAuthStateChanged(async (user) => {
    if (!user) {
      window.location.href = "index.html";
      return;
    }

    document.getElementById("userEmail").textContent = user.email;

    try {
      const doc = await db.collection("users").doc(user.uid).get();
      if (!doc.exists) {
        alert("Profile not found!");
        logout();
        return;
      }

      const role = doc.data().role;
      document.getElementById("userRole").textContent = role.toUpperCase();

      // SHOW OR HIDE ADMIN SECTION
      const adminSection = document.getElementById("adminSection");
      if (role === "admin" && adminSection) {
        adminSection.classList.remove("hidden");
      } else if (adminSection) {
        adminSection.classList.add("hidden");
      }

    } catch (err) {
      console.error(err);
    }
  });
}

// Make functions global
window.login = login;
window.logout = logout;
window.showRegister = showRegister;
window.checkRoleAndUpdateDashboard = checkRoleAndUpdateDashboard;