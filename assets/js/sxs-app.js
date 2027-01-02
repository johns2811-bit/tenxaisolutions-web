(() => {
  'use strict';

  const contactEmail = ['info', 'tenxaisolutions.com'].join('@');

  const CFG = Object.freeze({
    brandName: 'TenX AI Solutions',
    domain: 'tenxaisolutions.com',
    contactEmail,
    bookingUrl: 'https://calendar.app.google/3bAboSWSBrDPncEB7',
    formEndpoint: 'https://formsubmit.co/ajax/' + contactEmail,
    submitCooldownMs: 15000,
  });

  const CAPABILITIES = Object.freeze([
    {
      id: 'back-office',
      category: 'operations',
      tag: 'Operations & Revenue',
      metric: '15+ hrs/wk saved',
      title: 'Back-Office & Admin Automation',
      short: 'Eliminate repetitive spreadsheet updates, CRM entry, ticket routing, and invoice checks without adding headcount.',
      desc: 'We connect your inbox, CRM, billing tools, and internal sheets into reliable agentic workflows. Routine admin runs automatically with clean audit trails and escalation rules for exceptions that genuinely need your team.',
      points: [
        'Automated lead intake, qualification, and CRM record hygiene',
        'Document extraction, invoice reconciliation, and exception routing',
        'Scheduled daily and weekly operations summaries delivered cleanly',
        'Human approval stops before external emails or financial updates',
      ],
    },
    {
      id: 'onboarding',
      category: 'operations',
      tag: 'Operations & Revenue',
      metric: 'Faster time-to-value',
      title: 'Customer Onboarding Workflows',
      short: 'Turn signed deals into live, configured accounts in hours instead of days of manual handoffs and follow-up.',
      desc: 'Slow onboarding puts retention and expansion revenue at risk. We build end-to-end onboarding agents that provision accounts, send tailored welcome sequences, collect missing documents, and flag stalled customers early.',
      points: [
        'Automatic kickoff checklists triggered when contracts close',
        'Proactive reminders for missing assets, forms, or approvals',
        'Unified handoff briefs summarizing deal context for delivery teams',
        'Early warning flags when an account sits idle during setup',
      ],
    },
    {
      id: 'model-routing',
      category: 'governance',
      tag: 'Cost & Governance',
      metric: '40–60% lower API cost',
      title: 'Smart Multi-Model Cost Routing',
      short: 'Cut cloud and API costs by routing routine tasks to fast, low-cost models and reserving frontier models for judgment.',
      desc: 'Paying top-tier reasoning rates for simple classification or formatting wastes budget fast. We architect model-agnostic routing layers that match task complexity to the right tier with strict monthly spend caps.',
      points: [
        'Per-workflow routing between fast execution and deep reasoning models',
        'Automatic provider fallbacks so operations keep running smoothly',
        'Budget ceilings, usage alerts, and cost-per-outcome reporting',
        'Zero lock-in so newer, cheaper models drop in without rewrites',
      ],
    },
    {
      id: 'privacy-guardrails',
      category: 'governance',
      tag: 'Cost & Governance',
      metric: 'Human approval gates',
      title: 'Access Controls & Approval Guardrails',
      short: 'Keep sensitive workflows scoped with least-privilege permissions, audit logs, and clear human sign-off checkpoints.',
      desc: 'Small and mid-market businesses need practical guardrails without reckless automation. We configure workflows with least-privilege credentials, non-training provider settings where supported, structured action logs, and instant manual override.',
      points: [
        'Non-training API settings and tight retention controls where supported',
        'Role-based permission scopes and read-only dry-run staging modes',
        'Human review queues before sensitive customer or billing actions',
        'Complete action logs so owners can audit what ran and why',
      ],
    },
    {
      id: 'qa-automation',
      category: 'engineering',
      tag: 'Engineering & QA',
      metric: 'Fewer escaped bugs',
      title: 'Automated QA & Release Checks',
      short: 'Catch broken checkout flows, form failures, and layout regressions automatically before customers run into them.',
      desc: 'Revenue drops when updates silently break critical pages. We set up repeatable browser verification and regression pipelines that inspect key customer journeys, monitor errors, and verify releases before go-live.',
      points: [
        'Automated end-to-end checks across signup, booking, and checkout flows',
        'Desktop and mobile layout verification with runtime error capture',
        'Pre-release summaries written in plain business language',
        'Fast rollback signals when an integration or endpoint fails',
      ],
    },
    {
      id: 'migrations',
      category: 'engineering',
      tag: 'Engineering & QA',
      metric: '48 modules / 72 hrs',
      title: 'Codebase & Tool Modernization',
      short: 'Upgrade legacy scripts, aging software modules, and fragile integrations in days instead of stalling your roadmap.',
      desc: 'Whether you have outgrown brittle spreadsheets or inherited aging application code, our engineering workflows map dependencies, execute repeatable refactors, and validate behavior with automated tests so delivery stays predictable.',
      points: [
        'Structured inventory of aging modules, scripts, and API dependencies',
        'Clean, reviewable change sets paired with automated test verification',
        'Staged cutovers that protect day-to-day customer uptime',
        'Clear documentation so your team owns the modernized system',
      ],
    },
  ]);

  const PROCESS_STAGES = Object.freeze([
    {
      phase: 'Phase 01 · Week 1',
      timeline: 'Week 1',
      label: 'Week 1',
      title: 'Bottleneck Audit & ROI Map',
      progressText: 'Step 1 of 4 · Scoping',
      desc: 'We start where time and margin leak today—not with abstract tech demos. In one focused week we map your manual back-office steps, onboarding friction, API spend, and software risks, then rank the highest-ROI automation to ship first.',
      deliverables: [
        'Plain-English map of manual hours and revenue bottlenecks',
        'Data privacy, credential, and human-approval checklist',
        'Fixed-scope blueprint with expected payback window',
        'Clear target KPI for the first live workflow',
      ],
    },
    {
      phase: 'Phase 02 · Week 2',
      timeline: 'Week 2',
      label: 'Week 2',
      title: 'Build, Route & Stage Safely',
      progressText: 'Step 2 of 4 · Staging',
      desc: 'We build the workflow around your real tools, connect cost-efficient model routing, and run it in a read-only or staging environment first so your team can inspect every output before anything touches live customers.',
      deliverables: [
        'Working workflow wired to your existing business stack',
        'Cost-aware model routing and spend-cap rules',
        'Dry-run output logs reviewed side-by-side with your team',
        'Escalation paths for edge cases needing human sign-off',
      ],
    },
    {
      phase: 'Phase 03 · Week 3',
      timeline: 'Week 3',
      label: 'Week 3',
      title: 'Live Rollout & Automated QA',
      progressText: 'Step 3 of 4 · Live',
      desc: 'Once outputs meet your bar, we switch the workflow live with automated verification checks and exception alerts. Your team sees immediate hours returned while retaining full override control from day one.',
      deliverables: [
        'Verified production rollout with rollback safety net',
        'Automated QA checks covering critical customer paths',
        'Short operator playbook your team can read in 10 minutes',
        'Baseline vs. post-launch time and cost tracking',
      ],
    },
    {
      phase: 'Phase 04 · Ongoing',
      timeline: 'Ongoing',
      label: 'Ongoing',
      title: 'Optimize & Expand ROI',
      progressText: 'Step 4 of 4 · Compounding',
      desc: 'After the first workflow pays for itself, we expand methodically—trimming API costs as faster models arrive, tightening exception handling, and automating the next high-value bottleneck on your backlog.',
      deliverables: [
        'Monthly cost and accuracy tuning across active workflows',
        'New model upgrades adopted with zero workflow downtime',
        'Quarterly roadmap for the next highest-ROI automation',
        'Direct engineering support without a bloated retainer',
      ],
    },
  ]);

  const ROLES = Object.freeze([
    {
      id: 'founders',
      label: 'Founders & Owners',
      headline: 'Grow capacity and protect revenue without adding payroll',
      summary: 'Stop being the escalation point for every manual handoff, slow onboarding, or missed follow-up. We ship practical automations in weeks that return hours to your core team while protecting customer experience.',
      bullets: [
        'Measurable time and cost payback targeted from the first workflow',
        'Direct partner communication—no layers of account managers',
        'Full ownership of systems, documentation, and operating credentials',
      ],
      metricLabel: 'Target Outcome',
      metricVal: 'Live in Weeks',
      metricSub: 'Start with one high-friction bottleneck instead of a six-month IT overhaul.',
    },
    {
      id: 'ops',
      label: 'Operations & CS',
      headline: 'Reclaim 15+ hours per week per operations rep',
      summary: 'Take manual data copying, status chasing, and repetitive onboarding checklists off your operators’ plates so they can focus on client relationships and high-value exceptions.',
      bullets: [
        'Automatic intake formatting, ticket triage, and CRM updates',
        'Consistent customer onboarding with fewer missed handoffs',
        'Simple review queues whenever a decision needs human judgment',
      ],
      metricLabel: 'Target Outcome',
      metricVal: '15+ hrs/wk',
      metricSub: 'Representative operational time returned per rep on routine coordination.',
    },
    {
      id: 'engineering',
      label: 'Product & Engineering',
      headline: 'Clear legacy debt and automate QA without slowing releases',
      summary: 'Offload brittle migrations, repetitive test checks, and routine maintenance so your builders stay focused on customer-facing product improvements.',
      bullets: [
        'Repeatable code modernization backed by automated regression checks',
        'Pre-release browser and workflow QA catching broken paths early',
        'Smart model routing that keeps inference bills predictable',
      ],
      metricLabel: 'Target Outcome',
      metricVal: '48 Modules / 72 hrs',
      metricSub: 'Sample modernization blueprint scope validated with automated tests.',
    },
    {
      id: 'finance',
      label: 'Finance & Admin',
      headline: 'Cut wasted software spend and close routine checks faster',
      summary: 'Automate recurring invoice matching, exception alerts, and vendor cost reviews while enforcing clear spend limits, scoped permissions, and auditable action logs.',
      bullets: [
        'Automated document checks flagging anomalies for human review',
        'Hard monthly ceilings on AI API and cloud execution costs',
        'Timestamped action trails for straightforward internal review',
      ],
      metricLabel: 'Target Outcome',
      metricVal: '40–60% Savings',
      metricSub: 'Typical API cost reduction from routing routine tasks off premium tiers.',
    },
  ]);

  const LEGAL_DOCS = Object.freeze({
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'TenX AI Solutions (tenxaisolutions.com) respects your privacy. Details submitted through our direct inquiry form are transmitted over HTTPS solely to our form-processing service (FormSubmit) for delivery to ' + contactEmail + ' so we can respond to your request.',
        'Scheduling links direct you to Google Calendar appointment booking, which is governed by Google’s privacy policy. We do not sell, rent, or trade prospect contact information.',
        'For client engagements, we configure least-privilege access and non-training provider settings where supported. While we follow practical security controls, no internet-connected system can guarantee complete immunity from unauthorized third-party attacks or intrusion.',
        'To request access to or deletion of any inquiry details you have sent, write to ' + contactEmail + '.',
      ],
    },
    terms: {
      title: 'Terms of Service',
      paragraphs: [
        'This website describes the automation, AI engineering, and advisory services offered by TenX AI Solutions (tenxaisolutions.com). Sample blueprints and ROI benchmarks are representative planning figures and do not constitute guaranteed results.',
        'Specific project scopes, timelines, security requirements, fees, and deliverables are established exclusively through mutually signed Statements of Work and service agreements. No online platform or workflow is immune from external cyber threats, and liability terms are governed solely by signed agreements.',
        'All original site content, layout systems, and written materials are the property of TenX AI Solutions. Copyright 2027 TenX AI Solutions. Inquiries may be directed to ' + contactEmail + '.',
      ],
    },
  });

  // State
  let activeFilter = 'all';
  let activeStage = 0;
  let activeRole = 'founders';
  let lastSubmitTs = 0;
  let lastFocusedEl = null;
  let toastTimer = null;

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function showToast(message) {
    const toast = document.getElementById('sxs-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-shown');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
    }, 3000);
  }

  function copyText(value, successMsg) {
    const done = () => showToast(successMsg || 'Copied to clipboard');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done).catch(() => fallbackCopy(value, done));
    } else {
      fallbackCopy(value, done);
    }
  }

  function fallbackCopy(value, onSuccess) {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.className = 'sxs-hp';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (_err) {
      showToast('Select the text to copy manually');
    }
    document.body.removeChild(area);
  }

  function sanitizeText(value, maxLen) {
    return String(value || '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('is-open');
    document.body.classList.add('is-modal-open');
    const closeBtn = modal.querySelector('.sxs-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    if (!document.querySelector('.sxs-modal.is-open')) {
      document.body.classList.remove('is-modal-open');
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function buildBookingAnchor(className, label) {
    const link = makeEl('a', className, label || 'Book Discovery Call');
    link.href = CFG.bookingUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  // Build mobile drawer links dynamically from single #sxs-nav source
  function initMobileDrawer() {
    const nav = document.getElementById('sxs-nav');
    const toggle = document.getElementById('sxs-menu-toggle');
    const drawer = document.getElementById('sxs-drawer');
    const container = document.getElementById('sxs-drawer-links');
    if (!nav || !toggle || !drawer || !container) return;

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    nav.querySelectorAll('a').forEach((src) => {
      const cloned = makeEl('a', 'sxs-drawer-link', src.textContent);
      cloned.href = src.getAttribute('href') || '#top';
      cloned.addEventListener('click', closeDrawer);
      container.appendChild(cloned);
    });

    const ctaWrap = makeEl('div', 'sxs-drawer-cta');
    const ctaBtn = buildBookingAnchor('sxs-btn sxs-btn-primary sxs-btn-full', 'Book Discovery Call');
    ctaBtn.addEventListener('click', closeDrawer);
    ctaWrap.appendChild(ctaBtn);
    container.appendChild(ctaWrap);

    toggle.addEventListener('click', () => {
      const opening = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', opening);
      toggle.setAttribute('aria-expanded', String(opening));
    });

    drawer.addEventListener('click', (evt) => {
      if (evt.target === drawer) closeDrawer();
    });

    document.addEventListener('keydown', (evt) => {
      if (evt.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  // Capabilities rendering
  function renderCapabilities() {
    const grid = document.getElementById('sxs-cap-grid');
    if (!grid) return;
    grid.replaceChildren();

    const items = activeFilter === 'all'
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.category === activeFilter);

    items.forEach((item) => {
      const card = makeEl('button', 'sxs-cap-card');
      card.type = 'button';

      const top = makeEl('div', 'sxs-cap-top');
      top.appendChild(makeEl('span', 'sxs-cap-tag', item.tag));
      top.appendChild(makeEl('span', 'sxs-cap-metric', item.metric));

      const title = makeEl('h3', 'sxs-cap-title', item.title);
      const short = makeEl('p', 'sxs-cap-short', item.short);

      const foot = makeEl('div', 'sxs-cap-foot');
      foot.appendChild(makeEl('span', '', 'View workflow specs'));
      foot.appendChild(makeEl('span', 'sxs-meta', '→'));

      card.append(top, title, short, foot);
      card.addEventListener('click', () => openCapModal(item));
      grid.appendChild(card);
    });
  }

  function openCapModal(item) {
    document.getElementById('sxs-cap-modal-tag').textContent = item.tag + ' · ' + item.metric;
    document.getElementById('sxs-cap-modal-title').textContent = item.title;
    document.getElementById('sxs-cap-modal-desc').textContent = item.desc;

    const list = document.getElementById('sxs-cap-modal-points');
    list.replaceChildren();
    item.points.forEach((point) => {
      const li = makeEl('li', 'sxs-role-bullet');
      li.appendChild(makeEl('span', 'sxs-check-mark', '✓'));
      li.appendChild(makeEl('span', '', point));
      list.appendChild(li);
    });

    openModal('sxs-cap-modal');
  }

  // Process rendering
  function renderProcess() {
    const listEl = document.getElementById('sxs-process-list');
    if (!listEl) return;
    listEl.replaceChildren();

    PROCESS_STAGES.forEach((stage, idx) => {
      const btn = makeEl('button', idx === activeStage ? 'sxs-process-btn is-active' : 'sxs-process-btn');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === activeStage));

      const meta = makeEl('span', 'sxs-process-meta');
      meta.appendChild(makeEl('span', '', stage.phase));
      meta.appendChild(makeEl('span', '', stage.timeline));

      btn.append(meta, makeEl('span', 'sxs-process-btn-title', stage.title));
      btn.addEventListener('click', () => {
        activeStage = idx;
        renderProcess();
      });
      listEl.appendChild(btn);
    });

    const current = PROCESS_STAGES[activeStage];
    document.getElementById('sxs-process-phase').textContent = current.phase;
    document.getElementById('sxs-process-title').textContent = current.title;
    document.getElementById('sxs-process-badge').textContent = current.timeline;
    document.getElementById('sxs-process-desc').textContent = current.desc;
    document.getElementById('sxs-step-caption-right').textContent = current.progressText;

    const bar = document.getElementById('sxs-step-bar');
    bar.replaceChildren();
    PROCESS_STAGES.forEach((_stage, idx) => {
      let cls = 'sxs-step-seg';
      if (idx < activeStage) cls += ' is-filled';
      else if (idx === activeStage) cls += ' is-current';
      bar.appendChild(makeEl('span', cls));
    });

    const delivEl = document.getElementById('sxs-process-deliverables');
    delivEl.replaceChildren();
    current.deliverables.forEach((text) => {
      const li = makeEl('li', 'sxs-deliverable-item');
      li.appendChild(makeEl('span', 'sxs-check-mark', '✓'));
      li.appendChild(makeEl('span', '', text));
      delivEl.appendChild(li);
    });
  }

  // Roles rendering
  function renderRoles() {
    const tabsEl = document.getElementById('sxs-role-tabs');
    const panelEl = document.getElementById('sxs-role-panel');
    if (!tabsEl || !panelEl) return;

    tabsEl.replaceChildren();
    ROLES.forEach((role) => {
      const btn = makeEl('button', role.id === activeRole ? 'sxs-role-tab is-active' : 'sxs-role-tab', role.label);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(role.id === activeRole));
      btn.addEventListener('click', () => {
        activeRole = role.id;
        renderRoles();
      });
      tabsEl.appendChild(btn);
    });

    const role = ROLES.find((item) => item.id === activeRole) || ROLES[0];
    panelEl.replaceChildren();

    const mainCol = makeEl('div');
    mainCol.appendChild(makeEl('h3', 'sxs-role-headline', role.headline));
    mainCol.appendChild(makeEl('p', 'sxs-role-summary', role.summary));

    const ul = makeEl('ul', 'sxs-role-bullets');
    role.bullets.forEach((bullet) => {
      const li = makeEl('li', 'sxs-role-bullet');
      li.appendChild(makeEl('span', 'sxs-check-mark', '✓'));
      li.appendChild(makeEl('span', '', bullet));
      ul.appendChild(li);
    });
    mainCol.appendChild(ul);

    const sideCol = makeEl('div', 'sxs-role-side');
    sideCol.appendChild(makeEl('div', 'sxs-role-side-label', role.metricLabel));
    sideCol.appendChild(makeEl('div', 'sxs-role-side-val', role.metricVal));
    sideCol.appendChild(makeEl('p', 'sxs-role-side-sub', role.metricSub));
    sideCol.appendChild(buildBookingAnchor('sxs-btn sxs-btn-primary', 'Book Discovery Call'));

    panelEl.append(mainCol, sideCol);
  }

  // Legal modal
  function openLegal(docKey) {
    const doc = LEGAL_DOCS[docKey];
    if (!doc) return;
    document.getElementById('sxs-legal-modal-title').textContent = doc.title;
    const body = document.getElementById('sxs-legal-modal-body');
    body.replaceChildren();
    doc.paragraphs.forEach((text) => {
      body.appendChild(makeEl('p', '', text));
    });
    openModal('sxs-legal-modal');
  }

  // Direct AJAX form submission (FormSubmit)
  function initContactForm() {
    const form = document.getElementById('sxs-contact-form');
    const formWrap = document.getElementById('sxs-form-wrap');
    const successWrap = document.getElementById('sxs-form-success');
    const errorBox = document.getElementById('sxs-form-error');
    const submitBtn = document.getElementById('sxs-submit-btn');
    const resetBtn = document.getElementById('sxs-reset-form');
    if (!form || !formWrap || !successWrap || !errorBox || !submitBtn) return;

    const showError = (msg, copyPayload) => {
      errorBox.replaceChildren();
      errorBox.appendChild(makeEl('div', '', msg));
      if (copyPayload) {
        const actions = makeEl('div', 'sxs-form-alert-actions');
        const copyBtn = makeEl('button', 'sxs-btn sxs-btn-outline-dark sxs-btn-sm', 'Copy Message');
        copyBtn.type = 'button';
        copyBtn.addEventListener('click', () => copyText(copyPayload, 'Message copied to clipboard'));
        const bookBtn = buildBookingAnchor('sxs-btn sxs-btn-light sxs-btn-sm', 'Book Discovery Call');
        actions.append(copyBtn, bookBtn);
        errorBox.appendChild(actions);
      }
      errorBox.classList.remove('is-hidden');
    };

    const clearError = () => {
      errorBox.replaceChildren();
      errorBox.classList.add('is-hidden');
    };

    const renderSuccess = (name, focus, email) => {
      document.getElementById('sxs-success-name').textContent = name;
      document.getElementById('sxs-success-focus').textContent = focus;
      document.getElementById('sxs-success-email').textContent = email;
      formWrap.classList.add('is-hidden');
      successWrap.classList.remove('is-hidden');
    };

    form.addEventListener('submit', async (evt) => {
      evt.preventDefault();
      clearError();

      const honey = (form.elements._honey && form.elements._honey.value) || '';
      const fullName = sanitizeText(form.elements.fullName.value, 100);
      const email = sanitizeText(form.elements.email.value, 140);
      const company = sanitizeText(form.elements.company.value, 120);
      const focus = sanitizeText(form.elements.focus.value, 120);
      const message = sanitizeText(form.elements.message.value, 2000);

      // Silent trap for automated form bots
      if (honey.length > 0) {
        renderSuccess('there', focus || 'AI Automation', email || 'your inbox');
        return;
      }

      if (!fullName || !email || !message) {
        showError('Please fill in your name, work email, and project goals before sending.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showError('Please enter a valid work email address.');
        return;
      }

      const now = Date.now();
      if (lastSubmitTs && now - lastSubmitTs < CFG.submitCooldownMs) {
        showError('Please wait a few seconds before sending another inquiry.');
        return;
      }

      const summaryText = [
        'Name: ' + fullName,
        'Email: ' + email,
        'Company: ' + (company || 'Not specified'),
        'Primary Bottleneck: ' + focus,
        '',
        'Project Goals:',
        message,
      ].join('\n');

      submitBtn.disabled = true;
      const origLabel = submitBtn.textContent;
      submitBtn.textContent = 'Sending Inquiry...';

      try {
        const response = await fetch(CFG.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fullName,
            email,
            company: company || 'Not specified',
            focus,
            message,
            _subject: 'TenX AI Solutions Discovery Inquiry — ' + focus,
            _replyto: email,
            _template: 'table',
            _honey: '',
          }),
        });

        let payload = null;
        try {
          payload = await response.json();
        } catch (_parseErr) {
          payload = null;
        }

        const accepted = response.ok && (!payload || payload.success === true || payload.success === 'true');
        if (!accepted) {
          throw new Error('Submission rejected');
        }

        lastSubmitTs = Date.now();
        renderSuccess(fullName, focus, email);
        showToast('Inquiry sent to ' + CFG.brandName);
      } catch (_err) {
        showError(
          'We could not deliver your inquiry right now. You can copy your message below or book a 15-minute slot directly on our calendar.',
          summaryText
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origLabel;
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        clearError();
        successWrap.classList.add('is-hidden');
        formWrap.classList.remove('is-hidden');
      });
    }
  }

  // Header scroll border, reveal observer & active nav spy
  function initObservers() {
    const header = document.getElementById('sxs-header');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const revealEls = document.querySelectorAll('.sxs-reveal');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const navLinks = Array.from(document.querySelectorAll('#sxs-nav .sxs-nav-link'));
    const sections = ['blueprints', 'capabilities', 'process', 'teams', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const clearNavAtTop = () => {
        if (window.scrollY < 200) {
          navLinks.forEach((link) => link.classList.remove('is-active'));
        }
      };
      window.addEventListener('scroll', clearNavAtTop, { passive: true });
      clearNavAtTop();

      const spy = new IntersectionObserver(
        (entries) => {
          if (window.scrollY < 200) {
            navLinks.forEach((link) => link.classList.remove('is-active'));
            return;
          }
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = '#' + entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === target);
              });
            }
          });
        },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function init() {
    initMobileDrawer();
    renderCapabilities();
    renderProcess();
    renderRoles();
    initContactForm();
    initObservers();

    document.querySelectorAll('[data-sxs-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-sxs-filter') || 'all';
        document.querySelectorAll('[data-sxs-filter]').forEach((other) => {
          const isMatch = other === btn;
          other.classList.toggle('is-active', isMatch);
          other.setAttribute('aria-selected', String(isMatch));
        });
        renderCapabilities();
      });
    });

    document.querySelectorAll('[data-sxs-legal]').forEach((btn) => {
      btn.addEventListener('click', () => openLegal(btn.getAttribute('data-sxs-legal')));
    });

    document.querySelectorAll('[data-sxs-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-sxs-close')));
    });

    document.querySelectorAll('.sxs-modal').forEach((modal) => {
      modal.addEventListener('click', (evt) => {
        if (evt.target === modal) closeModal(modal.id);
      });
    });

    document.addEventListener('keydown', (evt) => {
      if (evt.key === 'Escape') {
        document.querySelectorAll('.sxs-modal.is-open').forEach((m) => closeModal(m.id));
      }
    });

    const copyEmailBtn = document.getElementById('sxs-copy-email');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        copyText(CFG.contactEmail, 'Copied ' + CFG.contactEmail);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
