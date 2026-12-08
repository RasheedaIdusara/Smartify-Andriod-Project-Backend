function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:8080/api/admin/index", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include", //  IMPORTANT
        body: JSON.stringify({ email, password })
    })
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(() => {
            alert("Login success");
            window.location.href = "AdminDashboard.html";
        })
        .catch(() => {
            alert("Invalid Email or Password");
        });
}