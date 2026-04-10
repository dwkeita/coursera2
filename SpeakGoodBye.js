(function (global) {

  // Step 3 (harder) / Step 1 (easier):
  // SpeakGoodBye is a function that takes a name and logs "Goodbye " + name to console.
  // It is exposed on the global object so script.js can use it.

  var SpeakGoodBye = function (name) {
    console.log("Goodbye " + name);
  };

  global.SpeakGoodBye = SpeakGoodBye;

})(window);
