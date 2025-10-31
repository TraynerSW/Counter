let user = document.getElementById("user");					// What the user types
let nombre = document.getElementById("counter");			// The number of characters typed


// Refreshes the number of caracters written in the box \\

user.addEventListener("input", function() {
	let counter = user.value.length;
	if (counter != 0) {
		nombre.innerHTML = "Number of characters : " + counter;
	} else {
		nombre.innerHTML = "";
	}
});


// To activate the dark / light mode \\

let background = document.getElementById("darkLight");

background.value = "☀️";

background.addEventListener("click", function() {
	document.body.classList.toggle("light-mode");

	if (document.body.classList.contains("light-mode")) {
		background.value = "🌙"
	} else {
		background.value = "☀️"
	}
})