const startButton = document.getElementById("start");
const newName = document.getElementById("submit");
const nameInput = document.getElementById("input");
let NamesList = [];
const messages = document.getElementById("message");
const nextButton = document.getElementById("next");
const displayNames = document.getElementById("playerList");
const boardNames = document.getElementById("names");
let DidtheGameStart = false;

function getNames() {
  const names = nameInput.value;
  if (names) {
    NamesList.push(names);
    nameInput.value = "";
    messages.textContent = `Enter next name to add. Total names: ${NamesList.length}`;
    console.log(NamesList);
  }
}
newName.addEventListener("click", getNames);

function startGame() {
  nameInput.style.display = "none";
  newName.style.display = "none";
  startButton.style.display = "none";

  if (NamesList.length < 2) {
    messages.textContent = "Please add at least two names to start the game.";
    return;
  } else {
    DidtheGameStart = true;
  }

  removeNames();
}

function removeNames() {
  boardNames.style.display = "block";
  displayNames.innerHTML = "";
  messages.textContent = "";
  if (NamesList.length === 1) {
    messages.textContent = `The winner is ${NamesList[0]}!`;
    nextButton.style.display = "none";
  } else {
    for (let i = 0; i < NamesList.length; i++) {
      const listItem = document.createElement("li");
      listItem.textContent = NamesList[i];
      displayNames.appendChild(listItem);
    }
    const randomIndex = Math.floor(Math.random() * NamesList.length);
    const selectedName = NamesList[randomIndex];
    messages.textContent = `The selected name was: ${selectedName}`;
    NamesList.splice(randomIndex, 1);
    nextButton.style.display = "inline-block";
  }
}
startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", removeNames);
