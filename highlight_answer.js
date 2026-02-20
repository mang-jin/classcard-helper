(function () {
  let newStyle = document.createElement("style");
  newStyle.innerText = "";
  document.head.append(newStyle);
  let on = false;
  document.onkeydown = (e) => {
    if (!e.ctrlKey) return;
    if (on) {
      newStyle.innerText = "";
      on = false;
    } else {
      newStyle.innerText = ".answer {color:red;}";
      on = true;
    }
  };
})();
