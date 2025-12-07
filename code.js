/**
 * Main entry point for HTTP POST requests.
 * Routes requests to appropriate handler functions based on the 'fname' parameter.
 * 
 * @param {Object} request - The HTTP request object
 * @returns {TextOutput} JSON response
 */
function doPost(request = {}) {
  const { postData: { contents } = {} } = request;
  const { info = {} } = JSON.parse(contents);
  const { fname = {} } = JSON.parse(contents);

  const response = {
    error: `Calling function: ${fname}`,
    info: info,
  };

  // Function router - selects the appropriate function to execute
  var output = JSON.stringify(response);

  if (fname == "getHoja")
    output = JSON.stringify(getHoja(info.libro, info.hoja));
  if (fname == "getSAP") 
    output = JSON.stringify(getSAP(info.libro, info.hoja));
  if (fname == "getDB") 
    output = JSON.stringify(getDB(info.libro, info.hoja));
  if (fname == "addMap")
    output = JSON.stringify(addMap(info.libro, info.hoja, info.map));
  if (fname == "addListMapDB")
    output = JSON.stringify(addListMapDB(info.libro, info.hoja, info.listMap));
  if (fname == "updateMap")
    output = JSON.stringify(updateMap(info.libro, info.hoja, info.map));
  if (fname == "updateMapDB")
    output = JSON.stringify(updateMapDB(info.libro, info.hoja, info.map));
  if (fname == "updateListMapDB")
    output = JSON.stringify(
      updateListMapDB(info.libro, info.hoja, info.listMap)
    );
  if (fname == "upload")
    output = JSON.stringify(
      upload(info.libro, info.folder, info.data, info.name, info.type)
    );
  if (fname == "lastNumberReg")
    output = JSON.stringify(lastNumberReg(info.libro, info.hoja));
  if (fname == "sendMail") 
    output = JSON.stringify(sendMail(info.data));
  if (fname == "deleteById") {
    output = JSON.stringify(deleteById(info.libro, info.hoja, info.listMap));
  }
  if (fname == "getWbes") {
    output = JSON.stringify(getWbes(info.ids));
  }
  if (fname == "addPreorden") {
    output = JSON.stringify(addPreorden(info.libro, info.hoja, info.listMap));
  }
  if (fname == "sendMailPM") {
    output = JSON.stringify(
      sendMailPM(
        info.datos,
        info.preorden,
        info.remitente,
        info.e4e,
        info.descripcion,
        info.destinatarios,
        info.cc,
        info.nota
      )
    );
  }
  if (fname == "sendMailGestor") {
    output = JSON.stringify(
      sendMailGestor(
        info.datos,
        info.preorden,
        info.remitente,
        info.e4e,
        info.descripcion,
        info.destinatarios,
        info.cc,
        info.nota
      )
    );
  }

  return ContentService.createTextOutput(output).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Get sheet data as a list of maps (objects)
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @returns {Array<Object>} List of row objects
 */
function getHoja(libro, hoja) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.toListMap;
}

/**
 * Get SAP data from a sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @returns {Array<Object>} List of row objects
 */
function getSAP(libro, hoja) {
  const id = router.obtenerIdSAPLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.toListMap;
}

/**
 * Get database data from a sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @returns {Array<Object>} List of row objects
 */
function getDB(libro, hoja) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.toListMap;
}

/**
 * Add a single record to a sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @param {Object} map - The data to add
 * @returns {string} Result message
 */
function addMap(libro, hoja, map) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.addMap(map);
}

/**
 * Add multiple records to a database sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @param {Array<Object>} listMap - The list of records to add
 * @returns {string} Result message
 */
function addListMapDB(libro, hoja, listMap) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.addListMapPed(listMap, hoja);
}

/**
 * Update a single record in a sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @param {Object} map - The data to update
 * @returns {string} Result message
 */
function updateMap(libro, hoja, map) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.updateMap(map);
}

/**
 * Update a single record in a database sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @param {Object} map - The data to update
 * @returns {string} Result message
 */
function updateMapDB(libro, hoja, map) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.updateMap(map);
}

/**
 * Update multiple records in a database sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @param {Array<Object>} listMap - The list of records to update
 * @returns {string} Result message
 */
function updateListMapDB(libro, hoja, listMap) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.updateListMap(listMap);
}

/**
 * Upload a file to Google Drive
 * @param {string} libro - The book/workbook identifier
 * @param {string} folder - The folder type (e.g., "ingresado", "entregado")
 * @param {string} data - Base64 encoded file data
 * @param {string} name - File name
 * @param {string} type - MIME type
 * @returns {string} URL of the uploaded file
 */
function upload(libro, folder = "ingresado", data, name, type) {
  const folderId = router.obtenerIdFolder(libro, folder);
  const driveObj = new DriveObj();
  return driveObj.uploadFile(data, name, type, folderId);
}

/**
 * Get the last registration number from a sheet
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @returns {string} The next available registration number
 */
function lastNumberReg(libro, hoja) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.lastNumberPed;
}

/**
 * Delete records by ID
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @param {Array<Object>} listMap - List of records with IDs to delete
 * @returns {string} Result message
 */
function deleteById(libro, hoja, listMap) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.deleteById(listMap);
}

/**
 * Get WBE (Work Breakdown Element) data for multiple IDs
 * @param {Array<string>} ids - List of IDs to search for
 * @returns {Array<Object>} List of matching WBE records
 */
function getWbes(ids) {
  let wbes = [];
  let years = ids.map((id) => id.substring(0, 4));
  let uniqueYears = [...new Set(years)];
  for (const year of uniqueYears) {
    let id = router.obtenerIdLibro(`f${year}`);
    let hojaObj = new HojaObj(id, "reg");
    let idsyear = ids.filter((id) => id.substring(0, 4) == year);
    let listMap = hojaObj.toListMap;
    let wbesyear = listMap.filter((map) => idsyear.includes(map.id.toString()));
    wbes = wbes.concat(wbesyear);
  }
  return wbes;
}

/**
 * Add or update preorder records
 * @param {string} libro - The book/workbook identifier
 * @param {string} hoja - The sheet name
 * @param {Array<Object>} listMap - List of preorder data
 * @returns {string} Result message
 */
function addPreorden(libro, hoja, listMap) {
  const id = router.obtenerIdLibro(libro);
  const hojaObj = new HojaObj(id, hoja);
  return hojaObj.Update.mapsAndNew(listMap);
}
