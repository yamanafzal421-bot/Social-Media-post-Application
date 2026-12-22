
// SHOW ALL POSTS
function showAllPosts() {

    var user = getCurrentUser();
    var posts = JSON.parse(localStorage.getItem("posts")) || [];
    var result = document.querySelector("#allPosts");

    result.innerHTML = "";

    for (var i = 0; i < posts.length; i++) {

        if (posts[i].privacy === "public" ||
            posts[i].authorEmail === user.email) {

            var owner = posts[i].authorEmail === user.email;

            result.innerHTML += `
                <div class="post-card">

                    <div class="post-header">
                        <h2>${posts[i].title}</h2>
                        <span>${posts[i].privacy}</span>
                    </div>

                    <p class="post-description">
                        ${posts[i].description}
                    </p>

                    <div class="post-footer">
                        <p>Posted By: ${posts[i].authorName}</p>
                        <p>Date & Time: ${posts[i].date || "Not available"}</p>
                    </div>

                    ${owner ? `
                        <div class="post-buttons">
                            <button onclick="editPost(${posts[i].id})">Edit</button>
                            <button onclick="deletePost(${posts[i].id})">Delete</button>
                        </div>
                    ` : ""}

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

            if (title === null || title.trim() === "") {
                return;
            }

            var description = prompt("Enter New Description", posts[i].description);

            if (description === null || description.trim() === "") {
                return;
            }

            posts[i].title = title;
            posts[i].description = description;

            localStorage.setItem("posts", JSON.stringify(posts));

            showAllPosts();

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

            showAllPosts();

            return;
        }
    }
}


// CALL FUNCTION
showAllPosts();