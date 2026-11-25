$(document).ready(function () {
  // Attach independent click handlers to the buttons inside one topic row.
  function attachTopicEvents(topicItem) {
    topicItem.find(".subscribe").on("click", function () {
      const topic = topicItem.find("span").text();
      $("#status").text("Subscribed to " + topic + ". Notifications enabled.");
    });

    topicItem.find(".unsubscribe").on("click", function () {
      const topic = topicItem.find("span").text();
      $("#status").text("Unsubscribed from " + topic + ". Notifications disabled.");
    });
  }

  // Attach events to all five initial subscription topics.
  $("#topics li").each(function () {
    attachTopicEvents($(this));
  });

  // Dynamically add a topic and attach its events with .on().
  $("#addTopic").on("click", function () {
    const topic = $("#newTopic").val().trim();
    if (topic === "") {
      $("#status").text("Please enter a topic.");
      return;
    }

    const newItem = $("<li>").append(
      $("<span>").text(topic),
      $("<button>", { class: "subscribe", text: "Subscribe" }),
      $("<button>", { class: "unsubscribe", text: "Unsubscribe" })
    );
    $("#topics").append(newItem);
    attachTopicEvents(newItem);
    $("#newTopic").val("");
    $("#status").text("New topic added successfully.");
  });

  // Double-click Unsubscribe to detach both click handlers with .off().
  $("#topics").on("dblclick", ".unsubscribe", function () {
    const item = $(this).closest("li");
    item.find(".subscribe, .unsubscribe").off("click");
    $("#status").text("Click handlers detached for this topic.");
  });
});