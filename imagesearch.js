const searchForm = document.querySelector("#searchForm");
const searchBox = document.querySelector(".searchBox");
const searchResults = document.querySelector(".search-results");
const moreBtn = document.querySelector(".moreBtn");

let keyword = "";
let page = 1;
let accessKey = "0mGao7WHKPZxzopmykf8Vu1VgOw2GpsH2id7wF0p2OM";

async function searchImages() {
  keyword = searchBox.value; // jo b input ma type ho ga wa keyword hoga jo hum query ma add krein ga
  let url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;
  let response = await fetch(url);
  let data = await response.json();

  const results = data.results;
  results.map((result) => {
    let image = document.createElement("img");
    image.src = result.urls.small; // result ka ander urls ma jo small ha wo image ha
    let imageLink = document.createElement("a");
    imageLink.href = result.links.html; // ya unsplash per la ker jye ga image ko click karna links ka ander html
    imageLink.target="_blank"
    imageLink.appendChild(image);
    searchResults.appendChild(imageLink);
  });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Always prevent refresh

  // Clear previous results
  while (searchResults.firstChild) {
    searchResults.removeChild(searchResults.firstChild);
  }

  page = 1;
  searchImages();
  moreBtn.style.display = "block";
});

moreBtn.addEventListener("click", () => {
  page++;
  searchImages();
});
