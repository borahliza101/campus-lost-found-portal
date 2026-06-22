window.addEventListener("load", () => {

    checkAuth();
});

document.getElementById("reportForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const rawNumber =
        document.getElementById("contactNo").value;

    const formattedNumber =
        "+91 " + rawNumber;

    // Create FormData
    const formData = new FormData();

    formData.append(
        "userReg",
        localStorage.getItem("userReg")
    );

    formData.append(
        "contact",
        formattedNumber
    );

    formData.append(
        "type",
        document.getElementById("type").value
    );

    formData.append(
        "name",
        document.getElementById("itemName").value
    );

    formData.append(
        "category",
        document.getElementById("category").value
    );

    formData.append(
        "location",
        document.getElementById("location").value
    );

    formData.append(
        "desc",
        document.getElementById("desc").value
    );

    formData.append(
        "date",
        new Date().toLocaleDateString()
    );

    formData.append(
        "status",
        "Active"
    );

    // Image upload
    const imageFile =
        document.getElementById("image").files[0];

    if (imageFile) {

        formData.append("image", imageFile);
    }

    try {

    console.log("Submitting form...");

    const response = await fetch(
        'http://localhost:5000/items',
        {
            method: 'POST',
            body: formData
        }
    );

    console.log("Response received");

    if (response.ok) {

        console.log("Redirecting...");

        window.location.href = "browse.html";

    } else {

        console.log("Server error");

        alert("Error posting report");
    }

} catch (error) {

    console.log("Catch error:", error);

    alert("Error posting report");
}
});

function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}