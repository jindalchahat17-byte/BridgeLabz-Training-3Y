$(document).ready(function () {

    // Apply special styling to discounted products
    $('[data-discount="yes"]').addClass("discount");

    // Click product to highlight it
    $(".product").click(function () {
        $(this).toggleClass("highlight");
    });

    // Hover to display additional details
    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    // Toggle favorite selection
    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });

    // Check stock availability
    $(".product").click(function () {
        if ($(this).attr("data-stock") === "no") {
            alert("Sorry! This product is out of stock.");
        }
    });

});