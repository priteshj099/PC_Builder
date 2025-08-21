
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".secton");

    buttons.forEach(button => {
        const partName = button.textContent.trim();

        // Check if this part was already selected
        const disabledParts = JSON.parse(sessionStorage.getItem("disabledParts") || "[]");

        if (disabledParts.includes(partName)) {
            button.style.pointerEvents = "none"; // disable click
            button.style.opacity = "0.5"; // visually show disabled
        }

        // Click listener
        button.addEventListener("click", function () {
            // Save partName to sessionStorage to disable later
            if (!disabledParts.includes(partName)) {
                disabledParts.push(partName);
                sessionStorage.setItem("disabledParts", JSON.stringify(disabledParts));
            }

            // Navigate to Parts.html with type param
            window.location.href = `Parts.html?type=${encodeURIComponent(partName)}`;
        });
    });

    // Display selected parts (if needed)
});
