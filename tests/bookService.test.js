import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import {getBooksByCategory,getBookDetails,clearBooksCache} from "../src/js/bookService.js";

// Mock Axios
vi.mock("axios", () => ({
    default: {
        get: vi.fn()
    }
}));

// Reset the mock before each test
beforeEach(() => {
    axios.get.mockReset();
    clearBooksCache();
});

// Test book search
describe("getBooksByCategory", () => {
    it("returns books and the total number of works", async () => {
        const books = [
            {
                title: "Alice",
                key: "/works/OL138052W"
            }
        ];

    axios.get.mockResolvedValueOnce({
        data: {
            works: books,
            work_count: 100
        }
    });

    const result = await getBooksByCategory("fantasy");

    expect(axios.get).toHaveBeenCalledWith("https://openlibrary.org/subjects/fantasy.json",
        {
            params: {
                limit: 12,
                offset: 0
            }
        }
    );

    expect(result).toEqual({
        books: books,
        totalBooks: 100
    });
    });


    it("returns an empty list when no books match", async () => {
        axios.get.mockResolvedValueOnce({
            data: {
                works: [],
                work_count: 0
            }
        });
        expect(await getBooksByCategory("unknown")).toEqual({
            books: [],
            totalBooks: 0
        });
    });

    it('passes search errors to the controller', async () => {

        axios.get.mockRejectedValueOnce(new Error("Network error"));

        await expect(getBooksByCategory("fantasy")).rejects.toThrow("Network error");
    });

    it("requests the next page of books", async () => {
        axios.get.mockResolvedValueOnce({
            data: {
                works: [],
                work_count: 100
            }
        });
        
        await getBooksByCategory("fantasy", 12, 12);
        
        expect(axios.get).toHaveBeenCalledWith("https://openlibrary.org/subjects/fantasy.json",{
            params: {
                limit: 12,
                offset: 12
            }
        });
    });

    it("reuses the same page but requests the next one", async () => {
        axios.get.mockResolvedValueOnce({
            data: {
                works: [{ title: "Alice" }],
                work_count: 20
            }
        });

        axios.get.mockResolvedValueOnce({
            data: {
                works: [{ title: "Oz" }],
                work_count: 20
            }
        });

        // First request
        await getBooksByCategory("fantasy");

        // Same request from cache
        const again = await getBooksByCategory("fantasy");

        expect(again.books[0].title).toBe("Alice");

        expect(axios.get).toHaveBeenCalledTimes(1);

        // Request the next page
        const next = await getBooksByCategory("fantasy", 12, 12);

        expect(next.books[0].title).toBe("Oz");

        expect(axios.get).toHaveBeenCalledTimes(2);
    });

});

// Test book details
describe("getBookDetails", () => {

    it("requests the selected work and returns its details", async () => {
        const details = {
            description: "A story"
        };

        axios.get.mockResolvedValueOnce({
            data: details
        });

        const result = await getBookDetails("/works/OL138052W");

        expect(axios.get).toHaveBeenCalledWith("https://openlibrary.org/works/OL138052W.json");

        expect(result).toEqual(details);
    });


    it("passes detail errors to the controller", async () => {
        axios.get.mockRejectedValueOnce(new Error("Not found"));
        await expect(getBookDetails("/works/OL1W")).rejects.toThrow("Not found");
    });

});