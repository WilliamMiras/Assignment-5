function makeBigger() {
	document.getElementById("text").style.fontSize = "24pt";
}

function fancify() {
	var text = document.getElementById("text");
	if (document.getElementById("fancy").checked) {
		text.style.fontWeight = "bold";
	} else {
		text.style.fontWeight = "normal";
	}
}
