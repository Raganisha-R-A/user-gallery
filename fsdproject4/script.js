

const usersJSON = `[
  {"name":"Nisha","age":20,"active":true},
  {"name":"Ravi","age":22,"active":false},
  {"name":"Anu","age":19,"active":true},
  {"name":"Kumar","age":25,"active":false},
  {"name":"Meena","age":23,"active":true}
]`;


function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(JSON.parse(usersJSON));
    }, 2000); 
  });
}

const container = document.getElementById("userContainer");
const spinner = document.getElementById("spinner");
const statsDiv = document.getElementById("stats");
let activeUsers = [];


async function loadUsers() {
  spinner.style.display = "block"; 

  const users = await fetchUsers();

  spinner.style.display = "none"; 

  
  const formatted = users.map(u => ({
    name: u.name.toUpperCase(),
    age: u.age,
    active: u.active
  }));

  
  activeUsers = formatted.filter(u => u.active);

  
  const avgAge = activeUsers.reduce((sum, u) => sum + u.age, 0) / activeUsers.length;

  statsDiv.innerHTML = `
    <h3>Total Users: ${users.length}</h3>
    <h3>Active Users: ${activeUsers.length}</h3>
    <h
    3>Average Age (Active): ${avgAge.toFixed(1)}</h3>
  `;

  
  formatted.forEach(user => {
    const div = document.createElement("div");
    div.className = "card " + (user.active ? "active" : "inactive");
    div.innerHTML = `
      <h3>${user.name}</h3>
      <p>Age: ${user.age}</p>
      <p>Status: ${user.active ? "Active" : "Inactive"}</p>
    `;
    container.appendChild(div);
  });
}


document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(activeUsers, null, 2)], {type: "application/json"});
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "activeUsers.json";
  a.click();
});

loadUsers();