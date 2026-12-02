import fs from 'node:fs';
import * as XLSX from 'xlsx';

// SheetJS ESM requires explicit Node filesystem integration.
XLSX.set_fs(fs);
export default XLSX;
