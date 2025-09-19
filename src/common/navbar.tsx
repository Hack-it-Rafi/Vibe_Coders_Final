import WalletConnect from '../components/WalletConnect';

const Navbar = () => {
    return (
        <nav className="bg-black text-white p-4 flex justify-between items-center border-b border-gray-700">
            <div className="flex justify-between items-center w-full px-2 py-4">
                <h1 className="text-xl font-bold">Web3 DApp</h1>
                <div className="flex justify-end">
                    <WalletConnect />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;