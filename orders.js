// Task 1
let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

// Task 2
console.log(drinks.length);
console.log(pastries.length);

// Task 3
console.log(drinks[0], pastries[2]);
console.log(drinks[1], pastries[0]);
console.log(drinks[2], pastries[1]);

// Task 4
let drinkIndex = 1;
let pastryIndex = 0;
console.log(drinks[drinkIndex], pastries[pastryIndex]);

drinkIndex = 2;
pastryIndex = 2;
console.log(drinks[drinkIndex], pastries[pastryIndex]);

// Task 5
for (let i = 0; i < drinks.length; i++) {
    console.log(drinks[i]);
}

// Task 6
drinks.push("flat white");
console.log(drinks.length);