export declare const portfolioConfigAbiComponents: readonly [{
    readonly components: readonly [{
        readonly internalType: "address";
        readonly name: "partyA";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyB";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "collateralToken";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "portfolioSalt";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint64";
        readonly name: "activationDeadline";
        readonly type: "uint64";
    }];
    readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
    readonly name: "core";
    readonly type: "tuple";
}, {
    readonly components: readonly [{
        readonly internalType: "uint256";
        readonly name: "minStrike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxStrike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "spacing";
        readonly type: "uint256";
    }];
    readonly internalType: "struct OrdinalStrikeLib.Grid";
    readonly name: "strikeGrid";
    readonly type: "tuple";
}, {
    readonly components: readonly [{
        readonly internalType: "uint32";
        readonly name: "lowerStressPriceBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "upperStressPriceBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "minMarginFloorBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "initialMarginBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "maintenanceMarginBps";
        readonly type: "uint32";
    }];
    readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
    readonly name: "margin";
    readonly type: "tuple";
}, {
    readonly components: readonly [{
        readonly internalType: "address";
        readonly name: "volatilityOracle";
        readonly type: "address";
    }, {
        readonly internalType: "uint32";
        readonly name: "minVolBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "maxVolBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "partyAShortVolSpreadBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "partyBShortVolSpreadBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "longVolDiscountBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "oracleGasLimit";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint64";
        readonly name: "maxModelAge";
        readonly type: "uint64";
    }, {
        readonly internalType: "uint64";
        readonly name: "maxTimeToExpiry";
        readonly type: "uint64";
    }, {
        readonly internalType: "bytes32";
        readonly name: "modelDataHash";
        readonly type: "bytes32";
    }];
    readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
    readonly name: "model";
    readonly type: "tuple";
}, {
    readonly components: readonly [{
        readonly internalType: "uint32";
        readonly name: "closeoutRewardBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint32";
        readonly name: "closeoutFeeBps";
        readonly type: "uint32";
    }, {
        readonly internalType: "uint64";
        readonly name: "gracePeriod";
        readonly type: "uint64";
    }, {
        readonly internalType: "bytes32";
        readonly name: "closeoutPolicyHash";
        readonly type: "bytes32";
    }];
    readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
    readonly name: "closeout";
    readonly type: "tuple";
}, {
    readonly components: readonly [{
        readonly internalType: "uint16";
        readonly name: "maxActiveExpiries";
        readonly type: "uint16";
    }, {
        readonly internalType: "uint16";
        readonly name: "maxActiveOptionBucketsPerExpiry";
        readonly type: "uint16";
    }, {
        readonly internalType: "uint16";
        readonly name: "maxActivePositions";
        readonly type: "uint16";
    }, {
        readonly internalType: "uint16";
        readonly name: "maxOptionLegsPerPackage";
        readonly type: "uint16";
    }, {
        readonly internalType: "uint16";
        readonly name: "maxForwardLegsPerPackage";
        readonly type: "uint16";
    }];
    readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
    readonly name: "limits";
    readonly type: "tuple";
}, {
    readonly internalType: "bytes32";
    readonly name: "extraConfigHash";
    readonly type: "bytes32";
}];
export declare const premiumTransferAbiComponents: readonly [{
    readonly internalType: "address";
    readonly name: "payer";
    readonly type: "address";
}, {
    readonly internalType: "address";
    readonly name: "receiver";
    readonly type: "address";
}, {
    readonly internalType: "uint256";
    readonly name: "startAmount";
    readonly type: "uint256";
}, {
    readonly internalType: "uint256";
    readonly name: "endAmount";
    readonly type: "uint256";
}, {
    readonly internalType: "uint64";
    readonly name: "startTime";
    readonly type: "uint64";
}, {
    readonly internalType: "uint64";
    readonly name: "endTime";
    readonly type: "uint64";
}, {
    readonly internalType: "bytes32";
    readonly name: "premiumPolicyHash";
    readonly type: "bytes32";
}];
export declare const packageTradeAbiComponents: readonly [{
    readonly internalType: "bytes32";
    readonly name: "portfolioId";
    readonly type: "bytes32";
}, {
    readonly internalType: "bytes32";
    readonly name: "configHash";
    readonly type: "bytes32";
}, {
    readonly internalType: "uint256";
    readonly name: "nonce";
    readonly type: "uint256";
}, {
    readonly internalType: "uint64";
    readonly name: "deadline";
    readonly type: "uint64";
}, {
    readonly components: readonly [{
        readonly internalType: "uint8";
        readonly name: "kind";
        readonly type: "uint8";
    }, {
        readonly internalType: "uint64";
        readonly name: "expiry";
        readonly type: "uint64";
    }, {
        readonly internalType: "uint256";
        readonly name: "strike";
        readonly type: "uint256";
    }, {
        readonly internalType: "int256";
        readonly name: "partyAAmountDelta";
        readonly type: "int256";
    }, {
        readonly internalType: "bytes32";
        readonly name: "legDataHash";
        readonly type: "bytes32";
    }];
    readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
    readonly name: "optionDeltas";
    readonly type: "tuple[]";
}, {
    readonly components: readonly [{
        readonly internalType: "uint64";
        readonly name: "expiry";
        readonly type: "uint64";
    }, {
        readonly internalType: "int256";
        readonly name: "partyASizeDelta";
        readonly type: "int256";
    }, {
        readonly internalType: "uint256";
        readonly name: "deliveryPrice";
        readonly type: "uint256";
    }, {
        readonly internalType: "bytes32";
        readonly name: "legDataHash";
        readonly type: "bytes32";
    }];
    readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
    readonly name: "forwardDeltas";
    readonly type: "tuple[]";
}, {
    readonly components: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "startAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "endAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint64";
        readonly name: "startTime";
        readonly type: "uint64";
    }, {
        readonly internalType: "uint64";
        readonly name: "endTime";
        readonly type: "uint64";
    }, {
        readonly internalType: "bytes32";
        readonly name: "premiumPolicyHash";
        readonly type: "bytes32";
    }];
    readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
    readonly name: "premium";
    readonly type: "tuple";
}, {
    readonly internalType: "bytes32";
    readonly name: "extraDataHash";
    readonly type: "bytes32";
}];
export declare const otcFactoryV3Abi: readonly [{
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "owner_";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "constructor";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "DeployedPortfolioAccountMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "FactorySetupAlreadyFrozen";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "FactorySetupNotFrozen";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "deployer";
        readonly type: "address";
    }];
    readonly name: "InvalidPortfolioDeployerBinding";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "router";
        readonly type: "address";
    }];
    readonly name: "InvalidRouterBinding";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidStrikeGrid";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }];
    readonly name: "PortfolioAccountAlreadyExists";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "deadline";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioActivationDeadlinePassed";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "expected";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "actual";
        readonly type: "address";
    }];
    readonly name: "PortfolioCollateralTokenMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidCloseout";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidLimits";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidMargin";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidModel";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidSalt";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "PortfolioConfigSameParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "maxOrdinal";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxAllowedOrdinal";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioConfigStrikeGridTooWide";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigZeroAddress";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedOwner";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedPendingOwner";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedPortfolioParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "token";
        readonly type: "address";
    }, {
        readonly internalType: "uint8";
        readonly name: "decimals";
        readonly type: "uint8";
    }];
    readonly name: "UnsupportedCollateralDecimals";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "router";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "accountDeployer";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "positionStoreDeployer";
        readonly type: "address";
    }];
    readonly name: "FactoryConfiguredAndFrozen";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "previousOwner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "OwnershipTransferStarted";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "previousOwner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "OwnershipTransferred";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "configHash";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "positionStore";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "partyA";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "partyB";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "baseAsset";
        readonly type: "address";
    }];
    readonly name: "PortfolioAccountCreated";
    readonly type: "event";
}, {
    readonly inputs: readonly [];
    readonly name: "EXPECTED_ACCOUNT_DEPLOYER_VERSION";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "EXPECTED_POSITION_STORE_DEPLOYER_VERSION";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "EXPECTED_ROUTER_VERSION";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "MAX_SUPPORTED_COLLATERAL_DECIMALS";
    readonly outputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "";
        readonly type: "uint8";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "acceptOwnership";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "accountDeployer";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly name: "accountOf";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "computePortfolioConfigHash";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "pure";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "computePortfolioId";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "router_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "accountDeployer_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "positionStoreDeployer_";
        readonly type: "address";
    }];
    readonly name: "configureAndFreeze";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "createPortfolio";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly name: "isPortfolioAccount";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly name: "isPositionStore";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "owner";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "pendingOwner";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "portfolioRecord";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "address";
            readonly name: "account";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "positionStore";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "partyA";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "partyB";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "baseAsset";
            readonly type: "address";
        }, {
            readonly internalType: "uint8";
            readonly name: "baseAssetDecimals";
            readonly type: "uint8";
        }];
        readonly internalType: "struct IOTCFactoryV3.PortfolioRecord";
        readonly name: "";
        readonly type: "tuple";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "positionStoreDeployer";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly name: "positionStoreOf";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "predictPortfolioContracts";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "positionStore";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "router";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "setupFrozen";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "transferOwnership";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}];
export declare const otcRouterV3Abi: readonly [{
    readonly inputs: readonly [{
        readonly internalType: "contract IOTCFactoryV3";
        readonly name: "factory_";
        readonly type: "address";
    }, {
        readonly internalType: "contract IOracleFixing";
        readonly name: "oracleFixing_";
        readonly type: "address";
    }, {
        readonly internalType: "contract IOTCTradeValidatorV3";
        readonly name: "tradeValidator_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "marketBaseAsset_";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "constructor";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }];
    readonly name: "EmergencyCloseInvalidReceiver";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "actualTokenBalance";
        readonly type: "uint256";
    }];
    readonly name: "EmergencyCloseInvalidSplit";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "expectedProposer";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "expectedPartyAReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "expectedPartyBReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "expectedPartyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "expectedPartyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "EmergencyCloseProposalMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "EmergencyCloseProposalMissing";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "proposer";
        readonly type: "address";
    }];
    readonly name: "EmergencyCloseSelfExecute";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "priceSource";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "expectedBaseAsset";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "actualBaseAsset";
        readonly type: "address";
    }];
    readonly name: "InvalidOracleBaseAsset";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint32";
        readonly name: "actualWindowSeconds";
        readonly type: "uint32";
    }];
    readonly name: "InvalidOracleFixingWindow";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidStrikeGrid";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "signer";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "filler";
        readonly type: "address";
    }];
    readonly name: "PackageTradeFillerNotCounterparty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "resolvedPremium";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "fillerPremiumLimit";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradePremiumLimitExceeded";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "requestedPremium";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "representablePremium";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradePremiumNotRepresentable";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "PortfolioAccountMissing";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "PortfolioBindingMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "available";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "required";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCloseoutNotAllowed";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "eligibleAt";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCloseoutNoticeRequired";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "available";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "required";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCloseoutNoticeStillBreached";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCloseoutRequiresSettlement";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidCloseout";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidLimits";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidMargin";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidModel";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigInvalidSalt";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "PortfolioConfigSameParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "maxOrdinal";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxAllowedOrdinal";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioConfigStrikeGridTooWide";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PortfolioConfigZeroAddress";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "actual";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "limit";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioLimitExceeded";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "available";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "required";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioMarginDeficit";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint8";
        readonly name: "status";
        readonly type: "uint8";
    }];
    readonly name: "PortfolioNotActive";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "requestedExpiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "requiredExpiry";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioSettlementOutOfOrder";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ReentrancyGuardReentrantCall";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedPortfolioParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "proposer";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "executor";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "EmergencyCloseExecuted";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "proposer";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "EmergencyCloseProposed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "breachedParty";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "liquidator";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "currentPrice";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "int256";
        readonly name: "partyAModelValue";
        readonly type: "int256";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "closeoutValue";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "closeoutPaid";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "closeoutUnpaid";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "liquidatorReward";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "closeoutFee";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioClosedOut";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "PortfolioCloseoutNoticeCleared";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "breachedParty";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "eligibleAt";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCloseoutNoticeRecorded";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "settlementPrice";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "payoff";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "unpaid";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioExpirySettled";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "settlementPrice";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "defaultedParty";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "int256";
        readonly name: "terminalPartyAValue";
        readonly type: "int256";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "closeoutValue";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "closeoutPaid";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "closeoutUnpaid";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioSettlementDefaultClosed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "signer";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "filler";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "resolvedPremium";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "currentPrice";
        readonly type: "uint256";
    }];
    readonly name: "UserSignedPackageTradeExecuted";
    readonly type: "event";
}, {
    readonly inputs: readonly [];
    readonly name: "ROUTER_VERSION";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "clearCloseoutNotice";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "cleared";
        readonly type: "bool";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "breachedParty";
        readonly type: "address";
    }];
    readonly name: "closeoutPortfolio";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "address";
            readonly name: "breachedParty";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "liquidator";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "currentPrice";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "maintenanceRequirement";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "breachedCollateralBefore";
            readonly type: "uint256";
        }, {
            readonly internalType: "int256";
            readonly name: "partyAModelValue";
            readonly type: "int256";
        }, {
            readonly internalType: "address";
            readonly name: "payer";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "receiver";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutValue";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutPaid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutUnpaid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "liquidatorReward";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutFee";
            readonly type: "uint256";
        }];
        readonly internalType: "struct IOTCRouterV3.PortfolioCloseout";
        readonly name: "closeout";
        readonly type: "tuple";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "depositCollateral";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "credited";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "emergencyCloseProposal";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "address";
            readonly name: "proposer";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "partyAReceiver";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "partyBReceiver";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyATokenAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyBTokenAmount";
            readonly type: "uint256";
        }];
        readonly internalType: "struct IOTCRouterV3.EmergencyCloseProposal";
        readonly name: "proposal";
        readonly type: "tuple";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "executeEmergencyClose";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "nonce";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "deadline";
            readonly type: "uint64";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint8";
                readonly name: "kind";
                readonly type: "uint8";
            }, {
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint256";
                readonly name: "strike";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "partyAAmountDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
            readonly name: "optionDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "int256";
                readonly name: "partyASizeDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "deliveryPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
            readonly name: "forwardDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "payer";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "receiver";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "startAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "endAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint64";
                readonly name: "startTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "endTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "premiumPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
            readonly name: "premium";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraDataHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PackageTrade";
        readonly name: "packageTrade";
        readonly type: "tuple";
    }, {
        readonly internalType: "bytes";
        readonly name: "userSignature";
        readonly type: "bytes";
    }, {
        readonly internalType: "uint256";
        readonly name: "fillerPremiumLimit";
        readonly type: "uint256";
    }];
    readonly name: "executeUserSignedPackageTrade";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "factory";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCFactoryV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "nonce";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "deadline";
            readonly type: "uint64";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint8";
                readonly name: "kind";
                readonly type: "uint8";
            }, {
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint256";
                readonly name: "strike";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "partyAAmountDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
            readonly name: "optionDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "int256";
                readonly name: "partyASizeDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "deliveryPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
            readonly name: "forwardDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "payer";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "receiver";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "startAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "endAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint64";
                readonly name: "startTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "endTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "premiumPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
            readonly name: "premium";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraDataHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PackageTrade";
        readonly name: "packageTrade";
        readonly type: "tuple";
    }];
    readonly name: "hashPackageTrade";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "marketBaseAsset";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "breachedParty";
        readonly type: "address";
    }];
    readonly name: "notifyCloseoutBreach";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "eligibleAt";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "oracleFixing";
    readonly outputs: readonly [{
        readonly internalType: "contract IOracleFixing";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "nonce";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "deadline";
            readonly type: "uint64";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint8";
                readonly name: "kind";
                readonly type: "uint8";
            }, {
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint256";
                readonly name: "strike";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "partyAAmountDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
            readonly name: "optionDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "int256";
                readonly name: "partyASizeDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "deliveryPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
            readonly name: "forwardDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "payer";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "receiver";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "startAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "endAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint64";
                readonly name: "startTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "endTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "premiumPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
            readonly name: "premium";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraDataHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PackageTrade";
        readonly name: "packageTrade";
        readonly type: "tuple";
    }];
    readonly name: "packageTradeDigest";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "digest";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "proposeEmergencyClose";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "settleExpiredPortfolioExpiry";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "expiry";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "settlementPrice";
            readonly type: "uint256";
        }, {
            readonly internalType: "int256";
            readonly name: "partyAPayoff";
            readonly type: "int256";
        }, {
            readonly internalType: "address";
            readonly name: "payer";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "receiver";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "payoff";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "paid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "unpaid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "newEpoch";
            readonly type: "uint64";
        }];
        readonly internalType: "struct IOTCRouterV3.PortfolioExpirySettlement";
        readonly name: "settlement";
        readonly type: "tuple";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "tradeValidator";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCTradeValidatorV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }];
    readonly name: "withdrawCollateral";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}];
export declare const otcAccountV3Abi: readonly [{
    readonly inputs: readonly [];
    readonly name: "AlreadyInitialized";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }];
    readonly name: "EmergencyCloseInvalidReceiver";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "actualTokenBalance";
        readonly type: "uint256";
    }];
    readonly name: "EmergencyCloseInvalidSplit";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "available";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "required";
        readonly type: "uint256";
    }];
    readonly name: "InsufficientCollateral";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "expected";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "actual";
        readonly type: "uint256";
    }];
    readonly name: "InvalidPackageTradeNonce";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "decimals";
        readonly type: "uint8";
    }];
    readonly name: "OTCUnitUnsupportedDecimals";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "PortfolioEmergencyCloseFinalized";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint8";
        readonly name: "status";
        readonly type: "uint8";
    }];
    readonly name: "PortfolioNotActive";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ReentrancyGuardReentrantCall";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "token";
        readonly type: "address";
    }];
    readonly name: "SafeERC20FailedOperation";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentDebt";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "debtDelta";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "debtCap";
        readonly type: "uint256";
    }];
    readonly name: "SettlementDebtCapExceeded";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "SettlementDebtOverflow";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedFactory";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedPortfolioParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedRouter";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "limit";
        readonly type: "uint256";
    }];
    readonly name: "UnpaidSettlementExpiryLimitExceeded";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAmount";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "baseAsset";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCollateralDeposited";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "fromParty";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "toParty";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCollateralMoved";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "baseAsset";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioCollateralWithdrawn";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioEmergencyClosed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "remainingUnpaid";
        readonly type: "uint256";
    }];
    readonly name: "UnpaidCloseoutClaimed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "remainingUnpaid";
        readonly type: "uint256";
    }];
    readonly name: "UnpaidSettlementPaid";
    readonly type: "event";
}, {
    readonly inputs: readonly [];
    readonly name: "MAX_UNPAID_SETTLEMENT_DEBT";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "MAX_UNPAID_SETTLEMENT_EXPIRIES";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "admissionState";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "uint256";
            readonly name: "partyABalance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyBBalance";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyATotalDebt";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyBTotalDebt";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyANoticeDebt";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyBNoticeDebt";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyACloseoutEligibleAt";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "partyBCloseoutEligibleAt";
            readonly type: "uint256";
        }];
        readonly internalType: "struct IOTCAccountV3.AdmissionState";
        readonly name: "state";
        readonly type: "tuple";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "balanceOf";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseAsset";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseAssetBalance";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseAssetDecimals";
    readonly outputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "";
        readonly type: "uint8";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseAssetUnit";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "claimUnpaidCloseout";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "claimUnpaidSettlement";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "closeoutEligibleAt";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "configHash";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "counterparty";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "depositCollateral";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "credited";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "emergencyClosed";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "factory";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "factory_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "router_";
        readonly type: "address";
    }, {
        readonly internalType: "contract IOTCPositionStoreV3";
        readonly name: "positionStore_";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "configHash_";
        readonly type: "bytes32";
    }, {
        readonly internalType: "bytes32";
        readonly name: "portfolioId_";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "partyA_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyB_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "baseAsset_";
        readonly type: "address";
    }, {
        readonly internalType: "uint8";
        readonly name: "baseAssetDecimals_";
        readonly type: "uint8";
    }];
    readonly name: "initialize";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "packageTradeNonce";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "partyA";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "partyB";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "payUnpaidSettlement";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "portfolioId";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "positionStore";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCPositionStoreV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "previewWithdrawDebit";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "debited";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "tokenAmount";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "router";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "routerBumpPackageNonce";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "routerClearCloseoutNotice";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "routerClosePortfolio";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expectedNonce";
        readonly type: "uint256";
    }];
    readonly name: "routerConsumePackageNonce";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "routerDepositCollateralFrom";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "credited";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "routerEmergencyClose";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "fromParty";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "toParty";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "routerMoveCollateral";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "breachedParty";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "liquidator";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "feeReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "rewardTarget";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "feeTarget";
        readonly type: "uint256";
    }];
    readonly name: "routerPayCloseoutCosts";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "liquidatorReward";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "closeoutFee";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "closeoutValue";
        readonly type: "uint256";
    }];
    readonly name: "routerPayCloseoutValue";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "unpaid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "eligibleAt";
        readonly type: "uint256";
    }];
    readonly name: "routerSetCloseoutEligibleAt";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "int256";
        readonly name: "partyAPayoff";
        readonly type: "int256";
    }];
    readonly name: "routerSettlePayoff";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "payoff";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "unpaid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "routerWithdrawTo";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }];
    readonly name: "settlementNetDebtByPayer";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "status";
    readonly outputs: readonly [{
        readonly internalType: "enum IOTCAccountV3.PortfolioStatus";
        readonly name: "";
        readonly type: "uint8";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "totalBalance";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }];
    readonly name: "totalDebtByPayer";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }];
    readonly name: "unpaidCloseout";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }];
    readonly name: "unpaidCloseoutDebt";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }];
    readonly name: "unpaidSettlement";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }];
    readonly name: "unpaidSettlementDebt";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}];
export declare const otcPositionStoreV3Abi: readonly [{
    readonly inputs: readonly [];
    readonly name: "AlreadyInitialized";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "kind";
        readonly type: "uint8";
    }];
    readonly name: "BlackScholesInvalidOptionKind";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "BlackScholesInvalidSpot";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "BlackScholesInvalidStrike";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "BlackScholesInvalidVol";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "BlackScholesMathOverflow";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidStrikeGrid";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCMarginInvalidConfig";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCMarginInvalidPrice";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "activeBuckets";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxBuckets";
        readonly type: "uint256";
    }];
    readonly name: "OTCPositionBucketCapExceeded";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "OTCPositionEpochOverflow";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCPositionInvalidForwardDeliveryPrice";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "kind";
        readonly type: "uint8";
    }];
    readonly name: "OTCPositionInvalidOptionKind";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCPositionInvalidParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCPositionInvalidPortfolio";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "expectedPartyA";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "expectedPartyB";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "actualPartyA";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "actualPartyB";
        readonly type: "address";
    }];
    readonly name: "OTCPositionPartiesMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "OTCPositionSameParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCPositionZeroAmountDelta";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "int256";
        readonly name: "signedValue";
        readonly type: "int256";
    }, {
        readonly internalType: "uint256";
        readonly name: "unsignedValue";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "scaledMagnitude";
        readonly type: "uint256";
    }];
    readonly name: "OTCSignedMulOverflow";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCUnitInvalidPrice";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "value";
        readonly type: "uint256";
    }];
    readonly name: "OTCUnitSignedOverflow";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "OTCValuationInvalidParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "OTCValuationInvalidSpot";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "ordinal";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxOrdinal";
        readonly type: "uint256";
    }];
    readonly name: "OrdinalOutOfRange";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "ordinal";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxOrdinal";
        readonly type: "uint256";
    }];
    readonly name: "OrdinalOutOfRange";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioExpiryNoOpenPosition";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioExpiryNotExpired";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "expected";
        readonly type: "bytes32";
    }, {
        readonly internalType: "bytes32";
        readonly name: "actual";
        readonly type: "bytes32";
    }];
    readonly name: "PortfolioStoreConfigMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "PortfolioStoreInvalidParty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "expected";
        readonly type: "bytes32";
    }, {
        readonly internalType: "bytes32";
        readonly name: "actual";
        readonly type: "bytes32";
    }];
    readonly name: "PortfolioStoreInvalidPortfolio";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "strike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxStrike";
        readonly type: "uint256";
    }];
    readonly name: "StrikeAboveMax";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "strike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "minStrike";
        readonly type: "uint256";
    }];
    readonly name: "StrikeBelowMin";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "strike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "minStrike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "spacing";
        readonly type: "uint256";
    }];
    readonly name: "StrikeNotOnGrid";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedRouter";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "account";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "advancePortfolioExpiryEpoch";
    readonly outputs: readonly [{
        readonly internalType: "uint64";
        readonly name: "newEpoch";
        readonly type: "uint64";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "nonce";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "deadline";
            readonly type: "uint64";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint8";
                readonly name: "kind";
                readonly type: "uint8";
            }, {
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint256";
                readonly name: "strike";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "partyAAmountDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
            readonly name: "optionDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "int256";
                readonly name: "partyASizeDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "deliveryPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
            readonly name: "forwardDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "payer";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "receiver";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "startAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "endAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint64";
                readonly name: "startTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "endTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "premiumPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
            readonly name: "premium";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraDataHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PackageTrade";
        readonly name: "packageTrade";
        readonly type: "tuple";
    }];
    readonly name: "applyPackageTrade";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "configHash";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "hasOpenPosition";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }];
    readonly name: "hasPriceDependentLiability";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "account_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "router_";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "portfolioId_";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "partyA_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyB_";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "configHash_";
        readonly type: "bytes32";
    }, {
        readonly components: readonly [{
            readonly internalType: "uint256";
            readonly name: "minStrike";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "maxStrike";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "spacing";
            readonly type: "uint256";
        }];
        readonly internalType: "struct OrdinalStrikeLib.Grid";
        readonly name: "strikeGrid_";
        readonly type: "tuple";
    }];
    readonly name: "initialize";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "price";
        readonly type: "uint256";
    }];
    readonly name: "intrinsicPayoffAt";
    readonly outputs: readonly [{
        readonly internalType: "int256";
        readonly name: "";
        readonly type: "int256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "partyA";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "partyB";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "index";
        readonly type: "uint256";
    }];
    readonly name: "portfolioExpiryAt";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "portfolioExpiryCount";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "portfolioId";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "party";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "spotPrice";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "valuationTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "portfolioModelValueAtPrice";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "int256";
            readonly name: "value";
            readonly type: "int256";
        }];
        readonly internalType: "struct OTCValuationV3Lib.PortfolioModelValue";
        readonly name: "";
        readonly type: "tuple";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentPrice";
        readonly type: "uint256";
    }];
    readonly name: "portfolioRequirements";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "initialRequirement";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maintenanceRequirement";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OTCMarginV3Lib.RequirementMetrics";
            readonly name: "partyA";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "initialRequirement";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maintenanceRequirement";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OTCMarginV3Lib.RequirementMetrics";
            readonly name: "partyB";
            readonly type: "tuple";
        }, {
            readonly internalType: "uint256";
            readonly name: "activeExpiryCount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "activePositionCount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "maxActiveOptionBucketsPerExpiry";
            readonly type: "uint256";
        }];
        readonly internalType: "struct OTCMarginV3Lib.PortfolioRequirements";
        readonly name: "";
        readonly type: "tuple";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "router";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "strikeGridHash";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}];
export declare const otcLpVaultV3Abi: readonly [{
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "owner_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "curator_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "marketMaker_";
        readonly type: "address";
    }, {
        readonly internalType: "contract IOTCRouterV3";
        readonly name: "router_";
        readonly type: "address";
    }, {
        readonly internalType: "contract IOTCFactoryV3";
        readonly name: "protocolFactory_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "baseAsset_";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "constructor";
}, {
    readonly inputs: readonly [];
    readonly name: "ReentrancyGuardReentrantCall";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "token";
        readonly type: "address";
    }];
    readonly name: "SafeERC20FailedOperation";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedOwner";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedPendingOwner";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "caller";
        readonly type: "address";
    }];
    readonly name: "UnauthorizedVaultCaller";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "VaultAlreadyBound";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "VaultConfigMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "expected";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "actual";
        readonly type: "address";
    }];
    readonly name: "VaultInvalidBaseAsset";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "expected";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "actual";
        readonly type: "address";
    }];
    readonly name: "VaultInvalidCounterparty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly name: "VaultInvalidPortfolioRecord";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "VaultNotBound";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "VaultPaused";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "VaultPremiumOnlyPackageForbidden";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAmount";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "uint256";
        readonly name: "approvalEpoch";
        readonly type: "uint256";
    }];
    readonly name: "ApprovalEpochAdvanced";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "previousCurator";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "curator";
        readonly type: "address";
    }];
    readonly name: "CuratorSet";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "payer";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "IdleDeposited";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "IdleWithdrawn";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "previousOwner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "OwnershipTransferStarted";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "previousOwner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "OwnershipTransferred";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "digest";
        readonly type: "bytes32";
    }];
    readonly name: "PackageDigestApproved";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "digest";
        readonly type: "bytes32";
    }];
    readonly name: "PackageDigestRevoked";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: false;
        readonly internalType: "bool";
        readonly name: "paused";
        readonly type: "bool";
    }];
    readonly name: "PausedSet";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "configHash";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "positionStore";
        readonly type: "address";
    }];
    readonly name: "PortfolioBound";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "requestedAmount";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "creditedAmount";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioFunded";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "PortfolioRepatriated";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "owner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "VaultEmergencyCloseExecuted";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "owner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "VaultEmergencyCloseProposed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "resolvedPremium";
        readonly type: "uint256";
    }];
    readonly name: "VaultPackageTradeExecuted";
    readonly type: "event";
}, {
    readonly inputs: readonly [];
    readonly name: "ERC1271_MAGIC";
    readonly outputs: readonly [{
        readonly internalType: "bytes4";
        readonly name: "";
        readonly type: "bytes4";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "acceptOwnership";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "account";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCAccountV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "digest";
        readonly type: "bytes32";
    }];
    readonly name: "approvalDigestKey";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "approvalEpoch";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "digest";
        readonly type: "bytes32";
    }];
    readonly name: "approvePackageDigest";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "nonce";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "deadline";
            readonly type: "uint64";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint8";
                readonly name: "kind";
                readonly type: "uint8";
            }, {
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint256";
                readonly name: "strike";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "partyAAmountDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
            readonly name: "optionDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "int256";
                readonly name: "partyASizeDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "deliveryPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
            readonly name: "forwardDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "payer";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "receiver";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "startAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "endAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint64";
                readonly name: "startTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "endTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "premiumPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
            readonly name: "premium";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraDataHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PackageTrade";
        readonly name: "packageTrade";
        readonly type: "tuple";
    }];
    readonly name: "approvePackageTrade";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "digest";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly name: "approvedDigest";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseAsset";
    readonly outputs: readonly [{
        readonly internalType: "contract IERC20";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseAssetUnit";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "bindExistingPortfolio";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "claimUnpaidCloseout";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "claimUnpaidSettlement";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "clearCloseoutNotice";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "cleared";
        readonly type: "bool";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "breachedParty";
        readonly type: "address";
    }];
    readonly name: "closeoutPortfolio";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "address";
            readonly name: "breachedParty";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "liquidator";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "currentPrice";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "maintenanceRequirement";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "breachedCollateralBefore";
            readonly type: "uint256";
        }, {
            readonly internalType: "int256";
            readonly name: "partyAModelValue";
            readonly type: "int256";
        }, {
            readonly internalType: "address";
            readonly name: "payer";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "receiver";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutValue";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutPaid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutUnpaid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "liquidatorReward";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "closeoutFee";
            readonly type: "uint256";
        }];
        readonly internalType: "struct IOTCRouterV3.PortfolioCloseout";
        readonly name: "closeout";
        readonly type: "tuple";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "configHash";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "createAndBindPortfolio";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "account_";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "portfolioId_";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "curator";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "depositIdle";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "credited";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "executeEmergencyClose";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "nonce";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "deadline";
            readonly type: "uint64";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint8";
                readonly name: "kind";
                readonly type: "uint8";
            }, {
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint256";
                readonly name: "strike";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "partyAAmountDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
            readonly name: "optionDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "int256";
                readonly name: "partyASizeDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "deliveryPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
            readonly name: "forwardDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "payer";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "receiver";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "startAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "endAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint64";
                readonly name: "startTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "endTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "premiumPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
            readonly name: "premium";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraDataHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PackageTrade";
        readonly name: "packageTrade";
        readonly type: "tuple";
    }, {
        readonly internalType: "bytes";
        readonly name: "counterpartySignature";
        readonly type: "bytes";
    }, {
        readonly internalType: "uint256";
        readonly name: "fillerPremiumLimit";
        readonly type: "uint256";
    }];
    readonly name: "executeSignedPackageTrade";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "fundPortfolio";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "credited";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "hash";
        readonly type: "bytes32";
    }, {
        readonly internalType: "bytes";
        readonly name: "signature";
        readonly type: "bytes";
    }];
    readonly name: "isValidSignature";
    readonly outputs: readonly [{
        readonly internalType: "bytes4";
        readonly name: "";
        readonly type: "bytes4";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "marketMaker";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "breachedParty";
        readonly type: "address";
    }];
    readonly name: "notifyCloseoutBreach";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "eligibleAt";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "owner";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "paused";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "payUnpaidSettlement";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "paid";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "pendingOwner";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "portfolioBound";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "portfolioId";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "positionStore";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCPositionStoreV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "address";
        readonly name: "partyAReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "partyBReceiver";
        readonly type: "address";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyATokenAmount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "partyBTokenAmount";
        readonly type: "uint256";
    }];
    readonly name: "proposeEmergencyClose";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "protocolFactory";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCFactoryV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly name: "repatriateFromPortfolio";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "digest";
        readonly type: "bytes32";
    }];
    readonly name: "revokePackageDigest";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "router";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCRouterV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "newCurator";
        readonly type: "address";
    }];
    readonly name: "setCurator";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bool";
        readonly name: "paused_";
        readonly type: "bool";
    }];
    readonly name: "setPaused";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "settleExpiredPortfolioExpiry";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "expiry";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "settlementPrice";
            readonly type: "uint256";
        }, {
            readonly internalType: "int256";
            readonly name: "partyAPayoff";
            readonly type: "int256";
        }, {
            readonly internalType: "address";
            readonly name: "payer";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "receiver";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "payoff";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "paid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "unpaid";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "newEpoch";
            readonly type: "uint64";
        }];
        readonly internalType: "struct IOTCRouterV3.PortfolioExpirySettlement";
        readonly name: "settlement";
        readonly type: "tuple";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "transferOwnership";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "vaultFactory";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }];
    readonly name: "withdrawIdle";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "amount";
        readonly type: "uint256";
    }, {
        readonly internalType: "address";
        readonly name: "receiver";
        readonly type: "address";
    }];
    readonly name: "withdrawPortfolioTo";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}];
export declare const otcLpVaultFactoryV3Abi: readonly [{
    readonly inputs: readonly [{
        readonly internalType: "contract IOTCRouterV3";
        readonly name: "router_";
        readonly type: "address";
    }, {
        readonly internalType: "contract IOTCFactoryV3";
        readonly name: "protocolFactory_";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "constructor";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "expectedVault";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "configuredPartyA";
        readonly type: "address";
    }];
    readonly name: "VaultConfigMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "vault";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "owner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "marketMaker";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "curator";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "address";
        readonly name: "baseAsset";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "bytes32";
        readonly name: "salt";
        readonly type: "bytes32";
    }];
    readonly name: "LPVaultDeployed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "vault";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }];
    readonly name: "LPVaultPortfolioCreated";
    readonly type: "event";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "curator";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "marketMaker";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "baseAsset";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "salt";
        readonly type: "bytes32";
    }, {
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }];
    readonly name: "createVaultAndPortfolio";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "vault";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "portfolioId";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "curator";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "marketMaker";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "baseAsset";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "salt";
        readonly type: "bytes32";
    }];
    readonly name: "deployVault";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "vault";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "owner";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "curator";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "marketMaker";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "baseAsset";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "salt";
        readonly type: "bytes32";
    }];
    readonly name: "predictVault";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "protocolFactory";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCFactoryV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "router";
    readonly outputs: readonly [{
        readonly internalType: "contract IOTCRouterV3";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}];
export declare const otcTradeValidatorV3Abi: readonly [{
    readonly inputs: readonly [];
    readonly name: "ECDSAInvalidSignature";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "length";
        readonly type: "uint256";
    }];
    readonly name: "ECDSAInvalidSignatureLength";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "s";
        readonly type: "bytes32";
    }];
    readonly name: "ECDSAInvalidSignatureS";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "expectedSigner";
        readonly type: "address";
    }];
    readonly name: "InvalidPackageSignature";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidStrikeGrid";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "expected";
        readonly type: "bytes32";
    }, {
        readonly internalType: "bytes32";
        readonly name: "actual";
        readonly type: "bytes32";
    }];
    readonly name: "PackageTradeConfigHashMismatch";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PackageTradeEmpty";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxAllowedExpiry";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradeExpiryBeyondMax";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PackageTradeInvalidDeadline";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradeInvalidExpiry";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PackageTradeInvalidForwardDeliveryPrice";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "kind";
        readonly type: "uint8";
    }];
    readonly name: "PackageTradeInvalidOptionKind";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PackageTradeInvalidPortfolio";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PackageTradeInvalidPremiumTransfer";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "endTime";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradePremiumExpired";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "startTime";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradePremiumNotStarted";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "legCount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxLegs";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradeTooManyForwardLegs";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "legCount";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxLegs";
        readonly type: "uint256";
    }];
    readonly name: "PackageTradeTooManyOptionLegs";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PackageTradeZeroForwardDelta";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PackageTradeZeroOptionDelta";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "strike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "maxStrike";
        readonly type: "uint256";
    }];
    readonly name: "StrikeAboveMax";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "strike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "minStrike";
        readonly type: "uint256";
    }];
    readonly name: "StrikeBelowMin";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "strike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "minStrike";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "spacing";
        readonly type: "uint256";
    }];
    readonly name: "StrikeNotOnGrid";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "partyA";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "partyB";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "collateralToken";
                readonly type: "address";
            }, {
                readonly internalType: "bytes32";
                readonly name: "portfolioSalt";
                readonly type: "bytes32";
            }, {
                readonly internalType: "uint64";
                readonly name: "activationDeadline";
                readonly type: "uint64";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CoreConfig";
            readonly name: "core";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint256";
                readonly name: "minStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "maxStrike";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "spacing";
                readonly type: "uint256";
            }];
            readonly internalType: "struct OrdinalStrikeLib.Grid";
            readonly name: "strikeGrid";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "lowerStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "upperStressPriceBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "minMarginFloorBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "initialMarginBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maintenanceMarginBps";
                readonly type: "uint32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.MarginConfig";
            readonly name: "margin";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "volatilityOracle";
                readonly type: "address";
            }, {
                readonly internalType: "uint32";
                readonly name: "minVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "maxVolBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyAShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "partyBShortVolSpreadBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "longVolDiscountBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "oracleGasLimit";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxModelAge";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "maxTimeToExpiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "modelDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.ModelConfig";
            readonly name: "model";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint32";
                readonly name: "closeoutRewardBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint32";
                readonly name: "closeoutFeeBps";
                readonly type: "uint32";
            }, {
                readonly internalType: "uint64";
                readonly name: "gracePeriod";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "closeoutPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCConfigV3Lib.CloseoutConfig";
            readonly name: "closeout";
            readonly type: "tuple";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint16";
                readonly name: "maxActiveExpiries";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActiveOptionBucketsPerExpiry";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxActivePositions";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxOptionLegsPerPackage";
                readonly type: "uint16";
            }, {
                readonly internalType: "uint16";
                readonly name: "maxForwardLegsPerPackage";
                readonly type: "uint16";
            }];
            readonly internalType: "struct OTCConfigV3Lib.LimitsConfig";
            readonly name: "limits";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraConfigHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCConfigV3Lib.PortfolioConfig";
        readonly name: "config";
        readonly type: "tuple";
    }, {
        readonly internalType: "bytes32";
        readonly name: "expectedPortfolioId";
        readonly type: "bytes32";
    }, {
        readonly internalType: "bytes32";
        readonly name: "expectedConfigHash";
        readonly type: "bytes32";
    }, {
        readonly components: readonly [{
            readonly internalType: "bytes32";
            readonly name: "portfolioId";
            readonly type: "bytes32";
        }, {
            readonly internalType: "bytes32";
            readonly name: "configHash";
            readonly type: "bytes32";
        }, {
            readonly internalType: "uint256";
            readonly name: "nonce";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "deadline";
            readonly type: "uint64";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint8";
                readonly name: "kind";
                readonly type: "uint8";
            }, {
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint256";
                readonly name: "strike";
                readonly type: "uint256";
            }, {
                readonly internalType: "int256";
                readonly name: "partyAAmountDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.OptionDelta[]";
            readonly name: "optionDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "uint64";
                readonly name: "expiry";
                readonly type: "uint64";
            }, {
                readonly internalType: "int256";
                readonly name: "partyASizeDelta";
                readonly type: "int256";
            }, {
                readonly internalType: "uint256";
                readonly name: "deliveryPrice";
                readonly type: "uint256";
            }, {
                readonly internalType: "bytes32";
                readonly name: "legDataHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.ForwardDelta[]";
            readonly name: "forwardDeltas";
            readonly type: "tuple[]";
        }, {
            readonly components: readonly [{
                readonly internalType: "address";
                readonly name: "payer";
                readonly type: "address";
            }, {
                readonly internalType: "address";
                readonly name: "receiver";
                readonly type: "address";
            }, {
                readonly internalType: "uint256";
                readonly name: "startAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint256";
                readonly name: "endAmount";
                readonly type: "uint256";
            }, {
                readonly internalType: "uint64";
                readonly name: "startTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "uint64";
                readonly name: "endTime";
                readonly type: "uint64";
            }, {
                readonly internalType: "bytes32";
                readonly name: "premiumPolicyHash";
                readonly type: "bytes32";
            }];
            readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
            readonly name: "premium";
            readonly type: "tuple";
        }, {
            readonly internalType: "bytes32";
            readonly name: "extraDataHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PackageTrade";
        readonly name: "packageTrade";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "hashAndValidatePackageTrade";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "pure";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "verifyingContract";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }];
    readonly name: "packageTradeDigest";
    readonly outputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "";
        readonly type: "bytes32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "verifyingContract";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }, {
        readonly internalType: "bytes";
        readonly name: "signature";
        readonly type: "bytes";
    }];
    readonly name: "recoverPackageSigner";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "verifyingContract";
        readonly type: "address";
    }, {
        readonly internalType: "bytes32";
        readonly name: "packageTradeHash";
        readonly type: "bytes32";
    }, {
        readonly internalType: "address";
        readonly name: "expectedSigner";
        readonly type: "address";
    }, {
        readonly internalType: "bytes";
        readonly name: "signature";
        readonly type: "bytes";
    }];
    readonly name: "requireValidPackageSignature";
    readonly outputs: readonly [];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "address";
            readonly name: "payer";
            readonly type: "address";
        }, {
            readonly internalType: "address";
            readonly name: "receiver";
            readonly type: "address";
        }, {
            readonly internalType: "uint256";
            readonly name: "startAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint256";
            readonly name: "endAmount";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "startTime";
            readonly type: "uint64";
        }, {
            readonly internalType: "uint64";
            readonly name: "endTime";
            readonly type: "uint64";
        }, {
            readonly internalType: "bytes32";
            readonly name: "premiumPolicyHash";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct OTCPackageTradeV3Lib.PremiumTransfer";
        readonly name: "premium";
        readonly type: "tuple";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "resolvePremiumAmount";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "pure";
    readonly type: "function";
}];
export declare const otcVolatilityOracleV3Abi: readonly [{
    readonly inputs: readonly [{
        readonly internalType: "bytes32";
        readonly name: "modelDataHash";
        readonly type: "bytes32";
    }, {
        readonly internalType: "uint256";
        readonly name: "spotPrice";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256[]";
        readonly name: "strikes";
        readonly type: "uint256[]";
    }];
    readonly name: "volatilitySurface";
    readonly outputs: readonly [{
        readonly internalType: "uint32[]";
        readonly name: "volsBps";
        readonly type: "uint32[]";
    }, {
        readonly internalType: "uint64";
        readonly name: "updatedAt";
        readonly type: "uint64";
    }, {
        readonly internalType: "bool";
        readonly name: "valid";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}];
export declare const oracleFixingAbi: readonly [{
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "initialOwner";
        readonly type: "address";
    }, {
        readonly internalType: "contract IOracleTwapSource";
        readonly name: "priceSource_";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "constructor";
}, {
    readonly inputs: readonly [];
    readonly name: "ChainlinkOracleNotSet";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "updatedAt";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "ChainlinkPriceStale";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "ExpiryAlreadyFixed";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "bytes32";
        readonly name: "reasonHash";
        readonly type: "bytes32";
    }];
    readonly name: "ExpiryFixingQuarantined";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "ExpiryNotExpired";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "ExpiryNotQuarantined";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "FixingPriceNotFixed";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidChainlinkMaxStaleness";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "int256";
        readonly name: "answer";
        readonly type: "int256";
    }];
    readonly name: "InvalidChainlinkPrice";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint80";
        readonly name: "roundId";
        readonly type: "uint80";
    }, {
        readonly internalType: "uint80";
        readonly name: "answeredInRound";
        readonly type: "uint80";
    }];
    readonly name: "InvalidChainlinkRound";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidExpiry";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "price";
        readonly type: "uint256";
    }];
    readonly name: "InvalidFixingPrice";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidSequencerGracePeriod";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint80";
        readonly name: "roundId";
        readonly type: "uint80";
    }, {
        readonly internalType: "uint80";
        readonly name: "answeredInRound";
        readonly type: "uint80";
    }];
    readonly name: "InvalidSequencerRound";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "int256";
        readonly name: "answer";
        readonly type: "int256";
    }];
    readonly name: "InvalidSequencerStatus";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "OraclePriceUnavailable";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "owner";
        readonly type: "address";
    }];
    readonly name: "OwnableInvalidOwner";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "account";
        readonly type: "address";
    }];
    readonly name: "OwnableUnauthorizedAccount";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "SequencerDown";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "updatedAt";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "SequencerGracePeriodActive";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "decimals";
        readonly type: "uint8";
    }];
    readonly name: "UnsupportedChainlinkDecimals";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "oracle";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint8";
        readonly name: "decimals";
        readonly type: "uint8";
    }, {
        readonly indexed: false;
        readonly internalType: "uint32";
        readonly name: "maxStalenessSeconds";
        readonly type: "uint32";
    }];
    readonly name: "ChainlinkOracleSet";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "uint256";
        readonly name: "price";
        readonly type: "uint256";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "fixer";
        readonly type: "address";
    }];
    readonly name: "ExpiryFixed";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "ExpiryQuarantineCleared";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly indexed: false;
        readonly internalType: "bytes32";
        readonly name: "reasonHash";
        readonly type: "bytes32";
    }];
    readonly name: "ExpiryQuarantined";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "previousOwner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "OwnershipTransferStarted";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "previousOwner";
        readonly type: "address";
    }, {
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "OwnershipTransferred";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [];
    readonly name: "SequencerUptimeFeedCleared";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: true;
        readonly internalType: "address";
        readonly name: "feed";
        readonly type: "address";
    }, {
        readonly indexed: false;
        readonly internalType: "uint32";
        readonly name: "gracePeriodSeconds";
        readonly type: "uint32";
    }];
    readonly name: "SequencerUptimeFeedSet";
    readonly type: "event";
}, {
    readonly anonymous: false;
    readonly inputs: readonly [{
        readonly indexed: false;
        readonly internalType: "bool";
        readonly name: "enabled";
        readonly type: "bool";
    }];
    readonly name: "UseChainlinkSet";
    readonly type: "event";
}, {
    readonly inputs: readonly [];
    readonly name: "CHAINLINK_CLIP_BPS";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "FIXING_WINDOW_SECONDS";
    readonly outputs: readonly [{
        readonly internalType: "uint32";
        readonly name: "";
        readonly type: "uint32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "acceptOwnership";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "chainlinkDecimals";
    readonly outputs: readonly [{
        readonly internalType: "uint8";
        readonly name: "";
        readonly type: "uint8";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "chainlinkMaxStalenessSeconds";
    readonly outputs: readonly [{
        readonly internalType: "uint32";
        readonly name: "";
        readonly type: "uint32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "chainlinkOracle";
    readonly outputs: readonly [{
        readonly internalType: "contract IChainlinkAggregator";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "clearQuarantine";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "clearSequencerUptimeFeed";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "currentPrice";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "price";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "fixExpiry";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "price";
        readonly type: "uint256";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "fixingSnapshot";
    readonly outputs: readonly [{
        readonly components: readonly [{
            readonly internalType: "bool";
            readonly name: "fixedPrice";
            readonly type: "bool";
        }, {
            readonly internalType: "bool";
            readonly name: "quarantined";
            readonly type: "bool";
        }, {
            readonly internalType: "uint256";
            readonly name: "price";
            readonly type: "uint256";
        }, {
            readonly internalType: "uint64";
            readonly name: "fixedAt";
            readonly type: "uint64";
        }, {
            readonly internalType: "address";
            readonly name: "fixedBy";
            readonly type: "address";
        }, {
            readonly internalType: "bytes32";
            readonly name: "quarantineReason";
            readonly type: "bytes32";
        }];
        readonly internalType: "struct IOracleFixing.FixingSnapshot";
        readonly name: "snapshot";
        readonly type: "tuple";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "getFixingPrice";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "price";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }];
    readonly name: "isFixed";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "owner";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "pendingOwner";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "priceSource";
    readonly outputs: readonly [{
        readonly internalType: "contract IOracleTwapSource";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "expiry";
        readonly type: "uint256";
    }, {
        readonly internalType: "bytes32";
        readonly name: "reasonHash";
        readonly type: "bytes32";
    }];
    readonly name: "quarantineExpiry";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "renounceOwnership";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "sequencerGracePeriodSeconds";
    readonly outputs: readonly [{
        readonly internalType: "uint32";
        readonly name: "";
        readonly type: "uint32";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "sequencerUptimeFeed";
    readonly outputs: readonly [{
        readonly internalType: "contract IChainlinkAggregator";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "contract IChainlinkAggregator";
        readonly name: "oracle";
        readonly type: "address";
    }, {
        readonly internalType: "uint32";
        readonly name: "maxStalenessSeconds";
        readonly type: "uint32";
    }];
    readonly name: "setChainlinkOracle";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "contract IChainlinkAggregator";
        readonly name: "feed";
        readonly type: "address";
    }, {
        readonly internalType: "uint32";
        readonly name: "gracePeriodSeconds";
        readonly type: "uint32";
    }];
    readonly name: "setSequencerUptimeFeed";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "bool";
        readonly name: "enabled";
        readonly type: "bool";
    }];
    readonly name: "setUseChainlink";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "newOwner";
        readonly type: "address";
    }];
    readonly name: "transferOwnership";
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "useChainlink";
    readonly outputs: readonly [{
        readonly internalType: "bool";
        readonly name: "";
        readonly type: "bool";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}];
export declare const uniswapV3HistoricalTwapPriceSourceAbi: readonly [{
    readonly inputs: readonly [{
        readonly internalType: "address";
        readonly name: "pool_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "baseToken_";
        readonly type: "address";
    }, {
        readonly internalType: "address";
        readonly name: "quoteToken_";
        readonly type: "address";
    }];
    readonly stateMutability: "nonpayable";
    readonly type: "constructor";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "secondsAgo";
        readonly type: "uint256";
    }];
    readonly name: "HistoricalWindowTooOld";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidPrice";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "InvalidTwapWindow";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "TokenNotInPool";
    readonly type: "error";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "endTimestamp";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint256";
        readonly name: "currentTimestamp";
        readonly type: "uint256";
    }];
    readonly name: "TwapEndInFuture";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "UnsupportedDecimals";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "ZeroAddress";
    readonly type: "error";
}, {
    readonly inputs: readonly [];
    readonly name: "PRICE_SCALE";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseToken";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "baseUnit";
    readonly outputs: readonly [{
        readonly internalType: "uint128";
        readonly name: "";
        readonly type: "uint128";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "endTimestamp";
        readonly type: "uint256";
    }, {
        readonly internalType: "uint32";
        readonly name: "windowSeconds";
        readonly type: "uint32";
    }];
    readonly name: "getTwapPrice";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "price";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "pool";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "quoteToken";
    readonly outputs: readonly [{
        readonly internalType: "address";
        readonly name: "";
        readonly type: "address";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}, {
    readonly inputs: readonly [];
    readonly name: "quoteUnit";
    readonly outputs: readonly [{
        readonly internalType: "uint256";
        readonly name: "";
        readonly type: "uint256";
    }];
    readonly stateMutability: "view";
    readonly type: "function";
}];
export declare const erc20Abi: readonly [{
    readonly type: "function";
    readonly name: "decimals";
    readonly stateMutability: "view";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
    }];
}, {
    readonly type: "function";
    readonly name: "symbol";
    readonly stateMutability: "view";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "string";
    }];
}, {
    readonly type: "function";
    readonly name: "balanceOf";
    readonly stateMutability: "view";
    readonly inputs: readonly [{
        readonly name: "account";
        readonly type: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
}, {
    readonly type: "function";
    readonly name: "allowance";
    readonly stateMutability: "view";
    readonly inputs: readonly [{
        readonly name: "owner";
        readonly type: "address";
    }, {
        readonly name: "spender";
        readonly type: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
    }];
}, {
    readonly type: "function";
    readonly name: "approve";
    readonly stateMutability: "nonpayable";
    readonly inputs: readonly [{
        readonly name: "spender";
        readonly type: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
    }];
}];
