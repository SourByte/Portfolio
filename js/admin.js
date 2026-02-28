(function () {
  const ADMIN_KEY = "portfolio_admin_authenticated";
  const PASS_KEY = "portfolio_admin_pass";
  const DEFAULT_PASS = "admin123";
  const CONTACT_READ_AT_KEY = "portfolio_contact_read_at";
  const CONTACT_READ_IDS_KEY = "portfolio_contact_read_ids";
  const CONTACT_STARRED_IDS_KEY = "portfolio_contact_starred";

  const loginGate = document.getElementById("loginGate");
  const adminPanel = document.getElementById("adminPanel");
  const loginForm = document.getElementById("loginForm");
  const adminPassword = document.getElementById("adminPassword");
  const logoutBtn = document.getElementById("logoutBtn");

  function getStoredPass() {
    return localStorage.getItem(PASS_KEY) || DEFAULT_PASS;
  }

  function isAuthenticated() {
    return sessionStorage.getItem(ADMIN_KEY) === "1";
  }

  function setAuthenticated(ok) {
    if (ok) sessionStorage.setItem(ADMIN_KEY, "1");
    else sessionStorage.removeItem(ADMIN_KEY);
  }

  function showPanel(show) {
    if (show) {
      loginGate.style.display = "none";
      adminPanel.style.display = "block";
      initAdmin();
    } else {
      loginGate.style.display = "flex";
      adminPanel.style.display = "none";
    }
  }

  function checkAuth() {
    showPanel(isAuthenticated());
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const pass = adminPassword.value.trim();
    const stored = getStoredPass();
    if (pass === stored) {
      setAuthenticated(true);
      adminPassword.value = "";
      showPanel(true);
    } else {
      alert("Wrong password.");
    }
  });

  logoutBtn.addEventListener("click", function () {
    setAuthenticated(false);
    showPanel(false);
  });

  function getFullProfile() {
    const p = getProfile();
    return {
      sectionVisibility: { hero: true, about: true, projects: true, education: true, experience: true, certificates: true, contact: true, footer: true, ...(p.sectionVisibility || {}) },
      cursorEffect: p.cursorEffect && typeof p.cursorEffect === "object" ? { type: p.cursorEffect.type || "sprinkles", intensity: p.cursorEffect.intensity || "low" } : { type: "sprinkles", intensity: "low" },
      heroBadge: p.heroBadge || "Open to opportunities",
      aboutLabel: p.aboutLabel || "About me",
      aboutTitle: p.aboutTitle || "A bit about me",
      projectsLabel: p.projectsLabel || "Work",
      projectsTitle: p.projectsTitle || "Selected projects",
      educationLabel: p.educationLabel || "Education",
      educationTitle: p.educationTitle || "Where I've studied",
      experienceLabel: p.experienceLabel || "Experience",
      experienceTitle: p.experienceTitle || "Where I've worked",
      contactLabel: p.contactLabel || "Contact",
      contactTitle: p.contactTitle || "Let's work together",
      certificatesLabel: p.certificatesLabel || "Certificates",
      certificatesTitle: p.certificatesTitle || "Certificates & achievements",
      certificates: Array.isArray(p.certificates) ? p.certificates.map(c => ({ title: c.title || "", pdfDataUrl: c.pdfDataUrl || "" })) : [],
      name: p.name || "",
      logoText: p.logoText !== undefined ? p.logoText : (p.name || ""),
      companyName: p.companyName !== undefined ? p.companyName : "",
      logoLines: Array.isArray(p.logoLines) && p.logoLines.length
        ? p.logoLines.map(function (l) { return typeof l === "string" ? l : (l && l.text) || ""; }).filter(Boolean)
        : [p.logoText || p.name || "Sourav Roy", p.companyName || "SourByte"],
      title: p.title || "",
      tagline: p.tagline || "",
      bio: p.bio || "",
      email: p.email || "",
      phone: p.phone || "",
      location: p.location || "",
      cvUrl: p.cvUrl || "assets/cv/sample-cv.pdf",
      cvPath: p.cvPath || "",
      avatar: p.avatar || "",
      avatarPath: p.avatarPath || "",
      social: { ...(p.social || {}), github: p.social?.github || "", linkedin: p.social?.linkedin || "", twitter: p.social?.twitter || "" },
      skills: Array.isArray(p.skills) ? p.skills.map(s => ({ name: s.name || "", level: typeof s.level === "number" ? s.level : 80 })) : [],
      projects: Array.isArray(p.projects) ? p.projects.map(pr => ({
        title: pr.title || "",
        description: pr.description || "",
        image: pr.image || "",
        tags: Array.isArray(pr.tags) ? pr.tags : (pr.tags ? String(pr.tags).split(",").map(t => t.trim()).filter(Boolean) : []),
        link: pr.link || "",
        github: pr.github || ""
      })) : [],
      education: Array.isArray(p.education) ? p.education.map(ed => ({
        degree: ed.degree || "",
        institution: ed.institution || "",
        period: ed.period || "",
        summary: ed.summary || ""
      })) : [],
      experience: Array.isArray(p.experience) ? p.experience.map(ex => ({
        role: ex.role || "",
        company: ex.company || "",
        period: ex.period || "",
        summary: ex.summary || ""
      })) : []
    };
  }

  function saveFullProfile(updated) {
    try {
      localStorage.setItem("portfolio_profile", JSON.stringify(updated));
      return true;
    } catch (e) {
      if (e.name === "QuotaExceededError" || e.code === 22) {
        alert("Storage full: photo or CV is too large. Use a smaller image, a shorter PDF, or paste a URL instead of uploading.");
      } else {
        alert("Could not save. Try again.");
      }
      return false;
    }
  }

  function compressImageForStorage(dataUrl, maxPx, quality) {
    maxPx = maxPx || 800;
    quality = quality == null ? 0.85 : quality;
    return new Promise(function (resolve) {
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        var w = img.naturalWidth;
        var h = img.naturalHeight;
        if (w <= maxPx && h <= maxPx) {
          resolve(dataUrl);
          return;
        }
        var scale = Math.min(maxPx / w, maxPx / h);
        var cw = Math.round(w * scale);
        var ch = Math.round(h * scale);
        var canvas = document.createElement("canvas");
        canvas.width = cw;
        canvas.height = ch;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, cw, ch);
        try {
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch (err) {
          resolve(dataUrl);
        }
      };
      img.onerror = function () { resolve(dataUrl); };
      img.src = dataUrl;
    });
  }

  function initAdmin() {
    initTabs();
    initContactModal();
    initSections();
    initAppearance();
    initProfileForm();
    initSettings();
    initSkills();
    initProjects();
    initEducation();
    initExperience();
    initCertificates();
    renderContacts();
    document.getElementById("clearContacts").addEventListener("click", clearContacts);
  }

  function getContactReadIds() {
    try {
      const raw = localStorage.getItem(CONTACT_READ_IDS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function markEntryAsRead(dateId) {
    const ids = getContactReadIds();
    if (ids.indexOf(dateId) === -1) ids.push(dateId);
    localStorage.setItem(CONTACT_READ_IDS_KEY, JSON.stringify(ids));
    updateContactBadge();
  }

  function getUnreadContactCount() {
    const submissions = getSubmissions();
    const readIds = getContactReadIds();
    return submissions.filter(s => readIds.indexOf(s.date) === -1).length;
  }

  function getStarredIds() {
    try {
      const raw = localStorage.getItem(CONTACT_STARRED_IDS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function toggleStarred(dateId) {
    const ids = getStarredIds();
    const i = ids.indexOf(dateId);
    if (i === -1) ids.push(dateId);
    else ids.splice(i, 1);
    localStorage.setItem(CONTACT_STARRED_IDS_KEY, JSON.stringify(ids));
  }

  function updateContactBadge() {
    const badge = document.getElementById("contactCountBadge");
    if (!badge) return;
    const unread = getUnreadContactCount();
    if (unread > 0) {
      badge.textContent = unread;
      badge.style.display = "inline-flex";
    } else {
      badge.textContent = "";
      badge.style.display = "none";
    }
  }

  function initTabs() {
    const tabs = document.querySelectorAll(".admin-tab");
    const panels = document.querySelectorAll(".admin-tab-panel");
    tabs.forEach(tab => {
      tab.addEventListener("click", function () {
        const id = "tab-" + this.getAttribute("data-tab");
        tabs.forEach(t => t.classList.remove("active"));
        panels.forEach(p => {
          p.classList.remove("active");
          if (p.id === id) p.classList.add("active");
        });
        this.classList.add("active");
        if (this.getAttribute("data-tab") === "contacts") renderContacts();
      });
    });
  }

  function initSections() {
    const profile = getFullProfile();
    const vis = profile.sectionVisibility;
    const sectionNames = { hero: "Hero", about: "About", projects: "Projects", education: "Education", experience: "Experience", certificates: "Certificates", contact: "Contact", footer: "Footer" };
    const container = document.getElementById("sectionToggles");
    container.innerHTML = "";
    Object.keys(sectionNames).forEach(key => {
      const label = document.createElement("label");
      label.className = "section-toggle-row";
      label.innerHTML = `
        <input type="checkbox" data-section-key="${key}" ${vis[key] !== false ? "checked" : ""} />
        <span>${sectionNames[key]}</span>
      `;
      container.appendChild(label);
    });
    container.querySelectorAll("input").forEach(cb => {
      cb.addEventListener("change", function () {
        const key = this.getAttribute("data-section-key");
        const full = getFullProfile();
        full.sectionVisibility[key] = this.checked;
        saveFullProfile(full);
      });
    });

    const labelsForm = document.getElementById("sectionLabelsForm");
    const labelFields = [
      { key: "heroBadge", label: "Hero badge text", id: "sl_heroBadge" },
      { key: "aboutLabel", label: "About section label", id: "sl_aboutLabel" },
      { key: "aboutTitle", label: "About section title", id: "sl_aboutTitle" },
      { key: "projectsLabel", label: "Projects section label", id: "sl_projectsLabel" },
      { key: "projectsTitle", label: "Projects section title", id: "sl_projectsTitle" },
      { key: "educationLabel", label: "Education section label", id: "sl_educationLabel" },
      { key: "educationTitle", label: "Education section title", id: "sl_educationTitle" },
      { key: "experienceLabel", label: "Experience section label", id: "sl_experienceLabel" },
      { key: "experienceTitle", label: "Experience section title", id: "sl_experienceTitle" },
      { key: "certificatesLabel", label: "Certificates section label", id: "sl_certificatesLabel" },
      { key: "certificatesTitle", label: "Certificates section title", id: "sl_certificatesTitle" },
      { key: "contactLabel", label: "Contact section label", id: "sl_contactLabel" },
      { key: "contactTitle", label: "Contact section title", id: "sl_contactTitle" }
    ];
    labelsForm.innerHTML = labelFields.map(f => `
      <div class="form-group">
        <label for="${f.id}">${f.label}</label>
        <input type="text" id="${f.id}" data-key="${f.key}" value="${escapeHtml(profile[f.key] || "")}" />
      </div>
    `).join("");
    labelsForm.querySelectorAll("input").forEach(inp => {
      inp.addEventListener("blur", function () {
        const full = getFullProfile();
        full[this.getAttribute("data-key")] = this.value.trim();
        saveFullProfile(full);
      });
    });
  }

  function initAppearance() {
    const profile = getFullProfile();
    const ce = profile.cursorEffect || { type: "sprinkles", intensity: "low" };
    const typeEl = document.getElementById("cursorEffectType");
    const intensityEl = document.getElementById("cursorEffectIntensity");
    const applyBtn = document.getElementById("cursorEffectApply");
    const appliedMsg = document.getElementById("cursorEffectAppliedMsg");
    if (typeEl) typeEl.value = ce.type || "sprinkles";
    if (intensityEl) intensityEl.value = ce.intensity || "low";

    function saveCursorEffectToProfile() {
      const full = getFullProfile();
      full.cursorEffect = {
        type: typeEl ? typeEl.value : "sprinkles",
        intensity: intensityEl ? intensityEl.value : "low"
      };
      saveFullProfile(full);
    }

    if (applyBtn) {
      applyBtn.addEventListener("click", function () {
        saveCursorEffectToProfile();
        if (typeof window.runAdminCursorEffect === "function") {
          window.runAdminCursorEffect();
        }
        if (appliedMsg) {
          appliedMsg.textContent = "Applied!";
          appliedMsg.classList.add("visible");
          setTimeout(function () {
            appliedMsg.textContent = "";
            appliedMsg.classList.remove("visible");
          }, 2200);
        }
      });
    }
  }

  function initProfileForm() {
    const profile = getFullProfile();
    document.getElementById("pfName").value = profile.name || "";
    document.getElementById("pfTitle").value = profile.title || "";
    document.getElementById("pfTagline").value = profile.tagline || "";
    document.getElementById("pfBio").value = profile.bio || "";
    document.getElementById("pfEmail").value = profile.email || "";
    document.getElementById("pfPhone").value = profile.phone || "";
    document.getElementById("pfLocation").value = profile.location || "";
    var avatar = profile.avatar || "";
    var isDataUrl = avatar.indexOf("data:") === 0;
    document.getElementById("pfAvatar").value = isDataUrl ? "" : avatar;
    document.getElementById("pfAvatar").placeholder = isDataUrl ? "Uploaded image (or paste URL to replace)" : "https://...";
    var previewEl = document.getElementById("pfAvatarPreview");
    var noPhotoEl = document.getElementById("pfAvatarNoPhoto");
    if (previewEl && noPhotoEl) {
      if (avatar) {
        previewEl.src = avatar;
        previewEl.style.display = "block";
        noPhotoEl.style.display = "none";
      } else {
        previewEl.src = "";
        previewEl.style.display = "none";
        noPhotoEl.style.display = "";
      }
    }
    document.getElementById("pfGithub").value = profile.social?.github || "";
    document.getElementById("pfLinkedin").value = profile.social?.linkedin || "";
    document.getElementById("pfTwitter").value = profile.social?.twitter || "";
    var cvUrlVal = profile.cvUrl || "";
    if (cvUrlVal.startsWith("data:")) {
      document.getElementById("pfCvUrl").value = "";
      document.getElementById("pfCvUrl").placeholder = "Uploaded file in storage (or enter URL to replace)";
      var statusEl = document.getElementById("pfCvUploadStatus");
      if (statusEl) statusEl.textContent = "Uploaded file stored.";
    } else {
      document.getElementById("pfCvUrl").value = cvUrlVal;
      document.getElementById("pfCvUrl").placeholder = "assets/cv/sample-cv.pdf or full URL";
      var statusEl = document.getElementById("pfCvUploadStatus");
      if (statusEl) statusEl.textContent = "";
    }

    document.getElementById("profileForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const full = getFullProfile();
      full.name = document.getElementById("pfName").value.trim();
      var lineInputs = document.querySelectorAll("#logoLinesListAdmin .logo-line-input");
      full.logoLines = Array.prototype.map.call(lineInputs, function (inp) { return inp.value.trim(); }).filter(Boolean);
      if (full.logoLines.length === 0) full.logoLines = [full.name || "Name", full.companyName || ""].filter(Boolean);
      full.title = document.getElementById("pfTitle").value.trim();
      full.tagline = document.getElementById("pfTagline").value.trim();
      full.bio = document.getElementById("pfBio").value.trim();
      full.email = document.getElementById("pfEmail").value.trim();
      full.phone = document.getElementById("pfPhone").value.trim();
      full.location = document.getElementById("pfLocation").value.trim();
      var avatarInput = document.getElementById("pfAvatar").value.trim();
      full.avatar = avatarInput || full.avatar;
      var cvInput = document.getElementById("pfCvUrl").value.trim();
      full.cvUrl = cvInput || full.cvUrl;
      full.social.github = document.getElementById("pfGithub").value.trim();
      full.social.linkedin = document.getElementById("pfLinkedin").value.trim();
      full.social.twitter = document.getElementById("pfTwitter").value.trim();
      saveFullProfile(full);
      alert("Profile & CV saved. Refresh your portfolio to see changes.");
    });

    function initLogoLines() {
      var list = document.getElementById("logoLinesListAdmin");
      if (!list) return;
      var profile = getFullProfile();
      var lines = (profile.logoLines && profile.logoLines.length) ? profile.logoLines.slice() : [profile.logoText || profile.name || "Sourav Roy", profile.companyName || "SourByte"];
      function render() {
        list.innerHTML = lines.map(function (text, i) {
          return "<div class=\"admin-repeater-item\" data-index=\"" + i + "\"><input type=\"text\" class=\"logo-line-input\" placeholder=\"Line " + (i + 1) + " text\" value=\"" + escapeHtml(text) + "\" /><button type=\"button\" class=\"admin-remove-btn\">Remove</button></div>";
        }).join("");
        list.querySelectorAll(".admin-remove-btn").forEach(function (btn, i) {
          btn.addEventListener("click", function () { lines.splice(i, 1); render(); });
        });
        list.querySelectorAll(".logo-line-input").forEach(function (inp, i) {
          inp.addEventListener("input", function () { lines[i] = this.value; });
        });
      }
      document.getElementById("addLogoLine").addEventListener("click", function () {
        lines.push("");
        render();
      });
      render();
    }
    initLogoLines();

    document.getElementById("saveProfilePhoto").addEventListener("click", function () {
      var url = document.getElementById("pfAvatar").value.trim();
      var full = getFullProfile();
      if (url) full.avatar = url;
      saveFullProfile(full);
      var previewEl = document.getElementById("pfAvatarPreview");
      var noPhotoEl = document.getElementById("pfAvatarNoPhoto");
      if (url && previewEl && noPhotoEl) {
        previewEl.onerror = function () { previewEl.style.display = "none"; noPhotoEl.style.display = ""; };
        previewEl.onload = function () { previewEl.style.display = "block"; noPhotoEl.style.display = "none"; };
        previewEl.src = url;
      }
      alert("Photo saved.");
    });
    document.getElementById("saveCv").addEventListener("click", function () {
      var full = getFullProfile();
      full.cvUrl = document.getElementById("pfCvUrl").value.trim() || full.cvUrl;
      saveFullProfile(full);
      alert("CV saved.");
    });

    var avatarFileEl = document.getElementById("pfAvatarFile");
    var cropModal = document.getElementById("avatarCropModal");
    var cropImg = document.getElementById("avatarCropImg");
    var cropCanvas = document.getElementById("avatarCropCanvas");
    var pendingAvatarDataUrl = null;
    function applyAvatarAndClose(dataUrl) {
      pendingAvatarDataUrl = null;
      if (cropModal) cropModal.classList.remove("avatar-crop-open");
      compressImageForStorage(dataUrl, 800, 0.85).then(function (toSave) {
        var full = getFullProfile();
        full.avatar = toSave;
        if (!saveFullProfile(full)) return;
        var previewEl = document.getElementById("pfAvatarPreview");
        var noPhotoEl = document.getElementById("pfAvatarNoPhoto");
        if (previewEl) { previewEl.src = toSave; previewEl.style.display = "block"; }
        if (noPhotoEl) noPhotoEl.style.display = "none";
        document.getElementById("pfAvatar").value = "";
        document.getElementById("pfAvatar").placeholder = "Uploaded image (or paste URL to replace)";
        alert("Photo saved. Refresh your portfolio page to see it.");
      });
    }
    var cropBox = document.getElementById("avatarCropBox");
    var cropImageWrap = document.getElementById("avatarCropImageWrap");
    var cropState = { scale: 1, imgW: 0, imgH: 0, dispW: 0, dispH: 0, x: 0, y: 0, dragging: false, startX: 0, startY: 0, startPanX: 0, startPanY: 0 };
    var CROP_SIZE = 280;
    var OUT_SIZE = 400;
    function clampCropXY() {
      var maxX = Math.min(0, CROP_SIZE - cropState.dispW);
      var maxY = Math.min(0, CROP_SIZE - cropState.dispH);
      cropState.x = Math.max(maxX, Math.min(0, cropState.x));
      cropState.y = Math.max(maxY, Math.min(0, cropState.y));
      if (cropImageWrap) cropImageWrap.style.transform = "translate(" + cropState.x + "px, " + cropState.y + "px)";
    }
    function onCropPointerDown(e) {
      e.preventDefault();
      cropState.dragging = true;
      cropState.startX = e.clientX != null ? e.clientX : e.touches[0].clientX;
      cropState.startY = e.clientY != null ? e.clientY : e.touches[0].clientY;
      cropState.startPanX = cropState.x;
      cropState.startPanY = cropState.y;
      document.addEventListener("mousemove", onCropPointerMove);
      document.addEventListener("mouseup", onCropPointerUp);
      document.addEventListener("touchmove", onCropPointerMove, { passive: false });
      document.addEventListener("touchend", onCropPointerUp);
    }
    function onCropPointerMove(e) {
      if (!cropState.dragging) return;
      e.preventDefault();
      var cx = e.clientX != null ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : cropState.startX);
      var cy = e.clientY != null ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : cropState.startY);
      cropState.x = cropState.startPanX + (cx - cropState.startX);
      cropState.y = cropState.startPanY + (cy - cropState.startY);
      clampCropXY();
    }
    function onCropPointerUp() {
      cropState.dragging = false;
      document.removeEventListener("mousemove", onCropPointerMove);
      document.removeEventListener("mouseup", onCropPointerUp);
      document.removeEventListener("touchmove", onCropPointerMove, { passive: false });
      document.removeEventListener("touchend", onCropPointerUp);
    }
    function setupCropDrag() {
      if (!cropBox || !cropImageWrap) return;
      cropBox.onmousedown = onCropPointerDown;
      cropBox.ontouchstart = onCropPointerDown;
    }
    function initCropFromImage() {
      var nw = cropImg.naturalWidth;
      var nh = cropImg.naturalHeight;
      if (!nw || !nh) return;
      var scale = Math.max(CROP_SIZE / nw, CROP_SIZE / nh);
      var dispW = Math.round(nw * scale);
      var dispH = Math.round(nh * scale);
      cropState.scale = scale;
      cropState.imgW = nw;
      cropState.imgH = nh;
      cropState.dispW = dispW;
      cropState.dispH = dispH;
      cropState.x = 0;
      cropState.y = 0;
      cropImageWrap.style.width = dispW + "px";
      cropImageWrap.style.height = dispH + "px";
      cropImg.style.width = dispW + "px";
      cropImg.style.height = dispH + "px";
      cropImageWrap.style.transform = "translate(0, 0)";
    }
    if (avatarFileEl) {
      avatarFileEl.addEventListener("change", function () {
        var file = this.files && this.files[0];
        if (!file || !file.type.startsWith("image/")) return;
        var reader = new FileReader();
        reader.onload = function () {
          var dataUrl = reader.result;
          pendingAvatarDataUrl = dataUrl;
          if (cropImg) {
            cropImg.onload = function () {
              initCropFromImage();
            };
            cropImg.src = dataUrl;
          }
          if (cropModal) cropModal.classList.add("avatar-crop-open");
        };
        reader.readAsDataURL(file);
        this.value = "";
      });
    }
    document.getElementById("avatarCropUseFull").addEventListener("click", function () {
      if (pendingAvatarDataUrl) applyAvatarAndClose(pendingAvatarDataUrl);
    });
    document.getElementById("avatarCropApply").addEventListener("click", function () {
      if (!pendingAvatarDataUrl || !cropImg.naturalWidth) {
        if (pendingAvatarDataUrl) applyAvatarAndClose(pendingAvatarDataUrl);
        return;
      }
      var s = cropState.scale;
      var sx = (-cropState.x / s);
      var sy = (-cropState.y / s);
      var sw = CROP_SIZE / s;
      var sh = CROP_SIZE / s;
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        var canvas = cropCanvas || document.createElement("canvas");
        canvas.width = OUT_SIZE;
        canvas.height = OUT_SIZE;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, OUT_SIZE, OUT_SIZE);
        applyAvatarAndClose(canvas.toDataURL("image/jpeg", 0.92));
      };
      img.onerror = function () { applyAvatarAndClose(pendingAvatarDataUrl); };
      img.src = pendingAvatarDataUrl;
    });
    setupCropDrag();
    if (cropModal) {
      cropModal.addEventListener("click", function (e) {
        if (e.target === cropModal) {
          pendingAvatarDataUrl = null;
          cropModal.classList.remove("avatar-crop-open");
        }
      });
    }
    var avatarClearEl = document.getElementById("pfAvatarClear");
    if (avatarClearEl) {
      avatarClearEl.addEventListener("click", function () {
        var full = getFullProfile();
        full.avatar = "";
        saveFullProfile(full);
        var previewEl = document.getElementById("pfAvatarPreview");
        var noPhotoEl = document.getElementById("pfAvatarNoPhoto");
        if (previewEl) { previewEl.src = ""; previewEl.style.display = "none"; }
        if (noPhotoEl) noPhotoEl.style.display = "";
        document.getElementById("pfAvatar").value = "";
        document.getElementById("pfAvatar").placeholder = "https://...";
      });
    }
    document.getElementById("pfAvatar").addEventListener("blur", function () {
      var url = this.value.trim();
      var previewEl = document.getElementById("pfAvatarPreview");
      var noPhotoEl = document.getElementById("pfAvatarNoPhoto");
      if (!url) return;
      if (previewEl && noPhotoEl) {
        previewEl.onerror = function () { previewEl.style.display = "none"; noPhotoEl.style.display = ""; };
        previewEl.onload = function () { previewEl.style.display = "block"; noPhotoEl.style.display = "none"; };
        previewEl.src = url;
      }
    });
    var pfCvFileEl = document.getElementById("pfCvFile");
    if (pfCvFileEl) {
      pfCvFileEl.addEventListener("change", function () {
        var file = this.files && this.files[0];
        if (!file) return;
        if (file.type !== "application/pdf") {
          alert("Please choose a PDF file.");
          this.value = "";
          return;
        }
        var reader = new FileReader();
        reader.onload = function () {
          var dataUrl = reader.result;
          var full = getFullProfile();
          full.cvUrl = dataUrl;
          if (saveFullProfile(full)) {
            document.getElementById("pfCvUrl").value = "";
            document.getElementById("pfCvUrl").placeholder = "Uploaded file in storage (or enter URL to replace)";
            var statusEl = document.getElementById("pfCvUploadStatus");
            if (statusEl) statusEl.textContent = "Uploaded: " + file.name;
            alert("CV saved. Open or refresh your portfolio page and click Download CV.");
          }
        };
        reader.readAsDataURL(file);
        this.value = "";
      });
    }
    document.getElementById("adminDownloadCv").addEventListener("click", function () {
      const url = document.getElementById("pfCvUrl").value.trim() || getFullProfile().cvUrl || "assets/cv/sample-cv.pdf";
      const name = (getFullProfile().name || "Portfolio").replace(/\s+/g, "-");
      const link = document.createElement("a");
      link.href = url;
      link.download = "CV-" + name + ".pdf";
      link.target = "_blank";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });

    function downloadAsFile(urlOrDataUrl, filename) {
      if (!urlOrDataUrl || !filename) return;
      if (urlOrDataUrl.indexOf("data:") === 0) {
        var link = document.createElement("a");
        link.href = urlOrDataUrl;
        link.download = filename;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
      fetch(urlOrDataUrl, { mode: "cors" }).then(function (r) { return r.blob(); }).then(function (blob) {
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }).catch(function () { alert("Could not download " + filename + " (check URL or CORS)."); });
    }

    document.getElementById("saveToUploadsFolder").addEventListener("click", function () {
      var full = getFullProfile();
      full.avatarPath = "uploads/Profile.png";
      full.cvPath = "uploads/RESUME.pdf";
      if (!saveFullProfile(full)) return;
      var previewEl = document.getElementById("pfAvatarPreview");
      var avatarSrc = (previewEl && previewEl.src && previewEl.src.indexOf("data:") === 0) ? previewEl.src : (full.avatar && full.avatar.trim());
      if (avatarSrc) downloadAsFile(avatarSrc, "Profile.png");
      var cvUrl = document.getElementById("pfCvUrl").value.trim() || full.cvUrl || "";
      if (cvUrl) downloadAsFile(cvUrl, "RESUME.pdf");
      alert("Paths set to uploads/Profile.png and uploads/RESUME.pdf. If files were downloaded, put them in the uploads/ folder and deploy.");
    });
  }

  function initSettings() {
    const form = document.getElementById("passwordChangeForm");
    const msgEl = document.getElementById("passwordChangeMsg");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const current = (document.getElementById("currentPassword") || {}).value || "";
      const newPass = (document.getElementById("newPassword") || {}).value || "";
      const confirm = (document.getElementById("confirmPassword") || {}).value || "";
      if (msgEl) msgEl.textContent = "";
      if (current !== getStoredPass()) {
        if (msgEl) { msgEl.textContent = "Current password is wrong."; msgEl.classList.add("visible"); msgEl.style.color = "#f88"; }
        return;
      }
      if (newPass.length < 1) {
        if (msgEl) { msgEl.textContent = "Enter a new password."; msgEl.classList.add("visible"); msgEl.style.color = "#f88"; }
        return;
      }
      if (newPass !== confirm) {
        if (msgEl) { msgEl.textContent = "New passwords do not match."; msgEl.classList.add("visible"); msgEl.style.color = "#f88"; }
        return;
      }
      try {
        localStorage.setItem(PASS_KEY, newPass);
      } catch (err) {
        if (msgEl) { msgEl.textContent = "Could not save."; msgEl.classList.add("visible"); msgEl.style.color = "#f88"; }
        return;
      }
      if (msgEl) {
        msgEl.textContent = "Password changed. Use it next time you log in.";
        msgEl.classList.add("visible");
        msgEl.style.color = "";
      }
      form.reset();
      setTimeout(function () {
        if (msgEl) { msgEl.textContent = ""; msgEl.classList.remove("visible"); }
      }, 4000);
    });
  }

  function initSkills() {
    let skillsData = getFullProfile().skills.slice();

    function render() {
      const list = document.getElementById("skillsListAdmin");
      list.innerHTML = skillsData.map((s, i) => `
        <div class="admin-repeater-item" data-index="${i}">
          <input type="text" class="skill-name-inp" placeholder="Skill name" value="${escapeHtml(s.name)}" />
          <input type="number" class="skill-level-inp" min="0" max="100" placeholder="0-100" value="${s.level}" />
          <button type="button" class="admin-remove-btn">Remove</button>
        </div>
      `).join("");
      list.querySelectorAll(".admin-remove-btn").forEach((btn, i) => {
        btn.addEventListener("click", function () {
          skillsData.splice(i, 1);
          render();
        });
      });
      list.querySelectorAll(".skill-name-inp").forEach((inp, i) => {
        inp.addEventListener("change", function () { skillsData[i].name = this.value.trim(); });
      });
      list.querySelectorAll(".skill-level-inp").forEach((inp, i) => {
        inp.addEventListener("change", function () { skillsData[i].level = Math.min(100, Math.max(0, parseInt(this.value, 10) || 0)); });
      });
    }

    document.getElementById("addSkill").addEventListener("click", function () {
      skillsData.push({ name: "", level: 80 });
      render();
    });
    document.getElementById("saveSkills").addEventListener("click", function () {
      const full = getFullProfile();
      full.skills = skillsData.filter(s => s.name.trim());
      saveFullProfile(full);
      alert("Skills saved. Refresh your portfolio to see changes.");
    });
    render();
  }

  function initProjects() {
    let projectsData = getFullProfile().projects.slice();

    function render() {
      const list = document.getElementById("projectsListAdmin");
      list.innerHTML = projectsData.map((pr, i) => `
        <div class="admin-repeater-item admin-project-item" data-index="${i}">
          <input type="text" class="proj-title" placeholder="Title" value="${escapeHtml(pr.title)}" />
          <textarea class="proj-desc" placeholder="Description" rows="2">${escapeHtml(pr.description)}</textarea>
          <input type="text" class="proj-image" placeholder="Image URL" value="${escapeHtml(pr.image)}" />
          <input type="text" class="proj-tags" placeholder="Tags (comma-separated)" value="${(pr.tags || []).join(", ")}" />
          <input type="text" class="proj-link" placeholder="Live link (optional)" value="${escapeHtml(pr.link)}" />
          <input type="text" class="proj-github" placeholder="GitHub URL (optional)" value="${escapeHtml(pr.github)}" />
          <button type="button" class="admin-remove-btn">Remove</button>
        </div>
      `).join("");
      list.querySelectorAll(".admin-remove-btn").forEach((btn, i) => {
        btn.addEventListener("click", function () {
          projectsData.splice(i, 1);
          render();
        });
      });
      list.querySelectorAll(".proj-title").forEach((inp, i) => { inp.addEventListener("change", function () { projectsData[i].title = this.value.trim(); }); });
      list.querySelectorAll(".proj-desc").forEach((inp, i) => { inp.addEventListener("change", function () { projectsData[i].description = this.value.trim(); }); });
      list.querySelectorAll(".proj-image").forEach((inp, i) => { inp.addEventListener("change", function () { projectsData[i].image = this.value.trim(); }); });
      list.querySelectorAll(".proj-tags").forEach((inp, i) => {
        inp.addEventListener("change", function () {
          projectsData[i].tags = this.value.split(",").map(t => t.trim()).filter(Boolean);
        });
      });
      list.querySelectorAll(".proj-link").forEach((inp, i) => { inp.addEventListener("change", function () { projectsData[i].link = this.value.trim(); }); });
      list.querySelectorAll(".proj-github").forEach((inp, i) => { inp.addEventListener("change", function () { projectsData[i].github = this.value.trim(); }); });
    }

    document.getElementById("addProject").addEventListener("click", function () {
      projectsData.push({ title: "", description: "", image: "", tags: [], link: "", github: "" });
      render();
    });
    document.getElementById("saveProjects").addEventListener("click", function () {
      const full = getFullProfile();
      full.projects = projectsData.filter(pr => pr.title.trim());
      saveFullProfile(full);
      alert("Projects saved. Refresh your portfolio to see changes.");
    });
    render();
  }

  function initCertificates() {
    let certData = getFullProfile().certificates.slice();

    function render() {
      const list = document.getElementById("certificatesListAdmin");
      if (!list) return;
      list.innerHTML = certData.map((c, i) => `
        <div class="admin-repeater-item admin-certificate-item" data-index="${i}">
          <input type="text" class="cert-title-inp" placeholder="Certificate title" value="${escapeHtml(c.title)}" />
          <div class="admin-cert-upload">
            <input type="file" class="cert-file-inp" accept="application/pdf" data-index="${i}" />
            <span class="cert-file-status">${c.pdfDataUrl ? "PDF uploaded" : "Choose PDF"}</span>
          </div>
          <button type="button" class="admin-remove-btn">Remove</button>
        </div>
      `).join("");
      list.querySelectorAll(".admin-remove-btn").forEach((btn, i) => {
        btn.addEventListener("click", function () {
          certData.splice(i, 1);
          render();
        });
      });
      list.querySelectorAll(".cert-title-inp").forEach((inp, i) => {
        inp.addEventListener("change", function () { certData[i].title = this.value.trim(); });
      });
      list.querySelectorAll(".cert-file-inp").forEach((inp) => {
        const idx = parseInt(inp.getAttribute("data-index"), 10);
        inp.addEventListener("change", function () {
          const file = this.files && this.files[0];
          if (!file || file.type !== "application/pdf") return;
          const reader = new FileReader();
          reader.onload = function () {
            certData[idx].pdfDataUrl = reader.result;
            render();
          };
          reader.readAsDataURL(file);
          this.value = "";
        });
      });
    }

    const addBtn = document.getElementById("addCertificate");
    const saveBtn = document.getElementById("saveCertificates");
    if (addBtn) addBtn.addEventListener("click", function () {
      certData.push({ title: "", pdfDataUrl: "" });
      render();
    });
    if (saveBtn) saveBtn.addEventListener("click", function () {
      const full = getFullProfile();
      full.certificates = certData.filter(c => c.pdfDataUrl).map(c => ({ title: (c.title || "").trim() || "Certificate", pdfDataUrl: c.pdfDataUrl }));
      saveFullProfile(full);
      alert("Certificates saved. Refresh your portfolio to see changes.");
    });
    render();
  }

  function initEducation() {
    let eduData = getFullProfile().education.slice();

    function render() {
      const list = document.getElementById("educationListAdmin");
      if (!list) return;
      list.innerHTML = eduData.map((ed, i) => `
        <div class="admin-repeater-item admin-exp-item" data-index="${i}">
          <input type="text" class="edu-degree" placeholder="Degree / course" value="${escapeHtml(ed.degree)}" />
          <input type="text" class="edu-institution" placeholder="School / college" value="${escapeHtml(ed.institution)}" />
          <input type="text" class="edu-period" placeholder="Period (e.g. 2021 – 2024)" value="${escapeHtml(ed.period)}" />
          <textarea class="edu-summary" placeholder="Summary" rows="2">${escapeHtml(ed.summary)}</textarea>
          <button type="button" class="admin-remove-btn">Remove</button>
        </div>
      `).join("");
      list.querySelectorAll(".admin-remove-btn").forEach((btn, i) => {
        btn.addEventListener("click", function () {
          eduData.splice(i, 1);
          render();
        });
      });
      list.querySelectorAll(".edu-degree").forEach((inp, i) => { inp.addEventListener("change", function () { eduData[i].degree = this.value.trim(); }); });
      list.querySelectorAll(".edu-institution").forEach((inp, i) => { inp.addEventListener("change", function () { eduData[i].institution = this.value.trim(); }); });
      list.querySelectorAll(".edu-period").forEach((inp, i) => { inp.addEventListener("change", function () { eduData[i].period = this.value.trim(); }); });
      list.querySelectorAll(".edu-summary").forEach((inp, i) => { inp.addEventListener("change", function () { eduData[i].summary = this.value.trim(); }); });
    }

    const addBtn = document.getElementById("addEducation");
    const saveBtn = document.getElementById("saveEducation");
    if (addBtn) addBtn.addEventListener("click", function () {
      eduData.push({ degree: "", institution: "", period: "", summary: "" });
      render();
    });
    if (saveBtn) saveBtn.addEventListener("click", function () {
      const full = getFullProfile();
      full.education = eduData.filter(ed => ed.degree.trim() || ed.institution.trim());
      saveFullProfile(full);
      alert("Education saved. Refresh your portfolio to see changes.");
    });
    render();
  }

  function initExperience() {
    let expData = getFullProfile().experience.slice();

    function render() {
      const list = document.getElementById("experienceListAdmin");
      list.innerHTML = expData.map((ex, i) => `
        <div class="admin-repeater-item admin-exp-item" data-index="${i}">
          <input type="text" class="exp-role" placeholder="Role / title" value="${escapeHtml(ex.role)}" />
          <input type="text" class="exp-company" placeholder="Company / place" value="${escapeHtml(ex.company)}" />
          <input type="text" class="exp-period" placeholder="Period (e.g. 2020 – 2022)" value="${escapeHtml(ex.period)}" />
          <textarea class="exp-summary" placeholder="Summary" rows="2">${escapeHtml(ex.summary)}</textarea>
          <button type="button" class="admin-remove-btn">Remove</button>
        </div>
      `).join("");
      list.querySelectorAll(".admin-remove-btn").forEach((btn, i) => {
        btn.addEventListener("click", function () {
          expData.splice(i, 1);
          render();
        });
      });
      list.querySelectorAll(".exp-role").forEach((inp, i) => { inp.addEventListener("change", function () { expData[i].role = this.value.trim(); }); });
      list.querySelectorAll(".exp-company").forEach((inp, i) => { inp.addEventListener("change", function () { expData[i].company = this.value.trim(); }); });
      list.querySelectorAll(".exp-period").forEach((inp, i) => { inp.addEventListener("change", function () { expData[i].period = this.value.trim(); }); });
      list.querySelectorAll(".exp-summary").forEach((inp, i) => { inp.addEventListener("change", function () { expData[i].summary = this.value.trim(); }); });
    }

    document.getElementById("addExperience").addEventListener("click", function () {
      expData.push({ role: "", company: "", period: "", summary: "" });
      render();
    });
    document.getElementById("saveExperience").addEventListener("click", function () {
      const full = getFullProfile();
      full.experience = expData.filter(ex => ex.role.trim() || ex.company.trim());
      saveFullProfile(full);
      alert("Experience saved. Refresh your portfolio to see changes.");
    });
    render();
  }

  function getSubmissions() {
    try {
      const s = localStorage.getItem("portfolio_contact_submissions");
      return s ? JSON.parse(s) : [];
    } catch (e) { return []; }
  }

  function openContactModal(entry) {
    markEntryAsRead(entry.date);
    const modal = document.getElementById("contactModal");
    const body = document.getElementById("contactModalBody");
    if (!modal || !body) return;
    const date = new Date(entry.date).toLocaleString();
    body.innerHTML = `
      <div class="contact-modal-meta">${date}</div>
      <div class="contact-modal-row"><strong>Name</strong> ${escapeHtml(entry.name)}</div>
      <div class="contact-modal-row"><strong>Email</strong> <a href="mailto:${escapeHtml(entry.email)}">${escapeHtml(entry.email)}</a></div>
      <div class="contact-modal-row contact-modal-message"><strong>Message</strong><div class="contact-modal-message-text">${escapeHtml(entry.message)}</div></div>
    `;
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("contact-modal-open");
    document.body.style.overflow = "hidden";
    renderContacts();
  }

  function closeContactModal() {
    const modal = document.getElementById("contactModal");
    if (!modal) return;
    modal.setAttribute("aria-hidden", "true");
    modal.classList.remove("contact-modal-open");
    document.body.style.overflow = "";
  }

  function renderContacts() {
    const list = document.getElementById("contactsList");
    const noContacts = document.getElementById("noContacts");
    const submissions = getSubmissions();
    const readIds = getContactReadIds();
    const starredIds = getStarredIds();
    updateContactBadge();
    list.innerHTML = "";
    if (submissions.length === 0) {
      noContacts.style.display = "block";
      return;
    }
    noContacts.style.display = "none";
    submissions.forEach((entry) => {
      const isUnread = readIds.indexOf(entry.date) === -1;
      const isStarred = starredIds.indexOf(entry.date) !== -1;
      const row = document.createElement("div");
      row.className = "contact-list-row" + (isUnread ? " contact-list-row-unread" : "");
      const dateStr = new Date(entry.date).toLocaleString();
      row.innerHTML = `
        <span class="contact-list-new">${isUnread ? '<span class="contact-new-label">New</span>' : ""}</span>
        <span class="contact-list-name">${escapeHtml(entry.name)}</span>
        <span class="contact-list-email">${escapeHtml(entry.email)}</span>
        <span class="contact-list-date">${dateStr}</span>
        <button type="button" class="contact-list-star ${isStarred ? "contact-list-star-on" : ""}" data-date="${escapeHtml(entry.date)}" aria-label="${isStarred ? "Unstar" : "Star"}">${isStarred ? "★" : "☆"}</button>
      `;
      row.addEventListener("click", function (e) {
        if (e.target.classList.contains("contact-list-star")) return;
        openContactModal(entry);
      });
      const starBtn = row.querySelector(".contact-list-star");
      if (starBtn) starBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleStarred(entry.date); renderContacts(); });
      list.appendChild(row);
    });
  }

  function initContactModal() {
    const modal = document.getElementById("contactModal");
    const backdrop = document.getElementById("contactModalBackdrop");
    const closeBtn = document.getElementById("contactModalClose");
    if (backdrop) backdrop.addEventListener("click", closeContactModal);
    if (closeBtn) closeBtn.addEventListener("click", closeContactModal);
    if (modal) {
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("contact-modal-open")) closeContactModal();
      });
    }
  }

  function clearContacts() {
    if (!confirm("Delete all contact submissions?")) return;
    localStorage.removeItem("portfolio_contact_submissions");
    localStorage.removeItem(CONTACT_READ_AT_KEY);
    localStorage.removeItem(CONTACT_READ_IDS_KEY);
    localStorage.removeItem(CONTACT_STARRED_IDS_KEY);
    renderContacts();
  }

  function escapeHtml(str) {
    if (!str) return "";
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  checkAuth();

  // ---------- Cursor effect in admin (re-runnable for Apply; uses saved settings) ----------
  function runAdminCursorEffect() {
    var container = document.getElementById("sprinklesContainer");
    if (!container) return;
    if (window._adminCursorTeardown) {
      window._adminCursorTeardown();
      window._adminCursorTeardown = null;
    }
    var p = getProfile();
    var ce = p.cursorEffect && typeof p.cursorEffect === "object" ? p.cursorEffect : { type: "sprinkles", intensity: "low" };
    if (ce.type === "none") {
      container.innerHTML = "";
      return;
    }
    var intensityMap = { low: { throttle: 55, count: 1, sizeMin: 3, sizeMax: 6, drift: 50, duration: 1600 }, medium: { throttle: 32, count: 2, sizeMin: 4, sizeMax: 9, drift: 90, duration: 2000 }, high: { throttle: 14, count: 3, sizeMin: 4, sizeMax: 11, drift: 140, duration: 2300 } };
    var params = intensityMap[ce.intensity] || intensityMap.low;
    var colors = ["#00ff41", "#33ff66", "#00cc33", "#7a9f7a", "#c8ffc8", "#50ff50"];
    var last = 0;
    function addOne(x, y) {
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
      container.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, params.duration);
    }
    function onMove(e) {
      var now = Date.now();
      if (now - last < params.throttle) return;
      last = now;
      for (var s = 0; s < params.count; s++) addOne(e.clientX, e.clientY);
    }
    document.addEventListener("mousemove", onMove);
    window._adminCursorTeardown = function () {
      document.removeEventListener("mousemove", onMove);
      container.innerHTML = "";
      window._adminCursorTeardown = null;
    };
  }
  window.runAdminCursorEffect = runAdminCursorEffect;
  runAdminCursorEffect();
})();
