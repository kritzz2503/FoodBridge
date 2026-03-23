document.addEventListener("DOMContentLoaded", () => {

    // Get the form
    const form = document.getElementById("donorForm");

    // Check if form exists
    if (!form) {
        console.error("Form not found!");
        return;
    }

    // Form submit event
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Get form data
        const data = {
            name: form.name.value,
            quantity: parseInt(form.quantity.value),

            // Convert "lat,lon" → [lat, lon]
            location: form.location.value
                .split(',')
                .map(num => parseFloat(num.trim()))
        };

        try {
            // Send data to backend (NO extra space)
            const response = await fetch('/donate', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(data)
            });

            // Convert response
            const result = await response.json();

            // Success message
            alert("Donation submitted successfully!");

            // Optional: reset form
            form.reset();

        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong!");
        }
    });

});