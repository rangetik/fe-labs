const reviews = document.getElementById("reviews");
const dotsBox = document.getElementById("dots");
const cards = reviews.querySelectorAll(".review");

function cardsPerPage() {
  return Math.round(reviews.clientWidth / cards[0].offsetWidth);
}

function pageWidth() {
  return cards[cardsPerPage()].offsetLeft;
}

function createDots() {
  const pages = Math.ceil(cards.length / cardsPerPage());
  dotsBox.innerHTML = "";

  for (let i = 0; i < pages; i++) {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Сторінка " + (i + 1));
    dot.addEventListener("click", function () {
      reviews.scrollTo({ left: i * pageWidth() });
    });
    dotsBox.appendChild(dot);
  }
  updateActiveDot();
}

function updateActiveDot() {
  const page = Math.round(reviews.scrollLeft / pageWidth());
  dotsBox.querySelectorAll("button").forEach(function (dot, i) {
    dot.classList.toggle("active", i === page);
  });
}

reviews.addEventListener("scroll", updateActiveDot);
window.addEventListener("resize", createDots);
createDots();