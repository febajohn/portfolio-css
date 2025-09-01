

function btnmode() {
  if (document.body.style.background === "black") {
    document.body.style.background = "white"; 
    document.body.style.color = "black";
  } else {
    document.body.style.background = "black";
    document.body.style.color = "white";
  }
}

  const menuIcon = document.querySelector(".resicon");
  const sidebar = document.querySelector(".sidebar");

  menuIcon.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });
  
function btnmode() {
  document.body.classList.toggle("dark-mode");
}