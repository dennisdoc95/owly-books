// Read and validate the saved theme
function getSavedTheme() {
    try {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }

        return "light";
    }
    catch (error) {
        console.warn("Unable to read the saved theme:", error);
        return "light";
    }
}

// Save the selected theme safely
function saveTheme(theme) {
    try {
        localStorage.setItem("theme", theme);
    }
    catch (error) {
        console.warn("Unable to save the selected theme:", error);
    }
}

export function initTheme() {
    const lightButton = document.getElementById("light-theme");
    const darkButton = document.getElementById("dark-theme");
    const root = document.documentElement;
    
    // Apply and save the selected theme
    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        
        lightButton.setAttribute("aria-pressed", theme==="light");
        darkButton.setAttribute("aria-pressed", theme==="dark");
    
    }   
    
    // Initialize the theme
    applyTheme(getSavedTheme());

    // Handle theme selection
    lightButton.addEventListener("click",()=>{
        applyTheme("light");
        saveTheme("light");
    })

    darkButton.addEventListener("click",()=>{
        applyTheme("dark");
        saveTheme("dark");
    })
}