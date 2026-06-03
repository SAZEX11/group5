const form = document.querySelector("#forgotForm");

const emailEl = document.querySelector("#email");

// SUBMIT EVENT

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const isEmailValid = checkEmail();

    // IF EMAIL IS VALID

    if (isEmailValid) {

        // OPEN SUCCESS PAGE

        window.location.href = "reset-success.html";
    }
});

// EMAIL VALIDATION

function checkEmail() {

    let valid = false;

    const email = emailEl.value.trim();

    // EMPTY EMAIL

    if (email === "") {

        showError(emailEl, "Email cannot be blank");
    }

    // INVALID EMAIL

    else if (!validateEmail(email)) {

        showError(emailEl, "Please enter a valid email");
    }

    // SUCCESS

    else {

        showSuccess(emailEl);

        valid = true;
    }

    return valid;
}

// SHOW ERROR

function showError(input, message) {

    const formField = input.parentElement.parentElement;

    formField.classList.remove("success");

    formField.classList.add("error");

    const error = formField.querySelector("small");

    error.textContent = message;
}

// SHOW SUCCESS

function showSuccess(input) {

    const formField = input.parentElement.parentElement;

    formField.classList.remove("error");

    formField.classList.add("success");

    const error = formField.querySelector("small");

    error.textContent = "";
}

// EMAIL REGEX

function validateEmail(email) {

    const re =
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    return re.test(email);
}