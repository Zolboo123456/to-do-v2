const hamburgerButton = document.getElementById("hamburgerButton");
const closeHamburgerButton = document.getElementsByClassName("closebtn")[0];

const openNav = () => {
  document.getElementById("mySidenav").style.width = "250px";
  document.body.style.marginLeft = "250px";
  document.body.style.backgroundColor = "rgba(0,0,0,0.4)";
  document.getElementById("addButton").style.backgroundColor = "transparent";
  document.getElementById("addButton").style.color = "#818181";
  document.body.style.transition = "0.5s ease";
};

const closeNav = () => {
  document.getElementById("mySidenav").style.width = "0";
  document.body.style.marginLeft = "0";
  document.body.style.backgroundColor = "white";
  document.body.style.transition = "0.5s ease";
};

hamburgerButton.addEventListener("click", openNav);
closeHamburgerButton.addEventListener("click", closeNav);
