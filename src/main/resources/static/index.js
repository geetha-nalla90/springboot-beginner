var users=[
    {
        "image":"/images/john.png",
        "name":"John Doe",
        "gender":"Male"

    },{
         "image":"/images/jane.png",
        "name":"Jane Doe",
        "gender":"Female"

    }
]

var id = 0;

function displayUser(user) {
    document.getElementById("user-image").src = user.image;
    document.getElementById("user-name").textContent = user.name;
    document.getElementById("user-gender").textContent = user.gender;
}

function showUserError(error) {
    console.error("Could not load user:", error);
    var userName = document.getElementById("user-name");
    if (userName) {
        userName.textContent = "Unable to load user. Please try again.";
    }
}

function toggleUser() {
    id = (id + 1) % users.length;
    displayUser(users[id]);
}

function randomUser() {
    fetch("https://randomuser.me/api")
        .then(function (res) {
            if (!res.ok) {
                throw new Error("External user service returned " + res.status);
            }
            return res.json();
        })
        .then(function (data) {
            var result = data.results && data.results[0];
            if (!result) {
                throw new Error("External user service returned no user");
            }
            displayUser({
                image: result.picture.large,
                name: result.name.first + " " + result.name.last,
                gender: result.gender
            });
        })
        .catch(function (error) {
            showUserError(error);
        });
}

function myRandomUser() {
    fetch("/api/users/random")
        .then(function (res) {
            if (!res.ok) {
                throw new Error("Application user service returned " + res.status);
            }
            return res.json();
        })
        .then(function (user) {
            displayUser(user);
        })
        .catch(function (error) {
            showUserError(error);
        });
}