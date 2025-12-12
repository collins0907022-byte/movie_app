const url = "https://api.themoviedb.org/3/trending/movie/day?language=en-US";
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmNGNjZmYwYzVhZjRlNTU2Zjk4MjhjM2E0ZGJjMjNlNiIsIm5iZiI6MTc1OTM5MzAzMi44MjYsInN1YiI6IjY4ZGUzNTA4MGNkYzI3NTUyYTk5MTkzMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NnJIchvulOHo7GK_ZaMzY6Sy7jJaU8SbAO5l-E2UjEk",
  },
};

fetch(url, options)
  .then(function (response) {
    if (response.ok) {
      return response.json();
    }
  })
  .then(function (data) {
    let movieData = data;
    movieDataBank(movieData);
  });

mainDiv = document.querySelector(".main");

function movieDataBank(movieData) {
  const imageUrl = "https://image.tmdb.org/t/p/w600_and_h900_bestv2";

  for (i = 0; i < movieData.results.length; i++) {
    let cards = document.createElement("div");
    cards.className = "cards";
    mainDiv.append(cards);

    let imgDiv = document.createElement("div");
    imgDiv.className = "imgDiv";
    cards.append(imgDiv);

    let imgsrc = document.createElement("img");
    imgsrc.src = imageUrl + movieData.results[i].poster_path;
    imgDiv.append(imgsrc);

    //this is the label div
    let labelDiv = document.createElement("div");
    labelDiv.className = "labelDiv";
    cards.append(labelDiv);

    //this is the title
    let titleSpan = document.createElement("span");
    titleSpan.className = "span";
    labelDiv.append(titleSpan);

    let titleLabel = document.createElement("label");
    titleLabel.textContent = "";
    titleLabel.className = "titleLabel";
    titleSpan.append(titleLabel);

    let title = document.createElement("label");
    title.textContent = movieData.results[i].title;
    title.className = "title";
    titleSpan.append(title);

    //this is the year
    let yearspan = document.createElement("label");
    yearspan.className = "span";
    labelDiv.append(yearspan);

    let yearLabel = document.createElement("label");
    yearLabel.textContent = "Release Date:";
    yearLabel.className = "features";
    yearspan.append(yearLabel);

    let year = document.createElement("label");
    year.textContent = movieData.results[i].release_date;
    year.className = "year";
    yearspan.append(year);

    //this is the media type
    let mediaSpan = document.createElement("span");
    mediaSpan.className = "span";
    labelDiv.append(mediaSpan);

    let mediaTypeLabel = document.createElement("label");
    mediaTypeLabel.textContent = "";
    mediaTypeLabel.className = "features";
    mediaSpan.append(mediaTypeLabel);

    let mediaType = document.createElement("label");
    mediaType.textContent = movieData.results[i].media_type;
    mediaType.className = "mediaType";
    mediaSpan.append(mediaType);

    //this is the vote average
    let voteAverageSpan = document.createElement("span");
    voteAverageSpan.className = "span";
    labelDiv.append(voteAverageSpan);

    let voteAverageLabel = document.createElement("label");
    voteAverageLabel.textContent = "Rating:";
    voteAverageLabel.className = "features";
    voteAverageSpan.append(voteAverageLabel);

    let voteAverage = document.createElement("label");
    voteAverage.textContent = movieData.results[i].vote_average;
    voteAverage.className = "voteAverage";
    voteAverageSpan.append(voteAverage);

    //this is the overView
    let overViewSpan = document.createElement("span");
    overViewSpan.className = "overViewSpan";
    labelDiv.append(overViewSpan);

    let overViewLabel = document.createElement("label");
    overViewLabel.textContent = "";
    overViewLabel.className = "features";
    overViewSpan.append(overViewLabel);

    let overView = document.createElement("label");
    overView.textContent = movieData.results[i].overview;
    overView.className = "overView";
    overViewSpan.append(overView);
  }
}

/*


three buttons 


rock 


*/
