
// LOAD DASHBOARD
function loadDashboard() {
    var user = getCurrentUser();

    document.querySelector("#welcomeUser").innerText =
        "Welcome " + user.firstName;

    showDashboardPosts();
}


// CREATE POST
function createPost(event) {
    event.preventDefault();

    var user = getCurrentUser();

    var title = document.querySelector("#postTitle").value;
    var description = document.querySelector("#description").value;
    var privacy = document.querySelector("#privacy").value;

    if (title === "" || description === "") {
        return alert("Fill All Fields");
    }

    var posts = JSON.parse(localStorage.getItem("posts")) || [];

    var post = {
        id: Date.now(),
        title: title,
        description: description,
        privacy: privacy,
        authorEmail: user.email,
        authorName: user.firstName + " " + user.lastName,
        date: new Date().toLocaleString()
    };

    posts.push(post);

    localStorage.setItem("posts", JSON.stringify(posts));

    document.querySelector("form").reset();

    showDashboardPosts();
}


// SHOW MY POSTS
function showDashboardPosts() {
    var user = getCurrentUser();
    var posts = JSON.parse(localStorage.getItem("posts")) || [];

    var result = document.querySelector("#showPosts");

    result.innerHTML = "";

    for (var i = 0; i < posts.length; i++) {

        if (posts[i].authorEmail === user.email) {

            result.innerHTML += `
                <div>
                    <h3>${posts[i].title}</h3>
                    <p>${posts[i].description}</p>
                    <p>${posts[i].privacy}</p>
                    <p>Date & Time: ${posts[i].date}</p>

                    <button onclick="editPost(${posts[i].id})">Edit</button>
                    <button onclick="deletePost(${posts[i].id})">Delete</button>
                </div>
            `;
        }
    }
}


// EDIT POST
function editPost(id) {
    var posts = JSON.parse(localStorage.getItem("posts")) || [];
    var user = getCurrentUser();

    for (var i = 0; i < posts.length; i++) {

        if (posts[i].id === id && posts[i].authorEmail === user.email) {

            var title = prompt("Enter New Title", posts[i].title);

            var description = prompt("Enter New Description", posts[i].description);

            if (title === null || description === null) {
                return;
            }

            posts[i].title = title;
            posts[i].description = description;

            localStorage.setItem("posts", JSON.stringify(posts));

            showDashboardPosts();

            return;
        }
    }
}


// DELETE POST
function deletePost(id) {
    var posts = JSON.parse(localStorage.getItem("posts")) || [];
    var user = getCurrentUser();

    for (var i = 0; i < posts.length; i++) {

        if (posts[i].id === id && posts[i].authorEmail === user.email) {

            posts.splice(i, 1);

            localStorage.setItem("posts", JSON.stringify(posts));

            showDashboardPosts();

            return;
        }
    }
}


loadDashboard();
