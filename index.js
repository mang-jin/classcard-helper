(function () {
  /**
   * @type {Array}
   */
  let answer_list = JSON.parse(localStorage.getItem("hallo!"));
  let fount = "";
  console.log(answer_list);
  let ev = document.addEventListener("keydown", function (event) {
    if (event.ctrlKey) {
      document.querySelector(
        ".current.showing>.card-bottom>div>div>div>div>.input-answer"
      ).value = found;
    }
  });
  setInterval(() => {
    if (
      document.querySelector(
        ".current.showing>.card-top>.success>div>div>div>.spell-content"
      ) == null
    )
      return;
    let toFind = document
      .querySelector(
        ".current.showing>.card-top>.success>div>div>div>.spell-content"
      )
      .textContent.replace(/;/g, ",")
      .replace(/’/g, "'")
      .replace(/;/g, ",")
      .replace(/,$/, "");
    for (let i = 0; i < answer_list.length; i++) {
      if (answer_list[i][1] == toFind) {
        found = answer_list[i][0];
      }
    }
  });
})();
