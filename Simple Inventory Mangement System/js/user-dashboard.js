// js/user-dashboard.js

// Initialize Icons
lucide.createIcons();

// --- UI HELPERS ---
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    sidebar.classList.toggle("-translate-x-full");
    overlay.classList.toggle("hidden");
}

function timeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
}

// --- AUTHENTICATION ---
firebase.auth().onAuthStateChanged(async user => {
    if (!user) return location.href = "index.html";

    // Show loading state if we had one for the whole page, 
    // but for now we just verify role.
    try {
        const userDoc = await db.collection("users").doc(user.uid).get();
        const userData = userDoc.data();

        if (!userData || userData.role === "admin") {
            // Redirect admins to their dashboard
            return location.href = "admin-dashboard.html";
        }

        // Update UI with User Info
        document.getElementById("userEmail").textContent = user.email;
        if (user.email && user.email[0]) {
            document.getElementById("userInitial").textContent = user.email[0].toUpperCase();
        }

    } catch (error) {
        console.error("Auth Error:", error);
        // Optional: show error message to user
    }
});

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        firebase.auth().signOut().then(() => {
            location.href = "index.html";
        });
    }
}

// --- DATA LISTENERS ---

// 1. Total Assets Counter
db.collection("assets").onSnapshot(snap => {
    const totalEl = document.getElementById("totalAssets");
    // Animate the number counting up (simple version)
    totalEl.textContent = snap.size;
});

// 2. Recent Assets List
db.collection("assets")
    .orderBy("createdAt", "desc")
    .limit(5) // Reduced to 5 for "Recent" view clarity
    .onSnapshot(snap => {
        const container = document.getElementById("recentAssets");
        const loadingSkeleton = document.getElementById("recentAssetsSkeleton");

        // Hide Skeleton
        if (loadingSkeleton) loadingSkeleton.style.display = "none";

        container.innerHTML = "";

        if (snap.empty) {
            container.innerHTML = `
                <div class="text-center py-8 text-gray-400">
                    <i data-lucide="package-open" class="w-12 h-12 mx-auto mb-3 opacity-50"></i>
                    <p>No assets added recently.</p>
                </div>`;
            lucide.createIcons();
            return;
        }

        snap.forEach(doc => {
            const a = doc.data();
            const createdDate = a.createdAt ? a.createdAt.toDate() : new Date();
            const timeString = timeAgo(createdDate);

            container.innerHTML += `
            <div class="p-5 glass rounded-2xl hover:bg-white/5 transition-all group">
              <div class="flex justify-between items-start">
                  <div>
                    <h3 class="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">${a.name}</h3>
                    <p class="text-gray-400 text-sm mt-1 flex items-center gap-2">
                        <i data-lucide="building-2" class="w-3 h-3"></i> ${a.department} 
                        <span class="w-1 h-1 bg-gray-600 rounded-full"></span> 
                        <span class="text-emerald-300">Qty: ${a.quantity}</span>
                    </p>
                  </div>
                  <span class="text-xs font-mono bg-black/30 px-2 py-1 rounded text-gray-400 border border-white/10">
                    ${a.barcode}
                  </span>
              </div>
              <div class="mt-3 pt-3 border-t border-white/5 flex justify-between items-center">
                  <span class="text-xs text-gray-500">${timeString}</span>
                  <span class="text-xs text-gray-500">Recently Updated</span>
              </div>
            </div>
            `;
        });

        // Re-init icons for new content
        lucide.createIcons();
    });
