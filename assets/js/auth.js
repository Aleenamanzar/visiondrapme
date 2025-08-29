
const USERS_KEY = 'drape-users';
const CURRENT_KEY = 'drape-current-user';

function getUsers(){ return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
function saveUsers(list){ localStorage.setItem(USERS_KEY, JSON.stringify(list)); }

function setupRegister(){
  const form = document.getElementById('registerForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!form.checkValidity()){ form.classList.add('was-validated'); return; }
    const users = getUsers();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    if(users.find(u => u.email === email)){ alert('Email already registered'); return; }
    users.push({
      name: document.getElementById('regName').value.trim(),
      email,
      password: document.getElementById('regPassword').value
    });
    saveUsers(users);
    alert('Account created. Please login.');
    location.href = 'login.html';
  });
}

function setupLogin(){
  const form = document.getElementById('loginForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!form.checkValidity()){ form.classList.add('was-validated'); return; }
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const pass = document.getElementById('loginPassword').value;
    const user = getUsers().find(u => u.email === email && u.password === pass);
    if(!user){ alert('Invalid credentials'); return; }
    localStorage.setItem(CURRENT_KEY, JSON.stringify({ email, name: user.name }));
    alert('Logged in successfully');
    location.href = 'index.html';
  });
}

document.addEventListener('DOMContentLoaded', () => { setupRegister(); setupLogin(); });
