
// SIGN UP
function signUp() {

    var fname = document.querySelector("#fname").value;
    var lname = document.querySelector("#lname").value;
    var email = document.querySelector("#email").value;
    var password = document.querySelector("#password").value;
    var gender = document.querySelector('input[name="gender"]:checked');

    // CHECK EMPTY INPUTS
    if (fname === "" || lname === "" || email === "" ||
        password === "" || gender === null) {
        return alert("Fill All Fields");
    }

    // GET USERS
    var users = JSON.parse(localStorage.getItem("users")) || [];

    // CHECK DUPLICATE EMAIL
    var checkEmail = users.find(function(user) {
        return user.email === email;
    });

    if (checkEmail) {
        return alert("Email Already Exists");
    }

    // CREATE USER
    var user = {
        firstName: fname,
        lastName: lname,
        email: email,
        password: password,
        gender: gender.value
    };

    // SAVE USER
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup Successfully");
    window.location.href = "login.html";
}


// LOGOUT
function logout() {
    localStorage.removeItem("loginuser");
    window.location.replace("login.html");
}


// GET CURRENT USER
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("loginuser"));
}


// PAGE PROTECTION
function checkPageAccess() {

    var user = getCurrentUser();
    var page = document.body.dataset.page;

    if (page === "protected" && user === null) {
        window.location.replace("login.html");
    }

    if (page === "auth" && user !== null) {
        window.location.replace("Dashbord.html");
    }
}

checkPageAccess();
