# ETHVault - Ethereum Staking & Governance Platform

ETHVault is a decentralized platform for Ethereum staking, governance, and participation in the Ethereum ecosystem. It allows users to stake ETH, earn rewards, and vote on proposals that shape the future of the protocol.


## Technology Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Blockchain Interaction**: ethers.js
- **Smart Contracts**: Solidity (ERC20-based tokens)
- **UI Components**: shadcn/ui
- **State Management**: React Hooks

## Smart Contracts

The platform is built on four main smart contracts:

1. **DepositETH (dETH)**: ERC20 token that users receive when depositing ETH
2. **StakedETH (sETH)**: ERC20 token that users receive when staking dETH
3. **Governance**: Handles proposal creation, voting, and execution
4. **StakingDashboard**: Provides statistics and leaderboard functionality

### Prerequisites

- Node.js 20.19.2 or 20.12.2 higher
- Metamask or another Ethereum wallet
- Access to Ethereum Holesky testnet

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000] in your browser.

### Environment Configuration 
To run the backend and API correctly, you need to set up environment variables. 
1. Download the .env file from the original Bitbucket repository.
2. Place it in the backend directory.
3. Add the following lines at the end of the file:
```env
   # Blockchain configuration
   RPC_URL=https://ethereum-holesky-rpc.publicnode.com
   CONTRACT_ADDRESS=0x520d7dAB4A5bCE6ceA323470dbffCea14b78253a
```

## dariuszApitest 
### Endpoint 
**GET** /api/dariuszApitest 

### Description 
Fetches information from an ERC-20 smart contract deployed on the Ethereum Holesky testnet. The API connects via ethers.js using the RPC and contract address defined in .env (or environment variables).

### Functionality 
When called, the API: 
1. Connects to the Ethereum Holesky testnet using the RPC URL defined in the environment file.
2. Interacts with a deployed ERC-20 contract to fetch: - name - symbol - decimals - totalSupply
3. Formats the total supply using the correct number of decimals.
4. Returns the data as a JSON response.

### Testing environment 
The new API was tested inside a Docker container:
```bash

docker-compose up --build
```
Once running, the API will be available at the same endpoint: 
`http://localhost:4000/api/dariuszApitest` 

### Example Response
```json

{

  "name": "Deposit ETH Token",

  "symbol": "dETH",

  "decimals": 18,

  "totalSupply": "18.616175"

}
```
   
## Project Structure

```
ethvault/
├── app/                  # Next.js app router pages
├── components/           # React components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── contracts/            # Smart contract source code
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and ABIs
│   └── abis/             # Contract ABIs
├── public/               # Static assets
│── styles/               # Global styles
└── backend/              # Backend
```
