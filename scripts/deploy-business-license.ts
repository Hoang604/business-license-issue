import { network } from "hardhat";

async function main() {
    const { viem } = await network.connect();
    const [deployer] = await viem.getWalletClients();
    const businessLicense = await viem.deployContract("BusinessLicense", [deployer.account.address]);

    console.log(`BusinessLicense deployed to ${businessLicense.address}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});