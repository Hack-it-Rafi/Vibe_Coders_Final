import React, { useState, useEffect } from 'react';
import { useWallet } from '../hooks/useWallet';
import { formatAddress, NETWORKS } from '../common/web3Utils';

const Profile: React.FC = () => {
    const { account, provider, chainId, isConnected } = useWallet();
    const [balance, setBalance] = useState<string>('0');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchBalance = async () => {
            if (provider && account) {
                setLoading(true);
                try {
                    const balance = await provider.getBalance(account);
                    const formattedBalance = (Number(balance) / 1e18).toFixed(4);
                    setBalance(formattedBalance);
                } catch (error) {
                    console.error('Error fetching balance:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        if (isConnected && account) {
            fetchBalance();
        }
    }, [provider, account, isConnected]);

    if (!isConnected) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Profile</h2>
                    <p className="text-gray-400 mb-4">Please connect your wallet to view profile information</p>
                </div>
            </div>
        );
    }

    const currentNetwork = chainId ? NETWORKS[chainId] : null;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-gray-900 rounded-lg shadow-lg p-6 mb-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                    <div className="w-8 h-8 bg-blue-500 rounded-full mr-3 flex items-center justify-center">
                        👤
                    </div>
                    Profile Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Wallet Address Card */}
                    <div className="bg-gray-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold mb-3 text-blue-400">Wallet Address</h3>
                        <div className="break-all">
                            <p className="text-sm text-gray-300 mb-2">Full Address:</p>
                            <p className="font-mono text-white bg-gray-700 p-2 rounded">{account}</p>
                            <p className="text-sm text-gray-300 mt-2">Short Address:</p>
                            <p className="font-mono text-white">{account && formatAddress(account)}</p>
                        </div>
                    </div>

                    {/* Balance Card */}
                    <div className="bg-gray-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold mb-3 text-green-400">Account Balance</h3>
                        <div>
                            {loading ? (
                                <div className="animate-pulse">
                                    <div className="h-6 bg-gray-700 rounded w-24 mb-2"></div>
                                    <div className="h-4 bg-gray-700 rounded w-16"></div>
                                </div>
                            ) : (
                                <>
                                    <p className="text-2xl font-bold text-white">{balance}</p>
                                    <p className="text-sm text-gray-300">{currentNetwork?.symbol || 'ETH'}</p>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Network Card */}
                    <div className="bg-gray-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold mb-3 text-purple-400">Network Information</h3>
                        <div>
                            {currentNetwork ? (
                                <>
                                    <p className="text-white font-semibold">{currentNetwork.name}</p>
                                    <p className="text-sm text-gray-300">Chain ID: {chainId}</p>
                                    <p className="text-sm text-gray-300">Symbol: {currentNetwork.symbol}</p>
                                    <a
                                        href={currentNetwork.blockExplorer}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-400 hover:text-blue-300 text-sm underline mt-2 inline-block"
                                    >
                                        View on Explorer →
                                    </a>
                                </>
                            ) : (
                                <p className="text-gray-400">Unknown Network</p>
                            )}
                        </div>
                    </div>

                    {/* Connection Status Card */}
                    <div className="bg-gray-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold mb-3 text-yellow-400">Connection Status</h3>
                        <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                            <span className="text-white">{isConnected ? 'Connected' : 'Disconnected'}</span>
                        </div>
                        <p className="text-sm text-gray-300 mt-2">
                            Wallet provider: {provider ? 'Available' : 'Not Available'}
                        </p>
                    </div>
                </div>

                {/* Additional Profile Actions */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                    <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={() => navigator.clipboard.writeText(account || '')}
                            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
                        >
                            Copy Address
                        </button>
                        {currentNetwork && account && (
                            <a
                                href={`${currentNetwork.blockExplorer}/address/${account}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors inline-block"
                            >
                                View on Explorer
                            </a>
                        )}
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors"
                        >
                            Refresh Data
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;