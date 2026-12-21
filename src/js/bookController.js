import {initBookSearch} from "./bookView.js";
import {normalizeCategory} from "./utils.js";

export function initBookController() {

    function handleSearch(category) {
        const normalizedCategory=normalizeCategory(category);

        if(!normalizedCategory){
            console.warn("Please enter a valid category");
            return;
        }
        console.log("Selected category:", normalizedCategory);
    }

    initBookSearch(handleSearch);
}