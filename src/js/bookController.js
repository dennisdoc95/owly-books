import {initBookSearch,renderBooks,clearResults,openBookDialog,updateBookDescription,initLoadMore,updateLoadMoreButton,updateSearchStatus} from "./bookView.js";
import {normalizeCategory,getBookDescription} from "./utils.js";
import {getBooksByCategory,getBookDetails} from "./bookService.js";
import {BOOKS_PER_PAGE} from "./config.js";

export function initBookController() {

    let currentCategory = "";
    let currentOffset = 0;
    let totalBooks = 0;
    let latestSearchRequest = 0;
    let isLoadingMore = false;

    let latestBookRequest = 0;

//Handle a new book search
    async function handleSearch(category) {
        const requestId = ++latestSearchRequest;
        const normalizedCategory=normalizeCategory(category);
        
        currentCategory = "";
        currentOffset = 0;
        totalBooks = 0;
        isLoadingMore = false;
        
        clearResults();
        updateLoadMoreButton(false);

        if(!normalizedCategory){
            updateSearchStatus("Please enter a valid category.");
            return;
        }
        try{
            updateSearchStatus("Loading books...", true);
            const result = await getBooksByCategory(normalizedCategory,BOOKS_PER_PAGE,0);

            if (requestId !== latestSearchRequest) return;
            currentCategory = normalizedCategory;
            currentOffset = result.books.length;
            totalBooks = result.totalBooks;

            renderBooks(result.books, handleBookSelect);

            updateLoadMoreButton(currentOffset > 0 && currentOffset < totalBooks);
        }
        catch (error){
            if (requestId !== latestSearchRequest) return;
            console.error("Error fetching books:", error);
            updateSearchStatus("Unable to load books. Please try again.");
        }
    }

// Load additional books
    async function handleLoadMore() {
        if (isLoadingMore || !currentCategory || currentOffset >= totalBooks) {
            return;
        }

        const requestId = latestSearchRequest;

        isLoadingMore = true;

        updateLoadMoreButton(true, true);
        updateSearchStatus("Loading more books...",true);

        try {

            const result = await getBooksByCategory(currentCategory,BOOKS_PER_PAGE,currentOffset);

            if (requestId !== latestSearchRequest) return;

            if (result.books.length === 0) {
                totalBooks = currentOffset;
                updateSearchStatus("No more books available.");
                return;
            }

            renderBooks(result.books, handleBookSelect, true);

            currentOffset += result.books.length;
            totalBooks = result.totalBooks;

        }
        catch (error) {
            if (requestId !== latestSearchRequest) return;

            console.error("Error loading more books:", error);

            updateSearchStatus( "Unable to load more books. Please try again.");

        }
        finally {
            if (requestId === latestSearchRequest) {
                isLoadingMore = false;

                updateLoadMoreButton(
                    currentOffset < totalBooks
                );
            }
        }
    }

//handle book selection
    async function handleBookSelect(book) {

    const requestId = ++latestBookRequest;

    openBookDialog(book);

    try {
        const bookDetails = await getBookDetails(book.key);

        if (requestId !== latestBookRequest) return;

        const description = getBookDescription(bookDetails.description);

        updateBookDescription(description);
    }
    catch (error) {
        if (requestId !== latestBookRequest) return;

        console.error("Error fetching book details:", error);

        updateBookDescription("Unable to load the description. Please try again.");
    }
    }
    
    //Initialize event listeners
    initBookSearch(handleSearch);
    initLoadMore(handleLoadMore);
}