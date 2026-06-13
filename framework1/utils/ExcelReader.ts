import * as XLSX from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';

/**
 * ExcelReader — reads the Walnut multi-block Excel export format.
 *
 * Sheet structure (Test Data sheet):
 *   Row N   : "Test Case ID" | TC_XXX
 *   Row N+1 : "Test Case Name" | ...
 *   Row N+2 : (empty)
 *   Row N+3 : "Dataset Name" | col2 | col3 ...  ← headers
 *   Row N+4+: "Test Data - TC_XXX" | val | val  ← data rows
 */
export class ExcelReader {
  private filePath: string;

  constructor(filePath?: string) {
    const defaultPath = process.env.TESTDATA_FILE ||
      'testdata/walnut-test-cases-selected-2026-06-12.xlsx';
    this.filePath = filePath || path.resolve(defaultPath);
  }

  /**
   * Read the multi-block "Test Data" sheet.
   * Returns ALL data rows across all blocks as flat array of key-value maps.
   */
  readMultiBlockSheet(sheetName: string = 'Test Data'): Record<string, string>[] {
    if (!fs.existsSync(this.filePath)) {
      console.warn(`[ExcelReader] File not found: ${this.filePath} — using defaults`);
      return [];
    }

    const workbook = XLSX.readFile(this.filePath);
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) {
      console.warn(`[ExcelReader] Sheet '${sheetName}' not found`);
      return [];
    }

    const rows: string[][] = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      defval: '',
      raw: false,
    }) as string[][];

    const result: Record<string, string>[] = [];
    let headers: string[] = [];

    for (const row of rows) {
      const firstCell = String(row[0] ?? '').trim();

      if (firstCell === 'Dataset Name') {
        headers = row.map((c) => String(c ?? '').trim());
        continue;
      }

      if (
        firstCell === '' ||
        firstCell === 'Test Case ID' ||
        firstCell === 'Test Case Name'
      ) {
        continue;
      }

      if (firstCell.startsWith('Test Data') && headers.length > 0) {
        const record: Record<string, string> = {};
        for (let i = 0; i < headers.length; i++) {
          record[headers[i]] = String(row[i] ?? '').trim();
        }
        result.push(record);
      }
    }

    return result;
  }

  /**
   * Get the first data row matching a given dataset name.
   */
  getByDatasetName(datasetName: string, sheetName = 'Test Data'): Record<string, string> {
    const rows = this.readMultiBlockSheet(sheetName);
    const found = rows.find(
      (r) => r['Dataset Name']?.toLowerCase() === datasetName.toLowerCase()
    );
    return found ?? {};
  }
}
