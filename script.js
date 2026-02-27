document.addEventListener("DOMContentLoaded", function () {

    // ===== DEFAULT JOBS (Only first time) =====
    if (!localStorage.getItem("jobs")) {
        const defaultJobs = [
            { title: "Frontend Developer", location: "Chandigarh", company: "TechSoft" },
            { title: "Backend Developer", location: "Delhi", company: "CodeWorks" },
            { title: "Data Analyst", location: "Mumbai", company: "DataMind" },
            { title: "Software Engineer", location: "Chandigarh", company: "InnovateX" },
            { title: "UI/UX Designer", location: "Bangalore", company: "DesignHub" }
        ];

        localStorage.setItem("jobs", JSON.stringify(defaultJobs));
    }

    // ===== ELEMENTS =====
    const searchBtn = document.getElementById("searchBtn");
    const jobTitleInput = document.getElementById("jobTitle");
    const jobLocationInput = document.getElementById("jobLocation");
    const resultsDiv = document.getElementById("jobResults");

    const addJobBtn = document.getElementById("addJobBtn");
    const newTitle = document.getElementById("newTitle");
    const newCompany = document.getElementById("newCompany");
    const newLocation = document.getElementById("newLocation");

    // ===== GET JOBS =====
    function getJobs() {
        return JSON.parse(localStorage.getItem("jobs")) || [];
    }

    // ===== SAVE JOBS =====
    function saveJobs(jobs) {
        localStorage.setItem("jobs", JSON.stringify(jobs));
    }

    // ===== DISPLAY JOBS =====
    function displayJobs(jobList) {

        resultsDiv.innerHTML = "";

        if (jobList.length === 0) {
            resultsDiv.innerHTML = "<p>No jobs found.</p>";
            return;
        }

        jobList.forEach(function (job) {
            const jobCard = document.createElement("div");
            jobCard.classList.add("job-card");

            jobCard.innerHTML = `
                <h3>${job.title}</h3>
                <p><strong>Company:</strong> ${job.company}</p>
                <p><strong>Location:</strong> ${job.location}</p>
            `;

            resultsDiv.appendChild(jobCard);
        });
    }

    // ===== SEARCH FUNCTION =====
    function searchJobs() {

        const titleInput = jobTitleInput.value.toLowerCase().trim();
        const locationInput = jobLocationInput.value.toLowerCase().trim();

        const jobs = getJobs();

        const filteredJobs = jobs.filter(function (job) {

            const titleMatch = job.title.toLowerCase().includes(titleInput);
            const locationMatch = job.location.toLowerCase().includes(locationInput);

            return (titleInput === "" || titleMatch) &&
                   (locationInput === "" || locationMatch);
        });

        displayJobs(filteredJobs);
    }

    // ===== ADD JOB FUNCTION =====
    function addJob() {

        const title = newTitle.value.trim();
        const company = newCompany.value.trim();
        const location = newLocation.value.trim();

        if (title === "" || company === "" || location === "") {
            alert("Please fill all fields.");
            return;
        }

        const jobs = getJobs();

        const newJob = {
            title: title,
            company: company,
            location: location
        };

        jobs.push(newJob);

        saveJobs(jobs);

        // Clear input fields
        newTitle.value = "";
        newCompany.value = "";
        newLocation.value = "";

        // Show updated list
        displayJobs(jobs);
    }

    // ===== EVENTS =====
    searchBtn.addEventListener("click", searchJobs);
    addJobBtn.addEventListener("click", addJob);

    // ===== SHOW ALL JOBS ON LOAD =====
    displayJobs(getJobs());
});