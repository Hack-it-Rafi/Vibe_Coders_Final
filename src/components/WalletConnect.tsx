import React from 'react';
import { useWallet } from '../hooks/useWallet';
import { Wallet, Copy, Power, Network } from 'lucide-react';

const WalletConnect: React.FC = () => {
  const {
    account,
    isConnected,
    isConnecting,
    chainId,
    connectWallet,
    disconnectWallet,
    switchNetwork,
  } = useWallet();

  const getNetworkName = (chainId: number | null): string => {
    switch (chainId) {
      case 1: return 'Ethereum';
      case 11155111: return 'Sepolia';
      case 137: return 'Polygon';
      case 80001: return 'Mumbai';
      case 56: return 'BSC';
      case 97: return 'BSC Test';
      default: return chainId ? `Chain ${chainId}` : 'Unknown';
    }
  };

  const formatAddress = (address: string): string => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account);
    }
  };

  if (!isConnected) {
    return (
      <button
        onClick={connectWallet}
        disabled={isConnecting}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-medium rounded-lg transition-colors duration-200"
      >
        <Wallet size={16} />
        {isConnecting ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
            Connecting...
          </>
        ) : (
          'Connect Wallet'
        )}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {/* Network indicator */}
      <div className="flex items-center gap-1 px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">
        <Network size={12} />
        <span>{getNetworkName(chainId)}</span>
        {chainId !== 1 && (
          <button
            onClick={() => switchNetwork(1)}
            className="ml-1 text-orange-400 hover:text-orange-300"
            title="Switch to Mainnet"
          >
            ⚠
          </button>
        )}
      </div>

      {/* Address display with actions */}
      <div className="flex items-center gap-1 px-3 py-2 bg-green-900/20 border border-green-600/30 text-green-400 text-sm font-mono rounded-lg">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>{formatAddress(account!)}</span>

        {/* Copy button */}
        <button
          onClick={copyAddress}
          className="ml-2 p-1 hover:bg-green-800/20 rounded transition-colors"
          title="Copy address"
        >
          <Copy size={12} />
        </button>

        {/* Disconnect button */}
        <button
          onClick={disconnectWallet}
          className="ml-1 p-1 hover:bg-red-800/20 text-red-400 rounded transition-colors"
          title="Disconnect"
        >
          <Power size={12} />
        </button>
      </div>

      {/* Quick network switch */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => switchNetwork(11155111)}
          className="px-2 py-1 bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs rounded transition-colors"
          title="Switch to Sepolia"
        >
          Sep
        </button>
      </div>
    </div>
  );
};

export default WalletConnect;