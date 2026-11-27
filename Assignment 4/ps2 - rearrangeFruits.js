const fruits = [
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Pineapple",
  "Grapes",
  "Strawberry",
  "Watermelon",
  "Peach",
  "Kiwi",
];

function rearrangeFruits(fruits) {
  let lastFour = fruits.splice(fruits.length - 4, 4);

  fruits.splice(0, 0, lastFour[0], lastFour[1], lastFour[2], lastFour[3]);

  return fruits;
}

console.log(rearrangeFruits(fruits));
