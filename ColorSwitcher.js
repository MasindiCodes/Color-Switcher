const myButton = document.getElementById("myButton");
const body = document.body;
const colors =
["pink","crimson","lightpink","red","hotpink","indianred", "deeppink", "salmon","orange","firebrick", "coral","darkred","yellow","lime","lightyellow","green","gold","lightgreen","lemonchiffon","springgreen","blue","forestgreen","lightblue","darkgreen","skyblue","purple","steelblue","violet","navy","orchid","midnightblue","indigo","white", "darkviolet", "lightgray","darkgray","gray","black"];
let index = 0;
myButton.addEventListener("click", event => {
  body.style.backgroundColor = colors[index];
  index = (index + 1) % colors.length;
});