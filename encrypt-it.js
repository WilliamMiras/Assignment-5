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
    document.getElementById("encrypt-it").addEventListener("click", handleClick);
    document.getElementById("reset").addEventListener("click", handleReset);
  }

  /**
   * Called when the "Encrypt It!" button is clicked.
   */
  function handleClick() {
    console.log("Button clicked!");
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
