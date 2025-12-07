/**
 * Read class - Handles read operations on Google Sheets.
 * Provides methods to read data in various formats.
 */
class Read {
  constructor(id, hoja) {
    this.id = id;
    this.hoja = hoja;
    this.sheet = SpreadsheetApp.openById(this.id).getSheetByName(this.hoja);
  }

  /**
   * Get sheet data as list of maps (objects)
   * @returns {Array<Object>} List of row objects
   */
  get asMaps() {
    const data = this.sheet.getDataRange().getValues();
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
   * Get sheet data as 2D array of strings
   * @returns {Array<Array<string>>} 2D array of values
   */
  get asListStrings() {
    return this.sheet.getDataRange().getValues();
  }

  /**
   * Get sheet headers
   * @returns {Array<string>} Array of header names
   */
  get headings() {
    return this.sheet.getDataRange().getValues()[0];
  }
}
