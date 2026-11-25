$(document).ready(function () {
  const courses = $(".course");

  // keyup filters the list immediately whenever the search text changes.
  $("#search").on("keyup", function () {
    const term = $(this).val().trim().toLowerCase();
    let matched = 0;

    courses.each(function () {
      const courseName = $(this).text();
      const isMatch = courseName.toLowerCase().includes(term);

      // Toggle visibility and use .css() to highlight matching course cards.
      $(this).toggle(isMatch);
      if (isMatch) {
        matched++;
        $(this).css({
          "background-color": term ? "#fff2b3" : "",
          "font-weight": term ? "bold" : "normal"
        });
      } else {
        $(this).css({ "background-color": "", "font-weight": "normal" });
      }
    });

    $("#count").text("Showing " + matched + " of " + courses.length + " courses");
  });

  // Clearing the input triggers the same handler and restores every course.
  $("#clearSearch").on("click", function () {
    $("#search").val("").trigger("keyup").focus();
  });
});