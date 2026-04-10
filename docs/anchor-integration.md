# Anchor Integration Guide

RemitChain leverages Stellar's interoperability standards (SEPs) to facilitate seamless off-ramps to local African currencies.

## Supported Standards

### SEP-6: Deposit and Withdrawal API
Used for programmatic off-ramps where the SDK handles the interaction with the anchor's API.

### SEP-24: Hosted Deposit and Withdrawal
Used for interactive off-ramps where the user interacts with a web view provided by the anchor (e.g., for KYC).

## Integration Partners

### Yellow Card (Nigeria, Ghana, Kenya)
- **Asset**: USDC
- **Off-ramp**: Bank Transfer, Mobile Money
- **Standard**: SEP-6 / SEP-24

### Flutterwave
- **Asset**: USDC / NGN
- **Off-ramp**: Bank Account, Mobile Money
- **Standard**: Custom API (wrapped by RemitChain SDK)

## Implementation Steps
1. **Discovery**: Fetch `stellar.toml` from the anchor domain.
2. **Authentication**: Perform SEP-10 authentication to get a JWT.
3. **Inquiry**: Check for available off-ramp methods and fees.
4. **Execution**: Submit a withdrawal request and send USDC to the anchor's address.
