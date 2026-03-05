// API functions for fetching data from backend

// Fetch school settings
async function fetchSchoolSettings() {
    try {
        const url = getApiUrl(CONFIG.ENDPOINTS.SETTINGS);
        const response = await fetch(url + '?id=eq.1', {
            method: 'GET',
            headers: getApiHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return Array.isArray(data) ? data[0] : data;
    } catch (error) {
        console.error('Error fetching school settings:', error);
        return null;
    }
}

// Fetch gallery images
async function fetchGalleryImages() {
    try {
        const url = getApiUrl(CONFIG.ENDPOINTS.GALLERY);
        const response = await fetch(url + '?order=preference.desc,created_at.desc', {
            method: 'GET',
            headers: getApiHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching gallery images:', error);
        return [];
    }
}

// Fetch notices from the last month
async function fetchNotices() {
    try {
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        const formattedDate = oneMonthAgo.toISOString().split('T')[0];
        const today = new Date().toISOString().split('T')[0];
        
        const url = getApiUrl(CONFIG.ENDPOINTS.NOTICES);
        const response = await fetch(
            url + `?event_date=gte.${formattedDate}&event_date=lte.${today}&order=event_date.asc`,
            {
                method: 'GET',
                headers: getApiHeaders()
            }
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching notices:', error);
        return [];
    }
}

// Submit a complaint/contact form
async function submitComplaint(email, name, message) {
    try {
        const url = getApiUrl(CONFIG.ENDPOINTS.COMPLAINS);
        const response = await fetch(url, {
            method: 'POST',
            headers: getApiHeaders(),
            body: JSON.stringify({
                email: email,
                name: name,
                message: message,
                created_at: new Date().toISOString()
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return { success: true };
    } catch (error) {
        console.error('Error submitting complaint:', error);
        return { success: false, error: error.message };
    }
}

// Get image URL (for Supabase Storage or custom backend)
function getImageUrl(imageId, imageType, imageData = null) {
    if (CONFIG.API_TYPE === 'supabase' && imageData) {
        // If using Supabase Storage
        // Assuming images are stored in a bucket called 'images'
        return `${CONFIG.SUPABASE_URL}/storage/v1/object/public/images/${imageData}`;
    } else if (imageData && imageData.startsWith('http')) {
        // If image data is already a URL
        return imageData;
    } else if (imageData && imageData.startsWith('data:image')) {
        // If image data is base64
        return imageData;
    } else {
        // Fallback to placeholder
        return 'https://via.placeholder.com/300x200.png';
    }
}
