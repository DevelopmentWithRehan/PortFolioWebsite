// Menu Bar
const menuBar = document.querySelector(".menu-bar");
const navList = document.querySelector(".nav-list");

menuBar.addEventListener("click", () => {
    navList.classList.toggle("active");
});

// Smooth Scroll 

var scroll = new SmoothScroll('a[href*="#"]', {
	speed: 1000,
	speedAsDuration: true
});

// Mouse Circle

const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {
	const x = e.clientX;
	const y = e.clientY;

	cursor.style.transform = `translate(${x}px, ${y}px)`;
});

