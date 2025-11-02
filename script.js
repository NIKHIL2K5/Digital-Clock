let time=document.getElementById("clock");
let datedisplay=document.getElementById("date");

function update_clock(){
    const date = new Date();
    let hours =date.getHours();
    let minutes =date.getMinutes();
    let seconds =date.getSeconds();
    time.classList.add('clock');
    time.textContent=`${hours}:${minutes}:${seconds}`;

    const dateString = date.toDateString();
    let day = date.getDate().toString();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];


    const monthIndex = date.getMonth(); 
    const monthName = months[monthIndex];
    let year = date.getFullYear().toString();
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    datedisplay.classList.add('date');
    datedisplay.textContent=`${dayName}, ${day} ${monthName},${year}`;

}

update_clock();
setInterval(update_clock, 1000);