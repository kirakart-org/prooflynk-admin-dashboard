import { SidebarHeader } from "@/components/ui/sidebar";
import ProoflynkLogo from "@/components/shared/prooflynk-logo";
import { cn } from "@/utils";
import { Link } from "react-router";

interface AppSidebarHeaderProps {
  showContent: boolean;
}

export default function AppSidebarHeader({
  showContent,
}: AppSidebarHeaderProps) {
  return (
    <SidebarHeader className="px-5 pt-5 pb-6">
      <Link
        to="/overview"
        className={cn(
          "flex items-center",
          !showContent ? "justify-center" : "justify-start",
        )}
      >
        <ProoflynkLogo compact={!showContent} />
      </Link>
    </SidebarHeader>
  );
}
