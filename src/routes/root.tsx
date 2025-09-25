import { useState } from "react";
import SeekJobs from "../components/seekJobs";
import Dashboard from "./dashboard";
import Home from "./home";
import Navbar from "../common/navbar";
import Sidebar from "../common/sidebar";
import WalletProvider from "../contexts/walletContext";
import Profile from "../components/Profile";

export default function Root() {
  const [currentPage, setCurrentPage] = useState("Home");

  const renderContent = () => {
    switch (currentPage) {
      case "Home":
        return <Home></Home>;
      case "Dashboard":
        return <Dashboard></Dashboard>;
      case "Profile":
        return <Profile></Profile>;
      case "Seek Jobs":
        return <SeekJobs></SeekJobs>;
      default:
        return <div>Page Not Found</div>;
    }
  };

  return (
    <WalletProvider>
      <div className="flex flex-col bg-black text-white min-h-screen">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar onLinkClick={setCurrentPage} />
          <main className="flex-1 overflow-auto p-4">
            {renderContent()}
          </main>
        </div>
      </div>
    </WalletProvider>
  );
}