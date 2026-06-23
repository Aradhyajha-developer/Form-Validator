let form =
document.getElementById(
    "signupForm"
);

let email =
document.getElementById(
    "email"
);

let password =
document.getElementById(
    "password"
);

let error =
document.getElementById(
    "error"
);

form.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        let emailValue =
        email.value.trim();

        let passwordValue =
        password.value.trim();

        if(
            emailValue === "" ||
            passwordValue === ""
        ){

            error.textContent =
            "All fields are required!";

        }

        else{

            error.textContent =
            "";

            alert(
                "Signed Up Successfully!"
            );

        }

    }
);