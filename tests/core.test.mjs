import test from "node:test";
import assert from "node:assert/strict";
import {
  credentials,
  pageNumber,
  safeReturn,
  searchPattern,
} from "../app/lib/validation.mjs";

test("Credentials normalize email and respect bcrypt's byte limit", () => {
  const password = "ن".repeat(36);
  assert.equal(
    credentials.parse({ email: " A@Example.org ", password }).email,
    "a@example.org",
  );
  assert.equal(
    credentials.safeParse({ email: "a@example.org", password: password + "x" })
      .success,
    false,
  );
  assert.equal(
    credentials.safeParse({ email: "invalid", password }).success,
    false,
  );
});
test("Only return local dashboard paths", () => {
  assert.equal(
    safeReturn("https://example.org/dashboard?a=1"),
    "/dashboard?a=1",
  );
  for (const value of [
    "https://example.org/",
    "//example.org",
    "/dashboard/../login",
    "/dashboard-other",
  ])
    assert.equal(safeReturn(value), "/dashboard");
});
test("Invalid page numbers and SQL wildcard literals", () => {
  assert.equal(pageNumber("3"), 3);
  for (const value of ["-1", "2.2", "", null, Infinity])
    assert.equal(pageNumber(value), 1);
  assert.equal(searchPattern("a%b_c"), "%a\\%b\\_c%");
});
