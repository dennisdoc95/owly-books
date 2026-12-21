// Normalize the category entered by the user
export function normalizeCategory(category){
    return category.trim().toLowerCase().replace(/\s+/g, "_")

}


