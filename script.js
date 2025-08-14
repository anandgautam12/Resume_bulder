// Update live preview
document.querySelectorAll("#name, #email, #phone, #summary, #skills")
.forEach(input => {
    input.addEventListener("input", updatePreview);
});

function updatePreview() {
    document.getElementById("previewName").textContent = document.getElementById("name").value || "Your Name";
    document.getElementById("previewEmail").textContent = document.getElementById("email").value || "Email";
    document.getElementById("previewPhone").textContent = document.getElementById("phone").value || "Phone";
    document.getElementById("previewSummary").textContent = document.getElementById("summary").value || "Summary will appear here...";
    document.getElementById("previewSkills").textContent = document.getElementById("skills").value;
}

// Add Education
function addEducation() {
    let eduField = document.createElement("input");
    eduField.type = "text";
    eduField.placeholder = "Degree, School, Year";
    eduField.oninput = updateEducation;
    document.getElementById("educationList").appendChild(eduField);
}

function updateEducation() {
    let list = document.getElementById("previewEducation");
    list.innerHTML = "";
    document.querySelectorAll("#educationList input").forEach(input => {
        if (input.value) {
            let li = document.createElement("li");
            li.textContent = input.value;
            list.appendChild(li);
        }
    });
}

// Add Experience
function addExperience() {
    let expField = document.createElement("input");
    expField.type = "text";
    expField.placeholder = "Job Title, Company, Year";
    expField.oninput = updateExperience;
    document.getElementById("experienceList").appendChild(expField);
}

function updateExperience() {
    let list = document.getElementById("previewExperience");
    list.innerHTML = "";
    document.querySelectorAll("#experienceList input").forEach(input => {
        if (input.value) {
            let li = document.createElement("li");
            li.textContent = input.value;
            list.appendChild(li);
        }
    });
}

// Clear form
function clearForm() {
    document.getElementById("resumeForm").reset();
    document.getElementById("previewName").textContent = "Your Name";
    document.getElementById("previewEmail").textContent = "Email";
    document.getElementById("previewPhone").textContent = "Phone";
    document.getElementById("previewSummary").textContent = "Summary will appear here...";
    document.getElementById("previewSkills").textContent = "";
    document.getElementById("previewEducation").innerHTML = "";
    document.getElementById("previewExperience").innerHTML = "";
}