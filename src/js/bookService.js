import axios from "axios";
import {BOOKS_PER_PAGE} from "./config.js";

const BASE_URL = "https://openlibrary.org";

// Store search results in memory
const booksCache = new Map();

// Clear cached results
export function clearBooksCache() {
    booksCache.clear();
}

//Fetch books by category from Open Library with pagination
export async function getBooksByCategory(category, limit=BOOKS_PER_PAGE, offset=0) {
    const cacheKey = JSON.stringify([category, limit, offset]);

    // Return cached results if available
    if (booksCache.has(cacheKey)) {
        return booksCache.get(cacheKey);
    }
    
    // Fetch books from Open Library
    const response = await axios.get(`${BASE_URL}/subjects/${encodeURIComponent(category)}.json`,{params:{limit,offset}});

    const result = {
        books: response.data.works,
        totalBooks: response.data.work_count
    };

    // Save results in the cache
    booksCache.set(cacheKey, result);

    return result;
}

//Fetch book details from Open Library
export async function getBookDetails(bookKey) {

    const response = await axios.get(`${BASE_URL}${bookKey}.json`);

    return response.data;
}