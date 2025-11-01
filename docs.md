# Authoritative Guide to ERC-721 Development with the Modern Hardhat Stack

## Project Initialization and Environment Configuration

The foundation of any robust smart contract system lies in a well-configured and modern development environment. This section provides an exhaustive guide to establishing such an environment, tailored for professional Ethereum development. The process involves not only the installation of specific tools but also a deep understanding of their roles and interconnections within a cohesive, high-performance stack.

### The Modern Ethereum Development Stack: A Paradigm Shift

The technology stack specified for this guide represents a significant evolution in the Ethereum development ecosystem. It marks a deliberate shift from previously dominant toolchains toward a more integrated, performant, and type-safe workflow that mirrors best practices in mainstream software engineering. The convergence of tools like the Hardhat development environment, the Viem client library, and the native Node.js Test Runner signifies a maturation of the ecosystem, prioritizing developer experience and production-grade reliability.

This paradigm shift is driven by a demand for smaller application bundle sizes, superior performance, and first-class TypeScript support, which collectively reduce bugs and accelerate development cycles. The following table provides a comprehensive overview of each component in this modern stack, its specific version, its role within the project, and a direct link to its official, canonical documentation.

Component

Version

Role in Project

Canonical Documentation Link

**Solidity**

0.8.28

Smart contract programming language for the Ethereum Virtual Machine (EVM).

[docs.soliditylang.org/en/v0.8.28/](https://docs.soliditylang.org/en/v0.8.28/)

**Node.js**

22.20.0

JavaScript runtime environment for executing the development toolchain and tests.

[nodejs.org/api/](https://nodejs.org/api/)

**Hardhat**

3.0.10

Core development environment for compiling, testing, deploying, and debugging.

[hardhat.org/](https://hardhat.org/)

**viem**

2.38.5

A lightweight, performant TypeScript interface for interacting with Ethereum clients.

[viem.sh/](https://viem.sh/)

**OpenZeppelin Contracts**

5.4.0

A library of secure, audited, and reusable smart contract components.

[docs.openzeppelin.com/contracts/5.x/](https://docs.openzeppelin.com/contracts/5.x/)

**`@nomicfoundation/hardhat-toolbox-viem`**

5.0.0

A Hardhat plugin that bundles essential tools for a Viem-based workflow.

[www.npmjs.com/package/@nomicfoundation/hardhat-toolbox-viem](https://www.npmjs.com/package/@nomicfoundation/hardhat-toolbox-viem?activeTab=readme)

**Node.js Test Runner**

22.20.0

The built-in Node.js module for writing and executing test suites.

[nodejs.org/api/test.html](https://nodejs.org/api/test.html)

**Chai**

6.2.0

A BDD/TDD assertion library for validating test outcomes.

[www.chaijs.com/](https://www.chaijs.com/)

### Environment Prerequisites

A consistent and correctly versioned runtime environment is critical for reproducibility and for ensuring that all tools function as expected. The entire development stack described herein relies on a modern version of Node.js.

The required runtime is **Node.js v22.20.0** or a later compatible version within the v22.x Long-Term Support (LTS) release line. This specific version is crucial because the Node.js Test Runner is a built-in module, and its features, stability, and API are directly tied to the Node.js release version. Using the correct version ensures access to the expected testing functionalities and avoids compatibility issues with other dependencies.

- **Official Node.js v22.20.0 Release:** [https://nodejs.org/en/blog/release/v22.20.0/](https://nodejs.org/en/blog/release/v22.20.0/)
- **Official Node.js API Documentation Archive:** [https://nodejs.org/en/download/releases/](https://nodejs.org/en/download/releases/)

### Initializing a Hardhat Project with the Viem Toolbox

Hardhat simplifies project setup through an interactive initialization process. When combined with the `@nomicfoundation/hardhat-toolbox-viem` package, this process configures a complete, ready-to-use development environment with a single command. This toolbox is a curated meta-package that bundles a suite of essential plugins, including those for Viem integration, contract verification, and deployment, thereby abstracting away the complexity of manual configuration.

To begin, create an empty directory for the project and execute the initialization command:

Bash

    mkdir my-nft-project
    cd my-nft-project
    npx hardhat --init

This command initiates an interactive setup wizard. For the purposes of this guide, it is imperative to select the option corresponding to a modern, Viem-based workflow: **"A TypeScript Hardhat project using Node Test Runner and Viem"**.

Accepting this option automatically performs several key actions:

1.  It creates a `package.json` file.
2.  It installs Hardhat and the `@nomicfoundation/hardhat-toolbox-viem` package as development dependencies.
3.  It installs all necessary peer dependencies bundled within the toolbox, such as `@nomicfoundation/hardhat-viem`, `@nomicfoundation/hardhat-viem-assertions`, `@nomicfoundation/hardhat-ignition`, and `@nomicfoundation/hardhat-verify`.
4.  It generates a default project structure, including a `hardhat.config.ts` file, and example contracts, tests, and deployment modules.

While this high level of abstraction provides significant convenience, it is crucial for the professional developer to understand the constituent parts. The toolbox is not a monolithic entity but a collection of specialized plugins. Knowing that testing assertions are provided by `@nomicfoundation/hardhat-viem-assertions` or that deployments are managed by `@nomicfoundation/hardhat-ignition` is essential for effective debugging, customization, and extension of the development environment. This guide will conceptually "un-bundle" these components in their respective sections.

### Deconstructing the Hardhat Configuration (`hardhat.config.ts`)

The `hardhat.config.ts` file is the central control panel for the entire project. It governs everything from compiler settings to network connections and plugin behavior. The default file generated by the Viem toolbox provides a solid starting point.

A primary function of this file is to define network configurations under the `networks` object. This allows Hardhat to connect to various Ethereum networks, from a local, in-memory node to public testnets and mainnet. To connect to a remote EVM-compatible network (e.g., the Sepolia testnet), a JSON-RPC based configuration is required.

The following example demonstrates how to add a configuration for the Sepolia testnet, incorporating best practices for managing sensitive data like RPC URLs and private keys. Hardcoding these values is a significant security risk; instead, Hardhat's built-in configuration variables should be used.

TypeScript

    import { HardhatUserConfig, config as hardhatConfig } from "hardhat/config";
    import hardhatToolboxViem from "@nomicfoundation/hardhat-toolbox-viem";

    // Load configuration variables from.env file
    import "dotenv/config";

    const { SEPOLIA_RPC_URL, SEPOLIA_PRIVATE_KEY } = process.env;

    if (!SEPOLIA_RPC_URL ||!SEPOLIA_PRIVATE_KEY) {
      console.warn("Please set SEPOLIA_RPC_URL and SEPOLIA_PRIVATE_KEY in your.env file");
    }

    const config: HardhatUserConfig = {
      solidity: "0.8.28",
      plugins:,
      networks: {
        // Default network for local development
        hardhat: {
          // Configuration for the in-memory Hardhat Network
        },
        // Configuration for the Sepolia testnet
        sepolia: {
          type: "http", // Specifies a JSON-RPC based network
          url: SEPOLIA_RPC_URL |

    | "",
          accounts: SEPOLIA_PRIVATE_KEY? :,
          chainId: 11155111,
        },
      },
    };

    export default config;

This configuration requires a `.env` file in the project root to store the sensitive credentials:

SEPOLIA_RPC_URL="https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID"
SEPOLIA_PRIVATE_KEY="YOUR_SEPOLIA_ACCOUNT_PRIVATE_KEY"

- **Official Hardhat Configuration Documentation:** [https://hardhat.org/docs/reference/configuration](https://hardhat.org/docs/reference/configuration)

### Integrating OpenZeppelin Contracts

The OpenZeppelin Contracts library is the industry standard for secure, reusable smart contract components. It provides audited implementations of ERC standards, access control mechanisms, and various utility contracts. Integrating this library is a foundational step in building secure systems, as it aligns with the cryptographic principle of not "rolling your own" implementations of established standards.

To add the library to the project, execute the following command:

Bash

    npm install @openzeppelin/contracts

It is critical to use the installed code as-is, by importing it directly from the `node_modules` directory within the Solidity files. Copy-pasting code from online sources or modifying the library files locally is strongly discouraged, as it bypasses the security benefits of using a vetted, version-controlled package and introduces significant risk.

- **Official OpenZeppelin Contracts Documentation:** [https://docs.openzeppelin.com/contracts/5.x/](https://docs.openzeppelin.com/contracts/5.x/)

## Smart Contract Development with Solidity and OpenZeppelin

This section details the implementation of the ERC-721 smart contract. The approach emphasizes security and standards compliance by composing functionality from the OpenZeppelin Contracts library rather than implementing the ERC-721 standard from scratch. This methodology leverages the extensive auditing and community vetting of the OpenZeppelin library, allowing the developer to focus on the unique business logic of their application.

### Solidity v0.8.28 Fundamentals for ERC-721

A firm grasp of core Solidity concepts is essential before writing the contract. Solidity is a statically-typed, object-oriented language designed to run on the EVM. The 0.8.x series of the compiler introduced several critical safety features, most notably built-in checked arithmetic for overflow and underflow protection. This change renders external `SafeMath` libraries, which were ubiquitous in older codebases, obsolete and unnecessary.

The following fundamental concepts are particularly relevant for ERC-721 development. Each point links to the official Solidity v0.8.28 documentation for an authoritative reference.

- **Contract Structure:** A contract is the fundamental building block in Solidity, analogous to a class in other object-oriented languages. It contains state variables, functions, and events. The `constructor` is a special, optional function that is executed only once when the contract is deployed.

  - **Documentation:**([https://docs.soliditylang.org/en/v0.8.28/contracts.html](https://docs.soliditylang.org/en/v0.8.28/contracts.html))

- **Core Data Types:**

  - `address`: A 20-byte value representing an Ethereum account.
  - `uint256`: The standard 256-bit unsigned integer used for token IDs, balances, and numerical values.
  - `string`: A dynamic-length UTF-8 encoded string, typically used for token metadata URIs.
  - `mapping`: A hash table-like data structure used to associate keys with values, such as mapping a token ID to its owner's address.
  - **Documentation:**([https://docs.soliditylang.org/en/v0.8.28/types.html](https://docs.soliditylang.org/en/v0.8.28/types.html))

- **Function Visibility:** Visibility specifiers control how functions can be called:

  - `public`: Callable internally and via external transactions.
  - `external`: Callable only via external transactions.
  - `internal`: Callable only from within the current contract and its derivatives.
  - `private`: Callable only from within the current contract.
  - **Documentation:** [Visibility and Getters](https://docs.soliditylang.org/en/v0.8.28/contracts.html#visibility-and-getters)

- **Error Handling:** The `require` statement is used to validate conditions (e.g., inputs, permissions). If a `require` check fails, it reverts the transaction, undoing all state changes and refunding the remaining gas.

  - **Documentation:**([https://docs.soliditylang.org/en/v0.8.28/control-structures.html#error-handling-assert-require-revert-and-exceptions](https://docs.soliditylang.org/en/v0.8.28/control-structures.html#error-handling-assert-require-revert-and-exceptions))

- **Events:** Events are a mechanism for contracts to log information to the blockchain. These logs are stored on-chain but are not accessible from within contracts. They are crucial for off-chain services and user interfaces to listen for and react to contract state changes. The `event` keyword declares an event, and `emit` triggers it.

  - **Documentation:** [Events](https://docs.soliditylang.org/en/v0.8.28/contracts.html#events)

### Implementing the Core ERC-721 Contract

The implementation begins by creating a new Solidity file, `contracts/MyNFT.sol`. This file will define a contract that inherits its core ERC-721 functionality from the OpenZeppelin library. For managing token metadata, the `ERC721URIStorage` extension is a common and flexible choice, as it allows each token to have a unique URI.

The initial structure of the contract demonstrates the correct import paths and the inheritance from `ERC721` and `ERC721URIStorage`. The `ERC721` constructor requires two arguments: the full name of the token collection and its symbol.

Solidity

    // SPDX-License-Identifier: MIT
    pragma solidity ^0.8.28;

    import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
    import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

    contract MyNFT is ERC721, ERC721URIStorage {
        constructor(address initialOwner) ERC721("MyNFT", "MNFT") {
            // Constructor logic will be added here
        }

        // Contract functions will be added here
    }

This compositional approach is a cornerstone of modern smart contract security. By building upon the audited `ERC721` base, the developer avoids the significant risks associated with re-implementing complex token transfer and ownership logic.

### Core Functionality: Secure Minting and Metadata Management

The primary function of an NFT contract is to create new tokens (minting) and associate them with metadata. The OpenZeppelin library provides internal functions for these operations: `_safeMint` for creating and assigning a new token, and `_setTokenURI` for linking it to its metadata.

A public-facing minting function must be created to expose this functionality. This function will be responsible for assigning a new token ID, calling `_safeMint` to create the token, and calling `_setTokenURI` to set its metadata URI. The `tokenURI` typically points to a JSON file that conforms to the "ERC721 Metadata JSON Schema," which contains attributes like the token's name, description, and image URL.

The following implementation introduces a `safeMint` function and a counter to ensure unique token IDs. Initially, this function will be left unrestricted to illustrate a common security flaw, which will be addressed in the subsequent section on access control.

Solidity

    //... imports and contract definition...
    import {Counters} from "@openzeppelin/contracts/utils/Counters.sol";

    contract MyNFT is ERC721, ERC721URIStorage {
        using Counters for Counters.Counter;
        Counters.Counter private _tokenIdCounter;

        constructor(address initialOwner) ERC721("MyNFT", "MNFT") {
            //...
        }

        function safeMint(address to, string memory uri) public {
            uint256 tokenId = _tokenIdCounter.current();
            _tokenIdCounter.increment();
            _safeMint(to, tokenId);
            _setTokenURI(tokenId, uri);
        }

        // Required override for ERC721URIStorage
        function _update(address to, uint256 tokenId, address auth)
            internal
            override(ERC721, ERC721URIStorage)
            returns (address)
        {
            return super._update(to, tokenId, auth);
        }

        // Required override for ERC721URIStorage
        function tokenURI(uint256 tokenId)
            public
            view
            override(ERC721, ERC721URIStorage)
            returns (string memory)
        {
            return super.tokenURI(tokenId);
        }
    }

In its current state, _any_ account can call `safeMint`, which is a critical vulnerability.

### Implementing Robust Access Control with `AccessControl`

To secure the `safeMint` function, a robust permissioning system is required. While a simple `Ownable` pattern (restricting an action to a single owner address) is common, it lacks flexibility for more complex systems. A superior approach for most applications is Role-Based Access Control (RBAC), provided by OpenZeppelin's `AccessControl` contract.

RBAC allows for the creation of multiple roles with granular permissions. For this contract, a `MINTER_ROLE` will be defined. Only accounts granted this role will be permitted to call `safeMint`. This pattern is significantly more extensible than `Ownable`; in the future, the `MINTER_ROLE` could be granted to other smart contracts, a multi-signature wallet, or a decentralized autonomous organization (DAO) without changing the core contract logic.

The implementation involves three steps:

1.  Inherit from the `AccessControl` contract.
2.  Define a unique `bytes32` identifier for the `MINTER_ROLE`.
3.  In the constructor, grant the `MINTER_ROLE` to an initial account (typically the contract deployer) using the `_grantRole` function.
4.  Protect the `safeMint` function with the `onlyRole(MINTER_ROLE)` modifier.

- **Official `AccessControl` Guide:** [https://docs.openzeppelin.com/contracts/5.x/access-control](https://docs.openzeppelin.com/contracts/5.x/access-control)

The refactored contract demonstrates this secure pattern:

Solidity

    //... pragma and imports...
    import {AccessControl, AccessControlDefaultAdminRules} from "@openzeppelin/contracts/access/AccessControl.sol";

    contract MyNFT is ERC721, ERC721URIStorage, AccessControlDefaultAdminRules {
        //... counter...

        bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

        constructor(
            address initialOwner
        )
            ERC721("MyNFT", "MNFT")
            AccessControlDefaultAdminRules(1 days, initialOwner)
        {
            _grantRole(MINTER_ROLE, initialOwner);
        }

        function safeMint(address to, string memory uri) public onlyRole(MINTER_ROLE) {
            //... minting logic...
        }

        //... overrides...
    }

This implementation uses `AccessControlDefaultAdminRules` which is a secure extension of `AccessControl` that enforces best practices for managing the admin role.

### Final Contract Code and Compilation

The following is the complete, secure, and production-ready source code for the `MyNFT.sol` contract, incorporating all the concepts discussed.

Solidity

    // SPDX-License-Identifier: MIT
    pragma solidity ^0.8.28;

    import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
    import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
    import {AccessControl, AccessControlDefaultAdminRules} from "@openzeppelin/contracts/access/AccessControl.sol";
    import {Counters} from "@openzeppelin/contracts/utils/Counters.sol";

    contract MyNFT is ERC721, ERC721URIStorage, AccessControlDefaultAdminRules {
        using Counters for Counters.Counter;
        Counters.Counter private _tokenIdCounter;

        bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");

        constructor(
            address initialOwner
        )
            ERC721("MyNFT", "MNFT")
            AccessControlDefaultAdminRules(1 days, initialOwner)
        {
            _grantRole(MINTER_ROLE, initialOwner);
        }

        function safeMint(address to, string memory uri) public onlyRole(MINTER_ROLE) {
            uint256 tokenId = _tokenIdCounter.current();
            _tokenIdCounter.increment();
            _safeMint(to, tokenId);
            _setTokenURI(tokenId, uri);
        }

        // The following functions are overrides required by Solidity.

        function _update(address to, uint256 tokenId, address auth)
            internal
            override(ERC721, ERC721URIStorage)
            returns (address)
        {
            return super._update(to, tokenId, auth);
        }

        function tokenURI(uint256 tokenId)
            public
            view
            override(ERC721, ERC721URIStorage)
            returns (string memory)
        {
            return super.tokenURI(tokenId);
        }

        function supportsInterface(bytes4 interfaceId)
            public
            view
            override(ERC721, ERC721URIStorage, AccessControl)
            returns (bool)
        {
            return super.supportsInterface(interfaceId);
        }
    }

To compile the contract, navigate to the project root in the terminal and run the Hardhat `compile` task. Hardhat will automatically detect the Solidity version specified in `hardhat.config.ts`, download the correct compiler, and generate the Application Binary Interface (ABI) and bytecode artifacts in the `artifacts/` directory.

Bash

    npx hardhat compile

## Comprehensive Contract Testing

A rigorous testing suite is the most critical component for ensuring the security and correctness of a smart contract. This section provides an exhaustive guide to writing tests using the modern TypeScript-based stack provided by Hardhat, which integrates the native Node.js Test Runner, the Viem client library, and the Chai assertion library.

### The Testing Philosophy: Unit vs. Integration

Hardhat 3's architecture is designed to support a hybrid testing strategy. It facilitates both low-level unit tests written directly in Solidity and higher-level integration tests written in TypeScript.

- **Solidity Unit Tests:** These are fast and ideal for testing internal functions and complex mathematical logic in isolation. They run directly within the EVM without the overhead of JSON-RPC communication.
- **TypeScript Integration Tests:** These tests more accurately simulate how external actors (such as a dApp frontend or a backend service) will interact with the contract. They execute in a Node.js environment, communicate with the contract via JSON-RPC, and test the contract's public-facing API.

This guide focuses on the TypeScript integration testing approach, as it provides a more holistic validation of the contract's behavior as part of a larger system.

### Writing TypeScript Tests: The Modern Stack

The `@nomicfoundation/hardhat-toolbox-viem` package configures a powerful and cohesive testing environment. The Hardhat Runtime Environment (HRE) serves as the central nervous system, providing a stateful context that abstracts away network connections and client instantiation. Through the `@nomicfoundation/hardhat-viem` plugin, the HRE is extended with a `viem` object (`hre.viem`), which provides pre-configured Viem Public and Wallet Clients connected to the in-memory Hardhat Network.

Tests are structured using the `describe` and `it` functions imported from the native `node:test` module. A common and highly effective pattern for ensuring test isolation and efficiency is the use of "fixtures." A fixture is an asynchronous function that sets up a desired initial state (e.g., deploying the contract) and is executed only once. The state is then snapshotted, and each test reverts to this clean state before running, which is significantly faster than redeploying the contract for every single test case. The `loadFixture` helper, provided by `@nomicfoundation/hardhat-network-helpers`, manages this process seamlessly.

The anatomy of a test file, `test/MyNFT.test.ts`, begins with setting up this deployment fixture:

TypeScript

    import { loadFixture } from "@nomicfoundation/hardhat-toolbox-viem/network-helpers";
    import { expect } from "chai";
    import hre from "hardhat";
    import { getAddress } from "viem";

    describe("MyNFT", function () {
      // We define a fixture to reuse the same setup in every test.
      async function deployMyNFTFixture() {
        // Get signers from Hardhat's Viem integration
        const [owner, otherAccount] = await hre.viem.getWalletClients();

        // Deploy the MyNFT contract
        const myNFT = await hre.viem.deployContract("MyNFT", [owner.account.address]);

        const publicClient = await hre.viem.getPublicClient();

        return {
          myNFT,
          owner,
          otherAccount,
          publicClient,
        };
      }

      // Test suites will be added here
    });

### Advanced Assertion Patterns with Chai and Viem

The combination of Chai v6.2.0 and the `@nomicfoundation/hardhat-viem-assertions` plugin creates a testing experience that is not only powerful but also fully type-safe. Viem's ability to infer types from the contract's ABI means that when writing tests, the TypeScript compiler and editor can provide autocompletion and type-checking for function names, arguments, and return values. This tight feedback loop between the contract's code and the test suite dramatically reduces runtime errors and improves developer productivity.

The following are canonical examples of the most critical assertion patterns for smart contract testing.

- **Validating State Changes:** This involves calling a contract function that modifies state and then reading that state to confirm it has changed as expected.

  TypeScript

      it("Should set the right owner upon deployment", async function () {
        const { myNFT, owner } = await loadFixture(deployMyNFTFixture);
        const minterRole = await myNFT.read.MINTER_ROLE();

        expect(await myNFT.read.hasRole()).to.be.true;
      });

- **Testing for Reverts (Exception Handling):** A crucial aspect of testing is ensuring that functions fail correctly when they should. The `hardhat-viem-assertions` plugin provides a `revertedWith` matcher that can check for specific custom error messages, which is a best practice in modern Solidity.

  TypeScript

      it("Should revert if another account tries to mint", async function () {
        const { myNFT, otherAccount } = await loadFixture(deployMyNFTFixture);
        const minterRole = await myNFT.read.MINTER_ROLE();

        await expect(
          myNFT.write.safeMint([otherAccount.account.address, "ipfs://token1"])
        ).to.be.revertedWith(
          `AccessControl: account ${getAddress(otherAccount.account.address)} is missing role ${minterRole}`
        );
      });

- **Asserting Event Emission:** Events are the primary way smart contracts communicate with the outside world. The `emit` matcher allows tests to verify that a specific event was emitted with the correct arguments.

  TypeScript

      it("Should emit a Transfer event upon successful mint", async function () {
        const { myNFT, owner, otherAccount } = await loadFixture(deployMyNFTFixture);
        const zeroAddress = "0x0000000000000000000000000000000000000000";
        const tokenId = 0n;

        await expect(myNFT.write.safeMint([otherAccount.account.address, "ipfs://token1"]))
         .to.emit(myNFT, "Transfer")
         .withArgs(zeroAddress, otherAccount.account.address, tokenId);
      });

- **Official Chai BDD API Documentation:** [https://www.chaijs.com/api/bdd/](https://www.chaijs.com/api/bdd/)

### The Complete Test Suite for `MyNFT.sol`

A comprehensive test suite should cover every function and access control modifier, including both success and failure scenarios. The following is the complete test file for `MyNFT.sol`, organized into logical `describe` blocks. This file serves as a practical, production-grade template.

TypeScript

    import {
      loadFixture,
    } from "@nomicfoundation/hardhat-toolbox-viem/network-helpers";
    import { expect } from "chai";
    import hre from "hardhat";
    import { getAddress, zeroAddress } from "viem";

    describe("MyNFT", function () {
      async function deployMyNFTFixture() {
        const [owner, otherAccount] = await hre.viem.getWalletClients();
        const myNFT = await hre.viem.deployContract("MyNFT", [owner.account.address]);
        const publicClient = await hre.viem.getPublicClient();
        return { myNFT, owner, otherAccount, publicClient };
      }

      describe("Deployment", function () {
        it("Should set the correct name and symbol", async function () {
          const { myNFT } = await loadFixture(deployMyNFTFixture);
          expect(await myNFT.read.name()).to.equal("MyNFT");
          expect(await myNFT.read.symbol()).to.equal("MNFT");
        });

        it("Should grant the MINTER_ROLE to the deployer", async function () {
          const { myNFT, owner } = await loadFixture(deployMyNFTFixture);
          const minterRole = await myNFT.read.MINTER_ROLE();
          expect(await myNFT.read.hasRole()).to.be.true;
        });
      });

      describe("Minting", function () {
        it("Should allow an account with MINTER_ROLE to mint", async function () {
          const { myNFT, owner, otherAccount } = await loadFixture(deployMyNFTFixture);
          const tokenId = 0n;

          await myNFT.write.safeMint([otherAccount.account.address, "ipfs://token1"]);

          expect(await myNFT.read.ownerOf([tokenId])).to.equal(getAddress(otherAccount.account.address));
          expect(await myNFT.read.tokenURI([tokenId])).to.equal("ipfs://token1");
        });

        it("Should increment token IDs sequentially", async function () {
          const { myNFT, owner } = await loadFixture(deployMyNFTFixture);

          await myNFT.write.safeMint([owner.account.address, "uri1"]);
          await myNFT.write.safeMint([owner.account.address, "uri2"]);

          expect(await myNFT.read.ownerOf([0n])).to.equal(getAddress(owner.account.address));
          expect(await myNFT.read.ownerOf([1n])).to.equal(getAddress(owner.account.address));
        });

        it("Should emit a Transfer event upon successful mint", async function () {
          const { myNFT, owner, otherAccount } = await loadFixture(deployMyNFTFixture);
          const tokenId = 0n;

          await expect(myNFT.write.safeMint([otherAccount.account.address, "ipfs://token1"]))
           .to.emit(myNFT, "Transfer")
           .withArgs(zeroAddress, getAddress(otherAccount.account.address), tokenId);
        });
      });

      describe("Access Control", function () {
        it("Should revert minting if caller does not have MINTER_ROLE", async function () {
          const { myNFT, otherAccount } = await loadFixture(deployMyNFTFixture);
          const minterRole = await myNFT.read.MINTER_ROLE();

          // The contract is deployed by `owner`, so `otherAccount` does not have the MINTER_ROLE
          const myNFTAsOther = await hre.viem.getContractAt("MyNFT", myNFT.address, { client: { wallet: otherAccount } });

          await expect(
            myNFTAsOther.write.safeMint([otherAccount.account.address, "ipfs://token1"])
          ).to.be.revertedWith(
            `AccessControl: account ${getAddress(otherAccount.account.address).toLowerCase()} is missing role ${minterRole}`
          );
        });

        it("Should allow admin to grant and revoke MINTER_ROLE", async function () {
          const { myNFT, owner, otherAccount } = await loadFixture(deployMyNFTFixture);
          const minterRole = await myNFT.read.MINTER_ROLE();

          // Grant role
          await myNFT.write.grantRole();
          expect(await myNFT.read.hasRole()).to.be.true;

          // Revoke role
          await myNFT.write.revokeRole();
          expect(await myNFT.read.hasRole()).to.be.false;
        });
      });
    });

## Contract Deployment and Post-Deployment Interaction

The final stage of the development lifecycle involves deploying the compiled smart contract to a live blockchain network and subsequently interacting with it. This section details the use of Hardhat Ignition for robust, declarative deployments, followed by contract verification and interaction using Hardhat scripts.

### Introduction to Hardhat Ignition: Declarative Deployments

The Ethereum ecosystem is transitioning from fragile, imperative deployment scripts to more robust, declarative deployment systems. Hardhat Ignition is at the forefront of this shift. It is the recommended deployment system for Hardhat 3 projects, bundled within the `hardhat-toolbox-viem` package.

Unlike a traditional script that executes a sequence of commands (`deploy contract A`, `call function on A`, `deploy contract B`), an Ignition module defines the desired _end state_ of the deployment. The Ignition engine then determines the most efficient and reliable path to achieve that state. This declarative approach provides several key advantages:

- **Idempotency:** Rerunning a deployment will not attempt to redeploy contracts that are already on-chain with the correct state. It will only execute the necessary steps to reach the target state.
- **Robustness:** Ignition can handle temporary network issues and can resume a failed deployment from where it left off.
- **Dependency Management:** It automatically resolves dependencies between deployment actions, ensuring contracts are deployed and configured in the correct order.

This methodology treats deployment as a formal, engineered process rather than a one-off, brittle script, which is essential for complex, production-grade systems.

### Crafting an Ignition Deployment Module

Deployments in Ignition are defined within module files, which are TypeScript or JavaScript files typically located in the `ignition/modules/` directory. The core of a module is the `buildModule` function, which provides a module builder object (`m`) used to define the deployment steps.

The primary function used is `m.contract()`, which declares that a specific contract should be deployed. Any constructor arguments required by the contract are passed as an array in the second parameter.

For the `MyNFT` contract, the constructor requires the address of the `initialOwner` to grant the `DEFAULT_ADMIN_ROLE`. The module must be configured to pass the deployer's address to this argument.

The following code for `ignition/modules/DeployMyNFT.ts` demonstrates this:

TypeScript

    import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

    const MyNFTModule = buildModule("MyNFTModule", (m) => {
      // Get the deployer account from the module parameters
      const initialOwner = m.getAccount(0);

      // Define the deployment of the MyNFT contract, passing the deployer's address to the constructor
      const myNFT = m.contract("MyNFT", [initialOwner]);

      // Return the deployed contract instance for other modules or scripts to reference
      return { myNFT };
    });

    export default MyNFTModule;

### Executing the Deployment

Deployments are executed from the command line using the `hardhat ignition deploy` task. This command requires the path to the module file and a `--network` flag to specify the target network, which must correspond to an entry in the `hardhat.config.ts` file.

- **Deploying to a Local Development Node:** First, start a local Hardhat node in a separate terminal:

  Bash

      npx hardhat node

  Then, in the main project terminal, execute the deployment against the `localhost` network:

  Bash

      npx hardhat ignition deploy./ignition/modules/DeployMyNFT.ts --network localhost

- **Deploying to a Public Testnet:** To deploy to a public network like Sepolia, ensure the `sepolia` network is configured in `hardhat.config.ts` and the `.env` file contains a valid RPC URL and a private key for an account funded with Sepolia ETH. Then, run the deployment command specifying the `sepolia` network:

  Bash

      npx hardhat ignition deploy./ignition/modules/DeployMyNFT.ts --network sepolia

  Upon successful execution, Ignition will output the address of the newly deployed `MyNFT` contract.

### Verifying the Contract on a Block Explorer

Source code verification is a critical post-deployment step that enhances transparency and trust. It publishes the contract's Solidity code to a block explorer like Etherscan, allowing users to read the code and interact with the contract directly through the explorer's interface.

The `@nomicfoundation/hardhat-verify` plugin, included in the toolbox, automates this process. First, the plugin must be configured with an Etherscan API key in `hardhat.config.ts`. As with other sensitive data, this should be managed via environment variables.

Add the `etherscan` configuration to `hardhat.config.ts`:

TypeScript

    //... imports and other config...

    const { ETHERSCAN_API_KEY } = process.env;

    const config: HardhatUserConfig = {
      //... solidity, plugins, networks...
      etherscan: {
        apiKey: ETHERSCAN_API_KEY |

    | "",
      },
    };

    export default config;

After deploying the contract to a public testnet and obtaining its address, run the `verify` task. The task requires the contract address and any constructor arguments used during deployment.

Bash

    npx hardhat verify --network sepolia <DEPLOYED_CONTRACT_ADDRESS> <CONSTRUCTOR_ARG_1>

For the `MyNFT` contract, the constructor argument is the `initialOwner` address.

### Post-Deployment Interaction with Hardhat Scripts

After deployment, it is often necessary to perform administrative tasks or interact with the contract programmatically. Hardhat scripts, executed with the `npx hardhat run` command, are ideal for this purpose. These scripts have full access to the Hardhat Runtime Environment, enabling them to use Viem to connect to a live network and interact with an already-deployed contract.

The following example script, `scripts/mint-nft.ts`, demonstrates how to interact with the deployed `MyNFT` contract to mint a new token. It uses `hre.viem.getContractAt()` to create a Viem contract instance attached to the live contract address.

TypeScript

    import hre from "hardhat";
    import { getAddress } from "viem";

    async function main() {
      const deployedContractAddress = "0xYourDeployedContractAddress"; // Replace with actual address
      const recipientAddress = "0xRecipientAddress"; // Replace with the desired recipient
      const tokenUri = "ipfs://bafyreihdwdcefgh4"; // Replace with actual metadata URI

      console.log(`Attaching to contract at ${deployedContractAddress}...`);

      const myNFT = await hre.viem.getContractAt("MyNFT", deployedContractAddress);

      const [minter] = await hre.viem.getWalletClients();
      console.log(`Using minter account: ${minter.account.address}`);

      console.log(`Minting a new NFT for ${recipientAddress}...`);

      const txHash = await myNFT.write.safeMint([
        getAddress(recipientAddress),
        tokenUri,
      ]);

      console.log(`Transaction sent! Hash: ${txHash}`);
      console.log("Waiting for transaction confirmation...");

      const publicClient = await hre.viem.getPublicClient();
      const receipt = await publicClient.waitForTransactionReceipt({ hash: txHash });

      console.log(`Transaction confirmed in block ${receipt.blockNumber}.`);
    }

    main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });

To execute this script against the Sepolia testnet, use the following command:

Bash

    npx hardhat run scripts/mint-nft.ts --network sepolia

This completes the full development lifecycle, demonstrating a unified interface—centered on the HRE and Viem—from local testing through live, on-chain interaction. This consistency reduces cognitive overhead and reinforces a single set of powerful concepts that apply across all stages of development.

## Conclusion

The modern Ethereum development stack, centered around Hardhat, Viem, and OpenZeppelin, represents a significant leap forward in professionalism, security, and developer efficiency. This guide has provided an authoritative walkthrough of the complete ERC-721 smart contract lifecycle, from initial project setup to post-deployment interaction, adhering strictly to canonical documentation and industry best practices.

The analysis reveals a clear trajectory in the Web3 ecosystem toward more integrated and robust tooling. The shift from imperative scripting to declarative systems like Hardhat Ignition for deployment, the deep integration of type-safe libraries like Viem at every stage, and the native inclusion of testing frameworks within the core runtime all point to a maturing development landscape. Security is no longer an ad-hoc process but is engineered into the workflow through the principle of composition, leveraging audited libraries like OpenZeppelin Contracts as foundational building blocks.

For developers, this means the required skillset is evolving. Proficiency is less about implementing low-level protocol details from scratch and more about architecting secure, extensible systems by composing trusted components. A deep understanding of access control patterns, the benefits of declarative systems, and the nuances of a type-safe testing environment are now paramount. The Hardhat Runtime Environment, acting as a unified context across testing, scripting, and deployment, is the central pillar of this modern workflow. Mastering its capabilities and the ecosystem of plugins it supports is key to building reliable, secure, and maintainable smart contract applications. This guide serves as a definitive reference for that mastery.
