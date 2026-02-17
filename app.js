/**
 * Windows XP File Manager Simulation
 * 
 * INSTRUCTIONS FOR USER:
 * To add your own files:
 * 1. Place image files in the 'media/images' folder.
 * 2. Place audio files in the 'media/audio' folder.
 * 3. Update the 'fileSystem' object below with the filenames.
 */

// Configuration - USER EDIT HERE
const fileSystem = {
    images: [
        { name: "August 12, 2016", url: "media/images/img_5011.jpg", thumbnail: "media/images/img_5011.jpg" },
        { name: "October 27, 2016", url: "media/images/img_5018.jpg", thumbnail: "media/images/img_5018.jpg" },
        { name: "December 12, 2016", url: "media/images/download.png", thumbnail: "media/images/download.png" },
        { name: "September 4, 2017", url: "media/images/img_0239.jpeg", thumbnail: "media/images/img_0239.jpeg" },
        { name: "August 9, 2018", url: "media/images/download-1.png", thumbnail: "media/images/download-1.png" },
        { name: "November 26, 2019", url: "media/images/img_4979.jpeg", thumbnail: "media/images/img_4979.jpeg" },
        { name: "December 12, 2019 (1)", url: "media/images/img_4984.jpeg", thumbnail: "media/images/img_4984.jpeg" },
        { name: "December 12, 2019 (2)", url: "media/images/img_2254.jpg", thumbnail: "media/images/img_2254.jpg" },
        { name: "July 14, 2020", url: "media/images/download-2.png", thumbnail: "media/images/download-2.png" },
        { name: "October 21, 2020", url: "media/images/img_0245-1.png", thumbnail: "media/images/img_0245-1.png" },
        { name: "January 13, 2021", url: "media/images/f4f57e7f-ae63-435f-9834-4ec5245e7f3a.jpg", thumbnail: "media/images/f4f57e7f-ae63-435f-9834-4ec5245e7f3a.jpg" },
        { name: "September 1, 2021", url: "media/images/download-3.png", thumbnail: "media/images/download-3.png" },
        { name: "April 30, 2022", url: "media/images/230c7321-0c28-41dc-af31-2cac878f7dd7.jpg", thumbnail: "media/images/230c7321-0c28-41dc-af31-2cac878f7dd7.jpg" },
        { name: "September 5, 2022", url: "media/images/img_0955.jpg", thumbnail: "media/images/img_0955.jpg" },
        { name: "October 2, 2022", url: "media/images/img_1441.jpeg", thumbnail: "media/images/img_1441.jpeg" },
        { name: "November 8, 2022", url: "media/images/img_9192.jpg", thumbnail: "media/images/img_9192.jpg" },
        { name: "December 25, 2022", url: "media/images/img_2013.jpg", thumbnail: "media/images/img_2013.jpg" },
        { name: "February 16, 2023", url: "media/images/img_1933.jpg", thumbnail: "media/images/img_1933.jpg" },
        { name: "July 26, 2023", url: "media/images/img_0826.jpg", thumbnail: "media/images/img_0826.jpg" },
        { name: "August 9, 2023", url: "media/images/whatsapp-image-2026-02-17-at-12.24.46-pm.jpeg", thumbnail: "media/images/whatsapp-image-2026-02-17-at-12.24.46-pm.jpeg" },
        { name: "August 28, 2023", url: "media/images/img_0720-1.jpeg", thumbnail: "media/images/img_0720-1.jpeg" },
        { name: "November 9, 2023", url: "media/images/img_1146.jpeg", thumbnail: "media/images/img_1146.jpeg" },
        { name: "December 31, 2023", url: "media/images/img_2245.jpg", thumbnail: "media/images/img_2245.jpg" },
        { name: "May 29, 2024", url: "media/images/image1024x768.jpeg", thumbnail: "media/images/image1024x768.jpeg" },
        { name: "August 14, 2024", url: "media/images/ff08e51c-b287-485f-9701-073ebc2fa701.jpg", thumbnail: "media/images/ff08e51c-b287-485f-9701-073ebc2fa701.jpg" },
        { name: "September 16, 2024", url: "media/images/0a563056-db17-482a-a407-40efb9e95ef0.jpg", thumbnail: "media/images/0a563056-db17-482a-a407-40efb9e95ef0.jpg" },
        { name: "October 1, 2024", url: "media/images/f1-3.png", thumbnail: "media/images/f1-3.png" },
        { name: "October 2, 2024", url: "media/images/f2.png", thumbnail: "media/images/f2.png" },
        { name: "June 25, 2025", url: "media/images/8.3.jpeg", thumbnail: "media/images/8.3.jpeg" },
        { name: "January 30, 2026", url: "media/images/henry-kwapis-3-1.png", thumbnail: "media/images/henry-kwapis-3-1.png" },
    ],
    audio: [
        { name: "audio1", url: "media/audio/DHL (1).mp3" },
        { name: "audio2", url: "media/audio/WF_np.mp3" },
        { name: "audio3", url: "media/audio/christophe playing 2.m4a" },
        { name: "audio4", url: "media/audio/doYouLightUp.mp3" },
        { name: "audio5", url: "media/audio/magenta UNITY.mp3" },
        { name: "audio6", url: "media/audio/nights.mp3" },
        { name: "audio7", url: "media/audio/nightsv2.mp3" },
    ],
    captions: `August 12, 2016: 
October 27, 2016: 
December 12, 2016: bed side view
September 4, 2017: 
August 9, 2018: 
November 26, 2019: welding
December 12, 2019: guuummy bears
December 12, 2019: Far-East patches
July 14, 2020: 
October 21, 2020: 
January 13, 2021: lights-game
September 1, 2021: monoscope stock vector
April 30, 2022: 
September 5, 2022: VHS
October 2, 2022: 
November 8, 2022: abandoned Porsche 944 from the 80's
December 25, 2022: magenta unity
February 16, 2023: 
July 26, 2023: 
August 9, 2023: 
August 28, 2023: _>>!#@
November 9, 2023: Boris and Christophe last night
December 31, 2023: v2
May 29, 2024: 
August 14, 2024: DHL
September 16, 2024: 
October 1, 2024: wf
October 2, 2024: wf
June 25, 2025: 
January 30, 2026: `
};

// State
let contentLoaded = false;
let zIndexCounter = 100;
let dragOffset = { x: 0, y: 0 };
let isDragging = false;
let currentWindow = null;
let currentAudio = null;


// Initialization
document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM Loaded");
    randomizeIcons();
    makeIconsDraggable();
    updateClock();
    setInterval(updateClock, 1000);
    renderFiles();
});

function randomizeIcons() {
    const desktop = document.getElementById('desktop');
    const icons = Array.from(document.querySelectorAll('.desktop-icon'));
    if (!desktop || icons.length === 0) return;

    // Increased spacing: not too close, not too distant
    const gridWidth = 130;
    const gridHeight = 120;
    const paddingX = 40;
    const paddingY = 80; // More top padding to avoid "Files" logo area

    const rect = desktop.getBoundingClientRect();
    const dWidth = rect.width || window.innerWidth;
    const dHeight = (rect.height || window.innerHeight) - 60;

    const cols = Math.floor((dWidth - paddingX * 2) / gridWidth);
    const rows = Math.floor((dHeight - paddingY) / gridHeight);

    let positions = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const x = c * gridWidth + paddingX;
            const y = r * gridHeight + paddingY;

            // Protection Zone for "Files" logo (Top Center)
            const centerX = dWidth / 2;
            const logoSafeWidth = 150;
            const logoSafeHeight = 100;

            if (x > centerX - logoSafeWidth && x < centerX + logoSafeWidth && y < logoSafeHeight) {
                continue; // Skip this spot
            }

            positions.push({ x, y });
        }
    }

    // Shuffle positions
    for (let i = positions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [positions[i], positions[j]] = [positions[j], positions[i]];
    }

    icons.forEach((icon, index) => {
        if (positions[index]) {
            icon.style.left = positions[index].x + 'px';
            icon.style.top = positions[index].y + 'px';
        }
    });

    // Final check: if an icon is still somehow on top of another (due to dragging earlier)
    // they are now reset to these safe randomized grid spots.
}

// Check if already loaded (in case script runs late)
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(renderFiles, 1);
}

// Setup Taskbar Clock
if (document.getElementById('clock')) {
    // Clock is already handled by updateClock
}

// Function Definitions Global

// Shutdown Logic
function shutdownPC() {
    const overlay = document.createElement('div');
    overlay.id = 'shutdown-overlay';
    overlay.innerHTML = 'It is now safe to turn off your computer.';
    document.body.appendChild(overlay);

    /* Trigger fade in */
    setTimeout(() => {
        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'all';
    }, 100);
}

// Draggable Icons
function makeIconsDraggable() {
    const icons = document.querySelectorAll('.desktop-icon');
    icons.forEach(icon => {
        icon.onmousedown = function (event) {
            // Only left mouse button
            if (event.button !== 0) return;

            // Calculate shift
            let shiftX = event.clientX - icon.getBoundingClientRect().left;
            let shiftY = event.clientY - icon.getBoundingClientRect().top;

            icon.style.position = 'absolute';
            icon.style.zIndex = 1000;

            function moveAt(pageX, pageY) {
                icon.style.left = pageX - shiftX + 'px';
                icon.style.top = pageY - shiftY + 'px';
            }

            function onMouseMove(event) {
                moveAt(event.pageX, event.pageY);
            }

            // Move on mousemove
            document.addEventListener('mousemove', onMouseMove);

            // Stop on mouseup
            function onMouseUp() {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            }
            document.addEventListener('mouseup', onMouseUp);
        };

        icon.ondragstart = function () {
            return false;
        };
    });
}

// Clock
function updateClock() {
    const clock = document.querySelector('#clock');
    if (!clock) return;
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    clock.textContent = `${hours}:${minutes}${ampm.toLowerCase()}`;
}

// Start Menu Logic
function toggleStartMenu() {
    const menu = document.getElementById('start-menu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

// Close start menu when clicking outside
document.addEventListener('mousedown', (e) => {
    const menu = document.getElementById('start-menu');
    const startBtn = document.querySelector('.start-button');
    if (menu && !menu.classList.contains('hidden')) {
        if (!menu.contains(e.target) && !startBtn.contains(e.target)) {
            menu.classList.add('hidden');
        }
    }
});

// Window Management
function openWindow(id) {
    const win = document.getElementById(id);
    if (win) {
        win.style.display = 'flex';
        bringToFront(id);
        createTaskbarItem(id);

        // Special logic for Notepad
        if (id === 'notepad-window') {
            const textArea = document.getElementById('notepad-text');
            if (textArea) {
                textArea.value = fileSystem.captions;
            }
        }
    }
}

function closeWindow(id) {
    if (id === 'media-player-window') {
        stopMediaPlayer();
    }
    const win = document.getElementById(id);
    if (win) {
        win.style.display = 'none';
        removeTaskbarItem(id);
    }
}

function minimizeWindow(id) {
    const win = document.getElementById(id);
    if (win) {
        win.style.display = 'none';
        // Note: Taskbar item remains
    }
}

function bringToFront(id) {
    const win = document.getElementById(id);
    if (win) {
        zIndexCounter++;
        win.style.zIndex = zIndexCounter;
    }
}

// Taskbar Logic
function createTaskbarItem(id) {
    const taskArea = document.getElementById('task-area');
    // Check if exists
    const existing = document.getElementById(`task-${id}`);
    if (existing) return;

    const win = document.getElementById(id);
    const title = win.querySelector('.title-bar-text').innerText;

    const item = document.createElement('div');
    item.id = `task-${id}`;
    item.className = 'task-item';
    item.innerText = title;
    item.onclick = () => {
        if (win.style.display === 'none') {
            win.style.display = 'flex';
            bringToFront(id);
        } else {
            // If already focused, mimimize, else bring to front
            if (parseInt(win.style.zIndex) === zIndexCounter) {
                minimizeWindow(id);
            } else {
                bringToFront(id);
            }
        }
    };
    taskArea.appendChild(item);
}

function removeTaskbarItem(id) {
    const item = document.getElementById(`task-${id}`);
    if (item) item.remove();
}

// Dragging Logic
function startDrag(e, id) {
    if (e.target.closest('.control-btn')) return; // Don't drag if clicking buttons

    isDragging = true;
    currentWindow = document.getElementById(id);
    bringToFront(id);

    // Calculate offset
    const rect = currentWindow.getBoundingClientRect();
    dragOffset.x = e.clientX - rect.left;
    dragOffset.y = e.clientY - rect.top;

    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', stopDrag);
}

function onDrag(e) {
    if (!isDragging || !currentWindow) return;

    let x = e.clientX - dragOffset.x;
    let y = e.clientY - dragOffset.y;

    // Boundary checks (optional)
    if (y < 0) y = 0; // Don't go above screen

    currentWindow.style.left = `${x}px`;
    currentWindow.style.top = `${y}px`;
}

function stopDrag() {
    isDragging = false;
    currentWindow = null;
    document.removeEventListener('mousemove', onDrag);
    document.removeEventListener('mouseup', stopDrag);
}

// Content Rendering
function renderFiles() {
    // Render Images
    const imgContainer = document.getElementById('images-content');
    if (imgContainer) {
        imgContainer.innerHTML = '';

        // Add captions.txt manually to this folder
        const captionsFile = document.createElement('div');
        captionsFile.className = 'file-item';
        captionsFile.innerHTML = `
            <img src="https://win98icons.alexmeub.com/icons/png/notepad-1.png" alt="File">
            <div class="file-name">captions.txt</div>
        `;
        captionsFile.onclick = () => {
            openWindow('notepad-window');
            document.getElementById('notepad-text').value = fileSystem.captions;
            document.getElementById('notepad-window').querySelector('.title-bar-text').innerText = `captions.txt - Notepad`;
        };
        imgContainer.appendChild(captionsFile);

        fileSystem.images.forEach(img => {
            const el = document.createElement('div');
            el.className = 'file-item';
            el.innerHTML = `
                <img src="${img.thumbnail}" alt="${img.name}">
                <div class="file-name">${img.name}</div>
            `;
            el.onclick = () => openImageViewer(img.url);
            imgContainer.appendChild(el);
        });
    }

    // Render Audio
    const audioContainer = document.getElementById('audio-content');
    if (audioContainer) {
        audioContainer.innerHTML = '';
        fileSystem.audio.forEach(track => {
            const el = document.createElement('div');
            el.className = 'file-item';
            // Use a generic audio icon
            el.innerHTML = `
                <div class="audio-icon"></div> 
                <div class="file-name">${track.name}</div>
            `;
            el.onclick = () => openMediaPlayer(track);
            audioContainer.appendChild(el);
        });
    }
}

// Image Viewer
function openImageViewer(url) {
    const modal = document.getElementById('image-viewer-modal');
    const img = document.getElementById('viewer-img');
    img.src = url;
    modal.style.display = 'flex';
}

function closeImageViewer() {
    const modal = document.getElementById('image-viewer-modal');
    const img = document.getElementById('viewer-img');
    modal.style.display = 'none';
    img.src = '';
}

// Media Player
function openMediaPlayer(track) {
    let win = document.getElementById('media-player-window');
    if (!win) {
        // Create it dynamically if it doesn't exist (or just unhide it if in HTML)
        // Check HTML content first, see next step.
        // Assuming it exists in HTML now or I will add it.
        // For safe measure, I'll assume it's added to HTML.
    }

    // Check if it's Mega.nz
    if (track.url.includes('mega.nz')) {
        const confirmDownload = confirm(`This file (${track.name}) is hosted on Mega.nz and cannot be played directly.\nClick OK to open the download page.`);
        if (confirmDownload) {
            window.open(track.url, '_blank');
        }
        return;
    }

    openWindow('media-player-window');

    // Update Content
    const title = document.getElementById('media-player-title');
    if (title) title.innerText = track.name;

    const status = document.getElementById('now-playing-text');
    if (status) status.innerText = "Playing: " + track.name;

    // Play Audio
    if (typeof currentAudio !== 'undefined' && currentAudio) {
        currentAudio.pause();
    }
    currentAudio = new Audio(track.url);
    currentAudio.play().catch(e => {
        console.error(e);
        if (status) status.innerText = "Error playing file.";
    });
}

function stopMediaPlayer() {
    if (typeof currentAudio !== 'undefined' && currentAudio) {
        currentAudio.pause();
        currentAudio = null; // Clear the object
    }
}

// --- NEW FUNCTIONALITY ---

// Download Folder
async function downloadFolder(type) {
    if (typeof JSZip === 'undefined') {
        showToast("Error: JSZip library not loaded.");
        return;
    }

    showToast(`Preparing ${type} download...`);
    const zip = new JSZip();
    const folder = zip.folder(type);
    const files = fileSystem[type];
    let addedCount = 0;

    // 1. Add captions if images
    if (type === 'images') {
        folder.file("captions.txt", fileSystem.captions);
        addedCount++;
    }

    // 2. Performance Fetch with better error handling
    const promises = files.map(async (file) => {
        try {
            // Attempt to fetch the file. Note: This fails if on file:// protocol
            const response = await fetch(file.url);
            if (!response.ok) throw new Error("Network response was not ok");
            const blob = await response.blob();
            // Clean filename
            let filename = file.url.split('/').pop();
            // If the URL is absolute/remote, cleaning might be needed
            if (filename.includes('?')) filename = filename.split('?')[0];

            folder.file(decodeURIComponent(filename), blob);
            addedCount++;
        } catch (err) {
            console.warn(`Could not fetch ${file.url}:`, err);
            // Fallback for Remote URLs if fetch is blocked by CORS
            if (file.url.startsWith('http')) {
                // We can't zip remote files effectively without a proxy,
                // but we can try to at least provide a link later.
            }
        }
    });

    await Promise.all(promises);

    // 3. Packaging and Saving
    if (addedCount > 0) {
        showToast(`Packaging ${addedCount} files...`);
        try {
            const content = await zip.generateAsync({ type: "blob" });
            const zipName = `${type}_archive_${new Date().getTime()}.zip`;

            if (typeof saveAs !== 'undefined') {
                saveAs(content, zipName);
            } else {
                const url = URL.createObjectURL(content);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                a.download = zipName;
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 100);
            }
            showToast(`Download started! (${addedCount} files)`);
        } catch (zipErr) {
            console.error("Zip generation error:", zipErr);
            showToast("Failed to generate zip file.");
        }
    } else {
        // 4. CRITICAL FALLBACK: If adding files failed (likely due to protocol/CORS)
        if (window.location.protocol === 'file:') {
            showToast("SECURITY BLOCK: Browser blocks local file access. Open via 'Live Server' to download.");
            // Open a list of links as a last resort
            const confirmLinks = confirm("Browser security blocked the ZIP creation. Would you like to open the first file in a new tab instead?");
            if (confirmLinks && files.length > 0) window.open(files[0].url, '_blank');
        } else {
            showToast("No files could be retrieved for download.");
        }
    }
}

// Menu Logic
function windowMenu(menu, winId) {
    showToast(`${menu} menu is currently inactive.`);
}

// IE Navigation
function navigateIE() {
    const input = document.getElementById('ie-address');
    const iframe = document.getElementById('ie-frame');
    let url = input.value;
    if (!url.startsWith('http')) url = 'https://' + url;
    iframe.src = url;
    showToast(`Navigating to ${url}`);
}

// Text Editor / Save Logic
const localFiles = [];
function saveTextFile() {
    const text = document.getElementById('editor-text').value;
    if (!text.trim()) {
        showToast("Cannot save empty file.");
        return;
    }
    const filename = prompt("Enter filename:", "newfile.txt");
    if (filename) {
        localFiles.push({ name: filename, content: text });
        renderLocalDesktopFiles();
        showToast(`Saved ${filename} to desktop!`);
        closeWindow('editor-window');
        document.getElementById('editor-text').value = '';
    }
}

function renderLocalDesktopFiles() {
    // We add them to the desktop icon layer
    const iconLayer = document.getElementById('icon-layer');
    // Remove old local files first (if any)
    const oldLocals = document.querySelectorAll('.local-file');
    oldLocals.forEach(f => f.remove());

    localFiles.forEach((file, index) => {
        const icon = document.createElement('div');
        icon.className = 'desktop-icon local-file';
        icon.style.top = `${300 + (index * 80)}px`;
        icon.style.left = '20px';
        icon.onclick = () => openLocalFile(file);
        icon.innerHTML = `
            <img src="https://win98icons.alexmeub.com/icons/png/notepad-1.png" alt="File">
            <div class="icon-label">${file.name}</div>
        `;
        iconLayer.appendChild(icon);
    });
    makeIconsDraggable();
}

function openLocalFile(file) {
    openWindow('notepad-window');
    document.getElementById('notepad-text').value = file.content;
    document.getElementById('notepad-window').querySelector('.title-bar-text').innerText = `${file.name} - Notepad`;
}

// Toast System
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = message;
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}
