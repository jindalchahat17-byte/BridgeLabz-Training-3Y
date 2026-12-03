$(document).ready(function () {

    let postNumber = 6;

    // Append a new post at the end
    $("#add").click(function () {
        let post = $("<article>")
            .addClass("post")
            .append("<h2>New Post " + postNumber + "</h2>")
            .append("<p>This is a newly added blog post.</p>");

        $("#posts").append(post);
        postNumber++;
    });

    // Prepend featured post at the beginning
    $("#prepend").click(function () {
        let post = $("<article>")
            .addClass("post featured")
            .html(
                "<h2>Featured Post</h2>" +
                "<p>This is our special featured article.</p>"
            );

        $("#posts").prepend(post);
    });

    // Remove the last post
    $("#remove").click(function () {
        $("#posts").children(".post").last().remove();
    });

    // Insert tag before and after posts
    $("#tag").click(function () {

        $(".post").each(function () {

            // Add tag before each post
            $(this).before(
                '<span class="tag">New Article</span>'
            );

            // Add tag after each post
            $(this).after(
                '<span class="tag">Read More</span>'
            );
        });
    });

    // Highlight posts containing specific keywords
    $("#highlight").click(function () {

        $(".post").each(function () {

            let content = $(this).text().toLowerCase();

            if (content.includes("javascript") ||
                content.includes("cloud")) {

                $(this).addClass("highlight");
            }
        });
    });

});