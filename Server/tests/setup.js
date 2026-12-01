require("dotenv").config({
    path: ".env.test",
    override: true
});

const mongoose = require("mongoose");

beforeAll(async () => {
    const uri = process.env.MONGO_URI;

    if (
        process.env.NODE_ENV !== "test" ||
        !uri ||
        !uri.endsWith("/blog_platform_test")
    ) {
        throw new Error("Unsafe test database configuration");
    }

    await mongoose.connect(uri);
});

beforeEach(async () => {
    if (mongoose.connection.name !== "blog_platform_test") {
        throw new Error("Not connected to the test database");
    }

    const collections =
        mongoose.connection.collections;

    for (const key of Object.keys(collections)) {
        await collections[key].deleteMany({});
    }
});

afterAll(async () => {
    await mongoose.disconnect();
});