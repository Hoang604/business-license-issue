import hre from "hardhat";
import { getAddress } from "viem";

async function main() {
  const { viem } = await hre.network.connect();

  const deployedContractAddress = process.env.CONTRACT_ADDRESS as `0x${string}`;
  if (!deployedContractAddress) {
    console.error("Please set the CONTRACT_ADDRESS environment variable.");
    process.exitCode = 1;
    return;
  }

  console.log(
    `Connecting to BusinessLicense contract at ${deployedContractAddress}...`
  );
  const businessLicense = await viem.getContractAt(
    "BusinessLicense",
    deployedContractAddress
  );

  const [deployer] = await viem.getWalletClients();
  const deployerAddress = getAddress(deployer.account.address);

  console.log("\n--- Verifying Government Address ---");
  const governmentAddress = await businessLicense.read.government();
  console.log(`Deployed Government Address: ${governmentAddress}`);
  console.log(`Deployer Account Address:    ${deployerAddress}`);
  if (governmentAddress === deployerAddress) {
    console.log("✅ Government address matches deployer's address.");
  } else {
    console.error("❌ Government address does NOT match deployer's address.");
    process.exitCode = 1;
    return;
  }

  console.log("\n--- Issuing a Sample License ---");
  const recipientAddress = deployerAddress;
  const sampleUri =
    "ipfs://bafybeihdwdcefgh4klptf7q33234567890123456789012345678901234"; // Example URI
  const sampleHash =
    "0x1234567890123456789012345678901234567890123456789012345678901234"; // Example hash

  console.log(`Issuing license to: ${recipientAddress}`);
  console.log(`URI: ${sampleUri}`);
  console.log(`Hash: ${sampleHash}`);

  try {
    const txHash = await businessLicense.write.issueLicense(
      [recipientAddress, sampleUri, sampleHash],
      { account: deployer.account }
    );
    console.log(`Transaction sent! Hash: ${txHash}`);
    const publicClient = await viem.getPublicClient();
    await publicClient.waitForTransactionReceipt({ hash: txHash });
    console.log("✅ Sample license issued successfully.");

    console.log("\n--- Verifying Issued License ---");
    const tokenId = 0n; // Assuming first issued token is 0
    const ownerOfToken = await businessLicense.read.ownerOf([tokenId]);
    const tokenUri = await businessLicense.read.tokenURI([tokenId]);
    const metadataHash = await businessLicense.read.getMetadataHash([tokenId]);

    console.log(`Token ID ${tokenId} Owner: ${ownerOfToken}`);
    console.log(`Token ID ${tokenId} URI:   ${tokenUri}`);
    console.log(`Token ID ${tokenId} Hash:  ${metadataHash}`);

    if (
      ownerOfToken === recipientAddress &&
      tokenUri === sampleUri &&
      metadataHash === sampleHash
    ) {
      console.log("✅ Issued license details verified.");
    } else {
      console.error("❌ Issued license details do NOT match.");
      process.exitCode = 1;
    }
  } catch (error) {
    console.error("❌ Failed to issue sample license or verify: ", error);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
