export function initBookSearch(onSearch) {
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search");
    const categoryButtons = document.querySelectorAll("[data-category]");
    
    // Handle search form submission
    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const category = searchInput.value;
        onSearch(category);
    });

    // Handle search by buttons categories
    categoryButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const category = button.dataset.category;
            searchInput.value = category;
            onSearch(category);
        });
    });
}