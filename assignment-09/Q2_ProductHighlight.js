$(document).ready(function () {
  // Highlight a product when its card is clicked.
  $(".product").on("click", function (event) {
    if (!$(event.target).hasClass("favorite")) {
      $(this).toggleClass("highlight");
    }

    // Read the stock status from the HTML data attribute.
    if ($(this).attr("data-stock") === "out") {
      alert("This product is currently out of stock.");
    }
  });

  // Show extra details while the pointer is over a product.
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // Favorite buttons toggle their selected state independently.
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected");
    $(this).text($(this).hasClass("selected") ? "♥" : "♡");
  });
});