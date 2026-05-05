let a = document.createElement("button");
a.innertext = "click me"
a.onclick = function(){
  alertbuttonclicked();

};

document.body.appendChild(a);