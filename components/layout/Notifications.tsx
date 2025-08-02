import { Bell } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../ui/dropdown-menu";

const Notifications = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative">
        <div className="absolute flex justify-center items-center bottom-2 left-2 h-6 w-6 rounded-full text-sm bg-rose-500">
          <span>4</span>
        </div>
        <Bell size={20} />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[100%] max-w-[400px]">
        <div className="flex gap-4 justify-between mb-2 p-2">
          <h3 className="font-bold text-lg">Notifications</h3>
          <button>Mark all read</button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default Notifications;