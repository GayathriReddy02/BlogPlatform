const request = require("supertest");

const app = require("../src/app");

const User = require("../src/models/user.model");

describe("Authentication APIs", () => {

    test("should register a new reader", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                displayName: "Test Reader",
                email: "reader@example.com",
                password: "Reader@123"
            });

        expect(response.statusCode).toBe(201);

        expect(response.body.success).toBe(true);

        expect(response.body.data.role).toBe("reader");

        expect(response.body.data.password).toBeUndefined();
    });

    test("should reject duplicate email", async () => {

        const userData = {
            displayName: "Test Reader",
            email: "reader@example.com",
            password: "Reader@123"
        };

        await request(app)
            .post("/api/auth/register")
            .send(userData);

        const response = await request(app)
            .post("/api/auth/register")
            .send(userData);

        expect(response.statusCode).toBe(409);
    });

    test("should store a hashed password", async () => {

        await request(app)
            .post("/api/auth/register")
            .send({
                displayName: "Test Reader",
                email: "reader@example.com",
                password: "Reader@123"
            });

        const user = await User.findOne({
            email: "reader@example.com"
        }).select("+password");

        expect(user).not.toBeNull();

        expect(user.password).not.toBe("Reader@123");
    });

});