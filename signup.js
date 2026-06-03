const usernameEl = document.querySelector("#username");
const emailEl = document.querySelector("#signup-email");
const passwordEl = document.querySelector("#signup-password");
const confirmPasswordEl = document.querySelector("#confirm-password");

const form = document.querySelector("#signupForm");

// Submit Event

form.addEventListener("submit", function(e){

    e.preventDefault();

    const isUsernameValid = checkUsername();
    const isEmailValid = checkEmail();
    const isPasswordValid = checkPassword();
    const isConfirmPasswordValid = checkConfirmPassword();

    const isFormValid =
        isUsernameValid &&
        isEmailValid &&
        isPasswordValid &&
        isConfirmPasswordValid;

    if(isFormValid){

       if(isFormValid){

    // Directly redirect to homepage
    window.location.href = "home.html";
}

        document.querySelectorAll(".form-field").forEach(field=>{
            field.classList.remove("success");
        });
    }
});

// Username Validation

function checkUsername(){

    let valid = false;

    const username = usernameEl.value.trim();

    if(!isRequired(username)){

        showError(usernameEl,"Username cannot be blank");

    }
    else if(username.length < 3){

        showError(usernameEl,"Username must be at least 3 characters");

    }
    else{

        showSuccess(usernameEl);
        valid = true;
    }

    return valid;
}

// Email Validation

function checkEmail(){

    let valid = false;

    const email = emailEl.value.trim();

    if(!isRequired(email)){

        showError(emailEl,"Email cannot be blank");

    }
    else if(!isEmailValid(email)){

        showError(emailEl,"Email is not valid");

    }
    else{

        showSuccess(emailEl);
        valid = true;
    }

    return valid;
}

// Password Validation

function checkPassword(){

    let valid = false;

    const password = passwordEl.value.trim();

    if(!isRequired(password)){

        showError(passwordEl,"Password cannot be blank");

    }
    else if(password.length < 8){

        showError(passwordEl,"Password must be at least 8 characters");

    }
    else{

        showSuccess(passwordEl);
        valid = true;
    }

    return valid;
}

// Confirm Password

function checkConfirmPassword(){

    let valid = false;

    const confirmPassword = confirmPasswordEl.value.trim();
    const password = passwordEl.value.trim();

    if(!isRequired(confirmPassword)){

        showError(confirmPasswordEl,"Please confirm password");

    }
    else if(password !== confirmPassword){

        showError(confirmPasswordEl,"Passwords do not match");

    }
    else{

        showSuccess(confirmPasswordEl);
        valid = true;
    }

    return valid;
}

// Show Error

function showError(input,message){

    const formField = input.parentElement.parentElement;

    formField.classList.remove("success");
    formField.classList.add("error");

    const error = formField.querySelector("small");

    error.textContent = message;
}

// Show Success

function showSuccess(input){

    const formField = input.parentElement.parentElement;

    formField.classList.remove("error");
    formField.classList.add("success");

    const error = formField.querySelector("small");

    error.textContent = "";
}

function isRequired(value){

    return value !== "";
}

function isEmailValid(email){

    const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    return re.test(email);
}