let quote = "...ask not what your country can do for you — ask what you can do for your country.";

let quoteLength = quote.length;
let twentySecondLetter = quote[21];
let output = quoteLength.toString();

output = output + "[" + twentySecondLetter + "]";
document.getElementById("result").innerHTML = output;