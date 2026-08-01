$(document).ready(function() {
    
    $("tbody tr td:not(:first-child)").each(function() {
        var cleanText = $(this).text().trim().toLowerCase();
        
        if (cleanText === "not available") {
            $(this).addClass("disabled-activity-cell");
        } else {
            $(this).addClass("interactive-activity-cell");
        }
    });

    
    $("tbody tr td.interactive-activity-cell").click(function() {
        $(this).toggleClass("highlighted-activity");
    });
});
