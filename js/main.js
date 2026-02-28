(function () {
  // ---------- Full-page tech background (binary + hex) ----------
  var bgBinary = document.getElementById("bgBinary");
  var bgHex = document.getElementById("bgHex");
  var speeds = ["fast", "medium", "slow"];
  var hexChars = "0123456789ABCDEF";
  if (bgBinary) {
    for (var i = 0; i < 72; i++) {
      var bit = document.createElement("span");
      bit.className = "bit " + speeds[Math.floor(Math.random() * speeds.length)];
      bit.textContent = Math.random() > 0.5 ? "1" : "0";
      bit.style.left = Math.random() * 100 + "%";
      bit.style.top = -Math.random() * 30 + "%";
      bit.style.animationDelay = -Math.random() * 22 + "s";
      bgBinary.appendChild(bit);
    }
  }
  if (bgHex) {
    for (var j = 0; j < 48; j++) {
      var char = document.createElement("span");
      char.className = "char " + (Math.random() > 0.5 ? "fast" : "slow");
      char.textContent = hexChars[Math.floor(Math.random() * hexChars.length)];
      char.style.left = Math.random() * 100 + "%";
      char.style.top = -Math.random() * 20 + "%";
      char.style.animationDelay = -Math.random() * 28 + "s";
      bgHex.appendChild(char);
    }
  }

  // ---------- Cursor effect (configurable: type + intensity, re-runnable for instant apply) ----------
  function runCursorEffect() {
    var profile = getProfile();
    var cursorEffect = profile.cursorEffect && typeof profile.cursorEffect === "object"
      ? { type: profile.cursorEffect.type || "sprinkles", intensity: profile.cursorEffect.intensity || "low" }
      : { type: "sprinkles", intensity: "low" };
    var container = document.getElementById("sprinklesContainer");
    if (!container) return function () {};
    if (cursorEffect.type === "none") {
      container.innerHTML = "";
      return function () {};
    }

    var intensityMap = { low: { throttle: 55, count: 1, sizeMin: 3, sizeMax: 6, drift: 50, duration: 1600 }, medium: { throttle: 32, count: 2, sizeMin: 4, sizeMax: 9, drift: 90, duration: 2000 }, high: { throttle: 14, count: 3, sizeMin: 4, sizeMax: 11, drift: 140, duration: 2300 } };
    var params = intensityMap[cursorEffect.intensity] || intensityMap.low;
    var colors = ["#00ff41", "#33ff66", "#00cc33", "#7a9f7a", "#c8ffc8", "#50ff50"];
    var lastMove = 0;

    function addParticle(x, y) {
      var size = params.sizeMin + Math.random() * (params.sizeMax - params.sizeMin);
      var color = colors[Math.floor(Math.random() * colors.length)];
      var dx = (Math.random() - 0.5) * params.drift;
      var dy = (Math.random() - 0.5) * params.drift;
      var el = document.createElement("div");
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.background = color;
      el.style.setProperty("--dx", dx + "px");
      el.style.setProperty("--dy", dy + "px");
      el.style.setProperty("--rot", (Math.random() - 0.5) * 120 + "deg");

      var type = cursorEffect.type;
      if (type === "sprinkles") {
        el.className = "sprinkle " + (Math.random() > 0.5 ? "round" : "pill");
        if (el.classList.contains("pill")) {
          el.style.width = size * 0.6 + "px";
          el.style.height = size + "px";
          el.style.marginLeft = -(size * 0.3) + "px";
          el.style.marginTop = -size / 2 + "px";
        } else {
          el.style.width = size + "px";
          el.style.height = size + "px";
          el.style.marginLeft = -size / 2 + "px";
          el.style.marginTop = -size / 2 + "px";
        }
      } else if (type === "dots") {
        el.className = "sprinkle cursor-dot";
        el.style.width = size + "px";
        el.style.height = size + "px";
        el.style.marginLeft = -size / 2 + "px";
        el.style.marginTop = -size / 2 + "px";
        el.style.borderRadius = "50%";
      } else if (type === "sparkle") {
        el.className = "sprinkle cursor-sparkle";
        el.style.width = size * 1.2 + "px";
        el.style.height = size * 1.2 + "px";
        el.style.marginLeft = -(size * 0.6) + "px";
        el.style.marginTop = -(size * 0.6) + "px";
        el.style.color = color;
      } else if (type === "trail") {
        el.className = "sprinkle cursor-trail";
        el.style.width = size * 0.7 + "px";
        el.style.height = size * 0.7 + "px";
        el.style.marginLeft = -(size * 0.35) + "px";
        el.style.marginTop = -(size * 0.35) + "px";
        el.style.borderRadius = "50%";
        el.style.setProperty("--dx", (Math.random() - 0.5) * 25 + "px");
        el.style.setProperty("--dy", (Math.random() - 0.5) * 25 + "px");
      } else if (type === "bubbles") {
        el.className = "sprinkle cursor-bubble";
        el.style.width = size + "px";
        el.style.height = size + "px";
        el.style.marginLeft = -size / 2 + "px";
        el.style.marginTop = -size / 2 + "px";
        el.style.borderRadius = "50%";
        el.style.border = "1px solid rgba(255,255,255,0.4)";
      } else if (type === "stars") {
        el.className = "sprinkle cursor-star";
        el.style.width = size * 1.4 + "px";
        el.style.height = size * 1.4 + "px";
        el.style.marginLeft = -(size * 0.7) + "px";
        el.style.marginTop = -(size * 0.7) + "px";
        el.style.color = color;
        el.style.background = "transparent";
      } else if (type === "confetti") {
        el.className = "sprinkle cursor-confetti";
        el.style.width = size * 0.5 + "px";
        el.style.height = size + "px";
        el.style.marginLeft = -(size * 0.25) + "px";
        el.style.marginTop = -size / 2 + "px";
        el.style.setProperty("--rot", (Math.random() - 0.5) * 360 + "deg");
      } else if (type === "ripple") {
        el.className = "sprinkle cursor-ripple";
        el.style.width = size * 2 + "px";
        el.style.height = size * 2 + "px";
        el.style.marginLeft = -size + "px";
        el.style.marginTop = -size + "px";
        el.style.borderRadius = "50%";
        el.style.border = "2px solid " + color;
        el.style.background = "transparent";
        el.style.setProperty("--dx", "0");
        el.style.setProperty("--dy", "0");
      } else if (type === "glow") {
        el.className = "sprinkle cursor-glow";
        el.style.width = size * 2 + "px";
        el.style.height = size * 2 + "px";
        el.style.marginLeft = -size + "px";
        el.style.marginTop = -size + "px";
        el.style.borderRadius = "50%";
        el.style.color = color;
        el.style.background = "transparent";
      } else if (type === "firefly") {
        el.className = "sprinkle cursor-firefly";
        el.style.width = size * 0.8 + "px";
        el.style.height = size * 0.8 + "px";
        el.style.marginLeft = -(size * 0.4) + "px";
        el.style.marginTop = -(size * 0.4) + "px";
        el.style.borderRadius = "50%";
        el.style.setProperty("--dx", (Math.random() - 0.5) * 80 + "px");
        el.style.setProperty("--dy", (Math.random() - 0.5) * 80 + "px");
      }
      container.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, params.duration);
    }

    function onMove(e) {
      var now = Date.now();
      if (now - lastMove < params.throttle) return;
      lastMove = now;
      for (var i = 0; i < params.count; i++) addParticle(e.clientX, e.clientY);
    }
    document.addEventListener("mousemove", onMove);
    return function teardown() {
      document.removeEventListener("mousemove", onMove);
      container.innerHTML = "";
    };
  }

  var cursorEffectTeardown = runCursorEffect();
  window.addEventListener("storage", function (e) {
    if (e.key === "portfolio_profile" && cursorEffectTeardown) {
      cursorEffectTeardown();
      cursorEffectTeardown = runCursorEffect();
    }
  });

  const profile = getProfile();

  // ---------- Section visibility (from admin) ----------
  var visibility = profile.sectionVisibility || {};
  ["hero", "about", "projects", "education", "experience", "certificates", "contact", "footer"].forEach(function (key) {
    var show = visibility[key] !== false;
    var sectionEl = document.querySelector("[data-section=\"" + key + "\"]");
    if (sectionEl) sectionEl.style.display = show ? "" : "none";
    document.querySelectorAll("[data-nav=\"" + key + "\"]").forEach(function (navEl) {
      navEl.style.display = show ? "" : "none";
    });
  });

  // ---------- Populate content from profile ----------
  document.getElementById("year").textContent = new Date().getFullYear();
  (function updateVisitorCount() {
    var key = "portfolio_visitor_count";
    var el = document.getElementById("visitorCount");
    if (!el) return;
    var n = parseInt(localStorage.getItem(key), 10) || 0;
    n += 1;
    try { localStorage.setItem(key, String(n)); } catch (e) {}
    el.textContent = n;
  })();
  // Single-line-at-a-time typewriter: cycles through profile.logoLines (or fallback to name + company)
  (function initLogoTypewriter() {
    var slot = document.getElementById("logoSlot");
    var textEl = document.getElementById("logoText");
    var cursorEl = slot && slot.querySelector(".logo-cursor");
    if (!slot || !textEl) return;
    var lines = profile.logoLines && profile.logoLines.length
      ? profile.logoLines.map(function (l) { return String(l).trim(); }).filter(Boolean)
      : [(profile.logoText || profile.name || "Sourav Roy").trim(), (profile.companyName || "SourByte").trim()].filter(Boolean);
    if (lines.length === 0) lines = ["Sourav Roy"];
    var chDelay = 180;
    var glitchHold = 2500;
    function hideCursor() { if (cursorEl) cursorEl.style.visibility = "hidden"; }
    function showCursor() { if (cursorEl) cursorEl.style.visibility = ""; }
    function setGlitch(on) {
      if (!slot) return;
      if (on) slot.classList.add("logo-glitch"); else slot.classList.remove("logo-glitch");
    }
    function typeLine(lineIndex, charIndex) {
      var line = lines[lineIndex];
      if (charIndex < line.length) {
        textEl.textContent = line.slice(0, charIndex + 1);
        setTimeout(function () { typeLine(lineIndex, charIndex + 1); }, chDelay);
      } else {
        hideCursor();
        setGlitch(true);
        setTimeout(function () {
          setGlitch(false);
          textEl.textContent = "";
          showCursor();
          var next = lineIndex + 1;
          if (next >= lines.length) next = 0;
          typeLine(next, 0);
        }, glitchHold);
      }
    }
    function runCycle() {
      textEl.textContent = "";
      showCursor();
      setGlitch(false);
      typeLine(0, 0);
    }
    runCycle();
  })();
  document.getElementById("footerName").textContent = profile.name;
  document.getElementById("heroName").textContent = profile.name;
  document.getElementById("heroTagline").textContent = profile.tagline;
  var heroAvatarEl = document.getElementById("heroAvatar");
  if (heroAvatarEl) {
    var avatarPath = profile.avatarPath && profile.avatarPath.trim();
    var avatarFallback = profile.avatar && profile.avatar.trim() || (typeof DEFAULT_PROFILE !== "undefined" ? DEFAULT_PROFILE.avatar : "https://api.dicebear.com/7.x/avataaars/svg?seed=default");
    heroAvatarEl.alt = profile.name || "Profile";
    heroAvatarEl.style.display = "block";
    if (avatarPath) {
      heroAvatarEl.src = avatarPath;
      heroAvatarEl.onerror = function () {
        this.onerror = null;
        this.src = avatarFallback;
      };
    } else {
      heroAvatarEl.src = avatarFallback;
      heroAvatarEl.onerror = function () {
        this.onerror = null;
        this.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=default";
      };
    }
  }
  var heroBadgeEl = document.getElementById("heroBadge");
  if (heroBadgeEl) heroBadgeEl.textContent = profile.heroBadge || "Open to opportunities";
  document.getElementById("aboutBio").textContent = profile.bio;
  document.getElementById("aboutEmail").textContent = profile.email;
  document.getElementById("aboutLocation").textContent = profile.location;
  var aboutLabelEl = document.getElementById("aboutLabel");
  if (aboutLabelEl) aboutLabelEl.textContent = profile.aboutLabel || "About me";
  var aboutTitleEl = document.getElementById("aboutTitle");
  if (aboutTitleEl) aboutTitleEl.textContent = profile.aboutTitle || "A bit about me";
  var projectsLabelEl = document.getElementById("projectsLabel");
  if (projectsLabelEl) projectsLabelEl.textContent = profile.projectsLabel || "Work";
  var projectsTitleEl = document.getElementById("projectsTitle");
  if (projectsTitleEl) projectsTitleEl.textContent = profile.projectsTitle || "Selected projects";
  var educationLabelEl = document.getElementById("educationLabel");
  if (educationLabelEl) educationLabelEl.textContent = profile.educationLabel || "Education";
  var educationTitleEl = document.getElementById("educationTitle");
  if (educationTitleEl) educationTitleEl.textContent = profile.educationTitle || "Where I've studied";
  document.querySelectorAll("[data-nav=\"education\"]").forEach(function (el) { el.textContent = profile.educationLabel || "Education"; });
  var experienceLabelEl = document.getElementById("experienceLabel");
  if (experienceLabelEl) experienceLabelEl.textContent = profile.experienceLabel || "Experience";
  var experienceTitleEl = document.getElementById("experienceTitle");
  if (experienceTitleEl) experienceTitleEl.textContent = profile.experienceTitle || "Where I've worked";
  document.querySelectorAll("[data-nav=\"experience\"]").forEach(function (el) { el.textContent = profile.experienceLabel || "Experience"; });
  var certificatesLabelEl = document.getElementById("certificatesLabel");
  if (certificatesLabelEl) certificatesLabelEl.textContent = profile.certificatesLabel || "Certificates";
  var certificatesTitleEl = document.getElementById("certificatesTitle");
  if (certificatesTitleEl) certificatesTitleEl.textContent = profile.certificatesTitle || "Certificates & achievements";
  var contactLabelEl = document.getElementById("contactLabel");
  if (contactLabelEl) contactLabelEl.textContent = profile.contactLabel || "Contact";
  var contactTitleEl = document.getElementById("contactTitle");
  if (contactTitleEl) contactTitleEl.textContent = profile.contactTitle || "Let's work together";

  // Certificates grid (view-only PDF on click)
  var certificates = Array.isArray(profile.certificates) ? profile.certificates : [];
  var certGrid = document.getElementById("certificatesGrid");
  if (certGrid) {
    certGrid.innerHTML = "";
    function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    certificates.forEach(function (c) {
      if (!c.pdfDataUrl) return;
      var card = document.createElement("button");
      card.type = "button";
      card.className = "certificate-card";
      card.innerHTML = "<span class=\"certificate-card-icon\">\u2606</span><span class=\"certificate-card-title\">" + esc(c.title || "Certificate") + "</span><span class=\"certificate-card-hint\">Click to view</span>";
      card.addEventListener("click", function () {
        var modal = document.getElementById("pdfViewModal");
        var iframe = document.getElementById("pdfViewIframe");
        var titleEl = document.getElementById("pdfViewTitle");
        if (iframe) iframe.src = c.pdfDataUrl;
        if (titleEl) titleEl.textContent = c.title || "Certificate";
        if (modal) { modal.setAttribute("aria-hidden", "false"); modal.classList.add("open"); }
      });
      certGrid.appendChild(card);
    });
  }

  var pdfViewModal = document.getElementById("pdfViewModal");
  if (pdfViewModal) {
    function closePdfView() {
      pdfViewModal.setAttribute("aria-hidden", "true");
      pdfViewModal.classList.remove("open");
      var iframe = document.getElementById("pdfViewIframe");
      if (iframe) iframe.src = "about:blank";
    }
    document.getElementById("pdfViewBackdrop").addEventListener("click", closePdfView);
    document.getElementById("pdfViewClose").addEventListener("click", closePdfView);
  }

  // GitHub & LinkedIn at top (nav)
  const navSocialTop = document.getElementById("navSocialTop");
  const githubUrl = profile.social && profile.social.github ? profile.social.github.trim() : "";
  const linkedinUrl = profile.social && profile.social.linkedin ? profile.social.linkedin.trim() : "";
  const githubIcon = "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22";
  const linkedinIcon = "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z";
  if (navSocialTop) {
    if (githubUrl) {
      const a = document.createElement("a");
      a.href = githubUrl;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "nav-social-item nav-social-github";
      a.setAttribute("aria-label", "GitHub");
      a.innerHTML = "<span class=\"nav-social-icon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"" + githubIcon + "\"/></svg></span><span class=\"nav-social-label\">GitHub</span>";
      navSocialTop.appendChild(a);
    }
    if (linkedinUrl) {
      const a = document.createElement("a");
      a.href = linkedinUrl;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "nav-social-item nav-social-linkedin";
      a.setAttribute("aria-label", "LinkedIn");
      a.innerHTML = "<span class=\"nav-social-icon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"" + linkedinIcon + "\"/></svg></span><span class=\"nav-social-label\">LinkedIn</span>";
      navSocialTop.appendChild(a);
    }
  }

  // Skills with animated bars
  const skillsList = document.getElementById("skillsList");
  (profile.skills || []).forEach((skill, i) => {
    const div = document.createElement("div");
    div.className = "skill-row reveal";
    div.style.setProperty("--level", skill.level + "%");
    div.innerHTML = `
      <span class="skill-name">${escapeHtml(skill.name)}</span>
      <div class="skill-bar-wrap"><div class="skill-bar" style="width: ${skill.level}%"></div></div>
    `;
    skillsList.appendChild(div);
  });

  // Projects
  const projectsGrid = document.getElementById("projectsGrid");
  (profile.projects || []).forEach((proj, i) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.style.animationDelay = `${i * 0.1}s`;
    const tags = (proj.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join("");
    card.innerHTML = `
      <div class="img-wrap">
        <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
      </div>
      <div class="content">
        <h3>${escapeHtml(proj.title)}</h3>
        <p>${escapeHtml(proj.description)}</p>
        <div class="project-tags">${tags}</div>
        <div class="project-links">
          ${proj.link ? `<a href="${escapeHtml(proj.link)}" target="_blank" rel="noopener">View project →</a>` : ""}
          ${proj.github ? `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
        </div>
      </div>
    `;
    projectsGrid.appendChild(card);
  });

  // Education
  const eduList = document.getElementById("eduList");
  if (eduList) {
    (profile.education || []).forEach((edu, i) => {
      const item = document.createElement("div");
      item.className = "exp-item reveal";
      item.style.animationDelay = `${i * 0.1}s`;
      item.innerHTML = `
        <h3>${escapeHtml(edu.degree)}</h3>
        <div class="company">${escapeHtml(edu.institution)}</div>
        <div class="period">${escapeHtml(edu.period)}</div>
        <p class="summary">${escapeHtml(edu.summary)}</p>
      `;
      eduList.appendChild(item);
    });
  }
  // Experience
  const expList = document.getElementById("expList");
  (profile.experience || []).forEach((exp, i) => {
    const item = document.createElement("div");
    item.className = "exp-item reveal";
    item.style.animationDelay = `${i * 0.1}s`;
    item.innerHTML = `
      <h3>${escapeHtml(exp.role)}</h3>
      <div class="company">${escapeHtml(exp.company)}</div>
      <div class="period">${escapeHtml(exp.period)}</div>
      <p class="summary">${escapeHtml(exp.summary)}</p>
    `;
    expList.appendChild(item);
  });

  // ---------- One-click CV download ----------
  function downloadCv() {
    var p = getProfile();
    var pathUrl = p.cvPath && p.cvPath.trim();
    if (pathUrl) {
      var link = document.createElement("a");
      link.href = pathUrl;
      link.download = "CV-" + (p.name || "Portfolio").replace(/\s+/g, "-") + ".pdf";
      link.target = "_blank";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    var url = (p.cvUrl && p.cvUrl.trim()) || "assets/cv/sample-cv.pdf";
    var fileName = "CV-" + (p.name || "Portfolio").replace(/\s+/g, "-") + ".pdf";

    if (url.indexOf("data:") === 0) {
      try {
        var base64 = url.split(",")[1];
        if (!base64) { window.open(url, "_blank"); return; }
        var binary = atob(base64);
        var bytes = new Uint8Array(binary.length);
        for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        var blob = new Blob([bytes], { type: "application/pdf" });
        var objectUrl = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = objectUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(objectUrl);
      } catch (err) {
        var link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      return;
    }
    var link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.target = "_blank";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  document.getElementById("downloadCvBtn").addEventListener("click", function (e) {
    e.preventDefault();
    downloadCv();
  });
  // ---------- Contact form ----------
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const entry = { name, email, message, date: new Date().toISOString() };
    let submissions = [];
    try {
      const stored = localStorage.getItem("portfolio_contact_submissions");
      if (stored) submissions = JSON.parse(stored);
    } catch (err) {}
    submissions.unshift(entry);
    localStorage.setItem("portfolio_contact_submissions", JSON.stringify(submissions));
    this.reset();
    var modal = document.getElementById("thankYouModal");
    var backdrop = document.getElementById("thankYouModalBackdrop");
    var closeBtn = document.getElementById("thankYouModalClose");
    if (modal) modal.classList.add("thankyou-modal-open");
    if (backdrop) backdrop.onclick = function () { modal.classList.remove("thankyou-modal-open"); };
    if (closeBtn) closeBtn.onclick = function () { modal.classList.remove("thankyou-modal-open"); };
  });

  // ---------- Scroll reveal ----------
  const reveals = document.querySelectorAll(".reveal");
  function reveal() {
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      const win = window.innerHeight - 80;
      if (top < win) el.classList.add("revealed");
    });
  }
  window.addEventListener("scroll", reveal);
  window.addEventListener("load", reveal);

  // ---------- Navbar scroll ----------
  const nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 50);
  });

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => navLinks.classList.remove("active"));
  });

  function escapeHtml(str) {
    if (!str) return "";
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
})();
