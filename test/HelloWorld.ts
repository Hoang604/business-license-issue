import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { network } from "hardhat";

describe("HelloWorld", function () {
  it("Should return the new greeting once it's changed", async function () {
    const { viem } = await network.connect();
    const helloWorld = await viem.deployContract("HelloWorld");

    const greeting = await helloWorld.read.greet();

    assert.equal(greeting, "Hello World!");
  });
});