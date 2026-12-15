export default [{
  files: ["**/*.js"],
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    globals: Object.fromEntries(["document", "window", "Date", "String", "Object", "Array", "Number", "console", "process", "URL", "Buffer", "setTimeout"].map(name => [name, "readonly"]))
  },
  rules: {
    "no-unused-vars": "error",
    "no-undef": "error",
    "no-unreachable": "error",
    "eqeqeq": "error",
    "no-constant-condition": "error"
  }
}];
