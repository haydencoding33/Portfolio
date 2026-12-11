const bookmarkManagerButton = document.getElementById('bookmark-manager-button');
const complaintFormButton = document.getElementById('complaint-form-button');
const forumLeaderboardButton = document.getElementById('forum-leaderboard-button');
const buttons = document.querySelectorAll('button');
const bookmarkManagerDiv = document.getElementById('bookmark-manager-div');
const complaintFormDiv = document.getElementById('complaint-form-div');
const forumLeaderboardDiv = document.getElementById('forum-leaderboard-div');
const projectDivs = document.querySelectorAll(".project-div");

buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button === bookmarkManagerButton) {
            if (bookmarkManagerDiv.classList.contains("hidden")) {
                bookmarkManagerDiv.classList.remove("hidden");
                bookmarkManagerDiv.ariaHidden = "false";
            } else {
                bookmarkManagerDiv.classList.add("hidden");
                bookmarkManagerDiv.ariaHidden = "true";
            }
            projectDivs.forEach(project => {
                if (project !== bookmarkManagerDiv) {
                    project.ariaHidden = true;
                    project.classList.add("hidden");
                }
            });
            bookmarkManagerDiv.scrollIntoView(true); 
        } else if (button === complaintFormButton) {
            if (complaintFormDiv.classList.contains("hidden")) {
                complaintFormDiv.classList.remove("hidden");
                complaintFormDiv.ariaHidden = "false";
            } else {
                complaintFormDiv.classList.add("hidden");
                complaintFormDiv.ariaHidden = "true";
            }
            projectDivs.forEach(project => {
                if (project !== complaintFormDiv) {
                    project.ariaHidden = true;
                    project.classList.add("hidden");
                }
            });
            complaintFormDiv.scrollIntoView(true); 
        } else if (button === forumLeaderboardButton) {
            if (forumLeaderboardDiv.classList.contains("hidden")) {
                forumLeaderboardDiv.classList.remove("hidden");
                forumLeaderboardDiv.ariaHidden = "false";
            } else {
                forumLeaderboardDiv.classList.add("hidden");
                forumLeaderboardDiv.ariaHidden = "true";
            }
            projectDivs.forEach(project => {
                if (project !== forumLeaderboardDiv) {
                    project.ariaHidden = true;
                    project.classList.add("hidden");
                }
            });
            forumLeaderboardDiv.scrollIntoView(true); 
        }
    });
});