const $ = id => document.getElementById(id);
const form = $("resumeForm");
const preview = $("previewContent");
const resume = $("resumePreview");
const totalSteps = 8;
let currentStep = 0;

// ===== Helpers =====
const escapeHTML = text => text.replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const clean = text => escapeHTML(text.trim()).replace(/\n/g, "<br>");
const value = id => clean($(id).value);
const section = (title, body) =>
    body ? `<section class="resume-section"><h3>${title}</h3>${body}</section>` : "";

// Builds all entries of one type. The first field is the heading.
function entries(type, fields, prefixes = {}) {
    return [...document.querySelectorAll(`.${type}-entry`)].map(entry => {
        const lines = fields.map((name, i) => {
            const text = clean(entry.querySelector("." + name).value);
            if (!text) return "";
            const tag = i === 0 ? "h4" : "p";
            return `<${tag}>${prefixes[name] || ""}${text}</${tag}>`;
        }).join("");
        return lines && `<div class="resume-item">${lines}</div>`;
    }).join("");
}

// ===== Live preview =====
function updateResume() {
    const name = value("fullName");
    const contact = ["email", "phone", "location"].map(value).filter(Boolean).join(" · ");
    const links = ["linkedin", "portfolio"].map(value).filter(Boolean).join(" · ");
    const objective = value("objective");
    const skills = value("skills");
    let html = "";

    if (name || contact || links) {
        html += `<header class="resume-header">
            ${name && `<h1>${name}</h1>`}
            ${contact && `<p>${contact}</p>`}
            ${links && `<p>${links}</p>`}
        </header>`;
    }

    html += section("Career Objective", objective && `<p>${objective}</p>`);
    html += section("Education", entries("education",
        ["degree", "college", "graduation", "cgpa"], { cgpa: "CGPA / Percentage: " }));
    html += section("Technical Skills", skills && `<p>${skills}</p>`);
    html += section("Work Experience", entries("experience",
        ["jobTitle", "companyName", "experienceDuration", "experienceDescription"]));
    html += section("Internships", entries("internship",
        ["internshipRole", "internshipCompany", "internshipDuration", "internshipDescription"]));
    html += section("Projects", entries("project",
        ["projectName", "projectTechnologies", "projectDescription"], { projectTechnologies: "Technologies: " }));
    html += section("Certifications", entries("certification",
        ["certificateName", "certificateOrganization", "certificateYear"]));
    html += section("Achievements", entries("achievement",
        ["achievementTitle", "achievementDescription"]));

    preview.innerHTML = html || `<div class="empty-preview"><span>✦</span>
        <h3>Your resume will appear here</h3>
        <p>Start filling in your details to see the preview.</p></div>`;
}

// ===== Add and remove entries =====
["education", "experience", "internship", "project", "certification", "achievement"].forEach(type => {
    const button = $("add" + type[0].toUpperCase() + type.slice(1) + "Btn");
    button.addEventListener("click", () => {
        const container = $(type + "Container");
        const entry = container.firstElementChild.cloneNode(true);
        entry.querySelectorAll("input, textarea").forEach(field => field.value = "");
        entry.insertAdjacentHTML("beforeend",
            `<button type="button" class="remove-btn">Remove ${type} ×</button>`);
        container.appendChild(entry);
    });
});

form.addEventListener("click", event => {
    if (!event.target.classList.contains("remove-btn")) return;
    const entry = event.target.closest(".repeat-entry");
    entry.classList.add("leaving");
    setTimeout(() => { entry.remove(); updateResume(); }, 250);
});

form.addEventListener("input", updateResume);
form.addEventListener("submit", event => event.preventDefault());

// ===== Step navigation =====
function showStep(step) {
    currentStep = (step + totalSteps) % totalSteps;
    document.querySelectorAll(".form-step").forEach((panel, i) =>
        panel.classList.toggle("active", i === currentStep));
    document.querySelectorAll(".step-tab").forEach((tab, i) =>
        tab.classList.toggle("active", i === currentStep));
    $("stepNumber").textContent = String(currentStep + 1).padStart(2, "0");
    $("progressBar").style.width = `${((currentStep + 1) / totalSteps) * 100}%`;
    $("prevStepBtn").disabled = currentStep === 0;
    $("nextStepBtn").textContent =
        currentStep === totalSteps - 1 ? "Back to personal ↑" : "Next section →";
}


document.querySelectorAll(".step-tab").forEach((tab, i) =>
    tab.addEventListener("click", () => showStep(i)));
$("prevStepBtn").addEventListener("click", () => showStep(currentStep - 1));
$("nextStepBtn").addEventListener("click", () => showStep(currentStep + 1));

// ===== Templates =====
const cards = document.querySelectorAll(".template-card");

function setTemplate(template) {
    resume.classList.toggle("template-modern", template === "modern");
    resume.classList.toggle("template-classic", template === "classic");
    cards.forEach(card => {
        const selected = card.dataset.template === template;
        card.classList.toggle("selected", selected);
        card.setAttribute("aria-pressed", selected);
    });
    resume.animate([{ opacity: 0 }, { opacity: 1 }], 350);
}


cards.forEach(card =>
    card.addEventListener("click", () => setTemplate(card.dataset.template)));

// ===== Reset and download =====
$("resetBtn").addEventListener("click", () => {
    if (!confirm("Clear all the information you've entered?")) return;
    form.reset();
    document.querySelectorAll(".repeat-entry:not(:first-child)").forEach(entry => entry.remove());
    setTemplate("classic");
    showStep(0);
    updateResume();
});

const download = document.createElement("button");
download.type = "button";
download.className = "btn btn-primary";
download.textContent = "Download PDF";
download.addEventListener("click", () => window.print());
document.querySelector(".nav-buttons").appendChild(download);

// ===== Fade in sections on scroll =====
const observer = new IntersectionObserver(items => items.forEach(item => {
    if (!item.isIntersecting) return;
    item.target.classList.add("in");
    observer.unobserve(item.target);
}));
document.querySelectorAll(".design-section, .preview-section").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
});

showStep(0);
updateResume();