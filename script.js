const form = document.getElementById("contact-form");
const list = document.getElementById("contact-list");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function saveToLocalStorage() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function renderContacts() {
  list.innerHTML = "";
  contacts.forEach((contact, index) => {
    const li = document.createElement("li");
    li.classList.add("contact-item");

    li.innerHTML = `
      <div>
        <span><strong>${contact.name} ${contact.surname}</strong></span>
        <span>📞 ${contact.phone}</span>
        <span>✉️ ${contact.email}</span>
      </div>
      <div class="actions">
        <button class="edit">✏️</button>
        <button class="delete">🗑️</button>
      </div>
    `;

    li.querySelector(".delete").addEventListener("click", () => {
      contacts.splice(index, 1);
      saveToLocalStorage();
      renderContacts();
    });

    li.querySelector(".edit").addEventListener("click", () => {
      const newName = prompt("Нове ім'я:", contact.name);
      const newSurname = prompt("Нове прізвище:", contact.surname);
      const newPhone = prompt("Новий телефон:", contact.phone);
      const newEmail = prompt("Нова ел. адреса:", contact.email);

      if (newName && newSurname && newPhone && newEmail) {
        contacts[index] = {
          name: newName,
          surname: newSurname,
          phone: newPhone,
          email: newEmail,
        };
        saveToLocalStorage();
        renderContacts();
      }
    });

    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const contact = {
    name: form.name.value.trim(),
    surname: form.surname.value.trim(),
    phone: form.phone.value.trim(),
    email: form.email.value.trim(),
  };

  contacts.push(contact);
  saveToLocalStorage();
  renderContacts();
  form.reset();
});

renderContacts();
