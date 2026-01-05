import { getMovieReviewsData } from "./data.js";

const getData = getMovieReviewsData();

function init() {
  calMovieStats(getData);
  paitMovieRevies(getData);
}

function calMovieStats(movieData) {
  const flatMovieData = movieData.flat();
  const totalMovie = movieData.length;
  const totalRevies = flatMovieData.length;

  const totalrating = flatMovieData.reduce((accumulator, movie) => {
    return accumulator + movie.rating;
  }, 0);
  const avgRating = (totalrating / flatMovieData.length).toFixed(2);
  paintMovieStats("totalMovie", totalMovie);
  paintMovieStats("avgRating", avgRating);
  paintMovieStats("totalReview", totalRevies);
  // console.log(
  //   "total : " +
  //     totalMovie +
  //     " total reviews : " +
  //     totatRevies +
  //     " avg_rating : " +
  //     avgRating.toFixed(2)
  // );
}

function paintMovieStats(paint_El, stats) {
  const element = document.getElementById(paint_El);
  const createElement = document.createElement("span");
  createElement.innerText = `Total : ${stats}`;
  element.appendChild(createElement);
}

function paitMovieRevies(movieData) {
  const reviewsElm = document.getElementById("movieListId");
  const listulElm = reviewsElm.querySelector("ul");
  // iterate into the element
  const flatData = movieData.flat();
  const sortedData = flatData.sort((a, b) => b.on - a.on);
  sortedData.map((movie) => {
    // get list

    //
    const listElm = document.createElement("li");
    listElm.classList.add("card", "mx-4");
    const titleEm = document.createElement("p");
    titleEm.classList.add("text-3xl", "my-2");
    titleEm.innerText = `${movie.title}`;
    listElm.appendChild(titleEm);

    const reviewElm = document.createElement("p");
    reviewElm.innerText = `${movie.content}`;
    listElm.appendChild(reviewElm);

    const byElm = document.createElement("p");
    byElm.innerText = `By ${movie.by} on ${new Intl.DateTimeFormat(
      "en-BN"
    ).format(movie.on)}`;
    listElm.appendChild(byElm);

    listulElm.appendChild(listElm);
  });
}

init();
