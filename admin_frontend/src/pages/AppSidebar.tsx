import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "../components/ui/sidebar";
import { Home, Stethoscope, Handshake } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../lib/utils";
import { useTranslation } from "../language/LanguageContext";

/* ===== HAMBURGER ===== */
function HamburgerTrigger() {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      onClick={toggleSidebar}
      className="flex flex-col gap-0.5 p-0.5"
      aria-label="Toggle sidebar"
    >
      <span className="h-[2px] w-4 rounded-full bg-gray-500" />
      <span className="h-[2px] w-4 rounded-full bg-gray-500" />
      <span className="h-[2px] w-4 rounded-full bg-gray-500" />
    </button>
  );
}

export default function AppSidebar() {
  const { t } = useTranslation();

  return (
    <Sidebar
      collapsible="icon"
      variant="inset"
      className="top-14 h-[calc(100vh-3.5rem)] overflow-y-auto border-r border-gray-600 dark:border-gray-800"
    >
      {/* HEADER */}
      <SidebarHeader className="flex px-2 group-data-[state=expanded]:justify-end">
        <HamburgerTrigger />
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent>
        <SidebarMenu>
          {/* ===== DASHBOARD ===== */}
          <SidebarMenuItem>
            <NavLink to="/dashboard" end>
              {({ isActive }) => (
                <SidebarMenuButton
                  tooltip={t("sidebar.tooltipDashboard")}
                  className={cn(
                    isActive
                      ? "bg-black text-white hover:bg-black"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800",
                  )}
                >
                  <Home
                    className={cn(
                      "h-4 w-4",
                      isActive ? "text-white" : "text-gray-700",
                    )}
                  />
                  <span>{t("sidebar.dashboard")}</span>
                </SidebarMenuButton>
              )}
            </NavLink>
          </SidebarMenuItem>

          {/* ===== PRACTICES ===== */}
          <SidebarMenuItem>
            <NavLink to="/practices">
              {({ isActive }) => (
                <SidebarMenuButton
                  tooltip={t("sidebar.tooltipPractice")}
                  className={
                    isActive
                      ? "bg-black text-white hover:bg-black"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }
                >
                  <Stethoscope
                    className={`h-4 w-4 ${isActive ? "text-white" : "text-gray-700"
                      }`}
                  />
                  <span>{t("sidebar.practices")}</span>
                </SidebarMenuButton>
              )}
            </NavLink>
          </SidebarMenuItem>

          {/* ===== PARTNERS ===== */}
          <SidebarMenuItem>
            <NavLink to="/partners">
              {({ isActive }) => (
                <SidebarMenuButton
                  tooltip={t("sidebar.tooltipPartner")}
                  className={
                    isActive
                      ? "bg-black text-white hover:bg-black"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }
                >
                  <Handshake
                    className={`h-4 w-4 ${isActive ? "text-white" : "text-gray-700"
                      }`}
                  />
                  <span>{t("sidebar.partners")}</span>
                </SidebarMenuButton>
              )}
            </NavLink>
          </SidebarMenuItem>

          {/* ===== PENDING REGISTRATIONS ===== */}
          <SidebarMenuItem>
            <NavLink to="/pending-registrations">
              {({ isActive }) => (
                <SidebarMenuButton
                  tooltip={t("sidebar.tooltipPending")}
                  className={
                    isActive
                      ? "bg-black text-white hover:bg-black"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }
                >
                  <Stethoscope
                    className={`h-4 w-4 ${isActive ? "text-white" : "text-gray-700"
                      }`}
                  />
                  <span>{t("sidebar.pending")}</span>
                </SidebarMenuButton>
              )}
            </NavLink>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
