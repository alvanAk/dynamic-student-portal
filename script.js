if (document.querySelector(".home-layout")) {
    alert("Welcome to the Dynamic Student Portal!");
}alert("Welcome to the Dynamic Student Portal!");

console.log("Student Portal is running successfully!");

let studentName = "Alex";
let yearOfStudy = 2;

if (yearOfStudy === 1) {
    console.log(studentName + " is a First Year student.");
} else {
    console.log(studentName + " is in Year " + yearOfStudy + ".");
}

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

const registrationForm = document.querySelector("form");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        const nameField = document.getElementById("fullname");

        if (nameField.value.trim() === "") {

            event.preventDefault();

            alert("Please enter your full name before submitting.");

        }

    });

}
