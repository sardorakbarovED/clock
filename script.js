var hour = document.getElementById("hour");
var minute = document.getElementById("minute");
var seconds = document.getElementById("seconds");

var clock = setInterval(
    function time(){
        var date_now = new Date();
        var hr = date_now.getHours();
        var mn = date_now.getMinutes();
        var sc = date_now.getSeconds();

        if(hr < 10){
            hr = "0" + hr;
        }
         if(mn < 10){
            mn = "0" + mn;
        }
         if(sc < 10){
            sc = "0" + sc;
        }

        hour.textContent = hr;
        minute.textContent = mn;
        seconds.textContent = sc;

    },1000
);