const rs = require("readline-sync");

// Promt for users name
// Promt for favorite hobby
// ask if there are other hobbies
// add hobbies to list
// store liset of user hobbies
// print use hobby list

const hobbies = [];
const userName = rs.question("What is your name? ");
let areYouSure = false;

let moreHobbies = 0;
function getHobbyCount() {
  moreHobbies = rs.questionInt("How many other hobbies do you have? ");
}

function addHobbies(numHobbies) {
  let counter = 0;
  while (counter < numHobbies) {
    const input = rs.prompt();
    hobbies.push(input);

    counter++;

    if (counter < numHobbies) {
      console.log(
        '-- Awesome! "' +
          input +
          "\" is cool! What's the other " +
          (numHobbies - counter) +
          "?"
      );
    } else {
      console.log("I wish I could do " + hobbies + "...but I'm not even real.");
    }
  }
}

const favHobby = rs.question(userName + ", What is your favorite hobby? ");
hobbies.push(favHobby);

getHobbyCount();

if (moreHobbies > 0) {
  // add hobbies
  console.log("Cool, what are they?");
  addHobbies(moreHobbies);
} else {
  areYouSure = rs.keyInYN(
    "Are you sure that you only like doing " + hobbies[0] + "?"
  );
}

if (!areYouSure && hobbies.length <= 1) {
  getHobbyCount();
  console.log("Cool, what are they?");
  addHobbies(moreHobbies);
} else if (areYouSure) {
  console.log(hobbies + " is cool, good for you!");
}

// console.log("Hi " + userName + " ! ");
// console.log(favHobby);
// // console.log(hobbies);
// console.log(moreHobbies);
// console.log(hobbies);
