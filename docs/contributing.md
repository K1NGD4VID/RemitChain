# Contributing to RemitChain

First off, thank you for considering contributing to RemitChain! It's people like you that make RemitChain such a great tool.

## Code Style Guide
- Use TypeScript for all new features.
- Follow the Prettier and ESLint configurations provided in the root.
- Use functional components and hooks in the dashboard.
- Write unit tests for all SDK logic using Vitest.

## Commit Convention
We use [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `chore:` for maintenance tasks

## Pull Request Process
1. Fork the repository and create your branch from `main`.
2. Ensure the CI pipeline passes (`pnpm lint`, `pnpm type-check`, `pnpm test`).
3. Update the documentation if you're adding or changing features.
4. Add a changeset if your change affects package versions (`pnpm changeset`).
5. Submit your PR and wait for review.

## Wave Bounty Program
We use the Drips Wave program to reward contributors.
1. Look for issues labeled `wave-bounty`.
2. Comment on the issue to be assigned.
3. Complete the task and submit a PR.
4. Once merged, points will be allocated to your GitHub handle on drips.network.
