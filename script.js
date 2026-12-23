const teaGlass = document.querySelector(".tea");
const empGlass = document.querySelector(".empty");
const coffeeGlass = document.querySelector(".coffee");

// teaGlass.addEventListener("click", function (empty) {
//   if (empty.getAttribute("class") === "empty") {
//     empty.addEventListener("click", function (event) {
//       teaGlass.setAttribute("empty");
//       event.setAttribute("tea");
//     });
//   }
// });

teaGlass.addEventListener("click", function (first) {
  if (first.target.getAttribute("class") === "tea") {
    empGlass.addEventListener("click", function (second) {
      if (second.target.getAttribute("class") === "empty") {
        teaGlass.setAttribute("class", "empty");
        empGlass.setAttribute("class", "tea");
      }
    });
  }
});

// empGlass.addEventListener("click", function (event) {
//   if (event.target.getAttribute("class") === "tea") {
//     teaGlass.addEventListener("click", function (event) {
//       if (event.target.getAttribute("class") === "empty") {
//         teaGlass.setAttribute("class", "tea");
//         empGlass.setAttribute("class", "empty");
//       }
//     });
//   }
// });

coffeeGlass.addEventListener("click", function (event) {
  if (event.target.getAttribute("class") === "coffee") {
    teaGlass.addEventListener("click", function (event) {
      if (event.target.getAttribute("class") === "empty") {
        coffeeGlass.setAttribute("class", "empty");
        teaGlass.setAttribute("class", "coffee");
      }
    });
  }
});

// coffeeGlass.addEventListener("click", function (event) {
//   if (event.target.getAttribute("class") === "coffee") {
//     teaGlass.addEventListener("click", function (event) {
//       if (event.target.getAttribute("class") === "empty") {
//         coffeeGlass.setAttribute("class", "empty");
//         teaGlass.setAttribute("class", "coffee");
//       }
//     });
//   }
// });

empGlass.addEventListener("click", function () {
  coffeeGlass.addEventListener("click", function (event) {
    if (event.target.getAttribute("class") === "empty") {
      empGlass.setAttribute("class", "emp");
      coffeeGlass.setAttribute("class", "tea");
    }
  });
});
