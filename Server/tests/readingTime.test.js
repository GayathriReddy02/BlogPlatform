const calculateReadingTime = require(
    "../src/utils/readingTime"
);

describe("Reading Time Utility", () => {

    test("returns minimum reading time of one minute", () => {
        const result = calculateReadingTime("Learn Angular");

        expect(result).toBe(1);
    });

    test("returns three minutes for 450 words", () => {
        const body = "Angular ".repeat(450);

        const result = calculateReadingTime(body);

        expect(result).toBe(3);
    });

});