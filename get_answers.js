(function () {
  localStorage.setItem(
    "classcardhelper:csrf_token",
    document.querySelector("#xscdvf").value
  );
  function removeLastComma(str) {
    if (str.endsWith(",")) {
      return str.slice(0, -1);
    }
    return str;
  }
  let list = [];
  document.querySelectorAll(".flip-card").forEach((n) => {
    var front = n
      .querySelector(".ex_front")
      .textContent.replace(/’/g, "'")
      .replace(/;/g, ",");
    front = removeLastComma(front);
    var back = n
      .querySelector(".ex_back")
      .textContent.replace(/’/g, "'")
      .replace(/;/g, ",");
    back = removeLastComma(back);
    list.push([front, back]);
  });
  localStorage.setItem("hallo!", JSON.stringify(list));
  //   console.log(
})();
