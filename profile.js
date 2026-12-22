
// SHOW PROFILE
function showProfile() {

    var user = getCurrentUser();

    document.querySelector("#fname").value = user.firstName;
    document.querySelector("#lname").value = user.lastName;
    document.querySelector("#email").value = user.email;
    document.querySelector("#password").value = user.password;
    document.querySelector("#gender").value = user.gender;

}


// UPDATE PROFILE
function updateProfile(event) {

    event.preventDefault();

    var user = getCurrentUser();
    var users = JSON.parse(localStorage.getItem("users")) || [];

    for (var i = 0; i < users.length; i++) {

        if (users[i].email === user.email) {

            users[i].firstName = document.querySelector("#fname").value;
            users[i].lastName = document.querySelector("#lname").value;
            users[i].password = document.querySelector("#password").value;
            users[i].gender = document.querySelector("#gender").value;

            localStorage.setItem("users", JSON.stringify(users));

            localStorage.setItem("loginuser", JSON.stringify(users[i]));

            alert("Profile Updated");

            showProfile();

            return;
        }
    }
}


// CALL FUNCTION
showProfile();