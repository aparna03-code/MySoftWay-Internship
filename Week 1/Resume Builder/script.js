const defaultResumeData = {
    personal: {
        name: "APARNA UMESH BHORE",
        location: "Salagare, Maharashtra, India",
        phone: "+91 7756902730",
        email: "aparnabhore14@gmail.com",
        linkedin: "linkedin.com/in/aparna-bhore-23018928a",
        github: "github.com/aparna03-code",
        portfolio: "Portfolio"
    },

    summary: "Final-year B.Tech (AI & Data Science) student with strong foundations in Core Java, Advanced Java (Spring Boot, Hibernate, JPA), SQL, OOP, DBMS, SDLC, and manual API testing. Built and deployed Java and full-stack applications with RESTful APIs, role-based access control (RBAC), and relational database persistence.",

    skills: [
        { category: "Programming Languages", details: "Core Java, Advanced Java, SQL, Python, JavaScript" },
        { category: "Backend & System Architecture", details: "Spring Boot, Spring Security, Spring Data JPA, Hibernate, Node.js, Express.js, RESTful APIs, JWT, RBAC, MVC Architecture" },
        { category: "Databases & Persistence", details: "SQL, MySQL, MongoDB, SQLite" },
        { category: "Testing & Quality", details: "Manual Testing, API Testing (Postman), Functional Testing, Debugging" },
        { category: "Core CS Fundamentals", details: "DSA, OOP, DBMS, Operating Systems, Computer Networks, SDLC" },
        { category: "Frontend & Mobile", details: "React.js, Android Studio, Web Speech API" },
        { category: "Developer Tools", details: "Git, GitHub, Postman, VS Code, EmailJS" },
        { category: "Professional Skills", details: "Communication, Team Collaboration, Problem Solving" },
        { category: "Data & AI", details: "Pandas, NumPy, EDA, Machine Learning, Gemini API" }
    ],

    experience: [
        {
            title: "MERN Full Stack Developer Intern",
            company: "Sunbeam Infotech Private Limited, Pune",
            date: "Dec 2025 – Jan 2026",
            description: [
                "Engineered a full-stack web portal using React.js, Node.js, Express.js, and MySQL, delivering end-to-end CRUD operations.",
                "Built RESTful APIs and manually tested them in Postman, verifying requests, responses, and error cases."
            ]
        }
    ],

    projects: [
        {
            name: "CareerLaunch – Job Portal & Recruitment Management System",
            technologies: "Java, Spring Boot, Spring Security, React.js, MySQL, Hibernate",
            description: [
                "Developed a multi-role recruitment platform connecting students, recruiters, and administrators.",
                "Designed RESTful APIs with Spring Boot and managed database persistence using Hibernate and MySQL.",
                "Integrated a responsive React.js frontend with secure authentication and role-specific dashboards."
            ]
        },
        {
            name: "Rating – Shop Discovery & Review Platform",
            technologies: "React.js, Node.js, Express.js, MongoDB, JWT, MVC",
            description: [
                "Engineered 25+ RESTful API endpoints supporting filtering, pagination, and owner analytics.",
                "Implemented RBAC for customers and shop owners using JWT authentication and bcrypt.",
                "Integrated Cloudinary media uploads and analytics dashboards."
            ]
        },
        {
            name: "Krushnai Aqua Water – Business Operations & Billing System",
            technologies: "Android, Java, SQLite, EmailJS",
            description: [
                "Developed an application managing delivery logistics, billing, and credit ledgers for 50–100 customers.",
                "Implemented offline-first data storage using SQLite.",
                "Automated daily operational reporting through EmailJS."
            ]
        },
        {
            name: "AI Interview Preparation Platform",
            technologies: "React.js, Node.js, MongoDB, Gemini API, JWT",
            description: [
                "Built an assessment system integrating Gemini API to generate technical questions and evaluate responses.",
                "Implemented JWT authentication and stored interview histories in MongoDB.",
                "Integrated browser Web Speech APIs for interactive voice-based testing."
            ]
        },
        {
            name: "DeepDetect – AI-Powered Media Analysis Platform",
            technologies: "MERN Stack, Generative AI, REST APIs",
            description: [
                "Developed a media verification system to inspect image, audio, and video assets.",
                "Engineered RESTful APIs and an interactive AI assistant module."
            ]
        }
    ],

    education: [
        {
            institution: "DKTE Society's Textile & Engineering Institute, Ichalkaranji",
            degree: "B.Tech, AI & Data Science (CGPA: 7.70)",
            year: "2023 – 2027"
        },
        {
            institution: "JSPB College of Science, Belanki",
            degree: "Higher Secondary Certificate (HSC: 65%)",
            year: "2021 – 2023"
        },
        {
            institution: "BSP Vidyalaya, Salagare",
            degree: "Secondary School Certificate (SSC: 87%)",
            year: "2020 – 2021"
        }
    ],

    certifications: [
        "Basics of Python – Infosys",
        "Introduction to Java –SkillSoft"
    ]
};




const STORAGE_KEY = "myResume";

let resumeData = JSON.parse(JSON.stringify(defaultResumeData));

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
}

function loadData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {
            const parsedData = JSON.parse(savedData);

            resumeData = {
                ...JSON.parse(JSON.stringify(defaultResumeData)),
                ...parsedData,
                personal: {
                    ...defaultResumeData.personal,
                    ...(parsedData.personal || {})
                }
            };
        }
    } catch (error) {
        console.error("Unable to load saved resume:", error);
        resumeData = JSON.parse(JSON.stringify(defaultResumeData));
    }
}




function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}

function createActionButton(text, className, callback) {
    const button = createElement("button", className, text);
    button.type = "button";
    button.addEventListener("click", callback);
    return button;
}

function askValue(message, currentValue = "") {
    return prompt(message, currentValue);
}

function askDescription(message, points = []) {
    return prompt(message, points.join(" | "));
}

function getPoints(value) {
    return value
        .split("|")
        .map(point => point.trim())
        .filter(Boolean);
}




function loadPersonalDetails() {
    const fields = {
        nameInput: resumeData.personal.name,
        locationInput: resumeData.personal.location,
        phoneInput: resumeData.personal.phone,
        emailInput: resumeData.personal.email,
        linkedinInput: resumeData.personal.linkedin,
        githubInput: resumeData.personal.github,
        portfolioInput: resumeData.personal.portfolio,
        summaryInput: resumeData.summary
    };

    Object.entries(fields).forEach(([id, value]) => {
        const input = document.getElementById(id);

        if (input) input.value = value;
    });
}

function updatePersonalDetails() {
    resumeData.personal.name = document.getElementById("nameInput").value;
    resumeData.personal.location = document.getElementById("locationInput").value;
    resumeData.personal.phone = document.getElementById("phoneInput").value;
    resumeData.personal.email = document.getElementById("emailInput").value;
    resumeData.personal.linkedin = document.getElementById("linkedinInput").value;
    resumeData.personal.github = document.getElementById("githubInput").value;
    resumeData.personal.portfolio = document.getElementById("portfolioInput").value;
    resumeData.summary = document.getElementById("summaryInput").value;

    saveData();
    renderResume();
}




function renderResume() {
    document.getElementById("previewName").textContent =
        resumeData.personal.name;

    document.getElementById("previewContact").textContent =
        [
            resumeData.personal.location,
            resumeData.personal.phone,
            resumeData.personal.email
        ].filter(Boolean).join(" | ");

    document.getElementById("previewLinks").textContent =
        [
            resumeData.personal.linkedin,
            resumeData.personal.github,
            resumeData.personal.portfolio
        ].filter(Boolean).join(" | ");

    document.getElementById("previewSummary").textContent =
        resumeData.summary;

    renderSkills();
    renderExperience();
    renderProjects();
    renderEducation();
    renderCertifications();

    renderEditors();
}




function renderSkills() {
    const container = document.getElementById("previewSkills");
    container.innerHTML = "";

    resumeData.skills.forEach(skill => {
        const div = createElement("div");
        const strong = createElement("strong", "", skill.category + ": ");

        div.append(strong, document.createTextNode(skill.details));
        container.appendChild(div);
    });
}




function renderExperience() {
    const container = document.getElementById("previewExperience");
    container.innerHTML = "";

    resumeData.experience.forEach(exp => {
        const div = createElement("div", "experience-item");

        const heading = createElement("strong", "", exp.title);
        div.appendChild(heading);

        div.appendChild(
            document.createTextNode(" | " + exp.company + " | " + exp.date)
        );

        const ul = document.createElement("ul");

        exp.description.forEach(point => {
            ul.appendChild(createElement("li", "", point));
        });

        div.appendChild(ul);
        container.appendChild(div);
    });
}




function renderProjects() {
    const container = document.getElementById("previewProjects");
    container.innerHTML = "";

    resumeData.projects.forEach(project => {
        const div = createElement("div", "project-item");

        const heading = createElement("strong", "", project.name);
        const tech = createElement(
            "span",
            "",
            " (" + project.technologies + ")"
        );

        div.append(heading, tech);

        const ul = document.createElement("ul");

        project.description.forEach(point => {
            ul.appendChild(createElement("li", "", point));
        });

        div.appendChild(ul);
        container.appendChild(div);
    });
}




function renderEducation() {
    const container = document.getElementById("previewEducation");
    container.innerHTML = "";

    resumeData.education.forEach(edu => {
        const div = createElement("div", "education-item");

        const strong = createElement("strong", "", edu.institution);

        div.append(
            strong,
            document.createTextNode(" - " + edu.degree + " | " + edu.year)
        );

        container.appendChild(div);
    });
}




function renderCertifications() {
    const container = document.getElementById("previewCertifications");
    container.innerHTML = "";

    resumeData.certifications.forEach(cert => {
        container.appendChild(createElement("div", "", cert));
    });
}




function createEditorCard(title, description, onEdit, onDelete) {
    const card = createElement("div", "editor-card");

    const heading = createElement("strong", "", title);
    const details = createElement("p", "", description);

    const actions = createElement("div", "editor-actions");

    actions.append(
        createActionButton("Edit", "edit-btn", onEdit),
        createActionButton("Delete", "delete-btn", onDelete)
    );

    card.append(heading, details, actions);

    return card;
}

function renderEditors() {
    renderProjectEditor();
    renderSkillEditor();
    renderExperienceEditor();
    renderEducationEditor();
    renderCertificationEditor();
}



function renderProjectEditor() {
    const container = document.getElementById("projectsEditor");
    container.innerHTML = "";

    resumeData.projects.forEach((project, index) => {
        container.appendChild(
            createEditorCard(
                project.name,
                project.technologies,
                () => editProject(index),
                () => deleteProject(index)
            )
        );
    });
}

function addProject() {
    const name = askValue("Enter project name:");
    if (name === null || !name.trim()) return;

    const technologies = askValue("Enter technologies used:");
    if (technologies === null) return;

    const description = askDescription(
        "Enter project points (separate each point with |):"
    );

    if (description === null) return;

    resumeData.projects.push({
        name: name.trim(),
        technologies: technologies.trim(),
        description: getPoints(description)
    });

    saveData();
    renderResume();
}

function editProject(index) {
    const project = resumeData.projects[index];

    const name = askValue("Edit project name:", project.name);
    if (name === null || !name.trim()) return;

    const technologies = askValue(
        "Edit technologies:",
        project.technologies
    );

    if (technologies === null) return;

    const description = askDescription(
        "Edit project points (separate each point with |):",
        project.description
    );

    if (description === null) return;

    resumeData.projects[index] = {
        name: name.trim(),
        technologies: technologies.trim(),
        description: getPoints(description)
    };

    saveData();
    renderResume();
}

function deleteProject(index) {
    if (!confirm("Are you sure you want to delete this project?")) return;

    resumeData.projects.splice(index, 1);

    saveData();
    renderResume();
}




function renderSkillEditor() {
    const container = document.getElementById("skillsEditor");
    container.innerHTML = "";

    resumeData.skills.forEach((skill, index) => {
        container.appendChild(
            createEditorCard(
                skill.category,
                skill.details,
                () => editSkill(index),
                () => deleteSkill(index)
            )
        );
    });
}

function addSkill() {
    const category = askValue("Enter skill category:");
    if (category === null || !category.trim()) return;

    const details = askValue("Enter skills:");
    if (details === null) return;

    resumeData.skills.push({
        category: category.trim(),
        details: details.trim()
    });

    saveData();
    renderResume();
}

function editSkill(index) {
    const skill = resumeData.skills[index];

    const category = askValue("Edit category:", skill.category);
    if (category === null || !category.trim()) return;

    const details = askValue("Edit skills:", skill.details);
    if (details === null) return;

    resumeData.skills[index] = {
        category: category.trim(),
        details: details.trim()
    };

    saveData();
    renderResume();
}

function deleteSkill(index) {
    if (!confirm("Delete this skill category?")) return;

    resumeData.skills.splice(index, 1);

    saveData();
    renderResume();
}




function renderExperienceEditor() {
    const container = document.getElementById("experienceEditor");
    container.innerHTML = "";

    resumeData.experience.forEach((exp, index) => {
        container.appendChild(
            createEditorCard(
                exp.title,
                exp.company + " | " + exp.date,
                () => editExperience(index),
                () => deleteExperience(index)
            )
        );
    });
}

function addExperience() {
    const title = askValue("Enter job title:");
    if (title === null || !title.trim()) return;

    const company = askValue("Enter company name:");
    if (company === null) return;

    const date = askValue("Enter duration:");
    if (date === null) return;

    const description = askDescription(
        "Enter responsibilities (separate each point with |):"
    );

    if (description === null) return;

    resumeData.experience.push({
        title: title.trim(),
        company: company.trim(),
        date: date.trim(),
        description: getPoints(description)
    });

    saveData();
    renderResume();
}

function editExperience(index) {
    const exp = resumeData.experience[index];

    const title = askValue("Edit job title:", exp.title);
    if (title === null || !title.trim()) return;

    const company = askValue("Edit company:", exp.company);
    if (company === null) return;

    const date = askValue("Edit duration:", exp.date);
    if (date === null) return;

    const description = askDescription(
        "Edit responsibilities (separate each point with |):",
        exp.description
    );

    if (description === null) return;

    resumeData.experience[index] = {
        title: title.trim(),
        company: company.trim(),
        date: date.trim(),
        description: getPoints(description)
    };

    saveData();
    renderResume();
}

function deleteExperience(index) {
    if (!confirm("Delete this experience?")) return;

    resumeData.experience.splice(index, 1);

    saveData();
    renderResume();
}



function renderEducationEditor() {
    const container = document.getElementById("educationEditor");
    container.innerHTML = "";

    resumeData.education.forEach((edu, index) => {
        container.appendChild(
            createEditorCard(
                edu.institution,
                edu.degree + " | " + edu.year,
                () => editEducation(index),
                () => deleteEducation(index)
            )
        );
    });
}

function addEducation() {
    const institution = askValue("Enter institution name:");
    if (institution === null || !institution.trim()) return;

    const degree = askValue("Enter degree or qualification:");
    if (degree === null) return;

    const year = askValue("Enter duration:");
    if (year === null) return;

    resumeData.education.push({
        institution: institution.trim(),
        degree: degree.trim(),
        year: year.trim()
    });

    saveData();
    renderResume();
}

function editEducation(index) {
    const edu = resumeData.education[index];

    const institution = askValue(
        "Edit institution:",
        edu.institution
    );

    if (institution === null || !institution.trim()) return;

    const degree = askValue("Edit qualification:", edu.degree);
    if (degree === null) return;

    const year = askValue("Edit duration:", edu.year);
    if (year === null) return;

    resumeData.education[index] = {
        institution: institution.trim(),
        degree: degree.trim(),
        year: year.trim()
    };

    saveData();
    renderResume();
}

function deleteEducation(index) {
    if (!confirm("Delete this education entry?")) return;

    resumeData.education.splice(index, 1);

    saveData();
    renderResume();
}




function renderCertificationEditor() {
    const container = document.getElementById("certificationsEditor");
    container.innerHTML = "";

    resumeData.certifications.forEach((cert, index) => {
        container.appendChild(
            createEditorCard(
                cert,
                "",
                () => editCertification(index),
                () => deleteCertification(index)
            )
        );
    });
}

function addCertification() {
    const certification = askValue("Enter certification name:");

    if (certification === null || !certification.trim()) return;

    resumeData.certifications.push(certification.trim());

    saveData();
    renderResume();
}

function editCertification(index) {
    const certification = askValue(
        "Edit certification:",
        resumeData.certifications[index]
    );

    if (certification === null || !certification.trim()) return;

    resumeData.certifications[index] = certification.trim();

    saveData();
    renderResume();
}

function deleteCertification(index) {
    if (!confirm("Delete this certification?")) return;

    resumeData.certifications.splice(index, 1);

    saveData();
    renderResume();
}




function resetResume() {
    const confirmed = confirm(
        "Do you want to reset your resume to the original data?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);

    resumeData = JSON.parse(JSON.stringify(defaultResumeData));

    loadPersonalDetails();
    renderResume();
}



function downloadPDF() {
    window.print();
}



function attachButtonEvent(id, callback) {
    const button = document.getElementById(id);

    if (button) {
        button.addEventListener("click", callback);
    } else {
        console.error(`HTML element with ID "${id}" was not found.`);
    }
}

attachButtonEvent("addProjectBtn", addProject);
attachButtonEvent("addSkillBtn", addSkill);
attachButtonEvent("addExperienceBtn", addExperience);
attachButtonEvent("addEducationBtn", addEducation);
attachButtonEvent("addCertificationBtn", addCertification);
attachButtonEvent("resetBtn", resetResume);
attachButtonEvent("downloadBtn", downloadPDF);




document.querySelectorAll(
    ".editor input, .editor textarea"
).forEach(input => {
    input.addEventListener("input", updatePersonalDetails);
});




loadData();
loadPersonalDetails();
renderResume();

console.log("Resume Builder loaded successfully!");
