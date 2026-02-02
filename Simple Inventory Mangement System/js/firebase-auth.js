function login() {
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value;

  if (!email || !password) {
    showMessage("Please enter email and password", "error");
    return;
  }

  const btn = document.querySelector("button[onclick='login()']");
  const originalText = btn.textContent;
  btn.textContent = "Signing in...";
  btn.disabled = true;

  auth.signInWithEmailAndPassword(email, password)
    .then(userCredential => {
      const user = userCredential.user;

      // Only update login-related fields; do NOT overwrite role or name
      return db.collection("users").doc(user.uid).update({
        status: "online",
        lastSeen: firebase.firestore.FieldValue.serverTimestamp()
      }).then(() => user)
      .catch(err => {
        // If user doc doesn't exist, show invalid account
        auth.signOut();
        showMessage("Invalid account. Contact admin.", "error");
        throw err;
      });
    })
    .then(user => db.collection("users").doc(user.uid).get())
    .then(doc => {
      if (!doc.exists) {
        showMessage("Invalid account. Contact admin.", "error");
        return;
      }
      const role = doc.data()?.role?.toLowerCase() || "user";
      if (role === "admin") {
        window.location.href = "admin-dashboard.html";
      } else {
        window.location.href = "users-dashboard.html";
      }
    })
    .catch(error => {
      console.error("Login error:", error);
      let msg = "Invalid email or password";
      if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
        msg = "Invalid email or password";
      } else if (error.code === "auth/too-many-requests") {
        msg = "Too many attempts. Try again later";
      }
      showMessage(msg, "error");
    })
    .finally(() => {
      if (btn) {
        btn.textContent = originalText;
        btn.disabled = false;
      }
    });
}

function logout() {
  const user = auth.currentUser;
  if (user) {
    db.collection("users").doc(user.uid).update({
      status: "offline",
      lastSeen: firebase.firestore.FieldValue.serverTimestamp()
    }).catch(err => console.error("Failed to set offline:", err));
  }
  auth.signOut().then(() => {
    window.location.href = "index.html";
  });
}

function initDashboard() {
  auth.onAuthStateChanged(user => {
    if (!user) {
      window.location.href = "index.html";
      return;
    }

    document.getElementById("userEmail") && (document.getElementById("userEmail").textContent = user.email);

    db.collection("users").doc(user.uid).get()
      .then(doc => {
        if (!doc.exists) return;
        const data = doc.data();
        const role = data.role?.toLowerCase() || "user";

        document.getElementById("userRole") && (document.getElementById("userRole").textContent = role.toUpperCase());

        if (role === "admin") {
          const adminSection = document.getElementById("adminSection");
          if (adminSection) adminSection.classList.remove("hidden");
        }

        // Keep user online every 30s
        const interval = setInterval(() => {
          db.collection("users").doc(user.uid).update({
            lastSeen: firebase.firestore.FieldValue.serverTimestamp()
          }).catch(() => clearInterval(interval));
        }, 30000);

        // Mark offline on tab close
        window.addEventListener("unload", () => {
          db.collection("users").doc(user.uid).update({
            status: "offline",
            lastSeen: firebase.firestore.FieldValue.serverTimestamp()
          });
        });
      })
      .catch(err => console.error("Failed to load role:", err));
  });
}

function showMessage(text, type = "error") {
  const el = document.getElementById("message");
  if (!el) return;
  el.textContent = text;
  el.className = type === "error"
    ? "mt-8 text-center text-red-600 font-semibold text-lg"
    : "mt-8 text-center text-green-600 font-semibold text-lg";
}

window.login = login;
window.logout = logout;
window.initDashboard = initDashboard;
window.showMessage = showMessage;
