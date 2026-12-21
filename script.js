const STORAGE_KEY = "pathfinder_students_v1";

// 6 SAMPLE STUDENT RECORDS
const sampleStudents = [
    {
        id: "demo1",
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        phone: "9876543210",
        age: "21",
        gender: "Male",
        city: "Bengaluru",
        college: "ABC Engineering College",
        course: "BE / B.Tech",
        department: "Computer Science",
        semester: "6th Semester / Year",
        cgpa: "8.5 CGPA",
        career: "Software Development",
        goal: "Become a Software Engineer",
        skills: "Java, HTML, CSS",
        sessionDate: "2027-01-05",
        sessionTime: "10:00 AM - 11:00 AM",
        mode: "Online",
        message: "Interested in placement preparation."
    },
    {
        id: "demo2",
        name: "Priya Reddy",
        email: "priya@gmail.com",
        phone: "9876543211",
        age: "20",
        gender: "Female",
        city: "Hyderabad",
        college: "XYZ College",
        course: "B.Sc",
        department: "Data Science",
        semester: "4th Semester / Year",
        cgpa: "9.0 CGPA",
        career: "AI / Machine Learning",
        goal: "Become an AI Engineer",
        skills: "Python, Machine Learning",
        sessionDate: "2027-01-06",
        sessionTime: "11:00 AM - 12:00 PM",
        mode: "Offline",
        message: "Needs guidance about AI career opportunities."
    },
    {
        id: "demo3",
        name: "Arjun Kumar",
        email: "arjun@gmail.com",
        phone: "9876543212",
        age: "22",
        gender: "Male",
        city: "Chennai",
        college: "ABC Engineering College",
        course: "BE / B.Tech",
        department: "Information Science",
        semester: "7th Semester / Year",
        cgpa: "7.8 CGPA",
        career: "Cybersecurity",
        goal: "Become a Security Analyst",
        skills: "Networking, Linux",
        sessionDate: "2027-01-07",
        sessionTime: "2:00 PM - 3:00 PM",
        mode: "Online",
        message: "Looking for a cybersecurity learning roadmap."
    },
    {
        id: "demo4",
        name: "Sneha Patel",
        email: "sneha@gmail.com",
        phone: "9876543213",
        age: "21",
        gender: "Female",
        city: "Mumbai",
        college: "PQR Institute",
        course: "BCA",
        department: "Computer Applications",
        semester: "5th Semester / Year",
        cgpa: "8.7 CGPA",
        career: "Web Development",
        goal: "Become a Full Stack Developer",
        skills: "HTML, CSS, JavaScript",
        sessionDate: "2027-01-08",
        sessionTime: "3:00 PM - 4:00 PM",
        mode: "Offline",
        message: "Wants to prepare a web development portfolio."
    },
    {
        id: "demo5",
        name: "Kiran Singh",
        email: "kiran@gmail.com",
        phone: "9876543214",
        age: "23",
        gender: "Male",
        city: "Pune",
        college: "LMN Engineering College",
        course: "BE / B.Tech",
        department: "Electronics",
        semester: "8th Semester / Year",
        cgpa: "8.2 CGPA",
        career: "Cloud Computing",
        goal: "Become a Cloud Engineer",
        skills: "AWS, Linux",
        sessionDate: "2027-01-09",
        sessionTime: "10:00 AM - 11:00 AM",
        mode: "Online",
        message: "Interested in cloud certifications."
    },
    {
        id: "demo6",
        name: "Ananya Rao",
        email: "ananya@gmail.com",
        phone: "9876543215",
        age: "20",
        gender: "Female",
        city: "Bengaluru",
        college: "East Point College",
        course: "BE / B.Tech",
        department: "Computer Science",
        semester: "5th Semester / Year",
        cgpa: "9.1 CGPA",
        career: "Data Science",
        goal: "Become a Data Scientist",
        skills: "Python, SQL",
        sessionDate: "2027-01-10",
        sessionTime: "4:00 PM - 5:00 PM",
        mode: "Offline",
        message: "Needs advice on internships and projects."
    }
];

// LOAD SAVED RECORDS OR INITIAL SAMPLE DATA
function loadStudents() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(sampleStudents)
        );

        return [...sampleStudents];
    }

    try {
        return JSON.parse(saved) || [];
    } catch {
        return [];
    }
}

let students = loadStudents();

// SAVE DATA
function saveStudents() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );
}

// NAVIGATION
const pages = ["dashboard", "register", "students"];

function showPage(page) {
    pages.forEach(p => {
        document.getElementById(p + "Page")
            .classList.toggle("hidden", p !== page);
    });

    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.page === page
        );
    });

    document.getElementById("pageTitle").textContent =
        page === "dashboard" ? "Dashboard" :
        page === "register" ? "New Registration" :
        "Student Records";

    if (page === "dashboard") {
        renderDashboard();
    }

    if (page === "students") {
        renderStudents();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        showPage(btn.dataset.page);
    });
});

document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => {
        showPage(btn.dataset.goto);
    });
});

["topRegister", "recordsRegister"].forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
        showPage("register");
    });
});

// NOTIFICATION
function toast(message) {
    const el = document.getElementById("toast");

    el.textContent = message;
    el.classList.add("show");

    setTimeout(() => {
        el.classList.remove("show");
    }, 2600);
}

// SAFE HTML DISPLAY
function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

// STUDENT INITIALS
function initials(name) {
    return name.split(/\s+/)
        .slice(0, 2)
        .map(s => s[0] || "")
        .join("")
        .toUpperCase();
}

// EDUCATION DETAILS
function education(student) {
    return `${student.course} · ${student.department}`;
}

// FORMAT DATE
function dateLabel(date) {
    if (!date) return "—";

    const d = new Date(date + "T00:00:00");

    return isNaN(d)
        ? date
        : d.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
}

// ADD NEW STUDENT
const form = document.getElementById("studentForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = Object.fromEntries(
        new FormData(form).entries()
    );

    data.id = crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString();

    data.createdAt = new Date().toISOString();

    students.unshift(data);

    saveStudents();

    form.reset();

    document.getElementById("sessionDate").min =
        new Date().toISOString().slice(0, 10);

    toast("Student registration saved successfully!");

    showPage("dashboard");
});

// PREVENT PAST SESSION DATE
document.getElementById("sessionDate").min =
    new Date().toISOString().slice(0, 10);

// DASHBOARD
function renderDashboard() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("totalSessions").textContent =
        students.filter(s => s.sessionDate).length;

    document.getElementById("careerCount").textContent =
        new Set(
            students.map(s => s.career).filter(Boolean)
        ).size;

    document.getElementById("onlineCount").textContent =
        students.filter(s => s.mode === "Online").length;

    const careers = countBy("career");

    const maxCareer = Math.max(
        1,
        ...Object.values(careers)
    );

    document.getElementById("careerChart").innerHTML =
        Object.keys(careers).length
        ? Object.entries(careers)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 7)
            .map(([name, count]) => `
                <div class="bar-row">

                    <span>${safe(name)}</span>

                    <div class="bar-track">
                        <div class="bar-fill"
                        style="width:${count / maxCareer * 100}%">
                        </div>
                    </div>

                    <span class="bar-number">${count}</span>

                </div>
            `).join("")
        : `<p class="empty">No career data available.</p>`;

    const courses = countBy("course");

    const maxCourse = Math.max(
        1,
        ...Object.values(courses)
    );

    document.getElementById("educationChart").innerHTML =
        Object.keys(courses).length
        ? Object.entries(courses)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([name, count]) => `
                <div>

                    <div class="edu-row">
                        <span>${safe(name)}</span>
                        <strong>${count}</strong>
                    </div>

                    <div class="edu-track">
                        <div class="edu-fill"
                        style="width:${count / maxCourse * 100}%">
                        </div>
                    </div>

                </div>
            `).join("")
        : `<p class="empty">No education data available.</p>`;

    displayRecentStudents();
}

// COUNT STUDENTS BY FIELD
function countBy(field) {
    return students.reduce((acc, student) => {
        const key = student[field] || "Not specified";

        acc[key] = (acc[key] || 0) + 1;

        return acc;
    }, {});
}

// STUDENT NAME DISPLAY
function studentCell(student) {
    return `
        <div class="student-cell">

            <div class="student-avatar">
                ${safe(initials(student.name || "?"))}
            </div>

            <div>
                <strong>${safe(student.name)}</strong>
                <small>${safe(student.email)}</small>
            </div>

        </div>
    `;
}

// RECENT REGISTRATIONS
function displayRecentStudents() {
    document.getElementById("recentRows").innerHTML =
        students.slice(0, 5).map(student => `
            <tr>

                <td>${studentCell(student)}</td>

                <td>
                    ${safe(student.course)}<br>
                    ${safe(student.department)}
                </td>

                <td>${safe(student.career)}</td>

                <td>${dateLabel(student.sessionDate)}</td>

                <td>
                    <span class="pill">
                        ${safe(student.mode)}
                    </span>
                </td>

            </tr>
        `).join("")
        || `<tr>
            <td colspan="5" class="empty">
                No registrations available.
            </td>
        </tr>`;
}

// PREVIOUS STUDENT RECORDS
function renderStudents() {

    const query = document.getElementById("searchInput")
        .value.toLowerCase();

    const career = document.getElementById("careerFilter").value;

    const matches = students.filter(s => {

        const text = [
            s.name,
            s.email,
            s.department,
            s.career,
            s.college
        ].join(" ").toLowerCase();

        return text.includes(query) &&
            (!career || s.career === career);
    });

    document.getElementById("studentRows").innerHTML =
        matches.map(s => `
            <tr>

                <td>${studentCell(s)}</td>

                <td>
                    ${safe(s.phone)}<br>
                    ${safe(s.city)}
                </td>

                <td>
                    ${safe(education(s))}<br>
                    ${safe(s.semester)}
                </td>

                <td>${safe(s.career)}</td>

                <td>
                    ${dateLabel(s.sessionDate)}<br>
                    ${safe(s.sessionTime)}
                </td>

                <td>
                    <span class="pill">${safe(s.mode)}</span>
                </td>

                <td>
                    <button class="delete-btn"
                    data-delete="${safe(s.id)}">
                        Delete
                    </button>
                </td>

            </tr>
        `).join("")
        || `<tr>
            <td colspan="7" class="empty">
                No matching student records found.
            </td>
        </tr>`;

    document.getElementById("recordCount").textContent =
        `${matches.length} of ${students.length} records`;

    const careers = [
        ...new Set(students.map(s => s.career).filter(Boolean))
    ].sort();

    document.getElementById("careerFilter").innerHTML =
        '<option value="">All career fields</option>' +
        careers.map(c => `
            <option ${c === career ? "selected" : ""}>
                ${safe(c)}
            </option>
        `).join("");

    // DELETE RECORDS
    document.querySelectorAll("[data-delete]").forEach(btn => {

        btn.addEventListener("click", () => {

            if (confirm("Delete this student registration?")) {

                students = students.filter(
                    s => s.id !== btn.dataset.delete
                );

                saveStudents();

                renderStudents();
                renderDashboard();

                toast("Registration deleted.");
            }
        });
    });
}

// SEARCH STUDENTS
document.getElementById("searchInput")
    .addEventListener("input", renderStudents);

document.getElementById("careerFilter")
    .addEventListener("change", renderStudents);

// EXPORT CSV
document.getElementById("exportBtn").addEventListener("click", () => {

    if (!students.length) {
        return toast("No records to export yet.");
    }

    const fields = [
        "name", "email", "phone", "age", "gender", "city",
        "college", "course", "department", "semester", "cgpa",
        "career", "goal", "skills", "sessionDate",
        "sessionTime", "mode", "message"
    ];

    const csv = [
        fields.join(","),

        ...students.map(s =>
            fields.map(f =>
                `"${String(s[f] ?? "").replace(/"/g, '""')}"`
            ).join(",")
        )

    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "career_counselling_students.csv";
    a.click();

    URL.revokeObjectURL(url);
});

// INITIAL DASHBOARD
renderDashboard();