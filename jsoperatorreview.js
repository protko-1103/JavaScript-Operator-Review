
//Javascript basic operators


function sumTwoNumbers(num1, num2){

let sum = 0;

sum = num1 + num2; //add both

return sum

}

console.log("The example sum: ", sumTwoNumbers(2, 2)) //doing 2 + 2 for demonstration


//Task 2
const nums = [47, 23, 21, 85, 76, 28, 45, 86, 75, 95]; //random set of numbers for demonstration purposes

const finalPrint = [];

function printEvenElements(nums){


for(i=0;i<nums.length;i++){ //go through the set of numbers

if(nums[i] % 2 == 0){ //check which ones are even/divisible by 2

    finalPrint.push(nums[i]); //put them in another array to display


}


}

console.log("Even elements: ", finalPrint)

}

printEvenElements(nums);

//all of these are names of cats i know :3

const a1 = ["tofu", "tama", "oyster", "willow", "dirt"];

const a2 = ["boots", "tofu", "jangle", "tama", "eli"];

function findCommonElements(a1, a2){


const common = []; //empty array for printing/display

for(i=0;i<a1.length;i++){ //iterates through each cat in a1

    for(j=0;j<a2.length;j++){ //compares the cat in a1 to the cats in a2, so if we are on tofu, we check if tofu appears in a2 at all. 
    // is tofu a match with boots? no, but tofu does match tofu in the second spot, so it's a match. and so on..

        if(a1[i] == a2[j]){ //is the current cat in the first array also in the second?
        
        common.push(a1[i]); //if there are common elements, it means that they exist in both arrays. i just chose one of them and we can pull the common element from there to add here.


        }
    }


}


return common;

}

console.log("Common elements: ", findCommonElements(a1, a2));




const digits = [23, 67, 9, 11, 3, 30]; //sample set of numbers

const filteredDigits = digits.filter(digit => digit > 10); //checks each element if it's greater than 10, if it is, it gets to stay and is stored in a new place for the numbers that make it past the filter.

console.log("Filtered Array", filteredDigits);

const doubledDigits = filteredDigits.map(digit => digit * 2); //using map to double each element, stored in a new array

console.log("Doubled Array", doubledDigits);

const sum = doubledDigits.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0); //starting value 0, then go through the array and add each element to that starting value

console.log("Transformed array: ", sum); 



function calculateFactorial(n){ //calculate factorial, takes in variable n

let factorial = 1; //start at 1 bc multiplying anything by 0 will break this, factorials are positive nonzero integer spaces ONLY

for(i=1; i<=n; i++){ //the factorial includes the chosen number so we make sure to do <=, using a loop to repeat the process until we hit the chosen number n

factorial *= i; //updates the factorial variable with each iteration until we hit the chosen number/stop. multiply by i.

}

return factorial;

}

console.log("Factorial example: ", calculateFactorial(5)); //to demonstrate let's use 5

