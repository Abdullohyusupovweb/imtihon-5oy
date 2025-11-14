const userList = document.getElementById("user-list");
const loading = document.getElementById("loading");
const error = document.getElementById("error"); 
const searchInput = document.getElementById("search");
const modal = document.getElementById("user-modal");
const closeModal = document.getElementById("close-modal");
const modalName = document.getElementById("modal-name");
const modalEmail = document.getElementById("modal-email");
const modalPhone = document.getElementById("modal-phone");
const modalWebsite = document.getElementById("modal-website");
const modalAddress = document.getElementById("modal-address");
const modalCompany = document.getElementById("modal-company");
let usersData = [];
function showErrorMessage(msg, isNotFound = false) {
  error.textContent = msg;
  if (isNotFound) {
    error.classList.add("not-found");
  } else {
    error.classList.remove("not-found");
    
  }
  error.style.display = "block";

}
async function getUsers() {
  try {
    loading.style.display = "flex";
    loading.style.opacity = "1";

    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Ma'lumotni olishda xatolik!");

    const users = await res.json();
    usersData = users;
    showUsers(users);
  } catch (err) {
    showErrorMessage(err.message, false);
  } finally {
    setTimeout(() => {
      loading.style.opacity = "0";
      setTimeout(() => (loading.style.display = "none"), 500);
    }, 300);
  }
}
function showUsers(users) {

  if (!users || users.length === 0) {
    userList.innerHTML = "";
    return;
  }
  userList.innerHTML = users
    .map(
      (user) => `
      <div class="user-card" onclick='showModal(${JSON.stringify(user)})'>
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
      </div>
    `
    )
    .join("");
}
function showModal(user) {
    modal.style.display = "flex";
    modalName.textContent = user.name;
    modalEmail.textContent = user.email;
    modalPhone.textContent = user.phone;
    modalWebsite.textContent = user.website;
    modalAddress.textContent =`${user.address.street}, ${user.address.city}`;
  }

closeModal.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (query === "") {
    hideErrorMessage();
    showUsers(usersData);
    return;
  }
  const filtered = usersData.filter((u) => u.name.toLowerCase().includes(query));

  if (filtered.length === 0) {

    userList.innerHTML = ""; 
    showErrorMessage("404 — User not found", true);
  } else {
    hideErrorMessage();
    showUsers(filtered);
  }
});

getUsers();