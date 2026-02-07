/**
 * Squeezer Image Optimizer Logic
 * Consolidated for compatibility (works without local server)
 */

// ==========================================
// UTILS
// ==========================================
function formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

function getImageDimensions(file) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve({ w: img.width, h: img.height });
        img.onerror = () => resolve({ w: 0, h: 0 });
        img.src = URL.createObjectURL(file);
    });
}

// ==========================================
// PROCESSOR
// ==========================================
async function processImage(imageFile, options = {}) {
    const defaultOptions = {
        maxSizeMB: 15,
        maxWidthOrHeight: undefined,
        useWebWorker: true,
        initialQuality: 0.92,
        ...options
    };

    try {
        // Ensure library is loaded
        if (typeof window.imageCompression === 'undefined') {
            throw new Error('Library imageCompression not loaded.');
        }

        const compressedFile = await window.imageCompression(imageFile, defaultOptions);
        const compDim = await getImageDimensions(compressedFile);
        const originalDim = await getImageDimensions(imageFile);

        return {
            originalRequest: imageFile,
            compressedFile,
            originalDim,
            compDim,
            savedBytes: imageFile.size - compressedFile.size
        };
    } catch (error) {
        console.error('Processing error:', error);
        throw error;
    }
}

// ==========================================
// UI HANDLING
// ==========================================
const resultsContainer = document.getElementById('results');
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loaderBar');
const loaderPercent = document.getElementById('loaderPercent');
const countProcessed = document.getElementById('countProcessed');
const totalSavedText = document.getElementById('totalSaved');
const batchStats = document.getElementById('batchStats');
const downloadAllBtn = document.getElementById('downloadAllBtn');
const toastContainer = document.getElementById('toastContainer');

// UI Elements for Controller
const fileInput = document.getElementById('fileInput');
const dropZone = document.getElementById('dropZone');
const qualityInput = document.getElementById('quality');
const qualityValDisplay = document.getElementById('qualityValDisplay');
const maxSizeInput = document.getElementById('maxSize');
const resLimitInput = document.getElementById('resLimit');

function updateStats(count, bytes) {
    if(countProcessed) countProcessed.innerText = count;
    if(totalSavedText) totalSavedText.innerText = formatBytes(bytes);
}

function toggleLoader(show, percent = 0) {
    if (show) {
        loader.classList.remove('hidden');
        batchStats.classList.remove('hidden');
        downloadAllBtn.classList.remove('hidden');
        loaderBar.style.width = `${percent}%`;
        loaderPercent.innerText = `${percent}%`;
    } else {
        setTimeout(() => {
            loader.classList.add('hidden');
            loaderBar.style.width = '0%';
        }, 1000);
    }
}

function updateLoaderProgress(percent) {
    loaderBar.style.width = `${percent}%`;
    loaderPercent.innerText = `${percent}%`;
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    const bgColor = type === 'error' ? 'bg-red-500/20 border-red-500/50 text-red-200' : 'bg-green-500/20 border-green-500/50 text-green-200';
    const icon = type === 'error' 
        ? '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
        : '<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>';

    toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-md shadow-lg animate-slide-up pointer-events-auto ${bgColor}`;
    toast.innerHTML = `
        ${icon}
        <span class="text-sm font-medium">${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function renderResult(original, origDim, compressed, compDim) {
    const originalSize = formatBytes(original.size);
    const compressedSize = formatBytes(compressed.size);
    const savedBytes = original.size - compressed.size;
    const savedPercent = Math.round((savedBytes / original.size) * 100);
    const downloadUrl = URL.createObjectURL(compressed);
    
    const isEfficient = savedBytes > 0;
    const badgeColor = isEfficient ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400';
    const savedText = isEfficient ? `-${savedPercent}% Hemat` : 'Visual Optimized';

    const card = document.createElement('div');
    card.className = "glass-card rounded-2xl p-4 flex gap-5 animate-slide-up hover:border-blue-500/30 transition-all group";
    
    card.innerHTML = `
        <div class="relative w-24 h-24 flex-shrink-0 bg-slate-800/50 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center">
            <img src="${downloadUrl}" class="max-w-full max-h-full object-contain" alt="${original.name}">
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
        </div>
        
        <div class="flex-grow min-w-0 flex flex-col justify-between py-1">
            <div>
                <div class="flex justify-between items-start mb-1">
                    <h4 class="text-white font-bold text-sm truncate pr-2" title="${original.name}">${original.name}</h4>
                    <span class="text-[10px] font-mono ${badgeColor} px-2 py-0.5 rounded font-bold whitespace-nowrap">${savedText}</span>
                </div>
                
                <div class="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-slate-400 mt-2">
                    <div class="flex justify-between border-b border-white/5 pb-1">
                        <span>Dimensi</span>
                        <span class="text-slate-200 font-mono">${compDim.w}×${compDim.h}</span>
                    </div>
                    <div class="flex justify-between border-b border-white/5 pb-1 opacity-60">
                        <span>Asli</span>
                        <span class="font-mono">${origDim.w}×${origDim.h}</span>
                    </div>
                    <div class="flex justify-between pt-1">
                        <span>Ukuran</span>
                        <span class="text-blue-400 font-bold font-mono">${compressedSize}</span>
                    </div>
                    <div class="flex justify-between pt-1 opacity-60">
                        <span>Asli</span>
                        <span class="line-through font-mono">${originalSize}</span>
                    </div>
                </div>
            </div>

            <div class="mt-3 flex justify-end">
                <a href="${downloadUrl}" download="squeezed_${original.name}" class="flex items-center gap-2 text-[11px] font-bold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transform hover:-translate-y-0.5">
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Unduh
                </a>
            </div>
        </div>
    `;
    
    resultsContainer.prepend(card);
}

// ==========================================
// CONTROLLER
// ==========================================
let totalProcessedCount = 0;
let totalSavedBytes = 0;
let processedBlobs = [];

function setupEventListeners() {
    qualityInput.addEventListener('input', (e) => {
        qualityValDisplay.innerText = e.target.value;
    });

    // Make the entire dropzone clickable effectively
    dropZone.addEventListener('click', (e) => {
        // Prevent recursive clicks if clicking the input itself (though it's hidden)
        if(e.target !== fileInput) {
            fileInput.click();
        }
    });

    dropZone.addEventListener('dragover', (e) => { 
        e.preventDefault(); 
        dropZone.classList.add('drag-over'); 
    });
    
    dropZone.addEventListener('dragleave', (e) => {
        // Only remove if leaving the main container
        if (!dropZone.contains(e.relatedTarget)) {
            dropZone.classList.remove('drag-over');
        }
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        if (e.dataTransfer.files.length > 0) {
            handleFiles(e.dataTransfer.files);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if(e.target.files.length > 0) {
            handleFiles(e.target.files);
        }
    });

    downloadAllBtn.addEventListener('click', () => {
        if (processedBlobs.length === 0) return;
        
        showToast(`Mengunduh ${processedBlobs.length} file...`, 'success');
        
        processedBlobs.forEach((item, index) => {
            setTimeout(() => {
                const link = document.createElement('a');
                link.href = URL.createObjectURL(item.blob);
                link.download = `squeezed_${item.name}`;
                link.click();
            }, index * 300);
        });
    });
}

async function handleFiles(files) {
    const imageFiles = Array.from(files).filter(f => f.type.startsWith('image/'));
    
    if (imageFiles.length === 0) {
        showToast('Mohon upload file gambar valid (JPG, PNG, WebP)', 'error');
        return;
    }

    toggleLoader(true, 0);
    showToast(`Memulai proses ${imageFiles.length} gambar...`);
    
    let current = 0;
    const targetSizeMB = parseFloat(maxSizeInput.value) || 15;
    const quality = parseFloat(qualityInput.value) || 0.92;
    const resLimit = parseInt(resLimitInput.value);

    const options = {
        maxSizeMB: targetSizeMB,
        maxWidthOrHeight: resLimit === 99999 ? undefined : resLimit,
        initialQuality: quality
    };

    let successCount = 0;

    for (let file of imageFiles) {
        current++;
        const percent = Math.round((current / imageFiles.length) * 100);
        updateLoaderProgress(percent);
        
        try {
            const result = await processImage(file, options);
            
            totalProcessedCount++;
            totalSavedBytes += result.savedBytes;
            processedBlobs.push({ blob: result.compressedFile, name: file.name });

            renderResult(file, result.originalDim, result.compressedFile, result.compDim);
            updateStats(totalProcessedCount, totalSavedBytes);
            successCount++;
        } catch (err) {
            console.error(err);
            showToast(`Gagal: ${file.name} (${err.message})`, 'error');
        }
    }

    setTimeout(() => {
        toggleLoader(false);
        if (successCount > 0) {
            showToast(`Selesai! ${successCount} gambar berhasil.`, 'success');
        }
    }, 800);

    fileInput.value = ""; 
}

// Start App
setupEventListeners();
