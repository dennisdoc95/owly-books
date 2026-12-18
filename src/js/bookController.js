import { initBookSearch } from "./bookView.js";

export function initBookController() {

    function handleSearch(category) {
        console.log("Selected category:", category);
    }

    initBookSearch(handleSearch);
}