"use client";

import { useState } from "react";
import {
  Layout,
  Body,
  SideBar,
  SideBarItem,
  SideBarIconButton,
  SideBarFooterItem,
} from "../layouts/CNLayout";
import { useTheme } from "../providers/ThemeProvider";

export default function Home() {
  const { theme, updateTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeSection, setActiveSection] = useState("overview");

  const themeOptions: Array<{
    value: "dark" | "light" | "default";
    label: string;
    icon: string;
  }> = [
    { value: "dark", label: "Dark", icon: "ri-moon-fill" },
    { value: "light", label: "Light", icon: "ri-sun-fill" },
    { value: "default", label: "System", icon: "ri-computer-fill" },
  ];

  return (
    <Layout>
      <SideBar
        headerChild={
          <div className="flex items-center gap-2 text-content-system-global-primary">
            <i className="ri-flashlight-line text-2xl"></i>
            <span className="typography-headers-medium-semibold">
              Torch App
            </span>
          </div>
        }
        iconButtons={
          <>
            <SideBarIconButton
              active={activeTab === "dashboard"}
              onClick={() => setActiveTab("dashboard")}
              message="Dashboard"
            >
              <i className="ri-dashboard-3-line"></i>
            </SideBarIconButton>

            <SideBarIconButton
              active={activeTab === "projects"}
              onClick={() => setActiveTab("projects")}
              message="Projects"
              count={3}
            >
              <i className="ri-folder-line"></i>
            </SideBarIconButton>

            <SideBarIconButton
              active={activeTab === "messages"}
              onClick={() => setActiveTab("messages")}
              message="Messages"
              count={7}
            >
              <i className="ri-message-3-line"></i>
            </SideBarIconButton>

            <SideBarIconButton
              active={activeTab === "analytics"}
              onClick={() => setActiveTab("analytics")}
              message="Analytics"
            >
              <i className="ri-line-chart-line"></i>
            </SideBarIconButton>
          </>
        }
        navigationChildren={[
          <SideBarItem
            key="overview"
            active={activeSection === "overview"}
            onClick={() => setActiveSection("overview")}
          >
            <i className="ri-pie-chart-line mr-2"></i>
            Overview
          </SideBarItem>,
          <SideBarItem
            key="reports"
            active={activeSection === "reports"}
            onClick={() => setActiveSection("reports")}
          >
            <i className="ri-file-chart-line mr-2"></i>
            Reports
          </SideBarItem>,
          <SideBarItem
            key="team"
            active={activeSection === "team"}
            onClick={() => setActiveSection("team")}
          >
            <i className="ri-team-line mr-2"></i>
            Team
          </SideBarItem>,
          <SideBarItem
            key="calendar"
            active={activeSection === "calendar"}
            onClick={() => setActiveSection("calendar")}
          >
            <i className="ri-calendar-line mr-2"></i>
            Calendar
          </SideBarItem>,
        ]}
        footerChildren={
          <>
            <div className="flex gap-1 w-full">
              {themeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateTheme(opt.value)}
                  className={`flex-1 flex items-center justify-center gap-1 h-[32px] rounded-[4px] typography-labels-large-medium transition-all duration-200 cursor-pointer ${
                    theme === opt.value
                      ? "bg-background-system-action-primary-hover border border-border-system-action-primary-hover text-content-system-global-primary"
                      : "bg-transparent border border-transparent text-content-system-global-secondary hover:bg-background-system-action-secondary-hover hover:text-content-system-global-primary"
                  }`}
                >
                  <i className={opt.icon}></i>
                  {opt.label}
                </button>
              ))}
            </div>

            <SideBarFooterItem>
              <i className="ri-settings-3-line mr-2"></i>
              Settings
            </SideBarFooterItem>
          </>
        }
      />

      <Body>
        <div className="relative z-20 flex-1 flex flex-col bg-background-presentation-body-primary rounded-lg overflow-auto">
          <header className="p-6 border-b border-border-presentation-global-primary">
            <h1 className="typography-display-small-bold text-content-presentation-global-primary">
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </h1>
            <p className="typography-body-medium-regular text-content-presentation-global-secondary mt-1">
              Welcome to your {activeSection} dashboard
            </p>
          </header>

          <main className="flex-1 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-5 rounded-lg bg-background-presentation-form-base border border-border-presentation-global-primary"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="typography-labels-large-semibold text-content-presentation-global-secondary">
                      Card {i}
                    </span>
                    <span className="typography-labels-medium-medium text-content-presentation-state-success bg-background-presentation-state-success-primary px-2 py-0.5 rounded">
                      Active
                    </span>
                  </div>
                  <p className="typography-display-medium-bold text-content-presentation-global-primary">
                    {(i * 1234).toLocaleString()}
                  </p>
                  <p className="typography-body-small-regular text-content-presentation-global-secondary mt-1">
                    +{i * 12}% from last month
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-5 rounded-lg bg-background-presentation-form-base border border-border-presentation-global-primary">
              <h2 className="typography-headers-large-semibold text-content-presentation-global-primary mb-4">
                Recent Activity
              </h2>
              <div className="space-y-3">
                {["Project Alpha updated", "New team member joined", "Report generated", "Deployment complete"].map(
                  (item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-md hover:bg-background-presentation-table-row-hover transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-background-presentation-action-primary"></div>
                      <span className="typography-body-medium-regular text-content-presentation-global-primary">
                        {item}
                      </span>
                      <span className="ml-auto typography-body-small-regular text-content-presentation-global-secondary">
                        {i + 1}h ago
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </main>
        </div>
      </Body>
    </Layout>
  );
}
