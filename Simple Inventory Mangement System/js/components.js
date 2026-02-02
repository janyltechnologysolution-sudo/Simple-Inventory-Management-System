// js/components.js

// Sidebar Links Configuration
const SIDEBAR_CONFIG = {
    admin: [
        { name: "Dashboard", icon: "layout-dashboard", href: "admin-dashboard.html", id: "dashboard" },
        { name: "All Assets", icon: "database", href: "items.html", id: "items" },
        // Fixed: Maintenance doesn't actally list requests, requests.html does. 
        // Based on user files, requests.html seems more appropriate for "Access Requests"
        { name: "Access Requests", icon: "user-plus", href: "requests.html", id: "requests", badgeId: "pendingBadge" },
        { name: "Manage Users", icon: "users", href: "manage-users.html", id: "users" },
        { name: "Audit Logs", icon: "shield-check", href: "audit.html", id: "audit" },
        { name: "Requests & Issues", icon: "alert-circle", href: "admin-issues.html", id: "issues" },
        { name: "Export Assets Data", icon: "database-down", href: "download-assets-data.html", id: "download-data" }
    ],
    user: [
        { name: "Dashboard", icon: "layout-dashboard", href: "users-dashboard.html", id: "dashboard" },
        { name: "View Assets", icon: "package-search", href: "user-view-assets.html", id: "view-assets" },
        { name: "Request Item", icon: "file-plus-2", href: "request-item.html", id: "request" },
        { name: "Report Issue", icon: "alert-triangle", href: "report-issue.html", id: "report" }
    ]
};

/**
 * Renders the Sidebar into the <nav> element.
 * @param {string} role - 'admin' or 'user'
 * @param {string} activePageId - The 'id' of the current page to highlight
 */
function initSidebar(role, activePageId) {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) {
        console.error("Sidebar container #sidebar-nav not found!");
        return;
    }

    const links = SIDEBAR_CONFIG[role] || [];

    // Clear existing (if any)
    nav.innerHTML = "";

    links.forEach(link => {
        const a = document.createElement("a");
        a.href = link.href;
        a.className = `sidebar-link flex items-center space-x-4 p-4 rounded-xl group transition-all duration-200 ${activePageId === link.id ? "sidebar-link-active" : "hover:bg-emerald-500/10"
            }`;

        // If active, icon is emerald, else gray turning emerald on hover
        const iconColor = activePageId === link.id
            ? "text-emerald-400"
            : "text-gray-400 group-hover:text-emerald-400";

        let html = `
            <i data-lucide="${link.icon}" class="w-6 h-6 transition-colors ${iconColor}"></i>
            <span class="${activePageId === link.id ? 'text-white' : 'text-gray-300 group-hover:text-white'}">${link.name}</span>
        `;

        // Badge logic (for Pending Requests)
        if (link.badgeId) {
            html += `
            <span id="${link.badgeId}" class="ml-auto bg-red-600/90 text-white text-xs px-2.5 py-1 rounded-full font-bold shadow-lg hidden">0</span>
            `;
        } // 'hidden' by default, shown by dashboard logic if > 0

        a.innerHTML = html;
        nav.appendChild(a);
    });

    // Re-initialize icons since we added new i tags
    if (window.lucide) {
        window.lucide.createIcons();
    }
}
