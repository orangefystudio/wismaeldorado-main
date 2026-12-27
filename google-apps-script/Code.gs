/**
 * Wisma Eldorado Waingapu — Google Apps Script Backend (Spreadsheet + Drive)
 * Deploy as Web App: Execute as "Me", Who has access: "Anyone"
 */

const SPREADSHEET_NAME = "Wisma Eldorado Database";
const DRIVE_FOLDER_NAME = "Wisma Eldorado Files";

function getOrCreateSpreadsheet() {
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty("SPREADSHEET_ID");
  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (e) {
      // Recreate if deleted
    }
  }
  const ss = SpreadsheetApp.create(SPREADSHEET_NAME);
  props.setProperty("SPREADSHEET_ID", ss.getId());
  initSheets(ss);
  return ss;
}

function initSheets(ss) {
  const schemas = {
    Bookings: [
      "id",
      "created_at",
      "updated_at",
      "guest_name",
      "guest_email",
      "guest_phone",
      "check_in",
      "check_out",
      "room_id",
      "total_price",
      "status",
      "payment_status",
      "notes",
    ],
    Rooms: [
      "id",
      "created_at",
      "updated_at",
      "name",
      "description",
      "price_per_night",
      "max_guests",
      "room_type",
      "amenities",
      "images",
      "is_available",
    ],
    Settings: [
      "id",
      "updated_at",
      "site_title",
      "site_description",
      "seo_keywords",
      "hero_title",
      "contact_phone",
      "whatsapp_number",
      "contact_email",
      "contact_address",
      "logo_url",
      "hero_image_url",
      "about_description",
      "facilities",
    ],
    AuditLogs: [
      "id",
      "created_at",
      "user_name",
      "action",
      "table_name",
      "record_id",
      "details",
    ],
    Admins: [
      "id",
      "created_at",
      "email",
      "name",
      "role",
      "password_hash",
      "is_active",
    ],
  };

  Object.keys(schemas).forEach((name) => {
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
      sheet.appendRow(schemas[name]);
    } else if (sheet.getLastRow() === 0) {
      sheet.appendRow(schemas[name]);
    }
  });

  const defaultSheet = ss.getSheetByName("Sheet1");
  if (defaultSheet && ss.getSheets().length > 1) {
    ss.deleteSheet(defaultSheet);
  }
}

function getOrCreateDriveFolder() {
  const props = PropertiesService.getScriptProperties();
  const folderId = props.getProperty("DRIVE_FOLDER_ID");
  if (folderId) {
    try {
      return DriveApp.getFolderById(folderId);
    } catch (e) {
      // Recreate if deleted
    }
  }
  const folder = DriveApp.createFolder(DRIVE_FOLDER_NAME);
  folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  props.setProperty("DRIVE_FOLDER_ID", folder.getId());
  return folder;
}

function sheetToObjects(sheet) {
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  const headers = values[0];
  return values.slice(1).map((row) => {
    const obj = {};
    headers.forEach((h, i) => {
      let val = row[i];
      if ((h === "amenities" || h === "images" || h === "facilities") && typeof val === "string") {
        try {
          val = val ? JSON.parse(val) : [];
        } catch (e) {
          val = [];
        }
      } else if (h === "is_available") {
        val = val === true || val === "true";
      } else if (h === "price_per_night" || h === "max_guests" || h === "total_price") {
        val = Number(val) || 0;
      }
      obj[h] = val;
    });
    return obj;
  });
}

function upsertRow(sheet, id, record) {
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  const rowData = headers.map((h) => {
    const val = record[h];
    if (Array.isArray(val)) return JSON.stringify(val);
    if (val === undefined || val === null) return "";
    return val;
  });

  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(id)) {
      sheet.getRange(i + 1, 1, 1, headers.length).setValues([rowData]);
      return record;
    }
  }
  sheet.appendRow(rowData);
  return record;
}

function deleteRowById(sheet, id) {
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(id)) {
      sheet.deleteRow(i + 1);
      return true;
    }
  }
  return false;
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "ping";
  const ss = getOrCreateSpreadsheet();

  if (action === "ping") {
    return jsonResponse({ ok: true, spreadsheetUrl: ss.getUrl() });
  }
  if (action === "bookings") {
    return jsonResponse({ ok: true, data: sheetToObjects(ss.getSheetByName("Bookings")) });
  }
  if (action === "rooms") {
    return jsonResponse({ ok: true, data: sheetToObjects(ss.getSheetByName("Rooms")) });
  }
  if (action === "settings") {
    const list = sheetToObjects(ss.getSheetByName("Settings"));
    return jsonResponse({ ok: true, data: list[0] || null });
  }
  if (action === "auditLogs") {
    return jsonResponse({ ok: true, data: sheetToObjects(ss.getSheetByName("AuditLogs")) });
  }
  if (action === "admins") {
    return jsonResponse({ ok: true, data: sheetToObjects(ss.getSheetByName("Admins")) });
  }
  return jsonResponse({ ok: false, error: "Unknown action" });
}

function doPost(e) {
  const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  const action = body.action;
  const payload = body.payload || {};
  const ss = getOrCreateSpreadsheet();

  if (action === "upsertBooking") {
    const sheet = ss.getSheetByName("Bookings");
    const saved = upsertRow(sheet, payload.id, payload);
    return jsonResponse({ ok: true, data: saved });
  }
  if (action === "deleteBooking") {
    const sheet = ss.getSheetByName("Bookings");
    return jsonResponse({ ok: deleteRowById(sheet, payload.id) });
  }
  if (action === "upsertRoom") {
    const sheet = ss.getSheetByName("Rooms");
    const saved = upsertRow(sheet, payload.id, payload);
    return jsonResponse({ ok: true, data: saved });
  }
  if (action === "deleteRoom") {
    const sheet = ss.getSheetByName("Rooms");
    return jsonResponse({ ok: deleteRowById(sheet, payload.id) });
  }
  if (action === "saveSettings") {
    const sheet = ss.getSheetByName("Settings");
    const saved = upsertRow(sheet, payload.id || "default-settings", payload);
    return jsonResponse({ ok: true, data: saved });
  }
  if (action === "appendAuditLog") {
    const sheet = ss.getSheetByName("AuditLogs");
    const saved = upsertRow(sheet, payload.id, payload);
    return jsonResponse({ ok: true, data: saved });
  }
  if (action === "upsertAdmin") {
    const sheet = ss.getSheetByName("Admins");
    const saved = upsertRow(sheet, payload.id, payload);
    return jsonResponse({ ok: true, data: saved });
  }
  if (action === "uploadFile") {
    const folder = getOrCreateDriveFolder();
    const bytes = Utilities.base64Decode(payload.base64);
    const blob = Utilities.newBlob(bytes, payload.mimeType || "image/png", payload.fileName || "upload.png");
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    const directUrl = "https://drive.google.com/uc?export=view&id=" + file.getId();
    return jsonResponse({ ok: true, url: directUrl, fileId: file.getId() });
  }

  return jsonResponse({ ok: false, error: "Unknown action" });
}
