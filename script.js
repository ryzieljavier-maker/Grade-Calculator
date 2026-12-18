
function calculateGrade() {
    let name = document.getElementById("studentName").value;
    let subject = document.getElementById("subject").value;
    let grade = Number(document.getElementById("grade").value);

    if (name === "" || subject === "" ||
        document.getElementById("grade").value === "") {
        document.getElementById("result").innerHTML =
            "Please fill in all fields.";
        return;
    }

    if (grade < 0 || grade > 100) {
        document.getElementById("result").innerHTML =
            "Please enter a grade from 0 to 100.";
        return;
    }

    let status = grade >= 75 ? "PASSED" : "FAILED";

    document.getElementById("result").innerHTML =
        "Student: " + name + "<br>" +
        "Subject: " + subject + "<br>" +
        "Grade: " + grade + "<br>" +
        "Result: " + status;
}

function calculateAverage() {

    let name = document.getElementById("studentName").value;

    let grades = [
        document.getElementById("grade1").value,
        document.getElementById("grade2").value,
        document.getElementById("grade3").value,
        document.getElementById("grade4").value,
        document.getElementById("grade5").value,
        document.getElementById("grade6").value,
        document.getElementById("grade7").value,
        document.getElementById("grade8").value
    ];

    if (name.trim() === "" || grades.some(g => g === "")) {
        document.getElementById("result").innerHTML =
            "Please fill in all fields.";
        return;
    }

    grades = grades.map(Number);

    if (grades.some(g => g < 0 || g > 100)) {
        document.getElementById("result").innerHTML =
            "Grades must be between 0 and 100.";
        return;
    }

    let total = grades.reduce((sum, grade) => sum + grade, 0);

    let average = total / grades.length;

    let status = average >= 75 ? "PASSED" : "FAILED";

    document.getElementById("result").innerHTML = `
        <h3>Student Result</h3>
        <p>Name: ${name}</p>
        <p>Total Grades: ${total}</p>
        <p>Average: ${average.toFixed(2)}</p>
        <h3>${status}</h3>
    `;
}
