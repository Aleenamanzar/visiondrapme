// Handles login/logout UI and order protection

(function(){
  const CURRENT_KEY = 'drape-current-user';
  function getCurrentUser(){
    try { return JSON.parse(localStorage.getItem(CURRENT_KEY)); } catch { return null; }
  }


  function updateNavbar(){
    const loginIcon = document.getElementById('loginNavIcon');
    const userDropdown = document.getElementById('userDropdown');
    const userInitial = userDropdown ? userDropdown.querySelector('.user-initial-circle') : null;
    const userName = userDropdown ? userDropdown.querySelector('.user-name') : null;
    const logoutBtn = document.getElementById('logoutBtn');
    const user = getCurrentUser();
    if(user && userDropdown && userInitial && userName && logoutBtn){
      // Show user dropdown, hide login icon
      loginIcon.classList.add('d-none');
      userDropdown.classList.remove('d-none');
      userInitial.textContent = user.name && user.name.length ? user.name.trim()[0].toUpperCase() : '?';
      userInitial.title = user.name;
      userName.textContent = user.name;
      // Attach logout event
      logoutBtn.onclick = function(){
        localStorage.removeItem(CURRENT_KEY);
        updateNavbar();
      };
    } else if(loginIcon && userDropdown){
      // Show login icon, hide user dropdown
      loginIcon.classList.remove('d-none');
      userDropdown.classList.add('d-none');
    }
  }
  document.addEventListener('DOMContentLoaded', updateNavbar);
  // Also listen for storage changes (multi-tab support)
  window.addEventListener('storage', function(e){
    if(e.key === CURRENT_KEY) updateNavbar();
  });

  // Prevent order if not logged in
  document.addEventListener('DOMContentLoaded', function(){
    const orderBtn = document.getElementById('placeOrder');
    if(orderBtn){
      orderBtn.addEventListener('click', function(e){
        if(!getCurrentUser()){
          e.preventDefault();
          alert('Please login to place your order.');
          location.href = 'login.html';
        }
      });
    }
  });
})();
