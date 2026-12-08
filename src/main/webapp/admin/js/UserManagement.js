async function loadUsers() {
    try {
        const res = await fetch("http://localhost:8080/api/users");
        const data = await res.json();

        renderUsers(data);

    } catch (err) {
        console.error(err);
        alert("Error loading users");
    }
}

function renderUsers(users) {

    const table = document.getElementById("userTable");
    table.innerHTML = "";

    users.forEach(u => {

        const statusColor =
            u.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700";

        const buttonText =
            u.status === "Active" ? "Deactivate" : "Activate";

        const buttonColor =
            u.status === "Active"
                ? "bg-red-500 hover:bg-red-600"
                : "bg-green-500 hover:bg-green-600";

        table.innerHTML += `
        <div class="user-grid grid grid-cols-6 items-center px-4 py-4 hover:bg-gray-50">

            <div class="font-medium text-gray-800">${u.name}</div>

            <div class="text-sm text-gray-600">${u.email}</div>

            <div class="text-sm text-gray-600">${u.mobileNumber}</div>

            <div class="text-sm text-gray-600">${u.role}</div>

            <div>
                <span class="px-3 py-1 rounded-full text-xs ${statusColor}">
                    ${u.status}
                </span>
            </div>

            <div class="text-center print-hide">
                <button onclick="toggleStatus('${u.uid}', '${u.status}')"
                    class="${buttonColor} text-white px-3 py-1 rounded text-sm">
                    ${buttonText}
                </button>
            </div>

        </div>
        `;
    });
}

function toggleStatus(userId, currentStatus) {

    const newStatus =
        currentStatus === "Active" ? "UnActive" : "Active";

    fetch(`http://localhost:8080/api/users/${userId}/status`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: newStatus })
    })
        .then(res => res.json())
        .then(() => {
            alert("Status updated");
            loadUsers(); // reload table
        })
        .catch(err => {
            console.error(err);
            alert("Error updating status");
        });
}

function printUsers() {

    const rows = document.querySelectorAll("#userTable > div");

    if (rows.length === 0) {
        alert("No users available to print");
        return;
    }

    const currentDate = new Date();

    document.getElementById("print-date").textContent =
        "Generated Date: " + currentDate.toLocaleString();

    document.getElementById("total-users").textContent =
        "Total Users: " + rows.length;

    window.print();
}

window.onload = loadUsers;