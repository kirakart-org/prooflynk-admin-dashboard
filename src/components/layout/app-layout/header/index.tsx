import ThemeToggleButton from "@/components/shared/header/theme-toggler";
import UserDropdown from "@/components/shared/header/user-dropdown";
import ProoflynkLogo from "@/components/shared/prooflynk-logo";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { useTranslations } from "@/i18n";
import { MenuTwoIcon, XIcon } from "@/icons";
import { Link } from "react-router";

export default function AppHeader() {
  const t = useTranslations("header");
  const { openMobile, toggleSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-50 flex w-full shrink-0 border-[#253247] bg-[#0B1120]/90 backdrop-blur xl:border-b">
      <div className="flex grow items-center justify-between gap-3 px-3 py-3 xl:px-6 xl:py-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="border-[#253247] bg-transparent text-slate-300"
            onClick={toggleSidebar}
            aria-label={t("toggleSidebar")}
          >
            {openMobile ? (
              <XIcon className="size-6" />
            ) : (
              <MenuTwoIcon className="size-auto! rtl:-scale-x-100" />
            )}
          </Button>
          <Link to="/overview" className="xl:hidden">
            <ProoflynkLogo />
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggleButton />
          <UserDropdown />
        </div>
      </div>
    </header>
  );
}
