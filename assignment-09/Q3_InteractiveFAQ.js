$(document).ready(function () {
  // Click a question to open or close only its answer.
  $(".question").on("click", function () {
    $(this).next(".answer").slideToggle();
  });

  // Change question color while hovering.
  $(".question").hover(
    function () { $(this).css("color", "#e06b20"); },
    function () { $(this).css("color", "#244f85"); }
  );

  // Double-click any question to close every answer.
  $(".question").on("dblclick", function () {
    $(".answer").slideUp();
  });

  // Highlight the question when an answer input receives focus.
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "#fff0b3");
  });

  // Restore the question background when the input loses focus.
  $(".answer input").on("blur", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "");
  });
});