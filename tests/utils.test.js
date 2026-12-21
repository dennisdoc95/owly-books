import {describe,it,expect} from "vitest";
import {normalizeCategory,getBookDescription} from "../src/js/utils.js";

describe('normalizeCategory', () => {
  it('should return the category with lower case', () => {
    expect(normalizeCategory('FANTASY')).toBe('fantasy');
  });
  
  it('should return the category without space', () => {
    expect(normalizeCategory(' FANTASY ')).toBe('fantasy');
  });

  it('should replace spaces with underscore',() => {
    expect(normalizeCategory('science fiction')).toBe('science_fiction');
  });

  it('should handle multiple consecutive spaces',() => {
    expect(normalizeCategory('science        fiction')).toBe('science_fiction');
  });  

  it("should return an empty string for an empty input", () => {
    expect(normalizeCategory("")).toBe("");
  });

  it("should return an empty string for whitespace only", () => {
    expect(normalizeCategory("   ")).toBe("");
  });

});

describe('getBookDescription',() =>{
  it('returns a text description',() =>{
    expect(getBookDescription("A story")).toBe("A story");
  });

  it("extracts the value from an object", () => {
    expect(getBookDescription({ value: "A story" })).toBe("A story");
  });

  it.each([undefined,null,"   ",{ value: "" }])("handles %j", (input) => {
    expect(getBookDescription(input)).toBe("No description available for this book.");
  });
});