/*=========================================
    FITNESS TRACKER DASHBOARD
    dashboard.js
=========================================*/

// STEP COUNTER (Demo)
let steps = 0;
const stepText = document.getElementById("steps")
stepText.innerHTML= steps;

// WATER TRACKER
let water = 0;

const waterDisplay = document.getElementById("water");
const plusWater = document.getElementById("plusWater");
const minusWater = document.getElementById("minusWater");

function updateWater() {
    waterDisplay.innerHTML = water + " Litre";
}

updateWater();

plusWater.addEventListener("click", function () {
    if(water < 8){

        water++;

        waterGoal = water;

        updateWater();

        updateGoal()
    }
});

minusWater.addEventListener("click", function () {
    if (water > 0) {

        water--;

        waterGoal = water;

        updateWater();

        updateGoal();
        
    }
});

// BMI CALCULATOR
const bmiButton = document.getElementById("calculateBMI");

bmiButton.addEventListener("click", function () {

    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);

    if (!height || !weight) {
        alert("Please enter Height and Weight.");
        return;
    }

    let bmi = weight / Math.pow(height / 100, 2);

    document.getElementById("bmi").innerHTML = bmi.toFixed(1);

});

// CALORIES CALCULATOR
const calorieButton = document.getElementById("calculateCalories");

calorieButton.addEventListener("click", function () {

    let age = parseInt(document.getElementById("age").value);
    let weight = parseFloat(document.getElementById("cweight").value);
    let height = parseFloat(document.getElementById("cheight").value);
    let gender = document.getElementById("gender").value;

    if (!age || !weight || !height) {
        alert("Please fill all fields.");
        return;
    }

    let calories;

    if (gender === "male") {
        calories = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        calories = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    document.getElementById("calories").innerHTML =
        Math.round(calories) + " kcal";

});

/*==========================
    DAILY GOAL
==========================*/

let goal = 0;

if(Number(water) >= 8)
goal += 20;

if(Number(workout) == 100)
goal += 30;

if(Number(calories) > 0)
goal += 20;

if(Number(bmi) > 0)
goal += 10;

document.getElementById("goalBar").style.width =
goal + "%";

document.getElementById("goalText").innerHTML =
goal + "%";

updateGoal();

// WORKOUT CLICK
const workouts = document.querySelectorAll(".workout ul li");

workouts.forEach(function (item) {

    item.addEventListener("click", function () {

        if(!item.classList.contains("done")){

        item.classList.add("done");

        item.style.background = "#00d4ff";
        item.style.color = "white";

        workoutGoal++;

        updateGoal();
    }

    });

});

console.log("Fitness Tracker Loaded Successfully");

//============================
// Read Saved Data
//============================

let Water = localStorage.getItem("water") || 0;

let bmi = localStorage.getItem("bmi") || "0.0";

let calories = localStorage.getItem("calories") || 0;

let workout = localStorage.getItem("workoutProgress") || 0;

//============================
// Display
//============================

document.getElementById("waterValue").innerHTML =
water + " / 8";

document.getElementById("bmiValue").innerHTML =
bmi;

document.getElementById("calorieValue").innerHTML =
calories;

document.getElementById("workoutValue").innerHTML =
workout + "%";