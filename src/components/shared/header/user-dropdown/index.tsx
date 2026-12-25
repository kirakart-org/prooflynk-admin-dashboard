import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import { useAuth } from "@/contexts/auth-context";
import { useTranslations } from "@/i18n";
import { ChevronDownIcon, LogOutIcon } from "@/icons";
import { cn, getInitials } from "@/utils";
import { useState } from "react";

export default function UserDropdown() {
  const t = useTranslations("userDropdown");
  const { admin, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger className="dropdown-toggle flex items-center text-slate-200">
        <span className="me-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#635BFF]/20 text-sm font-semibold text-[#C4B5FD]">
          {getInitials(admin?.name || "Admin")}
        </span>
        <span className="me-1 hidden text-sm font-medium sm:block">
          {admin?.name ?? "Admin"}
        </span>
        <ChevronDownIcon
          className={cn(
            "size-5 text-slate-400 duration-200",
            isOpen ? "rotate-180" : "rotate-0",
          )}
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className="w-65 border-[#253247] bg-[#151F30] p-3"
      >
        <div className="px-3 py-2">
          <span className="block text-sm font-medium text-slate-100">
            {admin?.name}
          </span>
          <span className="mt-0.5 block text-xs text-slate-400">
            {admin?.email}
          </span>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => {
            void logout();
          }}
        >
          <LogOutIcon />
          {t("signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
