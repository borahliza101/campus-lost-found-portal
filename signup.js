async function signup() {

  const reg = document.getElementById("reg").value
    .trim()
    .toUpperCase();

  const pass = document.getElementById("pass").value;

  const errorBox = document.getElementById("error");

  // Registration validation
  const regex = /^\d{2}[A-Z]{3}\d{4}$/;

  if (!regex.test(reg)) {

    errorBox.innerText =
      "Invalid Reg Number format (e.g. 24BKT0093)";

    return;
  }

  // Empty password
  if (pass === "") {

    errorBox.innerText =
      "Please enter password";

    return;
  }

  try {

    const response = await fetch('http://localhost:5000/signup', {

      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        regNo: reg,
        password: pass
      })

    });

    const data = await response.json();

    // Signup failed
    if (!response.ok) {

      errorBox.innerText = data.message;

      return;
    }

    alert("Signup successful!");

    window.location.href = "login.html";

  } catch (error) {

    console.log(error);

    errorBox.innerText =
      "Server error. Try again.";

  }
}