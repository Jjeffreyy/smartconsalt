$(document).ready(function() {

    $("html").on("click", ".category__block_item", function(){

        $(this).toggleClass("active");

        if ($(this).hasClass("active")) {

            $(this).find("i.category__icon").data("icon", "close").html("close");

        } else {
             $(this).find("i.category__icon").data("icon", "add").html("add");
        }
    });
});