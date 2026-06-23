// const RAPIDAPI_KEY = "6844f3c20amshc71642e55177493p12fa14jsn21ed410fac26"; 
// const RAPIDAPI_HOST = "spotify-downloader9.p.rapidapi.com";

// document.getElementById('download-btn').addEventListener('click', async () => {
//     const urlInput = document.getElementById('spotify-url').value.trim();
//     const statusMsg = document.getElementById('status-message');
//     const loader = document.getElementById('loader');
//     const resultCard = document.getElementById('result-card');

//     // Reset UI visibility states
//     statusMsg.classList.add('hidden');
//     resultCard.classList.add('hidden');
    
//     // URL Validation Check
//     if (!urlInput) {
//         showStatus("Please paste a Spotify track URL first!", "error");
//         return;
//     }
//     if (!urlInput.includes("open.spotify.com")) {
//         showStatus("Invalid URL! Please make sure it's a valid Spotify link.", "error");
//         return;
//     }

//     // Trigger visual processing indicators
//     loader.classList.remove('hidden');
//     showStatus("Fetching track information...", "success");

//     // Dynamic processing target URL build
//     const targetUrl = `https://${RAPIDAPI_HOST}/downloadSong?songId=${encodeURIComponent(urlInput)}`;

//     const options = {
//         method: 'GET',
//         headers: {
//             'x-rapidapi-key': RAPIDAPI_KEY,
//             'x-rapidapi-host': RAPIDAPI_HOST,
//             'Content-Type': 'application/json'
//         }
//     };

//     try {
//         const response = await fetch(targetUrl, options);
//         const resData = await response.json();

//         loader.classList.add('hidden');

//         // Check if the API request was fundamentally successful
//         if (resData && resData.success && resData.data) {
//             showStatus("Song fetched successfully!", "success");
            
//             // Extract values directly from the nested data block
//             const songInfo = resData.data;
            
//             document.getElementById('track-title').innerText = songInfo.title || "Selected Track";
//             document.getElementById('track-artist').innerText = songInfo.artist || "Unknown Artist";
//             document.getElementById('track-cover').src = songInfo.cover_url || "https://via.placeholder.com/150";
            
//             // Set the download link button action
//             const saveBtn = document.getElementById('save-btn');
//             saveBtn.href = songInfo.download_link; 
            
//             resultCard.classList.remove('hidden');
//         } else {
//             showStatus("Failed to find download link in API response.", "error");
//         }

//     } catch (error) {
//         console.error("Fetch Exception:", error);
//         loader.classList.add('hidden');
//         showStatus("An error occurred while talking to the downloader server.", "error");
//     }
// });

// function showStatus(message, type) {
//     const statusMsg = document.getElementById('status-message');
//     statusMsg.innerText = message;
//     statusMsg.className = ""; 
//     statusMsg.classList.add(type);
// }



// Your validated RapidAPI configuration details
const RAPIDAPI_KEY = "6844f3c20amshc71642e55177493p12fa14jsn21ed410fac26"; 
const RAPIDAPI_HOST = "spotify-downloader9.p.rapidapi.com";

document.getElementById('download-btn').addEventListener('click', async () => {
    const urlInput = document.getElementById('spotify-url').value.trim();
    const statusMsg = document.getElementById('status-message');
    const loader = document.getElementById('loader');
    const resultCard = document.getElementById('result-card');

    // Reset UI visibility states
    statusMsg.classList.add('hidden');
    resultCard.classList.add('hidden');
    
    // URL Validation Check
    if (!urlInput) {
        showStatus("Please paste a Spotify track URL first!", "error");
        return;
    }
    if (!urlInput.includes("spotify.com")) {
        showStatus("Invalid URL! Please make sure it's a valid Spotify link.", "error");
        return;
    }

    // Trigger visual processing indicators
    loader.classList.remove('hidden');
    showStatus("Fetching track information...", "success");

    // Dynamic processing target URL build
    const targetUrl = `https://${RAPIDAPI_HOST}/downloadSong?songId=${encodeURIComponent(urlInput)}`;

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': RAPIDAPI_KEY,
            'x-rapidapi-host': RAPIDAPI_HOST,
            'Content-Type': 'application/json'
        }
    };

    try {
        const response = await fetch(targetUrl, options);
        const resData = await response.json();

        loader.classList.add('hidden');

        // Check if the API request was fundamentally successful
        if (resData && resData.success && resData.data) {
            showStatus("Song fetched successfully!", "success");
            
            // Extract values directly from the nested data block
            const songInfo = resData.data;
            
            document.getElementById('track-title').innerText = songInfo.title || "Selected Track";
            document.getElementById('track-artist').innerText = songInfo.artist || "Unknown Artist";
            
            // Fixed cover artwork extraction to address the broken layout element
            document.getElementById('track-cover').src = songInfo.cover_url || songInfo.cover || songInfo.thumbnail || "https://via.placeholder.com/150";
            
            // Set the download link button action
            const saveBtn = document.getElementById('save-btn');
            saveBtn.href = songInfo.download_link || songInfo.link; 
            
            resultCard.classList.remove('hidden');
        } else {
            showStatus("Failed to find download link in API response.", "error");
        }

    } catch (error) {
        console.error("Fetch Exception:", error);
        loader.classList.add('hidden');
        showStatus("An error occurred while talking to the downloader server.", "error");
    }
});

function showStatus(message, type) {
    const statusMsg = document.getElementById('status-message');
    statusMsg.innerText = message;
    statusMsg.className = ""; 
    statusMsg.classList.add(type);
}