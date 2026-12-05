const pageTitles = {
  dashboard: "Dashboard",
  traffic: "Live Traffic",
  anomaly: "Anomaly Detection",
  defense: "Defense Center",
  agents: "Agent Swarm",
  labeling: "Labeling Center",
  evaluation: "Detection Evaluation",
  url: "URL Analyzer",
  file: "File Analyzer",
  source: "Source Code Scanner",
  graph: "Threat Graph",
  osint: "OSINT / Threat Intelligence",
  reports: "Security Reports",
  settings: "Settings"
};

let activePage = "dashboard";
let trafficChart = null;
let threatGraphInstance = null;

const app = document.getElementById("app");

function escapeFileText(value) {
  return escapeHTML(value);
}

function showInlineFeedback(elementId, message, variant = "info") {
  const box = document.getElementById(elementId);

  if (!box) return;

  box.className = `inline-feedback ${variant}`;
  box.textContent = message;
  box.hidden = false;
}

function clearInlineFeedback(elementId) {
  const box = document.getElementById(elementId);

  if (!box) return;

  box.hidden = true;
  box.textContent = "";
}

function initializeTrafficChart() {
  const canvas = document.getElementById("trafficChart");

  if (!canvas || typeof Chart === "undefined") {
    return;
  }

  if (trafficChart) {
    trafficChart.destroy();
    trafficChart = null;
  }

  trafficChart = new Chart(canvas, {
    type: "line",

    data: {
      labels: ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"],

      datasets: [
        {
          label: "Incoming Traffic",
          data: [12, 19, 15, 25, 18, 30, 24],
          borderColor: "#3987ff",
          backgroundColor: "rgba(57, 135, 255, 0.10)",
          fill: true,
          tension: 0.4
        },
        {
          label: "Outgoing Traffic",
          data: [8, 12, 10, 18, 14, 22, 17],
          borderColor: "#21c78a",
          backgroundColor: "rgba(33, 199, 138, 0.08)",
          fill: true,
          tension: 0.4
        }
      ]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "#9ca9bd",
            usePointStyle: true,
            padding: 20
          }
        }
      },

      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#8491a5" }
        },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(255,255,255,0.06)" },
          ticks: { color: "#8491a5" }
        }
      }
    }
  });
}

function renderPage() {
  if (!pageTitles[activePage]) {
    activePage = "dashboard";
  }

  const currentTitle = pageTitles[activePage];

  const pageRenderers = {
    dashboard: renderDashboard,
    traffic: renderTraffic,
    anomaly: renderAnomaly,
    defense: renderDefense,
    agents: renderAgents,
    labeling: renderLabeling,
    evaluation: renderEvaluation,
    url: renderURLAnalyzer,
    file: renderFileAnalyzer,
    source: renderSourceScanner,
    graph: renderThreatGraph,
    osint: renderOSINT,
    reports: renderReports,
    settings: renderSettings
  };

  const renderContent = pageRenderers[activePage];
  const content = renderContent ? renderContent() : renderPlaceholder(currentTitle);

  const sidebar = document.querySelector(".sidebar");
  const sidebarNav = document.querySelector(".sidebar-nav");
  const savedSidebarScroll = sidebar ? sidebar.scrollTop : 0;
  const savedNavScroll = sidebarNav ? sidebarNav.scrollTop : 0;

  app.innerHTML = `
        <div class="app-layout">

            ${renderSidebar(activePage)}

            <main class="main-content">

                ${renderNavbar(currentTitle)}

                ${content}

            </main>

        </div>
    `;

  const newSidebar = document.querySelector(".sidebar");
  const newSidebarNav = document.querySelector(".sidebar-nav");

  if (newSidebar) {
    newSidebar.scrollTop = savedSidebarScroll;
  }

  if (newSidebarNav) {
    newSidebarNav.scrollTop = savedNavScroll;
  }

  if (activePage !== "dashboard" && trafficChart) {
    trafficChart.destroy();
    trafficChart = null;
  }

  if (activePage !== "graph" && threatGraphInstance) {
    threatGraphInstance.destroy();
    threatGraphInstance = null;
  }

  const pageInitializers = {
    dashboard: initializeTrafficChart,
    traffic: initializeTrafficPage,
    anomaly: initializeAnomalyPage,
    defense: initializeDefensePage,
    agents: initializeAgentsPage,
    labeling: initializeLabelingPage,
    evaluation: initializeEvaluationPage,
    url: initializeURLAnalyzer,
    file: initializeFileAnalyzer,
    source: initializeSourceScanner,
    graph: initializeThreatGraph,
    osint: initializeOSINTPage,
    reports: initializeReportsPage,
    settings: initializeSettingsPage
  };

  const initPage = pageInitializers[activePage];
  if (initPage) {
    initPage();
  }
}

function toggleNotifications(forceOpen) {
  const button = document.getElementById("notificationsButton");
  const panel = document.getElementById("notificationsPanel");

  if (!button || !panel) {
    return;
  }

  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : panel.hidden;
  panel.hidden = !shouldOpen;
  button.setAttribute("aria-expanded", String(shouldOpen));
}

app.addEventListener("click", function (event) {
  const notificationsBtn = event.target.closest("#notificationsButton");
  if (notificationsBtn) {
    toggleNotifications();
    return;
  }

  if (!event.target.closest(".notifications-wrapper")) {
    toggleNotifications(false);
  }

  const button = event.target.closest("[data-page]");
  if (!button) {
    return;
  }

  const selectedPage = button.dataset.page;
  if (!pageTitles[selectedPage]) {
    return;
  }

  activePage = selectedPage;
  renderPage();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    toggleNotifications(false);
  }
});

// Live traffic monitoring (demo dataset until backend integration)
const trafficData = [
  {
    time: "10:21:05",
    source: "192.168.1.10",
    destination: "8.8.8.8",
    protocol: "UDP",
    size: "512 B",
    direction: "Incoming",
    status: "Normal"
  },
  {
    time: "10:21:08",
    source: "192.168.1.15",
    destination: "192.168.1.1",
    protocol: "TCP",
    size: "1024 B",
    direction: "Outgoing",
    status: "Normal"
  },
  {
    time: "10:21:12",
    source: "192.168.1.25",
    destination: "10.0.0.5",
    protocol: "TCP",
    size: "2048 B",
    direction: "Incoming",
    status: "Suspicious"
  },
  {
    time: "10:21:15",
    source: "192.168.1.30",
    destination: "1.1.1.1",
    protocol: "DNS",
    size: "256 B",
    direction: "Outgoing",
    status: "Normal"
  },
  {
    time: "10:21:19",
    source: "192.168.1.40",
    destination: "192.168.1.1",
    protocol: "ICMP",
    size: "128 B",
    direction: "Incoming",
    status: "Normal"
  }
];

function updateTrafficSummary(data) {
  const totalEl = document.getElementById("totalPackets");
  const incomingEl = document.getElementById("incomingPackets");
  const outgoingEl = document.getElementById("outgoingPackets");
  const suspiciousEl = document.getElementById("suspiciousPackets");

  if (!totalEl || !incomingEl || !outgoingEl || !suspiciousEl) {
    return;
  }

  const incoming = data.filter(p => p.direction === "Incoming").length;
  const outgoing = data.filter(p => p.direction === "Outgoing").length;
  const suspicious = data.filter(p => p.status === "Suspicious").length;

  totalEl.textContent = String(data.length);
  incomingEl.textContent = String(incoming);
  outgoingEl.textContent = String(outgoing);
  suspiciousEl.textContent = String(suspicious);
}

function renderTrafficTable(data) {
  const tableBody = document.getElementById("trafficTableBody");

  if (!tableBody) return;

  if (data.length === 0) {
    tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    No traffic records match the current filters. Clear search or reset filters to view packets.
                </td>
            </tr>
        `;
  } else {
    tableBody.innerHTML = data.map(packet => `
            <tr>
                <td>${escapeHTML(packet.time)}</td>
                <td>${escapeHTML(packet.source)}</td>
                <td>${escapeHTML(packet.destination)}</td>
                <td>${escapeHTML(packet.protocol)}</td>
                <td>${escapeHTML(packet.size)}</td>
                <td>
                    <span class="${packet.direction === "Incoming"
        ? "direction-in"
        : "direction-out"}">
                        ${escapeHTML(packet.direction)}
                    </span>
                </td>
                <td>
                    <span class="severity ${packet.status === "Suspicious"
        ? "high"
        : "low"
      }">
                        ${escapeHTML(packet.status)}
                    </span>
                </td>
            </tr>
        `).join("");
  }

  updateTrafficSummary(data);

  const count = document.getElementById("trafficRecordCount");

  if (count) {
    count.textContent = `Showing ${data.length} of ${trafficData.length} records`;
  }
}

function filterTraffic() {
  const search = document
    .getElementById("trafficSearch")
    ?.value.trim()
    .toLowerCase() || "";

  const protocol = document
    .getElementById("protocolFilter")
    ?.value || "all";

  const status = document
    .getElementById("statusFilter")
    ?.value || "all";

  const filtered = trafficData.filter(packet => {
    const matchSearch =
      packet.source.toLowerCase().includes(search) ||
      packet.destination.toLowerCase().includes(search);

    const matchProtocol =
      protocol === "all" || packet.protocol === protocol;

    const matchStatus =
      status === "all" || packet.status === status;

    return matchSearch && matchProtocol && matchStatus;
  });

  renderTrafficTable(filtered);
}

function initializeTrafficPage() {
  const search = document.getElementById("trafficSearch");
  const protocol = document.getElementById("protocolFilter");
  const status = document.getElementById("statusFilter");
  const refresh = document.getElementById("refreshTraffic");

  if (!search || !protocol || !status || !refresh) return;

  renderTrafficTable(trafficData);

  search.addEventListener("input", filterTraffic);
  protocol.addEventListener("change", filterTraffic);
  status.addEventListener("change", filterTraffic);

  refresh.addEventListener("click", () => {
    filterTraffic();
    const count = document.getElementById("trafficRecordCount");
    if (count) {
      count.textContent = `${count.textContent} (refreshed)`;
    }
  });
}

// Anomaly detection (demo dataset until backend integration)
const anomalyData = [
  {
    id: "ANO-001",
    detection: "Port Scanning",
    source: "192.168.1.25",
    type: "Network Attack",
    severity: "High",
    score: 92,
    status: "Detected",
    description: "Multiple connection attempts to different destination ports."
  },
  {
    id: "ANO-002",
    detection: "Unusual DNS Activity",
    source: "192.168.1.30",
    type: "DNS Anomaly",
    severity: "Medium",
    score: 68,
    status: "Investigating",
    description: "Unusual DNS request frequency detected."
  },
  {
    id: "ANO-003",
    detection: "Traffic Spike",
    source: "192.168.1.40",
    type: "Traffic Anomaly",
    severity: "Medium",
    score: 71,
    status: "Detected",
    description: "Network traffic volume increased unexpectedly."
  },
  {
    id: "ANO-004",
    detection: "Repeated Connection",
    source: "192.168.1.50",
    type: "Connection Anomaly",
    severity: "Low",
    score: 32,
    status: "Resolved",
    description: "Repeated connections to the same destination."
  },
  {
    id: "ANO-005",
    detection: "Suspicious Outbound Traffic",
    source: "192.168.1.60",
    type: "Network Anomaly",
    severity: "High",
    score: 88,
    status: "Investigating",
    description: "Unusual outbound traffic pattern detected."
  }
];

function renderAnomalyTable(data) {
  const tableBody = document.getElementById("anomalyTableBody");

  if (!tableBody) return;

  if (data.length === 0) {
    tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    No anomalies match the current filters. Clear search or reset filters to view detections.
                </td>
            </tr>
        `;
  } else {
    tableBody.innerHTML = data.map(item => `
            <tr>
                <td>${escapeHTML(item.detection)}</td>
                <td>${escapeHTML(item.source)}</td>
                <td>${escapeHTML(item.type)}</td>
                <td>
                    <span class="severity ${item.severity === "High"
        ? "high"
        : item.severity === "Medium"
          ? "medium"
          : "low"
      }">
                        ${escapeHTML(item.severity)}
                    </span>
                </td>
                <td>
                    <span class="risk-score ${item.severity === "High"
        ? "risk-high"
        : item.severity === "Medium"
          ? "risk-medium"
          : "risk-low"
      }">
                        ${item.score}/100
                    </span>
                </td>
                <td>${escapeHTML(item.status)}</td>
                <td>
                    <button
                        type="button"
                        class="anomaly-action"
                        data-anomaly-id="${escapeHTML(item.id)}">
                        Details
                    </button>
                </td>
            </tr>
        `).join("");
  }

  const count = document.getElementById("anomalyRecordCount");

  if (count) {
    count.textContent = `Showing ${data.length} of ${anomalyData.length} records`;
  }
}

function filterAnomalies() {
  const search = document
    .getElementById("anomalySearch")
    ?.value.trim()
    .toLowerCase() || "";

  const severity = document
    .getElementById("severityFilter")
    ?.value || "all";

  const status = document
    .getElementById("anomalyStatusFilter")
    ?.value || "all";

  const filtered = anomalyData.filter(item => {
    const matchSearch =
      item.detection.toLowerCase().includes(search) ||
      item.source.toLowerCase().includes(search) ||
      item.type.toLowerCase().includes(search);

    const matchSeverity =
      severity === "all" || item.severity === severity;

    const matchStatus =
      status === "all" || item.status === status;

    return matchSearch && matchSeverity && matchStatus;
  });

  renderAnomalyTable(filtered);
}

function showAnomalyDetails(id) {
  const item = anomalyData.find(anomaly => anomaly.id === id);
  const detail = document.getElementById("anomalyDetail");

  if (!item || !detail) return;

  detail.innerHTML = `
        <div class="anomaly-detail-grid">

            <div class="anomaly-detail-item">
                <span>Detection ID</span>
                <strong>${escapeHTML(item.id)}</strong>
            </div>

            <div class="anomaly-detail-item">
                <span>Detection Name</span>
                <strong>${escapeHTML(item.detection)}</strong>
            </div>

            <div class="anomaly-detail-item">
                <span>Source IP</span>
                <strong>${escapeHTML(item.source)}</strong>
            </div>

            <div class="anomaly-detail-item">
                <span>Detection Type</span>
                <strong>${escapeHTML(item.type)}</strong>
            </div>

            <div class="anomaly-detail-item">
                <span>Severity</span>
                <strong>${escapeHTML(item.severity)}</strong>
            </div>

            <div class="anomaly-detail-item">
                <span>Risk Score</span>
                <strong>${item.score}/100</strong>
            </div>

            <div class="anomaly-detail-item">
                <span>Status</span>
                <strong>${escapeHTML(item.status)}</strong>
            </div>

            <div class="anomaly-detail-item">
                <span>Description</span>
                <strong>${escapeHTML(item.description)}</strong>
            </div>

        </div>
    `;
}

function updateAnomalyStats(data) {
  const totalEl = document.getElementById("anomalyTotalCount");
  const highEl = document.getElementById("anomalyHighCount");
  const mediumEl = document.getElementById("anomalyMediumCount");
  const investigatingEl = document.getElementById("anomalyInvestigatingCount");

  if (!totalEl || !highEl || !mediumEl || !investigatingEl) {
    return;
  }

  totalEl.textContent = String(data.length);
  highEl.textContent = String(data.filter(item => item.severity === "High").length);
  mediumEl.textContent = String(data.filter(item => item.severity === "Medium").length);
  investigatingEl.textContent = String(data.filter(item => item.status === "Investigating").length);
}

function initializeAnomalyPage() {
  const search = document.getElementById("anomalySearch");
  const severityFilter = document.getElementById("severityFilter");
  const statusFilter = document.getElementById("anomalyStatusFilter");
  const tableBody = document.getElementById("anomalyTableBody");

  if (!search || !severityFilter || !statusFilter || !tableBody) return;

  updateAnomalyStats(anomalyData);
  renderAnomalyTable(anomalyData);

  search.addEventListener("input", filterAnomalies);
  severityFilter.addEventListener("change", filterAnomalies);
  statusFilter.addEventListener("change", filterAnomalies);

  tableBody.addEventListener("click", event => {
    const button = event.target.closest("[data-anomaly-id]");

    if (button) {
      showAnomalyDetails(button.dataset.anomalyId);
    }
  });
}

// Defense center (simulation state until backend integration)
let defenseData = [
  {
    ip: "192.168.1.25",
    status: "Blocked",
    date: "10:15:20"
  },
  {
    ip: "192.168.1.30",
    status: "Allowed",
    date: "10:18:42"
  },
  {
    ip: "192.168.1.60",
    status: "Blocked",
    date: "10:20:10"
  },
  {
    ip: "192.168.1.10",
    status: "Allowed",
    date: "10:22:35"
  }
];

let defenseHistory = [
  {
    time: "10:22:35",
    ip: "192.168.1.10",
    action: "Allow",
    result: "Success"
  },
  {
    time: "10:20:10",
    ip: "192.168.1.60",
    action: "Block",
    result: "Success"
  }
];

function renderDefenseTable() {
  const body = document.getElementById("defenseTableBody");

  if (!body) return;

  body.innerHTML = defenseData.map((item, index) => `
        <tr>
            <td>${escapeHTML(item.ip)}</td>
            <td>
                <span class="severity ${item.status === "Blocked" ? "high" : "low"}">
                    ${escapeHTML(item.status)}
                </span>
            </td>
            <td>${escapeHTML(item.date)}</td>
            <td>
                <button
                    type="button"
                    class="defense-action ${item.status === "Blocked" ? "" : "remove"}"
                    data-defense-index="${index}">
                    ${item.status === "Blocked" ? "Unblock" : "Block"}
                </button>
            </td>
        </tr>
    `).join("");

  updateDefenseStats();
}

function renderDefenseHistory() {
  const body = document.getElementById("defenseHistoryBody");

  if (!body) return;

  body.innerHTML = defenseHistory.map(item => `
        <tr>
            <td>${escapeHTML(item.time)}</td>
            <td>${escapeHTML(item.ip)}</td>
            <td>${escapeHTML(item.action)}</td>
            <td>
                <span class="severity low">${escapeHTML(item.result)}</span>
            </td>
        </tr>
    `).join("");
}

function updateDefenseStats() {
  const blocked = defenseData.filter(item => item.status === "Blocked").length;
  const allowed = defenseData.filter(item => item.status === "Allowed").length;
  const pending = anomalyData.filter(item => item.status === "Investigating").length;

  const blockedEl = document.getElementById("blockedCount");
  const allowedEl = document.getElementById("allowedCount");
  const actionEl = document.getElementById("actionCount");
  const pendingEl = document.getElementById("pendingCount");

  if (blockedEl) blockedEl.textContent = String(blocked);
  if (allowedEl) allowedEl.textContent = String(allowed);
  if (actionEl) actionEl.textContent = String(defenseHistory.length);
  if (pendingEl) pendingEl.textContent = String(pending);
}

function initializeDefensePage() {
  const addButton = document.getElementById("addIPButton");
  const tableBody = document.getElementById("defenseTableBody");

  if (!addButton || !tableBody) return;

  renderDefenseTable();
  renderDefenseHistory();

  addButton.addEventListener("click", () => {
    const input = document.getElementById("newIP");
    const status = document.getElementById("newIPStatus");
    const ip = input.value.trim();

    const ipv4Pattern = /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;

    if (!ipv4Pattern.test(ip)) {
      showInlineFeedback("defenseFeedback", "Please enter a valid IPv4 address.", "error");
      return;
    }

    const exists = defenseData.some(item => item.ip === ip);

    if (exists) {
      showInlineFeedback("defenseFeedback", "This IP address already exists in the list.", "error");
      return;
    }

    const currentTime = new Date().toLocaleTimeString("en-GB");

    defenseData.push({
      ip: ip,
      status: status.value,
      date: currentTime
    });

    defenseHistory.unshift({
      time: currentTime,
      ip: ip,
      action: status.value === "Blocked" ? "Block" : "Allow",
      result: "Success"
    });

    input.value = "";
    showInlineFeedback("defenseFeedback", `${ip} added as ${status.value}.`, "success");

    renderDefenseTable();
    renderDefenseHistory();
  });

  tableBody.addEventListener("click", event => {
    const button = event.target.closest("[data-defense-index]");

    if (!button) return;

    const index = Number(button.dataset.defenseIndex);
    const item = defenseData[index];

    if (!item) return;

    const newStatus = item.status === "Blocked" ? "Allowed" : "Blocked";
    const action = newStatus === "Blocked" ? "Block" : "Unblock";

    item.status = newStatus;

    const currentTime = new Date().toLocaleTimeString("en-GB");

    defenseHistory.unshift({
      time: currentTime,
      ip: item.ip,
      action: action,
      result: "Success"
    });

    showInlineFeedback("defenseFeedback", `${action}ed ${item.ip} in simulation.`, "info");
    renderDefenseTable();
    renderDefenseHistory();
  });
}

// Agent swarm (simulation representation; live execution requires backend orchestrator)
const agentData = [
  {
    id: "AGT-001",
    name: "Detection Agent",
    icon: "◉",
    description: "Monitors network traffic and identifies suspicious activities.",
    status: "Active",
    tasks: 8
  },
  {
    id: "AGT-002",
    name: "Threat Intelligence Agent",
    icon: "◎",
    description: "Analyzes threat indicators and enriches security information.",
    status: "Active",
    tasks: 5
  },
  {
    id: "AGT-003",
    name: "Analysis Agent",
    icon: "◇",
    description: "Investigates detected anomalies and evaluates potential risks.",
    status: "Idle",
    tasks: 3
  },
  {
    id: "AGT-004",
    name: "Defense Agent",
    icon: "⬡",
    description: "Reviews threats and recommends appropriate defensive actions.",
    status: "Active",
    tasks: 2
  }
];

const agentTaskData = [
  {
    agent: "Detection Agent",
    task: "Network traffic inspection",
    time: "10:20:15",
    result: "Completed"
  },
  {
    agent: "Threat Intelligence Agent",
    task: "Threat indicator analysis",
    time: "10:21:30",
    result: "Completed"
  },
  {
    agent: "Analysis Agent",
    task: "Anomaly investigation",
    time: "10:22:10",
    result: "Pending"
  },
  {
    agent: "Defense Agent",
    task: "Defense recommendation",
    time: "10:23:45",
    result: "Completed"
  }
];

function renderAgentCards() {
  const container = document.getElementById("agentCards");

  if (!container) return;

  container.innerHTML = agentData.map(agent => `
        <div class="agent-card">

            <div class="agent-card-header">
                <div class="agent-icon" aria-hidden="true">
                    ${agent.icon}
                </div>

                <span class="agent-status ${agent.status.toLowerCase()}">
                    ${escapeHTML(agent.status)}
                </span>
            </div>

            <h4>${escapeHTML(agent.name)}</h4>

            <p>${escapeHTML(agent.description)}</p>

            <div class="agent-task-count">
                Agent ID: ${escapeHTML(agent.id)}
                <br>
                Assigned Tasks: ${agent.tasks}
            </div>

        </div>
    `).join("");
}

function renderAgentTasks() {
  const body = document.getElementById("agentTaskBody");

  if (!body) return;

  body.innerHTML = agentTaskData.map(task => `
        <tr>
            <td>${escapeHTML(task.agent)}</td>
            <td>${escapeHTML(task.task)}</td>
            <td>${escapeHTML(task.time)}</td>
            <td>
                <span class="severity ${task.result === "Completed" ? "low" : "medium"}">
                    ${escapeHTML(task.result)}
                </span>
            </td>
        </tr>
    `).join("");
}

function initializeAgentsPage() {
  const container = document.getElementById("agentCards");

  if (!container) return;

  renderAgentCards();
  renderAgentTasks();

  const active = agentData.filter(agent => agent.status === "Active").length;
  const idle = agentData.filter(agent => agent.status === "Idle").length;
  const totalTasks = agentData.reduce((sum, agent) => sum + agent.tasks, 0);

  document.getElementById("totalAgents").textContent = String(agentData.length);
  document.getElementById("activeAgents").textContent = String(active);
  document.getElementById("idleAgents").textContent = String(idle);
  document.getElementById("completedTasks").textContent = String(totalTasks);
}

// Labeling center (manual operator ground-truth prototype)
let labelingData = [
  {
    id: "LBL-001",
    source: "192.168.1.10",
    detection: "Normal Traffic",
    label: "Benign",
    updated: "10:10:20"
  },
  {
    id: "LBL-002",
    source: "192.168.1.25",
    detection: "Port Scanning",
    label: "Malicious",
    updated: "10:15:30"
  },
  {
    id: "LBL-003",
    source: "192.168.1.30",
    detection: "Unusual DNS Activity",
    label: "Suspicious",
    updated: "10:18:40"
  },
  {
    id: "LBL-004",
    source: "192.168.1.40",
    detection: "Unknown Activity",
    label: "Unknown",
    updated: "10:20:10"
  },
  {
    id: "LBL-005",
    source: "192.168.1.50",
    detection: "Repeated Connection",
    label: "Benign",
    updated: "10:22:15"
  }
];

let editingLabelId = null;

function getLabelClass(label) {
  const classes = {
    Benign: "low",
    Malicious: "high",
    Suspicious: "medium",
    Unknown: "neutral"
  };

  return classes[label] || "neutral";
}

function getFilteredLabelingData() {
  const search = document.getElementById("labelSearch")?.value.trim().toLowerCase() || "";
  const label = document.getElementById("labelFilter")?.value || "all";

  return labelingData.filter(item => {
    const matchSearch =
      item.source.toLowerCase().includes(search) ||
      item.detection.toLowerCase().includes(search);

    const matchLabel = label === "all" || item.label === label;

    return matchSearch && matchLabel;
  });
}

function renderLabelTable(data) {
  const body = document.getElementById("labelTableBody");

  if (!body) return;

  if (data.length === 0) {
    body.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    No labeling records match the current filters. Clear search or select All Labels.
                </td>
            </tr>
        `;
  } else {
    const labelOptions = ["Benign", "Malicious", "Suspicious", "Unknown"];

    body.innerHTML = data.map(item => `
            <tr>
                <td>${escapeHTML(item.source)}</td>
                <td>${escapeHTML(item.detection)}</td>
                <td>
                    <span class="severity ${getLabelClass(item.label)}">
                        ${escapeHTML(item.label)}
                    </span>
                </td>
                <td>${escapeHTML(item.updated)}</td>
                <td>
                    ${editingLabelId === item.id
        ? `<div class="label-edit-controls">
                            <label for="labelSelect-${escapeHTML(item.id)}" class="sr-only">New label for ${escapeHTML(item.source)}</label>
                            <select id="labelSelect-${escapeHTML(item.id)}" class="label-select" data-label-select="${escapeHTML(item.id)}">
                                ${labelOptions.map(opt => `<option value="${opt}" ${item.label === opt ? "selected" : ""}>${opt}</option>`).join("")}
                            </select>
                            <button type="button" class="label-action save" data-save-label="${escapeHTML(item.id)}">Save</button>
                            <button type="button" class="label-action cancel" data-cancel-label="${escapeHTML(item.id)}">Cancel</button>
                           </div>`
        : `<button
                            type="button"
                            class="label-action"
                            data-label-id="${escapeHTML(item.id)}">
                            Change Label
                           </button>`
      }
                </td>
            </tr>
        `).join("");
  }

  const count = document.getElementById("labelRecordCount");
  if (count) {
    count.textContent = `Showing ${data.length} of ${labelingData.length} records`;
  }
}

function updateLabelStats() {
  const labels = ["Benign", "Malicious", "Suspicious", "Unknown"];

  labels.forEach(label => {
    const count = labelingData.filter(item => item.label === label).length;
    const element = document.getElementById(label.toLowerCase() + "Count");

    if (element) element.textContent = String(count);
  });
}

function renderLabelDistribution() {
  const container = document.getElementById("labelDistribution");

  if (!container) return;

  const labels = [
    { name: "Benign", className: "benign" },
    { name: "Malicious", className: "malicious" },
    { name: "Suspicious", className: "suspicious" },
    { name: "Unknown", className: "unknown" }
  ];

  const total = labelingData.length;

  container.innerHTML = labels.map(label => {
    const count = labelingData.filter(item => item.label === label.name).length;
    const percentage = total ? (count / total) * 100 : 0;

    return `
            <div>
                <div class="label-bar-header">
                    <span>${label.name}</span>
                    <span>${count} (${percentage.toFixed(1)}%)</span>
                </div>

                <div class="label-bar-track">
                    <div
                        class="label-bar-fill ${label.className}"
                        style="width: ${percentage}%">
                    </div>
                </div>
            </div>
        `;
  }).join("");
}

function filterLabeling() {
  renderLabelTable(getFilteredLabelingData());
}

function initializeLabelingPage() {
  const search = document.getElementById("labelSearch");
  const filter = document.getElementById("labelFilter");
  const tableBody = document.getElementById("labelTableBody");

  if (!search || !filter || !tableBody) return;

  editingLabelId = null;
  renderLabelTable(labelingData);
  updateLabelStats();
  renderLabelDistribution();

  search.addEventListener("input", filterLabeling);
  filter.addEventListener("change", filterLabeling);

  tableBody.addEventListener("click", event => {
    const editBtn = event.target.closest("[data-label-id]");
    if (editBtn) {
      editingLabelId = editBtn.dataset.labelId;
      renderLabelTable(getFilteredLabelingData());
      document.querySelector(`[data-label-select="${editingLabelId}"]`)?.focus();
      return;
    }

    const cancelBtn = event.target.closest("[data-cancel-label]");
    if (cancelBtn) {
      editingLabelId = null;
      renderLabelTable(getFilteredLabelingData());
      return;
    }

    const saveBtn = event.target.closest("[data-save-label]");
    if (!saveBtn) return;

    const id = saveBtn.dataset.saveLabel;
    const item = labelingData.find(record => record.id === id);
    const select = document.querySelector(`[data-label-select="${id}"]`);

    if (!item || !select) return;

    item.label = select.value;
    item.updated = new Date().toLocaleTimeString("en-GB");
    editingLabelId = null;

    showInlineFeedback("labelFeedback", `Updated ${item.source} classification to ${item.label}.`, "success");
    renderLabelTable(getFilteredLabelingData());
    updateLabelStats();
    renderLabelDistribution();
  });

  tableBody.addEventListener("keydown", event => {
    if (event.key === "Escape" && editingLabelId !== null) {
      editingLabelId = null;
      renderLabelTable(getFilteredLabelingData());
    }
  });
}

// Detection evaluation (demonstration confusion matrix metrics)
const evaluationData = {
  tp: 80,
  tn: 90,
  fp: 10,
  fn: 20
};

function calculateEvaluation() {
  const { tp, tn, fp, fn } = evaluationData;
  const total = tp + tn + fp + fn;

  const accuracy = total ? (tp + tn) / total : 0;
  const precision = (tp + fp) ? tp / (tp + fp) : 0;
  const recall = (tp + fn) ? tp / (tp + fn) : 0;
  const f1 = (precision + recall) ? (2 * precision * recall) / (precision + recall) : 0;

  return { accuracy, precision, recall, f1 };
}

function initializeEvaluationPage() {
  const metrics = calculateEvaluation();

  const setText = (id, value) => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = String(value);
    }
  };

  setText("accuracyValue", (metrics.accuracy * 100).toFixed(2) + "%");
  setText("precisionValue", (metrics.precision * 100).toFixed(2) + "%");
  setText("recallValue", (metrics.recall * 100).toFixed(2) + "%");
  setText("f1Value", (metrics.f1 * 100).toFixed(2) + "%");

  setText("matrixTP", evaluationData.tp);
  setText("matrixTN", evaluationData.tn);
  setText("matrixFP", evaluationData.fp);
  setText("matrixFN", evaluationData.fn);

  setText("summaryTP", evaluationData.tp);
  setText("summaryTN", evaluationData.tn);
  setText("summaryFP", evaluationData.fp);
  setText("summaryFN", evaluationData.fn);
}

// URL analyzer (client-side heuristic demo; does not fetch or open submitted URLs)
function inspectURL(rawURL) {
  let parsedURL;

  try {
    parsedURL = new URL(rawURL.trim());

    if (!["http:", "https:"].includes(parsedURL.protocol)) {
      throw new Error("Unsupported protocol");
    }

    if (!parsedURL.hostname.includes(".")) {
      throw new Error("Invalid hostname");
    }
  } catch (error) {
    return {
      valid: false,
      message: "Invalid URL. Enter a valid HTTP or HTTPS URL."
    };
  }

  const hostname = parsedURL.hostname.toLowerCase();
  const fullURL = parsedURL.href;
  const indicators = [];

  let score = 0;

  if (parsedURL.protocol !== "https:") {
    score += 15;
    indicators.push("URL does not use HTTPS.");
  }

  if (fullURL.length > 100) {
    score += 10;
    indicators.push("Unusually long URL.");
  }

  const isIPv4 = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);

  if (isIPv4) {
    score += 20;
    indicators.push("URL uses an IP address instead of a domain name.");
  }

  if (hostname.includes("@") || parsedURL.username) {
    score += 25;
    indicators.push("URL contains embedded credentials or an @ character.");
  }

  const suspiciousKeywords = [
    "login",
    "verify",
    "secure",
    "account",
    "update",
    "password"
  ];

  const matchedKeywords = suspiciousKeywords.filter(keyword =>
    fullURL.toLowerCase().includes(keyword)
  );

  if (matchedKeywords.length > 0) {
    score += 10;
    indicators.push("Contains potentially sensitive keywords: " + matchedKeywords.join(", "));
  }

  const subdomainCount = Math.max(0, hostname.split(".").length - 2);

  if (subdomainCount >= 3) {
    score += 15;
    indicators.push("Contains multiple subdomains.");
  }

  score = Math.min(score, 100);

  let status = "Safe";
  if (score >= 50) {
    status = "Malicious";
  } else if (score >= 20) {
    status = "Suspicious";
  }

  if (indicators.length === 0) {
    indicators.push("No suspicious indicators found by the demo checks.");
  }

  return {
    valid: true,
    url: fullURL,
    domain: hostname,
    protocol: parsedURL.protocol.replace(":", "").toUpperCase(),
    length: fullURL.length,
    subdomains: subdomainCount,
    score,
    status,
    indicators
  };
}

function displayURLResult(result) {
  const panel = document.getElementById("urlResultPanel");
  const content = document.getElementById("urlResultContent");

  if (!panel || !content) return;

  panel.hidden = false;

  if (!result.valid) {
    content.innerHTML = `
            <div class="url-result-status suspicious">
                <div>
                    <strong>Invalid URL</strong>
                    <p>${escapeHTML(result.message)}</p>
                </div>
            </div>
        `;

    return;
  }

  const statusClass = result.status.toLowerCase();

  content.innerHTML = `
        <div class="url-result-content">

            <div class="url-result-status ${statusClass}">
                <div>
                    <strong>${escapeHTML(result.status)}</strong>
                    <p>Heuristic demo assessment</p>
                </div>

                <div class="url-risk-score">
                    ${result.score}/100
                </div>
            </div>

            <div class="url-details-grid">

                <div class="url-detail-item">
                    <span>Domain</span>
                    <strong>${escapeHTML(result.domain)}</strong>
                </div>

                <div class="url-detail-item">
                    <span>Protocol</span>
                    <strong>${escapeHTML(result.protocol)}</strong>
                </div>

                <div class="url-detail-item">
                    <span>URL Length</span>
                    <strong>${result.length} characters</strong>
                </div>

                <div class="url-detail-item">
                    <span>Subdomains</span>
                    <strong>${result.subdomains}</strong>
                </div>

            </div>

            <div>
                <h3>Risk Indicators</h3>

                <div class="url-indicators">
                    ${result.indicators.map(indicator => `
                        <div class="url-indicator">
                            <span aria-hidden="true">●</span>
                            <p>${escapeHTML(indicator)}</p>
                        </div>
                    `).join("")}
                </div>
            </div>

            <p class="url-hint">
                This result is based on simple URL heuristics.
                It does not confirm that a website is safe or malicious.
            </p>

        </div>
    `;

  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initializeURLAnalyzer() {
  const form = document.getElementById("urlAnalysisForm");

  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const input = document.getElementById("urlInput");
    const result = inspectURL(input.value);

    displayURLResult(result);
  });
}

// File analyzer (browser-side metadata and SHA-256 hashing; requires secure context for crypto.subtle)
function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));
  const size = bytes / Math.pow(1024, index);

  return size.toFixed(2) + " " + units[index];
}

async function calculateSHA256(file) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Web Crypto API requires a secure context (HTTPS or localhost).");
  }

  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

  return Array.from(new Uint8Array(hashBuffer))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function inspectFile(file) {
  const panel = document.getElementById("fileResultPanel");
  const content = document.getElementById("fileResultContent");

  if (!panel || !content) return;

  const fileName = file.name;
  const fileSize = formatFileSize(file.size);
  const fileType = file.type || "Unknown";
  const extension = fileName.includes(".")
    ? fileName.split(".").pop().toLowerCase()
    : "No extension";

  panel.hidden = false;
  content.innerHTML = `<p class="file-loading">Calculating SHA-256 hash...</p>`;

  try {
    const hash = await calculateSHA256(file);

    content.innerHTML = `
            <div class="file-result-content">

                <div class="file-metadata-grid">

                    <div class="file-metadata-item">
                        <span>File Name</span>
                        <strong>${escapeHTML(fileName)}</strong>
                    </div>

                    <div class="file-metadata-item">
                        <span>File Size</span>
                        <strong>${escapeHTML(fileSize)}</strong>
                    </div>

                    <div class="file-metadata-item">
                        <span>MIME Type</span>
                        <strong>${escapeHTML(fileType)}</strong>
                    </div>

                    <div class="file-metadata-item">
                        <span>Extension</span>
                        <strong>${escapeHTML(extension)}</strong>
                    </div>

                </div>

                <div class="file-hash-box">
                    <span>SHA-256 Hash</span>
                    <code>${escapeHTML(hash)}</code>
                </div>

                <div class="file-analysis-note">
                    <strong>Analysis Status: Metadata Completed</strong>
                    <p>
                        The file metadata and SHA-256 fingerprint
                        have been generated successfully.
                        Malware detection has not been performed.
                    </p>
                </div>

                <div>
                    <button
                        type="button"
                        class="file-remove-button"
                        id="removeFileButton">
                        Remove File
                    </button>
                </div>

            </div>
        `;

    document
      .getElementById("removeFileButton")
      .addEventListener("click", () => {
        panel.hidden = true;
        document.getElementById("fileInput").value = "";
      });

    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    content.innerHTML = `
            <div class="inline-feedback error">
                Unable to calculate file hash. Open via localhost or HTTPS to enable SHA-256 hashing.
            </div>
        `;
    console.error(error);
  }
}

function initializeFileAnalyzer() {
  const input = document.getElementById("fileInput");
  const browseButton = document.getElementById("browseFileButton");
  const dropzone = document.getElementById("fileDropzone");

  if (!input || !browseButton || !dropzone) return;

  browseButton.addEventListener("click", () => {
    input.click();
  });

  input.addEventListener("change", () => {
    const file = input.files[0];
    if (file) {
      inspectFile(file);
    }
  });

  dropzone.addEventListener("dragover", event => {
    event.preventDefault();
    dropzone.classList.add("drag-over");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("drag-over");
  });

  dropzone.addEventListener("drop", event => {
    event.preventDefault();
    dropzone.classList.remove("drag-over");

    const file = event.dataTransfer.files[0];
    if (file) {
      try {
        input.files = event.dataTransfer.files;
      } catch (_) {}
      inspectFile(file);
    }
  });
}

// Source code scanner (rule-based static pattern checks)
const sourceRules = [
  {
    category: "Command Execution",
    severity: "High",
    description: "Potential system command execution",
    pattern: /\bos\.system\s*\(|\bsubprocess\.(?:Popen|run|call)\s*\(|\bchild_process\.(?:exec|spawn)\s*\(/i
  },
  {
    category: "Dynamic Execution",
    severity: "High",
    description: "Dynamic code execution detected",
    pattern: /\beval\s*\(|\bexec\s*\(/i
  },
  {
    category: "Credential Exposure",
    severity: "High",
    description: "Possible hardcoded credential",
    pattern: /\b(?:password|passwd|api_key|secret_key|access_token)\b\s*[:=]\s*["'][^"']{4,}["']/i
  },
  {
    category: "Obfuscation",
    severity: "Medium",
    description: "Possible encoded payload",
    pattern: /\b(?:base64\.b64decode|atob|Buffer\.from)\s*\(/i
  },
  {
    category: "Network Activity",
    severity: "Low",
    description: "External network request detected",
    pattern: /\b(?:requests\.(?:get|post)|fetch|axios\.(?:get|post))\s*\(/i
  }
];

function scanSourceCode(code) {
  const lines = code.split(/\r?\n/);
  const findings = [];

  lines.forEach((line, index) => {
    sourceRules.forEach(rule => {
      if (rule.pattern.test(line)) {
        findings.push({
          category: rule.category,
          severity: rule.severity,
          description: rule.description,
          line: index + 1,
          code: line.trim()
        });
      }
    });
  });

  return findings;
}

function renderSourceFindings(findings) {
  const body = document.getElementById("sourceFindingBody");

  if (!body) return;

  if (findings.length === 0) {
    body.innerHTML = `
            <tr>
                <td colspan="4" class="empty-state">
                    No matching patterns detected for the current ruleset.
                </td>
            </tr>
        `;
    return;
  }

  body.innerHTML = findings.map(item => `
        <tr>
            <td>
                <span class="source-severity ${item.severity.toLowerCase()}">
                    ${escapeHTML(item.severity)}
                </span>
            </td>

            <td>${escapeHTML(item.category)}</td>
            <td>${item.line}</td>
            <td>
                <strong>${escapeHTML(item.description)}</strong>
                <code class="source-snippet">${escapeHTML(item.code)}</code>
            </td>
        </tr>
    `).join("");
}

function initializeSourceScanner() {
  const input = document.getElementById("sourceCodeInput");
  const button = document.getElementById("scanSourceButton");
  const lineCount = document.getElementById("sourceLineCount");

  if (!input || !button || !lineCount) return;

  input.addEventListener("input", () => {
    const lines = input.value ? input.value.split(/\r?\n/).length : 0;
    lineCount.textContent = `${lines} lines`;
  });

  button.addEventListener("click", () => {
    const code = input.value;

    if (!code.trim()) {
      showInlineFeedback("sourceFeedback", "Please enter source code before scanning.", "error");
      return;
    }

    if (new Blob([code]).size > 500 * 1024) {
      showInlineFeedback("sourceFeedback", "Source code exceeds the 500 KB limit.", "error");
      return;
    }

    clearInlineFeedback("sourceFeedback");

    const panel = document.getElementById("sourceResultPanel");
    const summary = document.getElementById("sourceSummary");
    const footer = document.getElementById("sourceResultFooter");

    const findings = scanSourceCode(code);
    const high = findings.filter(item => item.severity === "High").length;
    const medium = findings.filter(item => item.severity === "Medium").length;
    const low = findings.filter(item => item.severity === "Low").length;

    panel.hidden = false;

    summary.innerHTML = `
            <div class="source-summary-item">
                <span>Total Findings</span>
                <strong>${findings.length}</strong>
            </div>

            <div class="source-summary-item">
                <span>High Severity</span>
                <strong class="text-danger">${high}</strong>
            </div>

            <div class="source-summary-item">
                <span>Medium / Low</span>
                <strong>${medium + low}</strong>
            </div>
        `;

    renderSourceFindings(findings);

    footer.textContent =
      `Scanned ${code.split(/\r?\n/).length} lines. ` +
      "Results are based on predefined patterns, not a complete malware analysis.";

    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// Threat graph (Cytoscape demonstration dataset using RFC documentation ranges)
const threatGraphNodes = [
  {
    id: "ip-1",
    type: "ip",
    label: "192.0.2.10",
    description: "Example IP address",
    source: "Demo Dataset",
    risk: "Suspicious"
  },
  {
    id: "domain-1",
    type: "domain",
    label: "suspicious-example.test",
    description: "Example suspicious domain",
    source: "Demo Dataset",
    risk: "Suspicious"
  },
  {
    id: "url-1",
    type: "url",
    label: "/login/verify",
    description: "Example login verification path",
    source: "Demo Dataset",
    risk: "Suspicious"
  },
  {
    id: "hash-1",
    type: "hash",
    label: "a81f...92bc",
    description: "Example SHA-256 fingerprint (shortened)",
    source: "Demo Dataset",
    risk: "Unknown"
  },
  {
    id: "ip-2",
    type: "ip",
    label: "198.51.100.25",
    description: "Second example IP address",
    source: "Demo Dataset",
    risk: "Unknown"
  },
  {
    id: "domain-2",
    type: "domain",
    label: "sample-cdn.test",
    description: "Example CDN domain",
    source: "Demo Dataset",
    risk: "Unknown"
  }
];

const threatGraphEdges = [
  { source: "ip-1", target: "domain-1", label: "Resolves to" },
  { source: "domain-1", target: "url-1", label: "Contains path" },
  { source: "url-1", target: "hash-1", label: "Associated with" },
  { source: "ip-2", target: "domain-1", label: "Communicates with" },
  { source: "domain-2", target: "url-1", label: "References" }
];

function initializeThreatGraph() {
  const container = document.getElementById("threatGraphCanvas");

  if (!container) return;

  const nodeCount = document.getElementById("graphNodeCount");
  const edgeCount = document.getElementById("graphEdgeCount");
  const filter = document.getElementById("graphFilter");
  const resetButton = document.getElementById("resetGraphButton");

  if (nodeCount) nodeCount.textContent = String(threatGraphNodes.length);
  if (edgeCount) edgeCount.textContent = String(threatGraphEdges.length);

  if (typeof cytoscape === "undefined") {
    container.innerHTML = `
            <div class="graph-empty-state">
                Cytoscape.js could not be loaded.
                Check your internet connection and CDN script in index.html.
            </div>
        `;
    return;
  }

  if (threatGraphInstance) {
    threatGraphInstance.destroy();
    threatGraphInstance = null;
  }

  const elements = [
    ...threatGraphNodes.map(node => ({
      data: {
        id: node.id,
        label: node.label,
        type: node.type
      }
    })),
    ...threatGraphEdges.map((edge, index) => ({
      data: {
        id: `edge-${index}`,
        source: edge.source,
        target: edge.target,
        label: edge.label
      }
    }))
  ];

  threatGraphInstance = cytoscape({
    container: container,
    elements: elements,

    style: [
      {
        selector: "node",
        style: {
          "label": "data(label)",
          "color": "#ffffff",
          "font-size": 10,
          "text-wrap": "wrap",
          "text-max-width": 100,
          "text-valign": "center",
          "text-halign": "center",
          "width": 75,
          "height": 75,
          "border-width": 2,
          "border-color": "#ffffff",
          "background-color": "#64748b"
        }
      },
      {
        selector: 'node[type="ip"]',
        style: { "background-color": "#dc4545" }
      },
      {
        selector: 'node[type="domain"]',
        style: { "background-color": "#d99125" }
      },
      {
        selector: 'node[type="url"]',
        style: { "background-color": "#3478d4" }
      },
      {
        selector: 'node[type="hash"]',
        style: { "background-color": "#8865cf" }
      },
      {
        selector: "node:selected",
        style: {
          "border-width": 5,
          "border-color": "#ffffff"
        }
      },
      {
        selector: "edge",
        style: {
          "width": 2,
          "line-color": "#64748b",
          "target-arrow-color": "#64748b",
          "target-arrow-shape": "triangle",
          "curve-style": "bezier",
          "label": "data(label)",
          "font-size": 8,
          "color": "#cbd5e1",
          "text-background-color": "#0b1423",
          "text-background-opacity": 1,
          "text-background-padding": 3
        }
      }
    ],

    layout: {
      name: "cose",
      animate: true,
      padding: 35,
      nodeRepulsion: 5000,
      idealEdgeLength: 130
    },

    minZoom: 0.4,
    maxZoom: 2
  });

  threatGraphInstance.on("tap", "node", event => {
    const selectedId = event.target.id();
    const node = threatGraphNodes.find(item => item.id === selectedId);

    if (node) {
      showThreatNodeDetails(node);
    }
  });

  if (filter) {
    filter.addEventListener("change", applyThreatGraphFilter);
  }

  if (resetButton && filter) {
    resetButton.addEventListener("click", () => {
      filter.value = "all";
      applyThreatGraphFilter();
      threatGraphInstance.fit(undefined, 40);
    });
  }

  applyThreatGraphFilter();
}

function applyThreatGraphFilter() {
  if (!threatGraphInstance) return;

  const filter = document.getElementById("graphFilter");
  const selectedType = filter ? filter.value : "all";

  threatGraphInstance.nodes().forEach(node => {
    const shouldShow = selectedType === "all" || node.data("type") === selectedType;

    if (shouldShow) {
      node.show();
    } else {
      node.hide();
    }
  });

  threatGraphInstance.edges().forEach(edge => {
    const sourceVisible = edge.source().visible();
    const targetVisible = edge.target().visible();

    if (sourceVisible && targetVisible) {
      edge.show();
    } else {
      edge.hide();
    }
  });

  threatGraphInstance.fit(threatGraphInstance.elements(":visible"), 40);
}

function showThreatNodeDetails(node) {
  const details = document.getElementById("graphNodeDetails");

  if (!details) return;

  details.innerHTML = `
        <div class="graph-detail-grid">

            <div class="graph-detail-item">
                <span>Indicator Type</span>
                <strong>${escapeHTML(node.type.toUpperCase())}</strong>
            </div>

            <div class="graph-detail-item">
                <span>Indicator Value</span>
                <strong>${escapeHTML(node.label)}</strong>
            </div>

            <div class="graph-detail-item">
                <span>Risk Classification</span>
                <strong>${escapeHTML(node.risk)}</strong>
            </div>

            <div class="graph-detail-item">
                <span>Data Source</span>
                <strong>${escapeHTML(node.source)}</strong>
            </div>

            <div class="graph-detail-item detail-span-full">
                <span>Description</span>
                <strong>${escapeHTML(node.description)}</strong>
            </div>

        </div>
    `;
}

// OSINT / Threat Intelligence (in-memory demo IOC catalog)
let osintData = [
  {
    id: 1,
    type: "IP Address",
    value: "192.0.2.10",
    risk: "Suspicious",
    source: "Demo Dataset",
    notes: "Example IP reserved for documentation."
  },
  {
    id: 2,
    type: "Domain",
    value: "malware-example.test",
    risk: "Malicious",
    source: "Demo Dataset",
    notes: "Fictional domain used for interface testing."
  },
  {
    id: 3,
    type: "URL",
    value: "https://example.test/login",
    risk: "Suspicious",
    source: "Internal Analysis",
    notes: "Example URL for demonstration."
  },
  {
    id: 4,
    type: "File Hash",
    value: "a81f0000000000000000000000000000000000000000000000000000000092bc",
    risk: "Unknown",
    source: "Demo Dataset",
    notes: "Placeholder hash. Not a verified malware sample."
  }
];

let nextOsintId = 5;

function getOsintRiskClass(risk) {
  return risk.toLowerCase();
}

function updateOsintStats() {
  const total = osintData.length;
  const malicious = osintData.filter(item => item.risk === "Malicious").length;
  const suspicious = osintData.filter(item => item.risk === "Suspicious").length;
  const other = osintData.filter(item => ["Benign", "Unknown"].includes(item.risk)).length;

  document.getElementById("osintTotal").textContent = String(total);
  document.getElementById("osintMalicious").textContent = String(malicious);
  document.getElementById("osintSuspicious").textContent = String(suspicious);
  document.getElementById("osintOther").textContent = String(other);
}

function renderOsintTable(data = osintData) {
  const body = document.getElementById("osintTableBody");
  const count = document.getElementById("osintRecordCount");

  if (!body || !count) return;

  if (data.length === 0) {
    body.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    No indicators match the current filters. Clear search or add a new indicator above.
                </td>
            </tr>
        `;
  } else {
    body.innerHTML = data.map(item => `
            <tr>
                <td>${escapeHTML(item.value)}</td>
                <td>${escapeHTML(item.type)}</td>
                <td>
                    <span class="osint-risk ${getOsintRiskClass(item.risk)}">
                        ${escapeHTML(item.risk)}
                    </span>
                </td>
                <td>${escapeHTML(item.source)}</td>
                <td>
                    <button
                        type="button"
                        class="osint-action-button"
                        data-osint-id="${item.id}">
                        View Details
                    </button>
                </td>
            </tr>
        `).join("");
  }

  count.textContent = `Showing ${data.length} of ${osintData.length} indicators`;
}

function filterOsintData() {
  const search = document.getElementById("osintSearch")?.value.trim().toLowerCase() || "";
  const type = document.getElementById("osintTypeFilter")?.value || "all";
  const risk = document.getElementById("osintRiskFilter")?.value || "all";

  const filtered = osintData.filter(item => {
    const matchesSearch =
      item.value.toLowerCase().includes(search) ||
      item.source.toLowerCase().includes(search);

    const matchesType = type === "all" || item.type === type;
    const matchesRisk = risk === "all" || item.risk === risk;

    return matchesSearch && matchesType && matchesRisk;
  });

  renderOsintTable(filtered);
}

function showOsintDetails(id) {
  const item = osintData.find(record => record.id === id);

  if (!item) return;

  const details = document.getElementById("osintDetails");

  if (!details) return;

  details.innerHTML = `
        <div class="osint-detail-grid">

            <div class="osint-detail-item">
                <span>Indicator Type</span>
                <strong>${escapeHTML(item.type)}</strong>
            </div>

            <div class="osint-detail-item">
                <span>Classification</span>
                <strong>
                    <span class="osint-risk ${getOsintRiskClass(item.risk)}">
                        ${escapeHTML(item.risk)}
                    </span>
                </strong>
            </div>

            <div class="osint-detail-item">
                <span>Indicator Value</span>
                <strong>${escapeHTML(item.value)}</strong>
            </div>

            <div class="osint-detail-item">
                <span>Information Source</span>
                <strong>${escapeHTML(item.source)}</strong>
            </div>

            <div class="osint-detail-item osint-detail-notes">
                <span>Analysis Notes</span>
                <p>${escapeHTML(item.notes || "No notes provided.")}</p>
            </div>

        </div>
    `;
}

function validateOsintValue(type, value) {
  if (type === "IP Address") {
    const parts = value.split(".");
    return parts.length === 4 && parts.every(part => {
      if (!/^\d{1,3}$/.test(part)) return false;
      const number = Number(part);
      return number >= 0 && number <= 255;
    });
  }

  if (type === "Domain") {
    return /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/.test(value);
  }

  if (type === "URL") {
    try {
      const parsed = new URL(value);
      return ["http:", "https:"].includes(parsed.protocol);
    } catch {
      return false;
    }
  }

  if (type === "File Hash") {
    return /^[a-fA-F0-9]{32}$|^[a-fA-F0-9]{40}$|^[a-fA-F0-9]{64}$/.test(value);
  }

  return false;
}

function initializeOSINTPage() {
  const form = document.getElementById("osintForm");
  const search = document.getElementById("osintSearch");
  const typeFilter = document.getElementById("osintTypeFilter");
  const riskFilter = document.getElementById("osintRiskFilter");
  const table = document.getElementById("osintTableBody");

  if (!form || !search || !typeFilter || !riskFilter || !table) return;

  updateOsintStats();
  renderOsintTable();

  search.addEventListener("input", filterOsintData);
  typeFilter.addEventListener("change", filterOsintData);
  riskFilter.addEventListener("change", filterOsintData);

  table.addEventListener("click", event => {
    const button = event.target.closest("[data-osint-id]");

    if (!button) return;

    showOsintDetails(Number(button.dataset.osintId));
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const type = document.getElementById("osintType").value;
    const value = document.getElementById("osintValue").value.trim();
    const risk = document.getElementById("osintRisk").value;
    const source = document.getElementById("osintSource").value.trim();
    const notes = document.getElementById("osintNotes").value.trim();

    if (!validateOsintValue(type, value)) {
      showInlineFeedback("osintFeedback", "Invalid indicator format for the selected type.", "error");
      return;
    }

    const duplicate = osintData.some(item =>
      item.type === type &&
      item.value.toLowerCase() === value.toLowerCase()
    );

    if (duplicate) {
      showInlineFeedback("osintFeedback", "This indicator already exists.", "error");
      return;
    }

    osintData.push({
      id: nextOsintId++,
      type,
      value,
      risk,
      source,
      notes
    });

    form.reset();

    updateOsintStats();
    filterOsintData();

    showOsintDetails(osintData[osintData.length - 1].id);
    showInlineFeedback("osintFeedback", "Indicator added successfully.", "success");
  });
}

// Reports and PDF export
function getReportSourceData() {
  return {
    traffic: typeof trafficData !== "undefined" ? trafficData : [],
    anomalies: typeof anomalyData !== "undefined" ? anomalyData : [],
    indicators: typeof osintData !== "undefined" ? osintData : [],
    labels: typeof labelingData !== "undefined" ? labelingData : [],
    agents: typeof agentData !== "undefined" ? agentData : [],
    fileAnalysisAvailable: false,
    urlAnalysisAvailable: false
  };
}

function getReportData() {
  const data = getReportSourceData();

  return {
    trafficCount: data.traffic.length,
    anomalyCount: data.anomalies.length,
    iocCount: data.indicators.length,
    labelCount: data.labels.length,
    agentCount: data.agents.length,
    analysisCount:
      (data.fileAnalysisAvailable ? 1 : 0) +
      (data.urlAnalysisAvailable ? 1 : 0),
    maliciousIOC: data.indicators.filter(item => item.risk === "Malicious").length,
    suspiciousIOC: data.indicators.filter(item => item.risk === "Suspicious").length
  };
}

function updateReportStats() {
  const data = getReportData();

  document.getElementById("reportTrafficCount").textContent = String(data.trafficCount);
  document.getElementById("reportAnomalyCount").textContent = String(data.anomalyCount);
  document.getElementById("reportAnalysisCount").textContent = "Not tracked";
  document.getElementById("reportIOCCount").textContent = String(data.iocCount);
}

function getReportConfiguration() {
  const analystField = document.getElementById("reportAnalyst");

  return {
    title: document.getElementById("reportTitle").value.trim(),
    analyst: analystField ? analystField.value.trim() : "",
    period: document.getElementById("reportPeriod").value,
    date: new Date().toLocaleString("id-ID")
  };
}

function generateReportPreview() {
  const config = getReportConfiguration();
  const data = getReportData();

  if (!config.title) {
    showInlineFeedback("reportFeedback", "Please enter a report title.", "error");
    return;
  }

  clearInlineFeedback("reportFeedback");

  const preview = document.getElementById("reportPreview");

  preview.innerHTML = `
        <h2>${escapeHTML(config.title)}</h2>

        <div class="report-meta">
            <p><strong>Prepared by:</strong>
                ${escapeHTML(config.analyst || "Not specified")}
            </p>

            <p><strong>Report period:</strong>
                ${escapeHTML(config.period)}
            </p>

            <p><strong>Generated:</strong>
                ${escapeHTML(config.date)}
            </p>
        </div>

        <h3>1. Executive Summary</h3>
        <p>
            This report summarizes the data currently available
            in the KEEP OUT INTRUDERS (KOI) frontend.
        </p>

        <div class="report-stat-grid">
            <div class="report-stat">
                <span>Traffic Records</span>
                <strong>${data.trafficCount}</strong>
            </div>

            <div class="report-stat">
                <span>Anomaly Records</span>
                <strong>${data.anomalyCount}</strong>
            </div>

            <div class="report-stat">
                <span>Threat Indicators</span>
                <strong>${data.iocCount}</strong>
            </div>

            <div class="report-stat">
                <span>Labeling Records</span>
                <strong>${data.labelCount}</strong>
            </div>
        </div>

        <h3>2. Threat Intelligence</h3>
        <ul>
            <li>Malicious indicators: ${data.maliciousIOC}</li>
            <li>Suspicious indicators: ${data.suspiciousIOC}</li>
            <li>Other indicators: ${data.iocCount - data.maliciousIOC - data.suspiciousIOC}</li>
        </ul>

        <h3>3. Analysis Coverage</h3>
        <ul>
            <li>Network traffic: ${data.trafficCount} records available</li>
            <li>Anomaly detection: ${data.anomalyCount} records available</li>
            <li>URL analysis history: Not currently persisted</li>
            <li>File analysis history: Not currently persisted</li>
        </ul>

        <h3>4. Conclusion</h3>
        <p>
            The available records provide a preliminary overview
            of the current frontend demonstration data. Further
            validation and backend analysis are required before
            drawing operational security conclusions.
        </p>

        <p class="report-disclaimer">
            DEMONSTRATION REPORT: This document may contain
            simulated data. It is not a verified incident report.
        </p>
    `;

  preview.scrollIntoView({ behavior: "smooth", block: "start" });
}

function exportReportPDF() {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showInlineFeedback("reportFeedback", "PDF library could not be loaded. Check your internet connection.", "error");
    return;
  }

  const config = getReportConfiguration();

  if (!config.title) {
    showInlineFeedback("reportFeedback", "Please enter a report title.", "error");
    return;
  }

  clearInlineFeedback("reportFeedback");

  const data = getReportData();
  const { jsPDF } = window.jspdf;

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  let y = 22;

  function addText(text, size = 10, options = {}) {
    pdf.setFontSize(size);

    const lines = pdf.splitTextToSize(String(text), contentWidth);
    const height = lines.length * (size * 0.45);

    if (y + height > 275) {
      pdf.addPage();
      y = 20;
    }

    pdf.text(lines, margin, y, options);
    y += height + 4;
  }

  pdf.setFont("helvetica", "bold");
  addText("KEEP OUT INTRUDERS (KOI)", 17);

  pdf.setFont("helvetica", "normal");
  addText("Cybersecurity Monitoring Platform", 10);

  pdf.setDrawColor(100, 116, 139);
  pdf.line(margin, y, pageWidth - margin, y);
  y += 10;

  pdf.setFont("helvetica", "bold");
  addText(config.title, 15);

  pdf.setFont("helvetica", "normal");
  addText(`Prepared by: ${config.analyst || "Not specified"}`);
  addText(`Report period: ${config.period}`);
  addText(`Generated: ${config.date}`);

  y += 4;

  pdf.setFont("helvetica", "bold");
  addText("1. Executive Summary", 12);

  pdf.setFont("helvetica", "normal");
  addText(
    "This report summarizes the records currently available " +
    "in the KOI frontend demonstration."
  );

  pdf.setFont("helvetica", "bold");
  addText("2. Security Statistics", 12);

  pdf.setFont("helvetica", "normal");
  addText(`Network traffic records: ${data.trafficCount}`);
  addText(`Anomaly records: ${data.anomalyCount}`);
  addText(`Threat intelligence indicators: ${data.iocCount}`);
  addText(`Labeling records: ${data.labelCount}`);

  pdf.setFont("helvetica", "bold");
  addText("3. Threat Intelligence", 12);

  pdf.setFont("helvetica", "normal");
  addText(`Malicious indicators: ${data.maliciousIOC}`);
  addText(`Suspicious indicators: ${data.suspiciousIOC}`);
  addText(`Benign / Unknown indicators: ${data.iocCount - data.maliciousIOC - data.suspiciousIOC}`);

  pdf.setFont("helvetica", "bold");
  addText("4. Analysis Coverage", 12);

  pdf.setFont("helvetica", "normal");
  addText("URL analysis history: Not currently persisted.");
  addText("File analysis history: Not currently persisted.");

  pdf.setFont("helvetica", "bold");
  addText("5. Conclusion", 12);

  pdf.setFont("helvetica", "normal");
  addText(
    "The available records provide a preliminary overview " +
    "of the current frontend data. Further validation and " +
    "backend analysis are required before operational use."
  );

  y += 5;

  pdf.setFont("helvetica", "bold");
  addText("IMPORTANT DISCLAIMER", 10);

  pdf.setFont("helvetica", "normal");
  addText(
    "DEMONSTRATION REPORT. This document may contain simulated " +
    "data and must not be treated as a verified security incident report."
  );

  const safeFilename = config.title
    .replace(/[^a-z0-9-_ ]/gi, "")
    .trim()
    .replace(/\s+/g, "_")
    .substring(0, 60) || "KOI_Report";

  pdf.save(`${safeFilename}.pdf`);
  showInlineFeedback("reportFeedback", `Exported ${safeFilename}.pdf.`, "success");
}

function initializeReportsPage() {
  const previewButton = document.getElementById("previewReportButton");
  const exportButton = document.getElementById("exportReportButton");

  if (!previewButton || !exportButton) return;

  updateReportStats();

  previewButton.addEventListener("click", generateReportPreview);
  exportButton.addEventListener("click", exportReportPDF);
}

// Settings (localStorage appearance preferences)
const koiSettingsKey = "koi_platform_settings";

function getKoiSettings() {
  const defaults = {
    compact: false,
    animations: true
  };

  try {
    const saved = localStorage.getItem(koiSettingsKey);
    return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
  } catch (error) {
    console.error("Unable to read KOI settings:", error);
    return defaults;
  }
}

function saveKoiSettings(settings) {
  try {
    localStorage.setItem(koiSettingsKey, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error("Unable to save KOI settings:", error);
    showInlineFeedback("settingsFeedback", "Unable to save settings in this browser.", "error");
    return false;
  }
}

function applyKoiAppearance(settings) {
  document.body.classList.toggle("koi-compact", Boolean(settings.compact));
  document.body.classList.toggle("koi-no-animations", !settings.animations);
}

function initializeSettingsPage() {
  const compactInput = document.getElementById("settingsCompact");
  const animationsInput = document.getElementById("settingsAnimations");

  if (!compactInput || !animationsInput) return;

  const settings = getKoiSettings();

  compactInput.checked = settings.compact;
  animationsInput.checked = settings.animations;

  applyKoiAppearance(settings);

  compactInput.addEventListener("change", () => {
    const current = getKoiSettings();
    const updated = { ...current, compact: compactInput.checked };

    if (saveKoiSettings(updated)) {
      applyKoiAppearance(updated);
      showInlineFeedback("settingsFeedback", "Appearance preferences updated.", "success");
    }
  });

  animationsInput.addEventListener("change", () => {
    const current = getKoiSettings();
    const updated = { ...current, animations: animationsInput.checked };

    if (saveKoiSettings(updated)) {
      applyKoiAppearance(updated);
      showInlineFeedback("settingsFeedback", "Appearance preferences updated.", "success");
    }
  });
}

applyKoiAppearance(getKoiSettings());
renderPage();
