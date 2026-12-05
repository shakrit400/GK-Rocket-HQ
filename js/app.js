
document.addEventListener("DOMContentLoaded", function () {

    console.log("GK Rocket HQ is running!");

    const welcomeBtn = document.getElementById("welcomeBtn");

    if (welcomeBtn) {
        welcomeBtn.addEventListener("click", function () {
            alert("Welcome to GK Rocket HQ! 🚀");
        });
    }

    console.log("All systems ready!");

});
