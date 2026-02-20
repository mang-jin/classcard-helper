function injectScript(file_path_not, tag) {
  const filepath_real = chrome.runtime.getURL(file_path_not);
  var node = document.getElementsByTagName(tag)[0];
  var script = document.createElement("script");
  script.setAttribute("type", "text/javascript");
  script.setAttribute("src", filepath_real);
  node.appendChild(script);
}
injectScript("memorize.js", "body");
