var apibody = document.querySelector(".api_body");

const apiUrl = "https://jsonplaceholder.typicode.com/users";
console.log(apiUrl)

const fetchData = async () => {
    try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        console.log(data);

        // using loop tp display data
        data.forEach(user => {
            const { name, email, address } = user;

            // create div for each user
            const div = document.createElement("div");
            div.classList.add("user-card");

            div.innerHTML = `
                <h3><span>Name:</span> ${name}</h3>
                <p><span>Email:</span> ${email}</p>
                <p> <span>Address:</span> ${address.street}, ${address.city}</p>
               
            `;
            apibody.appendChild(div);
        });
    }
    catch (error) {
        apibody.innerHTML = error;
        console.log(error)
    }
}

// fetchData()
document.getElementById("users_detail").addEventListener("click", fetchData)