const API_URL = "https://YOUR_API_URL/students";

let students = [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

// GET: Fetch students
async function getStudents() {
    document.getElementById("loading").innerText = "Loading...";
    document.getElementById("error").innerText = "";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch students");
        }

        students = await response.json();
        displayStudents(students);

    } catch (error) {
        document.getElementById("error").innerText = error.message;
    } finally {
        document.getElementById("loading").innerText = "";
    }
}

// Display students
function displayStudents(data) {
    studentList.innerHTML = "";

    document.getElementById("total").innerText = data.length;

    data.forEach(student => {
        const card = document.createElement("div");
        card.className = "student";

        const details = document.createElement("p");
        details.textContent =
            `ID: ${student.id} | Name: ${student.name} | Email: ${student.email} | Course: ${student.course} | Age: ${student.age}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteStudent(student.id);

        card.append(details, deleteBtn);
        studentList.appendChild(card);
    });
}

// POST: Add student
form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim(),
        age: Number(document.getElementById("age").value)
    };

    if (!student.name || !student.email ||
        !student.course || student.age < 1 ||
        !Number.isInteger(student.age)) {
        alert("Please enter valid details");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            throw new Error("Unable to add student");
        }

        const newStudent = await response.json();

        students.push(newStudent);
        displayStudents(students);
        form.reset();

    } catch (error) {
        alert(error.message);
    }
});

// DELETE: Delete student
async function deleteStudent(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        students = students.filter(student => student.id != id);
        displayStudents(students);

    } catch (error) {
        alert(error.message);
    }
}

// Search by name or course
search.addEventListener("input", function() {
    const value = search.value.toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.course.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

// Sort students by age
document.getElementById("sortBtn").onclick = function() {
    students.sort((a, b) => a.age - b.age);
    displayStudents(students);
};

// Load students when page opens
getStudents();