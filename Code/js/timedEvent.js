let timeRem = 240;
let timer;
let key = false;
let outTime = false;

function startTimer() {
    timer = setInterval(function() {
        if (timeRem>0) {
            document.getElementById('t').innerHTML = timeRem;
            timeRem--;   
        } else {
            clearInterval(timer);
            document.getElementById('t').innerHTML = timeRem;
            outTime = true;
            sessionStorage.setItem('eventOutOfTime', outTime);
            window.location = "Dragon.html";
        } if (timeRem < 225) {
            var blackOpacity = 0.2;
            var torchOpacity = 0.9;
            document.getElementById('blackLayer').style.opacity = blackOpacity;
            document.getElementById('torch').style.opacity = torchOpacity;
        } if (timeRem < 185) {
            var blackOpacity = 0.3;
            var torchOpacity = 0.7;
            document.getElementById('blackLayer').style.opacity = blackOpacity;
            document.getElementById('torch').style.opacity = torchOpacity;
            document.getElementById('timeRemainingBar').style.color = "yellow";
        } if (timeRem < 125) {
            var blackOpacity = 0.4;
            var torchOpacity = 0.5;
            document.getElementById('blackLayer').style.opacity = blackOpacity;
            document.getElementById('torch').style.opacity = torchOpacity;
            document.getElementById('timeRemainingBar').style.color = "orange";
        } if (timeRem < 65) {
            var blackOpacity = 0.6;
            var torchOpacity = 0.3;
            document.getElementById('blackLayer').style.opacity = blackOpacity;
            document.getElementById('torch').style.opacity = torchOpacity;
            document.getElementById('timeRemainingBar').style.color = "red";
        } if (timeRem < 5) {
            var blackOpacity = 0.9;
            var torchOpacity = 0.125;
            document.getElementById('blackLayer').style.opacity = blackOpacity;
            document.getElementById('torch').style.opacity = torchOpacity;
            document.getElementById('timeRemainingBar').style.color = "lightblue";
        }
     
    }, 1000);
}

function setHealth() {
    health = sessionStorage.getItem('staticHealth');
    document.getElementById('healthIndicator').innerHTML= health + '/100';
    document.getElementById('frontLevel').style.width = health + '%';
}

function setKey() {
    key = sessionStorage.getItem('staticKey');
}



