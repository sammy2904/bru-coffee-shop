// 1. Grab the button and the body
const themeBtn = document.getElementById('theme-btn');
const body = document.body;

// 2. Listen for a click
themeBtn.addEventListener('click', () => {
  // 3. Toggle the class "dark-mode" on the body tag
  body.classList.toggle('dark-mode');
  
  // 4. Log it to be sure (Block 2 requirement)
  console.log("Theme toggled! Current mode: " + (body.classList.contains('dark-mode') ? 'Dark' : 'Light'));
  
  // Bonus: Change button text
  if(body.classList.contains('dark-mode')) {
    themeBtn.innerText = "☀️ Light";
  } else {
    themeBtn.innerText = "🌙 Dark";
  }
});