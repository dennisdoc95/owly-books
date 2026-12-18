export function initTheme() {
    const lightButton = document.getElementById("light-theme");
    const darkButton = document.getElementById("dark-theme");
    const root = document.documentElement;
    const savedTheme=localStorage.getItem("theme") || "light";

    // Apply and save the selected theme
    function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    
    lightButton.setAttribute("aria-pressed", theme==="light");
    darkButton.setAttribute("aria-pressed", theme==="dark");
    
    localStorage.setItem("theme", theme);
    }   
    
    // Initialize the theme
    setTheme(savedTheme);

    lightButton.addEventListener("click",()=>{
        setTheme("light");
    })

    darkButton.addEventListener("click",()=>{
        setTheme("dark");
    })
}