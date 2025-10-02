const adminSignUpBtn = document.getElementById("adminSignUpBtn");
const adminLoginBtn = document.getElementById("adminLoginBtn");
const signUpModal = document.getElementById("signUpModal");
const loginModal = document.getElementById("loginModal");
const adminPanel = document.getElementById("adminPanel");

const closeSignUp = document.getElementById("closeSignUp");
const closeLogin = document.getElementById("closeLogin");
const closeAdmin = document.getElementById("closeAdmin");

const signUpSubmit = document.getElementById("signUpSubmit");
const loginSubmit = document.getElementById("loginSubmit");
const addNewsBtn = document.getElementById("addNews");

const newsContainer = document.getElementById("newsContainer");

// Open/Close modals
adminSignUpBtn.onclick = () => signUpModal.style.display = "flex";
adminLoginBtn.onclick = () => loginModal.style.display = "flex";
closeSignUp.onclick = () => signUpModal.style.display = "none";
closeLogin.onclick = () => loginModal.style.display = "none";
closeAdmin.onclick = () => adminPanel.style.display = "none";
window.onclick = (e) => {
  if(e.target===signUpModal) signUpModal.style.display="none";
  if(e.target===loginModal) loginModal.style.display="none";
  if(e.target===adminPanel) adminPanel.style.display="none";
}

// Sign Up new admin
signUpSubmit.onclick = () => {
  const user = document.getElementById("signUpUser").value.trim();
  const pass = document.getElementById("signUpPass").value.trim();
  if(!user||!pass){ alert("Please enter username and password"); return; }

  let admins = JSON.parse(localStorage.getItem("admins")||"[]");
  if(admins.find(a=>a.user===user)){ alert("Username already exists"); return; }

  admins.push({user,pass});
  localStorage.setItem("admins",JSON.stringify(admins));
  alert("Admin registered successfully!");
  signUpModal.style.display="none";
}

// Admin Login
loginSubmit.onclick = () => {
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();
  let admins = JSON.parse(localStorage.getItem("admins")||"[]");
  const found = admins.find(a=>a.user===user && a.pass===pass);
  if(found){
    loginModal.style.display="none";
    adminPanel.style.display="flex";
  } else alert("Invalid username or password!");
}

// Add news
addNewsBtn.onclick = () => {
  const title = document.getElementById("newsTitle").value.trim();
  const content = document.getElementById("newsContent").value.trim();
  if(!title||!content){ alert("Enter news title and content"); return; }

  const news = JSON.parse(localStorage.getItem("newsList")||"[]");
  news.unshift({title,content,date:new Date().toLocaleString()});
  localStorage.setItem("newsList",JSON.stringify(news));

  document.getElementById("newsTitle").value="";
  document.getElementById("newsContent").value="";
  adminPanel.style.display="none";
  renderNews();
}

// Render news
function renderNews(){
  const news = JSON.parse(localStorage.getItem("newsList")||"[]");
  newsContainer.innerHTML="";
  if(news.length===0){ newsContainer.innerHTML="<p>No news available yet.</p>"; return; }
  news.forEach(item=>{
    const card=document.createElement("div");
    card.className="news-card";
    card.innerHTML=`<h3>${item.title}</h3><small>${item.date}</small><p>${item.content}</p>`;
    newsContainer.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", renderNews);