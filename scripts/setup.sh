#!/bin/bash

# RemitChain Dev Setup Script
echo "🌊 Setting up RemitChain development environment..."

# Check for pnpm
if ! command -v pnpm &> /dev/null
then
    echo "pnpm could not be found. Please install it first: https://pnpm.io/installation"
    exit
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Setup environment variables
if [ ! -f .env ]; then
    echo "📄 Creating .env from .env.example..."
    cp .env.example .env
fi

# Check for Rust (for contracts)
if ! command -v cargo &> /dev/null
then
    echo "⚠️ Cargo could not be found. Rust is required for smart contract development."
else
    echo "🦀 Rust detected. Installing Soroban CLI..."
    cargo install --locked stellar-cli --features opt
fi

echo "✅ Setup complete! Run 'pnpm dev' to start the dashboard."
