window.onload = function () {
  //write your code here
  console.log("Hello Rigo from the console!");
  let who = ["me.", "you", "they", "them"];
  let action = ["move", "stop", "run"];
  let what = ["watch TV", "read", "eat"];
  let when = [
    "pick a show now",
    "look at a show later",
    "drive my route now",
    "go home when done route",
  ];

  function chooseRandomItem(array) {
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
  }
  const excuse = `${chooseRandomItem(who)} ${chooseRandomItem(action)}
 ${chooseRandomItem(what)} ${chooseRandomItem(when)}`;
  const excuseHTML = document.querySelector("#excuse");
  excuseHTML.textContent = excuse;
};
