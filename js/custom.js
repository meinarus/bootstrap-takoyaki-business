// to get current year
(function () {
  var yearSpans = document.querySelectorAll("#displayYear");
  var currentYear = new Date().getFullYear();
  yearSpans.forEach(function (el) {
    el.textContent = currentYear;
  });
})();

// isotope js
window.addEventListener("load", function () {
  // init Isotope
  var grid = document.querySelector(".grid");
  if (grid) {
    var iso = new Isotope(grid, {
      itemSelector: ".all",
      percentPosition: false,
      masonry: {
        columnWidth: ".all",
      },
    });

    // filter items on button click
    var filtersElem = document.querySelector(".filters_menu");
    filtersElem.addEventListener("click", function (event) {
      if (!event.target.matches("li")) {
        return;
      }
      var filterValue = event.target.getAttribute("data-filter");
      iso.arrange({ filter: filterValue });

      // change active class
      filtersElem.querySelector(".active").classList.remove("active");
      event.target.classList.add("active");
    });
  }
});
