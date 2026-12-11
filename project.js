
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if(menuToggle){
    menuToggle.addEventListener("click", function(){
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });
}

if(navLinks){
    const links = navLinks.querySelectorAll("a");

    links.forEach(function(link){
        link.addEventListener("click", function(){
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });
}

const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll(".reveal").forEach(function(element){
    observer.observe(element);
});

document.getElementById("year").textContent = new Date().getFullYear();
