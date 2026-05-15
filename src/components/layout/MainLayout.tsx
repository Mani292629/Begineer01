import { ReactNode } from "react";
import Navbar from "./Navbar";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="flex-col min-h-screen">
      <Navbar />
      <main className="page-layout">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
