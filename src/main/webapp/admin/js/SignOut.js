function SignOut(){

    fetch("http://localhost:8080/api/admin/logout", {
        method: "POST",
        credentials: "include"
    })
        .then(() => {
            window.location.href = "index.html";
        });
}