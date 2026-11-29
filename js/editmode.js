// js/editmode.js — Built-in Edit Mode for live in-page customization
import { saveActiveConfig, resetActiveConfig } from "./config.js";

/** Helper to set a value inside an object using a dot-path like "services.0.title" */
function setByPath(obj, path, value) {
  const parts = path.split(".");
  let curr = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    if (!(key in curr) || typeof curr[key] !== "object") {
      curr[key] = /^\d+$/.test(parts[i + 1]) ? [] : {};
    }
    curr = curr[key];
  }
  curr[parts[parts.length - 1]] = value;
}

/** Check if localStorage is available and writable */
function isStorageAvailable() {
  try {
    const test = "__pf_test__";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

/** Resize image on canvas to max 800px width and compress to JPEG 0.8 */
function processImageFile(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 800;
      let w = img.width;
      let h = img.height;
      if (w > maxW) {
        h = Math.round((h * maxW) / w);
        w = maxW;
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
      callback(dataUrl);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

export function initEditMode(config, reRender) {
  if (window.location.hash !== "#edit") return;

  document.body.classList.add("is-edit-mode");

  // Ensure editmode.css is loaded
  if (!document.getElementById("editmode-css")) {
    const link = document.createElement("link");
    link.id = "editmode-css";
    link.rel = "stylesheet";
    link.href = "css/editmode.css";
    document.head.append(link);
  }

  // Reload page if hash changes away from #edit
  window.addEventListener("hashchange", () => {
    if (window.location.hash !== "#edit") {
      window.location.reload();
    }
  });

  // Make all [data-reveal] elements visible immediately
  document.querySelectorAll("[data-reveal]").forEach((node) => node.classList.add("is-visible"));

  setupEditableFields(config);
  setupAddRemoveControls(config, reRender);
  setupToolbar(config, reRender);
}

/** Setup contenteditable on all elements marked with data-path */
function setupEditableFields(config) {
  const elements = document.querySelectorAll("[data-path]");
  elements.forEach((el) => {
    try {
      el.contentEditable = "plaintext-only";
    } catch (e) {
      el.contentEditable = "true";
    }
    el.spellcheck = false;
    el.title = "Click to edit";

    const path = el.getAttribute("data-path");
    const isMultiline = path && path.startsWith("about.");

    // Prevent Enter on single-line fields
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !isMultiline) {
        e.preventDefault();
        el.blur();
      }
    });

    // Strip formatting on paste
    el.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, text);
    });

    // Update config and localStorage on input/blur
    const onUpdate = () => {
      const text = el.textContent.trim();
      if (!path) return;

      if (path.endsWith(".tags")) {
        const tagList = text.split(",").map((t) => t.trim()).filter(Boolean);
        setByPath(config, path, tagList);
      } else {
        setByPath(config, path, text);
      }

      saveActiveConfig(config);

      // If name was edited, sync across logo, footer, and page title
      if (path === "name") {
        document.title = `${text} | Portfolio`;
        const logo = document.querySelector(".nav__logo");
        if (logo) logo.textContent = config.firstName || text;
        const footerMeta = document.querySelector(".footer__meta");
        if (footerMeta) footerMeta.textContent = `© ${new Date().getFullYear()} ${text}`;
      }
    };

    el.addEventListener("input", onUpdate);
    el.addEventListener("blur", onUpdate);
  });

  // Prevent project cards from triggering link navigations while editing
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button, [contenteditable]")) return;
      e.stopPropagation();
    }, true);
  });
}

/** Setup + Add and × Remove controls */
function setupAddRemoveControls(config, reRender) {
  // 1. Remove buttons on Services, Projects, Process steps, Certificates, Achievements
  document.querySelectorAll("[data-item-type]").forEach((item) => {
    if (item.querySelector(".edit-remove-btn")) return;
    const type = item.getAttribute("data-item-type");
    const index = Number(item.getAttribute("data-item-index"));
    const groupIndex = Number(item.getAttribute("data-group-index"));

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "edit-remove-btn";
    btn.setAttribute("aria-label", `Remove ${type}`);
    btn.textContent = "×";

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (type === "service") {
        (config.services || []).splice(index, 1);
      } else if (type === "project") {
        (config.projects || []).splice(index, 1);
      } else if (type === "process") {
        (config.process || []).splice(index, 1);
      } else if (type === "certificate") {
        (config.certificates || []).splice(index, 1);
      } else if (type === "achievement") {
        (config.achievements || []).splice(index, 1);
      } else if (type === "skill") {
        if (config.skills && config.skills[groupIndex] && config.skills[groupIndex].items) {
          config.skills[groupIndex].items.splice(index, 1);
        }
      }

      saveActiveConfig(config);
      reRender();
      initEditMode(config, reRender);
    });

    item.append(btn);
  });

  // 2. Add Service button
  const servicesList = document.getElementById("services-list");
  if (servicesList && !document.getElementById("btn-add-service")) {
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.id = "btn-add-service";
    addBtn.className = "edit-add-btn";
    addBtn.textContent = "+ Add service";
    addBtn.addEventListener("click", () => {
      config.services = config.services || [];
      config.services.push({
        title: "New Service",
        description: "Describe what you offer and who it helps."
      });
      saveActiveConfig(config);
      reRender();
      initEditMode(config, reRender);
    });
    servicesList.parentElement.append(addBtn);
  }

  // 3. Add Project button
  const workGrid = document.getElementById("work-grid");
  if (workGrid && !document.getElementById("btn-add-project")) {
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.id = "btn-add-project";
    addBtn.className = "edit-add-btn";
    addBtn.textContent = "+ Add project";
    addBtn.addEventListener("click", () => {
      config.projects = config.projects || [];
      config.projects.push({
        title: "New Project",
        summary: "One line summary of what this project does.",
        image: "",
        tags: ["Web", "Design"],
        liveUrl: "",
        repoUrl: "",
        year: new Date().getFullYear(),
        problem: "Describe the challenge.",
        role: "Describe your role.",
        tools: ["HTML", "CSS"],
        result: "Describe the outcome.",
        learned: "Key technical lesson."
      });
      saveActiveConfig(config);
      reRender();
      initEditMode(config, reRender);
    });
    workGrid.parentElement.append(addBtn);
  }

  // 4. Add Skill buttons for each group
  document.querySelectorAll("[data-group-index]").forEach((groupEl) => {
    const groupIdx = Number(groupEl.getAttribute("data-group-index"));
    if (groupEl.querySelector(".btn-add-skill")) return;
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "edit-add-btn btn-add-skill";
    addBtn.textContent = "+ Add skill";
    addBtn.style.marginTop = "0.5rem";
    addBtn.addEventListener("click", () => {
      if (config.skills && config.skills[groupIdx]) {
        config.skills[groupIdx].items = config.skills[groupIdx].items || [];
        config.skills[groupIdx].items.push("New Skill");
        saveActiveConfig(config);
        reRender();
        initEditMode(config, reRender);
      }
    });
    groupEl.append(addBtn);
  });

  // 5. Add Certificate button
  const certContainer = document.getElementById("timeline-certificates");
  if (certContainer && !document.getElementById("btn-add-cert")) {
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.id = "btn-add-cert";
    addBtn.className = "edit-add-btn";
    addBtn.textContent = "+ Add certificate";
    addBtn.addEventListener("click", () => {
      config.certificates = config.certificates || [];
      config.certificates.unshift({
        title: "New Certificate",
        issuer: "Issuer Name",
        date: new Date().toISOString().slice(0, 7),
        link: ""
      });
      saveActiveConfig(config);
      reRender();
      initEditMode(config, reRender);
    });
    certContainer.append(addBtn);
  }
}

/** Setup fixed bottom toolbar and dialogs */
function setupToolbar(config, reRender) {
  if (document.getElementById("edit-toolbar")) return;

  const toolbar = document.createElement("aside");
  toolbar.id = "edit-toolbar";
  toolbar.className = "edit-toolbar";
  toolbar.setAttribute("aria-label", "Edit Mode Toolbar");

  const storageOk = isStorageAvailable();

  toolbar.innerHTML = `
    <div class="edit-toolbar__container">
      <div class="edit-toolbar__badge">
        <span class="edit-toolbar__dot"></span>
        <span>Edit Mode</span>
        ${!storageOk ? '<span class="edit-storage-warning">Storage disabled: changes won\'t persist</span>' : ""}
      </div>
      <div class="edit-toolbar__actions">
        <button type="button" class="edit-toolbar__btn" id="btn-edit-details">Details</button>
        <button type="button" class="edit-toolbar__btn" id="btn-edit-photo">Photo</button>
        <button type="button" class="edit-toolbar__btn" id="btn-edit-export">Export</button>
        <button type="button" class="edit-toolbar__btn edit-toolbar__btn--reset" id="btn-edit-reset">Reset</button>
        <button type="button" class="edit-toolbar__btn edit-toolbar__btn--lock" id="btn-edit-lock">Lock</button>
      </div>
    </div>
  `;
  document.body.append(toolbar);

  // Hidden file input for Photo
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.style.display = "none";
  document.body.append(fileInput);

  document.getElementById("btn-edit-photo").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    if (fileInput.files && fileInput.files[0]) {
      processImageFile(fileInput.files[0], (dataUrl) => {
        config.photo = dataUrl;
        saveActiveConfig(config);
        const heroImg = document.querySelector(".hero__frame img");
        if (heroImg) heroImg.src = dataUrl;
        else reRender();
      });
    }
  });

  // Details dialog
  setupDetailsDialog(config, reRender);

  // Export dialog
  setupExportDialog(config);

  // Reset button
  document.getElementById("btn-edit-reset").addEventListener("click", () => {
    if (confirm("Reset all edits to the default portfolio content? This cannot be undone.")) {
      resetActiveConfig();
      window.location.reload();
    }
  });

  // Lock button
  document.getElementById("btn-edit-lock").addEventListener("click", () => {
    saveActiveConfig(config);
    window.location.hash = "";
    window.location.reload();
  });
}

/** Setup Details dialog for contact and social links */
function setupDetailsDialog(config, reRender) {
  let dialog = document.getElementById("edit-details-dialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "edit-details-dialog";
    dialog.className = "edit-dialog";
    document.body.append(dialog);
  }

  const socials = config.socials || {};

  dialog.innerHTML = `
    <div class="edit-dialog__head">
      <h2 class="edit-dialog__title">Contact & Social Links</h2>
      <button type="button" class="edit-remove-btn" id="btn-close-details" style="position:static;" aria-label="Close">×</button>
    </div>
    <form class="edit-dialog__body" id="details-form">
      <div class="edit-field">
        <label for="detail-email">Email</label>
        <input type="email" id="detail-email" value="${config.email || ""}">
      </div>
      <div class="edit-field">
        <label for="detail-whatsapp">WhatsApp (digits only, e.g. 910000000000)</label>
        <input type="tel" id="detail-whatsapp" value="${config.whatsapp || ""}">
      </div>
      <div class="edit-field">
        <label for="detail-location">Location</label>
        <input type="text" id="detail-location" value="${config.location || ""}">
      </div>
      <div class="edit-field">
        <label for="detail-resume">Resume URL (optional)</label>
        <input type="text" id="detail-resume" value="${config.resumeUrl || ""}">
      </div>
      <div class="edit-field">
        <label for="detail-github">GitHub Profile URL</label>
        <input type="url" id="detail-github" value="${socials.github || ""}">
      </div>
      <div class="edit-field">
        <label for="detail-linkedin">LinkedIn Profile URL</label>
        <input type="url" id="detail-linkedin" value="${socials.linkedin || ""}">
      </div>
      <div class="edit-field">
        <label for="detail-instagram">Instagram Profile URL</label>
        <input type="url" id="detail-instagram" value="${socials.instagram || ""}">
      </div>
      <div class="edit-dialog__actions">
        <button type="button" class="btn btn--primary" id="btn-save-details">Done</button>
      </div>
    </form>
  `;

  const btnOpen = document.getElementById("btn-edit-details");
  const btnClose = dialog.querySelector("#btn-close-details");
  const btnDone = dialog.querySelector("#btn-save-details");

  const saveDetails = () => {
    config.email = dialog.querySelector("#detail-email").value.trim();
    config.whatsapp = dialog.querySelector("#detail-whatsapp").value.trim();
    config.location = dialog.querySelector("#detail-location").value.trim();
    config.resumeUrl = dialog.querySelector("#detail-resume").value.trim();
    config.socials = config.socials || {};
    config.socials.github = dialog.querySelector("#detail-github").value.trim();
    config.socials.linkedin = dialog.querySelector("#detail-linkedin").value.trim();
    config.socials.instagram = dialog.querySelector("#detail-instagram").value.trim();

    saveActiveConfig(config);
    reRender();
    initEditMode(config, reRender);
    dialog.close();
  };

  btnOpen.addEventListener("click", () => dialog.showModal());
  btnClose.addEventListener("click", () => dialog.close());
  btnDone.addEventListener("click", saveDetails);
}

/** Setup Export dialog showing pretty JSON and Copy button */
function setupExportDialog(config) {
  let dialog = document.getElementById("edit-export-dialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "edit-export-dialog";
    dialog.className = "edit-dialog";
    document.body.append(dialog);
  }

  dialog.innerHTML = `
    <div class="edit-dialog__head">
      <h2 class="edit-dialog__title">Export Content JSON</h2>
      <button type="button" class="edit-remove-btn" id="btn-close-export" style="position:static;" aria-label="Close">×</button>
    </div>
    <div class="edit-dialog__body">
      <textarea class="edit-json-box" id="export-json-area" readonly></textarea>
      <div class="edit-dialog__note">
        <strong>Important Limitation:</strong> Changes made here are saved in your current browser only. To make your changes visible to all visitors, click <em>Copy JSON</em>, paste it into <code>SITE_CONFIG</code> in <code>js/config.js</code>, and redeploy.
      </div>
    </div>
    <div class="edit-dialog__actions">
      <button type="button" class="btn btn--primary" id="btn-copy-export">Copy JSON</button>
    </div>
  `;

  const btnOpen = document.getElementById("btn-edit-export");
  const btnClose = dialog.querySelector("#btn-close-export");
  const btnCopy = dialog.querySelector("#btn-copy-export");
  const textArea = dialog.querySelector("#export-json-area");

  btnOpen.addEventListener("click", () => {
    textArea.value = JSON.stringify(config, null, 2);
    dialog.showModal();
  });

  btnClose.addEventListener("click", () => dialog.close());

  btnCopy.addEventListener("click", () => {
    textArea.select();
    navigator.clipboard.writeText(textArea.value).then(() => {
      const orig = btnCopy.textContent;
      btnCopy.textContent = "Copied to Clipboard!";
      setTimeout(() => (btnCopy.textContent = orig), 2000);
    });
  });
}

