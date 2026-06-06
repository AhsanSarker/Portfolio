const toggleBtn = document.getElementById("theme-toggle");
const stickyNavbar = document.querySelector(".sticky-navbar");

/* Theme */
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
        toggleBtn.textContent = "☀️";
    }else{
        localStorage.setItem("theme","light");
        toggleBtn.textContent = "🌙";
    }

});

/* Sticky Navbar Show on Scroll */
window.addEventListener("scroll", () => {

    if(window.scrollY > 150){
        stickyNavbar.classList.add("show");
    }else{
        stickyNavbar.classList.remove("show");
    }

});