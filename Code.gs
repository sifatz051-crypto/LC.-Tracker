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

    // --- TAB 1: Main LC Data ---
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

    // --- TAB 2: LC_Items_Costing (LC-wise items, COST/MT, UNIT PRICE) ---
    let itemsSheet = ss.getSheetByName("LC_Items_Costing");
    if (!itemsSheet) {
      itemsSheet = ss.insertSheet("LC_Items_Costing");
      itemsSheet.appendRow([
        "LC Number", "Category", "Customer Name", "Brand", "Item Name",
        "GSM", "Size (Inch)", "QTY.MT", "COST/MT (BDT)", "UNIT PRICE (BDT)"
      ]);
    }
    const itemsList = Array.isArray(payload.items) ? payload.items : [];
    const landedPerMT = (payload.costingData && payload.costingData.landedPerMT) ? payload.costingData.landedPerMT : 0;
    itemsList.forEach(function(it) {
      const gsmMatch = String(it.itemName || "").match(/\b(\d{2,3})\b/);
      const gsm = it.gsm || (gsmMatch ? gsmMatch[1] : "");
      itemsSheet.appendRow([
        payload.lcNumber || "",
        payload.category || "",
        payload.customerName || "",
        payload.brand || "",
        it.itemName || "",
        gsm,
        it.size || "",
        it.mt || 0,
        it.costPerMt || landedPerMT || 0,
        it.unitPrice || 0
      ]);
    });

    // --- TAB 3: AIT_Data (AIT data + Chart) ---
    let aitSheet = ss.getSheetByName("AIT_Data");
    if (!aitSheet) {
      aitSheet = ss.insertSheet("AIT_Data");
      aitSheet.appendRow(["Date (BE/LC)", "LC Number", "BE No", "Bank", "Party", "AIT Amount (BDT)"]);
    }
    aitSheet.appendRow([
      payload.beDate || payload.lcIssueDate || "",
      payload.lcNumber || "",
      payload.beNo || "",
      payload.bank || "",
      payload.customerName || "",
      parseFloat(payload.aitAmount) || 0
    ]);

    // Ensure AIT Chart exists / updates on AIT_Data tab
    if (aitSheet.getCharts().length === 0 && aitSheet.getLastRow() >= 2) {
      const chart = aitSheet.newChart()
        .setChartType(Charts.ChartType.COLUMN)
        .addRange(aitSheet.getRange("B1:B100"))
        .addRange(aitSheet.getRange("F1:F100"))
        .setOption("title", "AIT Amount by LC Number (BDT)")
        .setPosition(2, 8, 0, 0)
        .build();
      aitSheet.insertChart(chart);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
