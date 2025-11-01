# GovTech on Celo: The Verifiable Business License NFT

This project is not just a smart contract; it is a functional blueprint for revolutionizing public administration by transforming official credentials into secure, verifiable, on-chain assets. It demonstrates how to issue, manage, and verify a Business License as an ERC-721 Non-Fungible Token (NFT) on the Celo blockchain.

This repository serves as a high-quality, open-source reference for developers, governments, and organizations looking to build the next generation of digital public infrastructure.

## The Vision: Solving Real-World Inefficiency

In traditional systems, verifying an official document like a business license is a cumbersome, manual process involving:

- Physical paper documents prone to loss and forgery.
- Slow, costly verification requiring phone calls or in-person visits.
- Friction in economic activities, such as opening a bank account or establishing B2B partnerships.

This project addresses these challenges by creating a **single source of truth** on the blockchain. By representing a license as an NFT, we enable **instant, trustless, and programmatic verification** by anyone, anywhere in the world, without needing to consult a central authority.

## Why This Project is Novel and Necessary

This is more than just another NFT project. Its novelty lies in its practical application and adherence to architectural best practices for real-world adoption.

#### 1. A Blueprint for Modern GovTech

This repository provides a concrete implementation of "Credentials-as-NFTs," a powerful model that can be extended to all forms of official records, including academic degrees, property titles, certifications, and passports. It demonstrates a clear path to reducing bureaucracy, eliminating document fraud, and increasing administrative efficiency.

#### 2. Architectural Best Practices: On-Chain vs. Off-Chain

A critical feature of this design is the **deliberate separation of concerns**.

- **On-Chain Logic:** The smart contract handles only what it must: authenticating the issuer (the government) and creating an immutable record of ownership. This minimizes the attack surface and reduces gas costs, making the system secure and efficient.
- **Off-Chain Logic:** The sensitive and complex process of **citizen verification** (checking identity, tax status, etc.) is handled by a secure, private, off-chain system. This architecture ensures citizen data remains confidential while leveraging the blockchain for its core strengths: transparency and integrity of the final record.

#### 3. Built on a Modern, Type-Safe Stack

This project is engineered for developer productivity and contract security, utilizing a modern toolchain including Hardhat, TypeScript, and **Viem**. This provides a robust, type-safe development experience, reducing common errors and serving as a best-practice template for professional smart contract development on Celo.

## Celo Testnet Environment Configuration

This project is configured to interact with the **Celo Sepolia Testnet**, the recommended environment for Celo smart contract development.

### Celo Sepolia Testnet Parameters

To configure your wallet (e.g., MetaMask) for Celo Sepolia, use the following parameters:

| Parameter Name  | Verbatim Value                                |
| :-------------- | :-------------------------------------------- |
| Network Name    | Celo Sepolia                                  |
| Chain ID        | 11142220                                      |
| Currency Symbol | CELO                                          |
| RPC Endpoint    | `https://forno.celo-sepolia.celo-testnet.org` |
| Block Explorer  | `https://celo-sepolia.blockscout.com`         |

### Testnet Fund Acquisition (Faucet)

Acquire testnet CELO for gas fees from the following official faucets:

- **Google Cloud Web3 Faucet:** `https://cloud.google.com/application/web3/faucet/celo/sepolia`
- **Celo Sepolia Self-Serve Faucet:** `https://faucet.celo.org/celo-sepolia`

## Usage

### Running Tests

To run all the tests in the project, which validate the contract's logic and security, execute the following command:

```shell
npx hardhat test
```

### Deployment to Celo Sepolia

This project includes an Ignition module to deploy the `BusinessLicense` contract.

#### Prerequisites

Before deploying, ensure you have:

1.  **Celo Sepolia Testnet Funds:** The account associated with your `CELO_SEPOLIA_PRIVATE_KEY` must have sufficient testnet CELO to cover transaction fees.
2.  **Environment Variable:** Your project's `.env` file must contain your private key.
    ```
    CELO_SEPOLIA_PRIVATE_KEY=YOUR_PRIVATE_KEY_HERE
    ```

#### Deployment Steps

To deploy the `BusinessLicense` contract, execute the following command:

```bash
npx hardhat ignition deploy ignition/modules/BusinessLicense.ts --network celoSepolia
```

Upon successful deployment, Hardhat Ignition will output the address of the newly deployed `BusinessLicense` contract.

## Technology Stack

This project utilizes the following frameworks and libraries:

- **Solidity:** `0.8.28`
- **Hardhat:** `^3.0.10`
- **`viem`:** `^2.38.5`
- **`@nomicfoundation/hardhat-toolbox-viem`:** `^5.0.0`
- **OpenZeppelin Contracts:** `^5.4.0`
- **TypeScript:** `~5.8.0`
- **Node.js Test Runner:** (Built-in with Node.js `v22.20.0`)
- **`chai` (Assertion Library):** `^6.2.0`
