import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import {getBooksByCategory,getBookDetails} from "../src/js/bookService.js";

// Mock Axios
vi.mock("axios", () => ({
    default: {
        get: vi.fn()
    }
}));

// Reset the mock before each test
beforeEach(() => {
    axios.get.mockReset();
});

// Test book search
describe("getBooksByCategory", () => {
    it("requests the category and returns its works", async () => {
        const books = [{
            title: "Alice",
            key: "/works/OL138052W"
        }];

        axios.get.mockResolvedValueOnce({
            data: {
                works: books
            }
        });

        const result = await getBooksByCategory("fantasy");

        expect(axios.get).toHaveBeenCalledWith("https://openlibrary.org/subjects/fantasy.json");

        expect(result).toEqual(books);
    });

    it('returns and empty list when no books match', async() =>{
        axios.get.mockResolvedValueOnce({
            data: {
                works: []
            }
        });
        expect(await getBooksByCategory("unknown")).toEqual([]);
    });

    it('passes search errors to the controller', async () => {

        axios.get.mockRejectedValueOnce(new Error("Network error"));

        await expect(getBooksByCategory("fantasy")).rejects.toThrow("Network error");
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