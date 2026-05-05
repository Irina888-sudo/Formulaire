const email = document.getElementById('email');
const error_Email = document.getElementById('errorEmail');

function validerEmail() {
    const value = email.value.trim();
    
    if(value.toLowerCase().endsWith('@gmail.com')) {
        email.classList.remove('is-invalid');
        error_Email.style.display = 'none';
        email.style.borderColor = 'green';
    } else {
        error_Email.style.display = 'block';
        email.classList.add('is-invalid');
        error_Email.innerText= "Seules les adresses @gmail.com sont acceptées.";
        email.style.borderColor = 'red';
    }
}


function validatePassword() {
    const passwordInput = document.getElementById('password');
    const password = passwordInput.value.trim();
    const errorMdp = document.getElementById('errorMdp');

    // Regex : au moins 8 caractères, 
    const regexPassword = /^(?=.).{8,}$/;

    if (regexPassword.test(password)) {
        passwordInput.classList.remove('is-invalid');
        passwordInput.style.borderColor = 'green';
        errorMdp.style.display = 'none';
         
        // Optionnel : masquer un message d'erreur si vous en avez un
    } else {
        passwordInput.classList.add('is-invalid');
        passwordInput.style.borderColor = 'red';
        errorMdp.style.display = 'block';
        errorMdp.innerText= "Le mot de passe doit contenir au moins 8 caractères."

    }
}


function validatePhoneNumber() {
    const phoneInput = document.getElementById('phone');
    const phoneNumber = phoneInput.value.trim();
    const errorPhone = document.getElementById('errorPhone');

    // Regex France : commence par 0, total 10 chiffres
    const regexFR = /^0[1-9]\d{8}$/; 
    // Regex Madagascar : commence par 03, total 9 chiffres
    const regexMG = /^03[2348]\d{7}$/; 

    if (regexFR.test(phoneNumber)) {
        phoneInput.classList.remove('is-invalid');
        phoneInput.style.borderColor = 'green';
        // Optionnel : masquer un message d'erreur si vous en avez un
    } else {
        phoneInput.classList.add('is-invalid');
        phoneInput.style.borderColor = 'red';
            errorPhone.innerText= "Le numéro doit être au format français (ex: 0123456789)"
        errorPhone.style.display = 'block';
    }

    if (regexMG.test(phoneNumber)) {
        phoneInput.classList.remove('is-invalid');
        phoneInput.style.borderColor = 'green';
        // Optionnel : masquer un message d'erreur si vous en avez un
    } else {
        phoneInput.classList.add('is-invalid');
        phoneInput.style.borderColor = 'red';
            errorPhone.innerText= "Le numéro doit être au format malgache (ex: 0321234567)"
        errorPhone.style.display = 'block';

    }
}

document.getElementById('signup_form').addEventListener('submit', function(event) {
    event.preventDefault(); 
    validerEmail();
    validatePhoneNumber();
    validatePassword();
    validatePhoneNumber();

});