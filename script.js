const supabaseURL = "https://gwmfrdewptzgcbxftmwr.supabase.co";
const supabaseKey = "sb_publishable_cidtTFvVYlvOdTZK93cfsg_0lIvA2E0";

const { createClient } = window.supabase;
const client = createClient(supabaseURL, supabaseKey);

let allUsers = [];

async function fetchUsers() {
  const { data, error } = await client
    .from("students")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("Fetch error:", error);
    return;
  }

  if (!data || data.length === 0) {
    console.log("No data available");
    return;
  }

  allUsers = data;
  renderUsersToDom(allUsers);
}

function addUserCardToDom(user) {
  const $cardContainer = $("#card-container");

  $cardContainer.append(`
    <div class="card">
      <div class="left blue" style="background-color: ${user.card_color || "#4A00E0"}">
        <p>LEVEL ${user.level}</p>
        <img src="${user.image_url || "https://via.placeholder.com/120"}" alt="${user.name}">
        <p id="user-point-${user.id}" class="user-point">${user.points} points</p>

        <div class="points-controls">
          <button class="plus-minus-button" onclick="decrementPoints(${user.id})">-</button>
          <button class="plus-minus-button" onclick="incrementPoints(${user.id})">+</button>
        </div>
      </div>

      <div class="right">
        <h2>${user.name}</h2>
        <p>${user.description || ""}</p>
        <a href="${user.linkendinURL || "#"}" target="_blank" rel="noopener noreferrer">
          in
        </a>
      </div>
    </div>
  `);
}

function renderUsersToDom(userList) {
  $("#card-container").empty();
  for (const user of userList) {
    addUserCardToDom(user);
  }
}

async function updatePointsInSupabase(id, newPoints) {
  const { error } = await client
    .from("students")
    .update({ points: newPoints })
    .eq("id", id);

  if (error) {
    console.error("Failed to update points:", error);
  }
}

async function incrementPoints(id) {
  const user = allUsers.find((u) => u.id === id);
  if (!user) return;

  user.points += 1;
  $(`#user-point-${user.id}`).text(`${user.points} points`);
  await updatePointsInSupabase(user.id, user.points);
}

async function decrementPoints(id) {
  const user = allUsers.find((u) => u.id === id);
  if (!user) return;

  user.points -= 1;
  $(`#user-point-${user.id}`).text(`${user.points} points`);
  await updatePointsInSupabase(user.id, user.points);
}

function sortUsers() {
  const property = document.getElementById("sortBy").value;

  allUsers.sort((a, b) => {
    if (a[property] > b[property]) return 1;
    if (a[property] < b[property]) return -1;
    return 0;
  });

  renderUsersToDom(allUsers);
}

document.addEventListener("DOMContentLoaded", fetchUsers);
