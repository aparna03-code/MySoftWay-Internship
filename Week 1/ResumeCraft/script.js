
const form = document.getElementById("resumeForm");
const preview = document.getElementById("previewContent");
const resumePreview = document.getElementById("resumePreview");

let currentStep = 0;
const totalSteps = 8;

// =========================================
// 1. ESCAPE HTML
// =========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getValue(element, selector) {
    const field = element.querySelector(selector);
    return field ? field.value.trim() : "";
}

// =========================================
// 2. ADD REPEATABLE ENTRIES
// =========================================

function addEntry(containerId, className, fields, buttonText) {
    const container = document.getElementById(containerId);

    const entry = document.createElement("div");
    entry.className = `${className} repeat-entry`;

    const fieldsHTML = fields.map(field => `
        <div class="field ${field.full ? "field-full" : ""}">
            <label>${escapeHTML(field.label)}</label>

            ${field.type === "textarea"
                ? `<textarea class="${field.className}" placeholder="${field.placeholder || ""}"></textarea>`
                : `<input type="text" class="${field.className}" placeholder="${field.placeholder || ""}">`}
        </div>
    `).join("");

    entry.innerHTML = `
        <div class="form-grid">
            ${fieldsHTML}
        </div>

        <button type="button" class="remove-btn">
            ${buttonText} ×
        </button>
    `;

    container.appendChild(entry);
    updateResume();
}

// =========================================
// 3. ENTRY CONFIGURATIONS
// =========================================

const entryConfigs = [

    ["addEducationBtn", "educationContainer", "education-entry", [
        { label: "College / University", className: "college", placeholder: "Institution name" },
        { label: "Degree", className: "degree", placeholder: "Degree" },
        { label: "Graduation year", className: "graduation", placeholder: "2027" },
        { label: "CGPA / Percentage", className: "cgpa", placeholder: "e.g. 8.2 CGPA" }
    ], "Remove education"],

    ["addExperienceBtn", "experienceContainer", "experience-entry", [
        { label: "Job title", className: "jobTitle", placeholder: "Job title" },
        { label: "Company name", className: "companyName", placeholder: "Company" },
        { label: "Duration", className: "experienceDuration", placeholder: "e.g. Jun 2025 – Aug 2025", full: true },
        { label: "Description", className: "experienceDescription", type: "textarea", placeholder: "Responsibilities and achievements...", full: true }
    ], "Remove experience"],

    ["addInternshipBtn", "internshipContainer", "internship-entry", [
        { label: "Internship role", className: "internshipRole", placeholder: "Intern role" },
        { label: "Company name", className: "internshipCompany", placeholder: "Company" },
        { label: "Duration", className: "internshipDuration", placeholder: "e.g. 1 month", full: true },
        { label: "Description", className: "internshipDescription", type: "textarea", placeholder: "What did you work on?", full: true }
    ], "Remove internship"],

    ["addProjectBtn", "projectContainer", "project-entry", [
        { label: "Project name", className: "projectName", placeholder: "Project title", full: true },
        { label: "Technologies used", className: "projectTechnologies", placeholder: "Java, React, MySQL...", full: true },
        { label: "Project description", className: "projectDescription", type: "textarea", placeholder: "What does the project do?", full: true }
    ], "Remove project"],

    ["addCertificationBtn", "certificationContainer", "certification-entry", [
        { label: "Certificate name", className: "certificateName", placeholder: "Certification title" },
        { label: "Issuing organization", className: "certificateOrganization", placeholder: "Organization" },
        { label: "Year", className: "certificateYear", placeholder: "2026" }
    ], "Remove certification"],

    ["addAchievementBtn", "achievementContainer", "achievement-entry", [
        { label: "Achievement title", className: "achievementTitle", placeholder: "Achievement or award", full: true },
        { label: "Description", className: "achievementDescription", type: "textarea", placeholder: "Add a little context...", full: true }
    ], "Remove achievement"]

];

// =========================================
// 4. ADD BUTTON EVENTS
// =========================================

entryConfigs.forEach(([buttonId, containerId, className, fields, buttonText]) => {

    document.getElementById(buttonId).addEventListener("click", () => {

        addEntry(containerId, className, fields, buttonText);

    });

});

// =========================================
// 5. REMOVE ENTRY
// =========================================

form.addEventListener("click", event => {

    if (event.target.classList.contains("remove-btn")) {

        const entry = event.target.closest(
            ".education-entry, .experience-entry, .internship-entry, .project-entry, .certification-entry, .achievement-entry"
        );

        if (entry) {
            entry.remove();
            updateResume();
        }

    }

});

// =========================================
// 6. CREATE RESUME SECTIONS
// =========================================

function createSection(title, content) {

    if (!content) return "";

    return `
        <section class="resume-section">
            <h3>${title}</h3>
            ${content}
        </section>
    `;

}

function collectEntries(selector, renderer) {

    return [...document.querySelectorAll(selector)]
        .map(renderer)
        .filter(Boolean)
        .join("");

}

// =========================================
// 7. UPDATE RESUME PREVIEW
// =========================================

function updateResume() {

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const location = document.getElementById("location").value.trim();
    const linkedin = document.getElementById("linkedin").value.trim();
    const portfolio = document.getElementById("portfolio").value.trim();
    const objective = document.getElementById("objective").value.trim();

    const hasPersonal = [
        fullName, email, phone, location, linkedin, portfolio
    ].some(Boolean);

    let html = "";

    // PERSONAL INFORMATION

    if (hasPersonal) {

        const contact = [email, phone, location]
            .filter(Boolean)
            .map(escapeHTML)
            .join(" · ");

        const links = [linkedin, portfolio]
            .filter(Boolean)
            .map(escapeHTML)
            .join(" · ");

        html += `
            <header class="resume-header">

                ${fullName ? `<h1>${escapeHTML(fullName)}</h1>` : ""}

                ${contact ? `<p>${contact}</p>` : ""}

                ${links ? `<p>${links}</p>` : ""}

            </header>
        `;

    }

    // CAREER OBJECTIVE

    html += createSection(
        "Career Objective",
        objective
            ? `<p>${escapeHTML(objective).replace(/\n/g, "<br>")}</p>`
            : ""
    );

    // EDUCATION

    const education = collectEntries(".education-entry", entry => {

        const college = getValue(entry, ".college");
        const degree = getValue(entry, ".degree");
        const year = getValue(entry, ".graduation");
        const cgpa = getValue(entry, ".cgpa");

        if (![college, degree, year, cgpa].some(Boolean)) return "";

        return `
            <div class="resume-item">

                ${degree ? `<h4>${escapeHTML(degree)}</h4>` : ""}

                ${college ? `<p>${escapeHTML(college)}</p>` : ""}

                ${year ? `<p>${escapeHTML(year)}</p>` : ""}

                ${cgpa ? `<p>CGPA / Percentage: ${escapeHTML(cgpa)}</p>` : ""}

            </div>
        `;

    });

    html += createSection("Education", education);

    // TECHNICAL SKILLS

    const skills = document.getElementById("skills").value.trim();

    html += createSection(
        "Technical Skills",
        skills
            ? `<p>${escapeHTML(skills).replace(/\n/g, "<br>")}</p>`
            : ""
    );

    // WORK EXPERIENCE

    const experience = collectEntries(".experience-entry", entry => {

        const title = getValue(entry, ".jobTitle");
        const company = getValue(entry, ".companyName");
        const duration = getValue(entry, ".experienceDuration");
        const description = getValue(entry, ".experienceDescription");

        if (![title, company, duration, description].some(Boolean)) return "";

        return `
            <div class="resume-item">

                ${title ? `<h4>${escapeHTML(title)}</h4>` : ""}

                ${company ? `<p>${escapeHTML(company)}</p>` : ""}

                ${duration ? `<p>${escapeHTML(duration)}</p>` : ""}

                ${description
                    ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                    : ""}

            </div>
        `;

    });

    html += createSection("Work Experience", experience);

    // INTERNSHIPS

    const internships = collectEntries(".internship-entry", entry => {

        const role = getValue(entry, ".internshipRole");
        const company = getValue(entry, ".internshipCompany");
        const duration = getValue(entry, ".internshipDuration");
        const description = getValue(entry, ".internshipDescription");

        if (![role, company, duration, description].some(Boolean)) return "";

        return `
            <div class="resume-item">

                ${role ? `<h4>${escapeHTML(role)}</h4>` : ""}

                ${company ? `<p>${escapeHTML(company)}</p>` : ""}

                ${duration ? `<p>${escapeHTML(duration)}</p>` : ""}

                ${description
                    ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                    : ""}

            </div>
        `;

    });

    html += createSection("Internships", internships);

    // PROJECTS

    const projects = collectEntries(".project-entry", entry => {

        const name = getValue(entry, ".projectName");
        const tech = getValue(entry, ".projectTechnologies");
        const description = getValue(entry, ".projectDescription");

        if (![name, tech, description].some(Boolean)) return "";

        return `
            <div class="resume-item">

                ${name ? `<h4>${escapeHTML(name)}</h4>` : ""}

                ${tech
                    ? `<p><strong>Technologies:</strong> ${escapeHTML(tech)}</p>`
                    : ""}

                ${description
                    ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                    : ""}

            </div>
        `;

    });

    html += createSection("Projects", projects);

    // CERTIFICATIONS

    const certifications = collectEntries(".certification-entry", entry => {

        const name = getValue(entry, ".certificateName");
        const org = getValue(entry, ".certificateOrganization");
        const year = getValue(entry, ".certificateYear");

        if (![name, org, year].some(Boolean)) return "";

        return `
            <div class="resume-item">

                ${name ? `<h4>${escapeHTML(name)}</h4>` : ""}

                ${org ? `<p>${escapeHTML(org)}</p>` : ""}

                ${year ? `<p>${escapeHTML(year)}</p>` : ""}

            </div>
        `;

    });

    html += createSection("Certifications", certifications);

    // ACHIEVEMENTS

    const achievements = collectEntries(".achievement-entry", entry => {

        const title = getValue(entry, ".achievementTitle");
        const description = getValue(entry, ".achievementDescription");

        if (![title, description].some(Boolean)) return "";

        return `
            <div class="resume-item">

                ${title ? `<h4>${escapeHTML(title)}</h4>` : ""}

                ${description
                    ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                    : ""}

            </div>
        `;

    });

    html += createSection("Achievements", achievements);

    // DISPLAY PREVIEW

    preview.innerHTML = html || `
        <div class="empty-preview">

            <span>✦</span>

            <h3>Your resume will appear here</h3>

            <p>Start filling in your details to see the preview.</p>

        </div>
    `;

}

// =========================================
// 8. LIVE PREVIEW
// =========================================

form.addEventListener("input", updateResume);

// =========================================
// 9. SECTION NAVIGATION
// =========================================

function showStep(step) {

    currentStep = Math.max(0, Math.min(totalSteps - 1, step));

    // Show active form section

    document.querySelectorAll(".form-step").forEach(panel => {

        panel.classList.toggle(
            "active",
            Number(panel.dataset.panel) === currentStep
        );

    });

    // Update navigation tabs

    document.querySelectorAll(".step-tab").forEach(tab => {

        const active = Number(tab.dataset.step) === currentStep;

        tab.classList.toggle("active", active);

        tab.setAttribute("aria-current", active ? "step" : "false");

    });

    // Update step number

    document.getElementById("stepNumber").textContent =
        String(currentStep + 1).padStart(2, "0");

    // Update progress bar

    document.getElementById("progressBar").style.width =
        `${((currentStep + 1) / totalSteps) * 100}%`;

    // Previous button

    document.getElementById("prevStepBtn").disabled =
        currentStep === 0;

    // Next button

    const next = document.getElementById("nextStepBtn");

    next.textContent =
        currentStep === totalSteps - 1
            ? "Back to personal ↑"
            : "Next section →";

    // Scroll active tab into view

    const activeTab = document.querySelector(
        `.step-tab[data-step="${currentStep}"]`
    );

    if (activeTab) {

        activeTab.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
        });

    }

}

// =========================================
// 10. NAVIGATION BUTTON EVENTS
// =========================================

document.querySelectorAll(".step-tab").forEach(tab => {

    tab.addEventListener("click", () => {

        showStep(Number(tab.dataset.step));

    });

});

document.getElementById("prevStepBtn").addEventListener("click", () => {

    showStep(currentStep - 1);

});

document.getElementById("nextStepBtn").addEventListener("click", () => {

    showStep(
        currentStep === totalSteps - 1
            ? 0
            : currentStep + 1
    );

});

// =========================================
// 11. RESUME TEMPLATE SWITCHING
// =========================================

document.querySelectorAll(".template-card").forEach(card => {

    card.addEventListener("click", () => {

        const template = card.dataset.template;

        resumePreview.classList.toggle(
            "template-modern",
            template === "modern"
        );

        resumePreview.classList.toggle(
            "template-classic",
            template === "classic"
        );

        document.querySelectorAll(".template-card").forEach(item => {

            const selected = item === card;

            item.classList.toggle("selected", selected);

            item.setAttribute("aria-pressed", String(selected));

        });

    });

});

// =========================================
// 12. RESET FORM
// =========================================

document.getElementById("resetBtn").addEventListener("click", () => {

    if (!confirm("Clear all the information you've entered?")) return;

    form.reset();

    // Keep only the first entry in each section

    [
        ".education-entry",
        ".experience-entry",
        ".internship-entry",
        ".project-entry",
        ".certification-entry",
        ".achievement-entry"

    ].forEach(selector => {

        document.querySelectorAll(selector).forEach((entry, index) => {

            if (index > 0) {
                entry.remove();
            }

        });

    });

    // Reset template to Classic

    document.querySelectorAll(".template-card").forEach(card => {

        const selected = card.dataset.template === "classic";

        card.classList.toggle("selected", selected);

        card.setAttribute("aria-pressed", String(selected));

    });

    resumePreview.classList.remove("template-modern");

    resumePreview.classList.add("template-classic");

    // Return to first section

    showStep(0);

    updateResume();

});

// =========================================
// 14. INITIALIZE WEBSITE
// =========================================

showStep(0);

updateResume();
