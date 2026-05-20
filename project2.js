
var messageBox = document.getElementById("messageBox");
var counter = document.getElementById("counter");
var warningMsg = document.getElementById("warningMsg");


var maxChars = 200;


messageBox.addEventListener("input", function() {
  var typed = messageBox.value.length;
  var remaining = maxChars - typed;

  
  counter.textContent = typed + " / " + maxChars + " characters";

  
  if (typed >= maxChars) {
   
    messageBox.value = messageBox.value.substring(0, maxChars);

    counter.textContent = maxChars + " / " + maxChars + " characters";
    counter.classList.add("text-red-500");
    counter.classList.remove("text-gray-500");

   
    warningMsg.classList.remove("hidden");

  } else {
    
    warningMsg.classList.add("hidden");
    counter.classList.remove("text-red-500");
    counter.classList.add("text-gray-500");
  }
});