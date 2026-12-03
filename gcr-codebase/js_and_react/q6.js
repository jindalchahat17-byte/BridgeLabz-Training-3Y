$(document).ready(function () {

    let subscribed = false;

    // Attach click event to all topics
    $("#topics").on("click", ".topic", function () {
        if (subscribed) {
            $(this).toggleClass("active");
            $("#message").text("Topic selection updated!");
        }
        else {
            $("#message").text("Please subscribe first!");
        }
    });

    // Subscribe to notifications
    $("#subscribe").click(function () {
        subscribed = true;
        $("#message").text("Successfully subscribed!");
    });

    // Unsubscribe from notifications
    $("#unsubscribe").click(function () {
        subscribed = false;
        $(".topic").removeClass("active");
        $("#message").text("You have unsubscribed!");
    });

    // Dynamically add new topic
    $("#add").click(function () {
        let topic = $("#newTopic").val().trim();

        if (topic !== "") {
            let newButton = $("<button>")
                .addClass("topic")
                .text(topic);

            $("#topics").append(newButton);

            // Delegated .on() automatically handles the new topic
            $("#newTopic").val("");

            $("#message").text("New topic added successfully!");
        }
    });

    // Remove the last topic and detach its event
    $("#remove").click(function () {
        let lastTopic = $("#topics").children(".topic").last();

        if (lastTopic.length > 0) {
            lastTopic.off("click");
            lastTopic.remove();

            $("#message").text("Last topic removed!");
        }
    });

});