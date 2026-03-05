// Configuration file for API endpoints
// Replace these with your actual Supabase or backend API URLs

const CONFIG = {
    // Option 1: Using Supabase (Recommended for GitHub Pages)
    // After creating a Supabase project, replace these values:
    SUPABASE_URL: 'YOUR_SUPABASE_URL', // e.g., 'https://your-project.supabase.co'
    SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY',
    
    // Option 2: Using your own PHP backend hosted elsewhere
    // If you host your PHP files on a different server:
    API_BASE_URL: 'YOUR_PHP_BACKEND_URL', // e.g., 'https://your-backend.com/api'
    
    // Choose which API to use: 'supabase' or 'custom'
    API_TYPE: 'supabase',
    
    // API Endpoints (these will be constructed based on your choice)
    ENDPOINTS: {
        SETTINGS: '/settings',
        GALLERY: '/gallery_images',
        NOTICES: '/events',
        COMPLAINS: '/complains'
    }
};

// Helper function to get full API URL
function getApiUrl(endpoint) {
    if (CONFIG.API_TYPE === 'supabase') {
        return `${CONFIG.SUPABASE_URL}/rest/v1${endpoint}`;
    } else {
        return `${CONFIG.API_BASE_URL}${endpoint}`;
    }
}

// Helper function to get headers for API requests
function getApiHeaders() {
    if (CONFIG.API_TYPE === 'supabase') {
        return {
            'apikey': CONFIG.SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${CONFIG.SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
        };
    } else {
        return {
            'Content-Type': 'application/json'
        };
    }
}
