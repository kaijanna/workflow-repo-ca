import { describe, it, expect, beforeEach } from "vitest";
import { getUserName } from "./getUserName";

describe("getUserName", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns the name when a user is saved in localStorage", () => {
    const user = { name: "annak" };
    localStorage.setItem("user", JSON.stringify(user));

    const result = getUserName();
    expect(result).toBe("annak");
  });

  it("returns null when no user is saved in localStorage", () => {
    const result = getUserName();
    expect(result).toBeNull();
  });
});
