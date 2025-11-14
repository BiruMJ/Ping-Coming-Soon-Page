document.getElementById("subscription-form").addEventListener("submit", function(event) {
    event.preventDefault();
    let isValid = true;

    const input = document.getElementById("email");
    const errorInfo = document.getElementById("error-info");

    if(input.value.trim() === "") {
        errorInfo.classList.add("show");
        isValid = false;
    } else {
        errorInfo.classList.remove("show");
    }

    if(isValid) {
        alert("Form submitted successfully!");
        document.getElementById("subscription-form").reset();
    }
});