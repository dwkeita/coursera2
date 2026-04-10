(function (global) {

  // Step 3 (harder) / Step 1 (easier):
  // SpeakHello is a function that takes a name and logs "Hello " + name to console.
  // It is exposed on the global object so script.js can use it.

  var SpeakHello = function (name) {
    console.log("Hello " + name);
  };

  global.SpeakHello = SpeakHello;

})(window);
