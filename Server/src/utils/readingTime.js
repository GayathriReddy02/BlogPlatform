const calculateReadingTime = (body) => {
    const wordsPerMinute = 200;

    const wordCount = body.trim()
        .split(/\s+/)
        .filter(Boolean)
        .length;

    return Math.max(
        1,
        Math.ceil(wordCount / wordsPerMinute)
    );
};

module.exports = calculateReadingTime;