/**
 * Update class - Handles update operations on Google Sheets.
 * Provides methods to modify existing records.
 */
class Update {
  constructor(id, hoja) {
    this.id = id;
    this.hoja = hoja;
    this.sheet = SpreadsheetApp.openById(this.id).getSheetByName(this.hoja);
    this.Read = new Read(id, hoja);
    this.Create = new Create(id, hoja);
  }

  /**
   * Update a single record by ID
   * @param {Object} newValue - New values with ID
   * @returns {string} Result message
   */
  mapById(newValue) {
    let fichasAsLists = this.Read.asListStrings;
    let headings = fichasAsLists[0];
    let lenFichas = fichasAsLists.length;
    let responseText = "Record not updated";
    for (let i = 0; i < lenFichas; i++) {
      let oldValue = fichasAsLists[i];
      let rowNumber = i + 1;
      let oldId = oldValue[0]; // Critical for ID-based updates
      let isSameId = oldId == newValue.id;
      if (isSameId) {
        let list = combineToList(headings, newValue, oldValue);
        this.sheet.getRange(rowNumber + ":" + rowNumber).setValues([list]);
        responseText = `Successfully modified record ${newValue.id}`;
        break;
      }
    }
    return responseText;
  }

  /**
   * Update multiple records by ID
   * @param {Array<Object>} newValues - List of new values with IDs
   * @returns {string} Result message
   */
  mapsById(newValues) {
    let fichasAsLists = this.Read.asListStrings;
    let headings = fichasAsLists[0];
    let lenFichas = fichasAsLists.length;
    let responseText = "";
    for (let newValue of newValues) {
      for (let i = 0; i < lenFichas; i++) {
        let oldValue = fichasAsLists[i];
        let rowNumber = i + 1;
        let oldId = oldValue[0];
        let isSameId = oldId == newValue.id;
        if (isSameId) {
          let list = combineToList(headings, newValue, oldValue);
          this.sheet.getRange(rowNumber + ":" + rowNumber).setValues([list]);
          responseText += `Successfully modified record ${newValue.id}\n`;
          break;
        }
      }
    }
    if (responseText == "") {
      responseText = "No records were updated";
    }
    return responseText;
  }

  /**
   * Update a single record by E4E code
   * @param {Object} newValue - New values with E4E
   * @returns {string} Result message
   */
  mapByE4e(newValue) {
    let hojaAsLists = this.Read.asListStrings;
    let headings = hojaAsLists[0];
    let lenHoja = hojaAsLists.length;
    let responseText = `Record not updated`;
    for (let i = 0; i < lenHoja; i++) {
      let oldValue = hojaAsLists[i];
      let rowNumber = i + 1;
      let oldE4e = oldValue[0];
      let oldE4eString = String(oldE4e);
      let newValueString = String(newValue.e4e);
      let isSameE4e = oldE4eString == newValueString;
      if (isSameE4e) {
        let list = combineToList(headings, newValue, oldValue);
        this.sheet.getRange(rowNumber + ":" + rowNumber).setValues([list]);
        responseText = `Successfully modified record ${newValue.e4e}`;
        break;
      }
    }
    return responseText;
  }

  /**
   * Update existing records and add new ones
   * @param {Array<Object>} listMap - List of records to update/add
   * @returns {string} Result message
   */
  mapsAndNew(listMap) {
    var respuesta = "Records not updated";
    var respuestaNuevo = "No new records added";
    var actualListList = this.Read.asListStrings;
    let headings = actualListList[0];
    var newList = [];
    var k = 0;
    var k_prev = 0;

    for (let j = 0; j < listMap.length; j++) {
      const newValue = listMap[j];
      k_prev = k;
      for (let i = 0; i < actualListList.length; i++) {
        const oldValue = actualListList[i];
        if (oldValue[0] == newValue.id) {
          actualListList[i] = combineToList(headings, newValue, oldValue);
          k++;
        }
      }
      if (k == k_prev) {
        newList.push(newValue);
      }
    }
    if (actualListList.length > 1) {
      let updateTable = actualListList.slice(1);
      this.sheet
        .getRange(1 + 1, 1, updateTable.length, updateTable[0].length)
        .setValues(updateTable);
    }
    if (newList.length > 0) {
      let responseTable = this.Create.withIdForFicha(newList);
      respuestaNuevo = `Added ${responseTable.length} records`;
    }
    respuesta = `Updated ${k} records and ${respuestaNuevo}`;
    return respuesta;
  }

  /**
   * Update existing records and add new ones (without requiring ID)
   * @param {Array<Object>} listMap - List of records to update/add
   * @returns {string} Result message
   */
  mapsAndNewNotId(listMap) {
    var respuesta = "Records not updated";
    var respuestaNuevo = "No new records added";
    var actualListList = this.Read.asListStrings;
    let headings = actualListList[0];
    var newList = [];
    var k = 0;
    var k_prev = 0;

    for (let j = 0; j < listMap.length; j++) {
      const newValue = listMap[j];
      k_prev = k;
      for (let i = 0; i < actualListList.length; i++) {
        const oldValue = actualListList[i];
        if (oldValue[0] !== "" && oldValue[0] == newValue.id) {
          actualListList[i] = combineToList(headings, newValue, oldValue);
          k++;
        }
      }
      if (k == k_prev) {
        newList.push(newValue);
      }
    }
    if (actualListList.length > 1) {
      let updateTable = actualListList.slice(1);
      this.sheet
        .getRange(1 + 1, 1, updateTable.length, updateTable[0].length)
        .setValues(updateTable);
    }
    if (newList.length > 0) {
      let responseTable = this.Create.fromListMap(newList);
      respuestaNuevo = `Added ${responseTable.length} records`;
    }
    respuesta = `Updated ${k} records and ${respuestaNuevo}`;
    return respuesta;
  }
}
