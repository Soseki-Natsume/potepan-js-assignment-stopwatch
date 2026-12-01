let millisecond = 0;
let second = 0;
let minute = 0;
let hour = 0;

$(function() {
    let timerId = null;
    $("#startBtn").on("click", function() {
         timerId = setInterval(function() {
            millisecond++;
            $("#millisecond").text(millisecond);
            if (millisecond >= 10) {
                millisecond = 0;
                second++;
                $("#millisecond").text(millisecond);
                $("#second").text(second);
                if (second >= 60) {
                    second = 0;
                    minute++;
                    $("#millisecond").text(millisecond);
                    $("#second").text(second);                    
                    $("#minute").text(minute);
                    if (minute >= 60) {
                        minute = 0;
                        hour++;
                        $("#millisecond").text(millisecond);
                        $("#second").text(second);                    
                        $("#minute").text(minute);                        
                        $("#hour").text(hour);
                    }
                }
            }
         }, 100);

         $("#startBtn").prop("disabled", true);
         $("#stopBtn").prop("disabled", false);
         $("#resetBtn").prop("disabled", false);
    });

    $("#stopBtn").on("click", function() {
        clearInterval(timerId);
        $("#startBtn").prop("disabled", false);
        $("#stopBtn").prop("disabled", true);
    });

    $("#resetBtn").on("click", function() {
        clearInterval(timerId);

        hour = 0;
        minute = 0;
        second = 0;
        millisecond = 0;

        $("#hour").text(hour);
        $("#minute").text(minute);
        $("#second").text(second);
        $("#millisecond").text(millisecond);        
        
        $("#startBtn").prop("disabled", false);
        $("#stopBtn").prop("disabled", true);
        $("#resetBtn").prop("disabled", true);
    });
});
