let steps = 0;

let running = false;

let lastMagnitude = 0;

const stepCount = document.getElementById("stepCount");

const startBtn = document.getElementById("startBtn");

const stopBtn = document.getElementById("stopBtn");

const saveBtn = document.getElementById("saveBtn");


startBtn.addEventListener("click", async function () {

    if (running) {
        return;
    }

    // For phones that require permission
    if (
        typeof DeviceMotionEvent !== "undefined" &&
        typeof DeviceMotionEvent.requestPermission === "function"
    ) {

        try {

            const permission =
                await DeviceMotionEvent.requestPermission();

            if (permission !== "granted") {

                alert("Motion sensor permission is required.");

                return;
            }

        } catch (error) {

            console.error(error);

            alert("Unable to access motion sensor.");

            return;
        }
    }

    running = true;

    window.addEventListener(
        "devicemotion",
        detectStep
    );


});


stopBtn.addEventListener("click", function () {

    running = false;

    window.removeEventListener(
        "devicemotion",
        detectStep
    );

});


function detectStep(event) {

    if (!running) {
        return;
    }

    const acceleration =
        event.accelerationIncludingGravity;

    if (!acceleration) {
        return;
    }

    const x = acceleration.x || 0;

    const y = acceleration.y || 0;

    const z = acceleration.z || 0;


    const magnitude = Math.sqrt(
        x * x +
        y * y +
        z * z
    );


    const difference =
        Math.abs(magnitude - lastMagnitude);


    if (difference > 2.0) {

        steps++;

        stepCount.textContent = steps;

    }


    lastMagnitude = magnitude;

}


saveBtn.addEventListener("click", function () {

    fetch("/saveSteps?steps=" + steps, {

        method: "POST"

    })

    .then(response => response.text())

    .then(data => {

        alert(data);

    })

    .catch(error => {

        console.error(error);

        alert("Error saving steps.");

    });

});