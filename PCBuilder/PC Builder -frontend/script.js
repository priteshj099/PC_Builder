document.addEventListener("DOMContentLoaded", function () {
    const registrationform = document.getElementById("registrationform");
    const loginform = document.getElementById("loginform");

    // Handle registration
    if (registrationform) {
        registrationform.addEventListener("submit", function (e) {
            e.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            const confirmpassword = document.getElementById("confirmpassword").value;

            if (password === confirmpassword) {
                fetch("http://localhost:8080/PCBuilder/Register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ username: username, password: password })
                })
                .then(response => response.json())
                .then(data => {
                    alert(data.message); // message from backend
                    window.location.href = "indexL.html"; // redirect to login
                })
                .catch(error => {
                    console.error("Registration Error:", error);
                });
            } else {
                alert("Password and Confirm Password do not match");
            }
        });
    }

    // Handle login
    if (loginform) {
        loginform.addEventListener("submit", function (f) {
            f.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            fetch("http://localhost:8080/PCBuilder/Login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username: username, password: password })
            })
            .then(response => response.json())
            .then(data => {
                console.log("Response from backend:", data);
                if (data.message === "success") {
                    alert("Logged in successfully");
                    window.location.href = "firstP.html"; // redirect after login
                } else {
                    alert("Invalid credentials or user not registered");
                }
            })
            .catch(error => {
                console.error("Login Error:", error);
            });
        });
    }
});
