/**
 * Router class for managing spreadsheet IDs and folder mappings.
 * This class acts as a central configuration hub, reading spreadsheet IDs
 * from a master configuration sheet.
 * 
 * IMPORTANT: Replace the placeholder IDs with your actual Google Spreadsheet IDs.
 */
class Router {
  constructor() {
    // Master configuration spreadsheet ID - REPLACE WITH YOUR OWN
    this.id = "YOUR_MASTER_CONFIG_SPREADSHEET_ID_HERE";
    this.hoja = "hoja";
    this.hojaFolder = "folder";
  }

  /**
   * Get the configuration map for a specific workbook
   * @param {string} libro - The workbook identifier
   * @returns {Object} Configuration object with IDs
   */
  obtenerIDMap(libro) {
    const listMap = this.toMap(this.id, this.hoja);
    var mapResult;
    for (let i = 0; i < listMap.length; i++) {
      if (listMap[i].libro == libro) {
        mapResult = listMap[i];
      }
    }
    return mapResult;
  }

  /**
   * Get the spreadsheet ID for a workbook
   * @param {string} libro - The workbook identifier
   * @returns {string} Google Spreadsheet ID
   */
  obtenerIdLibro(libro) {
    return this.obtenerIDMap(libro).id;
  }

  /**
   * Get the SAP spreadsheet ID for a workbook
   * @param {string} libro - The workbook identifier
   * @returns {string} Google Spreadsheet ID for SAP data
   */
  obtenerIdSAPLibro(libro) {
    return this.obtenerIDMap(libro).id_sap;
  }

  /**
   * Get the database spreadsheet ID for a workbook
   * @param {string} libro - The workbook identifier
   * @returns {string} Google Spreadsheet ID for database
   */
  obtenerIdDBLibro(libro) {
    return this.obtenerIDMap(libro).id_mov;
  }

  /**
   * Get the folder ID for a specific folder type
   * @param {string} libro - The workbook identifier
   * @param {string} folder - Folder type (ingresado, entregado, traslado, informe)
   * @returns {string} Google Drive folder ID
   */
  obtenerIdFolder(libro, folder) {
    if (folder == "ingresado") return this.obtenerIDMap(libro).id_ingresado;
    if (folder == "entregado") return this.obtenerIDMap(libro).id_entregado;
    if (folder == "traslado") return this.obtenerIDMap(libro).id_traslado;
    if (folder == "informe") return this.obtenerIDMap(libro).id_informe;
    return this.obtenerIDMap(libro).id_ingresado;
  }

  /**
   * Convert spreadsheet data to list of maps (objects)
   * @param {string} id - Google Spreadsheet ID
   * @param {string} hoja - Sheet name
   * @returns {Array<Object>} List of row objects
   */
  toMap(id, hoja) {
    const data = SpreadsheetApp.openById(id)
      .getSheetByName(hoja)
      .getDataRange()
      .getValues();
    // Capture headers
    const headings = data[0];
    // Capture data without headers
    const listOfList = data.slice(1);
    // Create list
    const listMap = [];
    // Iterate through each data row
    for (let i = 0; i < listOfList.length; i++) {
      let map = {};
      for (let j = 0; j < headings.length; j++) {
        map[headings[j].toString().toLowerCase()] = listOfList[i][j];
      }
      listMap.push(map);
    }
    return listMap;
  }
}

// Create global router instance
const router = new Router();
