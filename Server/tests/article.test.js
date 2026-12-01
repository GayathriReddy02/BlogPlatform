const request = require("supertest");

const app = require("../src/app");

describe("Article APIs", () => {

    test("should reject unauthenticated access", async () => {

        const response = await request(app)
            .get("/api/articles");

        expect(response.statusCode).toBe(401);
    });

    test("should allow authenticated readers to view articles", async () => {

        await request(app)
            .post("/api/auth/register")
            .send({
                displayName: "Test Reader",
                email: "reader@example.com",
                password: "Reader@123"
            });

        const loginResponse = await request(app)
            .post("/api/auth/login")
            .send({
                email: "reader@example.com",
                password: "Reader@123"
            });

        const token = loginResponse.body.data.token;

        const response = await request(app)
            .get("/api/articles")
            .set("Authorization", `Bearer ${token}`);

        expect(response.statusCode).toBe(200);
    });

    test("should prevent readers from creating articles", async () => {

        await request(app)
            .post("/api/auth/register")
            .send({
                displayName: "Test Reader",
                email: "reader@example.com",
                password: "Reader@123"
            });

        const loginResponse = await request(app)
            .post("/api/auth/login")
            .send({
                email: "reader@example.com",
                password: "Reader@123"
            });

        const token = loginResponse.body.data.token;

        const response = await request(app)
            .post("/api/articles")
            .set("Authorization", `Bearer ${token}`)
            .send({
                title: "Learn Angular",
                summary: "Angular introduction",
                body: "Angular is a frontend framework.",
                tags: []
            });

        expect(response.statusCode).toBe(403);
    });

});