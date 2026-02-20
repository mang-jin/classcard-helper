document.querySelector(
  ".flip-card.showing>.flip-card-inner>.flip-card-back>.box>div>div>label>div"
);
document.querySelectorAll(
  ".flip-card.showing>.flip-card-inner>.flip-card-back>.box>div>div>label>div"
);
(function () {
  /**
   * @type {Array}
   */
  let answer_list = JSON.parse(localStorage.getItem("hallo!"));
  console.log(answer_list);
  document.onkeydown = (event) => {
    if (!event.ctrlKey) return;
    if (
      document.querySelector(
        ".flip-card.showing>.flip-card-inner>.flip-card-front>.box>.front-hidden"
      ) == null
    )
      return;
    let found = "";
    let toFind = document
      .querySelector(
        ".flip-card.showing>.flip-card-inner>.flip-card-front>.box>.front-hidden"
      )
      .textContent.replace(/;/g, ",")
      .replace(/’/g, "'")
      .replace(/,{2,}/g, ",")
      .replace(/;/g, ",")
      .replace(/,$/, "");
    for (let i = 0; i < answer_list.length; i++) {
      if (answer_list[i][1] == toFind) {
        found = answer_list[i][0];
      }
      if (answer_list[i][0] == toFind) {
        found = answer_list[i][1];
      }
      found = found
        .replace(/’/g, "'")
        .replace(/,{2,}/g, ",")
        .replace(/;/g, ",")
        .replace(/,$/, "");
    }
    let questionList = document.querySelectorAll(
      ".flip-card.showing>.flip-card-inner>.flip-card-back>.box>div>div>label>div>div"
    );
    console.log("q:", toFind, "and", found.replace(/;/g, ","), "founded!");
    questionList.forEach((questionNode) => {
      //   console.log(questionNode.textContent);
      if (questionNode.textContent == found) {
        questionNode.parentElement.click();
      }
    });
    // document.querySelector(
    //   ".current.showing>.card-bottom>div>div>div>div>.input-answer"
    // ).value = found;
  };
})();
