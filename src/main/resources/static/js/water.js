//==========================
// Water Tracker
//==========================

let water = 0;
const goal = 8;

// HTML Elements
const waterCount = document.getElementById("waterCount");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const remaining = document.getElementById("remaining");
const tips = document.getElementById("tips");

const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");
const congratsBox = document.getElementById("congratsBox");

//==========================
// Update Screen
//==========================

function updateWater(){

    congratsBox.style.display = "none";

    waterCount.innerHTML = water;
	document.getElementById("waterCounthidden").value = water;
	
	waterCount.value = water;

    localStorage.setItem("water", water);

    let percent = (water / goal) * 100;

    progressBar.style.width = percent + "%";

    progressText.innerHTML = Math.round(percent) + "% Completed";
	document.getElementById("progressTexthidden").value = Math.round(percent);

    remaining.innerHTML = (goal - water) + " Litre";
	document.getElementById("remaininghidden").value = goal - water;

    // Water Tips

    if(water == 0){

        tips.innerHTML =
        "Start your day with a glass of water.";

    }

    else if(water <= 2){

        tips.innerHTML =
        "Good start! Keep drinking water regularly.";

    }

    else if(water <= 4){

        tips.innerHTML =
        "You're doing well. Stay hydrated throughout the day.";

    }

    else if(water <= 6){

        tips.innerHTML =
        "Excellent! You're close to your daily goal.";

    }

    else if(water < 8){

        tips.innerHTML =
        "Almost there! Just a little more water.";

    }

    else{

        tips.innerHTML =
        "🎉 Congratulations! You reached today's water goal.";

        congratsBox.style.display ="block";
    }
	
	document.getElementById("tipshidden").value = tips.innerHTML;

}

//==========================
// Add Water
//==========================

plusBtn.addEventListener("click", function(){

    if(water < goal){

        water++;

        updateWater();

    }

});

//==========================
// Remove Water
//==========================

minusBtn.addEventListener("click", function(){

    if(water > 0){

        water--;

        updateWater();

    }

});

//==========================
// Initial Load
//==========================

updateWater();