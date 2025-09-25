import { ethers } from "ethers";

export interface NetworkConfig {
  chainId: number;
  name: string;
  rpcUrl: string;
  symbol: string;
  blockExplorer: string;
}

export const NETWORKS: Record<number, NetworkConfig> = {
  1: {
    chainId: 1,
    name: "Ethereum Mainnet",
    rpcUrl: "https://eth-mainnet.alchemyapi.io/v2/YOUR_API_KEY",
    symbol: "ETH",
    blockExplorer: "https://etherscan.io",
  },
  11155111: {
    chainId: 11155111,
    name: "Sepolia Testnet",
    rpcUrl: "https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY",
    symbol: "ETH",
    blockExplorer: "https://sepolia.etherscan.io",
  },
  137: {
    chainId: 137,
    name: "Polygon",
    rpcUrl: "https://polygon-rpc.com",
    symbol: "MATIC",
    blockExplorer: "https://polygonscan.com",
  },
};

export const formatEther = (value: string | bigint): string => {
  return ethers.formatEther(value);
};

export const parseEther = (value: string): bigint => {
  return ethers.parseEther(value);
};

export const formatAddress = (address: string): string => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const isValidAddress = (address: string): boolean => {
  try {
    return ethers.isAddress(address);
  } catch {
    return false;
  }
};

export const getExplorerUrl = (chainId: number, txHash: string): string => {
  const network = NETWORKS[chainId];
  return network ? `${network.blockExplorer}/tx/${txHash}` : "";
};

export const addTokenToWallet = async (
  tokenAddress: string,
  tokenSymbol: string,
  tokenDecimals: number,
  tokenImage?: string
): Promise<boolean> => {
  try {
    if (!window.ethereum) return false;

    const wasAdded = await window.ethereum.request({
      method: "wallet_watchAsset",
      params: [
        {
          type: "ERC20",
          options: {
            address: tokenAddress,
            symbol: tokenSymbol,
            decimals: tokenDecimals,
            image: tokenImage,
          },
        },
      ],
    });

    return Boolean(wasAdded);
  } catch (error) {
    console.error("Error adding token to wallet:", error);
    return false;
  }
};
