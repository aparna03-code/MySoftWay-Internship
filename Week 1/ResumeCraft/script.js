
// ==========================================
// GET HTML ELEMENTS
// ==========================================

const form = document.getElementById("resumeForm");
const preview = document.getElementById("previewContent");


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


// ==========================================
// GET FIELD VALUE
// ==========================================

function getValue(element, selector) {
    const field = element.querySelector(selector);
    return field ? field.value.trim() : "";
}


// ==========================================
// ADD NEW ENTRY
// ==========================================

function addEntry(containerId, className, fields, buttonText) {

    const container = document.getElementById(containerId);

    const entry = document.createElement("div");
    entry.className = className;

    let fieldsHTML = "";

    fields.forEach(function(field) {

        fieldsHTML += `
            <label>${field.label}</label>
            ${field.type === "textarea"
                ? `<textarea class="${field.className}"></textarea>`
                : `<input type="text" class="${field.className}">`
            }
        `;

    });

    entry.innerHTML = `
        ${fieldsHTML}
        <button type="button" class="remove-btn">
            ${buttonText}
        </button>
    `;

    container.appendChild(entry);

    updateResume();
}


// ==========================================
// ADD EDUCATION
// ==========================================

document.getElementById("addEducationBtn").addEventListener("click", function() {

    addEntry(
        "educationContainer",
        "education-entry",
        [
            { label: "College / University", className: "college" },
            { label: "Degree", className: "degree" },
            { label: "Graduation Year", className: "graduation" },
            { label: "CGPA / Percentage", className: "cgpa" }
        ],
        "Remove Education"
    );

});


// ==========================================
// ADD WORK EXPERIENCE
// ==========================================

document.getElementById("addExperienceBtn").addEventListener("click", function() {

    addEntry(
        "experienceContainer",
        "experience-entry",
        [
            { label: "Job Title", className: "jobTitle" },
            { label: "Company Name", className: "companyName" },
            { label: "Duration", className: "experienceDuration" },
            { label: "Description", className: "experienceDescription", type: "textarea" }
        ],
        "Remove Experience"
    );

});


// ==========================================
// ADD INTERNSHIP
// ==========================================

document.getElementById("addInternshipBtn").addEventListener("click", function() {

    addEntry(
        "internshipContainer",
        "internship-entry",
        [
            { label: "Internship Role", className: "internshipRole" },
            { label: "Company Name", className: "internshipCompany" },
            { label: "Duration", className: "internshipDuration" },
            { label: "Description", className: "internshipDescription", type: "textarea" }
        ],
        "Remove Internship"
    );

});


// ==========================================
// ADD PROJECT
// ==========================================

document.getElementById("addProjectBtn").addEventListener("click", function() {

    addEntry(
        "projectContainer",
        "project-entry",
        [
            { label: "Project Name", className: "projectName" },
            { label: "Technologies Used", className: "projectTechnologies" },
            { label: "Project Description", className: "projectDescription", type: "textarea" }
        ],
        "Remove Project"
    );

});


// ==========================================
// ADD CERTIFICATION
// ==========================================

document.getElementById("addCertificationBtn").addEventListener("click", function() {

    addEntry(
        "certificationContainer",
        "certification-entry",
        [
            { label: "Certification Name", className: "certificateName" },
            { label: "Issuing Organization", className: "certificateOrganization" },
            { label: "Year", className: "certificateYear" }
        ],
        "Remove Certification"
    );

});


// ==========================================
// ADD ACHIEVEMENT
// ==========================================

document.getElementById("addAchievementBtn").addEventListener("click", function() {

    addEntry(
        "achievementContainer",
        "achievement-entry",
        [
            { label: "Achievement Title", className: "achievementTitle" },
            { label: "Description", className: "achievementDescription", type: "textarea" }
        ],
        "Remove Achievement"
    );

});


// ==========================================
// REMOVE ENTRY
// ==========================================

form.addEventListener("click", function(event) {

    if (event.target.classList.contains("remove-btn")) {

        event.target.closest(
            ".education-entry, .experience-entry, .internship-entry, .project-entry, .certification-entry, .achievement-entry"
        ).remove();

        updateResume();
    }

});


// ==========================================
// CREATE RESUME SECTION
// ==========================================

function createSection(title, content) {

    if (!content) {
        return "";
    }

    return `
        <div class="resume-section">
            <h3>${title}</h3>
            ${content}
        </div>
    `;
}


// ==========================================
// UPDATE RESUME
// ==========================================

function updateResume() {

    let resumeHTML = "";


// ==========================================
// PERSONAL INFORMATION
// ==========================================

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const location = document.getElementById("location").value.trim();
    const linkedin = document.getElementById("linkedin").value.trim();
    const portfolio = document.getElementById("portfolio").value.trim();

    if (fullName || email || phone || location || linkedin || portfolio) {

        resumeHTML += `
            <div class="resume-header">

                ${fullName ? `<h1>${escapeHTML(fullName)}</h1>` : ""}

                <p>
                    ${[email, phone, location]
                        .filter(Boolean)
                        .map(escapeHTML)
                        .join(" | ")}
                </p>

                <p>
                    ${linkedin ? escapeHTML(linkedin) : ""}
                    ${linkedin && portfolio ? " | " : ""}
                    ${portfolio ? escapeHTML(portfolio) : ""}
                </p>

            </div>
        `;
    }


// ==========================================
// CAREER OBJECTIVE
// ==========================================

    const objective = document.getElementById("objective").value.trim();

    resumeHTML += createSection(
        "CAREER OBJECTIVE",
        objective
            ? `<p>${escapeHTML(objective).replace(/\n/g, "<br>")}</p>`
            : ""
    );


// ==========================================
// EDUCATION
// ==========================================

    let educationHTML = "";

    document.querySelectorAll(".education-entry").forEach(function(entry) {

        const college = getValue(entry, ".college");
        const degree = getValue(entry, ".degree");
        const graduation = getValue(entry, ".graduation");
        const cgpa = getValue(entry, ".cgpa");

        if (college || degree || graduation || cgpa) {

            educationHTML += `
                <div class="resume-item">

                    ${degree ? `<h4>${escapeHTML(degree)}</h4>` : ""}

                    ${college ? `<p>${escapeHTML(college)}</p>` : ""}

                    ${graduation ? `<p>${escapeHTML(graduation)}</p>` : ""}

                    ${cgpa ? `<p>CGPA / Percentage: ${escapeHTML(cgpa)}</p>` : ""}

                </div>
            `;
        }

    });

    resumeHTML += createSection("EDUCATION", educationHTML);


// ==========================================
// TECHNICAL SKILLS
// ==========================================

    const skills = document.getElementById("skills").value.trim();

    resumeHTML += createSection(
        "TECHNICAL SKILLS",
        skills
            ? `<p>${escapeHTML(skills).replace(/\n/g, "<br>")}</p>`
            : ""
    );


// ==========================================
// WORK EXPERIENCE
// ==========================================

    let experienceHTML = "";

    document.querySelectorAll(".experience-entry").forEach(function(entry) {

        const jobTitle = getValue(entry, ".jobTitle");
        const company = getValue(entry, ".companyName");
        const duration = getValue(entry, ".experienceDuration");
        const description = getValue(entry, ".experienceDescription");

        if (jobTitle || company || duration || description) {

            experienceHTML += `
                <div class="resume-item">

                    ${jobTitle ? `<h4>${escapeHTML(jobTitle)}</h4>` : ""}

                    ${company ? `<p>${escapeHTML(company)}</p>` : ""}

                    ${duration ? `<p>${escapeHTML(duration)}</p>` : ""}

                    ${description
                        ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                        : ""
                    }

                </div>
            `;
        }

    });

    resumeHTML += createSection("WORK EXPERIENCE", experienceHTML);


// ==========================================
// INTERNSHIPS
// ==========================================

    let internshipHTML = "";

    document.querySelectorAll(".internship-entry").forEach(function(entry) {

        const role = getValue(entry, ".internshipRole");
        const company = getValue(entry, ".internshipCompany");
        const duration = getValue(entry, ".internshipDuration");
        const description = getValue(entry, ".internshipDescription");

        if (role || company || duration || description) {

            internshipHTML += `
                <div class="resume-item">

                    ${role ? `<h4>${escapeHTML(role)}</h4>` : ""}

                    ${company ? `<p>${escapeHTML(company)}</p>` : ""}

                    ${duration ? `<p>${escapeHTML(duration)}</p>` : ""}

                    ${description
                        ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                        : ""
                    }

                </div>
            `;
        }

    });

    resumeHTML += createSection("INTERNSHIPS", internshipHTML);


// ==========================================
// PROJECTS
// ==========================================

    let projectsHTML = "";

    document.querySelectorAll(".project-entry").forEach(function(entry) {

        const projectName = getValue(entry, ".projectName");
        const technologies = getValue(entry, ".projectTechnologies");
        const description = getValue(entry, ".projectDescription");

        if (projectName || technologies || description) {

            projectsHTML += `
                <div class="resume-item">

                    ${projectName ? `<h4>${escapeHTML(projectName)}</h4>` : ""}

                    ${technologies
                        ? `<p><strong>Technologies:</strong> ${escapeHTML(technologies)}</p>`
                        : ""
                    }

                    ${description
                        ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                        : ""
                    }

                </div>
            `;
        }

    });

    resumeHTML += createSection("PROJECTS", projectsHTML);


// ==========================================
// CERTIFICATIONS
// ==========================================

    let certificationHTML = "";

    document.querySelectorAll(".certification-entry").forEach(function(entry) {

        const name = getValue(entry, ".certificateName");
        const organization = getValue(entry, ".certificateOrganization");
        const year = getValue(entry, ".certificateYear");

        if (name || organization || year) {

            certificationHTML += `
                <div class="resume-item">

                    ${name ? `<h4>${escapeHTML(name)}</h4>` : ""}

                    ${organization ? `<p>${escapeHTML(organization)}</p>` : ""}

                    ${year ? `<p>${escapeHTML(year)}</p>` : ""}

                </div>
            `;
        }

    });

    resumeHTML += createSection("CERTIFICATIONS", certificationHTML);


// ==========================================
// ACHIEVEMENTS
// ==========================================

    let achievementHTML = "";

    document.querySelectorAll(".achievement-entry").forEach(function(entry) {

        const title = getValue(entry, ".achievementTitle");
        const description = getValue(entry, ".achievementDescription");

        if (title || description) {

            achievementHTML += `
                <div class="resume-item">

                    ${title ? `<h4>${escapeHTML(title)}</h4>` : ""}

                    ${description
                        ? `<p>${escapeHTML(description).replace(/\n/g, "<br>")}</p>`
                        : ""
                    }

                </div>
            `;
        }

    });

    resumeHTML += createSection("ACHIEVEMENTS", achievementHTML);


// ==========================================
// DISPLAY RESUME
// ==========================================

    preview.innerHTML = resumeHTML;

}


// ==========================================
// LIVE PREVIEW
// ==========================================

form.addEventListener("input", updateResume);


// ==========================================
// RESET FORM
// ==========================================

document.getElementById("resetBtn").addEventListener("click", function() {

    form.reset();

    const entrySelectors = [
        ".education-entry",
        ".experience-entry",
        ".internship-entry",
        ".project-entry",
        ".certification-entry",
        ".achievement-entry"
    ];

    entrySelectors.forEach(function(selector) {

        const entries = document.querySelectorAll(selector);

        entries.forEach(function(entry, index) {

            if (index > 0) {
                entry.remove();
            }

        });

    });

    updateResume();

});


// ==========================================
// INITIAL PREVIEW
// ==========================================

updateResume();
