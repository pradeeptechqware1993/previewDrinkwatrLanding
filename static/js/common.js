// Common JS functions for watrwelllandingpage
console.log("watrwelllandingpage common.js loaded");


 // 🔥 Target date (change as needed)
    var targetDate = new Date("2026-12-31 23:59:59").getTime();

    setInterval(function () {
        var now = new Date().getTime();
        var distance = targetDate - now;

        if (distance < 0) {
            $(".days").text("00");
            $(".hours").text("00");
            $(".minutes").text("00");
            return;
        }

        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        $(".days").text(days);
        $(".hours").text(hours < 10 ? "0" + hours : hours);
        $(".minutes").text(minutes < 10 ? "0" + minutes : minutes);

    }, 1000);



$(document).ready(function () {

    // Menu click → open side slide + body lock
    $(".menuClick").on("click", function () {
        $(".sideSlide").addClass("slideScreen");
        $("body").css("overflow", "hidden");
    });

    // Cut click → close side slide + body unlock
    $(".cut").on("click", function () {
        $(".sideSlide").removeClass("slideScreen");
        $("body").css("overflow", "");
    });

});