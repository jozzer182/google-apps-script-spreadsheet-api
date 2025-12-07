/**
 * Create class - Handles create operations on Google Sheets.
 * Provides methods to add new records to sheets.
 */
class Create {
  constructor(id, hoja) {
    this.id = id;
    this.hoja = hoja;
    this.sheet = SpreadsheetApp.openById(this.id).getSheetByName(this.hoja);
    this.Read = new Read(id, hoja);
  }

  /**
   * Add multiple records from a list of maps
   * @param {Array<Object>} newValues - New values as maps
   * @returns {Array<Object>} Filtered list of added records
   */
  fromListMap(newValues) {
    let headings = this.Read.headings;
    let newTable = [];
    let newListMap = [];
    for (let newValue of newValues) {
      let newRow = toList(headings, newValue);
      let newMap = toMap(headings, newValue);
      newTable.push(newRow);
      newListMap.push(newMap);
    }
    let lastRow = this.sheet.getLastRow();
    this.sheet
      .getRange(lastRow + 1, 1, newTable.length, newTable[0].length)
      .setValues(newTable);
    return newListMap;
  }

  /**
   * Add records with auto-generated IDs
   * @param {Array<Object>} newValues - New values as maps
   * @returns {Array<Array<string>>} Added rows as arrays
   */
  withIdForFicha(newValues) {
    let fichasAsLists = this.Read.asListStrings;
    let headings = fichasAsLists[0];
    let lenFichas = fichasAsLists.length;
    let lastRow = lenFichas + 1;
    let ids = fichasAsLists.slice(1).map((ficha) => ficha[0]);
    let maxId = Math.max(...ids);
    if (isNaN(maxId) || maxId === -Infinity) {
      let year = new Date().getFullYear();
      maxId = year * 10000; // Default numeric value
    }
    let preordenes = fichasAsLists.slice(1).map((ficha) => ficha[1]);
    let maxPreorden = Math.max(...preordenes);
    if (isNaN(maxPreorden) || maxPreorden === -Infinity) {
      maxPreorden = 3000;
    }
    maxPreorden++;
    let newTable = [];
    for (let newValue of newValues) {
      maxId++;
      if (!newValue.id) newValue.id = maxId;
      if (!newValue.preorden) newValue.preorden = maxPreorden;
      let newRow = toList(headings, newValue);
      newTable.push(newRow);
    }
    this.sheet
      .getRange(lastRow, 1, newTable.length, newTable[0].length)
      .setValues(newTable);
    return newTable;
  }
}
