// Version 1 (jQuery 3.7.1) handles the carousel and active widget.
jq1(function () {
  const slides = [
    "Carousel slide 1: Welcome to the dashboard",
    "Carousel slide 2: Check your latest activity",
    "Carousel slide 3: Review your account summary"
  ];
  let slideIndex = 0;

  // Rotate the carousel every three seconds using version 1.
  setInterval(function () {
    slideIndex = (slideIndex + 1) % slides.length;
    jq1("#carousel").fadeOut(250, function () {
      jq1(this).text(slides[slideIndex]).fadeIn(250);
    });
  }, 3000);

  // Highlight the widget clicked by the user.
  jq1(".widget").on("click", function () {
    jq1(".widget").removeClass("active");
    jq1(this).addClass("active");
  });
});

// Version 2 (jQuery 2.2.4) manages the modal and hover tooltips.
jq2(function () {
  jq2("#notify").on("click", function () {
    jq2("#modal").fadeIn(200);
  });

  jq2("#closeModal").on("click", function () {
    jq2("#modal").fadeOut(200);
  });

  // Show each widget's title as a small tooltip on hover.
  jq2(".widget").hover(
    function () {
      const message = jq2(this).attr("title");
      jq2(this).attr("data-old-title", message).removeAttr("title");
      jq2(this).append(jq2("<small>", { class: "tip", text: message }));
    },
    function () {
      jq2(this).find(".tip").remove();
      jq2(this).attr("title", jq2(this).attr("data-old-title"));
    }
  );
});