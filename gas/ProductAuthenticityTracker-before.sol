// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract ProductAuthenticityTracker is AccessControl {

    // 1. Roles
    bytes32 public constant MANUFACTURER_ROLE =
        keccak256("MANUFACTURER_ROLE");

    bytes32 public constant DISTRIBUTOR_ROLE =
        keccak256("DISTRIBUTOR_ROLE");

    bytes32 public constant RETAILER_ROLE =
        keccak256("RETAILER_ROLE");

    // 2. Product lifecycle
    enum Stage {
        Manufactured,
        Distributed,
        AtRetailer,
        Sold
    }

    // 3. Product data
    struct Product {
        bytes32 serialHash;
        bytes32 metadataHash;
        address manufacturer;
        address currentCustodian;
        address pendingCustodian;
        uint256 registeredAt;
        Stage stage;
        bool stolen;
    }

    mapping(bytes32 => Product) private products;

    // 4. Events
    event ParticipantAdded(
        address indexed participant,
        bytes32 indexed role
    );

    event ParticipantRemoved(
        address indexed participant,
        bytes32 indexed role
    );

    event ProductRegistered(
        bytes32 indexed serialHash,
        address indexed manufacturer
    );

    event TransferRequested(
        bytes32 indexed serialHash,
        address indexed from,
        address indexed to
    );

    event TransferAccepted(
        bytes32 indexed serialHash,
        address indexed from,
        address indexed to,
        Stage stage
    );

    event TransferCancelled(
        bytes32 indexed serialHash
    );

    event ProductReportedStolen(
        bytes32 indexed serialHash,
        address indexed reportedBy
    );

    event ProductRecovered(
        bytes32 indexed serialHash
    );

    // 5. Constructor
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    // 6. Custom modifiers
    modifier productExists(bytes32 serialHash) {
        require(
            products[serialHash].manufacturer != address(0),
            "Product does not exist"
        );
        _;
    }

    modifier onlyCustodian(bytes32 serialHash) {
        require(
            products[serialHash].currentCustodian == msg.sender,
            "Not current custodian"
        );
        _;
    }

    modifier notStolen(bytes32 serialHash) {
        require(
            !products[serialHash].stolen,
            "Product is stolen"
        );
        _;
    }

    // 7. Participant management
    function addParticipant(
        address participant,
        bytes32 role
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {

        require(participant != address(0), "Invalid address");

        require(
            role == MANUFACTURER_ROLE ||
            role == DISTRIBUTOR_ROLE ||
            role == RETAILER_ROLE,
            "Invalid role"
        );

        require(
            !hasRole(role, participant),
            "Role already assigned"
        );

        _grantRole(role, participant);

        emit ParticipantAdded(participant, role);
    }

    function removeParticipant(
        address participant,
        bytes32 role
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {

        require(participant != address(0), "Invalid address");

        require(
            role == MANUFACTURER_ROLE ||
            role == DISTRIBUTOR_ROLE ||
            role == RETAILER_ROLE,
            "Invalid role"
        );

        require(
            hasRole(role, participant),
            "Role not assigned"
        );

        _revokeRole(role, participant);

        emit ParticipantRemoved(participant, role);
    }

    // Route inherited role management through validated functions.
    function grantRole(
        bytes32,
        address
    ) public pure override {
        revert("Use addParticipant");
    }

    function revokeRole(
        bytes32,
        address
    ) public pure override {
        revert("Use removeParticipant");
    }

    // 8. Product registration
    function registerProduct(
        bytes32 serialHash,
        bytes32 metadataHash
    ) external onlyRole(MANUFACTURER_ROLE) {

        require(
            serialHash != bytes32(0),
            "Invalid serial hash"
        );

        require(
            metadataHash != bytes32(0),
            "Invalid metadata hash"
        );

        require(
            products[serialHash].manufacturer == address(0),
            "Product already registered"
        );

        products[serialHash] = Product({
            serialHash: serialHash,
            metadataHash: metadataHash,
            manufacturer: msg.sender,
            currentCustodian: msg.sender,
            pendingCustodian: address(0),
            registeredAt: block.timestamp,
            stage: Stage.Manufactured,
            stolen: false
        });

        emit ProductRegistered(serialHash, msg.sender);
    }

    // 9. Validate supply-chain transitions
    function validTransfer(
        Product storage product,
        address recipient
    ) internal view returns (bool) {

        if (product.stage == Stage.Manufactured) {
            return
                hasRole(
                    MANUFACTURER_ROLE,
                    product.currentCustodian
                ) &&
                hasRole(DISTRIBUTOR_ROLE, recipient);
        }

        if (product.stage == Stage.Distributed) {
            return
                hasRole(
                    DISTRIBUTOR_ROLE,
                    product.currentCustodian
                ) &&
                hasRole(RETAILER_ROLE, recipient);
        }

        if (product.stage == Stage.AtRetailer) {
            return hasRole(
                RETAILER_ROLE,
                product.currentCustodian
            );
        }

        return false;
    }

    // 10. Request custody transfer
    function requestTransfer(
        bytes32 serialHash,
        address recipient
    )
        external
        productExists(serialHash)
        onlyCustodian(serialHash)
        notStolen(serialHash)
    {
        Product storage product = products[serialHash];

        require(recipient != address(0), "Invalid address");

        require(
            recipient != msg.sender,
            "Cannot transfer to yourself"
        );

        require(
            product.pendingCustodian == address(0),
            "Transfer already pending"
        );

        require(
            validTransfer(product, recipient),
            "Invalid transfer"
        );

        product.pendingCustodian = recipient;

        emit TransferRequested(
            serialHash,
            msg.sender,
            recipient
        );
    }

    // 11. Accept custody transfer
    function acceptTransfer(
        bytes32 serialHash
    )
        external
        productExists(serialHash)
        notStolen(serialHash)
    {
        Product storage product = products[serialHash];

        require(
            product.pendingCustodian == msg.sender,
            "Not pending custodian"
        );

        require(
            validTransfer(product, msg.sender),
            "Invalid transfer"
        );

        address previousCustodian = product.currentCustodian;

        product.currentCustodian = msg.sender;
        product.pendingCustodian = address(0);

        product.stage = Stage(uint256(product.stage) + 1);

        emit TransferAccepted(
            serialHash,
            previousCustodian,
            msg.sender,
            product.stage
        );
    }

    // 12. Cancel custody transfer
    function cancelTransfer(
        bytes32 serialHash
    )
        external
        productExists(serialHash)
        onlyCustodian(serialHash)
        notStolen(serialHash)
    {
        require(
            products[serialHash].pendingCustodian != address(0),
            "No pending transfer"
        );

        products[serialHash].pendingCustodian = address(0);

        emit TransferCancelled(serialHash);
    }

    // 13. Report stolen product
    function reportStolen(
        bytes32 serialHash
    )
        external
        productExists(serialHash)
        onlyCustodian(serialHash)
        notStolen(serialHash)
    {
        Product storage product = products[serialHash];

        product.stolen = true;

        if (product.pendingCustodian != address(0)) {
            product.pendingCustodian = address(0);

            emit TransferCancelled(serialHash);
        }

        emit ProductReportedStolen(serialHash, msg.sender);
    }

    // 14. Recover stolen product
    function recoverProduct(
        bytes32 serialHash
    )
        external
        onlyRole(DEFAULT_ADMIN_ROLE)
        productExists(serialHash)
    {
        require(
            products[serialHash].stolen,
            "Product is not stolen"
        );

        products[serialHash].stolen = false;

        emit ProductRecovered(serialHash);
    }

    // 15. Public verification
    function verifyProduct(
        bytes32 serialHash
    ) external view returns (
        bool registered,
        bool stolen
    ) {
        Product storage product = products[serialHash];

        return (
            product.manufacturer != address(0),
            product.stolen
        );
    }

    // 16. Read product information
    function getProduct(
        bytes32 serialHash
    )
        external
        view
        productExists(serialHash)
        returns (Product memory)
    {
        return products[serialHash];
    }
}