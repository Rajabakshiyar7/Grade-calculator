function calculate() {

    let english = +document.getElementById("english").value;
    let maths = +document.getElementById("maths").value;
    let science = +document.getElementById("science").value;
    let social = +document.getElementById("social").value;
    let gk = +document.getElementById("gk").value;

    let total = english + maths + science + social + gk;

    document.getElementById("Marks").textContent = total;

    let average = total / 5;

    if (average >= 90) {
        document.getElementById("Grade").textContent = "A";
    } else if (average >= 80) {
        document.getElementById("Grade").textContent = "B";
    } else if (average >= 70) {
        document.getElementById("Grade").textContent = "C";
    } else if (average >= 60) {
        document.getElementById("Grade").textContent = "D";
    } else {
        document.getElementById("Grade").textContent = "F";
    }
}

