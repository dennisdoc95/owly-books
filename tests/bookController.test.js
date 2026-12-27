import {describe, it, expect, vi, beforeEach} from "vitest";

import {initBookController} from "../src/js/bookController.js";

import {getBooksByCategory} from "../src/js/bookService.js";

import {clearResults, initBookSearch,initLoadMore,renderBooks,updateLoadMoreButton,updateSearchStatus} from "../src/js/bookView.js";

// Mock the book service
vi.mock("../src/js/bookService.js", () => ({
    getBooksByCategory: vi.fn(),
    getBookDetails: vi.fn()
}));

// Mock the book view
vi.mock("../src/js/bookView.js", () => ({
    initBookSearch: vi.fn(),
    renderBooks: vi.fn(),
    clearResults: vi.fn(),
    openBookDialog: vi.fn(),
    updateBookDescription: vi.fn(),
    initLoadMore: vi.fn(),
    updateLoadMoreButton: vi.fn(),
    updateSearchStatus: vi.fn()
}));

describe("Book Controller", () => {
    let handleSearch;
    let handleLoadMore;

    beforeEach(() => {
        vi.resetAllMocks();

        initBookController();

        handleSearch = initBookSearch.mock.calls[0][0];
        handleLoadMore = initLoadMore.mock.calls[0][0];
    });

    it("ignores an older search response that arrives last", async () => {
        let resolveFirstSearch;
        
        const firstSearchPromise = new Promise((resolve) => {
            resolveFirstSearch = resolve;
        });
        
        const fantasyBooks = [{ title: "Alice's Adventures in Wonderland" }];

        const animalBooks = [{ title: "The Jungle Book" }];

        getBooksByCategory.mockReturnValueOnce(firstSearchPromise).mockResolvedValueOnce({books: animalBooks,totalBooks: 1});

        const firstSearch = handleSearch("fantasy");

        await handleSearch("animals");

        resolveFirstSearch({books: fantasyBooks,totalBooks: 1});

        await firstSearch;

        expect(renderBooks).toHaveBeenCalledTimes(1);

        expect(renderBooks).toHaveBeenCalledWith(animalBooks,expect.any(Function));
    });

    it("retries the same page after a failed load more", async () => {
        const firstPage = Array.from({ length: 12 }, (_, i) => ({
            title: `Book ${i + 1}`
        }));

        const nextPage = [{ title: "Book 13" }];

        getBooksByCategory
            .mockResolvedValueOnce({
                books: firstPage,
                totalBooks: 13
            })
            .mockRejectedValueOnce(new Error("Network error"))
            .mockResolvedValueOnce({
                books: nextPage,
                totalBooks: 13
            });

        // Initial search
        await handleSearch("fantasy");

        // First attempt fails
        await handleLoadMore();

        expect(updateSearchStatus).toHaveBeenLastCalledWith("Unable to load more books. Please try again.");

        expect(updateLoadMoreButton).toHaveBeenLastCalledWith(true);

        expect(renderBooks).toHaveBeenCalledTimes(1);
        
        expect(clearResults).toHaveBeenCalledTimes(1);

        // Second attempt succeeds
        await handleLoadMore();

        expect(getBooksByCategory).toHaveBeenNthCalledWith(2, "fantasy", 12, 12);

        expect(getBooksByCategory).toHaveBeenNthCalledWith(3, "fantasy", 12, 12);

        expect(renderBooks).toHaveBeenLastCalledWith(nextPage,expect.any(Function),true);
    });

    it("hides Load more and stops requests after the last page", async () => {
        const firstPage = Array.from({ length: 12 }, (_, i) => ({
            title: `Book ${i + 1}`
        }));

        const lastPage = [{ title: "Book 13" }];

        getBooksByCategory
            .mockResolvedValueOnce({
                books: firstPage,
                totalBooks: 13
            })
            .mockResolvedValueOnce({
                books: lastPage,
                totalBooks: 13
            });

        // Initial search
        await handleSearch("fantasy");

        expect(updateLoadMoreButton).toHaveBeenLastCalledWith(true);

        // Load the last available book
        await handleLoadMore();

        expect(renderBooks).toHaveBeenLastCalledWith(lastPage,expect.any(Function),true);

        expect(updateLoadMoreButton).toHaveBeenLastCalledWith(false);

        // Prevent unnecessary API requests
        await handleLoadMore();

        expect(getBooksByCategory).toHaveBeenCalledTimes(2);
    });


});