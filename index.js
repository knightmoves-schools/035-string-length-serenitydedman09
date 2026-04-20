let quote = "...ask not what your country can do for you — ask what you can do for your country.";

let length = quote.length;
let twentySecondLetter = quote[22];
let output = quoteLength.toString();

output += " [" + twentySecondLetter + "]";
document.getElementById("result").innerHTML = output;