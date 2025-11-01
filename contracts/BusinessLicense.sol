// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

contract BusinessLicense is ERC721, ERC721URIStorage {
    uint256 private _tokenIdCounter;

    address public immutable government;

    mapping(uint256 => bytes32) public metadataHashes;

    modifier onlyGovernment() {
        require(
            msg.sender == government,
            "Only the government can call this function"
        );
        _;
    }

    constructor(address initialOwner) ERC721("Business License", "GPKD") {
        government = initialOwner;
    }

    function issueLicense(
        address to,
        string memory uri,
        bytes32 hash
    ) public onlyGovernment {
        uint256 tokenId = _tokenIdCounter;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        metadataHashes[tokenId] = hash;
        _tokenIdCounter++;
    }

    function getMetadataHash(uint256 tokenId) public view returns (bytes32) {
        return metadataHashes[tokenId];
    }

    // The following functions are overrides required by Solidity.

    function tokenURI(
        uint256 tokenId
    ) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(
        bytes4 interfaceId
    ) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
