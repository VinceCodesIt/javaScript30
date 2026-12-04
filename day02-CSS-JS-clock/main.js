const seconds = document.querySelector(".hand-second-hand");
const minutes = document.querySelector(".hand-minute-hand");
const hours = document.querySelector(".hand-hour-hand");


function secondHand() {
    const date = new Date();
    const timeSeconds = date.getSeconds();
    const secondsDegrees = timeSeconds * 6 + 270;

    seconds.style.transform = `translateY(-50%) rotate(${secondsDegrees}deg)`;

    setInterval(secondHand, 1000);

}


secondHand();

