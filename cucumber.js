// cucumber.js (CommonJS)
module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    requireModule: [
      "ts-node/register"
    ],
    require: [
      "features/**/*.ts" 
    ],
    format: [
      "summary",
      "json:reports/cucumberReport.json"
    ],
    publishQuiet: true
  }
};