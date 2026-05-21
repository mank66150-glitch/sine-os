// Sine OS Desktop Application

let windowCount = 0;
const openWindows = {};
let focusedWindowId = null;

// Proxy configurations
const PROXIES = {
    'none': { name: 'Direct (No Proxy)', url: '' },
    'corsproxy': { name: 'CORS Proxy', url: 'https://cors-anywhere.herokuapp.com/' },
    'allorigins': { name: 'AllOrigins', url: 'https://api.allorigins.win/get?url=' },
    'textproxy': { name: 'TextProxy', url: 'https://textproxy.io/?url=' },
    'thingproxy': { name: 'ThingProxy', url: 'https://thingproxy.freehostia.com/fetch/' },
    'privacyproxy': { name: 'Privacy Proxy', url: 'https://www.privacy.com.au/proxy.php?q=' },
    'anonymouse': { name: 'Anonymouse', url: 'http://anonymouse.org/cgi-bin/anon-www.cgi/' },
};

let selectedProxy = 'none';

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('userDisplay').textContent = currentUser;
    document.getElementById('loggedUserDisplay').textContent = currentUser;
    updateTime();
    setInterval(updateTime, 1000);
});

// Update time in taskbar
function updateTime() {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    document.getElementById('time').textContent = time;
}

// Open Start Menu
function openStartMenu() {
    const menu = document.getElementById('startMenu');
    menu.style.display = menu.style.display === 'none' ? 'flex' : 'none';
}

// Toggle Settings
function toggleSettings() {
    const settingsWindow = document.getElementById('settingsWindow');
    if (settingsWindow.style.display === 'none') {
        settingsWindow.style.display = 'block';
        focusWindow('settingsWindow');
    } else {
        settingsWindow.style.display = 'none';
    }
}

// Close Start Menu when clicking outside
document.addEventListener('click', (e) => {
    const startMenu = document.getElementById('startMenu');
    const startBtn = document.querySelector('.start-button');
    if (!startMenu.contains(e.target) && !startBtn.contains(e.target)) {
        startMenu.style.display = 'none';
    }
});

// Open App
function openApp(appName) {
    document.getElementById('startMenu').style.display = 'none';
    
    switch(appName) {
        case 'browser':
            openBrowser();
            break;
        case 'notepad':
            openNotepad();
            break;
        case 'camera':
            openCamera();
            break;
        case 'fileExplorer':
            openFileExplorer();
            break;
    }
}

// Create Window
function createWindow(title, content, width = 600, height = 400) {
    windowCount++;
    const windowId = `window-${windowCount}`;
    
    const windowEl = document.createElement('div');
    windowEl.className = 'window';
    windowEl.id = windowId;
    windowEl.innerHTML = `
        <div class="window-header">
            <div class="window-title">${title}</div>
            <div class="window-controls">
                <button class="window-btn" onclick="minimizeWindow('${windowId}')">−</button>
                <button class="window-btn" onclick="maximizeWindow('${windowId}')">□</button>
                <button class="window-btn" onclick="closeWindow('${windowId}')">✕</button>
            </div>
        </div>
        <div class="window-content">${content}</div>
    `;
    
    windowEl.style.width = width + 'px';
    windowEl.style.height = height + 'px';
    windowEl.style.left = Math.random() * (window.innerWidth - width) + 'px';
    windowEl.style.top = (Math.random() * (window.innerHeight - 100) + 50) + 'px';
    
    document.getElementById('windowsContainer').appendChild(windowEl);
    openWindows[windowId] = { element: windowEl, minimized: false, maximized: false };
    
    makeWindowDraggable(windowId);
    focusWindow(windowId);
    
    return windowId;
}

// Make window draggable
function makeWindowDraggable(windowId) {
    const windowEl = document.getElementById(windowId);
    const header = windowEl.querySelector('.window-header');
    let offsetX = 0, offsetY = 0, mouseX = 0, mouseY = 0;
    
    header.addEventListener('mousedown', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        offsetX = windowEl.offsetLeft - e.clientX;
        offsetY = windowEl.offsetTop - e.clientY;
        
        function moveWindow(e) {
            windowEl.style.left = (e.clientX + offsetX) + 'px';
            windowEl.style.top = (e.clientY + offsetY) + 'px';
        }
        
        function stopMove() {
            document.removeEventListener('mousemove', moveWindow);
            document.removeEventListener('mouseup', stopMove);
        }
        
        document.addEventListener('mousemove', moveWindow);
        document.addEventListener('mouseup', stopMove);
    });
    
    windowEl.addEventListener('mousedown', () => focusWindow(windowId));
}

// Focus window
function focusWindow(windowId) {
    if (focusedWindowId) {
        document.getElementById(focusedWindowId).classList.remove('focused');
    }
    const windowEl = document.getElementById(windowId);
    windowEl.classList.add('focused');
    windowEl.style.zIndex = 100 + windowCount;
    focusedWindowId = windowId;
}

// Minimize window
function minimizeWindow(windowId) {
    const windowData = openWindows[windowId];
    windowData.minimized = !windowData.minimized;
    windowData.element.style.display = windowData.minimized ? 'none' : 'block';
}

// Maximize window
function maximizeWindow(windowId) {
    const windowEl = document.getElementById(windowId);
    const windowData = openWindows[windowId];
    
    if (!windowData.maximized) {
        windowData.originalStyle = {
            width: windowEl.style.width,
            height: windowEl.style.height,
            left: windowEl.style.left,
            top: windowEl.style.top
        };
        windowEl.style.width = (window.innerWidth - 4) + 'px';
        windowEl.style.height = (window.innerHeight - 52) + 'px';
        windowEl.style.left = '2px';
        windowEl.style.top = '2px';
        windowData.maximized = true;
    } else {
        windowEl.style.width = windowData.originalStyle.width;
        windowEl.style.height = windowData.originalStyle.height;
        windowEl.style.left = windowData.originalStyle.left;
        windowEl.style.top = windowData.originalStyle.top;
        windowData.maximized = false;
    }
}

// Close window
function closeWindow(windowId) {
    const windowEl = document.getElementById(windowId);
    windowEl.remove();
    delete openWindows[windowId];
}

// Browser App
function openBrowser() {
    const proxyOptions = Object.entries(PROXIES).map(([key, proxy]) => 
        `<option value="${key}">${proxy.name}</option>`
    ).join('');
    
    const content = `
        <div class="browser-controls">
            <button class="browser-btn" onclick="browserBack()">← Back</button>
            <button class="browser-btn" onclick="browserForward()">Forward →</button>
            <button class="browser-btn" onclick="browserRefresh()">↻ Refresh</button>
            <select class="proxy-select" id="proxySelect" onchange="changeProxy()">
                ${proxyOptions}
            </select>
        </div>
        <input type="text" class="address-bar" id="addressBar" placeholder="Enter URL (e.g., google.com)" onkeypress="handleBrowserKeypress(event)">
        <div class="browser-loading" id="browserLoading" style="display: none; padding: 20px; text-align: center; color: #0078d4;">
            Loading through proxy...
        </div>
        <div class="browser-content" id="browserContent"></div>
    `;
    createWindow('Browser', content, 800, 600);
}

function changeProxy() {
    const select = document.getElementById('proxySelect');
    if (select) {
        selectedProxy = select.value;
        localStorage.setItem('selectedProxy', selectedProxy);
    }
}

function handleBrowserKeypress(e) {
    if (e.key === 'Enter') {
        browserNavigate();
    }
}

function browserNavigate() {
    const url = document.getElementById('addressBar').value;
    if (!url) return;
    
    let finalUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        finalUrl = 'https://' + url;
    }
    
    const proxy = PROXIES[selectedProxy];
    const loading = document.getElementById('browserLoading');
    const content = document.getElementById('browserContent');
    
    // Show loading
    if (loading) loading.style.display = 'block';
    if (content) content.innerHTML = '';
    
    // If using AllOrigins, use their JSON format
    if (selectedProxy === 'allorigins') {
        fetch(proxy.url + encodeURIComponent(finalUrl))
            .then(res => res.json())
            .then(data => {
                if (loading) loading.style.display = 'none';
                if (content) content.innerHTML = data.contents;
            })
            .catch(err => {
                if (loading) loading.style.display = 'none';
                if (content) content.innerHTML = `<div style="padding: 20px; color: #ff6b6b;">Error loading through proxy: ${err.message}</div>`;
            });
    } else if (selectedProxy === 'none') {
        // Direct access
        if (loading) loading.style.display = 'none';
        if (content) content.innerHTML = `<iframe src="${finalUrl}" style="width:100%; height:100%; border:none;"></iframe>`;
    } else {
        // Other proxies
        const proxiedUrl = proxy.url + finalUrl;
        if (loading) loading.style.display = 'none';
        if (content) content.innerHTML = `<iframe src="${proxiedUrl}" style="width:100%; height:100%; border:none;"></iframe>`;
    }
}

function browserBack() {
    const iframe = document.querySelector('.browser-content iframe');
    if (iframe && iframe.contentWindow) {
        try {
            iframe.contentWindow.history.back();
        } catch (e) {
            console.log('Cannot access iframe history');
        }
    }
}

function browserForward() {
    const iframe = document.querySelector('.browser-content iframe');
    if (iframe && iframe.contentWindow) {
        try {
            iframe.contentWindow.history.forward();
        } catch (e) {
            console.log('Cannot access iframe history');
        }
    }
}

function browserRefresh() {
    const iframe = document.querySelector('.browser-content iframe');
    if (iframe) {
        iframe.src = iframe.src;
    }
}

// Notepad App
function openNotepad() {
    const content = `
        <textarea class="notepad-textarea" id="notepadText" placeholder="Start typing..."></textarea>
        <div class="notepad-buttons">
            <button class="notepad-btn" onclick="saveNotepad()">💾 Save</button>
            <button class="notepad-btn" onclick="clearNotepad()">🗑️ Clear</button>
        </div>
    `;
    createWindow('Notepad', content, 700, 500);
}

function saveNotepad() {
    const text = document.getElementById('notepadText').value;
    const timestamp = new Date().toLocaleString('en-US');
    const filename = `notepad-${timestamp.replace(/[\\/:|*?"<>]/g, '-')}.txt`;
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
}

function clearNotepad() {
    if (confirm('Clear all text?')) {
        document.getElementById('notepadText').value = '';
    }
}

// Camera App
function openCamera() {
    const content = `
        <video class="camera-video" id="cameraVideo"></video>
        <div class="camera-controls">
            <button class="camera-btn" onclick="startCamera()">📷 Start Camera</button>
            <button class="camera-btn" onclick="takePhoto()">📸 Take Photo</button>
            <button class="camera-btn" onclick="stopCamera()">⏹️ Stop</button>
        </div>
    `;
    createWindow('Camera', content, 600, 550);
}

let cameraStream = null;

function startCamera() {
    const video = document.getElementById('cameraVideo');
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            cameraStream = stream;
            video.srcObject = stream;
            video.play();
        })
        .catch(err => alert('Camera access denied: ' + err.message));
}

function takePhoto() {
    const video = document.getElementById('cameraVideo');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    
    const timestamp = new Date().toLocaleString('en-US').replace(/[\\/:|*?"<>]/g, '-');
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = `photo-${timestamp}.png`;
    link.click();
}

function stopCamera() {
    const video = document.getElementById('cameraVideo');
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        video.srcObject = null;
        cameraStream = null;
    }
}

// File Explorer
function openFileExplorer() {
    const content = `
        <button class="upload-btn" onclick="triggerFileUpload()">📤 Upload File</button>
        <input type="file" id="fileInput" onchange="handleFileUpload(event)">
        <div class="file-explorer-container">
            <div class="file-sidebar">
                <div class="file-item-nav" onclick="showStoredFiles()">💾 My Files</div>
                <div class="file-item-nav" onclick="showDownloads()">📥 Downloads</div>
            </div>
            <div class="file-main">
                <div class="file-breadcrumb" id="fileBreadcrumb">My Files</div>
                <div class="file-list" id="fileList"></div>
            </div>
        </div>
    `;
    createWindow('File Explorer', content, 800, 600);
    showStoredFiles();
}

function triggerFileUpload() {
    document.getElementById('fileInput').click();
}

function handleFileUpload(event) {
    const files = event.target.files;
    if (files.length === 0) return;
    
    for (let file of files) {
        const reader = new FileReader();
        reader.onload = (e) => {
            let storedFiles = JSON.parse(localStorage.getItem('sineosfiles') || '[]');
            storedFiles.push({
                name: file.name,
                type: file.type,
                size: file.size,
                data: e.target.result,
                date: new Date().toLocaleString('en-US')
            });
            localStorage.setItem('sineosfiles', JSON.stringify(storedFiles));
        };
        reader.readAsDataURL(file);
    }
    
    event.target.value = '';
    showStoredFiles();
}

function showStoredFiles() {
    const storedFiles = JSON.parse(localStorage.getItem('sineosfiles') || '[]');
    const fileList = document.getElementById('fileList');
    document.getElementById('fileBreadcrumb').textContent = 'My Files';
    
    if (storedFiles.length === 0) {
        fileList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.5);">No files stored</p>';
        return;
    }
    
    fileList.innerHTML = storedFiles.map((file, index) => `
        <div class="file">
            <div class="file-icon">📄</div>
            <div class="file-name" title="${file.name}">${file.name}</div>
            <div style="font-size: 10px; color: rgba(255,255,255,0.5);">${(file.size / 1024).toFixed(2)} KB</div>
            <div style="width: 100%; display: flex; gap: 4px; margin-top: 4px;">
                <button onclick="downloadFile(${index})" style="flex:1; padding: 4px; background: rgba(76,175,80,0.3); border: 1px solid rgba(76,175,80,0.5); border-radius: 3px; color: #fff; cursor: pointer; font-size: 10px;">Download</button>
                <button onclick="deleteFile(${index})" style="flex:1; padding: 4px; background: rgba(255,68,68,0.3); border: 1px solid rgba(255,68,68,0.5); border-radius: 3px; color: #fff; cursor: pointer; font-size: 10px;">Delete</button>
            </div>
        </div>
    `).join('');
}

function showDownloads() {
    const fileList = document.getElementById('fileList');
    document.getElementById('fileBreadcrumb').textContent = 'Downloads';
    fileList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.5);">Downloads folder is empty</p>';
}

function downloadFile(index) {
    const storedFiles = JSON.parse(localStorage.getItem('sineosfiles') || '[]');
    const file = storedFiles[index];
    
    const link = document.createElement('a');
    link.href = file.data;
    link.download = file.name;
    link.click();
}

function deleteFile(index) {
    if (confirm('Delete this file?')) {
        let storedFiles = JSON.parse(localStorage.getItem('sineosfiles') || '[]');
        storedFiles.splice(index, 1);
        localStorage.setItem('sineosfiles', JSON.stringify(storedFiles));
        showStoredFiles();
    }
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}