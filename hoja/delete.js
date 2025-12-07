/**
 * Delete class - Handles delete operations on Google Sheets.
 * Provides methods to remove records from sheets.
 */
class Delete {
  constructor(id, hoja) {
    this.id = id;
    this.hoja = hoja;
    this.sheet = SpreadsheetApp.openById(this.id).getSheetByName(this.hoja);
    this.Read = new Read(id, hoja);
  }

  /**
   * Delete a record by E4E code
   * @param {Object} deleteValue - Object with E4E property
   * @returns {string} Result message
   */
  fromMapE4e(deleteValue) {
    let fichasAsLists = this.Read.asListStrings;
    let index = fichasAsLists.findIndex(
      (row) => row[0] === Number(deleteValue.e4e)
    );
    if (index === -1) {
      return `Value not found with ID: ${deleteValue.e4e}`;
    }
    this.sheet.deleteRow(index + 1);
    return "Value deleted successfully";
  }

  /**
   * Delete records by ID, E4E, circuit, and project combination
   * @param {Array<Object>} listMap - List of records to delete
   * @returns {string} Result message
   */
  IdE4eCto(listMap) {
    var respuestas = [];
    for (let i = 0; i < listMap.length; i++) {
      const map = listMap[i];
      let fichasasMaps = this.Read.asMaps;
      let index = fichasasMaps.findIndex(
        (row) =>
          Number(row.id) === Number(map.id) &&
          Number(row.e4e) === Number(map.e4e) &&
          row.circuito === map.circuito &&
          row.proyecto === map.proyecto
      );
      if (index === -1) {
        respuestas.push(
          `Value not found - project: ${map.proyecto}, id: ${map.id}, e4e: ${map.e4e}, circuit: ${map.circuito}`
        );
        continue;
      }
      this.sheet.deleteRow(index + 2);
      respuestas.push(
        `Deleted value - project: ${map.proyecto}, id: ${map.id}, e4e: ${map.e4e}, circuit: ${map.circuito}`
      );
    }
    return respuestas.join("; ");
  }
}
