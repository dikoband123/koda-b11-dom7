const teaGlass = $(".tea");
const empGlass = $(".empty");
const coffeeGlass = $(".coffee");

teaGlass.on("click", function () {
  empGlass.on("click", function () {
    teaGlass.addClass("empty").removeClass("tea");
    empGlass.addClass("tea").removeClass("empty");
  });
});

coffeeGlass.on("click", function () {
  teaGlass.on("click", function () {
    coffeeGlass.addClass("empty").removeClass("coffee");
    teaGlass.addClass("coffee").removeClass("empty");
  });
});

empGlass.on("click", function () {
  coffeeGlass.on("click", function () {
    empGlass.addClass("empty").removeClass("tea");
    coffeeGlass.addClass("tea").removeClass("empty");
  });
});