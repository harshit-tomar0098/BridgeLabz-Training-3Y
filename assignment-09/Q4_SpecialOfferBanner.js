$(document).ready(function () {
  // Hide one selected banner and restore all banners with Show All.
  $("#hide").on("click", function () { $(".banner:first").hide(); });
  $("#show").on("click", function () { $(".banner").show(); });

  // Slide effects demonstrate animated vertical hiding and showing.
  $("#slideUp").on("click", function () { $(".banner:visible").slideUp(400); });
  $("#slideDown").on("click", function () { $(".banner:hidden").slideDown(400); });

  // Fade effects gradually change banner visibility.
  $("#fadeOut").on("click", function () { $(".banner:visible").fadeOut(500); });
  $("#fadeIn").on("click", function () { $(".banner:hidden").fadeIn(500); });

  // Rotate the visible offer every five seconds using fadeOut/fadeIn.
  let current = 0;
  const banners = $(".banner");
  banners.hide().eq(0).show();

  setInterval(function () {
    banners.eq(current).fadeOut(400, function () {
      current = (current + 1) % banners.length;
      banners.eq(current).fadeIn(400);
    });
  }, 5000);
});