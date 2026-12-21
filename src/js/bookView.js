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

// Render books in the results section
export function renderBooks(books,onBookSelect,append=false) {
    const booksContainer = document.getElementById("books-container");
    const resultsTitle = document.getElementById("results-title");
    const searchStatus = document.getElementById("search-status");

    // Remove loading spinner
    searchStatus.classList.remove("is-loading");

   // Clear results only for a new search
    if (!append) {
    booksContainer.replaceChildren();
    }

    // Handle empty results
    if (books.length === 0 && !append) {
        resultsTitle.hidden = true;
        searchStatus.textContent = "No books found for this category.";
        return;
    }
    
    // Show results section
    resultsTitle.hidden = false;
    searchStatus.textContent = "";

    // Create a card for each book
    books.forEach((book) => {
        const bookCard= document.createElement("article");
        bookCard.classList.add("book-card");

        const bookTitle = document.createElement("h3");
        bookTitle.classList.add("book-card__title");

        const titleButton=document.createElement("button");
        titleButton.type="button";
        titleButton.classList.add("book-card__button");
        titleButton.textContent=book.title;

        titleButton.addEventListener("click", () => {
            onBookSelect(book);
        });

        bookTitle.appendChild(titleButton);
        

        const bookAuthors = document.createElement("p");
        bookAuthors.classList.add("book-card__authors");

        bookAuthors.textContent = book.authors?.map(author => author.name).join(", ") || "Unknown author";

        // Append elements to the card
        bookCard.appendChild(bookTitle);
        bookCard.appendChild(bookAuthors);

        // Append card to the container
        booksContainer.appendChild(bookCard);
    })
}

//Display loading and error messages
export function showStatus(message,loading=false) {

    const searchStatus = document.getElementById("search-status");
    const booksContainer = document.getElementById("books-container");
    const resultsTitle = document.getElementById("results-title");

    booksContainer.replaceChildren();
    resultsTitle.hidden = true;

    searchStatus.textContent = message;
    searchStatus.classList.toggle("is-loading", loading);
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

// Update status without clearing existing books
export function updateSearchStatus(message,loading=false) {
    const searchStatus = document.getElementById("search-status");
    
    searchStatus.textContent = message;
    searchStatus.classList.toggle("is-loading", loading);
    
}