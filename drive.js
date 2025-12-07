/**
 * DriveObj class for handling Google Drive file operations.
 * Provides methods for uploading files to Google Drive folders.
 */
class DriveObj {
  constructor() {}

  /**
   * Upload a file to Google Drive
   * @param {string} data - Base64 encoded file data
   * @param {string} name - File name
   * @param {string} type - MIME type of the file
   * @param {string} folderId - Google Drive folder ID
   * @returns {string} URL of the uploaded file
   */
  uploadFile(data, name, type, folderId) {
    var datafile = Utilities.base64Decode(data);
    var blob = Utilities.newBlob(datafile, type, name);
    var folder = DriveApp.getFolderById(folderId);
    var newFile = folder.createFile(blob);
    newFile.setSharing(DriveApp.Access.ANYONE, DriveApp.Permission.EDIT);
    var url = newFile.getUrl();
    return url;
  }
}
