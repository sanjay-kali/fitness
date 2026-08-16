//==============================
// Calories Calculator
//==============================

const calculateBtn = document.getElementById("calculatecal");

const resultBox = document.getElementById("resultBox");

const calories = document.getElementById("calories");
const loss = document.getElementById("loss");
const maintain = document.getElementById("maintain");
const gain = document.getElementById("gain");
const tip = document.getElementById("tip");
const caloriesResult = document.getElementById("caloriesResult");

// Hide result initially
resultBox.style.display = "none";

calculateBtn.addEventListener("click", function () {

    let age = parseInt(document.getElementById("age").value);

    let gender = document.getElementById("gender").value;

    let height = parseFloat(document.getElementById("height").value);

    let weight = parseFloat(document.getElementById("weight").value);

    let activity = parseFloat(document.getElementById("activity").value);

    if (!age || !height || !weight || gender === "" || !activity) {

        alert("Please fill all the fields.");

        return;

    }

    let bmr;

    // Mifflin-St Jeor Equation
    if (gender === "male") {

        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;

    } else {

        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;

    }

    let maintenance = Math.round(bmr * activity);

    let weightLoss = maintenance - 500;

    let weightGain = maintenance + 500;

    // Show result
    resultBox.style.display = "block";

    calories.innerHTML = maintenance + " kcal";
	caloriesResult.value = maintenance;

	document.getElementById("calculatecal").style.display = "inline-block";

    maintain.innerHTML = maintenance + " kcal/day";

    loss.innerHTML = weightLoss + " kcal/day";

    gain.innerHTML = weightGain + " kcal/day";

    // Health Tips

    if (maintenance < 1800) {

        tip.innerHTML =
        "🥗 Eat nutritious foods, stay hydrated and avoid skipping meals.";

    }

    else if (maintenance < 2500) {

        tip.innerHTML =
        "💪 Maintain a balanced diet and exercise for at least 30 minutes daily.";

    }

    else {

        tip.innerHTML =
        "🏃 Stay active, eat healthy foods and monitor your calorie intake.";

    }

});
