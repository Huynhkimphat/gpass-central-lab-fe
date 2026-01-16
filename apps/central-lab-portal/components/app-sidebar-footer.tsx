"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import {
  ChevronUp,
  LogOut,
  Settings as SettingsIcon,
  User as UserIcon,
  Sun,
  Moon,
  Languages,
  HelpCircle,
  Check,
} from "lucide-react";
import { useTheme } from "next-themes";

import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { userMenuItems } from "@/data/navigation";
import { User } from "@/types/user";
import { logout } from "@/app/actions/auth";
import { setLocale } from "@/lib/cookies";
import { i18n, type Locale, localeConfig } from "@/lib/i18n";
import { useTranslation } from "@/providers/locale-context";
import { type Route } from "next";

interface AppSidebarFooterProps {
  user?: User;
}

export function AppSidebarFooter({ user }: AppSidebarFooterProps) {
  const { state } = useSidebar();
  const { locale } = useTranslation();
  const { setTheme, resolvedTheme } = useTheme();
  const [isPending, startTransition] = useTransition();

  const handleLogout = async () => {
    await logout();
  };

  const handleThemeToggle = () => {
    const newMode = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(newMode);
  };

  const handleLocaleChange = (newLocale: Locale) => {
    startTransition(async () => {
      await setLocale(newLocale);
      window.location.reload();
    });
  };

  const defaultUser = {
    name: user?.name || "Demo User",
    email: user?.email || "demo@example.com",
    avatar: user?.avatar || "",
  };

  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem className="w-full">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground items-center"
                />
              }
            >
              <Avatar
                className={
                  state === "collapsed"
                    ? "h-10 w-10 rounded-lg"
                    : "h-8 w-8 rounded-lg"
                }
              >
                <AvatarImage src={defaultUser.avatar} alt={defaultUser.name} />
                <AvatarFallback className="rounded-lg">
                  <UserIcon />
                </AvatarFallback>
              </Avatar>
              {state !== "collapsed" && (
                <>
                  <div className="flex flex-col flex-1 text-left text-base leading-tight justify-center">
                    <span className="truncate font-semibold">
                      {defaultUser.name}
                    </span>
                    <span className="truncate text-sm">
                      {defaultUser.email}
                    </span>
                  </div>
                  <ChevronUp className="ml-auto size-4" />
                </>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
              side="top"
              align="end"
              sideOffset={4}
            >
              {userMenuItems.map((item) =>
                item.title === "Logout" ? (
                  <DropdownMenuItem
                    key={item.href}
                    onClick={handleLogout}
                    className="cursor-pointer"
                  >
                    <LogOut className="size-4" />
                    {item.title}
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem
                    key={item.href}
                    render={<Link href={item.href as Route} />}
                  >
                    {item.title === "Profile" && (
                      <UserIcon className="size-4" />
                    )}
                    {item.title === "Account Settings" && (
                      <SettingsIcon className="size-4" />
                    )}
                    {item.title}
                  </DropdownMenuItem>
                ),
              )}

              <DropdownMenuSeparator />

              {/* Theme Toggle */}
              <DropdownMenuItem
                onClick={handleThemeToggle}
                className="cursor-pointer"
              >
                {resolvedTheme === "dark" ? (
                  <Moon className="size-4" />
                ) : (
                  <Sun className="size-4" />
                )}
                {resolvedTheme === "dark" ? "Dark Mode" : "Light Mode"}
              </DropdownMenuItem>

              {/* Language Switcher */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Languages className="size-4" />
                  Language
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {i18n.locales.map((loc) => (
                    <DropdownMenuItem
                      key={loc}
                      onClick={() => handleLocaleChange(loc)}
                      className="cursor-pointer"
                      disabled={isPending}
                    >
                      <span className="mr-2">{localeConfig[loc].flag}</span>
                      {localeConfig[loc].name}
                      {locale === loc && <Check className="ml-auto size-4" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuSeparator />

              {/* Help & Support */}
              <DropdownMenuItem
                render={<Link href={"/help" as Route} />}
                className="cursor-pointer"
              >
                <HelpCircle className="size-4" />
                Help & Support
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
}
