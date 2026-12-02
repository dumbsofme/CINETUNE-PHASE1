
// SELECT ALL MOOD BUTTONS

const moodButtons = document.querySelectorAll(".mood-btn");

const moodMessage = document.getElementById("mood-message");


// MOOD BUTTON CLICK EVENT

moodButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // GET SELECTED MOOD

        const selectedMood = button.dataset.mood;


        // REMOVE PREVIOUS SELECTION

        moodButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });


        // HIGHLIGHT SELECTED BUTTON

        button.classList.add("selected");


        // DISPLAY MESSAGE

        moodMessage.textContent =
            "Your selected mood is " + selectedMood +
            ". Get ready to discover something special!";

    });

});


const movieSearch = document.getElementById("movieSearch");
const searchBtn = document.getElementById("searchBtn");

function searchMovies() {
    const searchValue = movieSearch.value.toLowerCase().trim();

    const movieCards = document.querySelectorAll(".movie-card");

    movieCards.forEach(function(card) {
        const movieName = card.querySelector("h3").textContent.toLowerCase();

        if (movieName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchBtn.addEventListener("click", searchMovies);

movieSearch.addEventListener("input", searchMovies);

