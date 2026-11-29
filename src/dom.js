const searchInput = document.querySelector("#search-input");
const searchButton = document.querySelector(".search-btn");


searchButton.addEventListener("click", () => {

    if(searchInput.value === "") {
        throw new Error("Please enter a city name");
    }
});