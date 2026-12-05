
function renderDashboard() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Security Overview</h2>
                    <p>
                        Monitor network activity, detect threats,
                        and protect your system.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    DEMO MODE
                </div>
            </section>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Total Network Traffic</span>
                        <span class="stat-icon blue">↕</span>
                    </div>
                    <h2>24,891</h2>
                    <p>Packets monitored</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Detected Anomalies</span>
                        <span class="stat-icon yellow">⚠</span>
                    </div>
                    <h2>128</h2>
                    <p>Suspicious events</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Malicious Traffic</span>
                        <span class="stat-icon red">!</span>
                    </div>
                    <h2>36</h2>
                    <p>Malicious packets</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Blocked Traffic</span>
                        <span class="stat-icon green">✓</span>
                    </div>
                    <h2>94</h2>
                    <p>Blocked events</p>
                </div>

            </section>

            <section class="dashboard-grid">

                <div class="panel traffic-panel">
                    <div class="panel-header">
                        <div>
                            <h3>Network Traffic Overview</h3>
                            <p>Incoming and outgoing traffic</p>
                        </div>
                        <span class="panel-tag">DEMO DATA</span>
                    </div>

                    <div class="chart-container">
                        <canvas id="trafficChart"></canvas>
                    </div>
                </div>

                <div class="panel health-panel">
                    <div class="panel-header">
                        <div>
                            <h3>System Health</h3>
                            <p>Platform service status</p>
                        </div>
                    </div>

                    <div class="health-list">
                        <div class="health-item">
                            <span>Frontend</span>
                            <span class="status online">Online</span>
                        </div>

                        <div class="health-item">
                            <span>Backend</span>
                            <span class="status offline">Not Connected</span>
                        </div>

                        <div class="health-item">
                            <span>Detection Engine</span>
                            <span class="status offline">Not Connected</span>
                        </div>

                        <div class="health-item">
                            <span>Agent Swarm</span>
                            <span class="status offline">Not Connected</span>
                        </div>
                    </div>
                </div>

            </section>

            <section class="panel events-panel">
                <div class="panel-header">
                    <div>
                        <h3>Recent Security Events</h3>
                        <p>Latest detected security activities</p>
                    </div>

                    <span class="panel-tag">DEMO DATA</span>
                </div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Event</th>
                                <th>Source</th>
                                <th>Severity</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Suspicious Connection</td>
                                <td>192.168.1.105</td>
                                <td><span class="severity high">High</span></td>
                                <td>Detected</td>
                            </tr>

                            <tr>
                                <td>Port Scanning Activity</td>
                                <td>192.168.1.120</td>
                                <td><span class="severity medium">Medium</span></td>
                                <td>Investigating</td>
                            </tr>

                            <tr>
                                <td>Unusual Traffic Pattern</td>
                                <td>192.168.1.115</td>
                                <td><span class="severity low">Low</span></td>
                                <td>Monitoring</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

        </div>
    `;
}


function renderPlaceholder(title) {
  return `
        <div class="placeholder-page">
            <div class="placeholder-icon">◇</div>
            <h2>${title}</h2>
            <p>This module is currently under development.</p>
        </div>
    `;
}



function renderTraffic() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Live Traffic Monitoring</h2>
                    <p>
                        Monitor incoming and outgoing network
                        traffic in real time.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Total Packets</span>
                        <span class="stat-icon blue">↕</span>
                    </div>
                    <h2 id="totalPackets">0</h2>
                    <p>Captured packets</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Incoming Traffic</span>
                        <span class="stat-icon blue">↓</span>
                    </div>
                    <h2 id="incomingPackets">0</h2>
                    <p>Incoming packets</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Outgoing Traffic</span>
                        <span class="stat-icon green">↑</span>
                    </div>
                    <h2 id="outgoingPackets">0</h2>
                    <p>Outgoing packets</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Suspicious Traffic</span>
                        <span class="stat-icon red">!</span>
                    </div>
                    <h2 id="suspiciousPackets">0</h2>
                    <p>Flagged packets</p>
                </div>

            </section>

            <section class="panel traffic-table-panel">

                <div class="panel-header">
                    <div>
                        <h3>Network Traffic Records</h3>
                        <p>Captured network packet information</p>
                    </div>

                    <button type="button" class="traffic-refresh" id="refreshTraffic">
                        ↻ Refresh
                    </button>
                </div>

                <div class="traffic-filters">

                    <label for="trafficSearch" class="sr-only">Search IP address</label>
                    <input
                        type="text"
                        id="trafficSearch"
                        placeholder="Search IP address..."
                    >

                    <label for="protocolFilter" class="sr-only">Filter by protocol</label>
                    <select id="protocolFilter">
                        <option value="all">All Protocols</option>
                        <option value="TCP">TCP</option>
                        <option value="UDP">UDP</option>
                        <option value="DNS">DNS</option>
                        <option value="ICMP">ICMP</option>
                    </select>

                    <label for="statusFilter" class="sr-only">Filter by status</label>
                    <select id="statusFilter">
                        <option value="all">All Status</option>
                        <option value="Normal">Normal</option>
                        <option value="Suspicious">Suspicious</option>
                    </select>

                </div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>Source IP</th>
                                <th>Destination IP</th>
                                <th>Protocol</th>
                                <th>Size</th>
                                <th>Direction</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody id="trafficTableBody"></tbody>
                    </table>
                </div>

                <div class="traffic-footer">
                    <span id="trafficRecordCount">
                        Showing 0 records
                    </span>
                    <span>Demo traffic data</span>
                </div>

            </section>

        </div>
    `;
}


function renderAnomaly() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Anomaly Detection</h2>
                    <p>
                        Identify and investigate unusual
                        network activities.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Total Anomalies</span>
                        <span class="stat-icon blue">◈</span>
                    </div>
                    <h2 id="anomalyTotalCount">0</h2>
                    <p>Detected activities</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>High Risk</span>
                        <span class="stat-icon red">!</span>
                    </div>
                    <h2 id="anomalyHighCount">0</h2>
                    <p>Critical attention required</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Medium Risk</span>
                        <span class="stat-icon yellow">⚠</span>
                    </div>
                    <h2 id="anomalyMediumCount">0</h2>
                    <p>Requires investigation</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Investigating</span>
                        <span class="stat-icon blue">⌕</span>
                    </div>
                    <h2 id="anomalyInvestigatingCount">0</h2>
                    <p>Under investigation</p>
                </div>

            </section>

            <section class="panel anomaly-panel">

                <div class="panel-header">
                    <div>
                        <h3>Detected Anomalies</h3>
                        <p>Suspicious network activity records</p>
                    </div>

                    <span class="panel-tag">DEMO DATA</span>
                </div>

                <div class="traffic-filters">

                    <label for="anomalySearch" class="sr-only">Search detection or IP</label>
                    <input
                        type="text"
                        id="anomalySearch"
                        placeholder="Search detection or IP..."
                    >

                    <label for="severityFilter" class="sr-only">Filter by severity</label>
                    <select id="severityFilter">
                        <option value="all">All Severity</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>

                    <label for="anomalyStatusFilter" class="sr-only">Filter by status</label>
                    <select id="anomalyStatusFilter">
                        <option value="all">All Status</option>
                        <option value="Detected">Detected</option>
                        <option value="Investigating">Investigating</option>
                        <option value="Resolved">Resolved</option>
                    </select>

                </div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Detection</th>
                                <th>Source IP</th>
                                <th>Type</th>
                                <th>Severity</th>
                                <th>Risk Score</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody id="anomalyTableBody"></tbody>
                    </table>
                </div>

                <div class="traffic-footer">
                    <span id="anomalyRecordCount">Showing 0 records</span>
                    <span>Demo detection data</span>
                </div>

            </section>

            <section class="panel anomaly-detail-panel">
                <div class="panel-header">
                    <div>
                        <h3>Anomaly Investigation</h3>
                        <p>Select a detection to inspect its details</p>
                    </div>
                </div>

                <div id="anomalyDetail">
                    <p class="anomaly-empty">
                        No anomaly selected.
                    </p>
                </div>
            </section>

        </div>
    `;
}


function renderDefense() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Defense Center</h2>
                    <p>
                        Manage network access, respond to threats,
                        and review defense activities.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Blocked IPs</span>
                        <span class="stat-icon red">⊘</span>
                    </div>
                    <h2 id="blockedCount">0</h2>
                    <p>Blocked addresses</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Allowed IPs</span>
                        <span class="stat-icon green">✓</span>
                    </div>
                    <h2 id="allowedCount">0</h2>
                    <p>Trusted addresses</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Total Actions</span>
                        <span class="stat-icon blue">↗</span>
                    </div>
                    <h2 id="actionCount">0</h2>
                    <p>Defense operations</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Pending Review</span>
                        <span class="stat-icon yellow">⚠</span>
                    </div>
                    <h2 id="pendingCount">0</h2>
                    <p>Awaiting investigation</p>
                </div>

            </section>

            <section class="panel defense-panel">

                <div class="panel-header">
                    <div>
                        <h3>IP Access Management</h3>
                        <p>Manage blocked and allowed IP addresses</p>
                    </div>
                    <span class="panel-tag">DEMO DATA</span>
                </div>

                <div class="defense-add-form">
                    <label for="newIP" class="sr-only">IPv4 address</label>
                    <input
                        type="text"
                        id="newIP"
                        placeholder="Enter IPv4 address (e.g. 203.0.113.10)..."
                    >

                    <label for="newIPStatus" class="sr-only">IP classification</label>
                    <select id="newIPStatus">
                        <option value="Blocked">Block IP</option>
                        <option value="Allowed">Allow IP</option>
                    </select>

                    <button type="button" id="addIPButton">
                        + Add IP
                    </button>
                </div>

                <div id="defenseFeedback" class="inline-feedback" role="status" aria-live="polite" hidden></div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>IP Address</th>
                                <th>Classification</th>
                                <th>Added At</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody id="defenseTableBody"></tbody>
                    </table>
                </div>

            </section>

            <section class="panel defense-panel">

                <div class="panel-header">
                    <div>
                        <h3>Defense Activity History</h3>
                        <p>Recent access management operations</p>
                    </div>
                </div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>IP Address</th>
                                <th>Action</th>
                                <th>Result</th>
                            </tr>
                        </thead>

                        <tbody id="defenseHistoryBody"></tbody>
                    </table>
                </div>

            </section>

        </div>
    `;
}


function renderAgents() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Agent Swarm</h2>
                    <p>
                        Monitor AI agents, assigned tasks,
                        and automated security activities.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Total Agents</span>
                        <span class="stat-icon blue">◈</span>
                    </div>
                    <h2 id="totalAgents">0</h2>
                    <p>Registered agents</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Active Agents</span>
                        <span class="stat-icon green">✓</span>
                    </div>
                    <h2 id="activeAgents">0</h2>
                    <p>Currently active</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Idle Agents</span>
                        <span class="stat-icon yellow">Ⅱ</span>
                    </div>
                    <h2 id="idleAgents">0</h2>
                    <p>Waiting for tasks</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Completed Tasks</span>
                        <span class="stat-icon blue">✓</span>
                    </div>
                    <h2 id="completedTasks">0</h2>
                    <p>Simulated task count</p>
                </div>

            </section>

            <section class="panel agents-panel">

                <div class="panel-header">
                    <div>
                        <h3>Registered Agents</h3>
                        <p>Agent status and responsibilities</p>
                    </div>

                    <span class="panel-tag">DEMO DATA</span>
                </div>

                <div id="agentCards" class="agent-grid"></div>

            </section>

            <section class="panel agents-panel">

                <div class="panel-header">
                    <div>
                        <h3>Agent Task History</h3>
                        <p>Recent agent operations and activities</p>
                    </div>
                </div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Agent</th>
                                <th>Task</th>
                                <th>Started At</th>
                                <th>Result</th>
                            </tr>
                        </thead>

                        <tbody id="agentTaskBody"></tbody>
                    </table>
                </div>

            </section>

        </div>
    `;
}


function renderLabeling() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Labeling Center</h2>
                    <p>
                        Classify security events and manage
                        labeled detection records.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Benign</span>
                        <span class="stat-icon green">✓</span>
                    </div>
                    <h2 id="benignCount">0</h2>
                    <p>Normal activities</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Malicious</span>
                        <span class="stat-icon red">!</span>
                    </div>
                    <h2 id="maliciousCount">0</h2>
                    <p>Malicious activities</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Suspicious</span>
                        <span class="stat-icon yellow">⚠</span>
                    </div>
                    <h2 id="suspiciousCount">0</h2>
                    <p>Suspicious activities</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Unknown</span>
                        <span class="stat-icon blue">?</span>
                    </div>
                    <h2 id="unknownCount">0</h2>
                    <p>Unclassified activities</p>
                </div>

            </section>

            <section class="panel labeling-panel">

                <div class="panel-header">
                    <div>
                        <h3>Security Event Labeling</h3>
                        <p>Review and classify detected activities</p>
                    </div>

                    <span class="panel-tag">DEMO DATA</span>
                </div>

                <div class="traffic-filters">

                    <label for="labelSearch" class="sr-only">Search IP or detection</label>
                    <input
                        type="text"
                        id="labelSearch"
                        placeholder="Search IP or detection..."
                    >

                    <label for="labelFilter" class="sr-only">Filter by label</label>
                    <select id="labelFilter">
                        <option value="all">All Labels</option>
                        <option value="Benign">Benign</option>
                        <option value="Malicious">Malicious</option>
                        <option value="Suspicious">Suspicious</option>
                        <option value="Unknown">Unknown</option>
                    </select>

                </div>

                <div id="labelFeedback" class="inline-feedback" role="status" aria-live="polite" hidden></div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Source IP</th>
                                <th>Detection</th>
                                <th>Current Label</th>
                                <th>Updated At</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody id="labelTableBody"></tbody>
                    </table>
                </div>

                <div class="traffic-footer">
                    <span id="labelRecordCount">Showing 0 records</span>
                    <span>Demo labeling data</span>
                </div>

            </section>

            <section class="panel labeling-panel">

                <div class="panel-header">
                    <div>
                        <h3>Label Distribution</h3>
                        <p>Overview of classified security events</p>
                    </div>
                </div>

                <div class="label-distribution" id="labelDistribution"></div>

            </section>

        </div>
    `;
}


function renderEvaluation() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Detection Evaluation</h2>
                    <p>
                        Evaluate detection performance and
                        identify classification errors.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Accuracy</span>
                        <span class="stat-icon green">✓</span>
                    </div>
                    <h2 id="accuracyValue">0%</h2>
                    <p>Overall correctness</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Precision</span>
                        <span class="stat-icon blue">P</span>
                    </div>
                    <h2 id="precisionValue">0%</h2>
                    <p>Detection reliability</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>Recall</span>
                        <span class="stat-icon yellow">R</span>
                    </div>
                    <h2 id="recallValue">0%</h2>
                    <p>Threat detection rate</p>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <span>F1-Score</span>
                        <span class="stat-icon green">F1</span>
                    </div>
                    <h2 id="f1Value">0%</h2>
                    <p>Precision and recall balance</p>
                </div>

            </section>

            <section class="panel evaluation-panel">

                <div class="panel-header">
                    <div>
                        <h3>Confusion Matrix</h3>
                        <p>Actual classification versus predicted classification</p>
                    </div>

                    <span class="panel-tag">DEMO DATA</span>
                </div>

                <div class="confusion-wrapper">
                    <table class="confusion-table">
                        <thead>
                            <tr>
                                <th>Actual / Predicted</th>
                                <th>Malicious</th>
                                <th>Benign</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <th>Malicious</th>
                                <td class="matrix-tp" id="matrixTP">0</td>
                                <td class="matrix-fn" id="matrixFN">0</td>
                            </tr>

                            <tr>
                                <th>Benign</th>
                                <td class="matrix-fp" id="matrixFP">0</td>
                                <td class="matrix-tn" id="matrixTN">0</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="matrix-legend">
                    <span>TP: True Positive</span>
                    <span>TN: True Negative</span>
                    <span>FP: False Positive</span>
                    <span>FN: False Negative</span>
                </div>

            </section>

            <section class="panel evaluation-panel">

                <div class="panel-header">
                    <div>
                        <h3>Evaluation Summary</h3>
                        <p>Classification performance breakdown</p>
                    </div>
                </div>

                <div class="evaluation-summary">
                    <div>
                        <span>True Positive</span>
                        <strong id="summaryTP">0</strong>
                    </div>

                    <div>
                        <span>True Negative</span>
                        <strong id="summaryTN">0</strong>
                    </div>

                    <div>
                        <span>False Positive</span>
                        <strong id="summaryFP">0</strong>
                    </div>

                    <div>
                        <span>False Negative</span>
                        <strong id="summaryFN">0</strong>
                    </div>
                </div>

            </section>

        </div>
    `;
}


function renderURLAnalyzer() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>URL Analyzer</h2>
                    <p>
                        Inspect URLs and identify potentially
                        malicious websites.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="panel url-input-panel">

                <div class="panel-header">
                    <div>
                        <h3>URL Inspection</h3>
                        <p>Enter a URL to start security analysis</p>
                    </div>
                </div>

                <form id="urlAnalysisForm" class="url-form">

                    <label for="urlInput" class="sr-only">Target URL</label>
                    <div class="url-input-wrapper">
                        <span aria-hidden="true">⌕</span>
                        <input
                            type="text"
                            id="urlInput"
                            placeholder="https://example.com"
                            autocomplete="off"
                            required
                        >
                    </div>

                    <button type="submit" class="primary-button">
                        Analyze URL
                    </button>

                </form>

                <p class="url-hint">
                    Only analyze URLs you are authorized to inspect.
                    KOI will not open the submitted website.
                </p>

            </section>

            <section
                class="panel url-result-panel"
                id="urlResultPanel"
                hidden
            >

                <div class="panel-header">
                    <div>
                        <h3>Analysis Result</h3>
                        <p>URL security inspection summary</p>
                    </div>

                    <span class="panel-tag">DEMO RESULT</span>
                </div>

                <div id="urlResultContent"></div>

            </section>

            <section class="panel url-info-panel">

                <div class="panel-header">
                    <div>
                        <h3>Inspection Information</h3>
                        <p>Indicators examined by the analyzer</p>
                    </div>
                </div>

                <div class="url-feature-grid">

                    <div class="url-feature">
                        <span>01</span>
                        <div>
                            <strong>Domain Analysis</strong>
                            <p>Examines domain and subdomain structure.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>02</span>
                        <div>
                            <strong>Protocol Analysis</strong>
                            <p>Checks the URL protocol.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>03</span>
                        <div>
                            <strong>URL Structure</strong>
                            <p>Examines URL length and suspicious patterns.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>04</span>
                        <div>
                            <strong>Threat Indicators</strong>
                            <p>Identifies potentially risky URL characteristics.</p>
                        </div>
                    </div>

                </div>

            </section>

        </div>
    `;
}


function renderFileAnalyzer() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>File Analyzer</h2>
                    <p>
                        Upload and inspect files for
                        potential security threats.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SIMULATION MODE
                </div>
            </section>

            <section class="panel file-upload-panel">

                <div class="panel-header">
                    <div>
                        <h3>File Inspection</h3>
                        <p>Select a file to start the inspection process</p>
                    </div>
                </div>

                <div class="file-dropzone" id="fileDropzone">

                    <div class="file-upload-icon" aria-hidden="true">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="17 8 12 3 7 8"/>
                            <line x1="12" y1="3" x2="12" y2="15"/>
                        </svg>
                    </div>

                    <h3>Drop your file here</h3>

                    <p>or click the button below to browse files</p>

                    <label for="fileInput" class="sr-only">Choose file to inspect</label>
                    <input
                        type="file"
                        id="fileInput"
                        hidden
                    >

                    <button
                        type="button"
                        class="primary-button"
                        id="browseFileButton">
                        Browse File
                    </button>

                    <span class="file-hint">
                        File processing is limited to browser-side metadata
                        and SHA-256 hashing in this demo.
                    </span>

                </div>

            </section>

            <section
                class="panel file-result-panel"
                id="fileResultPanel"
                hidden
            >

                <div class="panel-header">
                    <div>
                        <h3>File Information</h3>
                        <p>Basic file inspection details</p>
                    </div>

                    <span class="panel-tag">LOCAL ANALYSIS</span>
                </div>

                <div id="fileResultContent"></div>

            </section>

            <section class="panel file-info-panel">

                <div class="panel-header">
                    <div>
                        <h3>Inspection Capabilities</h3>
                        <p>Information collected during file inspection</p>
                    </div>
                </div>

                <div class="url-feature-grid">

                    <div class="url-feature">
                        <span>01</span>
                        <div>
                            <strong>File Metadata</strong>
                            <p>Identifies file name, size, and MIME type.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>02</span>
                        <div>
                            <strong>SHA-256 Hash</strong>
                            <p>Generates a cryptographic file fingerprint.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>03</span>
                        <div>
                            <strong>File Identification</strong>
                            <p>Displays the file extension and type.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>04</span>
                        <div>
                            <strong>Threat Analysis</strong>
                            <p>Reserved for backend malware inspection.</p>
                        </div>
                    </div>

                </div>

            </section>

        </div>
    `;
}


function renderSourceScanner() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Source Code Scanner</h2>
                    <p>
                        Analyze source code and identify
                        potentially dangerous patterns.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    RULE-BASED SCANNER
                </div>
            </section>

            <section class="panel source-input-panel">

                <div class="panel-header">
                    <div>
                        <h3>Source Code Inspection</h3>
                        <p>Paste source code to start scanning</p>
                    </div>
                </div>

                <div class="source-toolbar">
                    <label for="sourceLanguage" class="sr-only">Source code language</label>
                    <select id="sourceLanguage">
                        <option value="python">Python</option>
                        <option value="javascript">JavaScript</option>
                        <option value="php">PHP</option>
                        <option value="java">Java</option>
                        <option value="generic">Generic</option>
                    </select>

                    <button
                        type="button"
                        class="primary-button"
                        id="scanSourceButton">
                        Scan Code
                    </button>
                </div>

                <div id="sourceFeedback" class="inline-feedback" role="status" aria-live="polite" hidden></div>

                <label for="sourceCodeInput" class="sr-only">Source code input</label>
                <textarea
                    id="sourceCodeInput"
                    class="source-code-input"
                    spellcheck="false"
                    placeholder="// Paste your source code here..."
                ></textarea>

                <div class="source-input-footer">
                    <span id="sourceLineCount">0 lines</span>
                    <span>Maximum 500 KB</span>
                </div>

            </section>

            <section
                class="panel source-result-panel"
                id="sourceResultPanel"
                hidden
            >

                <div class="panel-header">
                    <div>
                        <h3>Scan Results</h3>
                        <p>Potential security findings</p>
                    </div>

                    <span class="panel-tag">LOCAL SCAN</span>
                </div>

                <div class="source-summary" id="sourceSummary"></div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Severity</th>
                                <th>Category</th>
                                <th>Line</th>
                                <th>Finding</th>
                            </tr>
                        </thead>

                        <tbody id="sourceFindingBody"></tbody>
                    </table>
                </div>

                <div class="source-result-footer" id="sourceResultFooter"></div>

            </section>

            <section class="panel source-info-panel">

                <div class="panel-header">
                    <div>
                        <h3>Detection Categories</h3>
                        <p>Patterns examined by the scanner</p>
                    </div>
                </div>

                <div class="url-feature-grid">

                    <div class="url-feature">
                        <span>01</span>
                        <div>
                            <strong>Command Execution</strong>
                            <p>Identifies potentially risky system commands.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>02</span>
                        <div>
                            <strong>Credential Exposure</strong>
                            <p>Looks for hardcoded passwords and secrets.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>03</span>
                        <div>
                            <strong>Dynamic Execution</strong>
                            <p>Detects dynamic code execution patterns.</p>
                        </div>
                    </div>

                    <div class="url-feature">
                        <span>04</span>
                        <div>
                            <strong>Obfuscation</strong>
                            <p>Identifies potentially encoded or hidden code.</p>
                        </div>
                    </div>

                </div>

            </section>

        </div>
    `;
}


function renderThreatGraph() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Threat Graph</h2>
                    <p>
                        Explore relationships between threat indicators.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    DEMO DATA
                </div>
            </section>

            <section class="source-summary graph-summary">
                <div class="source-summary-item">
                    <span>Total Nodes</span>
                    <strong id="graphNodeCount">0</strong>
                </div>

                <div class="source-summary-item">
                    <span>Total Connections</span>
                    <strong id="graphEdgeCount">0</strong>
                </div>

                <div class="source-summary-item">
                    <span>Indicator Types</span>
                    <strong>4</strong>
                </div>
            </section>

            <section class="panel graph-panel">
                <div class="panel-header">
                    <div>
                        <h3>Relationship Visualization</h3>
                        <p>Click a node to inspect its details</p>
                    </div>

                    <button
                        type="button"
                        class="secondary-button"
                        id="resetGraphButton">
                        Reset View
                    </button>
                </div>

                <div class="graph-toolbar">
                    <label for="graphFilter">Filter indicators:</label>

                    <select id="graphFilter">
                        <option value="all">All Indicators</option>
                        <option value="ip">IP Address</option>
                        <option value="domain">Domain</option>
                        <option value="url">URL</option>
                        <option value="hash">File Hash</option>
                    </select>
                </div>

                <div id="threatGraphCanvas" class="threat-graph-canvas"></div>

                <div class="graph-legend">
                    <span><i class="legend-dot ip"></i> IP Address</span>
                    <span><i class="legend-dot domain"></i> Domain</span>
                    <span><i class="legend-dot url"></i> URL</span>
                    <span><i class="legend-dot hash"></i> File Hash</span>
                </div>
            </section>

            <section class="panel graph-detail-panel">
                <div class="panel-header">
                    <div>
                        <h3>Indicator Details</h3>
                        <p>Selected node information</p>
                    </div>
                </div>

                <div id="graphNodeDetails" class="graph-node-details">
                    <div class="graph-empty-state">
                        Select a node in the graph to see its details.
                    </div>
                </div>
            </section>

            <p class="graph-disclaimer">
                Demonstration relationships only. These connections do not
                represent verified threat intelligence.
            </p>

        </div>
    `;
}


function renderOSINT() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>OSINT / Threat Intelligence</h2>
                    <p>
                        Manage and review indicators of compromise.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    DEMO DATA
                </div>
            </section>

            <section class="source-summary osint-summary">
                <div class="source-summary-item">
                    <span>Total Indicators</span>
                    <strong id="osintTotal">0</strong>
                </div>

                <div class="source-summary-item">
                    <span>Malicious</span>
                    <strong id="osintMalicious" class="text-danger">0</strong>
                </div>

                <div class="source-summary-item">
                    <span>Suspicious</span>
                    <strong id="osintSuspicious" class="text-warning">0</strong>
                </div>

                <div class="source-summary-item">
                    <span>Benign / Unknown</span>
                    <strong id="osintOther">0</strong>
                </div>
            </section>

            <section class="panel osint-add-panel">
                <div class="panel-header">
                    <div>
                        <h3>Add Threat Indicator</h3>
                        <p>Manually register an IOC for review</p>
                    </div>
                </div>

                <form id="osintForm" class="osint-form">
                    <div class="osint-form-grid">
                        <div>
                            <label for="osintType">Indicator Type</label>
                            <select id="osintType" required>
                                <option value="IP Address">IP Address</option>
                                <option value="Domain">Domain</option>
                                <option value="URL">URL</option>
                                <option value="File Hash">File Hash</option>
                            </select>
                        </div>

                        <div>
                            <label for="osintValue">Indicator Value</label>
                            <input
                                id="osintValue"
                                type="text"
                                placeholder="Enter indicator value"
                                maxlength="500"
                                required
                            >
                        </div>

                        <div>
                            <label for="osintRisk">Classification</label>
                            <select id="osintRisk" required>
                                <option value="Unknown">Unknown</option>
                                <option value="Benign">Benign</option>
                                <option value="Suspicious">Suspicious</option>
                                <option value="Malicious">Malicious</option>
                            </select>
                        </div>

                        <div>
                            <label for="osintSource">Information Source</label>
                            <input
                                id="osintSource"
                                type="text"
                                placeholder="e.g. Internal Analysis"
                                maxlength="100"
                                required
                            >
                        </div>
                    </div>

                    <div class="osint-notes-field">
                        <label for="osintNotes">Analysis Notes</label>
                        <textarea
                            id="osintNotes"
                            rows="3"
                            maxlength="500"
                            placeholder="Describe the indicator and supporting evidence..."
                        ></textarea>
                    </div>

                    <div id="osintFeedback" class="inline-feedback" role="status" aria-live="polite" hidden></div>

                    <button type="submit" class="primary-button">
                        Add Indicator
                    </button>
                </form>
            </section>

            <section class="panel osint-table-panel">
                <div class="panel-header">
                    <div>
                        <h3>Threat Intelligence Database</h3>
                        <p>Registered indicators and their classifications</p>
                    </div>
                </div>

                <div class="osint-filters">
                    <label for="osintSearch" class="sr-only">Search indicator or source</label>
                    <input
                        type="text"
                        id="osintSearch"
                        placeholder="Search indicator or source..."
                    >

                    <label for="osintTypeFilter" class="sr-only">Filter by indicator type</label>
                    <select id="osintTypeFilter">
                        <option value="all">All Types</option>
                        <option value="IP Address">IP Address</option>
                        <option value="Domain">Domain</option>
                        <option value="URL">URL</option>
                        <option value="File Hash">File Hash</option>
                    </select>

                    <label for="osintRiskFilter" class="sr-only">Filter by classification</label>
                    <select id="osintRiskFilter">
                        <option value="all">All Classifications</option>
                        <option value="Malicious">Malicious</option>
                        <option value="Suspicious">Suspicious</option>
                        <option value="Benign">Benign</option>
                        <option value="Unknown">Unknown</option>
                    </select>
                </div>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Indicator</th>
                                <th>Type</th>
                                <th>Classification</th>
                                <th>Source</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody id="osintTableBody"></tbody>
                    </table>
                </div>

                <div class="osint-table-footer" id="osintRecordCount">
                    0 indicators
                </div>
            </section>

            <section class="panel osint-detail-panel">
                <div class="panel-header">
                    <div>
                        <h3>Indicator Intelligence Details</h3>
                        <p>Select an indicator to inspect its information</p>
                    </div>
                </div>

                <div id="osintDetails" class="graph-empty-state">
                    No indicator selected.
                </div>
            </section>

            <p class="graph-disclaimer">
                All initial records are demonstration data.
                Classifications must be supported by verifiable evidence.
            </p>

        </div>
    `;
}


function renderReports() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Security Reports</h2>
                    <p>
                        Generate and export KOI security analysis reports.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    REPORT CENTER
                </div>
            </section>

            <section class="source-summary report-summary">
                <div class="source-summary-item">
                    <span>Traffic Records</span>
                    <strong id="reportTrafficCount">0</strong>
                </div>

                <div class="source-summary-item">
                    <span>Anomaly Records</span>
                    <strong id="reportAnomalyCount">0</strong>
                </div>

                <div class="source-summary-item">
                    <span>File / URL Findings</span>
                    <strong id="reportAnalysisCount">Not tracked</strong>
                </div>

                <div class="source-summary-item">
                    <span>Threat Indicators</span>
                    <strong id="reportIOCCount">0</strong>
                </div>
            </section>

            <section class="panel report-config-panel">
                <div class="panel-header">
                    <div>
                        <h3>Generate Security Report</h3>
                        <p>Configure the report before exporting</p>
                    </div>
                </div>

                <div class="report-form">
                    <div>
                        <label for="reportTitle">Report Title</label>
                        <input
                            id="reportTitle"
                            type="text"
                            maxlength="100"
                            value="KOI Security Assessment Report"
                        >
                    </div>

                    <div>
                        <label for="reportAnalyst">Prepared By</label>
                        <input
                            id="reportAnalyst"
                            type="text"
                            maxlength="80"
                            placeholder="Enter analyst name"
                        >
                    </div>

                    <div>
                        <label for="reportPeriod">Report Period</label>
                        <select id="reportPeriod">
                            <option value="Current session">Current session</option>
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                        </select>
                    </div>
                </div>

                <div id="reportFeedback" class="inline-feedback" role="status" aria-live="polite" hidden></div>

                <div class="report-actions">
                    <button
                        type="button"
                        class="secondary-button"
                        id="previewReportButton">
                        Preview Report
                    </button>

                    <button
                        type="button"
                        class="primary-button"
                        id="exportReportButton">
                        Export PDF
                    </button>
                </div>
            </section>

            <section class="panel report-preview-panel">
                <div class="panel-header">
                    <div>
                        <h3>Report Preview</h3>
                        <p>Review the report content before exporting</p>
                    </div>
                    <span class="panel-tag">LIVE PREVIEW</span>
                </div>

                <div id="reportPreview" class="report-preview">
                    <div class="graph-empty-state">
                        Click Preview Report to generate the report preview.
                    </div>
                </div>
            </section>

            <p class="graph-disclaimer">
                Reports are generated from currently available frontend data.
                Demo records must not be presented as verified security incidents.
            </p>

        </div>
    `;
}


function renderSettings() {
  return `
        <div class="dashboard-content">

            <section class="welcome-section">
                <div>
                    <h2>Settings</h2>
                    <p>
                        Manage your KOI platform preferences and configuration.
                    </p>
                </div>

                <div class="demo-label">
                    <span class="status-dot"></span>
                    SYSTEM CONFIGURATION
                </div>
            </section>

            <section class="panel settings-panel">
                <div class="panel-header">
                    <div>
                        <h3>Appearance</h3>
                        <p>Customize your dashboard appearance</p>
                    </div>
                </div>

                <div id="settingsFeedback" class="inline-feedback" role="status" aria-live="polite" hidden></div>

                <div class="settings-option">
                    <div>
                        <strong>Compact Interface</strong>
                        <p>Reduce spacing between dashboard elements.</p>
                    </div>

                    <label class="settings-switch">
                        <input type="checkbox" id="settingsCompact" aria-label="Compact Interface">
                        <span></span>
                    </label>
                </div>

                <div class="settings-option">
                    <div>
                        <strong>Animations</strong>
                        <p>Enable interface transition effects.</p>
                    </div>

                    <label class="settings-switch">
                        <input type="checkbox" id="settingsAnimations" aria-label="Animations">
                        <span></span>
                    </label>
                </div>

            </section>

            <section class="panel settings-panel">
                <div class="panel-header">
                    <div>
                        <h3>System Configuration</h3>
                        <p>Current frontend environment information</p>
                    </div>
                </div>

                <div class="settings-info-grid">
                    <div class="settings-info-item">
                        <span>Application</span>
                        <strong>KEEP OUT INTRUDERS</strong>
                    </div>

                    <div class="settings-info-item">
                        <span>Version</span>
                        <strong>1.0.0 - Development</strong>
                    </div>

                    <div class="settings-info-item">
                        <span>Frontend</span>
                        <strong>HTML / CSS / JavaScript</strong>
                    </div>

                    <div class="settings-info-item">
                        <span>Backend Status</span>
                        <strong class="settings-status-offline">
                            Not Connected
                        </strong>
                    </div>
                </div>

            </section>

            <section class="panel settings-panel">
                <div class="panel-header">
                    <div>
                        <h3>About KOI</h3>
                        <p>Application information</p>
                    </div>
                </div>

                <div class="settings-about">
                    <h2>KOI</h2>
                    <p>KEEP OUT INTRUDERS</p>
                    <p>
                        A cybersecurity monitoring and analysis platform
                        designed to help identify, analyze, and manage
                        potential security threats.
                    </p>

                    <strong>Detect. Analyze. Defend.</strong>
                </div>
            </section>

        </div>
    `;
}
