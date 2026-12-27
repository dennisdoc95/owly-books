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

// Create and return a single book card
function createBookCard(book, onBookSelect) {
    const bookCard = document.createElement("article");
    bookCard.classList.add("book-card");

    const bookTitle = document.createElement("h3");
    bookTitle.classList.add("book-card__title");

    const titleButton = document.createElement("button");
    titleButton.type = "button";
    titleButton.classList.add("book-card__button");
    titleButton.textContent = book.title;

    titleButton.addEventListener("click", () => {
        onBookSelect(book);
    });

    bookTitle.appendChild(titleButton);

    const bookAuthors = document.createElement("p");
    bookAuthors.classList.add("book-card__authors");

    bookAuthors.textContent = book.authors?.map(author => author.name).join(", ")|| "Unknown author";

    bookCard.appendChild(bookTitle);
    bookCard.appendChild(bookAuthors);

    return bookCard;
}

// Render books in the results section
export function renderBooks(books, onBookSelect, append = false) {
    const booksContainer = document.getElementById("books-container");
    const resultsTitle = document.getElementById("results-title");

    // Handle empty results
    if (books.length === 0 && !append) {
        updateSearchStatus("No books found for this category.");
        return;
    }

    // Show results and clear the loading message
    resultsTitle.hidden = false;
    updateSearchStatus("");

    // Create and display each book card
    books.forEach((book) => {
        const bookCard = createBookCard(book, onBookSelect);
        booksContainer.appendChild(bookCard);
    });
}

// Clear the book list and hide the results title
export function clearResults() {
    const booksContainer = document.getElementById("books-container");
    const resultsTitle = document.getElementById("results-title");

    booksContainer.replaceChildren();
    resultsTitle.hidden = true;
}

//Open the book details dialog
export function openBookDialog(book) {

    const bookDialog = document.getElementById("book-dialog");
    const bookTitle = document.getElementById("book-title");
    const bookAuthors = document.getElementById("book-authors");
    const bookDescription = document.getElementById("book-description");

    bookTitle.textContent = book.title;

    bookAuthors.textContent = book.authors?.map(author => author.name).join(", ") || "Unknown author";

    bookDescription.textContent = "Loading description...";
    bookDescription.classList.add("is-loading");

    bookDialog.showModal();
}

//Update the book description
export function updateBookDescription(description) {

    const bookDescription = document.getElementById("book-description");
    
    bookDescription.classList.remove("is-loading");
    bookDescription.textContent = description;
}

// Handle load more button
export function initLoadMore(onLoadMore) {

    const loadMoreButton = document.getElementById("load-more");

    loadMoreButton.addEventListener("click", onLoadMore);
}

// Update load more button
export function updateLoadMoreButton(visible, loading = false) {

    const loadMoreButton = document.getElementById("load-more");

    loadMoreButton.hidden = !visible;
    loadMoreButton.disabled = loading;

    if (loading) {
        loadMoreButton.textContent = "Loading...";
    }
    else {
    loadMoreButton.textContent = "Load more books";
    }
};

// Update the search message and loading indicator
export function updateSearchStatus(message,loading=false) {
    const searchStatus = document.getElementById("search-status");
    
    searchStatus.textContent = message;
    searchStatus.classList.toggle("is-loading", loading);
    
}