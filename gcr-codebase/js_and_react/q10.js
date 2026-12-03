$(document).ready(function () {

    // Store registered emails
    let registeredEmails = [
        "test@gmail.com",
        "admin@gmail.com"
    ];

    // Validate form when submitted
    $("#registerForm").submit(function (event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;

        // Reset previous error borders
        $("input").css("border", "1px solid gray");

        $("#message").text("");

        // Check name is not empty
        if (name === "") {
            $("#name").css("border", "2px solid red");
            valid = false;
        }

        // Validate email format
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#email").css("border", "2px solid red");
            valid = false;
        }

        // Check email uniqueness
        else if (registeredEmails.includes(email.toLowerCase())) {
            $("#email").css("border", "2px solid red");
            $("#message").text("Email is already registered!");
            valid = false;
        }

        // Check password length
        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            valid = false;
        }

        // Display success message
        if (valid) {

            registeredEmails.push(email.toLowerCase());

            $("#message")
                .css("color", "green")
                .text("Registration Successful!");

            $("#registerForm")[0].reset();
        }

        else {
            if (!$("#message").text()) {
                $("#message")
                    .css("color", "red")
                    .text("Please correct the highlighted fields.");
            }
        }

    });

});