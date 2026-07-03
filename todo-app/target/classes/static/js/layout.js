function renderSidebar(activePage) {
  const user = getCurrentUser() || { name: "User", email: "" };
  const initial = (user.name || "U").charAt(0).toUpperCase();

  const items = [
    { key: "dashboard", href: "dashboard.html", icon: "🏠", label: "Dashboard" },
    { key: "my-tasks", href: "my-tasks.html", icon: "📋", label: "My Tasks" },
    { key: "add-task", href: "add-task.html", icon: "➕", label: "Add New Task" },
  ];

  const navHtml = items.map(item => `
    <a href="${item.href}" class="${activePage === item.key ? 'active' : ''}">
      <span>${item.icon}</span><span>${item.label}</span>
    </a>
  `).join("");

  return `
    <aside class="sidebar">
      <div class="brand"><span class="box">✓</span> Todo App</div>
      <nav>
        ${navHtml}
        <a href="#" id="logoutLink"><span>↪</span><span>Logout</span></a>
      </nav>
      <div class="user-box">
        <div class="avatar">${initial}</div>
        <div>
          <div class="name">${user.name}</div>
          <div class="email">${user.email}</div>
        </div>
      </div>
    </aside>
  `;
}

function attachLogoutHandler() {
  const link = document.getElementById("logoutLink");
  if (link) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      clearSession();
      window.location.href = "logout.html";
    });
  }
}

function priorityBadgeClass(priority) {
  if (!priority) return "medium";
  return priority.toLowerCase();
}
function statusBadgeClass(status) {
  return status === "Completed" ? "completed" : "pending";
}
function escapeHtml(str) {
  if (str == null) return "";
  return String(str).replace(/[&<>"']/g, s => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[s]));
}
