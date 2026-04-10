(function () {
  "use strict";

  // Step 1: Wrap everything in an IIFE (Immediately Invoked Function Expression)
  // to avoid polluting the global namespace. Done — we're inside one right now.

  // Step 2: Declare an array of names to loop over.
  var names = [
    "James",
    "Mary",
    "John",
    "Patricia",
    "Jennifer",
    "Josephine",
    "Anna",
    "Julia",
    "Jack"
  ];

  // Step 3: Loop over the names array.
  // If the name starts with 'j' or 'J' → call SpeakGoodBye(name)
  // Otherwise                           → call SpeakHello(name)
  for (var i = 0; i < names.length; i++) {
    var name = names[i];

    if (name.toLowerCase().charAt(0) === "j") {
      SpeakGoodBye(name);
    } else {
      SpeakHello(name);
    }
  }

})();
