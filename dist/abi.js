// Auto-synced from Hardhat artifacts for the current OTC V3 contracts.
// Regenerate after contract ABI changes.
export const portfolioConfigAbiComponents = [
    {
        "components": [
            {
                "internalType": "address",
                "name": "partyA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyB",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "collateralToken",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "portfolioSalt",
                "type": "bytes32"
            },
            {
                "internalType": "uint64",
                "name": "activationDeadline",
                "type": "uint64"
            }
        ],
        "internalType": "struct OTCConfigV3Lib.CoreConfig",
        "name": "core",
        "type": "tuple"
    },
    {
        "components": [
            {
                "internalType": "uint256",
                "name": "minStrike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxStrike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "spacing",
                "type": "uint256"
            }
        ],
        "internalType": "struct OrdinalStrikeLib.Grid",
        "name": "strikeGrid",
        "type": "tuple"
    },
    {
        "components": [
            {
                "internalType": "uint32",
                "name": "lowerStressPriceBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "upperStressPriceBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "minMarginFloorBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "initialMarginBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "maintenanceMarginBps",
                "type": "uint32"
            }
        ],
        "internalType": "struct OTCConfigV3Lib.MarginConfig",
        "name": "margin",
        "type": "tuple"
    },
    {
        "components": [
            {
                "internalType": "address",
                "name": "volatilityOracle",
                "type": "address"
            },
            {
                "internalType": "uint32",
                "name": "minVolBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "maxVolBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "partyAShortVolSpreadBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "partyBShortVolSpreadBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "longVolDiscountBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "oracleGasLimit",
                "type": "uint32"
            },
            {
                "internalType": "uint64",
                "name": "maxModelAge",
                "type": "uint64"
            },
            {
                "internalType": "uint64",
                "name": "maxTimeToExpiry",
                "type": "uint64"
            },
            {
                "internalType": "bytes32",
                "name": "modelDataHash",
                "type": "bytes32"
            }
        ],
        "internalType": "struct OTCConfigV3Lib.ModelConfig",
        "name": "model",
        "type": "tuple"
    },
    {
        "components": [
            {
                "internalType": "uint32",
                "name": "closeoutRewardBps",
                "type": "uint32"
            },
            {
                "internalType": "uint32",
                "name": "closeoutFeeBps",
                "type": "uint32"
            },
            {
                "internalType": "uint64",
                "name": "gracePeriod",
                "type": "uint64"
            },
            {
                "internalType": "bytes32",
                "name": "closeoutPolicyHash",
                "type": "bytes32"
            }
        ],
        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
        "name": "closeout",
        "type": "tuple"
    },
    {
        "components": [
            {
                "internalType": "uint16",
                "name": "maxActiveExpiries",
                "type": "uint16"
            },
            {
                "internalType": "uint16",
                "name": "maxActiveOptionBucketsPerExpiry",
                "type": "uint16"
            },
            {
                "internalType": "uint16",
                "name": "maxActivePositions",
                "type": "uint16"
            },
            {
                "internalType": "uint16",
                "name": "maxOptionLegsPerPackage",
                "type": "uint16"
            },
            {
                "internalType": "uint16",
                "name": "maxForwardLegsPerPackage",
                "type": "uint16"
            }
        ],
        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
        "name": "limits",
        "type": "tuple"
    },
    {
        "internalType": "bytes32",
        "name": "extraConfigHash",
        "type": "bytes32"
    }
];
export const premiumTransferAbiComponents = [
    {
        "internalType": "address",
        "name": "payer",
        "type": "address"
    },
    {
        "internalType": "address",
        "name": "receiver",
        "type": "address"
    },
    {
        "internalType": "uint256",
        "name": "startAmount",
        "type": "uint256"
    },
    {
        "internalType": "uint256",
        "name": "endAmount",
        "type": "uint256"
    },
    {
        "internalType": "uint64",
        "name": "startTime",
        "type": "uint64"
    },
    {
        "internalType": "uint64",
        "name": "endTime",
        "type": "uint64"
    },
    {
        "internalType": "bytes32",
        "name": "premiumPolicyHash",
        "type": "bytes32"
    }
];
export const packageTradeAbiComponents = [
    {
        "internalType": "bytes32",
        "name": "portfolioId",
        "type": "bytes32"
    },
    {
        "internalType": "bytes32",
        "name": "configHash",
        "type": "bytes32"
    },
    {
        "internalType": "uint256",
        "name": "nonce",
        "type": "uint256"
    },
    {
        "internalType": "uint64",
        "name": "deadline",
        "type": "uint64"
    },
    {
        "components": [
            {
                "internalType": "uint8",
                "name": "kind",
                "type": "uint8"
            },
            {
                "internalType": "uint64",
                "name": "expiry",
                "type": "uint64"
            },
            {
                "internalType": "uint256",
                "name": "strike",
                "type": "uint256"
            },
            {
                "internalType": "int256",
                "name": "partyAAmountDelta",
                "type": "int256"
            },
            {
                "internalType": "bytes32",
                "name": "legDataHash",
                "type": "bytes32"
            }
        ],
        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
        "name": "optionDeltas",
        "type": "tuple[]"
    },
    {
        "components": [
            {
                "internalType": "uint64",
                "name": "expiry",
                "type": "uint64"
            },
            {
                "internalType": "int256",
                "name": "partyASizeDelta",
                "type": "int256"
            },
            {
                "internalType": "uint256",
                "name": "deliveryPrice",
                "type": "uint256"
            },
            {
                "internalType": "bytes32",
                "name": "legDataHash",
                "type": "bytes32"
            }
        ],
        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
        "name": "forwardDeltas",
        "type": "tuple[]"
    },
    {
        "components": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "startAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "endAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint64",
                "name": "startTime",
                "type": "uint64"
            },
            {
                "internalType": "uint64",
                "name": "endTime",
                "type": "uint64"
            },
            {
                "internalType": "bytes32",
                "name": "premiumPolicyHash",
                "type": "bytes32"
            }
        ],
        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
        "name": "premium",
        "type": "tuple"
    },
    {
        "internalType": "bytes32",
        "name": "extraDataHash",
        "type": "bytes32"
    }
];
export const otcFactoryV3Abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner_",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "DeployedPortfolioAccountMismatch",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "FactorySetupAlreadyFrozen",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "FactorySetupNotFrozen",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "deployer",
                "type": "address"
            }
        ],
        "name": "InvalidPortfolioDeployerBinding",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "router",
                "type": "address"
            }
        ],
        "name": "InvalidRouterBinding",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidStrikeGrid",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "PortfolioAccountAlreadyExists",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "deadline",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "PortfolioActivationDeadlinePassed",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "expected",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "actual",
                "type": "address"
            }
        ],
        "name": "PortfolioCollateralTokenMismatch",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidCloseout",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidLimits",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidMargin",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidModel",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidSalt",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "PortfolioConfigSameParty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "maxOrdinal",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxAllowedOrdinal",
                "type": "uint256"
            }
        ],
        "name": "PortfolioConfigStrikeGridTooWide",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigZeroAddress",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedPendingOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedPortfolioParty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "token",
                "type": "address"
            },
            {
                "internalType": "uint8",
                "name": "decimals",
                "type": "uint8"
            }
        ],
        "name": "UnsupportedCollateralDecimals",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "router",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "accountDeployer",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "positionStoreDeployer",
                "type": "address"
            }
        ],
        "name": "FactoryConfiguredAndFrozen",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferStarted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "configHash",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "positionStore",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "partyA",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "partyB",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "baseAsset",
                "type": "address"
            }
        ],
        "name": "PortfolioAccountCreated",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "EXPECTED_ACCOUNT_DEPLOYER_VERSION",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "EXPECTED_POSITION_STORE_DEPLOYER_VERSION",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "EXPECTED_ROUTER_VERSION",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "MAX_SUPPORTED_COLLATERAL_DECIMALS",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "acceptOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "accountDeployer",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "name": "accountOf",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "computePortfolioConfigHash",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "pure",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "computePortfolioId",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "router_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "accountDeployer_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "positionStoreDeployer_",
                "type": "address"
            }
        ],
        "name": "configureAndFreeze",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "createPortfolio",
        "outputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "isPortfolioAccount",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "isPositionStore",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "pendingOwner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "portfolioRecord",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "address",
                        "name": "account",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "positionStore",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "partyA",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "partyB",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "baseAsset",
                        "type": "address"
                    },
                    {
                        "internalType": "uint8",
                        "name": "baseAssetDecimals",
                        "type": "uint8"
                    }
                ],
                "internalType": "struct IOTCFactoryV3.PortfolioRecord",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "positionStoreDeployer",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "name": "positionStoreOf",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "predictPortfolioContracts",
        "outputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "positionStore",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "router",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "setupFrozen",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
export const otcRouterV3Abi = [
    {
        "inputs": [
            {
                "internalType": "contract IOTCFactoryV3",
                "name": "factory_",
                "type": "address"
            },
            {
                "internalType": "contract IOracleFixing",
                "name": "oracleFixing_",
                "type": "address"
            },
            {
                "internalType": "contract IOTCTradeValidatorV3",
                "name": "tradeValidator_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "marketBaseAsset_",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "EmergencyCloseInvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "actualTokenBalance",
                "type": "uint256"
            }
        ],
        "name": "EmergencyCloseInvalidSplit",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "expectedProposer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "expectedPartyAReceiver",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "expectedPartyBReceiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "expectedPartyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "expectedPartyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "EmergencyCloseProposalMismatch",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "EmergencyCloseProposalMissing",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "proposer",
                "type": "address"
            }
        ],
        "name": "EmergencyCloseSelfExecute",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "priceSource",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "expectedBaseAsset",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "actualBaseAsset",
                "type": "address"
            }
        ],
        "name": "InvalidOracleBaseAsset",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint32",
                "name": "actualWindowSeconds",
                "type": "uint32"
            }
        ],
        "name": "InvalidOracleFixingWindow",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidStrikeGrid",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "signer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "filler",
                "type": "address"
            }
        ],
        "name": "PackageTradeFillerNotCounterparty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "resolvedPremium",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "fillerPremiumLimit",
                "type": "uint256"
            }
        ],
        "name": "PackageTradePremiumLimitExceeded",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "requestedPremium",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "representablePremium",
                "type": "uint256"
            }
        ],
        "name": "PackageTradePremiumNotRepresentable",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "PortfolioAccountMissing",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "PortfolioBindingMismatch",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "available",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "required",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCloseoutNotAllowed",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "eligibleAt",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCloseoutNoticeRequired",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "available",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "required",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCloseoutNoticeStillBreached",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCloseoutRequiresSettlement",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidCloseout",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidLimits",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidMargin",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidModel",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigInvalidSalt",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "PortfolioConfigSameParty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "maxOrdinal",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxAllowedOrdinal",
                "type": "uint256"
            }
        ],
        "name": "PortfolioConfigStrikeGridTooWide",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PortfolioConfigZeroAddress",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "actual",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "limit",
                "type": "uint256"
            }
        ],
        "name": "PortfolioLimitExceeded",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "available",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "required",
                "type": "uint256"
            }
        ],
        "name": "PortfolioMarginDeficit",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint8",
                "name": "status",
                "type": "uint8"
            }
        ],
        "name": "PortfolioNotActive",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "requestedExpiry",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "requiredExpiry",
                "type": "uint256"
            }
        ],
        "name": "PortfolioSettlementOutOfOrder",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ReentrancyGuardReentrantCall",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedPortfolioParty",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "proposer",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "executor",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "EmergencyCloseExecuted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "proposer",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "EmergencyCloseProposed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "breachedParty",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "liquidator",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "currentPrice",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "int256",
                "name": "partyAModelValue",
                "type": "int256"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "closeoutValue",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "closeoutPaid",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "closeoutUnpaid",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "liquidatorReward",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "closeoutFee",
                "type": "uint256"
            }
        ],
        "name": "PortfolioClosedOut",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "PortfolioCloseoutNoticeCleared",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "breachedParty",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "caller",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "eligibleAt",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCloseoutNoticeRecorded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "caller",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "settlementPrice",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "payoff",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "unpaid",
                "type": "uint256"
            }
        ],
        "name": "PortfolioExpirySettled",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "caller",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "settlementPrice",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "defaultedParty",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "int256",
                "name": "terminalPartyAValue",
                "type": "int256"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "closeoutValue",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "closeoutPaid",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "closeoutUnpaid",
                "type": "uint256"
            }
        ],
        "name": "PortfolioSettlementDefaultClosed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "signer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "filler",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "resolvedPremium",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "currentPrice",
                "type": "uint256"
            }
        ],
        "name": "UserSignedPackageTradeExecuted",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "ROUTER_VERSION",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "clearCloseoutNotice",
        "outputs": [
            {
                "internalType": "bool",
                "name": "cleared",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "breachedParty",
                "type": "address"
            }
        ],
        "name": "closeoutPortfolio",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "address",
                        "name": "breachedParty",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "liquidator",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "currentPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "maintenanceRequirement",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "breachedCollateralBefore",
                        "type": "uint256"
                    },
                    {
                        "internalType": "int256",
                        "name": "partyAModelValue",
                        "type": "int256"
                    },
                    {
                        "internalType": "address",
                        "name": "payer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "receiver",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutValue",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutPaid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutUnpaid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "liquidatorReward",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutFee",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct IOTCRouterV3.PortfolioCloseout",
                "name": "closeout",
                "type": "tuple"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "depositCollateral",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "credited",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "emergencyCloseProposal",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "address",
                        "name": "proposer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "partyAReceiver",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "partyBReceiver",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyATokenAmount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyBTokenAmount",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct IOTCRouterV3.EmergencyCloseProposal",
                "name": "proposal",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "executeEmergencyClose",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "nonce",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "deadline",
                        "type": "uint64"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint8",
                                "name": "kind",
                                "type": "uint8"
                            },
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint256",
                                "name": "strike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyAAmountDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
                        "name": "optionDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyASizeDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "deliveryPrice",
                                "type": "uint256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
                        "name": "forwardDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "payer",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "receiver",
                                "type": "address"
                            },
                            {
                                "internalType": "uint256",
                                "name": "startAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "endAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint64",
                                "name": "startTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "endTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "premiumPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                        "name": "premium",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraDataHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PackageTrade",
                "name": "packageTrade",
                "type": "tuple"
            },
            {
                "internalType": "bytes",
                "name": "userSignature",
                "type": "bytes"
            },
            {
                "internalType": "uint256",
                "name": "fillerPremiumLimit",
                "type": "uint256"
            }
        ],
        "name": "executeUserSignedPackageTrade",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "factory",
        "outputs": [
            {
                "internalType": "contract IOTCFactoryV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "nonce",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "deadline",
                        "type": "uint64"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint8",
                                "name": "kind",
                                "type": "uint8"
                            },
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint256",
                                "name": "strike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyAAmountDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
                        "name": "optionDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyASizeDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "deliveryPrice",
                                "type": "uint256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
                        "name": "forwardDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "payer",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "receiver",
                                "type": "address"
                            },
                            {
                                "internalType": "uint256",
                                "name": "startAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "endAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint64",
                                "name": "startTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "endTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "premiumPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                        "name": "premium",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraDataHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PackageTrade",
                "name": "packageTrade",
                "type": "tuple"
            }
        ],
        "name": "hashPackageTrade",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "marketBaseAsset",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "breachedParty",
                "type": "address"
            }
        ],
        "name": "notifyCloseoutBreach",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "eligibleAt",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "oracleFixing",
        "outputs": [
            {
                "internalType": "contract IOracleFixing",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "nonce",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "deadline",
                        "type": "uint64"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint8",
                                "name": "kind",
                                "type": "uint8"
                            },
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint256",
                                "name": "strike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyAAmountDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
                        "name": "optionDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyASizeDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "deliveryPrice",
                                "type": "uint256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
                        "name": "forwardDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "payer",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "receiver",
                                "type": "address"
                            },
                            {
                                "internalType": "uint256",
                                "name": "startAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "endAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint64",
                                "name": "startTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "endTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "premiumPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                        "name": "premium",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraDataHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PackageTrade",
                "name": "packageTrade",
                "type": "tuple"
            }
        ],
        "name": "packageTradeDigest",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "digest",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "proposeEmergencyClose",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "settleExpiredPortfolioExpiry",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "expiry",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "settlementPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "int256",
                        "name": "partyAPayoff",
                        "type": "int256"
                    },
                    {
                        "internalType": "address",
                        "name": "payer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "receiver",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "payoff",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "paid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "unpaid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "newEpoch",
                        "type": "uint64"
                    }
                ],
                "internalType": "struct IOTCRouterV3.PortfolioExpirySettlement",
                "name": "settlement",
                "type": "tuple"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "tradeValidator",
        "outputs": [
            {
                "internalType": "contract IOTCTradeValidatorV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "withdrawCollateral",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
export const otcAccountV3Abi = [
    {
        "inputs": [],
        "name": "AlreadyInitialized",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "EmergencyCloseInvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "actualTokenBalance",
                "type": "uint256"
            }
        ],
        "name": "EmergencyCloseInvalidSplit",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "available",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "required",
                "type": "uint256"
            }
        ],
        "name": "InsufficientCollateral",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "expected",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "actual",
                "type": "uint256"
            }
        ],
        "name": "InvalidPackageTradeNonce",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint8",
                "name": "decimals",
                "type": "uint8"
            }
        ],
        "name": "OTCUnitUnsupportedDecimals",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "PortfolioEmergencyCloseFinalized",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint8",
                "name": "status",
                "type": "uint8"
            }
        ],
        "name": "PortfolioNotActive",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ReentrancyGuardReentrantCall",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "token",
                "type": "address"
            }
        ],
        "name": "SafeERC20FailedOperation",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "currentDebt",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "debtDelta",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "debtCap",
                "type": "uint256"
            }
        ],
        "name": "SettlementDebtCapExceeded",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "SettlementDebtOverflow",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedFactory",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedPortfolioParty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedRouter",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "limit",
                "type": "uint256"
            }
        ],
        "name": "UnpaidSettlementExpiryLimitExceeded",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAmount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "baseAsset",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCollateralDeposited",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "fromParty",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "toParty",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCollateralMoved",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "baseAsset",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "PortfolioCollateralWithdrawn",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "PortfolioEmergencyClosed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "remainingUnpaid",
                "type": "uint256"
            }
        ],
        "name": "UnpaidCloseoutClaimed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "remainingUnpaid",
                "type": "uint256"
            }
        ],
        "name": "UnpaidSettlementPaid",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "MAX_UNPAID_SETTLEMENT_DEBT",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "MAX_UNPAID_SETTLEMENT_EXPIRIES",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "admissionState",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "partyABalance",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyBBalance",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyATotalDebt",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyBTotalDebt",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyANoticeDebt",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyBNoticeDebt",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyACloseoutEligibleAt",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "partyBCloseoutEligibleAt",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct IOTCAccountV3.AdmissionState",
                "name": "state",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseAsset",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseAssetBalance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseAssetDecimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseAssetUnit",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "claimUnpaidCloseout",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "claimUnpaidSettlement",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "closeoutEligibleAt",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "configHash",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "counterparty",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "depositCollateral",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "credited",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "emergencyClosed",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "factory",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "factory_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "router_",
                "type": "address"
            },
            {
                "internalType": "contract IOTCPositionStoreV3",
                "name": "positionStore_",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "configHash_",
                "type": "bytes32"
            },
            {
                "internalType": "bytes32",
                "name": "portfolioId_",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "partyA_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyB_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "baseAsset_",
                "type": "address"
            },
            {
                "internalType": "uint8",
                "name": "baseAssetDecimals_",
                "type": "uint8"
            }
        ],
        "name": "initialize",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "packageTradeNonce",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "partyA",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "partyB",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "payUnpaidSettlement",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "portfolioId",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "positionStore",
        "outputs": [
            {
                "internalType": "contract IOTCPositionStoreV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "previewWithdrawDebit",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "debited",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "tokenAmount",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "router",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "routerBumpPackageNonce",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "routerClearCloseoutNotice",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "routerClosePortfolio",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expectedNonce",
                "type": "uint256"
            }
        ],
        "name": "routerConsumePackageNonce",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "routerDepositCollateralFrom",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "credited",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "routerEmergencyClose",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "fromParty",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "toParty",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "routerMoveCollateral",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "breachedParty",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "liquidator",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "feeReceiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "rewardTarget",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "feeTarget",
                "type": "uint256"
            }
        ],
        "name": "routerPayCloseoutCosts",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "liquidatorReward",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "closeoutFee",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "closeoutValue",
                "type": "uint256"
            }
        ],
        "name": "routerPayCloseoutValue",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "unpaid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "eligibleAt",
                "type": "uint256"
            }
        ],
        "name": "routerSetCloseoutEligibleAt",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "int256",
                "name": "partyAPayoff",
                "type": "int256"
            }
        ],
        "name": "routerSettlePayoff",
        "outputs": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "payoff",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "unpaid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "routerWithdrawTo",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            }
        ],
        "name": "settlementNetDebtByPayer",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "status",
        "outputs": [
            {
                "internalType": "enum IOTCAccountV3.PortfolioStatus",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalBalance",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            }
        ],
        "name": "totalDebtByPayer",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "unpaidCloseout",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            }
        ],
        "name": "unpaidCloseoutDebt",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "unpaidSettlement",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "payer",
                "type": "address"
            }
        ],
        "name": "unpaidSettlementDebt",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
export const otcPositionStoreV3Abi = [
    {
        "inputs": [],
        "name": "AlreadyInitialized",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint8",
                "name": "kind",
                "type": "uint8"
            }
        ],
        "name": "BlackScholesInvalidOptionKind",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "BlackScholesInvalidSpot",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "BlackScholesInvalidStrike",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "BlackScholesInvalidVol",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "BlackScholesMathOverflow",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidStrikeGrid",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCMarginInvalidConfig",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCMarginInvalidPrice",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "activeBuckets",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxBuckets",
                "type": "uint256"
            }
        ],
        "name": "OTCPositionBucketCapExceeded",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "OTCPositionEpochOverflow",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCPositionInvalidForwardDeliveryPrice",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint8",
                "name": "kind",
                "type": "uint8"
            }
        ],
        "name": "OTCPositionInvalidOptionKind",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCPositionInvalidParty",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCPositionInvalidPortfolio",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "expectedPartyA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "expectedPartyB",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "actualPartyA",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "actualPartyB",
                "type": "address"
            }
        ],
        "name": "OTCPositionPartiesMismatch",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "OTCPositionSameParty",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCPositionZeroAmountDelta",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "int256",
                "name": "signedValue",
                "type": "int256"
            },
            {
                "internalType": "uint256",
                "name": "unsignedValue",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "scaledMagnitude",
                "type": "uint256"
            }
        ],
        "name": "OTCSignedMulOverflow",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCUnitInvalidPrice",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "value",
                "type": "uint256"
            }
        ],
        "name": "OTCUnitSignedOverflow",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "OTCValuationInvalidParty",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "OTCValuationInvalidSpot",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "ordinal",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxOrdinal",
                "type": "uint256"
            }
        ],
        "name": "OrdinalOutOfRange",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "ordinal",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxOrdinal",
                "type": "uint256"
            }
        ],
        "name": "OrdinalOutOfRange",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "PortfolioExpiryNoOpenPosition",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "PortfolioExpiryNotExpired",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "expected",
                "type": "bytes32"
            },
            {
                "internalType": "bytes32",
                "name": "actual",
                "type": "bytes32"
            }
        ],
        "name": "PortfolioStoreConfigMismatch",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "PortfolioStoreInvalidParty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "expected",
                "type": "bytes32"
            },
            {
                "internalType": "bytes32",
                "name": "actual",
                "type": "bytes32"
            }
        ],
        "name": "PortfolioStoreInvalidPortfolio",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "strike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxStrike",
                "type": "uint256"
            }
        ],
        "name": "StrikeAboveMax",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "strike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "minStrike",
                "type": "uint256"
            }
        ],
        "name": "StrikeBelowMin",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "strike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "minStrike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "spacing",
                "type": "uint256"
            }
        ],
        "name": "StrikeNotOnGrid",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedRouter",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "account",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "advancePortfolioExpiryEpoch",
        "outputs": [
            {
                "internalType": "uint64",
                "name": "newEpoch",
                "type": "uint64"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "nonce",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "deadline",
                        "type": "uint64"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint8",
                                "name": "kind",
                                "type": "uint8"
                            },
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint256",
                                "name": "strike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyAAmountDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
                        "name": "optionDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyASizeDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "deliveryPrice",
                                "type": "uint256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
                        "name": "forwardDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "payer",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "receiver",
                                "type": "address"
                            },
                            {
                                "internalType": "uint256",
                                "name": "startAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "endAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint64",
                                "name": "startTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "endTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "premiumPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                        "name": "premium",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraDataHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PackageTrade",
                "name": "packageTrade",
                "type": "tuple"
            }
        ],
        "name": "applyPackageTrade",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "configHash",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "hasOpenPosition",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            }
        ],
        "name": "hasPriceDependentLiability",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "router_",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "portfolioId_",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "partyA_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyB_",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "configHash_",
                "type": "bytes32"
            },
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "minStrike",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "maxStrike",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "spacing",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct OrdinalStrikeLib.Grid",
                "name": "strikeGrid_",
                "type": "tuple"
            }
        ],
        "name": "initialize",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            }
        ],
        "name": "intrinsicPayoffAt",
        "outputs": [
            {
                "internalType": "int256",
                "name": "",
                "type": "int256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "partyA",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "partyB",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "index",
                "type": "uint256"
            }
        ],
        "name": "portfolioExpiryAt",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "portfolioExpiryCount",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "portfolioId",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "party",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "spotPrice",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "valuationTimestamp",
                "type": "uint256"
            }
        ],
        "name": "portfolioModelValueAtPrice",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "int256",
                        "name": "value",
                        "type": "int256"
                    }
                ],
                "internalType": "struct OTCValuationV3Lib.PortfolioModelValue",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "currentPrice",
                "type": "uint256"
            }
        ],
        "name": "portfolioRequirements",
        "outputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "initialRequirement",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maintenanceRequirement",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OTCMarginV3Lib.RequirementMetrics",
                        "name": "partyA",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "initialRequirement",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maintenanceRequirement",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OTCMarginV3Lib.RequirementMetrics",
                        "name": "partyB",
                        "type": "tuple"
                    },
                    {
                        "internalType": "uint256",
                        "name": "activeExpiryCount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "activePositionCount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "maxActiveOptionBucketsPerExpiry",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct OTCMarginV3Lib.PortfolioRequirements",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "router",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "strikeGridHash",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
export const otcLpVaultV3Abi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "curator_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "marketMaker_",
                "type": "address"
            },
            {
                "internalType": "contract IOTCRouterV3",
                "name": "router_",
                "type": "address"
            },
            {
                "internalType": "contract IOTCFactoryV3",
                "name": "protocolFactory_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "baseAsset_",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "ReentrancyGuardReentrantCall",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "token",
                "type": "address"
            }
        ],
        "name": "SafeERC20FailedOperation",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedPendingOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "caller",
                "type": "address"
            }
        ],
        "name": "UnauthorizedVaultCaller",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "VaultAlreadyBound",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "VaultConfigMismatch",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "expected",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "actual",
                "type": "address"
            }
        ],
        "name": "VaultInvalidBaseAsset",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "expected",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "actual",
                "type": "address"
            }
        ],
        "name": "VaultInvalidCounterparty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "name": "VaultInvalidPortfolioRecord",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "VaultNotBound",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "VaultPaused",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "VaultPremiumOnlyPackageForbidden",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAmount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "approvalEpoch",
                "type": "uint256"
            }
        ],
        "name": "ApprovalEpochAdvanced",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousCurator",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "curator",
                "type": "address"
            }
        ],
        "name": "CuratorSet",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "payer",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "IdleDeposited",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "IdleWithdrawn",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferStarted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "digest",
                "type": "bytes32"
            }
        ],
        "name": "PackageDigestApproved",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "digest",
                "type": "bytes32"
            }
        ],
        "name": "PackageDigestRevoked",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "bool",
                "name": "paused",
                "type": "bool"
            }
        ],
        "name": "PausedSet",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "configHash",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "positionStore",
                "type": "address"
            }
        ],
        "name": "PortfolioBound",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "requestedAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "creditedAmount",
                "type": "uint256"
            }
        ],
        "name": "PortfolioFunded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "PortfolioRepatriated",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "VaultEmergencyCloseExecuted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "VaultEmergencyCloseProposed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "resolvedPremium",
                "type": "uint256"
            }
        ],
        "name": "VaultPackageTradeExecuted",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "ERC1271_MAGIC",
        "outputs": [
            {
                "internalType": "bytes4",
                "name": "",
                "type": "bytes4"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "acceptOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "account",
        "outputs": [
            {
                "internalType": "contract IOTCAccountV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "digest",
                "type": "bytes32"
            }
        ],
        "name": "approvalDigestKey",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "approvalEpoch",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "digest",
                "type": "bytes32"
            }
        ],
        "name": "approvePackageDigest",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "nonce",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "deadline",
                        "type": "uint64"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint8",
                                "name": "kind",
                                "type": "uint8"
                            },
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint256",
                                "name": "strike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyAAmountDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
                        "name": "optionDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyASizeDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "deliveryPrice",
                                "type": "uint256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
                        "name": "forwardDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "payer",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "receiver",
                                "type": "address"
                            },
                            {
                                "internalType": "uint256",
                                "name": "startAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "endAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint64",
                                "name": "startTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "endTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "premiumPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                        "name": "premium",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraDataHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PackageTrade",
                "name": "packageTrade",
                "type": "tuple"
            }
        ],
        "name": "approvePackageTrade",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "digest",
                "type": "bytes32"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "name": "approvedDigest",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseAsset",
        "outputs": [
            {
                "internalType": "contract IERC20",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseAssetUnit",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "bindExistingPortfolio",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "claimUnpaidCloseout",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "claimUnpaidSettlement",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "clearCloseoutNotice",
        "outputs": [
            {
                "internalType": "bool",
                "name": "cleared",
                "type": "bool"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "breachedParty",
                "type": "address"
            }
        ],
        "name": "closeoutPortfolio",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "address",
                        "name": "breachedParty",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "liquidator",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "currentPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "maintenanceRequirement",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "breachedCollateralBefore",
                        "type": "uint256"
                    },
                    {
                        "internalType": "int256",
                        "name": "partyAModelValue",
                        "type": "int256"
                    },
                    {
                        "internalType": "address",
                        "name": "payer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "receiver",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutValue",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutPaid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutUnpaid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "liquidatorReward",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "closeoutFee",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct IOTCRouterV3.PortfolioCloseout",
                "name": "closeout",
                "type": "tuple"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "configHash",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "createAndBindPortfolio",
        "outputs": [
            {
                "internalType": "address",
                "name": "account_",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "portfolioId_",
                "type": "bytes32"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "curator",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "depositIdle",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "credited",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "executeEmergencyClose",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "nonce",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "deadline",
                        "type": "uint64"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint8",
                                "name": "kind",
                                "type": "uint8"
                            },
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint256",
                                "name": "strike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyAAmountDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
                        "name": "optionDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyASizeDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "deliveryPrice",
                                "type": "uint256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
                        "name": "forwardDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "payer",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "receiver",
                                "type": "address"
                            },
                            {
                                "internalType": "uint256",
                                "name": "startAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "endAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint64",
                                "name": "startTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "endTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "premiumPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                        "name": "premium",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraDataHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PackageTrade",
                "name": "packageTrade",
                "type": "tuple"
            },
            {
                "internalType": "bytes",
                "name": "counterpartySignature",
                "type": "bytes"
            },
            {
                "internalType": "uint256",
                "name": "fillerPremiumLimit",
                "type": "uint256"
            }
        ],
        "name": "executeSignedPackageTrade",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "fundPortfolio",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "credited",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "hash",
                "type": "bytes32"
            },
            {
                "internalType": "bytes",
                "name": "signature",
                "type": "bytes"
            }
        ],
        "name": "isValidSignature",
        "outputs": [
            {
                "internalType": "bytes4",
                "name": "",
                "type": "bytes4"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "marketMaker",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "breachedParty",
                "type": "address"
            }
        ],
        "name": "notifyCloseoutBreach",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "eligibleAt",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "paused",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "payUnpaidSettlement",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "paid",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "pendingOwner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "portfolioBound",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "portfolioId",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "positionStore",
        "outputs": [
            {
                "internalType": "contract IOTCPositionStoreV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "address",
                "name": "partyAReceiver",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "partyBReceiver",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "partyATokenAmount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "partyBTokenAmount",
                "type": "uint256"
            }
        ],
        "name": "proposeEmergencyClose",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "protocolFactory",
        "outputs": [
            {
                "internalType": "contract IOTCFactoryV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "repatriateFromPortfolio",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "digest",
                "type": "bytes32"
            }
        ],
        "name": "revokePackageDigest",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "router",
        "outputs": [
            {
                "internalType": "contract IOTCRouterV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newCurator",
                "type": "address"
            }
        ],
        "name": "setCurator",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bool",
                "name": "paused_",
                "type": "bool"
            }
        ],
        "name": "setPaused",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "settleExpiredPortfolioExpiry",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "expiry",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "settlementPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "int256",
                        "name": "partyAPayoff",
                        "type": "int256"
                    },
                    {
                        "internalType": "address",
                        "name": "payer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "receiver",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "payoff",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "paid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "unpaid",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "newEpoch",
                        "type": "uint64"
                    }
                ],
                "internalType": "struct IOTCRouterV3.PortfolioExpirySettlement",
                "name": "settlement",
                "type": "tuple"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "vaultFactory",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "withdrawIdle",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "withdrawPortfolioTo",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
export const otcLpVaultFactoryV3Abi = [
    {
        "inputs": [
            {
                "internalType": "contract IOTCRouterV3",
                "name": "router_",
                "type": "address"
            },
            {
                "internalType": "contract IOTCFactoryV3",
                "name": "protocolFactory_",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "expectedVault",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "configuredPartyA",
                "type": "address"
            }
        ],
        "name": "VaultConfigMismatch",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "vault",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "marketMaker",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "curator",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "address",
                "name": "baseAsset",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "bytes32",
                "name": "salt",
                "type": "bytes32"
            }
        ],
        "name": "LPVaultDeployed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "vault",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "LPVaultPortfolioCreated",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "curator",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "marketMaker",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "baseAsset",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "salt",
                "type": "bytes32"
            },
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            }
        ],
        "name": "createVaultAndPortfolio",
        "outputs": [
            {
                "internalType": "address",
                "name": "vault",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "portfolioId",
                "type": "bytes32"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "curator",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "marketMaker",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "baseAsset",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "salt",
                "type": "bytes32"
            }
        ],
        "name": "deployVault",
        "outputs": [
            {
                "internalType": "address",
                "name": "vault",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "curator",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "marketMaker",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "baseAsset",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "salt",
                "type": "bytes32"
            }
        ],
        "name": "predictVault",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "protocolFactory",
        "outputs": [
            {
                "internalType": "contract IOTCFactoryV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "router",
        "outputs": [
            {
                "internalType": "contract IOTCRouterV3",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
export const otcTradeValidatorV3Abi = [
    {
        "inputs": [],
        "name": "ECDSAInvalidSignature",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "length",
                "type": "uint256"
            }
        ],
        "name": "ECDSAInvalidSignatureLength",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "s",
                "type": "bytes32"
            }
        ],
        "name": "ECDSAInvalidSignatureS",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "expectedSigner",
                "type": "address"
            }
        ],
        "name": "InvalidPackageSignature",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidStrikeGrid",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "expected",
                "type": "bytes32"
            },
            {
                "internalType": "bytes32",
                "name": "actual",
                "type": "bytes32"
            }
        ],
        "name": "PackageTradeConfigHashMismatch",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PackageTradeEmpty",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxAllowedExpiry",
                "type": "uint256"
            }
        ],
        "name": "PackageTradeExpiryBeyondMax",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PackageTradeInvalidDeadline",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "PackageTradeInvalidExpiry",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PackageTradeInvalidForwardDeliveryPrice",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint8",
                "name": "kind",
                "type": "uint8"
            }
        ],
        "name": "PackageTradeInvalidOptionKind",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PackageTradeInvalidPortfolio",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PackageTradeInvalidPremiumTransfer",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "endTime",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "PackageTradePremiumExpired",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "startTime",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "PackageTradePremiumNotStarted",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "legCount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxLegs",
                "type": "uint256"
            }
        ],
        "name": "PackageTradeTooManyForwardLegs",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "legCount",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxLegs",
                "type": "uint256"
            }
        ],
        "name": "PackageTradeTooManyOptionLegs",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PackageTradeZeroForwardDelta",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PackageTradeZeroOptionDelta",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "strike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "maxStrike",
                "type": "uint256"
            }
        ],
        "name": "StrikeAboveMax",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "strike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "minStrike",
                "type": "uint256"
            }
        ],
        "name": "StrikeBelowMin",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "strike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "minStrike",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "spacing",
                "type": "uint256"
            }
        ],
        "name": "StrikeNotOnGrid",
        "type": "error"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "partyA",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "partyB",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "collateralToken",
                                "type": "address"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "portfolioSalt",
                                "type": "bytes32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "activationDeadline",
                                "type": "uint64"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CoreConfig",
                        "name": "core",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint256",
                                "name": "minStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "maxStrike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "spacing",
                                "type": "uint256"
                            }
                        ],
                        "internalType": "struct OrdinalStrikeLib.Grid",
                        "name": "strikeGrid",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "lowerStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "upperStressPriceBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minMarginFloorBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "initialMarginBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maintenanceMarginBps",
                                "type": "uint32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.MarginConfig",
                        "name": "margin",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "volatilityOracle",
                                "type": "address"
                            },
                            {
                                "internalType": "uint32",
                                "name": "minVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "maxVolBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyAShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "partyBShortVolSpreadBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "longVolDiscountBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "oracleGasLimit",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxModelAge",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "maxTimeToExpiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "modelDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.ModelConfig",
                        "name": "model",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint32",
                                "name": "closeoutRewardBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint32",
                                "name": "closeoutFeeBps",
                                "type": "uint32"
                            },
                            {
                                "internalType": "uint64",
                                "name": "gracePeriod",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "closeoutPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.CloseoutConfig",
                        "name": "closeout",
                        "type": "tuple"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint16",
                                "name": "maxActiveExpiries",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActiveOptionBucketsPerExpiry",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxActivePositions",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxOptionLegsPerPackage",
                                "type": "uint16"
                            },
                            {
                                "internalType": "uint16",
                                "name": "maxForwardLegsPerPackage",
                                "type": "uint16"
                            }
                        ],
                        "internalType": "struct OTCConfigV3Lib.LimitsConfig",
                        "name": "limits",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraConfigHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCConfigV3Lib.PortfolioConfig",
                "name": "config",
                "type": "tuple"
            },
            {
                "internalType": "bytes32",
                "name": "expectedPortfolioId",
                "type": "bytes32"
            },
            {
                "internalType": "bytes32",
                "name": "expectedConfigHash",
                "type": "bytes32"
            },
            {
                "components": [
                    {
                        "internalType": "bytes32",
                        "name": "portfolioId",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "configHash",
                        "type": "bytes32"
                    },
                    {
                        "internalType": "uint256",
                        "name": "nonce",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "deadline",
                        "type": "uint64"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint8",
                                "name": "kind",
                                "type": "uint8"
                            },
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint256",
                                "name": "strike",
                                "type": "uint256"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyAAmountDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.OptionDelta[]",
                        "name": "optionDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "uint64",
                                "name": "expiry",
                                "type": "uint64"
                            },
                            {
                                "internalType": "int256",
                                "name": "partyASizeDelta",
                                "type": "int256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "deliveryPrice",
                                "type": "uint256"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "legDataHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.ForwardDelta[]",
                        "name": "forwardDeltas",
                        "type": "tuple[]"
                    },
                    {
                        "components": [
                            {
                                "internalType": "address",
                                "name": "payer",
                                "type": "address"
                            },
                            {
                                "internalType": "address",
                                "name": "receiver",
                                "type": "address"
                            },
                            {
                                "internalType": "uint256",
                                "name": "startAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint256",
                                "name": "endAmount",
                                "type": "uint256"
                            },
                            {
                                "internalType": "uint64",
                                "name": "startTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "uint64",
                                "name": "endTime",
                                "type": "uint64"
                            },
                            {
                                "internalType": "bytes32",
                                "name": "premiumPolicyHash",
                                "type": "bytes32"
                            }
                        ],
                        "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                        "name": "premium",
                        "type": "tuple"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "extraDataHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PackageTrade",
                "name": "packageTrade",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "hashAndValidatePackageTrade",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            }
        ],
        "stateMutability": "pure",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "verifyingContract",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            }
        ],
        "name": "packageTradeDigest",
        "outputs": [
            {
                "internalType": "bytes32",
                "name": "",
                "type": "bytes32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "verifyingContract",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            },
            {
                "internalType": "bytes",
                "name": "signature",
                "type": "bytes"
            }
        ],
        "name": "recoverPackageSigner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "verifyingContract",
                "type": "address"
            },
            {
                "internalType": "bytes32",
                "name": "packageTradeHash",
                "type": "bytes32"
            },
            {
                "internalType": "address",
                "name": "expectedSigner",
                "type": "address"
            },
            {
                "internalType": "bytes",
                "name": "signature",
                "type": "bytes"
            }
        ],
        "name": "requireValidPackageSignature",
        "outputs": [],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "components": [
                    {
                        "internalType": "address",
                        "name": "payer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "receiver",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "startAmount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "endAmount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "startTime",
                        "type": "uint64"
                    },
                    {
                        "internalType": "uint64",
                        "name": "endTime",
                        "type": "uint64"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "premiumPolicyHash",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct OTCPackageTradeV3Lib.PremiumTransfer",
                "name": "premium",
                "type": "tuple"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "resolvePremiumAmount",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "pure",
        "type": "function"
    }
];
export const otcVolatilityOracleV3Abi = [
    {
        "inputs": [
            {
                "internalType": "bytes32",
                "name": "modelDataHash",
                "type": "bytes32"
            },
            {
                "internalType": "uint256",
                "name": "spotPrice",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "uint256[]",
                "name": "strikes",
                "type": "uint256[]"
            }
        ],
        "name": "volatilitySurface",
        "outputs": [
            {
                "internalType": "uint32[]",
                "name": "volsBps",
                "type": "uint32[]"
            },
            {
                "internalType": "uint64",
                "name": "updatedAt",
                "type": "uint64"
            },
            {
                "internalType": "bool",
                "name": "valid",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
export const oracleFixingAbi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "initialOwner",
                "type": "address"
            },
            {
                "internalType": "contract IOracleTwapSource",
                "name": "priceSource_",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "ChainlinkOracleNotSet",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "updatedAt",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "ChainlinkPriceStale",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "ExpiryAlreadyFixed",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "bytes32",
                "name": "reasonHash",
                "type": "bytes32"
            }
        ],
        "name": "ExpiryFixingQuarantined",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "ExpiryNotExpired",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "ExpiryNotQuarantined",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "FixingPriceNotFixed",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidChainlinkMaxStaleness",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "int256",
                "name": "answer",
                "type": "int256"
            }
        ],
        "name": "InvalidChainlinkPrice",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint80",
                "name": "roundId",
                "type": "uint80"
            },
            {
                "internalType": "uint80",
                "name": "answeredInRound",
                "type": "uint80"
            }
        ],
        "name": "InvalidChainlinkRound",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidExpiry",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            }
        ],
        "name": "InvalidFixingPrice",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidSequencerGracePeriod",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint80",
                "name": "roundId",
                "type": "uint80"
            },
            {
                "internalType": "uint80",
                "name": "answeredInRound",
                "type": "uint80"
            }
        ],
        "name": "InvalidSequencerRound",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "int256",
                "name": "answer",
                "type": "int256"
            }
        ],
        "name": "InvalidSequencerStatus",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "OraclePriceUnavailable",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "SequencerDown",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "updatedAt",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "SequencerGracePeriodActive",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint8",
                "name": "decimals",
                "type": "uint8"
            }
        ],
        "name": "UnsupportedChainlinkDecimals",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "oracle",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint8",
                "name": "decimals",
                "type": "uint8"
            },
            {
                "indexed": false,
                "internalType": "uint32",
                "name": "maxStalenessSeconds",
                "type": "uint32"
            }
        ],
        "name": "ChainlinkOracleSet",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "fixer",
                "type": "address"
            }
        ],
        "name": "ExpiryFixed",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "ExpiryQuarantineCleared",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "bytes32",
                "name": "reasonHash",
                "type": "bytes32"
            }
        ],
        "name": "ExpiryQuarantined",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferStarted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [],
        "name": "SequencerUptimeFeedCleared",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "feed",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint32",
                "name": "gracePeriodSeconds",
                "type": "uint32"
            }
        ],
        "name": "SequencerUptimeFeedSet",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "bool",
                "name": "enabled",
                "type": "bool"
            }
        ],
        "name": "UseChainlinkSet",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "CHAINLINK_CLIP_BPS",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "FIXING_WINDOW_SECONDS",
        "outputs": [
            {
                "internalType": "uint32",
                "name": "",
                "type": "uint32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "acceptOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "chainlinkDecimals",
        "outputs": [
            {
                "internalType": "uint8",
                "name": "",
                "type": "uint8"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "chainlinkMaxStalenessSeconds",
        "outputs": [
            {
                "internalType": "uint32",
                "name": "",
                "type": "uint32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "chainlinkOracle",
        "outputs": [
            {
                "internalType": "contract IChainlinkAggregator",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "clearQuarantine",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "clearSequencerUptimeFeed",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "currentPrice",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "fixExpiry",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "fixingSnapshot",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "bool",
                        "name": "fixedPrice",
                        "type": "bool"
                    },
                    {
                        "internalType": "bool",
                        "name": "quarantined",
                        "type": "bool"
                    },
                    {
                        "internalType": "uint256",
                        "name": "price",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint64",
                        "name": "fixedAt",
                        "type": "uint64"
                    },
                    {
                        "internalType": "address",
                        "name": "fixedBy",
                        "type": "address"
                    },
                    {
                        "internalType": "bytes32",
                        "name": "quarantineReason",
                        "type": "bytes32"
                    }
                ],
                "internalType": "struct IOracleFixing.FixingSnapshot",
                "name": "snapshot",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "getFixingPrice",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            }
        ],
        "name": "isFixed",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "pendingOwner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "priceSource",
        "outputs": [
            {
                "internalType": "contract IOracleTwapSource",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "expiry",
                "type": "uint256"
            },
            {
                "internalType": "bytes32",
                "name": "reasonHash",
                "type": "bytes32"
            }
        ],
        "name": "quarantineExpiry",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "sequencerGracePeriodSeconds",
        "outputs": [
            {
                "internalType": "uint32",
                "name": "",
                "type": "uint32"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "sequencerUptimeFeed",
        "outputs": [
            {
                "internalType": "contract IChainlinkAggregator",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "contract IChainlinkAggregator",
                "name": "oracle",
                "type": "address"
            },
            {
                "internalType": "uint32",
                "name": "maxStalenessSeconds",
                "type": "uint32"
            }
        ],
        "name": "setChainlinkOracle",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "contract IChainlinkAggregator",
                "name": "feed",
                "type": "address"
            },
            {
                "internalType": "uint32",
                "name": "gracePeriodSeconds",
                "type": "uint32"
            }
        ],
        "name": "setSequencerUptimeFeed",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bool",
                "name": "enabled",
                "type": "bool"
            }
        ],
        "name": "setUseChainlink",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "useChainlink",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
export const uniswapV3HistoricalTwapPriceSourceAbi = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "pool_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "baseToken_",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "quoteToken_",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "secondsAgo",
                "type": "uint256"
            }
        ],
        "name": "HistoricalWindowTooOld",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidPrice",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidTwapWindow",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "TokenNotInPool",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "endTimestamp",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentTimestamp",
                "type": "uint256"
            }
        ],
        "name": "TwapEndInFuture",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "UnsupportedDecimals",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "ZeroAddress",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "PRICE_SCALE",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseToken",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "baseUnit",
        "outputs": [
            {
                "internalType": "uint128",
                "name": "",
                "type": "uint128"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "endTimestamp",
                "type": "uint256"
            },
            {
                "internalType": "uint32",
                "name": "windowSeconds",
                "type": "uint32"
            }
        ],
        "name": "getTwapPrice",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "price",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "pool",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "quoteToken",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "quoteUnit",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
export const erc20Abi = [
    {
        "type": "function",
        "name": "decimals",
        "stateMutability": "view",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8"
            }
        ]
    },
    {
        "type": "function",
        "name": "symbol",
        "stateMutability": "view",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "string"
            }
        ]
    },
    {
        "type": "function",
        "name": "balanceOf",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "account",
                "type": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "allowance",
        "stateMutability": "view",
        "inputs": [
            {
                "name": "owner",
                "type": "address"
            },
            {
                "name": "spender",
                "type": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "approve",
        "stateMutability": "nonpayable",
        "inputs": [
            {
                "name": "spender",
                "type": "address"
            },
            {
                "name": "amount",
                "type": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool"
            }
        ]
    }
];
