/**
 * @author William Lemon
 * @version 1.0.0
 * @date 2025-11-11
 * @fileoverview Calculate and display the average of three numbers.
 */

// Initialize the numbers
const NUM1: number = 56.9;
const NUM2: number = 89.7;
const NUM3: number = 90.2;

// Calculate the sum of the numbers
const sum: number = NUM1 + NUM2 + NUM3;

// Determine the count of numbers
const count: number = 3;

// Calculate the average (sum / count)
// Use .toFixed(2) to round the average to two decimal places
const average: string = (sum / count).toFixed(2);

// OUTPUT
console.log(
  "The average of " +
  NUM1 +
  ", " +
  NUM2 +
  ", and " +
  NUM3 +
  " is " +
  average +
  "."
);

console.log("\nDone.");