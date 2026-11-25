$(document).ready(function () {
  // A manager click highlights employees whose data-report-to matches.
  $(".manager").on("click", function () {
    const managerId = $(this).attr("data-manager");
    $(".employee").removeClass("selected");
    $('.employee[data-report-to="' + managerId + '"]').addClass("selected");
  });

  // .next() selects the contact paragraph immediately after an employee name.
  $(".employee").hover(
    function () { $(this).next(".contact").stop(true, true).slideDown(150); },
    function () { $(this).next(".contact").stop(true, true).slideUp(150); }
  );

  // .children() changes only the direct employee cards in the chosen department.
  $(".department-title").on("click", function () {
    $(this).parent().children(".team").children(".employee").css("background-color", "#d9f2df");
  });

  // Pick a random employee and highlight that employee's siblings in the same team.
  $("#randomEmployee").on("click", function () {
    const employees = $(".employee");
    const randomIndex = Math.floor(Math.random() * employees.length);
    const chosen = employees.eq(randomIndex);
    $(".employee").removeClass("sibling-highlight");
    chosen.siblings(".employee").addClass("sibling-highlight");
  });

  // Use parent() and find() to collapse or expand all employees as one team.
  $("#collapseTeam").on("click", function () {
    const teamSections = $(".team").parent();
    const employeeCards = teamSections.find(".employee");
    employeeCards.toggle();
  });
});