// utils/reportHelper.ts
let reporter = require('cucumber-html-reporter');
import fs from "fs";
import path from "path";
//import * as reporter from "cucumber-html-reporter";

function setupReportExitHook(): void {
  process.on("exit", () => {
    try {
      const ts = new Date()
        .toLocaleString("en-CA", { hour12: false })
        .replace(", ", "_")
        .replace(/:/g, "-");

      const reportDir = path.join(process.cwd(), "reports", ts);
      fs.mkdirSync(reportDir, { recursive: true });

      const sourceJson = path.join(process.cwd(), "reports", "cucumberReport.json");
      const destJson = path.join(reportDir, "report.json");
      const destHtml = path.join(reportDir, "report.html");

      if (fs.existsSync(sourceJson)) {
        fs.copyFileSync(sourceJson, destJson);
      } else {
        console.warn("⚠ No JSON found at reports/cucumber.json");
        return;
      }

      reporter.generate({
        theme: "bootstrap",
        jsonFile: destJson,
        output: destHtml,
        reportSuiteAsScenarios: true,
        launchReport: false,
        metadata: {
          Browser: process.env.PW_BROWSER,
          Platform: process.platform,
          Node: process.version,
          "Run Timestamp": ts,
        },
      });

      console.log(`📄 Report generated at: ${destHtml}`);
    } catch (err) {
      console.error("❌ Report generation failed:", err);
    }
  });
}

export { setupReportExitHook };
``