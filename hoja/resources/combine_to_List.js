/**
 * Utility functions for data transformation.
 * These functions help convert between different data formats.
 */

/**
 * Combine new values with old values based on headers
 * @param {Array<string>} headings - Sheet headers
 * @param {Object} newValue - New value as map
 * @param {Array<string>} oldValue - Old value as list (for performance)
 * @returns {Array<string>} Combined row as list
 */
function combineToList(headings, newValue, oldValue) {
  let list = [];
  let output = "";
  for (let title of headings) {
    var columnExists = newValue[title] !== undefined;
    if (columnExists) {
      output = newValue[title];
    } else {
      output = oldValue[headings.indexOf(title)];
    }
    list.push(output);
  }
  return list;
}

/**
 * Convert a map to a list based on headers
 * @param {Array<string>} headings - Sheet headers
 * @param {Object} newValue - Value as map
 * @returns {Array<string>} Row as list
 */
function toList(headings, newValue) {
  let newRow = [];
  for (let title of headings) {
    let columnExists = newValue[title] !== undefined;
    let value = columnExists ? newValue[title] : "";
    newRow.push(value);
  }
  return newRow;
}

/**
 * Filter a map based on headers
 * @param {Array<string>} headings - Sheet headers
 * @param {Object} newValue - Value as map
 * @returns {Object} Filtered map with only valid headers
 */
function toMap(headings, newValue) {
  let newMap = {};
  for (let title of headings) {
    let columnExists = newValue[title] !== undefined;
    let value = columnExists ? newValue[title] : "";
    newMap[title] = value;
  }
  return newMap;
}
