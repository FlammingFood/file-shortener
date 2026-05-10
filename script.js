// ========== Global Variables ==========
let uploadedFiles = [];
let selectedFiles = new Set();

// ========== Event Listeners ==========
document.getElementById('uploadArea').addEventListener('click', () => {
    document.getElementById('fileInput').click();
});

document.getElementById('uploadArea').addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.add('dragover');
});

document.getElementById('uploadArea').addEventListener('dragleave', () => {
    document.getElementById('uploadArea').classList.remove('dragover');
});

document.getElementById('uploadArea').addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('uploadArea').classList.remove('dragover');
    handleFolderUpload(e.dataTransfer.items);
});

document.getElementById('fileInput').addEventListener('change', (e) => {
    handleFolderUpload(e.target.files);
});

document.getElementById('shortenerType').addEventListener('change', (e) => {
    const customPattern = document.getElementById('customPattern');
    if (e.target.value === 'custom') {
        customPattern.style.display = 'block';
    } else {
        customPattern.style.display = 'none';
    }
    updatePreview();
});

document.getElementById('customPattern').addEventListener('input', updatePreview);
document.getElementById('downloadStructure').addEventListener('change', updatePreview);

// ========== File Upload Handling ==========
function handleFolderUpload(items) {
    uploadedFiles = [];
    selectedFiles.clear();
    
    const fileArray = Array.from(items);
    fileArray.forEach(file => {
        if (file.type !== '') { // Exclude folders
            uploadedFiles.push({
                file: file,
                path: file.webkitRelativePath || file.name
            });
            selectedFiles.add(uploadedFiles.length - 1);
        }
    });

    if (uploadedFiles.length === 0) {
        alert('No files found in the selected folder.');
        return;
    }

    renderUI();
    updateStats();
}

// ========== UI Rendering ==========
function renderUI() {
    const optionsSection = document.getElementById('optionsSection');
    const emptyState = document.getElementById('emptyState');
    
    if (uploadedFiles.length > 0) {
        optionsSection.style.display = 'block';
        emptyState.style.display = 'none';
        renderFileList();
        updatePreview();
    } else {
        optionsSection.style.display = 'none';
        emptyState.style.display = 'block';
    }
}

function renderFileList() {
    const fileListContainer = document.getElementById('fileList');
    fileListContainer.innerHTML = '';

    uploadedFiles.forEach((fileObj, index) => {
        const isSelected = selectedFiles.has(index);
        const fileName = fileObj.path.split('/').pop();
        const filePath = fileObj.path;

        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <input type="checkbox" id="file-${index}" ${isSelected ? 'checked' : ''} 
                   onchange="toggleFileSelection(${index})">
            <label for="file-${index}">
                <span class="file-icon">${getFileIcon(fileName)}</span>
                <div>
                    <div>${fileName}</div>
                    <div class="file-path">${filePath}</div>
                </div>
            </label>
        `;
        fileListContainer.appendChild(fileItem);
    });
}

// ========== File Selection ==========
function toggleFileSelection(index) {
    if (selectedFiles.has(index)) {
        selectedFiles.delete(index);
    } else {
        selectedFiles.add(index);
    }
    updateStats();
    updatePreview();
}

function selectAllFiles() {
    selectedFiles.clear();
    uploadedFiles.forEach((_, index) => selectedFiles.add(index));
    renderFileList();
    updateStats();
    updatePreview();
}

function deselectAllFiles() {
    selectedFiles.clear();
    renderFileList();
    updateStats();
    updatePreview();
}

// ========== Name Shortening Logic ==========
function shortenFileName(fileName) {
    // Split by common delimiters
    const nameParts = fileName.split(/[_\-\s]+/);
    const shortenerType = document.getElementById('shortenerType').value;
    let shortened = '';

    switch (shortenerType) {
        case 'initials':
            shortened = shortenByInitials(nameParts);
            break;
        case 'first-letters':
            shortened = shortenByFirstLetters(nameParts);
            break;
        case 'custom':
            shortened = shortenByCustomPattern(nameParts);
            break;
        default:
            shortened = shortenByInitials(nameParts);
    }

    return shortened;
}

function shortenByInitials(parts) {
    return parts.map(part => part.charAt(0).toLowerCase()).join('');
}

function shortenByFirstLetters(parts) {
    return parts.map(part => part.substring(0, 3).toLowerCase()).join('');
}

function shortenByCustomPattern(parts) {
    const patternStr = document.getElementById('customPattern').value;
    
    if (!patternStr.trim()) {
        return shortenByInitials(parts); // Fallback to initials
    }

    try {
        const indices = patternStr.split(',').map(i => parseInt(i.trim()));
        return indices
            .filter(i => i >= 0 && i < parts.length)
            .map(i => parts[i].charAt(0).toLowerCase())
            .join('');
    } catch (e) {
        return shortenByInitials(parts); // Fallback to initials on error
    }
}

// ========== Preview Update ==========
function updatePreview() {
    const previewList = document.getElementById('previewList');
    previewList.innerHTML = '';

    const selectedIndices = Array.from(selectedFiles).sort();
    
    if (selectedIndices.length === 0) {
        previewList.innerHTML = '<div style="text-align: center; color: var(--text-secondary);">No files selected</div>';
        return;
    }

    // Track shortened names to handle duplicates
    const shortenedNames = new Map();

    selectedIndices.forEach(index => {
        const fileObj = uploadedFiles[index];
        const fileName = fileObj.path.split('/').pop();
        const extension = fileName.includes('.') ? '.' + fileName.split('.').pop() : '';
        const nameWithoutExt = extension ? fileName.slice(0, -extension.length) : fileName;

        let shortened = shortenFileName(nameWithoutExt);

        // Handle duplicates by adding counter
        if (shortenedNames.has(shortened)) {
            shortenedNames.set(shortened, shortenedNames.get(shortened) + 1);
            shortened += shortenedNames.get(shortened);
        } else {
            shortenedNames.set(shortened, 0);
        }

        const finalName = shortened + extension;

        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item';
        previewItem.innerHTML = `
            <span class="preview-icon">${getFileIcon(fileName)}</span>
            <span class="preview-original">${fileName}</span>
            <span class="preview-arrow">→</span>
            <span class="preview-shortened">${finalName}</span>
        `;
        previewList.appendChild(previewItem);
    });
}

// ========== Statistics ==========
function updateStats() {
    document.getElementById('totalFiles').textContent = uploadedFiles.length;
    document.getElementById('selectedFiles').textContent = selectedFiles.size;
}

// ========== Download Functionality ==========
async function downloadFiles() {
    if (selectedFiles.size === 0) {
        alert('Please select at least one file to download.');
        return;
    }

    const downloadBtn = document.getElementById('downloadBtn');
    downloadBtn.disabled = true;
    downloadBtn.textContent = '⏳ Preparing download...';

    try {
        const zip = new JSZip();
        const downloadStructure = document.getElementById('downloadStructure').value;
        const shortenedNames = new Map();

        // Track all selected files
        const selectedIndices = Array.from(selectedFiles).sort();

        selectedIndices.forEach(index => {
            const fileObj = uploadedFiles[index];
            const fileName = fileObj.path.split('/').pop();
            const extension = fileName.includes('.') ? '.' + fileName.split('.').pop() : '';
            const nameWithoutExt = extension ? fileName.slice(0, -extension.length) : fileName;

            let shortened = shortenFileName(nameWithoutExt);

            // Handle duplicates
            if (shortenedNames.has(shortened)) {
                shortenedNames.set(shortened, shortenedNames.get(shortened) + 1);
                shortened += shortenedNames.get(shortened);
            } else {
                shortenedNames.set(shortened, 0);
            }

            const finalName = shortened + extension;

            // Read file
            const fileContent = fileObj.file;

            if (downloadStructure === 'flat') {
                // All files in root
                zip.file(finalName, fileContent);
            } else {
                // Preserve structure
                const dirPath = fileObj.path.split('/').slice(0, -1).join('/');
                const filePath = dirPath ? `${dirPath}/${finalName}` : finalName;
                zip.file(filePath, fileContent);
            }
        });

        // Generate ZIP and download
        const blob = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'shortened-files.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        downloadBtn.disabled = false;
        downloadBtn.textContent = '⬇️ Download Renamed Files';
    } catch (error) {
        console.error('Error creating ZIP:', error);
        alert('Error creating download. Please try again.');
        downloadBtn.disabled = false;
        downloadBtn.textContent = '⬇️ Download Renamed Files';
    }
}

// ========== Reset ==========
function resetAll() {
    uploadedFiles = [];
    selectedFiles.clear();
    document.getElementById('fileInput').value = '';
    document.getElementById('fileList').innerHTML = '';
    document.getElementById('previewList').innerHTML = '';
    document.getElementById('optionsSection').style.display = 'none';
    document.getElementById('emptyState').style.display = 'none';
    document.getElementById('uploadArea').style.display = 'block';
    document.getElementById('totalFiles').textContent = '0';
    document.getElementById('selectedFiles').textContent = '0';
}

// ========== Utility Functions ==========
function getFileIcon(fileName) {
    const ext = fileName.split('.').pop().toLowerCase();
    const iconMap = {
        'pdf': '📄',
        'doc': '📝', 'docx': '📝', 'txt': '📝',
        'xls': '📊', 'xlsx': '📊', 'csv': '📊',
        'jpg': '🖼️', 'jpeg': '🖼️', 'png': '🖼️', 'gif': '🖼️',
        'mp3': '🎵', 'mp4': '🎬', 'avi': '🎬',
        'zip': '📦', 'rar': '📦', '7z': '📦',
        'html': '🌐', 'js': '⚙️', 'css': '🎨',
        'py': '🐍', 'java': '☕', 'cpp': '⚙️'
    };
    return iconMap[ext] || '📄';
}

// Update pattern hint based on selection
document.getElementById('shortenerType').addEventListener('change', (e) => {
    const hint = document.getElementById('patternHint');
    switch (e.target.value) {
        case 'initials':
            hint.textContent = 'Takes first letter of each word';
            break;
        case 'first-letters':
            hint.textContent = 'Takes first 3 letters of each word';
            break;
        case 'custom':
            hint.textContent = 'Enter word indices: 0,2,4 (0-based indexing)';
            break;
    }
});