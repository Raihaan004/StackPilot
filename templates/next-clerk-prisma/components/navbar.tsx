import { UserButton } from "@clerk/nextjs";
import { Menu } from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

export const Navbar = ({ onMenuClick }: NavbarProps) => {
  return (
    <div className="flex items-center p-4 border-b bg-white dark:bg-zinc-900 justify-between">
      <button 
        onClick={onMenuClick}
        className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md"
      >
        <Menu className="h-6 w-6" />
      </button>
      <div className="flex w-full justify-end">
        <UserButton afterSignOutUrl="/" />
      </div>
    </div>
  );
};
