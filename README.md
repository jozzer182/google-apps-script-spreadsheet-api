# 📊 Google Apps Script Spreadsheet API

<p align="center">
  <img src="https://developers.google.com/apps-script/images/script_mark_transparent.png" alt="Google Apps Script Logo" width="100"/>
</p>

A powerful **Google Apps Script** project that provides a REST API interface for managing Google Sheets data. Built with **Google Clasp** for modern development workflow and version control.

## 🌟 Features

- **RESTful API**: HTTP POST endpoint for CRUD operations on Google Sheets
- **Modular Architecture**: Clean separation of concerns with dedicated modules for:
  - 📖 Reading data
  - ✏️ Creating records
  - 🔄 Updating records
  - 🗑️ Deleting records
- **Google Drive Integration**: Upload files directly to Google Drive folders
- **Email Notifications**: HTML-templated emails for reports and notifications
- **Cross-Reference Reports**: Automated data analysis and reporting
- **Auto-Generated IDs**: Automatic ID assignment for new records

## 🛠️ Technology Stack

| Technology | Description |
|------------|-------------|
| [Google Apps Script](https://developers.google.com/apps-script) | JavaScript-based platform for automating Google Workspace |
| [Google Clasp](https://github.com/google/clasp) | Command-line tool for local Apps Script development |
| [Google Sheets API](https://developers.google.com/sheets/api) | Programmatic access to Google Sheets |
| [Google Drive API](https://developers.google.com/drive/api) | File management in Google Drive |
| [Gmail API](https://developers.google.com/gmail/api) | Email sending capabilities |

## 📁 Project Structure

```
├── appsscript.json          # Apps Script manifest file
├── package.json             # Node.js configuration for clasp
├── code.js                  # Main entry point (doPost handler)
├── router.js                # Configuration router for spreadsheet IDs
├── drive.js                 # Google Drive file operations
├── calculated.js            # Business logic and reporting functions
├── test.js                  # Test utilities
├── hoja/                    # Sheet operations module
│   ├── hoja.js              # Main HojaObj class
│   ├── read.js              # Read operations
│   ├── create.js            # Create operations
│   ├── update.js            # Update operations
│   ├── delete.js            # Delete operations
│   └── resources/
│       └── combine_to_List.js  # Data transformation utilities
└── mail/                    # Email module
    ├── mail.js              # Summary email sender
    ├── mail_gestor.js       # Manager notification emails
    ├── mail_pm.js           # Project Manager emails
    └── template/            # HTML email templates
        ├── gestor_preorden.html
        ├── pm_preorden.html
        └── TemplateMailResumen.html
```

## 🚀 Getting Started

### Prerequisites

1. **Node.js** (v14 or higher)
2. **npm** or **yarn**
3. **Google Account** with access to Google Apps Script
4. **Google Clasp** CLI tool

### Installation

#### 1. Install Google Clasp globally

```bash
npm install -g @google/clasp
```

#### 2. Login to your Google account

```bash
clasp login
```

This will open a browser window for Google authentication.

#### 3. Clone this repository

```bash
git clone https://github.com/YOUR_USERNAME/google-apps-script-spreadsheet-api.git
cd google-apps-script-spreadsheet-api
```

#### 4. Install dependencies

```bash
npm install
```

#### 5. Create a new Apps Script project

```bash
clasp create --title "Spreadsheet API" --type webapp
```

This will generate a `.clasp.json` file linking to your Apps Script project.

#### 6. Configure your spreadsheet IDs

Edit `router.js` and replace the placeholder ID:

```javascript
this.id = "YOUR_MASTER_CONFIG_SPREADSHEET_ID_HERE";
```

#### 7. Push code to Google Apps Script

```bash
clasp push
```

Or use watch mode for development:

```bash
clasp push --watch
```

### Deployment

#### 1. Deploy as Web App

```bash
clasp deploy --description "v1.0.0 - Initial deployment"
```

#### 2. Get the deployment URL

```bash
clasp deployments
```

## 📖 API Documentation

### Endpoint

All requests are sent via HTTP POST to the deployed Web App URL.

### Request Format

```json
{
  "fname": "functionName",
  "info": {
    "libro": "WORKBOOK_ID",
    "hoja": "SHEET_NAME",
    // ... additional parameters
  }
}
```

### Available Functions

| Function | Description | Parameters |
|----------|-------------|------------|
| `getHoja` | Get sheet data as list of objects | `libro`, `hoja` |
| `getSAP` | Get SAP data from a sheet | `libro`, `hoja` |
| `getDB` | Get database sheet data | `libro`, `hoja` |
| `addMap` | Add a single record | `libro`, `hoja`, `map` |
| `addListMapDB` | Add multiple records | `libro`, `hoja`, `listMap` |
| `updateMap` | Update a single record | `libro`, `hoja`, `map` |
| `updateListMapDB` | Update multiple records | `libro`, `hoja`, `listMap` |
| `deleteById` | Delete records by ID | `libro`, `hoja`, `listMap` |
| `upload` | Upload file to Drive | `libro`, `folder`, `data`, `name`, `type` |
| `sendMailPM` | Send PM notification | `datos`, `preorden`, etc. |
| `sendMailGestor` | Send Manager notification | `datos`, `preorden`, etc. |

### Example: Reading Sheet Data

```javascript
// JavaScript/Node.js example
const response = await fetch('YOUR_WEBAPP_URL', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    fname: 'getHoja',
    info: {
      libro: 'MY_WORKBOOK',
      hoja: 'Sheet1'
    }
  })
});

const data = await response.json();
console.log(data);
```

### Example: Adding a Record

```javascript
const response = await fetch('YOUR_WEBAPP_URL', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    fname: 'addMap',
    info: {
      libro: 'MY_WORKBOOK',
      hoja: 'Sheet1',
      map: {
        name: 'John Doe',
        email: 'john@example.com',
        status: 'active'
      }
    }
  })
});
```

## 🔧 Development Workflow

### Using Clasp Commands

| Command | Description |
|---------|-------------|
| `clasp push` | Upload local files to Apps Script |
| `clasp pull` | Download Apps Script files locally |
| `clasp push --watch` | Auto-push on file changes |
| `clasp open` | Open project in Apps Script editor |
| `clasp deploy` | Create a new deployment |
| `clasp logs` | View execution logs |

### NPM Scripts

```bash
npm run push     # Push to Apps Script
npm run pull     # Pull from Apps Script
npm run watch    # Watch mode
npm run open     # Open in browser
npm run deploy   # Deploy web app
```

## 📝 Configuration

### Master Configuration Spreadsheet

Create a Google Sheet with the following structure:

| libro | id | id_sap | id_mov | id_ingresado | id_entregado | id_traslado | id_informe |
|-------|-----|--------|--------|--------------|--------------|-------------|------------|
| BD | sheet_id | sap_sheet_id | mov_sheet_id | folder_id | folder_id | folder_id | folder_id |

This allows you to manage multiple workbooks and their associated Drive folders from a single configuration sheet.

## 🔐 Security Considerations

- **Never commit `.clasp.json`** - It contains your project ID
- **Use environment-specific configurations** - Keep sensitive IDs in the master config spreadsheet
- **Set appropriate sharing permissions** - Limit access to your spreadsheets and folders
- **Deploy with appropriate access** - Choose "Anyone" only when necessary

## 📊 Architecture Overview

```
┌─────────────────┐     ┌──────────────┐     ┌─────────────────┐
│   HTTP Client   │────▶│   doPost()   │────▶│     Router      │
│   (Web App)     │     │   code.js    │     │   router.js     │
└─────────────────┘     └──────────────┘     └─────────────────┘
                                                      │
                               ┌──────────────────────┼──────────────────────┐
                               ▼                      ▼                      ▼
                        ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
                        │   HojaObj    │      │   DriveObj   │      │    Mail      │
                        │   hoja/*.js  │      │   drive.js   │      │   mail/*.js  │
                        └──────────────┘      └──────────────┘      └──────────────┘
                               │
            ┌──────────┬───────┼───────┬──────────┐
            ▼          ▼       ▼       ▼          ▼
       ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
       │  Read  │ │ Create │ │ Update │ │ Delete │
       └────────┘ └────────┘ └────────┘ └────────┘
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Clasp](https://github.com/google/clasp) - The CLI for Apps Script
- [Apps Script Types](https://www.npmjs.com/package/@types/google-apps-script) - TypeScript definitions

## 📚 Resources

- [Apps Script Best Practices](https://developers.google.com/apps-script/guides/support/best-practices)
- [Clasp GitHub Repository](https://github.com/google/clasp)
- [Google Workspace Developers](https://developers.google.com/workspace)

---

<p align="center">
  Made with ❤️ using Google Apps Script and Clasp
</p>
