import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createExpressApp } from "../src/app/app.js";

// The app is built without connecting to MongoDB, so every assertion below
// runs offline and deterministically.
let server;
let baseUrl;

before(async () => {
    const app = createExpressApp();
    server = app.listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve) => server.close(resolve));
});

test("GET / responds with the health message", async () => {
    const response = await fetch(`${baseUrl}/`);

    assert.equal(response.status, 200);
    assert.equal(await response.text(), "Express Server was running");
});

test("protected routes reject requests without a token", async () => {
    const response = await fetch(`${baseUrl}/add-event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Anything" }),
    });

    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), {
        message: "OOps! Your are not authorized user!!!!!",
    });
});

test("routes without a token part also get a 401", async () => {
    const response = await fetch(`${baseUrl}/delete-event/64b000000000000000000000`, {
        method: "DELETE",
        headers: { Authorization: "Bearer" },
    });

    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), {
        message: "OOPs! You are not authorized user!!!.",
    });
});

test("unknown routes return the JSON 404 envelope", async () => {
    const response = await fetch(`${baseUrl}/definitely-not-a-route`);

    assert.equal(response.status, 404);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.equal(body.error.code, "NOT_FOUND");
});

test("public list endpoints report an uninitialized DB instead of crashing", async () => {
    const response = await fetch(`${baseUrl}/all-events`);

    assert.equal(response.status, 500);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.equal(body.message, "MongoDB collection is not initialized");
});

test("public list endpoints keep their legacy success flag", async () => {
    const response = await fetch(`${baseUrl}/recent-event`);

    // 500 because the DB is not connected in tests, but the envelope must
    // still match the original API contract.
    assert.equal(response.status, 500);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.equal(body.message, "MongoDB collection is not initialized");
});
