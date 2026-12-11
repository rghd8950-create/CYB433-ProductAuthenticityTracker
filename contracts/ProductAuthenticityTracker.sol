// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract ProductAuthenticityTracker is AccessControl {
// Custom errors
    error ProductNotFound();
    error NotCurrentCustodian();
    error ProductIsStolen();
    error InvalidAddress();
    error InvalidRole();
    error RoleAlreadyAssigned();
    error RoleNotAssigned();
    error UseAddParticipant();
    error UseRemoveParticipant();
    error InvalidSerialHash();
    error InvalidMetadataHash();
    error ProductAlreadyRegistered();
    error SelfTransfer();
    error TransferAlreadyPending();
    error InvalidTransfer();
    error NotPendingCustodian();
    error NoPendingTransfer();
    error ProductNotStolen();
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
        uint64 registeredAt;
        address currentCustodian;
        Stage stage;
        bool stolen;
        address pendingCustodian;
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
        if (products[serialHash].manufacturer == address(0))
            revert ProductNotFound();
        _;
    }

    modifier onlyCustodian(bytes32 serialHash) {
        if (products[serialHash].currentCustodian != msg.sender)
            revert NotCurrentCustodian();
        _;
    }

    modifier notStolen(bytes32 serialHash) {
        if (products[serialHash].stolen)
            revert ProductIsStolen();
        _;
    }
    // 7. Participant management
    function addParticipant(
        address participant,
        bytes32 role
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {

        if (participant == address(0))
            revert InvalidAddress();

        if (
            role != MANUFACTURER_ROLE &&
            role != DISTRIBUTOR_ROLE &&
            role != RETAILER_ROLE
        ) revert InvalidRole();

        if (hasRole(role, participant))
            revert RoleAlreadyAssigned();

        _grantRole(role, participant);

        emit ParticipantAdded(participant, role);
    }

    function removeParticipant(
        address participant,
        bytes32 role
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {

        if (participant == address(0))
            revert InvalidAddress();

        if (
            role != MANUFACTURER_ROLE &&
            role != DISTRIBUTOR_ROLE &&
            role != RETAILER_ROLE
        ) revert InvalidRole();

        if (!hasRole(role, participant))
            revert RoleNotAssigned();

        _revokeRole(role, participant);

        emit ParticipantRemoved(participant, role);
    }

    // Route inherited role management through validated functions.
    function grantRole(
        bytes32,
        address
    ) public pure override {
        revert UseAddParticipant();
    }

    function revokeRole(
        bytes32,
        address
    ) public pure override {
        revert UseRemoveParticipant();
    }
   // 8. Product registration
    function registerProduct(
        bytes32 serialHash,
        bytes32 metadataHash
    ) external onlyRole(MANUFACTURER_ROLE) {

        if (serialHash == bytes32(0))
            revert InvalidSerialHash();

        if (metadataHash == bytes32(0))
            revert InvalidMetadataHash();

        if (products[serialHash].manufacturer != address(0))
            revert ProductAlreadyRegistered();

        products[serialHash] = Product({
            serialHash: serialHash,
            metadataHash: metadataHash,
            manufacturer: msg.sender,
            currentCustodian: msg.sender,
            pendingCustodian: address(0),
            registeredAt: uint64(block.timestamp),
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

        if (recipient == address(0))
            revert InvalidAddress();

        if (recipient == msg.sender)
            revert SelfTransfer();

        if (product.pendingCustodian != address(0))
            revert TransferAlreadyPending();

        if (!validTransfer(product, recipient))
            revert InvalidTransfer();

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

        if (product.pendingCustodian != msg.sender)
            revert NotPendingCustodian();

        if (!validTransfer(product, msg.sender))
            revert InvalidTransfer();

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
        if (products[serialHash].pendingCustodian == address(0))
            revert NoPendingTransfer();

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
        if (!products[serialHash].stolen)
            revert ProductNotStolen();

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