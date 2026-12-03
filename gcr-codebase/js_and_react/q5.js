$(document).ready(function () {

    // Click manager to highlight direct reports
    $(".manager").click(function () {
        $(this).siblings(".employee").toggleClass("highlight");
    });

    // Hover on employee to show contact using next()
    $(".employee").hover(
        function () {
            $(this).next(".employee").find(".contact").show();
            $(this).find(".contact").show();
        },
        function () {
            $(this).find(".contact").hide();
            $(this).next(".employee").find(".contact").hide();
        }
    );

    // Click department heading to change all members using children()
    $(".department h2").click(function () {
        $(this).parent().children(".team")
            .children(".employee")
            .css("background-color", "lightgreen");
    });

    // Select random employee and highlight siblings
    $("#random").click(function () {
        let employees = $(".employee");
        let randomIndex = Math.floor(Math.random() * employees.length);

        employees.removeClass("highlight");

        let selected = employees.eq(randomIndex);
        selected.siblings(".employee").addClass("highlight");
    });

    // Collapse teams using parent() and find()
    $("#collapse").click(function () {
        $(".team").each(function () {
            $(this).parent().find(".employee").hide();
        });
    });

    // Expand all teams
    $("#expand").click(function () {
        $(".team").each(function () {
            $(this).parent().find(".employee").show();
        });
    });

});