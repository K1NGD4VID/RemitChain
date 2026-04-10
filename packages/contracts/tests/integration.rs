#![cfg(test)]
use soroban_sdk::{testutils::Address as _, Address, Env};
use crate::{RemitChainContract, RemitChainContractClient};

#[test]
fn test_hello() {
    let env = Env::default();
    let contract_id = env.register_contract(None, RemitChainContract);
    let client = RemitChainContractClient::new(&env, &contract_id);

    let user = Address::generate(&env);
    let result = client.hello(&user);
    assert_eq!(result, user);
}
