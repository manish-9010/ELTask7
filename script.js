const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUsers() {
    userContainer.innerHTML = "Loading...";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        const users = await response.json();

        userContainer.innerHTML = "";

        users.forEach(user => {
            const userCard = document.createElement("div");
            userCard.classList.add("userCard");

            userCard.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
            `;

            userContainer.appendChild(userCard);
        });

    } catch (error) {
        userContainer.innerHTML = "Error fetching data. Please check your internet connection.";
        console.error("Error:", error);
    }
}

reloadBtn.addEventListener("click", fetchUsers);

//fetchUsers();