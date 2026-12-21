import axios from "axios";

const BASE_URL = "https://openlibrary.org";

//Fetch books by category from Open Library
export async function getBooksByCategory(category) {
    const response = await axios.get(`${BASE_URL}/subjects/${encodeURIComponent(category)}.json`);

    return response.data.works;
}

//Fetch book details from Open Library
export async function getBookDetails(bookKey) {

    const response = await axios.get(`${BASE_URL}${bookKey}.json`);

    return response.data;
}