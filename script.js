const githubUsername = "BrynneEmaline";

fetch(`https://api.github.com/users/${githubUsername}`)
    .then(response => {
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then(data => {

        const avatar = document.getElementById("avatar");
        avatar.src = data.avatar_url;
        avatar.alt = `${data.name || githubUsername}'s Github profile picture`;

        const bio = document.getElementById("github-bio");
        bio.textContent = data.bio || "No bio available.";
    })
    .catch(error => {
        console.error("There was a problem fetching the data:", error);
        document.getElementById("github-bio").textContent =
            "unable to load profile";
    });


