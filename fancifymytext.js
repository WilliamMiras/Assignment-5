function makeBigger() {
	document.getElementById("text").style.fontSize = "24pt";
}

function fancify() {
	var text = document.getElementById("text");
	if (document.getElementById("fancy").checked) {
		text.style.fontWeight = "bold";
		text.style.color = "blue";
		text.style.textDecoration = "underline";
	} else {
		text.style.fontWeight = "normal";
		text.style.color = "black";
		text.style.textDecoration = "none";
	}
}

function moo() {
	var text = document.getElementById("text");
	var str = text.value.toUpperCase();

	// split into sentences; every piece except the last one ended with a "."
	var sentences = str.split(".");
	for (var i = 0; i < sentences.length - 1; i++) {
		if (sentences[i].trim() !== "") {
			sentences[i] = sentences[i] + "-Moo";
		}
	}
	text.value = sentences.join(".");
}
