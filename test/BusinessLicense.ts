import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { network } from "hardhat";
import { getAddress } from "viem";

describe("BusinessLicense", function () {
  async function deployBusinessLicense() {
    const { viem } = await network.connect();
    const [owner, otherAccount] = await viem.getWalletClients();
    const businessLicense = await viem.deployContract("BusinessLicense", [
      owner.account.address,
    ]);
    const publicClient = await viem.getPublicClient();

    return {
      businessLicense,
      owner,
      otherAccount,
      publicClient,
    };
  }

  describe("Deployment", function () {
    it("Should set the right government address", async function () {
      const { businessLicense, owner } = await deployBusinessLicense();
      const governmentAddress =
        (await businessLicense.read.government()) as `0x${string}`;
      assert.equal(
        getAddress(governmentAddress),
        getAddress(owner.account.address)
      );
    });

    it("Should have the correct name and symbol", async function () {
      const { businessLicense } = await deployBusinessLicense();
      assert.equal(await businessLicense.read.name(), "Business License");
      assert.equal(await businessLicense.read.symbol(), "GPKD");
    });
  });

  describe("Issuing a license", function () {
    it("Should allow the government to issue a license", async function () {
      const { businessLicense, owner, otherAccount } =
        await deployBusinessLicense();
      const to = otherAccount.account.address;
      const uri = "ipfs://some-hash";
      const hash =
        "0x1234567890123456789012345678901234567890123456789012345678901234";

      await businessLicense.write.issueLicense([to, uri, hash], {
        account: owner.account,
      });

      assert.equal(
        await businessLicense.read.ownerOf([BigInt(0)]),
        getAddress(to)
      );
      assert.equal(await businessLicense.read.tokenURI([BigInt(0)]), uri);
      assert.equal(
        await businessLicense.read.getMetadataHash([BigInt(0)]),
        hash
      );
    });

    it("Should not allow another account to issue a license", async function () {
      const { businessLicense, otherAccount } = await deployBusinessLicense();
      const to = otherAccount.account.address;
      const uri = "ipfs://some-hash";
      const hash =
        "0x1234567890123456789012345678901234567890123456789012345678901234";

      await assert.rejects(
        businessLicense.write.issueLicense([to, uri, hash], {
          account: otherAccount.account,
        }),
        (err) => {
          if (err instanceof Error) {
            return err.message.includes(
              "Only the government can call this function"
            );
          }
          return false;
        }
      );
    });
  });
});
