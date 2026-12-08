export const LAB_WORKBENCH_HTML = `
  <!-- Unified 52px Top Command Chrome -->
  <header class="lab-topbar">
    <div class="lab-topbar-brand">
      <img src="/assets/logos/brand-mark.svg?v=2" alt="" width="18" height="18" class="lab-topbar-logo" />
      <span class="lab-topbar-name">CoreMesh Control Plane</span>
      <span class="lab-sandbox-pill" title="Simulated safe production replicas — zero live cloud connection">
        <span class="lab-sandbox-dot pulse-green"></span>
        SANDBOX · SAFE REPLICA
      </span>
    </div>

    <nav class="lab-nav-strip" role="tablist" aria-label="Production Ops Systems">
      <button type="button" class="lab-nav-item active" data-product="overview" role="tab" aria-selected="true">
        <span class="lab-nav-num">00</span>
        <i data-lucide="layout-grid"></i>
        <span>Overview</span>
      </button>
      <button type="button" class="lab-nav-item" data-product="slackops" role="tab" aria-selected="false">
        <span class="lab-nav-num">01</span>
        <span class="lab-nav-brand" data-brand-icon="slack"></span>
        <span>RelayOps</span>
      </button>
      <button type="button" class="lab-nav-item" data-product="sreagent" role="tab" aria-selected="false">
        <span class="lab-nav-num">02</span>
        <span class="lab-nav-brand" data-brand-icon="llm"></span>
        <span>Aether AI</span>
      </button>
      <button type="button" class="lab-nav-item" data-product="govportal" role="tab" aria-selected="false">
        <span class="lab-nav-num">03</span>
        <span class="lab-nav-brand" data-brand-icon="jira"></span>
        <span>AegisFlow</span>
      </button>
      <button type="button" class="lab-nav-item" data-product="rcagen" role="tab" aria-selected="false">
        <span class="lab-nav-num">04</span>
        <span class="lab-nav-brand" data-brand-icon="sentinel"></span>
        <span>Sentinel</span>
      </button>
    </nav>

    <div class="lab-topbar-actions">
      <span class="lab-runs-counter" title="Simulated actions executed in this session">
        Runs: <strong id="lab-runs-count">0</strong>
      </span>
      <button type="button" class="lab-chrome-btn" id="lab-replay-tour-btn" title="Replay guided walkthrough">
        <i data-lucide="compass"></i>
        <span>Tour</span>
      </button>
      <button type="button" class="lab-chrome-btn" id="lab-theme-toggle" title="Switch Dark / Light theme" aria-label="Toggle demo theme">
        <i data-lucide="sun-moon"></i>
        <span>Theme</span>
      </button>
      <button type="button" class="lab-chrome-btn lab-chrome-btn--exit" id="lab-fullscreen-btn" title="Exit demo (Esc)">
        <i data-lucide="x"></i>
        <span>Exit</span>
      </button>
    </div>
  </header>

  <!-- Main Control Plane Workspace: Active Pane + Live Telemetry Rail -->
  <div class="lab-workbench">
    <main class="lab-main">

      <!-- ============================================================
           PANE 0: CONTROL PLANE OVERVIEW
           ============================================================ -->
      <section class="lab-pane active" id="pane-overview" aria-label="Ops Automation Suite Overview">
        <div class="lab-overview-head">
          <div>
            <span class="lab-overview-kicker">[ COREMESH · PLATFORM ARCHITECTURE ]</span>
            <h2 class="lab-overview-title">Four connected production automation systems</h2>
            <p class="lab-overview-sub">
              Every action follows one governed control loop: conversational intake in Slack or AI Copilot, mandatory JIRA + CAB change verification, Temporal durable execution, and immutable audit logging.
            </p>
          </div>
        </div>

        <!-- Interactive 4-Step End-to-End Request Flow -->
        <div class="lab-topology-strip" role="navigation" aria-label="End-to-end platform request topology">
          <button type="button" class="lab-topo-node" data-card-product="slackops">
            <span class="lab-topo-phase">01 · INTAKE</span>
            <span class="lab-topo-name">RelayOps ChatOps</span>
            <span class="lab-topo-role">/ops commands &amp; Slack RBAC</span>
          </button>
          <button type="button" class="lab-topo-node" data-card-product="sreagent">
            <span class="lab-topo-phase">02 · DIAGNOSE</span>
            <span class="lab-topo-name">Aether AI Copilot</span>
            <span class="lab-topo-role">Parallel probes &amp; span traces</span>
          </button>
          <button type="button" class="lab-topo-node" data-card-product="govportal">
            <span class="lab-topo-phase">03 · GOVERN</span>
            <span class="lab-topo-name">AegisFlow CAB Gate</span>
            <span class="lab-topo-role">JIRA ticket + CAB approval + GitOps</span>
          </button>
          <button type="button" class="lab-topo-node" data-card-product="rcagen">
            <span class="lab-topo-phase">04 · RESPOND</span>
            <span class="lab-topo-name">Sentinel SRE</span>
            <span class="lab-topo-role">Validated auto-remediation</span>
          </button>
        </div>

        <div class="lab-overview-grid">
          <article class="lab-system-card overview-card" data-card-product="slackops" tabindex="0">
            <div class="lab-system-card-top">
              <div class="lab-system-card-id">
                <span class="lab-system-logo" data-brand-icon="slack"></span>
                <h3>RelayOps</h3>
              </div>
              <span class="lab-system-stat">1.4s avg run</span>
            </div>
            <p class="lab-system-desc">
              Slack-native command deck for provisioning temp MongoDB users, terminating hung jobs, running thread dumps, and routing incidents with default-deny RBAC.
            </p>
            <div class="lab-system-foot">
              <div class="lab-system-tags">
                <span>Slack</span><span>Temporal</span><span>RBAC</span>
              </div>
              <span class="lab-system-cta">Open RelayOps <i data-lucide="arrow-right"></i></span>
            </div>
          </article>

          <article class="lab-system-card overview-card" data-card-product="sreagent" tabindex="0">
            <div class="lab-system-card-top">
              <div class="lab-system-card-id">
                <span class="lab-system-logo" data-brand-icon="llm"></span>
                <h3>Aether AI</h3>
              </div>
              <span class="lab-system-stat">GPT-5 + Temporal</span>
            </div>
            <p class="lab-system-desc">
              Autonomous AI SRE copilot that executes parallel cluster probes, streams interactive span trace trees, recalls past incident memory, and enforces human CAB gates on writes.
            </p>
            <div class="lab-system-foot">
              <div class="lab-system-tags">
                <span>Azure OpenAI</span><span>Span Trace</span><span>Memory</span>
              </div>
              <span class="lab-system-cta">Open Aether AI <i data-lucide="arrow-right"></i></span>
            </div>
          </article>

          <article class="lab-system-card overview-card" data-card-product="govportal" tabindex="0">
            <div class="lab-system-card-top">
              <div class="lab-system-card-id">
                <span class="lab-system-logo" data-brand-icon="jira"></span>
                <h3>AegisFlow</h3>
              </div>
              <span class="lab-system-stat">19 Workflows</span>
            </div>
            <p class="lab-system-desc">
              Change governance portal wiring every production mutation through preflight policy checks, JIRA change tickets, CAB approvals, GitOps sync, and encrypted Fernet deliverables.
            </p>
            <div class="lab-system-foot">
              <div class="lab-system-tags">
                <span>JIRA</span><span>CAB Gate</span><span>GitOps</span>
              </div>
              <span class="lab-system-cta">Open AegisFlow <i data-lucide="arrow-right"></i></span>
            </div>
          </article>

          <article class="lab-system-card overview-card" data-card-product="rcagen" tabindex="0">
            <div class="lab-system-card-top">
              <div class="lab-system-card-id">
                <span class="lab-system-logo" data-brand-icon="sentinel"></span>
                <h3>Sentinel</h3>
              </div>
              <span class="lab-system-stat">0-Page SLA</span>
            </div>
            <p class="lab-system-desc">
              Runbook-driven alert validation engine that inspects live JVM heap, DB pool saturation, and disk telemetry, then executes safe remediation before ever waking an engineer.
            </p>
            <div class="lab-system-foot">
              <div class="lab-system-tags">
                <span>Prometheus</span><span>Runbooks</span><span>Auto-Heal</span>
              </div>
              <span class="lab-system-cta">Open Sentinel <i data-lucide="arrow-right"></i></span>
            </div>
          </article>
        </div>

        <footer class="lab-foundation-bar">
          <span class="lab-foundation-bar-label">SHARED RUNTIME SUBSTRATE</span>
          <div class="lab-foundation-chips">
            <span class="lab-foundation-chip"><i data-lucide="slack"></i> Slack Socket</span>
            <span class="lab-foundation-chip"><i data-lucide="git-branch"></i> Temporal Engine</span>
            <span class="lab-foundation-chip"><i data-lucide="database"></i> MongoDB Audit</span>
            <span class="lab-foundation-chip"><i data-lucide="cpu"></i> Azure OpenAI</span>
            <span class="lab-foundation-chip"><i data-lucide="file-text"></i> JIRA API</span>
            <span class="lab-foundation-chip"><i data-lucide="lock"></i> Default-Deny RBAC</span>
          </div>
        </footer>
      </section>

      <!-- ============================================================
           PANE 1: RELAYOPS BOT
           ============================================================ -->
      <section class="lab-pane" id="pane-slackops" aria-label="RelayOps ChatOps">
        <div class="product-header">
          <div class="product-header-info">
            <span class="product-brand-mark" data-brand-icon="slack"></span>
            <h2>RelayOps Bot</h2>
            <span class="product-badge-accent">#coremesh-prod-ops · RBAC Enforced</span>
          </div>
          <div class="product-tabs" role="tablist">
            <button type="button" class="product-tab-btn active" data-subtab="try-live"><i data-lucide="terminal"></i> Command Console</button>
            <button type="button" class="product-tab-btn" data-subtab="overview"><i data-lucide="book-open"></i> Architecture</button>
          </div>
        </div>

        <div class="product-subpane" data-subpane-id="overview">
          <div class="lab-spec-panel">
            <h3>Slack-Native Production Self-Service</h3>
            <p>
              Engineers and on-call staff safely trigger operational workflows directly inside Slack without SSH keys or broad Kubernetes cluster credentials. Every request validates identity groups, enforces expiry timers, and streams step-by-step Temporal worker telemetry into an immutable audit log.
            </p>
            <div class="lab-spec-metrics">
              <div class="lab-spec-metric"><i data-lucide="clock"></i> Self-service execution in seconds instead of tickets</div>
              <div class="lab-spec-metric"><i data-lucide="shield"></i> Default-deny Slack group RBAC enforcement</div>
              <div class="lab-spec-metric"><i data-lucide="eye"></i> Real-time workflow progress &amp; MongoDB audit trail</div>
              <div class="lab-spec-metric"><i data-lucide="lock"></i> Zero direct production terminal access required</div>
            </div>
          </div>
        </div>

        <div class="product-subpane active" data-subpane-id="try-live">
          <div class="lab-relay-split">
            <!-- Left: Slash Command Deck & Parameter Actions -->
            <div class="lab-panel-box">
              <div class="lab-panel-box-head">
                <span class="lab-panel-box-title"><i data-lucide="terminal"></i> Command Deck</span>
                <span class="lab-panel-box-meta" id="nextops-demo-date">demo-ops</span>
              </div>

              <div class="lab-relay-metrics">
                <div class="lab-relay-metric"><span>Users</span><strong>16</strong></div>
                <div class="lab-relay-metric"><span>Groups</span><strong>3 RBAC</strong></div>
                <div class="lab-relay-metric"><span>Services</span><strong>24</strong></div>
                <div class="lab-relay-metric"><span>Grants</span><strong>2 Live</strong></div>
              </div>

              <div class="lab-slash-form">
                <input
                  type="text"
                  id="relay-slash-input"
                  class="lab-slash-input font-mono"
                  value="/ops running-jobs"
                  placeholder="Try /ops jobs, /ops dump, /ops ebf, /ops lock..."
                  aria-label="Run /ops slash command"
                />
                <button type="button" id="relay-slash-run" class="lab-slash-run-btn">Run</button>
              </div>

              <div class="lab-cmd-groups">
                <div>
                  <div class="lab-cmd-group-label">Parameterized Workflows</div>
                  <div class="lab-cmd-list">
                    <button type="button" class="lab-cmd-btn" data-action-trigger="create-mongo-user">
                      <i data-lucide="key"></i> Mongo Temp User
                    </button>
                    <button type="button" class="lab-cmd-btn" data-action-trigger="terminate-job">
                      <i data-lucide="octagon"></i> Terminate Job
                    </button>
                    <button type="button" class="lab-cmd-btn" data-action-trigger="feature-toggle-btn">
                      <i data-lucide="git-branch"></i> Feature Toggle
                    </button>
                    <button type="button" class="lab-cmd-btn" id="slackops-ops-req-btn">
                      <i data-lucide="share-2"></i> Route On-Call
                    </button>
                  </div>
                </div>

                <div>
                  <div class="lab-cmd-group-label">Instant Runbooks</div>
                  <div class="lab-cmd-list">
                    <button type="button" class="lab-cmd-btn" id="slackops-running-trigger">
                      <i data-lucide="list"></i> Running Jobs
                    </button>
                    <button type="button" class="lab-cmd-btn" id="slackops-ebf-trigger">
                      <i data-lucide="rocket"></i> Auto EBF
                    </button>
                    <button type="button" class="lab-cmd-btn" id="slackops-threaddump-trigger">
                      <i data-lucide="cpu"></i> Thread Dump
                    </button>
                    <button type="button" class="lab-cmd-btn" id="slackops-dblock-trigger">
                      <i data-lucide="unlock"></i> Release DB Lock
                    </button>
                    <button type="button" class="lab-cmd-btn" id="slackops-rca-trigger">
                      <i data-lucide="bell-ring"></i> Trigger Sentinel
                    </button>
                    <button type="button" class="lab-cmd-btn" id="slackops-infra-trigger">
                      <i data-lucide="sparkles"></i> Ask Aether AI
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: #coremesh-prod-ops Channel Stream & History Table -->
            <div class="lab-panel-box console-playground-container">
              <div class="lab-panel-box-head">
                <span class="lab-panel-box-title"><i data-lucide="hash"></i> coremesh-prod-ops</span>
                <div class="lab-feed-tabs">
                  <button type="button" class="lab-feed-tab active" data-slack-tab="slackops-dash">Live Feed</button>
                  <button type="button" class="lab-feed-tab" data-slack-tab="slackops-workflows">History Log</button>
                </div>
              </div>

              <div class="slack-content-pane active" id="slack-tab-slackops-dash">
                <div class="console-live-feed" id="slackops-live-feed">
                  <div class="console-feed-placeholder">
                    <i data-lucide="terminal"></i>
                    <p>Trigger any <strong>/ops</strong> command or runbook on the left to watch RBAC validation, Temporal workflow execution, and audit commitment stream here.</p>
                  </div>
                </div>
              </div>

              <div class="slack-content-pane" id="slack-tab-slackops-workflows">
                <div class="console-table-wrapper">
                  <table class="console-table">
                    <thead>
                      <tr>
                        <th>Workflow</th>
                        <th>Operation</th>
                        <th>Status</th>
                        <th>Duration</th>
                        <th>Operator</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody id="slackops-workflow-history-rows">
                      <tr>
                        <td class="font-mono">wf-8812</td>
                        <td>Take Thread Dump</td>
                        <td><span class="status-pill status-completed">Complete</span></td>
                        <td>3.4s</td>
                        <td>Priya Nair</td>
                        <td>4 hrs ago</td>
                      </tr>
                      <tr>
                        <td class="font-mono">wf-8794</td>
                        <td>Release DB Lock</td>
                        <td><span class="status-pill status-completed">Complete</span></td>
                        <td>1.8s</td>
                        <td>Sam Chen</td>
                        <td>1 day ago</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================================
           PANE 2: AETHER AI COPILOT STUDIO
           ============================================================ -->
      <section class="lab-pane" id="pane-sreagent" aria-label="Aether AI Diagnostics Copilot">
        <div class="product-header">
          <div class="product-header-info">
            <span class="product-brand-mark" data-brand-icon="llm"></span>
            <h2>Aether AI</h2>
            <span class="product-badge-accent">Autonomous Copilot · GPT-5 + Temporal</span>
          </div>
          <div class="product-tabs" role="tablist">
            <button type="button" class="product-tab-btn active" data-subtab="try-live"><i data-lucide="sparkles"></i> Copilot Studio</button>
            <button type="button" class="product-tab-btn" data-subtab="cli-ref"><i data-lucide="sliders"></i> Scope &amp; CLI</button>
            <button type="button" class="product-tab-btn" data-subtab="overview"><i data-lucide="book-open"></i> Architecture</button>
          </div>
        </div>

        <div class="product-subpane" data-subpane-id="overview">
          <div class="lab-spec-panel">
            <h3>Manifest-Compiled Autonomous SRE Agents</h3>
            <p>
              Declarative YAML manifests automatically compile into Temporal worker fleets equipped with scoped read probes, incident vector memory recall, and mandatory CAB approval blocks before any write mutation executes on multi-tenant infrastructure.
            </p>
            <div class="lab-spec-metrics">
              <div class="lab-spec-metric"><i data-lucide="zap"></i> Parallel CPU, GC &amp; DB connection probes</div>
              <div class="lab-spec-metric"><i data-lucide="brain"></i> Persistent incident history recall across outages</div>
              <div class="lab-spec-metric"><i data-lucide="shield-alert"></i> Capability-level RBAC + human write approval</div>
              <div class="lab-spec-metric"><i data-lucide="git-branch"></i> YAML specs compiled straight into Temporal workers</div>
            </div>
          </div>
        </div>

        <div class="product-subpane" data-subpane-id="cli-ref">
          <div class="lab-spec-panel">
            <h3>Active Agent Capabilities &amp; CLI Bindings</h3>
            <div class="lab-sentinel-summary" style="margin-top: 12px;">
              <div class="lab-sentinel-kpi"><span>AI Queries Logged</span><strong>1,248</strong></div>
              <div class="lab-sentinel-kpi"><span>Watched Clusters</span><strong>4 Pods</strong></div>
              <div class="lab-sentinel-kpi"><span>Active Skills</span><strong>18 SRE Probes</strong></div>
            </div>
            <div class="lab-spec-metrics">
              <div class="lab-spec-metric"><code class="font-mono">/sreagent help</code><span>List available agents &amp; RBAC scopes</span></div>
              <div class="lab-spec-metric"><code class="font-mono">/sreagent memory recall</code><span>Search vector incident resolution notes</span></div>
              <div class="lab-spec-metric"><code class="font-mono">/sreagent watch &lt;pod&gt;</code><span>Attach real-time latency &amp; GC alerts</span></div>
              <div class="lab-spec-metric"><code class="font-mono">/sreagent trace &lt;pod&gt;</code><span>Stream parallel SRE diagnostic tree</span></div>
            </div>
          </div>
        </div>

        <div class="product-subpane active" data-subpane-id="try-live">
          <div class="lab-copilot-split">
            <!-- Left: Copilot Conversation -->
            <div class="console-chat-wrapper">
              <div class="lab-panel-box-head">
                <span class="lab-panel-box-title"><i data-lucide="message-square"></i> Aether Copilot Chat</span>
                <span class="lab-panel-box-meta" id="sreagent-agent-status">Idle · Ready</span>
              </div>

              <div class="console-chat-feed" id="sreagent-chat-feed">
                <div class="slack-msg-row system">
                  <div class="slack-msg-avatar"><i data-lucide="sparkles"></i></div>
                  <div class="slack-msg-body">
                    <span class="slack-msg-sender">Aether AI</span>
                    <span class="slack-msg-time">Ready</span>
                    <p class="chat-p-text">I can inspect live pod latency via parallel probes, validate destructive writes behind CAB approval, and recall past outage resolutions. Pick a prompt below or type a query.</p>
                  </div>
                </div>
              </div>

              <div class="quick-commands-row">
                <button type="button" class="quick-command-chip slack-chip" data-prompt-id="a">
                  <i data-lucide="activity"></i> pod2 is slow
                </button>
                <button type="button" class="quick-command-chip slack-chip" data-prompt-id="b">
                  <i data-lucide="shield-alert"></i> delete mongo user testuser
                </button>
                <button type="button" class="quick-command-chip slack-chip" data-prompt-id="c">
                  <i data-lucide="history"></i> recall pod2 outage notes
                </button>
                <button type="button" class="quick-command-chip slack-chip" data-prompt-id="d">
                  <i data-lucide="search"></i> check SSL + search JIRA
                </button>
              </div>

              <div class="console-chat-composer">
                <input type="text" id="sreagent-chat-input" class="console-chat-input" placeholder="Ask Aether AI about coremesh-prod-use2..." />
                <button type="button" id="sreagent-chat-send" class="console-chat-send-btn" aria-label="Send message"><i data-lucide="send"></i></button>
              </div>
            </div>

            <!-- Right: Live Span Trace & Diagnostics Terminal Inspector -->
            <div class="lab-sre-inspector" id="lab-sre-inspector">
              <div class="lab-panel-box-head">
                <span class="lab-panel-box-title"><i data-lucide="network"></i> Span Trace Inspector</span>
                <button type="button" class="lab-chrome-btn" id="lab-sre-quick-probe">
                  <i data-lucide="play"></i> Probe pod2
                </button>
              </div>

              <div class="lab-sre-inspector-body">
                <div class="lab-sre-span-list" id="lab-sre-span-list" role="tree" aria-label="SRE diagnostic spans">
                  <div class="tree-node parent-node critical active" data-node="pod2">
                    <span class="node-label font-mono">pod2 (coremesh-prod-use2)</span>
                    <span class="status-pill status-pending">WARNING</span>
                  </div>
                  <div class="tree-node child-node ok" data-node="cpu-mem">
                    <span class="node-label font-mono">check_cpu_memory</span>
                    <span class="status-pill status-completed">OK</span>
                  </div>
                  <div class="tree-node child-node critical" data-node="jvm-gc">
                    <span class="node-label font-mono">check_jvm_gc</span>
                    <span class="status-pill status-denied">CRITICAL</span>
                  </div>
                  <div class="tree-node child-node warning" data-node="db-pool">
                    <span class="node-label font-mono">check_db_pool</span>
                    <span class="status-pill status-pending">STARVING</span>
                  </div>
                  <div class="tree-node grandchild-node critical" data-node="pool-starvation">
                    <span class="node-label font-mono">db_pool_starvation</span>
                    <span class="status-pill status-denied">CRITICAL</span>
                  </div>
                  <div class="tree-node grandchild-node ok" data-node="query-latency">
                    <span class="node-label font-mono">slow_query_index_scan</span>
                    <span class="status-pill status-completed">OK</span>
                  </div>
                </div>

                <div class="lab-sre-terminal">
                  <div class="lab-sre-terminal-bar">
                    <span>NODE TELEMETRY: <strong id="sre-log-node-name" style="color: #fff;">pod2</strong></span>
                    <span>CLICK ANY SPAN ABOVE</span>
                  </div>
                  <pre id="sre-log-content">[pod2-status] Environment: coremesh-prod-use2 (42d uptime)
[pod2-status] CPU: 42% · JVM Heap RSS: 96.6% (G1 GC thrashing)
[pod2-status] Mongo Pool: STARVING (49/50 active · 12 queued threads)
[pod2-status] Recommendation: Scale heap multiplier + pool size via AegisFlow</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================================
           PANE 3: AEGISFLOW GOVERNANCE ENGINE (REDESIGNED)
           ============================================================ -->
      <section class="lab-pane" id="pane-govportal" aria-label="AegisFlow Governance Portal">
        <div class="product-header">
          <div class="product-header-info">
            <span class="product-brand-mark" data-brand-icon="jira"></span>
            <h2>AegisFlow</h2>
            <span class="product-badge-accent">JIRA · CAB · GitOps Control Gate</span>
          </div>
          <div class="product-tabs" role="tablist">
            <button type="button" class="product-tab-btn active" data-subtab="try-live"><i data-lucide="shield-check"></i> Pipeline Studio</button>
            <button type="button" class="product-tab-btn" data-subtab="overview"><i data-lucide="book-open"></i> Architecture</button>
          </div>
        </div>

        <div class="product-subpane" data-subpane-id="overview">
          <div class="lab-spec-panel">
            <h3>Governed Production Execution Engine</h3>
            <p>
              No production state mutation bypasses change control. AegisFlow validates parameters against catalog schemas, mints a scoped JIRA advisory ticket, enforces interactive Change Advisory Board (CAB) approval, applies changes through GitOps/Temporal pipelines, and emits encrypted Fernet audit receipts.
            </p>
            <div class="lab-spec-metrics">
              <div class="lab-spec-metric"><i data-lucide="shield"></i> Zero direct SSH or manual cluster writes</div>
              <div class="lab-spec-metric"><i data-lucide="check-square"></i> Real-time CAB approval or automated GitOps rollback</div>
              <div class="lab-spec-metric"><i data-lucide="clock"></i> Auto-expiring scoped credentials &amp; lease locks</div>
              <div class="lab-spec-metric"><i data-lucide="file-text"></i> Immutable JIRA + Slack + Email ledger</div>
            </div>
          </div>
        </div>

        <div class="product-subpane active" data-subpane-id="try-live">
          <!-- Full-Width Horizontal 5-Stage Governance Pipeline -->
          <div class="lab-gov-pipeline" role="list" aria-label="Governance execution stages">
            <div class="govportal-step current" id="govportal-step-1" role="listitem">
              <div class="govportal-step-icon">1</div>
              <div class="govportal-step-content">
                <span class="govportal-step-title">Preflight Validate</span>
                <span class="govportal-step-status">Ready for parameters</span>
              </div>
            </div>
            <div class="govportal-step" id="govportal-step-2" role="listitem">
              <div class="govportal-step-icon">2</div>
              <div class="govportal-step-content">
                <span class="govportal-step-title">JIRA CHG Ticket</span>
                <span class="govportal-step-status">Awaiting submit</span>
              </div>
            </div>
            <div class="govportal-step" id="govportal-step-3" role="listitem">
              <div class="govportal-step-icon">3</div>
              <div class="govportal-step-content">
                <span class="govportal-step-title">CAB Approval Gate</span>
                <span class="govportal-step-status">Pending review</span>
              </div>
            </div>
            <div class="govportal-step" id="govportal-step-4" role="listitem">
              <div class="govportal-step-icon">4</div>
              <div class="govportal-step-content">
                <span class="govportal-step-title">GitOps Apply</span>
                <span class="govportal-step-status">Queued</span>
              </div>
            </div>
            <div class="govportal-step" id="govportal-step-5" role="listitem">
              <div class="govportal-step-icon">5</div>
              <div class="govportal-step-content">
                <span class="govportal-step-title">Audit Deliverable</span>
                <span class="govportal-step-status">Pending completion</span>
              </div>
            </div>
          </div>

          <!-- 2-Column Split Workbench: Request Composer + Live Stage Artifact Preview -->
          <div class="lab-gov-workbench">
            <!-- Left: Composer -->
            <div class="lab-panel-box">
              <div class="lab-panel-box-head">
                <span class="lab-panel-box-title"><i data-lucide="sliders"></i> Change Request Composer</span>
                <span class="lab-panel-box-meta">19 Approved Workflows</span>
              </div>

              <div class="lab-gov-form-grid">
                <div class="lab-gov-presets" aria-label="Quick workflow presets">
                  <button type="button" class="lab-gov-preset-btn is-active" data-gov-preset="toggle" data-gov-label="Feature Toggle (Add/Remove Config)">Feature Toggle</button>
                  <button type="button" class="lab-gov-preset-btn" data-gov-preset="executor" data-gov-label="Mongo Executor (Log Export)">Mongo Export</button>
                  <button type="button" class="lab-gov-preset-btn" data-gov-preset="jvm-heap-scale" data-gov-label="Scale JVM Heap Multiplier">JVM Heap Scale</button>
                  <button type="button" class="lab-gov-preset-btn" data-gov-preset="db-lock-release" data-gov-label="PostgreSQL Lock Release">PG Lock Release</button>
                </div>

                <div class="slack-form-group">
                  <label for="govportal-form-item-display">Workflow Catalog Item</label>
                  <div class="lab-catalog-picker-row">
                    <input type="text" id="govportal-form-item-display" class="slack-input" value="Feature Toggle (Add/Remove Config)" readonly />
                    <input type="hidden" id="govportal-form-item" value="toggle" />
                    <button type="button" class="govportal-catalog-search-btn" id="govportal-open-catalog-btn">
                      <i data-lucide="search"></i>
                      <span>Browse Catalog (19)</span>
                    </button>
                  </div>
                </div>

                <div class="lab-form-2col">
                  <div class="slack-form-group">
                    <label for="govportal-form-pod">Target Pod</label>
                    <select id="govportal-form-pod" class="slack-input font-mono">
                      <option>coremesh-prod-use2</option>
                      <option>coremesh-prod-apse1</option>
                      <option>coremesh-stg-pod1</option>
                    </select>
                  </div>
                  <div class="slack-form-group">
                    <label for="govportal-form-org">Target Org ID</label>
                    <input type="text" id="govportal-form-org" class="slack-input font-mono" value="org-acme-8842" />
                  </div>
                </div>

                <div id="govportal-toggle-fields">
                  <div class="lab-form-2col">
                    <div class="slack-form-group">
                      <label for="govportal-form-toggleid">Toggle ID</label>
                      <input type="text" id="govportal-form-toggleid" class="slack-input font-mono" value="CLDN-4821" />
                    </div>
                    <div class="slack-form-group">
                      <label for="govportal-form-pmticket">PM Approval Ticket</label>
                      <input type="text" id="govportal-form-pmticket" class="slack-input font-mono" value="CHG-50122" />
                    </div>
                  </div>
                  <div class="lab-form-2col" style="margin-top: 10px;">
                    <div class="slack-form-group">
                      <label for="govportal-form-action">Action</label>
                      <select id="govportal-form-action" class="slack-input">
                        <option>Add</option>
                        <option>Remove</option>
                      </select>
                    </div>
                    <div class="slack-form-group">
                      <label for="govportal-form-value">Value</label>
                      <select id="govportal-form-value" class="slack-input">
                        <option>True</option>
                        <option>False</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div id="govportal-pm-standalone" class="slack-form-group hidden">
                  <label for="govportal-form-pmticket-alt">PM Approval Ticket</label>
                  <input type="text" id="govportal-form-pmticket-alt" class="slack-input font-mono" value="CHG-50122" />
                </div>

                <button type="button" class="lab-gov-submit-btn" id="govportal-form-submit">
                  <i data-lucide="shield-check"></i>
                  <span>Submit Governed Change</span>
                </button>
              </div>
            </div>

            <!-- Right: Live Stage / Artifact Viewer -->
            <div class="lab-panel-box" id="govportal-workspace-container">
              <div class="lab-panel-box-head">
                <span class="lab-panel-box-title"><i data-lucide="file-code-2"></i> Live Governance Stage</span>
                <button type="button" class="lab-audit-clear-btn" id="govportal-reset-stage-btn">Reset Flow</button>
              </div>

              <div class="lab-gov-stage-body">
                <!-- Stage A: Live Preflight Spec Preview -->
                <div class="govportal-view active" id="govportal-view-form">
                  <div class="lab-preflight-card">
                    <div class="lab-preflight-checks">
                      <div class="lab-preflight-check"><span>RBAC Scope Verification</span><span>PASS · PLATFORM_OPS</span></div>
                      <div class="lab-preflight-check"><span>Catalog Schema Validation</span><span>PASS · SIGNED</span></div>
                      <div class="lab-preflight-check"><span>CAB Gate Policy</span><span>REQUIRED BEFORE SYNC</span></div>
                    </div>
                    <pre class="lab-preflight-json font-mono" id="govportal-preflight-preview"></pre>
                  </div>
                </div>

                <!-- Stage B: JIRA Change Ticket Preview -->
                <div class="govportal-view" id="govportal-view-jira">
                  <div class="fake-jira-panel">
                    <div class="jira-header">
                      <div class="jira-breadcrumbs">CoreMesh Advisory · Change Management</div>
                      <h3 id="govportal-jira-key">CHG-50284</h3>
                    </div>
                    <div class="jira-details-grid">
                      <div class="jira-details-left">
                        <div class="jira-detail-field">
                          <span class="jira-field-label">SUMMARY</span>
                          <span class="jira-field-val" id="govportal-jira-summary"></span>
                        </div>
                        <div class="jira-detail-field">
                          <span class="jira-field-label">DESCRIPTION</span>
                          <p class="jira-field-val-desc" id="govportal-jira-desc"></p>
                        </div>
                        <div class="jira-detail-field">
                          <span class="jira-field-label">LABELS</span>
                          <div class="jira-tags-row">
                            <span class="jira-tag">aegisflow-governed</span>
                            <span class="jira-tag">cab-gated</span>
                          </div>
                        </div>
                      </div>
                      <div class="jira-details-right">
                        <div class="jira-sidebar-field">
                          <span class="jira-field-label">STATUS</span>
                          <span class="jira-status-badge" id="govportal-jira-status">READY FOR CAB APPROVAL</span>
                        </div>
                        <div class="jira-sidebar-field">
                          <span class="jira-field-label">ASSIGNEE</span>
                          <span class="jira-field-val">CoreMesh Prod Ops</span>
                        </div>
                        <div class="jira-sidebar-field">
                          <span class="jira-field-label">REPORTER</span>
                          <span class="jira-field-val">Alex Rivera</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Stage C: Interactive CAB Approval Gate -->
                <div class="govportal-view" id="govportal-view-slack">
                  <div class="slack-card">
                    <div class="slack-card-header">
                      <i data-lucide="shield-check" style="color: var(--lab-emerald);"></i>
                      <span class="slack-card-title-text" id="govportal-slack-card-title">Change Approval Request</span>
                      <span class="status-pill status-pending" id="govportal-slack-card-status">AWAITING CAB</span>
                    </div>
                    <div class="slack-card-grid" id="govportal-slack-card-grid"></div>
                    <div class="slack-card-actions" id="govportal-slack-actions-row">
                      <button type="button" class="slack-card-btn" id="govportal-slack-open-jira"><i data-lucide="file-text"></i> View JIRA</button>
                      <button type="button" class="slack-card-btn success-btn" id="govportal-slack-approve-btn"><i data-lucide="check"></i> Approve Change</button>
                      <button type="button" class="slack-card-btn danger-btn" id="govportal-slack-reject-btn"><i data-lucide="x"></i> Reject &amp; Rollback</button>
                    </div>
                  </div>
                </div>

                <!-- Stage D: Audit Deliverable -->
                <div class="govportal-view" id="govportal-view-email">
                  <div class="fake-email-panel">
                    <div class="email-header">
                      <div class="email-row"><span class="email-label">FROM: </span><span class="email-val">AegisFlow Governance &lt;aegisflow@coremesh.internal&gt;</span></div>
                      <div class="email-row"><span class="email-label">TO: </span><span class="email-val">Alex Rivera &lt;alex.rivera@example.com&gt;</span></div>
                      <div class="email-row"><span class="email-label">SUBJECT: </span><span class="email-val" id="govportal-email-subject">Completed: governed change</span></div>
                    </div>
                    <div class="email-body" style="margin-top: 10px;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================================
           PANE 4: SENTINEL AUTO-REMEDIATION
           ============================================================ -->
      <section class="lab-pane" id="pane-rcagen" aria-label="Sentinel Auto-Remediation">
        <div class="product-header">
          <div class="product-header-info">
            <span class="product-brand-mark" data-brand-icon="sentinel"></span>
            <h2>Sentinel</h2>
            <span class="product-badge-accent">Validated On-Call Auto-Remediation</span>
          </div>
          <div class="product-tabs" role="tablist">
            <button type="button" class="product-tab-btn active" data-subtab="try-live"><i data-lucide="activity"></i> Alert Workbench</button>
            <button type="button" class="product-tab-btn" data-subtab="overview"><i data-lucide="book-open"></i> Architecture</button>
          </div>
        </div>

        <div class="product-subpane" data-subpane-id="overview">
          <div class="lab-spec-panel">
            <h3>Validation-First Incident Auto-Healing</h3>
            <p>
              Sentinel intercepts noisy production pages, matches incoming alerts against versioned runbook checklists, validates cluster state before mutating anything, routes execution through AegisFlow, and only escalates to humans when automated checks fail.
            </p>
            <div class="lab-spec-metrics">
              <div class="lab-spec-metric"><i data-lucide="zap"></i> Sub-minute remediation for recurring failure modes</div>
              <div class="lab-spec-metric"><i data-lucide="shield-check"></i> Strict pre-execution safety validation checks</div>
              <div class="lab-spec-metric"><i data-lucide="moon"></i> Eliminates preventable 3am engineer pages</div>
              <div class="lab-spec-metric"><i data-lucide="clipboard-list"></i> Complete post-action audit receipt per alert</div>
            </div>
          </div>
        </div>

        <div class="product-subpane active" data-subpane-id="try-live">
          <div class="lab-sentinel-summary">
            <div class="lab-sentinel-kpi"><span>Queued Alerts</span><strong id="sentinel-kpi-queued">3 Waiting</strong></div>
            <div class="lab-sentinel-kpi"><span>Auto-Healed</span><strong id="sentinel-kpi-healed">2 Historical</strong></div>
            <div class="lab-sentinel-kpi"><span>Humans Paged</span><strong style="color: var(--lab-emerald);">0 Engineers</strong></div>
          </div>

          <div class="rcagen-tabs-bar">
            <button type="button" class="rcagen-tab-btn active" data-rcagen-tab="alert-feed">Live Alert Queue</button>
            <button type="button" class="rcagen-tab-btn" data-rcagen-tab="action-log">Remediation Log</button>
            <button type="button" class="rcagen-tab-btn" data-rcagen-tab="runbook-config">Runbook Policies</button>
          </div>

          <div class="rcagen-content-pane active" id="rcagen-tab-alert-feed">
            <div class="lab-sentinel-split">
              <!-- Responsive Alert Triage Cards (zero horizontal clipping on mobile!) -->
              <div class="lab-alert-cards">
                <article class="lab-alert-card" data-opssage-alert="heap">
                  <div class="lab-alert-card-top">
                    <span class="status-pill status-pending" id="opssage-status-heap">Waiting</span>
                    <span class="lab-system-stat" style="color: var(--lab-amber); border-color: rgba(245, 158, 11, 0.4);">HIGH SEVERITY</span>
                  </div>
                  <h3 class="lab-alert-title">JVM heap utilization above 90%</h3>
                  <div class="lab-alert-meta">
                    <span class="lab-foundation-chip font-mono">coremesh-prod-use2</span>
                    <span class="lab-foundation-chip font-mono">heap-scale-v2</span>
                  </div>
                  <div class="lab-alert-foot">
                    <span style="font-size: 0.72rem; color: var(--lab-dim);">Policy: 1.5x heap multiplier if single-pod</span>
                    <button type="button" class="lab-sentinel-process-btn opssage-process-btn" data-opssage-id="heap">
                      <i data-lucide="play"></i> Validate &amp; Heal
                    </button>
                  </div>
                </article>

                <article class="lab-alert-card" data-opssage-alert="latency">
                  <div class="lab-alert-card-top">
                    <span class="status-pill status-pending" id="opssage-status-latency">Waiting</span>
                    <span class="lab-system-stat" style="color: var(--lab-amber); border-color: rgba(245, 158, 11, 0.4);">HIGH SEVERITY</span>
                  </div>
                  <h3 class="lab-alert-title">API latency p99 &gt; 2500ms on profiling endpoints</h3>
                  <div class="lab-alert-meta">
                    <span class="lab-foundation-chip font-mono">coremesh-prod-use2</span>
                    <span class="lab-foundation-chip font-mono">conn-pool-scale</span>
                  </div>
                  <div class="lab-alert-foot">
                    <span style="font-size: 0.72rem; color: var(--lab-dim);">Policy: Expand pool 100 -&gt; 200 &amp; roll pods</span>
                    <button type="button" class="lab-sentinel-process-btn opssage-process-btn" data-opssage-id="latency">
                      <i data-lucide="play"></i> Validate &amp; Heal
                    </button>
                  </div>
                </article>

                <article class="lab-alert-card" data-opssage-alert="disk">
                  <div class="lab-alert-card-top">
                    <span class="status-pill status-pending" id="opssage-status-disk">Waiting</span>
                    <span class="lab-system-stat" style="color: var(--lab-blue); border-color: rgba(56, 189, 248, 0.4);">MEDIUM</span>
                  </div>
                  <h3 class="lab-alert-title">Disk usage &gt; 85% on worker node pool</h3>
                  <div class="lab-alert-meta">
                    <span class="lab-foundation-chip font-mono">coremesh-prod-apse1</span>
                    <span class="lab-foundation-chip font-mono">log-rotate-sweep</span>
                  </div>
                  <div class="lab-alert-foot">
                    <span style="font-size: 0.72rem; color: var(--lab-dim);">Policy: Rotate ephemeral worker logs</span>
                    <button type="button" class="lab-sentinel-process-btn opssage-process-btn" data-opssage-id="disk">
                      <i data-lucide="play"></i> Validate &amp; Heal
                    </button>
                  </div>
                </article>
              </div>

              <!-- Live Remediation Monitor -->
              <div class="opssage-progress-panel" id="opssage-progress-panel">
                <div class="slack-card-header" style="margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid var(--lab-line); display: flex; align-items: center; gap: 8px;">
                  <i data-lucide="shield-check" style="color: var(--lab-emerald);"></i>
                  <span class="slack-card-title-text" id="opssage-progress-title">Validation Engine Ready</span>
                  <span class="status-pill" id="opssage-progress-status">IDLE</span>
                </div>
                <div class="opssage-checklist" id="opssage-checklist">
                  <div class="opssage-check-item"><span class="opssage-check-icon done"></span><span>Runbook registry loaded (3 policies active)</span></div>
                  <div class="opssage-check-item"><span class="opssage-check-icon done"></span><span>AegisFlow governance connector healthy</span></div>
                </div>
                <div class="console-progress-bar-wrap">
                  <div class="console-progress-bar" id="opssage-progress-bar" style="width: 0%;"></div>
                </div>
                <p class="font-mono" id="opssage-progress-log" style="font-size: 0.74rem; color: var(--lab-muted); margin: 6px 0 0;">
                  Click "Validate &amp; Heal" on any queued alert card to trace live safety validation &amp; auto-remediation.
                </p>
              </div>
            </div>
          </div>

          <div class="rcagen-content-pane" id="rcagen-tab-action-log">
            <div class="slack-table-wrapper">
              <table class="slack-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Alert</th>
                    <th>Runbook</th>
                    <th>Pod</th>
                    <th>Status</th>
                    <th>Paged?</th>
                  </tr>
                </thead>
                <tbody id="opssage-action-log-body">
                  <tr>
                    <td class="font-mono">06:42 UTC</td>
                    <td>Stale deployment lock on org-acme-8842</td>
                    <td class="font-mono">release-lock</td>
                    <td class="font-mono">coremesh-stg-pod1</td>
                    <td><span class="status-pill status-completed">Complete</span></td>
                    <td>No</td>
                  </tr>
                  <tr>
                    <td class="font-mono">05:18 UTC</td>
                    <td>TLS certificate expiry warning (&lt; 14d)</td>
                    <td class="font-mono">ssl-renotify</td>
                    <td class="font-mono">coremesh-prod-use2</td>
                    <td><span class="status-pill status-completed">Complete</span></td>
                    <td>No</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="rcagen-content-pane" id="rcagen-tab-runbook-config">
            <div class="lab-sentinel-rules-grid">
              <div class="lab-rule-card">
                <div class="lab-rule-card-head">
                  <span class="lab-rule-slug font-mono">heap-scale-v2</span>
                  <span class="lab-rule-trigger">Heap &gt; 90%</span>
                </div>
                <p class="lab-rule-body"><strong>Validate:</strong> single-pod spike, no active deploy, trend &gt; 5m.<br><strong>Execute:</strong> apply 1.5x JVM multiplier via AegisFlow.</p>
              </div>
              <div class="lab-rule-card">
                <div class="lab-rule-card-head">
                  <span class="lab-rule-slug font-mono">conn-pool-scale</span>
                  <span class="lab-rule-trigger">p99 &gt; 2500ms</span>
                </div>
                <p class="lab-rule-body"><strong>Validate:</strong> DB pool saturated, zero active Sev-1s.<br><strong>Execute:</strong> scale ConfigMap 100 -&gt; 200 + rolling restart.</p>
              </div>
              <div class="lab-rule-card">
                <div class="lab-rule-card-head">
                  <span class="lab-rule-slug font-mono">log-rotate-sweep</span>
                  <span class="lab-rule-trigger">Disk &gt; 85%</span>
                </div>
                <p class="lab-rule-body"><strong>Validate:</strong> log partition growth only, healthy worker.<br><strong>Execute:</strong> flush &amp; compress rotated container logs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Right Live Global Telemetry Audit Rail -->
    <aside class="lab-audit-rail" aria-label="Live Global Telemetry Stream">
      <div class="lab-audit-rail-head">
        <span class="lab-audit-rail-title"><span class="lab-sandbox-dot pulse-green"></span> LIVE AUDIT STREAM</span>
        <button type="button" class="lab-audit-clear-btn" id="lab-audit-clear-btn">Clear</button>
      </div>
      <div class="lab-health-bar">
        <div class="lab-health-cell"><span>TEMPORAL</span><strong>READY</strong></div>
        <div class="lab-health-cell"><span>KUBERNETES</span><strong>ONLINE</strong></div>
        <div class="lab-health-cell"><span>RBAC</span><strong>STRICT</strong></div>
        <div class="lab-health-cell"><span>CAB GATE</span><strong>ACTIVE</strong></div>
      </div>
      <div class="lab-audit-stream" id="lab-global-audit-stream">
        <div class="lab-audit-entry">
          <div class="lab-audit-entry-top">
            <span class="lab-audit-sys">SYSTEM</span>
            <span class="lab-audit-time">boot</span>
          </div>
          <div class="lab-audit-msg">Sandbox control plane ready. All 4 replicas connected locally.</div>
        </div>
      </div>
    </aside>
  </div>

  <!-- ============================================================
       TOP-LEVEL MODALS (Accessible from any active system tab)
       ============================================================ -->
  <div class="slack-modal-overlay hidden" id="modal-create-mongo-user">
    <div class="slack-modal">
      <header class="slack-modal-header">
        <h3>Create Temporary MongoDB User</h3>
        <button type="button" class="lab-audit-clear-btn" data-close-modal="create-mongo-user"><i data-lucide="x"></i></button>
      </header>
      <div class="slack-modal-body">
        <div class="lab-form-2col">
          <div class="slack-form-group">
            <label for="form-mongo-pod">Target Pod</label>
            <select id="form-mongo-pod" class="slack-input font-mono">
              <option>coremesh-prod-use2</option>
              <option>coremesh-prod-apse1</option>
              <option>coremesh-stg-pod1</option>
            </select>
          </div>
          <div class="slack-form-group">
            <label for="form-mongo-jira">JIRA Ticket ID</label>
            <input type="text" id="form-mongo-jira" class="slack-input font-mono" value="CHG-12345" />
          </div>
        </div>
        <div class="slack-form-group">
          <label for="form-mongo-org">Organization ID</label>
          <input type="text" id="form-mongo-org" class="slack-input font-mono" value="org-acme-8842" />
        </div>
        <div class="lab-form-2col">
          <div class="slack-form-group">
            <label for="form-mongo-hours">Lease Validity (Hours)</label>
            <input type="number" id="form-mongo-hours" class="slack-input font-mono" value="6" min="1" max="24" />
          </div>
          <div class="slack-form-group">
            <label for="form-mongo-type">Access Scope</label>
            <select id="form-mongo-type" class="slack-input">
              <option>Read Only</option>
              <option>Read Write</option>
            </select>
          </div>
        </div>
      </div>
      <footer class="slack-modal-footer">
        <button type="button" class="slack-btn-modal-cancel" data-close-modal="create-mongo-user">Cancel</button>
        <button type="button" class="slack-btn-modal-action" id="submit-create-mongo-user">Provision Scoped User</button>
      </footer>
    </div>
  </div>

  <div class="slack-modal-overlay hidden" id="modal-terminate-job">
    <div class="slack-modal">
      <header class="slack-modal-header">
        <h3>Terminate Stuck Job</h3>
        <button type="button" class="lab-audit-clear-btn" data-close-modal="terminate-job"><i data-lucide="x"></i></button>
      </header>
      <div class="slack-modal-body">
        <div class="lab-form-2col">
          <div class="slack-form-group">
            <label for="form-term-pod">Target Pod</label>
            <select id="form-term-pod" class="slack-input font-mono">
              <option>coremesh-prod-use2</option>
              <option>coremesh-prod-apse1</option>
            </select>
          </div>
          <div class="slack-form-group">
            <label for="form-term-org">Org ID</label>
            <input type="text" id="form-term-org" class="slack-input font-mono" value="org-acme-8842" />
          </div>
        </div>
        <div class="slack-form-group">
          <label for="form-term-jobid">Job Instance ID</label>
          <input type="text" id="form-term-jobid" class="slack-input font-mono" value="job-idx-9923847" />
        </div>
        <div class="lab-form-2col">
          <div class="slack-form-group">
            <label for="form-term-metastate">Meta State</label>
            <input type="text" id="form-term-metastate" class="slack-input font-mono" value="FAILED" readonly />
          </div>
          <div class="slack-form-group">
            <label for="form-term-case">Support Case #</label>
            <input type="text" id="form-term-case" class="slack-input font-mono" value="CASE-92837" />
          </div>
        </div>
      </div>
      <footer class="slack-modal-footer">
        <button type="button" class="slack-btn-modal-cancel" data-close-modal="terminate-job">Cancel</button>
        <button type="button" class="slack-btn-modal-action" id="submit-terminate-job" style="background: #dc2626; border-color: #dc2626; color: #fff;">Terminate Job</button>
      </footer>
    </div>
  </div>

  <div class="slack-modal-overlay hidden" id="modal-ops-request">
    <div class="slack-modal">
      <header class="slack-modal-header">
        <h3>Route Ops Request to On-Call</h3>
        <button type="button" class="lab-audit-clear-btn" data-close-modal="ops-request"><i data-lucide="x"></i></button>
      </header>
      <div class="slack-modal-body">
        <div class="slack-form-group">
          <label for="form-ops-jiralink">JIRA Ticket Reference</label>
          <input type="text" id="form-ops-jiralink" class="slack-input font-mono" value="https://jira.example.com/browse/CHG-44751" />
        </div>
        <div class="lab-form-2col">
          <div class="slack-form-group">
            <label for="form-ops-severity">Severity</label>
            <select id="form-ops-severity" class="slack-input">
              <option>Sev-3 (Standard Request)</option>
              <option>Sev-2 (Degraded Performance)</option>
              <option>Sev-1 (Outage Alert)</option>
            </select>
          </div>
          <div class="slack-form-group">
            <label for="form-ops-component">Service Component</label>
            <select id="form-ops-component" class="slack-input font-mono">
              <option>auth-service</option>
              <option>mongo-executor</option>
              <option>yaml-compiler</option>
            </select>
          </div>
        </div>
      </div>
      <footer class="slack-modal-footer">
        <button type="button" class="slack-btn-modal-cancel" data-close-modal="ops-request">Cancel</button>
        <button type="button" class="slack-btn-modal-action" id="submit-ops-request">Assign On-Call</button>
      </footer>
    </div>
  </div>

  <div class="slack-modal-overlay hidden" id="modal-govportal-catalog">
    <div class="slack-modal govportal-catalog-modal">
      <header class="slack-modal-header">
        <h3>AegisFlow Governance Workflow Catalog (19)</h3>
        <button type="button" class="lab-audit-clear-btn" data-close-modal="govportal-catalog"><i data-lucide="x"></i></button>
      </header>
      <div class="catalog-search-wrapper">
        <i data-lucide="search"></i>
        <input type="text" id="catalog-search-input" placeholder="Search 19 approved governance workflows..." />
      </div>
      <div class="slack-modal-body">
        <div class="catalog-categories">
          <button type="button" class="catalog-cat-btn active" data-catalog-cat="all">All (19)</button>
          <button type="button" class="catalog-cat-btn" data-catalog-cat="db">Databases</button>
          <button type="button" class="catalog-cat-btn" data-catalog-cat="config">Config / Routing</button>
          <button type="button" class="catalog-cat-btn" data-catalog-cat="infra">Scaling / SRE</button>
        </div>
        <div class="catalog-list" id="govportal-catalog-list-items" style="max-height: 320px; overflow-y: auto;">
          <div class="catalog-item-card active" data-workflow-value="toggle" data-cat="config">
            <i data-lucide="git-branch" style="color: #818cf8; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Feature Toggle (Add/Remove Config)</span><span class="catalog-item-desc">Safely adjust feature flags and config toggles across pods.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="executor" data-cat="db">
            <i data-lucide="database" style="color: #10b981; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Mongo Executor (Log Export)</span><span class="catalog-item-desc">Extract and encrypt database logs using Fernet keys.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="db-lock-release" data-cat="db">
            <i data-lucide="unlock" style="color: #ef4444; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">PostgreSQL Lock Release</span><span class="catalog-item-desc">Inspect blocking PIDs and terminate active transaction locks.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="ingress-update" data-cat="config">
            <i data-lucide="shuffle" style="color: #f59e0b; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Update Ingress Routing Rules</span><span class="catalog-item-desc">Modify route targets and API gateway config bindings.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="jvm-heap-scale" data-cat="infra">
            <i data-lucide="activity" style="color: #a78bfa; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Scale JVM Heap Multiplier</span><span class="catalog-item-desc">Adjust container JVM heap bounds &amp; memory limits safely.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="canary-allocation" data-cat="infra">
            <i data-lucide="trending-up" style="color: #38bdf8; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Canary Workload Routing</span><span class="catalog-item-desc">Shift weighted canary traffic splits to green pods.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="db-index-optimize" data-cat="db">
            <i data-lucide="database" style="color: #10b981; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Database Index Optimization</span><span class="catalog-item-desc">Governed background index build across tenant collections.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="db-replica-sync" data-cat="db">
            <i data-lucide="database" style="color: #10b981; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Replication Cluster Sync</span><span class="catalog-item-desc">Cross-region DB replica consistency check and sync.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="db-schema-migrate" data-cat="db">
            <i data-lucide="database" style="color: #10b981; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Governed Schema Migration</span><span class="catalog-item-desc">Audited DDL schema changes with rollback checkpoints.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="db-conn-pool" data-cat="db">
            <i data-lucide="database" style="color: #10b981; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Expand Connection Pool Size</span><span class="catalog-item-desc">Resize HikariCP / PostgreSQL max connection pools.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="dns-switch" data-cat="config">
            <i data-lucide="shuffle" style="color: #f59e0b; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Failover DNS Record Switch</span><span class="catalog-item-desc">Re-route DNS records during regional DR drills.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="ssl-renew" data-cat="config">
            <i data-lucide="key" style="color: #f59e0b; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Rotate TLS Certificates</span><span class="catalog-item-desc">Zero-downtime TLS cert rotation across ingress proxies.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="ratelimit-set" data-cat="config">
            <i data-lucide="sliders" style="color: #f59e0b; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Configure API Rate Limits</span><span class="catalog-item-desc">Adjust tenant API burst &amp; RPM limits dynamically.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="cors-update" data-cat="config">
            <i data-lucide="sliders" style="color: #f59e0b; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Update CORS Policies</span><span class="catalog-item-desc">Governed allow-list updates for edge gateways.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="pod-auto-restart" data-cat="infra">
            <i data-lucide="refresh-cw" style="color: #a78bfa; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Ingress Pod Rolling Restart</span><span class="catalog-item-desc">Zero-drop rolling restart of frontend proxy pods.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="hpa-threshold" data-cat="infra">
            <i data-lucide="activity" style="color: #a78bfa; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Adjust HPA Scaling Limits</span><span class="catalog-item-desc">Tune Kubernetes Horizontal Pod Autoscaler bounds.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="ebf-deploy" data-cat="infra">
            <i data-lucide="rocket" style="color: #a78bfa; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Auto EBF Deploy Sequence</span><span class="catalog-item-desc">Fast-track CAB-verified emergency fix rollout.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="thread-dump" data-cat="infra">
            <i data-lucide="activity" style="color: #a78bfa; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Java Thread Dump Diagnostics</span><span class="catalog-item-desc">Capture live JVM thread traces across container pools.</span></div>
          </div>
          <div class="catalog-item-card" data-workflow-value="traffic-drain" data-cat="infra">
            <i data-lucide="trash-2" style="color: #a78bfa; margin-top: 2px;"></i>
            <div><span class="catalog-item-name">Target Node Traffic Drain</span><span class="catalog-item-desc">Gracefully cordon &amp; drain K8s nodes for patching.</span></div>
          </div>
        </div>
      </div>
      <footer class="slack-modal-footer">
        <button type="button" class="slack-btn-modal-cancel" data-close-modal="govportal-catalog">Cancel</button>
        <button type="button" class="slack-btn-modal-action" id="govportal-select-catalog-btn">Load Selected Workflow</button>
      </footer>
    </div>
  </div>
`;
