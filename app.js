// Import viem from CDN using ES modules
import {
  createWalletClient,
  createPublicClient,
  custom,
  http,
} from "https://esm.sh/viem@2.21.54";

console.log("app.js loaded");

// Define Celo Sepolia chain configuration (Chain ID: 11142220)
const celoSepolia = {
  id: 11142220,
  name: "Celo Sepolia",
  network: "celo-sepolia",
  nativeCurrency: {
    decimals: 18,
    name: "CELO",
    symbol: "CELO",
  },
  rpcUrls: {
    default: {
      http: ["https://forno.celo-sepolia.celo-testnet.org"],
    },
    public: {
      http: ["https://forno.celo-sepolia.celo-testnet.org"],
    },
  },
  blockExplorers: {
    default: {
      name: "Celo Sepolia Explorer",
      url: "https://celo-sepolia.blockscout.com",
    },
  },
  testnet: true,
};

// --- STEP 1: Define Constants and Contract ABI ---

const contractAddress = "0xEA69aEedddEE1AcED167779B26548c91e89bBB34";

const contractABI = [
  {
    inputs: [
      {
        internalType: "address",
        name: "initialOwner",
        type: "address",
      },
    ],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "sender",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "ERC721IncorrectOwner",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "ERC721InsufficientApproval",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "approver",
        type: "address",
      },
    ],
    name: "ERC721InvalidApprover",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
    ],
    name: "ERC721InvalidOperator",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "ERC721InvalidOwner",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "receiver",
        type: "address",
      },
    ],
    name: "ERC721InvalidReceiver",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "sender",
        type: "address",
      },
    ],
    name: "ERC721InvalidSender",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "ERC721NonexistentToken",
    type: "error",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "approved",
        type: "address",
      },
      {
        indexed: true,
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "Approval",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "operator",
        type: "address",
      },
      {
        indexed: false,
        internalType: "bool",
        name: "approved",
        type: "bool",
      },
    ],
    name: "ApprovalForAll",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "uint256",
        name: "_fromTokenId",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "_toTokenId",
        type: "uint256",
      },
    ],
    name: "BatchMetadataUpdate",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "uint256",
        name: "_tokenId",
        type: "uint256",
      },
    ],
    name: "MetadataUpdate",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        indexed: true,
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "Transfer",
    type: "event",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "approve",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "balanceOf",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "getApproved",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "getMetadataHash",
    outputs: [
      {
        internalType: "bytes32",
        name: "",
        type: "bytes32",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "government",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
    ],
    name: "isApprovedForAll",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "string",
        name: "uri",
        type: "string",
      },
      {
        internalType: "bytes32",
        name: "hash",
        type: "bytes32",
      },
    ],
    name: "issueLicense",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    name: "metadataHashes",
    outputs: [
      {
        internalType: "bytes32",
        name: "",
        type: "bytes32",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "name",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "ownerOf",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "safeTransferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
      {
        internalType: "bytes",
        name: "data",
        type: "bytes",
      },
    ],
    name: "safeTransferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "operator",
        type: "address",
      },
      {
        internalType: "bool",
        name: "approved",
        type: "bool",
      },
    ],
    name: "setApprovalForAll",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "bytes4",
        name: "interfaceId",
        type: "bytes4",
      },
    ],
    name: "supportsInterface",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "symbol",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "tokenURI",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "transferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

// --- STEP 2: Get References to HTML Elements ---
console.log("Getting HTML elements...");
const connectWalletBtn = document.getElementById("connectWalletBtn");
const walletAddressDisplay = document.getElementById("walletAddress");
const issueLicenseBtn = document.getElementById("issueLicenseBtn");
const recipientAddressInput = document.getElementById("recipientAddress");
const licenseUriInput = document.getElementById("licenseUri");
const licenseHashInput = document.getElementById("licenseHash");
const statusMessageDisplay = document.getElementById("statusMessage");
console.log("HTML elements loaded.");

// --- STEP 3: Set Up the viem Client ---

let walletClient;
let publicClient;
let userAddress;

// --- STEP 4: Implement the connectWallet Function ---

async function connectWallet() {
  console.log("Connect wallet button clicked.");
  if (typeof window.ethereum === "undefined") {
    console.error("MetaMask is not installed.");
    statusMessageDisplay.textContent =
      "MetaMask is not installed. Please install it to use this DApp.";
    return;
  }

  try {
    statusMessageDisplay.textContent = "Connecting to wallet...";
    console.log("Requesting wallet connection...");

    // Use the imported viem functions
    walletClient = createWalletClient({
      chain: celoSepolia,
      transport: custom(window.ethereum),
    });

    publicClient = createPublicClient({
      chain: celoSepolia,
      transport: http(),
    });

    const [address] = await walletClient.requestAddresses();
    userAddress = address;
    console.log("Wallet connected:", userAddress);

    walletAddressDisplay.textContent = `Connected: ${userAddress.slice(
      0,
      6
    )}...${userAddress.slice(-4)}`;
    connectWalletBtn.textContent = "Connected";
    connectWalletBtn.disabled = true;
    issueLicenseBtn.disabled = false;
    statusMessageDisplay.textContent =
      "Wallet connected. Ready to issue licenses.";
  } catch (error) {
    console.error("Failed to connect wallet:", error);
    statusMessageDisplay.textContent = `Error connecting wallet: ${error.message}`;
  }
}

// --- STEP 5: Implement the issueLicense Function ---

async function issueLicense() {
  console.log("Issue license button clicked.");
  if (!walletClient || !userAddress) {
    console.error("Wallet not connected for issuing license.");
    statusMessageDisplay.textContent = "Please connect your wallet first.";
    return;
  }

  const recipientAddress = recipientAddressInput.value;
  const licenseUri = licenseUriInput.value;
  const licenseHash = licenseHashInput.value;

  console.log("Inputs:", { recipientAddress, licenseUri, licenseHash });

  if (!recipientAddress || !licenseUri || !licenseHash) {
    statusMessageDisplay.textContent =
      "Please fill in all license detail fields.";
    return;
  }

  if (!/^0x[a-fA-F0-9]{40}$/.test(recipientAddress)) {
    statusMessageDisplay.textContent = "Invalid recipient address format.";
    return;
  }
  if (!/^0x[a-fA-F0-9]{64}$/.test(licenseHash)) {
    statusMessageDisplay.textContent =
      "Invalid license hash format. Must be a 32-byte hex string (0x...).";
    return;
  }

  statusMessageDisplay.textContent =
    "Preparing transaction... Please check your wallet.";
  issueLicenseBtn.disabled = true;

  try {
    console.log("Simulating contract write...");
    const { request } = await publicClient.simulateContract({
      address: contractAddress,
      abi: contractABI,
      functionName: "issueLicense",
      args: [recipientAddress, licenseUri, licenseHash],
      account: userAddress,
    });

    console.log("Sending transaction...");
    const hash = await walletClient.writeContract(request);
    console.log("Transaction hash:", hash);

    statusMessageDisplay.textContent = `Transaction sent! Waiting for confirmation...\nTx Hash: ${hash}`;

    console.log("Waiting for transaction receipt...");
    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    console.log("Transaction receipt:", receipt);

    statusMessageDisplay.textContent = `Transaction confirmed! License issued successfully.\nBlock Number: ${receipt.blockNumber}`;
  } catch (error) {
    console.error("Failed to issue license:", error);
    statusMessageDisplay.textContent = `Error: ${
      error.shortMessage || error.message
    }`;
  } finally {
    issueLicenseBtn.disabled = false;
  }
}

// --- STEP 6: Attach Event Listeners ---
console.log("Attaching event listeners...");
connectWalletBtn.addEventListener("click", connectWallet);
issueLicenseBtn.addEventListener("click", issueLicense);
console.log("Event listeners attached.");
