// Task 1: Create the Order System
let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];


// Task 2: Log number of drinks and pastries
console.log("Number of drinks:", drinks.length);
console.log("Number of pastries:", pastries.length);


// Task 3: Access Orders Using Bracket Notation
console.log(drinks[0], pastries[2]); // first drink, last pastry
console.log(drinks[1], pastries[1]);
console.log(drinks[2], pastries[0]);


// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 1;
let pastryIndex = 2;

console.log(drinks[drinkIndex]);
console.log(pastries[pastryIndex]);


// Task 5: Loop through drinks
for (let i = 0; i < drinks.length; i++) {
  console.log("Drink:", drinks[i]);
}


// Task 6: Add a New Order & Track Length
drinks.push("Flat White");

console.log("Updated number of drinks:", drinks.length);

// Use variables again after update
drinkIndex = 3;
console.log("New drink added:", drinks[drinkIndex]);