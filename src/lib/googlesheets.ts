import * as XLSX from 'xlsx';

export interface FormattedMemberRow {
  itsId: string;
  name: string;
  status: string; // "HOF" or "Family Member"
  gender: string; // "Male" or "Female"
  type: string;   // "Adult" or "Child"
  mobileNumber: string; // Mobile for HOF, "—" for members
}

export interface FormattedFamilyGroup {
  hofName: string;
  hofItsId: string;
  mobileNumber: string;
  mauze?: string;
  transportMode?: string;
  niyazJaman?: string;
  niyazContribution?: string;
  members: FormattedMemberRow[];
}

export function formatThaalDisplay(contribution: string | undefined): { thaal: string; amount: any } {
  if (!contribution || contribution === "—") {
    return { thaal: "—", amount: "—" };
  }
  if (contribution === "Je Imkaan Thase") {
    return { thaal: "Je Imkaan Thase", amount: "Je Imkaan Thase" };
  }
  const num = Number(String(contribution).replace(/,/g, "").trim());
  if (isNaN(num) || num <= 0) {
    return { thaal: contribution, amount: contribution };
  }
  const thaalCount = num / 1200;
  const thaalLabel = Number.isInteger(thaalCount)
    ? `${thaalCount} Thaal`
    : `${thaalCount.toFixed(1)} Thaal`;
  return {
    thaal: thaalLabel,
    amount: num,
  };
}

export function buildFormattedSheetRows(eventName: string, familyGroups: FormattedFamilyGroup[]): any[][] {
  const NUM_COLS = 10;
  const rows: any[][] = [];

  rows.push(["KHOPOLI RELAY CENTRE", "", "", "", "", "", "", "", "", ""]);
  rows.push([eventName, "", "", "", "", "", "", "", "", ""]);
  rows.push(["", "", "", "", "", "", "", "", "", ""]);

  rows.push([
    "ITS",
    "Name",
    "Status",
    "Gender",
    "Phone No",
    "Mauze",
    "Mode of Transportation",
    "Will Have Niyaz",
    "Thaal",
    "Niyaz Contribution (₹)"
  ]);

  const seenItsSet = new Set<string>();

  familyGroups.forEach((family) => {
    family.members.forEach((member, memberIdx) => {
      const cleanIts = String(member.itsId).trim();
      if (cleanIts && seenItsSet.has(cleanIts)) {
        return;
      }
      if (cleanIts) seenItsSet.add(cleanIts);

      let thaalVal: any = "—";
      let contribVal: any = "—";

      if (memberIdx === 0 && family.niyazContribution) {
        const parsed = formatThaalDisplay(family.niyazContribution);
        thaalVal = parsed.thaal;
        contribVal = parsed.amount;
      }

      const genderDisplay = member.type === "Child" || member.gender === "Child" || member.gender === "Gair Baligh"
        ? "Gair Baligh"
        : `${member.gender} Adult`;

      rows.push([
        member.itsId,
        member.name,
        member.status,
        genderDisplay,
        member.mobileNumber,
        family.mauze || "—",
        family.transportMode || "—",
        family.niyazJaman || "—",
        thaalVal,
        contribVal
      ]);
    });
  });

  return rows.map((r) => {
    const row = [...r];
    while (row.length < NUM_COLS) row.push("");
    return row.slice(0, NUM_COLS);
  });
}

export function generateExcelBuffer(eventName: string, familyGroups: FormattedFamilyGroup[]): Buffer {
  const rows = buildFormattedSheetRows(eventName, familyGroups);
  const worksheet = XLSX.utils.aoa_to_sheet(rows);

  worksheet['!cols'] = [
    { wch: 14 }, // ITS
    { wch: 26 }, // Name
    { wch: 18 }, // Status
    { wch: 16 }, // Gender
    { wch: 16 }, // Phone No
    { wch: 16 }, // Mauze
    { wch: 18 }, // Mode of Transportation
    { wch: 18 }, // Will Have Niyaz
    { wch: 16 }, // Thaal
    { wch: 22 }  // Niyaz Contribution (₹)
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");

  return XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
}

export function generateCSVString(eventName: string, familyGroups: FormattedFamilyGroup[]): string {
  const rows = buildFormattedSheetRows(eventName, familyGroups);
  return rows.map(r => r.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(",")).join("\n");
}

/**
 * Live bulk sync to Google Sheets Webhook (Clears duplicates and rewrites formatted sheet)
 */
const FALLBACK_GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzj-KfHqSIIAkBrwYqRrh3GeA5qjqc9Kox8fKokIFqjeFzJkjez-dff53gH8A4DBAeR/exec";

export function getGoogleSheetWebhookUrl(): string {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (url && !url.includes("placeholder") && url.trim().length > 0) {
    return url.trim();
  }
  return FALLBACK_GOOGLE_SHEET_WEBHOOK_URL;
}

export async function syncFullStoreToGoogleSheet(data: {
  eventName: string;
  familyGroups: FormattedFamilyGroup[];
}) {
  const webhookUrl = getGoogleSheetWebhookUrl();
  if (!webhookUrl || webhookUrl.includes("placeholder")) {
    console.log("[Google Sheets Sync] Webhook URL not configured yet");
    return { success: true, synced: false, message: "Webhook URL not configured" };
  }

  try {
    const formattedRows = buildFormattedSheetRows(data.eventName, data.familyGroups);

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: "FULL_SYNC",
        eventName: data.eventName,
        tabName: data.eventName,
        familyGroups: data.familyGroups,
        rows: formattedRows,
      }),
      redirect: 'follow',
    });

    if (res.ok) {
      return { success: true, synced: true };
    } else {
      console.error("[Google Sheets Sync] Webhook failed:", res.status, res.statusText);
      return {
        success: false,
        synced: false,
        error: res.status === 403
          ? "Google 403 Forbidden: In Google Apps Script, click Deploy > New Deployment (Version: New version, Who has access: Anyone) to grant access."
          : `${res.status} ${res.statusText}`,
      };
    }
  } catch (err: any) {
    console.error("[Google Sheets Sync] Error sending to webhook:", err.message);
    return { success: false, synced: false, error: err.message };
  }
}

export async function syncToGoogleSheetWebhook(data: {
  eventName: string;
  family: FormattedFamilyGroup;
}) {
  const webhookUrl = getGoogleSheetWebhookUrl();
  if (!webhookUrl || webhookUrl.includes("placeholder")) {
    console.log("[Google Sheets Sync] Webhook URL not configured yet");
    return { success: true, synced: false, message: "Webhook URL not configured" };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: "SINGLE_FAMILY",
        eventName: data.eventName,
        tabName: data.eventName,
        family: data.family,
      }),
      redirect: 'follow',
    });

    if (res.ok) {
      return { success: true, synced: true };
    } else {
      console.error("[Google Sheets Sync] Webhook failed:", res.status, res.statusText);
      return { success: false, synced: false, error: `${res.status} ${res.statusText}` };
    }
  } catch (err: any) {
    console.error("[Google Sheets Sync] Error sending to webhook:", err.message);
    return { success: false, synced: false, error: err.message };
  }
}
