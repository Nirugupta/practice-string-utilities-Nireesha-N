function capitalize(str) {
  if (str === "") return "";
  if (validateString(str)) {
    return str.slice(0, 1).toUpperCase().concat(str.slice(1));
  }
  return "";
}
function reverse(str) {
  if (str === "") return "";
  if (validateString(str)) {
    function reverseStringFun(str) {
      if (str.length === 1) return str;
      return (
        str.slice(str.length - 1) +
        reverseStringFun(str.slice(0, str.length - 1))
      );
    }
    return reverseStringFun(str);
  }
  return "";
}
function contains(str, substr) {
  if (str === "" || substr === "") return false;
  if (validateString(str) && validateString(substr)) {
    return str.includes(substr);
  }
  return "";
}
function validateString(str) {
  if (typeof str !== "string") {
    console.log("Entered value is not a string. Please enter a string value.");
    return false;
  } else {
    return true;
  }
}
module.exports = { capitalize, reverse, contains };
