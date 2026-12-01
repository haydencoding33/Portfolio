/* eslint-disable no-undef */
const projectButtons = document.querySelectorAll(".projects-button");
const projectDivs = document.querySelectorAll(".project-div");
const bookmarkManagerDiv = document.getElementById("bookmark-manager-div");
const complaintFormDiv = document.getElementById("complaint-form-div");
const forumLeaderboardDiv = document.getElementById("forum-leaderboard-div");
const bookmarkManagerButton = document.getElementById("bookmark-manager-button");
const complaintFormButton = document.getElementById("complaint-form-button");
const forumLeaderboardButton = document.getElementById("forum-leaderboard-button");

const scrollToBookmark = () => {
    bookmarkManagerDiv.scrollIntoView({behavior: "smooth"});
}
const scrollToComplaintForm = () => {
    complaintFormDiv.scrollIntoView({behavior: "smooth"});
}
const scrollToForumLeaderboard = () => {
    forumLeaderboardDiv.scrollIntoView({behavior: "smooth"});
}

projectButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (button.id === 'bookmark-manager-button') {
            if (bookmarkManagerDiv.style.display === 'flex') {
                bookmarkManagerDiv.style.display = 'none';
                bookmarkManagerDiv.ariaHidden = 'true';
                return;
            }
            projectDivs.forEach(div => {
                if (div.id !== 'bookmark-manager-div') {
                    div.style.display = 'none';
                    div.ariaHidden = 'true';
                }
            });
            bookmarkManagerDiv.style.display = 'flex';
            bookmarkManagerDiv.ariaHidden = 'false';
        } else if (button.id === 'complaint-form-button') {
            if (complaintFormDiv.style.display === 'flex') {
                complaintFormDiv.style.display = 'none';
                complaintFormDiv.ariaHidden = 'true';
                return;
            }
            projectDivs.forEach(div => {
                if (div.id !== 'complaint-form-div') {
                    div.style.display = 'none';
                    div.ariaHidden = 'true';
                }
            });
            complaintFormDiv.style.display = 'flex';
            complaintFormDiv.ariaHidden = 'false';
        } else if (button.id === 'forum-leaderboard-button') {
            if (forumLeaderboardDiv.style.display === 'flex') {
                forumLeaderboardDiv.style.display = 'none';
                forumLeaderboardDiv.ariaHidden = 'true';
                return;
            }
            projectDivs.forEach(div => {
                if (div.id !== 'forum-leaderboard-div') {
                    div.style.display = 'none';
                    div.ariaHidden = 'true';
                }
            });
            forumLeaderboardDiv.style.display = 'flex';
            forumLeaderboardDiv.ariaHidden = 'false';
        }
    });
});

bookmarkManagerButton.addEventListener("click", () => {
    if (bookmarkManagerDiv.style.display === "flex") {
        scrollToBookmark();
    }
});

complaintFormButton.addEventListener("click", () => {
    if (complaintFormDiv.style.display === "flex") {
        scrollToComplaintForm();
    }
});

forumLeaderboardButton.addEventListener("click", () => {
    if (forumLeaderboardDiv.style.display === "flex") {
        scrollToForumLeaderboard();
    }
});
