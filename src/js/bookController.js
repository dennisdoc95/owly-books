import {initBookSearch,renderBooks,showStatus,openBookDialog,updateBookDescription} from "./bookView.js";
import {normalizeCategory,getBookDescription} from "./utils.js";
import {getBooksByCategory,getBookDetails} from "./bookService.js";

export function initBookController() {

    let latestBookRequest = 0;

//Handle book search
    async function handleSearch(category) {
        const normalizedCategory=normalizeCategory(category);

        if(!normalizedCategory){
            showStatus("Please enter a valid category.");
            return;
        }
        try{
            showStatus("Loading books...");
            const books=await getBooksByCategory(normalizedCategory);
            renderBooks(books,handleBookSelect);
        }
        catch (error){
            console.error("Error fetching books:", error);
            showStatus("Unable to load books. Please try again.");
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
    
    initBookSearch(handleSearch);
}