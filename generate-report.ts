
const reporter = require("multiple-cucumber-html-reporter");

reporter.generate({
  jsonDir: "reports", // dossier contenant cucumber-report.json
  reportPath: "reports/html",
  displayDuration: true,
  openReportInBrowser: true,
  pageTitle: "Cucumber Report",
  reportName: "Test Execution Report",
  metadata: {
    browser: {
      name: "chrome",
      version: "latest"
    },
    device: "Local test machine",
    platform: {
      name: "windows",
      version: "11"
    }
  }
});


