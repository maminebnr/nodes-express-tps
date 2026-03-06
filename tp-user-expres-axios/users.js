// users.js

async function getAllUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  return users;
}

async function getUserById(id) {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  return users.find(user => user.id === parseInt(id));
}

module.exports = {
  getAllUsers,
  getUserById
};