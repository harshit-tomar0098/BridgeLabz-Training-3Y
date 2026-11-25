$(document).ready(function () {
  // Choose a greeting according to the visitor's local time.
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  $("#greeting").text(greeting + ", welcome to our website!");

  // Replace the greeting with a motivational quote.
  $("#changeGreeting").on("click", function () {
    $("#greeting").text("Believe in yourself. Every small step counts!");
  });

  // Toggle the welcome paragraph without removing it from the page.
  $("#toggleWelcome").on("click", function () {
    $("#welcomeMessage").toggle();
  });

  // Show an alert whenever the greeting itself is clicked.
  $("#greeting").on("click", function () {
    alert("Thank you for visiting our website!");
  });
});