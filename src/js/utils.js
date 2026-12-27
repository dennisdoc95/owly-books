// Normalize the category entered by the user
export function normalizeCategory(category){
    return category.trim().toLowerCase().replace(/\s+/g, "_")

}

//Extract the book description
export function getBookDescription(description) {

    if (typeof description === "string" && description.trim()) {
        return description;
    }

    if (typeof description?.value === "string" && description.value.trim()) {
        return description.value;
    }

    return "No description available for this book.";
}

// Format the list of authors
export function formatAuthors(authors) {
    return authors?.map(author => author.name).join(", ") || "Unknown author";
}



