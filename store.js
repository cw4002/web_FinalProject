const signupForm = document.getElementById('signupForm');
signupForm.addEventListener("submit", function(event) {
    for (let i = 0; i < signupForm.elements.length - 2; i++) {
        const element = signupForm.elements[i];

        if (element.value === "" || element.value === null) {
            alert("Please enter a value for " + element.name);
            element.focus();
            element.select();
            element.style.backgroundColor = "#ffcccc";
            event.preventDefault();
            return;
        }

        else if (i==1 && element.value.length<8){
            alert("Password must contain at least 8 characters");
            element.focus();
            element.select();
            element.style.backgroundColor = "#ffcccc";
            event.preventDefault();
            return;
        }

        else if (i==1 &&(!/[A-Z]/.test(element.value) || !/[a-z]/.test(element.value) || !/[0-9]/.test(element.value))) {
            alert('Password must contain at least one uppercase letter, one lowercase letter, and one number.');
            element.focus();
            element.select();
            element.style.backgroundColor = "#ffcccc";
            event.preventDefault();
            return;
        }
    }
    alert("Registration successful!");
});

signupForm.addEventListener("reset", function () {
    for (let i = 0; i < signupForm.elements.length - 2; i++) {
        const element = signupForm.elements[i];
        element.style.backgroundColor = ""; 
    }
});

const checkoutForm = document.getElementById('checkout-form');
checkoutForm.addEventListener("submit", function(event) {
    for (let i = 0; i < checkoutForm.elements.length - 2; i++) {
        const element = checkoutForm.elements[i];

        if (element.value === "" || element.value === null) {
            alert("Please enter a value for " + element.name);
            element.focus();
            element.select();
            element.style.backgroundColor = "#ffcccc";
            event.preventDefault();
            return;
        }

        else if (i == 2 && element.value.length != 16  ) {
            alert("Please enter a valid credit card number with a length of 16");
            element.focus();
            element.select();
            element.style.backgroundColor = "#ffcccc";
            event.preventDefault();
            return;
        }
    }
});

checkoutForm.addEventListener("reset", function () {
    for (let i = 0; i < checkoutForm.elements.length - 2; i++) {
        const element = checkoutForm.elements[i];
        element.style.backgroundColor = ""; 
    }
});