const test = require("node:test");
const assert = require("node:assert/strict");
const authorizeRoles = require("../middleware/authorizeRoles");
const rateLimit = require("../middleware/rateLimit");

function makeResponse() {
  return {
    statusCode: 200,
    payload: null,
    headers: {},
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.payload = payload; return this; },
    setHeader(name, value) { this.headers[name] = value; }
  };
}

test("owner is allowed to manage owner-only resources", () => {
  const req = { user: { role: "owner" } };
  const res = makeResponse();
  let continued = false;
  authorizeRoles("owner")(req, res, () => { continued = true; });
  assert.equal(continued, true);
  assert.equal(res.statusCode, 200);
});

test("staff cannot access manager-only resources", () => {
  const req = { user: { role: "staff" } };
  const res = makeResponse();
  let continued = false;
  authorizeRoles("owner", "manager")(req, res, () => { continued = true; });
  assert.equal(continued, false);
  assert.equal(res.statusCode, 403);
  assert.match(res.payload.message, /permission/i);
});

test("manager is allowed where manager access is configured", () => {
  const req = { user: { role: "manager" } };
  const res = makeResponse();
  let continued = false;
  authorizeRoles("owner", "manager")(req, res, () => { continued = true; });
  assert.equal(continued, true);
});

test("public endpoint rate limiter blocks excess attempts in a window", () => {
  const limiter = rateLimit({ windowMs: 60_000, max: 1 });
  const req = { ip: "rate-limit-test", baseUrl: "/api/users", path: "/register" };
  const firstResponse = makeResponse();
  const secondResponse = makeResponse();
  let firstContinued = false;
  let secondContinued = false;
  limiter(req, firstResponse, () => { firstContinued = true; });
  limiter(req, secondResponse, () => { secondContinued = true; });
  assert.equal(firstContinued, true);
  assert.equal(secondContinued, false);
  assert.equal(secondResponse.statusCode, 429);
});
