function login() {

    var email = document.querySelector("#email").value.trim();
    var password = document.querySelector("#password").value;

    var users = JSON.parse(localStorage.getItem("users")) || [];

    if (email === "" || password === "") {
        return alert("Enter Email and Password");
    }

    for (var i = 0; i < users.length; i++) {

        if (users[i].email === email &&
            users[i].password === password) {

            localStorage.setItem("loginuser", JSON.stringify(users[i]));

            alert("Login Successfully");

            window.location.href = "Dashbord.html";
            return;
        }
    }

    alert("Invalid Email or Password");
}