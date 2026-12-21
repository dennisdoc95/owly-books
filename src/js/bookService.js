import axios from "axios";

const BASE_URL = "https://openlibrary.org";

//Fetch books by category from Open Library with pagination
export async function getBooksByCategory(category, limit=12, offset=0) {
    const response = await axios.get(`${BASE_URL}/subjects/${encodeURIComponent(category)}.json`,{params:{limit,offset}});

    return{
        books:response.data.works,
        totalBooks: response.data.work_count
    };
}

//Fetch book details from Open Library
export async function getBookDetails(bookKey) {

    const response = await axios.get(`${BASE_URL}${bookKey}.json`);

    return response.data;
}