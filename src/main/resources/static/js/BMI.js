const button = document.getElementById("calculateBMI");

button.addEventListener("click", function () {

    let height = parseFloat(document.getElementById("height").value);

    let weight = parseFloat(document.getElementById("weight").value);

    if (!height || !weight) {

        alert("Please enter Height and Weight.");

        return;

    }

    let meter = height / 100;

    let bmi = weight / (meter*meter);

    document.getElementById("resultBox").style.display = "block";
    
	document.getElementById("bmiinput").value = bmi.toFixed(1); 
    document.getElementById("bmiresult").innerHTML = bmi.toFixed(1);
    let status = "";

    let tips ="";

    if (bmi < 18.5) {

        status = "⚠ Underweight";

        tips = "Increase healthy calorie intake, eat protein-rich foods, include nuts, milk and exercise regularly.";

    }

    else if (bmi < 25) {

        status = "✅ Normal Weight";

        tips="Maintain your current lifestyle. Continue regular exercise, balanced diet and drink enough water.";

    }

    else if (bmi < 30) {

        status = "🟠 Overweight";

        tips = "Reduce sugary foods, walk daily, exercise 30 minutes and eat more vegetables.";

    }

    else {

        status = "🔴 Obese";

        tips = "Consult a healthcare professional. Follow a healthy meal plan and increase physical activity gradually.";

    }

    document.getElementById("status").innerHTML = status;

     let minWeight = (18.5 * meter * meter).toFixed(1);

    let maxWeight = (24.9 * meter * meter).toFixed(1);

    document.getElementById("idealWeight").innerHTML =
        minWeight + " kg - " + maxWeight + " kg";

    document.getElementById("tips").innerHTML = tips;

});