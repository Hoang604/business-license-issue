import hre from "hardhat";
import { getAddress } from "viem";

async function main() {
  const { viem } = await hre.network.connect();

  const contractAddress = process.env.CONTRACT_ADDRESS as `0x${string}`;
  const recipientAddress = process.env.RECIPIENT_ADDRESS as `0x${string}`;
  const licenseUri = process.env.LICENSE_URI;
  const licenseHash = process.env.LICENSE_HASH as `0x${string}`;

  if (!contractAddress || !recipientAddress || !licenseUri || !licenseHash) {
    console.error("Please set CONTRACT_ADDRESS, RECIPIENT_ADDRESS, LICENSE_URI, and LICENSE_HASH environment variables.");
    process.exitCode = 1;
    return;
  }

  console.log(`Connecting to BusinessLicense contract at ${contractAddress}...`);
  const businessLicense = await viem.getContractAt("BusinessLicense", contractAddress);

  const [deployer] = await viem.getWalletClients(); // Assuming deployer is the government
  const governmentAccount = deployer.account;

  console.log(`\n--- Issuing License ---`);
  console.log(`Government Account: ${getAddress(governmentAccount.address)}`);
  console.log(`Recipient:          ${recipientAddress}`);
  console.log(`URI:                ${licenseUri}`);
  console.log(`Hash:               ${licenseHash}`);

  try {
    const txHash = await businessLicense.write.issueLicense(
      [recipientAddress, licenseUri, licenseHash],
      { account: governmentAccount }
    );
    console.log(`Transaction sent! Hash: ${txHash}`);
    const publicClient = await viem.getPublicClient();
    await publicClient.waitForTransactionReceipt({ hash: txHash });
    console.log("✅ License issued successfully.");
  } catch (error) {
    console.error("❌ Failed to issue license: ", error);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
