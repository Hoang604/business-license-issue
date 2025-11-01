import { network } from "hardhat";

async function main() {
  const { viem } = await network.connect();
  const helloWorld = await viem.deployContract("HelloWorld");

  console.log(`HelloWorld deployed to ${helloWorld.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});