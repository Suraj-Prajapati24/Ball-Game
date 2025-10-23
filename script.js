let start = document.getElementById("startButton");
start.addEventListener("click", startGame);
function startGame(){
    let ball = document.getElementById("Ball");
    let a = 50;
    let b = Math.floor(Math.random() * 750);
    let lives = 5;
    let speed = 5;
    setInterval(function() {
        ball.style.bottom = a + "px";
        ball.style.left = b + "px";
        a += speed;
        if (a >= 500){
            a = 50;
            lives--;
            livesCount.textContent = lives;
            b = Math.floor(Math.random() * (750));
            if(lives === 0) {
                alert("you out vro hahaha!!!...  press \"OK\" to play again");
                lives = 5;
                points = 0;
                pointsCount.textContent = points;
                livesCount.textContent = lives;
            }
        }
    },  50);
    let points = 0;
    function ballCut(){
        a = 50;
        b = Math.floor(Math.random() * 750);
        // ball.style.bottom = a + "px";
        points += 50;
        if (points % 150 === 0) speed += 1;
        pointsCount.textContent = points;
    
    }
    ball.addEventListener("click", ballCut);
}

