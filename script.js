// Welcome Message
window.onload = function() {
    alert("Welcome to the Effects of Social Media Website!");
};

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Scroll To Top Button
const topButton = document.createElement("button");
topButton.innerText = "↑ Top";
topButton.id = "topBtn";
document.body.appendChild(topButton);

topButton.style.display = "none";
topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "10px";
topButton.style.cursor = "pointer";

window.onscroll = function() {
    if (document.documentElement.scrollTop > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
};

topButton.onclick = function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

// Automatic Footer Year
const footer = document.querySelector("footer p");
if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = "&copy; " + year + " Effects of Social Media Project";
}