// Store first jQuery version using noConflict
var jq1 = jQuery.noConflict(true);

// Load second jQuery version in another variable
var jq2 = jQuery.noConflict(true);

// Version 1 functionality
jq1(document).ready(function () {

    // Rotate carousel slides
    let slides = [
        "Slide 1",
        "Slide 2",
        "Slide 3",
        "Slide 4",
        "Slide 5"
    ];

    let index = 0;

    setInterval(function () {
        index = (index + 1) % slides.length;
        jq1("#slide").text(slides[index]);
    }, 2000);

    // Highlight active widget
    jq1(".widget").click(function () {
        jq1(".widget").removeClass("active");
        jq1(this).addClass("active");
    });

});

// Version 2 functionality
jq2(document).ready(function () {

    // Display notification modal
    jq2("#notify").click(function () {
        jq2("#modal").fadeIn();
    });

    // Close notification modal
    jq2("#close").click(function () {
        jq2("#modal").fadeOut();
    });

    // Attach tooltips on hover
    jq2(".widget").hover(
        function () {
            jq2(this).attr("data-original-title",
                jq2(this).attr("title"));

            jq2(this).attr("title",
                "You are viewing " + jq2(this).find("h2").text());
        },
        function () {
            jq2(this).attr("title",
                jq2(this).attr("data-original-title"));
        }
    );

});