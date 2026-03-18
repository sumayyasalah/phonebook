const API_URL = "http://localhost:3000/contacts";

const contactList = document.getElementById("contactList");
const form = document.getElementById("contactForm");
const searchInput = document.getElementById("search");

let contacts = [];

async function fetchContacts() {
    try {
        const res = await fetch(API_URL);
        contacts = await res.json();
        displayContacts(contacts);
    } catch (error) {
        alert("Error fetching data");
        console.error(error);
    }
}


function displayContacts(data) {
    contactList.innerHTML = "";

    data.forEach(contact => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${contact.name} - ${contact.phone}
            <button onclick="editContact(${contact.id})">Edit</button>
            <button onclick="deleteContact(${contact.id})">Delete</button>
        `;
        contactList.appendChild(li);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ name, phone })
        });

        form.reset();
        fetchContacts();
    } catch (error) {
        alert("Error adding contact");
    }
});


async function deleteContact(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    fetchContacts();
}


async function editContact(id) {
    const newName = prompt("Enter new name:");
    const newPhone = prompt("Enter new phone:");

    if (!newName || !newPhone) return;

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ name: newName, phone: newPhone })
    });

    fetchContacts();
}


searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = contacts.filter(c =>
        c.name.toLowerCase().includes(value) ||
        c.phone.includes(value)
    );

    displayContacts(filtered);
});


fetchContacts();