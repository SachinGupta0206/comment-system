import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Building2Icon, MailIcon, UserIcon } from "@/components/icons";
import { X } from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

interface UserDetailsModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}

export const UserDetailsModal = ({
  user,
  isOpen,
  onClose,
}: UserDetailsModalProps) => {
  if (!user) return null;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>

        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1d2839] text-white rounded-full flex items-center justify-center font-semibold text-lg">
              {getInitials(user.name)}
            </div>
            <span>User Details</span>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6 pt-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <UserIcon className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-semibold text-gray-900">{user.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <MailIcon className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-semibold text-gray-900">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Building2Icon className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500">Company</p>
                <p className="font-semibold text-gray-900">
                  {user.company.name}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center pt-2">
            <Badge
              variant="secondary"
              className="px-4 py-2 bg-gray-100 text-gray-700"
            >
              User ID: #{user.id}
            </Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
