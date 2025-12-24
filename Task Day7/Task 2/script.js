var form = document.getElementById("userForm");
var usernameInput = document.getElementById("username");
var ageInput = document.getElementById("age");
var emailInput = document.getElementById("email");
var userData = document.getElementById("userData");
var clearBtn = document.getElementById("clearBtn");
var usernameError = document.getElementById("usernameError");
var ageError = document.getElementById("ageError");
var emailError = document.getElementById("emailError");


form.addEventListener("submit", function (e) {
    e.preventDefault();

    var username = usernameInput.value.trim();
    var age = ageInput.value.trim();
    var email = emailInput.value.trim();

    usernameError.textContent = "";
    ageError.textContent = "";
    emailError.textContent = "";

    var hasError = false;

    if (username === "") {
        usernameError.textContent = "Username is required";
        hasError = true;
    } else if (!isNaN(username)) {
        usernameError.textContent = "Name must be text only";
        hasError = true;
    }

    if (age === "") {
        ageError.textContent = "Age is required";
        hasError = true;
    } else if (isNaN(age) || age <= 0) {
        ageError.textContent = "Age must be a positive number";
        hasError = true;
    }

    if (email === "") {
        emailError.textContent = "Email is required";
        hasError = true;
    } else if (!email.includes("@") || !email.includes(".")) {
        emailError.textContent = "Please enter a valid email";
        hasError = true;
    }

    if (hasError) return;

    var row = document.createElement("tr");
    row.innerHTML = `
        <td>${username}</td>
        <td>${age}</td>
        <td>${email}</td>
    `;
    userData.appendChild(row);

    form.reset();
});

clearBtn.addEventListener("click", function () {
    userData.innerHTML = "";
    usernameError.textContent = "";
    ageError.textContent = "";
    emailError.textContent = "";
});
