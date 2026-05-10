# 🔤 File Name Shortener

A web-based tool that shortens file names and allows you to organize them when downloading. Perfect for batch processing files with long descriptive names.

## ✨ Features

### 📝 Shortening Patterns

- **Initials**: Takes the first letter of each word
  - Example: `concrete_horror_1` → `ch1`
  
- **First 3 Letters**: Takes the first 3 letters from each word part
  - Example: `concrete_horror_1` → `conhor1`
  
- **Custom Pattern**: Specify which word positions to use
  - Example: Use indices `0,2` for `concrete_horror_1` → `ch`

### 📦 Download Options

- **Flat Structure**: All files placed in a single folder (ignores directory hierarchy)
- **Preserve Structure**: Keeps your original folder structure with shortened file names

### 🎯 Smart Features

- ✅ Drag & drop folder upload
- ✅ Select/deselect individual files
- ✅ "Select All" and "Deselect All" buttons
- ✅ Live preview of renamed files
- ✅ Real-time file count statistics
- ✅ Automatic duplicate name handling
- ✅ Works entirely in the browser (no server needed)

## 🚀 How to Use

### 1. **Upload Your Folder**
   - Click the upload area or drag & drop a folder
   - All files in the folder (and subfolders) will be imported

### 2. **Configure Options**
   - Choose a **Shortening Pattern** (Initials, First 3 Letters, or Custom)
   - Select a **Download Structure** (Flat or Preserve)

### 3. **Select Files**
   - Use checkboxes to select which files to rename
   - Use "Select All" / "Deselect All" buttons for quick selection
   - View the preview to see how names will be shortened

### 4. **Download**
   - Click "Download Renamed Files"
   - A ZIP file will be downloaded with your shortened files

### 5. **Extract & Use**
   - Extract the ZIP file to access your renamed files

## 🎨 UI/UX Highlights

- Beautiful gradient background
- Responsive design (works on mobile, tablet, desktop)
- Real-time preview updates
- Smooth animations and transitions
- File count statistics
- Dark-mode compatible

## 💻 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Gradients, grid layout, animations
- **JavaScript (Vanilla)**: No framework dependencies
- **JSZip**: For creating ZIP files
- **File API & Drag & Drop API**: For file handling

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Any modern browser with ES6 support

### What Gets Included
- ✅ All files (with extensions preserved)
- ✅ Files from all subdirectories
- ❌ Folder structures (unless "Preserve Structure" is selected)

## 🔒 Privacy & Security

- **100% Client-Side**: All processing happens in your browser
- **No Server Upload**: Your files never leave your computer
- **No Data Collection**: No tracking or analytics
- **Safe**: Open source and transparent

## 📋 File Name Shortening Examples

### Initials Pattern
```
concrete_horror_1_126x126.png → ch1.png
my_awesome_project_file_v2.txt → mapf.txt
document_scan_page_001.pdf → dsp0.pdf
```

### First 3 Letters Pattern
```
concrete_horror_1_126x126.png → conhor1.png
my_awesome_project_file_v2.txt → myaapr.txt
document_scan_page_001.pdf → docsca0.pdf
```

### Custom Pattern (e.g., 0,2)
```
concrete_horror_1_126x126.png → ch.png
my_awesome_project_file_v2.txt → mp.txt
document_scan_page_001.pdf → dp.pdf
```

## ⚙️ Configuration Options

### Shortening Patterns
| Pattern | Description | Example |
|---------|-------------|---------|
| Initials | First letter of each word | `ch1` |
| First 3 Letters | First 3 letters of each word | `conhor1` |
| Custom | Specific word indices (0-indexed) | `0,2,4` for positions 0, 2, 4 |

### Download Structures
| Structure | Behavior | Use Case |
|-----------|----------|----------|
| Flat | All files in one folder | Quick access, archive |
| Preserve | Original folder structure maintained | Organization, project hierarchy |

## 🐛 Known Limitations

- File name shortening uses word boundaries (underscore, hyphen, space)
- Duplicate shortened names are automatically numbered
- Maximum file size depends on browser memory (typically 2GB+)

## 🛠️ Installation

Simply open `index.html` in any modern web browser. No installation required!

```bash
# Option 1: Direct file open
# Right-click index.html → Open with → Your Browser

# Option 2: Local server (if you prefer)
python -m http.server 8000
# Then visit http://localhost:8000
```

## 📦 Files Included

- `index.html` - Main HTML structure
- `styles.css` - Styling and responsive design
- `script.js` - All functionality and logic
- `README.md` - This documentation

## 🤝 Contributing

Found a bug or have a suggestion? Feel free to open an issue!

## 📝 License

This project is open source and available for personal and commercial use.

## 🎉 Enjoy!

Start shortening your file names today! If you find this tool helpful, consider sharing it with others.

---

**Made with ❤️ for better file organization**