
const internships = [
    {
        id: "INT-101",
        title: "Frontend Intern",
        domain: "Full Stack Development",
        mode: "Remote",
        location: "India",
        skills: ["HTML", "CSS", "JavaScript"],
        openings: 3
    },
    {
        id: "INT-102",
        title: "API Engineering Intern",
        domain: "Full Stack Development",
        mode: "Hybrid",
        location: "Pune",
        skills: ["Node.js", "SQL", "Testing"],
        openings: 2
    },
    {
        id: "INT-103",
        title: "UI/UX Intern",
        domain: "UI/UX",
        mode: "Remote",
        location: "India",
        skills: ["Figma", "Research", "Accessibility"],
        openings: 1
    },
    {
        id: "INT-104",
        title: "Data Analyst Intern",
        domain: "Data Analytics",
        mode: "On-site",
        location: "Bengaluru",
        skills: ["Excel", "SQL", "Data visualisation"],
        openings: 2
    },
    {
        id: "INT-105",
        title: "Security Operations Intern",
        domain: "Cyber Security",
        mode: "Remote",
        location: "India",
        skills: ["Linux", "Logs", "Networking"],
        openings: 1
    }
];

const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const modeFilter = document.getElementById("modeFilter");

function displayInternships(data) {
    internshipList.innerHTML = "";

    if (data.length === 0) {
        internshipList.textContent = "No internships found.";
        return;
    }

    data.forEach(internship => {
        const card = document.createElement("article");
        card.className = "internship-card";

        card.innerHTML = `
            <h3>${internship.title}</h3>
            <p><strong>Domain:</strong> ${internship.domain}</p>
            <p><strong>Mode:</strong> ${internship.mode}</p>
            <p><strong>Location:</strong> ${internship.location}</p>
            <p><strong>Skills:</strong> ${internship.skills.join(", ")}</p>
            <p><strong>Openings:</strong> ${internship.openings}</p>
            <button type="button">View Details</button>
        `;

        internshipList.appendChild(card);
    });
}

function filterInternships() {
    const searchText = searchInput.value.toLowerCase();
    const selectedDomain = domainFilter.value;
    const selectedMode = modeFilter.value;

    const filtered = internships.filter(internship => {
        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.domain.toLowerCase().includes(searchText);

        const matchesDomain =
            selectedDomain === "" ||
            internship.domain === selectedDomain;

        const matchesMode =
            selectedMode === "" ||
            internship.mode === selectedMode;

        return matchesSearch && matchesDomain && matchesMode;
    });

    displayInternships(filtered);
}

searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);
modeFilter.addEventListener("change", filterInternships);

displayInternships(internships);

const detailsModal = document.getElementById("detailsModal");
const modalTitle = document.getElementById("modalTitle");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

internshipList.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const card = button.closest(".internship-card");

    if (!card) return;

    const title = card.querySelector("h3").textContent;

    const internship = internships.find(item =>
        item.title === title
    );

    selectedInternship = internship;

    if (!internship) return;

    modalTitle.textContent = internship.title;
    console.log(internship);

    modalDetails.innerHTML = `
        <p><strong>Domain:</strong> ${internship.domain}</p>
        <p><strong>Mode:</strong> ${internship.mode}</p>
        <p><strong>Location:</strong> ${internship.location}</p>
        <p><strong>Skills:</strong> ${internship.skills.join(", ")}</p>
        <p><strong>Openings:</strong> ${internship.openings}</p>
    `;

    detailsModal.hidden = false;
});

closeModal.addEventListener("click", function() {
    detailsModal.hidden = true;
});

let selectedInternship = null;

const applicationModal = document.getElementById("applicationModal");
const applicationForm = document.getElementById("applicationForm");
const applicationMessage = document.getElementById("applicationMessage");
const applyButton = document.getElementById("applyButton");
const closeApplication = document.getElementById("closeApplication");

applyButton.addEventListener("click", function() {
    applicationModal.hidden = false;
    detailsModal.hidden = true;
});

closeApplication.addEventListener("click", function() {
    applicationModal.hidden = true;
});

applicationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("applicantName").value.trim();
    const email = document.getElementById("applicantEmail").value.trim();
    const phone = document.getElementById("applicantPhone").value.trim();
    const motivation = document.getElementById("motivation").value.trim();

    if (!name || !email || !phone || !motivation) {
        applicationMessage.textContent = "Please fill all fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        applicationMessage.textContent = "Enter a valid email address.";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        applicationMessage.textContent = "Enter a valid 10-digit phone number.";
        return;
    }

    const applications = JSON.parse(
        localStorage.getItem("applications") || "[]"
    );

    const duplicate = applications.some(application =>
        application.email === email &&
        application.internshipId === selectedInternship.id
    );

    if (duplicate) {
        applicationMessage.textContent =
            "You have already applied for this internship.";
        return;
    }

    const newApplication = {
        name: name,
        email: email,
        phone: phone,
        motivation: motivation,
        internshipId: selectedInternship.id,
        internshipTitle: selectedInternship.title
    };

    applications.push(newApplication);

    localStorage.setItem("applications", JSON.stringify(applications));

    applicationMessage.textContent =
        "Application submitted successfully! 🎉";

    applicationForm.reset();
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        detailsModal.hidden = true;
        applicationModal.hidden = true;
    }
});