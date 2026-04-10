#![no_std]
use soroban_sdk::{contract, contractimpl, Env, Address};

pub mod payment_stream;
pub mod escrow;

#[contract]
pub struct RemitChainContract;

#[contractimpl]
impl RemitChainContract {
    pub fn hello(env: Env, to: Address) -> Address {
        // TODO: implement contract initialization
        to
    }
}
