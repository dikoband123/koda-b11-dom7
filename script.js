const teaGlass = $(".tea");
const empGlass = $(".empty");
const coffeeGlass = $(".coffee");
let empty = "empty";

teaGlass.on("click", function () {
  if (teaGlass.attr("class") === "tea") {
    teaGlass.addClass("empty").removeClass("tea");
    empty = "tea";
  } else if (teaGlass.attr("class") === "coffee") {
    teaGlass.addClass("empty").removeClass("coffee");
    empty = "coffee";
  } else {
    teaGlass.addClass(empty).removeClass("empty");
    empty = "";
  }
})

empGlass.on("click", function () {
  if (empGlass.attr("class") === "tea") {
    empGlass.addClass("empty").removeClass("tea");
    empty = "tea";
  } else if (empGlass.attr("class") === "coffee") {
    empGlass.addClass("empty").removeClass("coffee");
    empty = "coffee";
  } else {
    empGlass.addClass(empty).removeClass("empty");
    empty = "";
  }
})

coffeeGlass.on("click", function () {
  if (coffeeGlass.attr("class") === "tea") {
    coffeeGlass.addClass("empty").removeClass("tea");
    empty = "tea";
  } else if (coffeeGlass.attr("class") === "coffee") {
    coffeeGlass.addClass("empty").removeClass("coffee");
    empty = "coffee";
  } else {
    coffeeGlass.addClass(empty).removeClass("empty");
    empty = "";
  }
})

// teaGlass.on("click", function () {
//   empGlass.on("click", function () {
//     teaGlass.addClass("empty").removeClass("tea");
//     empGlass.addClass("tea").removeClass("empty");
//   });
// });

// coffeeGlass.on("click", function () {
//   teaGlass.on("click", function () {
//     coffeeGlass.addClass("empty").removeClass("coffee");
//     teaGlass.addClass("coffee").removeClass("empty");
//   });
// });

// empGlass.on("click", function () {
//   coffeeGlass.on("click", function () {
//     empGlass.addClass("empty").removeClass("tea");
//     coffeeGlass.addClass("tea").removeClass("empty");
//   });
// });