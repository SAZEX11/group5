const emailEl = document.querySelector("#email");
const passwordEl = document.querySelector("#password");

const form = document.querySelector("#loginForm");

// Submit Event

form.addEventListener("submit", function(e){

    e.preventDefault();

    const isEmailValid = checkEmail();
    const isPasswordValid = checkPassword();

    const isFormValid =
        isEmailValid &&
        isPasswordValid;

    if(isFormValid){

    // Directly redirect to homepage
    window.location.href = "home.html";
}
        document.querySelectorAll(".form-field").forEach(field=>{
            field.classList.remove("success");
        });
    }
);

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
    else if(password.length < 6){

        showError(passwordEl,"Password must be at least 6 characters");

    }
    else{

        showSuccess(passwordEl);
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