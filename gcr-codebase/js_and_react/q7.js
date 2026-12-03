$(document).ready(function () {

    // Filter courses whenever user types
    $("#search").keyup(function () {

        let value = $(this).val().toLowerCase();
        let count = 0;

        $(".course").each(function () {

            let courseName = $(this).text();

            // Remove old highlighting
            $(this).find("span").text(courseName);

            if (courseName.toLowerCase().includes(value)) {

                // Show matching courses
                $(this).show();
                count++;

                // Highlight matched text using CSS
                if (value !== "") {
                    let index = courseName.toLowerCase().indexOf(value);

                    let before = courseName.substring(0, index);
                    let matched = courseName.substring(
                        index, index + value.length
                    );
                    let after = courseName.substring(
                        index + value.length
                    );

                    $(this).find("span").html(
                        $("<span>").text(before).prop("outerHTML") +
                        $("<span>").text(matched)
                            .addClass("match").prop("outerHTML") +
                        $("<span>").text(after).prop("outerHTML")
                    );
                }

            } else {
                // Hide courses that do not match
                $(this).hide();
            }
        });

        // Display number of matched courses
        $("#count").text("Matched Courses: " + count);
    });

    // Clear search and display all courses
    $("#clear").click(function () {
        $("#search").val("");
        $(".course").show();
        $(".course span").each(function () {
            $(this).text($(this).text());
        });

        $("#count").text("Total Courses: " + $(".course").length);
    });

});