// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});

// BMI

const bmiBtn = document.getElementById("bmiBtn");

bmiBtn.addEventListener("click", () => {

    const height =
        document.getElementById("height").value / 100;

    const weight =
        document.getElementById("weight").value;

    const bmi =
        (weight / (height * height)).toFixed(1);

    document.getElementById("bmiResult").textContent =
        "Your BMI: " + bmi;
});

// Membership

const plan = document.getElementById("plan");

plan.addEventListener("change", () => {

    document.getElementById("planPrice").textContent =
        "Price: ₹" + plan.value + "/month";

});

// Join Button

const joinBtn = document.getElementById("joinBtn");

joinBtn.addEventListener("click", () => {

    document.getElementById("joinMessage").textContent =
        "Welcome to PowerFit Gym 💪";

});