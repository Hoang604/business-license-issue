import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const BusinessLicenseModule = buildModule("BusinessLicenseModule", (m) => {
  const initialOwner = m.getAccount(0);

  const businessLicense = m.contract("BusinessLicense", [initialOwner]);

  return { businessLicense };
});

export default BusinessLicenseModule;