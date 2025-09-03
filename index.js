document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("form");
    form.addEventListener("submit", function () {
        var name = form.querySelector('input[placeholder="username"]');
        var email = form.querySelector('input[type="email"]');
        var password = form.querySelector('input[type="password"]');
        var phone = form.querySelector('input[type="tel"]');
        var course = form.querySelector('select.form-select');
        var gender = form.querySelectorAll('input[name="gender"]:checked');
        var valid = true;
        var msg = "";
        if (name.value === "") {
            valid = false;
            msg += "Name is required.\n";
        }
        if (email.value === "" || email.value.indexOf("@") === -1) {
            valid = false;
            msg += "Enter a valid email.\n";
        }
        if (password.value.length < 4) {
            valid = false;
            msg += "Password must be at least 4 characters.\n";
        }
        if (phone.value === "" || isNaN(phone.value)) {
            valid = false;
            msg += "Enter a valid phone number.\n";
        }
        if (course.value === "Select...") {
            valid = false;
            msg += "Please select a course.\n";
        }
        if (!valid) {
            alert(msg);
        } else {
            alert("Form submitted successfully!");
        }
    });
});
