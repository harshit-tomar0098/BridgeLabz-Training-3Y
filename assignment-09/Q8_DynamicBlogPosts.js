$(document).ready(function () {
  let postNumber = 5;

  // Append a new post at the end of the post list.
  $("#addPost").on("click", function () {
    postNumber++;
    $("#posts").append(
      $("<article>", { class: "post" }).append(
        $("<h2>").text("New Post " + postNumber),
        $("<p>").text("This post was added dynamically with append().")
      )
    );
  });

  // Prepend a featured post so it appears before all existing posts.
  $("#prependPost").on("click", function () {
    $("#posts").prepend(
      $("<article>", { class: "post featured" }).append(
        $("<h2>").text("Featured: jQuery Updates"),
        $("<p>").text("This featured post was added at the top.")
      )
    );
  });

  // Remove the final post in the list.
  $("#removePost").on("click", function () {
    $("#posts .post:last").remove();
  });

  // Place a tag before each post title and another after each post paragraph.
  $("#addTags").on("click", function () {
    $("#posts .post").each(function () {
      const post = $(this);
      if (post.find(".tag").length === 0) {
        post.find("h2").before('<span class="tag">BLOG</span>');
        post.find("p").after('<span class="tag">Published</span>');
      }
    });
  });

  // Highlight posts when their text contains selected keywords.
  $("#posts .post").each(function () {
    const content = $(this).text().toLowerCase();
    if (content.includes("jquery") || content.includes("technology")) {
      $(this).css("background-color", "#e6f5e9");
    }
  });
});