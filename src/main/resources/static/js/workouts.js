//========================================
// WORKOUT PLANNER
//========================================

const level = document.getElementById("level");
const exerciseList = document.getElementById("exerciseList");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const calories = document.getElementById("calories");

const messageBox = document.getElementById("messageBox");

//========================================
// Workout Data
//========================================

const workouts = {

beginner:{

calories:110,

list:[
"Jumping Jacks (20)",
"Push-ups (10)",
"Squats (15)",
"Plank (30 sec)",
"Stretching (5 min)"
]

},

intermediate:{

calories:230,

list:[
"Burpees (20)",
"Push-ups (25)",
"Squats (30)",
"Lunges (20)",
"Plank (1 min)"
]

},

advanced:{

calories:365,

list:[
"Burpees (40)",
"Push-ups (50)",
"Mountain Climbers (50)",
"Squats (50)",
"Plank (2 min)"
]

}

};

//========================================
// Change Workout Level
//========================================

level.addEventListener("change", function(){

let selected = level.value;

if(selected=="") return;

exerciseList.innerHTML="";

workouts[selected].list.forEach(function(item){

exerciseList.innerHTML +=`

<li>

<input
type="checkbox"
class="exercise">

<span>${item}</span>

</li>

`;

});

calories.innerHTML="0 kcal";

progressBar.style.width="0%";

progressText.innerHTML="0% Completed";

messageBox.style.display="none";

updateCheckbox();

});

//========================================
// Checkbox Progress
//========================================

function updateCheckbox(){

const checks=document.querySelectorAll(".exercise");

checks.forEach(function(box){

box.addEventListener("change",updateProgress);

});

}

//========================================
// Progress
//========================================

function updateProgress(){
	
	const checks=document.querySelectorAll(".exercise");

	let selectedExercises = [];

	checks.forEach(function(box){
	    if(box.checked){
	        selectedExercises.push(box.nextElementSibling.innerText);
	    }
	});

	document.getElementById("exerciseListHidden").value =
	selectedExercises.join(", ");

let checked=0;

checks.forEach(function(box){

if(box.checked){

checked++;

}

});

let percent=(checked/checks.length)*100;

progressBar.style.width=percent+"%";

progressText.innerHTML=Math.round(percent)+"% Completed";
document.getElementById("percentageHidden").value = Math.round(percent);

let selected=level.value;

let totalCalories=workouts[selected].calories;

let burned=Math.round((checked/checks.length)*totalCalories);

calories.innerHTML=burned+" kcal";
document.getElementById("caloriesHidden").value = burned;

localStorage.setItem("workoutProgress", Math.round(percent));

localStorage.setItem("workoutCalories", burned);

if(percent==100){

messageBox.style.display="block";

}

else{

messageBox.style.display="none";

}

}

//========================================
// TIMER
//========================================

let seconds=0;

let minutes=0;

let hours=0;

let timer;

let running=false;

const timerText=document.getElementById("timer");

document.getElementById("startBtn").addEventListener("click",function(){

if(running) return;

running=true;

timer=setInterval(function(){

seconds++;

if(seconds==60){

seconds=0;

minutes++;

}

if(minutes==60){

minutes=0;

hours++;

}

timerText.innerHTML=

String(hours).padStart(2,"0")

+" : "+

String(minutes).padStart(2,"0")

+" : "+

String(seconds).padStart(2,"0");
document.getElementById("timerHidden").value = hours * 3600 + minutes * 60 + seconds;

},1000);

});

//========================================
// Pause
//========================================

document.getElementById("pauseBtn").addEventListener("click",function(){

clearInterval(timer);

running=false;

});

//========================================
// Reset
//========================================

document.getElementById("resetBtn").addEventListener("click",function(){

clearInterval(timer);

running=false;

seconds=0;

minutes=0;

hours=0;

timerText.innerHTML="00 : 00 : 00";

});