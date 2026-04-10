const API = "http://localhost:5000/user";

const output = document.getElementById("output");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const roleInput = document.getElementById("role");

// Helper
function show(data) {
  output.innerText = JSON.stringify(data, null, 2);
}

// GET
async function getUser() {
  const res = await fetch(API);
  const data = await res.json();
  show(data);
}

// POST
async function createUser() {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: nameInput.value,
      age: ageInput.value,
      role: roleInput.value
    })
  });

  show(await res.json());
}

// PUT
async function updateUser() {
  const res = await fetch(API, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: nameInput.value,
      age: ageInput.value,
      role: roleInput.value
    })
  });

  show(await res.json());
}

// PATCH
async function patchUser() {
  const res = await fetch(API, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      role: roleInput.value
    })
  });

  show(await res.json());
}

// DELETE
async function deleteUser() {
  const res = await fetch(API, { method: "DELETE" });
  show(await res.json());
}