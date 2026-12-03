/*
 * Starter file 
 */
(function() {
  "use strict";

  /**
   * The starting point in our program, setting up a listener
   * for the "load" event on the window, signalling the HTML DOM has been constructed
   * on the page. When this event occurs, the attached function (init) will be called.
   */
  window.addEventListener("load", init);

  /**
   * Runs once the page has loaded. Sets up the event handlers
   * for the UI elements on the page.
   */
  function init() {
    // Note: In this function, we usually want to set up our event handlers
    // for UI elements on the page.
    document.getElementById("encrypt-it").addEventListener("click", handleEncrypt);
    document.getElementById("reset").addEventListener("click", handleReset);
  }

  /**
   * Called when the "Encrypt It!" button is clicked. Encrypts the text in the
   * input text area with a shift cipher and shows it in the #result paragraph.
   */
  function handleEncrypt() {
    let text = document.getElementById("input-text").value;
    document.getElementById("result").textContent = shiftCipher(text);
  }

  /**
   * Returns an encrypted version of the given text, where
   * each letter is shifted alphabetically ahead by 1 letter,
   * and 'z' is shifted to 'a' (creating an alphabetical cycle).
   * Uppercase and lowercase letters are treated the same.
   * @param {string} text - the text to encrypt
   * @returns {string} the encrypted text
   */
  function shiftCipher(text) {
    text = text.toLowerCase();
    let result = "";
    for (let i = 0; i < text.length; i++) {
      if (text[i] < "a" || text[i] > "z") {
        result += text[i];
      } else if (text[i] === "z") {
        result += "a";
      } else { // letter is between 'a' and 'y'
        let letter = text.charCodeAt(i);
        result += String.fromCharCode(letter + 1);
      }
    }
    return result;
  }

  /**
   * Called when the "Reset" button is clicked. Clears out the input text area.
   */
  function handleReset() {
    document.getElementById("input-text").value = "";
  }

  // Add any other functions in this area (you should not implement your
  // entire program in the init function, for similar reasons that
  // you shouldn't write an entire Java program in the main method).

})();
