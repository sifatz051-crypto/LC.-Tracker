// Google Apps Script Web App for LC Traker
// 1. Open https://script.google.com/ -> New Project
// 2. Paste this code into Code.gs
// 3. Create an HTML file named "index" (index.html) and paste the contents of Main/index.html
// 4. Deploy -> New deployment -> Web app -> Execute as: Me, Who has access: Anyone

const SHEET_ID = "1yEwW2E7z8QIAfDc1paeypbmTz44vDTcNrGWjlhvxkbc";

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok", message: "LC Traker API is running" })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "ID", "Category", "LC Number", "LC Issue Date", "PI Number", "PI Date",
        "Customer Name", "Brand", "Bank", "Invoice 1", "Invoice 2", "Invoice 3",
        "ETA", "ETD", "Total Container", "Total Pallets", "Shipping Line", "BL Number",
        "Doc Value (USD)", "Doc Ex Rate", "TT (USD)", "TT Ex Rate",
        "BE No", "BE Date", "BE Amount", "AIT Amount", "Total Landed Cost", "Items JSON"
      ]);
    }

    sheet.appendRow([
      payload.id || "",
      payload.category || "",
      payload.lcNumber || "",
      payload.lcIssueDate || "",
      payload.piNumber || "",
      payload.piDate || "",
      payload.customerName || "",
      payload.brand || "",
      payload.bank || "",
      payload.invoiceNumber1 || "",
      payload.invoiceNumber2 || "",
      payload.invoiceNumber3 || "",
      payload.eta || "",
      payload.etd || "",
      payload.totalContainer || "",
      payload.totalPallets || "",
      payload.shippingLine || "",
      payload.blNumber || "",
      payload.docValue || 0,
      payload.docExRate || 0,
      payload.ttUsd || 0,
      payload.ttExRate || 0,
      payload.beNo || "",
      payload.beDate || "",
      payload.beAmount || 0,
      payload.aitAmount || 0,
      payload.costingData ? payload.costingData.totalLandedCost : 0,
      JSON.stringify(payload.items || [])
    ]);

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
