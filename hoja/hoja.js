/**
 * HojaObj (SheetObject) - Main class for spreadsheet operations.
 * Provides a comprehensive interface for CRUD operations on Google Sheets.
 */
class HojaObj {
  constructor(id, hoja) {
    this.id = id;
    this.hoja = hoja;
    this.Read = new Read(id, hoja);
    this.Update = new Update(id, hoja);
    this.Create = new Create(id, hoja);
    this.Delete = new Delete(id, hoja);
  }

  /**
   * Get or create the sheet
   * @returns {Sheet} Google Sheets sheet object
   */
  get sheet() {
    // Check if sheet exists
    if (SpreadsheetApp.openById(this.id).getSheetByName(this.hoja) == null) {
      // If not, create it
      SpreadsheetApp.openById(this.id).insertSheet(this.hoja);
    }
    return SpreadsheetApp.openById(this.id).getSheetByName(this.hoja);
  }

  /**
   * Convert sheet data to list of maps (objects)
   * @returns {Array<Object>} List of row objects with lowercase keys
   */
  get toListMap() {
    const data = SpreadsheetApp.openById(this.id)
      .getSheetByName(this.hoja)
      .getDataRange()
      .getValues();
    // Capture headers
    const headings = data[0];
    // Capture data without headers
    const listOfList = data.slice(1);
    // Create list
    const listMap = [];
    // Iterate through each row
    for (let i = 0; i < listOfList.length; i++) {
      let map = {};
      for (let j = 0; j < headings.length; j++) {
        map[headings[j].toString().toLowerCase()] = listOfList[i][j];
      }
      listMap.push(map);
    }
    return listMap;
  }

  /**
   * Get sheet data as list of lists
   * @returns {Array<Array>} 2D array of values
   */
  get toListList() {
    return SpreadsheetApp.openById(this.id)
      .getSheetByName(this.hoja)
      .getDataRange()
      .getValues();
  }

  /**
   * Convert a map to a row array based on sheet headers
   * @param {Object} map - Data object
   * @returns {Array} Row array ready to paste
   */
  toRowListFormat(map) {
    let rowHolder = [];
    let output = "";
    const headings = SpreadsheetApp.openById(this.id)
      .getSheetByName(this.hoja)
      .getDataRange()
      .getValues()[0];
    for (let i = 0; i < headings.length; i++) {
      const title = headings[i];
      output = map[title] !== undefined ? map[title] : "";
      rowHolder.push(output);
    }
    return rowHolder;
  }

  /**
   * Convert a map to a row array, preserving old values where new ones don't exist
   * @param {Object} map - New data object
   * @param {Object} oldMap - Existing data object
   * @returns {Array} Row array ready to paste
   */
  toRowListFormatUpdate(map, oldMap) {
    let rowHolder = [];
    let output = "";
    const headings = SpreadsheetApp.openById(this.id)
      .getSheetByName(this.hoja)
      .getDataRange()
      .getValues()[0];
    for (let i = 0; i < headings.length; i++) {
      const title = headings[i];
      output = map[title] !== undefined ? map[title] : oldMap[title];
      rowHolder.push(output);
    }
    return rowHolder;
  }

  /**
   * Set a single row in the sheet
   * @param {Array} list - Row data
   * @param {number} fila - Row number (1-indexed)
   */
  setRow(list, fila) {
    SpreadsheetApp.openById(this.id)
      .getSheetByName(this.hoja)
      .getRange(fila, 1, 1, list.length)
      .setValues([list]);
  }

  /**
   * Set multiple rows in the sheet
   * @param {Array<Array>} table - 2D array of values
   * @param {number} lastRow - Starting row number
   */
  setTable(table, lastRow) {
    SpreadsheetApp.openById(this.id)
      .getSheetByName(this.hoja)
      .getRange(lastRow + 1, 1, table.length, table[0].length)
      .setValues(table);
  }

  /**
   * Get the last row number with data
   * @returns {number} Last row number
   */
  get lastRow() {
    var sheet = SpreadsheetApp.openById(this.id).getSheetByName(this.hoja);
    return sheet.getLastRow();
  }

  /**
   * Get the last registration number
   * @returns {string} Next available registration number
   */
  get lastNumberReg() {
    var listMapSheet = this.toListMap;
    if (listMapSheet[listMapSheet.length - 1] == undefined) {
      // If first record, return default number
      return "COM80001";
    } else {
      var num = listMapSheet[listMapSheet.length - 1].id;
      var justNum = Number(num.substring(3));
      var newNum = justNum + 1;
      var newNumText = newNum.toString();
      return num.substring(0, num.length - newNumText.length) + newNumText;
    }
  }

  /**
   * Get the last ID as a number
   * @returns {number} Last ID number
   */
  get lastId() {
    var listMapSheet = this.toListMap;
    if (listMapSheet[listMapSheet.length - 1] == undefined) {
      return 80001;
    } else {
      var num = listMapSheet[listMapSheet.length - 1].id;
      return Number(num.substring(2));
    }
  }

  /**
   * Get the last order number
   * @returns {string} Next available order number
   */
  get lastNumberPed() {
    var listMapSheet = this.toListMap;
    if (listMapSheet[listMapSheet.length - 1] == undefined) {
      return "50001";
    } else {
      var num = listMapSheet[listMapSheet.length - 1].pedido;
      return `${Number(num) + 1}`;
    }
  }

  /**
   * Sort the sheet by the first column
   */
  sortList() {
    var sheet = SpreadsheetApp.openById(this.id).getSheetByName(this.hoja);
    try {
      sheet.getDataRange().createFilter();
    } catch {}
    sheet.getFilter().sort(1, true);
    sheet.getFilter().remove();
  }

  /**
   * Add a single record to the sheet
   * @param {Object} map - Data object to add
   * @returns {string} Result message
   */
  addMap(map) {
    this.sortList();
    var actualFila = this.lastRow + 1;
    var respuesta = "Record not added";
    map.id = this.lastNumberReg;
    var rowList = this.toRowListFormat(map);
    this.setRow(rowList, actualFila);
    respuesta = `Record added at row ${actualFila}`;
    return respuesta;
  }

  /**
   * Update a single record by ID
   * @param {Object} map - Data object with ID
   * @returns {string} Result message
   */
  updateMap(map) {
    var respuesta = "Record not updated";
    this.sortList();
    var actualListMap = this.toListMap;
    var j = 0;
    for (let i = 0; i < actualListMap.length; i++) {
      const actualMap = actualListMap[i];
      if (actualMap.id == map.id) {
        actualListMap[i] = this.toRowListFormatUpdate(map, actualMap);
        j++;
      } else {
        actualListMap[i] = this.toRowListFormat(actualMap);
      }
    }
    this.setTable(actualListMap, 1);
    respuesta = `Updated ${j} records`;
    return respuesta;
  }

  /**
   * Update multiple records, adding new ones if they don't exist
   * @param {Array<Object>} listMap - List of data objects
   * @returns {string} Result message
   */
  updateListMap(listMap) {
    var respuesta = "Records not updated";
    var respuestaNuevo = "No new records added";
    this.sortList();
    var actualListList = this.toListList;
    var newList = [];
    var k = 0;
    var k_prev = 0;

    for (let j = 0; j < listMap.length; j++) {
      const map = listMap[j];
      k_prev = k;
      for (let i = 0; i < actualListList.length; i++) {
        const actualList = actualListList[i];
        if (actualList[0] == map.id) {
          actualListList[i] = this.toRowListFormat(map);
          k++;
        }
      }
      if (k == k_prev) {
        newList.push(map);
      }
    }
    this.setTable(actualListList.slice(1), 1);
    if (newList.length > 0) {
      respuestaNuevo = this.addListMapPed(newList, this.hoja);
    }
    respuesta = `Updated ${k} records and ${respuestaNuevo}`;
    return respuesta;
  }

  /**
   * Add multiple records with auto-generated IDs
   * @param {Array<Object>} listMap - List of data objects
   * @param {string} hoja - Sheet name
   * @returns {string} Result message
   */
  addListMapPed(listMap, hoja) {
    this.sortList();
    var listMapSheet = this.toListMap;
    var num = listMapSheet[listMapSheet.length - 1].id;
    var sigla = num.substring(0, 2);
    var id = Number(num.substring(2));
    var ultimaFila = this.lastRow;
    let tableHolder = [];
    var i = 1;
    for (var mapData of listMap) {
      mapData["id"] = `${sigla}${id + i}`;
      var rowList = this.toRowListFormat(mapData);
      tableHolder.push(rowList);
      i++;
    }
    this.setTable(tableHolder, ultimaFila);
    return `Added ${tableHolder.length} records`;
  }

  /**
   * Set entire sheet content from a list of maps
   * @param {Array<Object>} listMap - List of data objects
   */
  setListMap(listMap) {
    const d = new Date();
    let date = d.toLocaleString("es-CO");
    var listList = listMap.map((e) => [...Object.values(e), date]);
    var titles = Object.keys(listMap[0]);
    listList.unshift(titles);
    listList[0][listList[0].length] = "updated";
    this.sheet.clear();
    this.sheet
      .getRange(1, 1, listList.length, listList[0].length)
      .setValues(listList);
  }

  /**
   * Delete records by ID
   * @param {Array<Object>} listMap - List of objects with IDs to delete
   * @returns {string} Result message
   */
  deleteById(listMap) {
    var respuestas = [];
    for (let i = 0; i < listMap.length; i++) {
      const map = listMap[i];
      let fichasasMaps = this.toListMap;
      let index = fichasasMaps.findIndex((row) => row.id === map.id);
      if (index === -1) {
        respuestas.push(`ID not found: ${map.id}`);
        continue;
      }
      this.sheet.deleteRow(index + 2);
      respuestas.push(`Deleted record with ID: ${map.id}`);
    }
    return respuestas.join("; ");
  }
}
