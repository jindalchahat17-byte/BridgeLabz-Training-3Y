$(document).ready(function () {

    // Hide all banners
    $("#hide").click(function () {
        $(".banner").hide();
    });

    // Show all banners
    $("#show").click(function () {
        $(".banner").show();
    });

    // Slide banners upward
    $("#slideUp").click(function () {
        $(".banner").slideUp();
    });

    // Slide banners downward
    $("#slideDown").click(function () {
        $(".banner").slideDown();
    });

    // Fade out banners
    $("#fadeOut").click(function () {
        $(".banner").fadeOut(1000);
    });

    // Fade in banners
    $("#fadeIn").click(function () {
        $(".banner").fadeIn(1000);
    });

    // Automatically rotate banners every 5 seconds
    let current = 0;
    let banners = $(".banner");

    banners.hide();
    banners.eq(current).fadeIn();

    setInterval(function () {
        banners.eq(current).fadeOut(500);

        current = (current + 1) % banners.length;

        banners.eq(current).fadeIn(500);
    }, 5000);

});