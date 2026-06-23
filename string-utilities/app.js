const stringUtil = require("./stringUtils");
console.log(stringUtil.capitalize("launchCode"));
console.log(stringUtil.capitalize(""));
console.log(stringUtil.capitalize());
console.log(stringUtil.capitalize(123));
console.log(stringUtil.capitalize("78989"));
console.log(stringUtil.capitalize("#$%"));
console.log(stringUtil.capitalize(false));
console.log(stringUtil.capitalize(undefined));

console.log(stringUtil.reverse("javascript"));
console.log(stringUtil.reverse(""));
console.log(stringUtil.reverse());
console.log(stringUtil.reverse(123));
console.log(stringUtil.reverse("78989"));
console.log(stringUtil.reverse("#$%"));
console.log(stringUtil.reverse(false));
console.log(stringUtil.reverse(undefined));

console.log(stringUtil.contains("JavaScript", "java"));
console.log(stringUtil.contains("", ""));
console.log(stringUtil.contains());
console.log(stringUtil.contains(123, ""));
console.log(stringUtil.contains("78989", undefined));
console.log(stringUtil.contains(null, "#$%"));
console.log(stringUtil.contains("hello", false));
console.log(stringUtil.contains("undefined", ""));
