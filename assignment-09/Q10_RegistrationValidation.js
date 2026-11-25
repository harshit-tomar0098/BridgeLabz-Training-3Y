$(document).ready(function () {
  // Sample registered addresses are used to demonstrate email uniqueness.
  const existingEmails = ["student@example.com", "admin@example.com"];

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#name").val().trim();
    const email = $("#email").val().trim().toLowerCase();
    const password = $("#password").val();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    // Reset previous field styles before validating again.
    $("input").css("border", "1px solid #aaa");

    if (name === "") {
      $("#name").css("border", "2px solid red");
      isValid = false;
    }

    if (!emailPattern.test(email) || existingEmails.includes(email)) {
      $("#email").css("border", "2px solid red");
      isValid = false;
    }

    if (password.length < 8) {
      $("#password").css("border", "2px solid red");
      isValid = false;
    }

    if (isValid) {
      $("#message").css("color", "green").text("Registration successful!");
      existingEmails.push(email);
      this.reset();
      $("input").css("border", "1px solid #aaa");
    } else {
      $("#message").css("color", "red").text(
        "Please correct the highlighted fields. Email must be valid and unique."
      );
    }
  });
});