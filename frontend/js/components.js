
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

function renderSidebar(activePage) {
  const menuGroups = [
    {
      title: "OVERVIEW",
      items: [
        { id: "dashboard", icon: "◫", label: "Dashboard" },
        { id: "traffic", icon: "⌁", label: "Live Traffic" },
        { id: "anomaly", icon: "⚠", label: "Anomaly Detection" }
      ]
    },
    {
      title: "SECURITY OPERATIONS",
      items: [
        { id: "defense", icon: "⬡", label: "Defense Center" },
        { id: "agents", icon: "◈", label: "Agent Swarm" },
        { id: "labeling", icon: "▤", label: "Labeling Center" },
        { id: "evaluation", icon: "◷", label: "Detection Evaluation" }
      ]
    },
    {
      title: "THREAT INTELLIGENCE",
      items: [
        { id: "url", icon: "↗", label: "URL Inspector" },
        { id: "file", icon: "▧", label: "File Analyzer" },
        { id: "source", icon: "⌘", label: "Source Code Scanner" },
        { id: "graph", icon: "◎", label: "Threat Graph" },
        { id: "osint", icon: "⌕", label: "OSINT Center" }
      ]
    },
    {
      title: "SYSTEM",
      items: [
        { id: "reports", icon: "▥", label: "Reports" },
        { id: "settings", icon: "⚙", label: "Settings" }
      ]
    }
  ];

  return `
        <aside class="sidebar">

            <div class="brand">
                <div class="brand-icon">
                    <img src="assets/KOI.jpeg" alt="KOI" width="38" height="38">
                </div>

                <div class="brand-text">
                    <h2><span class="brand-accent">K</span>EEP <span class="brand-accent">O</span>UT <span class="brand-accent">I</span>NTRUDERS</h2>
                    <small>Detect. Analyze. Defend.</small>
                </div>
            </div>

            <div class="sidebar-status">
                <span class="status-dot"></span>
                FRONTEND DEMO
            </div>

            <nav class="sidebar-nav">

                ${menuGroups.map(group => `
                    <div class="menu-group">

                        <p class="menu-title">${group.title}</p>

                        ${group.items.map(item => `
                            <button
                                type="button"
                                class="nav-item ${activePage === item.id ? "active" : ""}"
                                data-page="${item.id}"
                                ${activePage === item.id ? 'aria-current="page"' : ""}
                            >
                                <span class="nav-icon" aria-hidden="true">${item.icon}</span>
                                <span>${item.label}</span>
                            </button>
                        `).join("")}

                    </div>
                `).join("")}

            </nav>

        </aside>
    `;
}


function renderNavbar(title) {
  return `
        <header class="navbar">

            <div class="navbar-title">
                <div class="breadcrumb">
                    KEEP OUT INTRUDERS / ${title.toUpperCase()}
                </div>

                <h1>${title}</h1>
            </div>

            <div class="navbar-actions">

                <div class="system-indicator">
                    <span class="status-dot"></span>
                    Simulation Mode Active
                </div>

                <div class="notifications-wrapper">
                    <button
                        type="button"
                        id="notificationsButton"
                        class="icon-button"
                        aria-label="Notifications"
                        aria-expanded="false"
                        aria-controls="notificationsPanel"
                        title="Notifications"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                        </svg>
                    </button>

                    <div id="notificationsPanel" class="notifications-panel" role="region" aria-label="Notifications" hidden>
                        <div class="notifications-header">
                            <strong>System Notifications</strong>
                            <span class="panel-tag">DEMO</span>
                        </div>
                        <p class="notifications-empty">
                            Demo mode active. Backend, Detection Engine, and Agent Swarm are not connected yet.
                        </p>
                    </div>
                </div>

            </div>

        </header>
    `;
}
