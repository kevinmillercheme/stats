/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the length of the array
 */
function getLength(numbers) {
  let numLen = numbers.length;
  return numLen;
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the sum of the numbers
 */
function getSum(numbers) {
  let numSum = 0;
  for (i=0; i<numbers.length; i++) // iterating through each element in numbers
    numSum += numbers[i]; // adding each element at position i to the value of numSum
  return numSum;
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the mean of the numbers
 */
function getMean(numbers) {
  const sum = getSum(numbers); // calling previous function to store as a constant variable
  const length = getLength(numbers); // calling previous function to store as a constant variable

  let mean = sum / length; // calculating mean
  return mean;
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the smallest of the numbers
 */
function getMin(numbers) {
  minNum = numbers[0]; // starting searching test across array at 1st element
  for (i=0; i<numbers.length; i++) { // for loop to scan
    if (numbers[i] < minNum) { // if statement saying if the current value is less than the first one its the new minimum
      minNum = numbers[i]; // repeat across array and update if a smaller number is found (tested by making last entry -100)
    }
  }
  return minNum;
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the largest of the numbers
 */
function getMax(numbers) {
  maxNum = numbers[0]; // same thing as getMin but flipped for max
  for (i=0; i<numbers.length; i++) {
    if (numbers[i] > maxNum) {
      maxNum = numbers[i];
    }
  }
  return maxNum;
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the range of the numbers (max - min)
 */
function getRange(numbers) {
  const minNum = getMin(numbers); // setting minNum function as a const
  const maxNum = getMax(numbers); // setting maxMum function as a const

  const range = maxNum - minNum; // subtracting min from max as asked
  return range; 
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number[]} the even numbers in the array
 */
function getEvens(numbers) {
  let evenNums = []; // preallocating evenNum array
  for (i=0; i<numbers.length; i++)
    if (numbers[i] % 2 === 0) { // stating if remainder is 0 when / 2 then execute the following block
      evenNums.push(numbers[i]); // add any even numbers that meet the "if" conditions to the end of the empty array
    }  
  return evenNums;
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number[]} the odd numbers in the array
 */
function getOdds(numbers) {
  let oddNums = []; // same as even numbers but flipped for odds
  for (i=0; i<numbers.length; i++)
    if (numbers[i] % 2 !== 0) {
      oddNums.push(numbers[i]);
    }  
  return oddNums;
}

// === READ BUT DO NOT EDIT THE CODE BELOW ===

/**
 * @param {string} commaSeparatedNumbers
 * @returns {number[]} the string converted into an array of numbers
 */
function convertStringToNumbers(commaSeparatedNumbers) {
  // Split the string of numbers into an array of strings.
  const strings = commaSeparatedNumbers.split(",");

  // Convert the array of strings into an array of numbers
  const numbers = [];
  for (const s of strings) {
    const number = parseInt(s);
    numbers.push(number);
  }
  return numbers;
}

/**
 * Prints some descriptive statistics about the provided numbers.
 * @param {number[]} numbers
 */
function describeNumbers(numbers) {
  console.log(numbers);
  console.log(`You have given ${getLength(numbers)} numbers.`);
  console.log(`The sum of your numbers is ${getSum(numbers)}.`);
  console.log(`The mean of your numbers is ${getMean(numbers)}.`);
  console.log(`The smallest of your numbers is ${getMin(numbers)}.`);
  console.log(`The largest of your numbers is ${getMax(numbers)}.`);
  console.log(`The range of your numbers is ${getRange(numbers)}.`);
  console.log(`The even numbers you gave are ${getEvens(numbers)}.`);
  console.log(`The odd numbers you gave are ${getOdds(numbers)}.`);
}

const userInputString = prompt(
  "Please enter some integers separated by commas.",
  "28,-15,30,975,400"
);
const numbers = convertStringToNumbers(userInputString);
describeNumbers(numbers);
