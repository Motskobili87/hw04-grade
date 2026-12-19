//Students evaluation
const score = 100;
let result;

if (score>= 91) {
    result="A";
} else if (score>= 81) {
    result="B";
} else if (score>= 71) {
    result="C";
} else if (score>= 51) {
    result="D";
} else result="F";


//Prints result according to score number
console.log(`Grade: ${result}`)

//defines if student passed according score
score >=51 ? console.log("Passed") : console.log("Not passed");

//defines
switch (result) {
case "A": console.log("Excellent");
break;
case "B": console.log("Good");
break;
case "C": console.log("Fair");
break;
case "D": console.log("Satisfactory");
break;
case "F": console.log("Failure");
default: "N/A"
}