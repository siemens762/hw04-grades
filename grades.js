// grades.js  - grade for a score from 0 to 100
const score = 0;
const score100 = 100;
const score50 = 50;
const score51 = 51;
const score87 = 87;

function showGrade(score) {
    let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const result = score >= 51 ? "Pass" : "Fail";

let message; 
switch (grade) {
    case "A":
        message = "Excellent!";
        break;
    case "B":
        message = "Good job!";
        break;
    case "C":
        message = "Satisfactory.";
        break;
    case "D":
        message = "Needs improvement.";
        break;
    case "E":
        message = "Below average.";
        break;
    case "F":
        message = "Failed.";
        break;
}

console.log ("Score: " + score);
console.log ("Grade: " + grade);
console.log ("Result: " + result);
console.log ("Message: " + message);
}

showGrade (score);
console.log ("--------------------");
showGrade (score100);
console.log ("--------------------");
showGrade (score50);
console.log ("--------------------");
showGrade (score51);
console.log ("--------------------");
showGrade (score87);