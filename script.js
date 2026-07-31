function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
}

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function () {
        document.getElementById("menu").classList.remove("show");
    });
});

document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
});