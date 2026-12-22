
"use client";

import { useState, type ReactNode } from "react";

interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  id: string;
  tabs: TabItem[];
  defaultActiveTab?: string;
  className?: string;
}

export const Tabs = ({
  id,
  tabs,
  defaultActiveTab,
  className = "",
}: TabsProps) => {
  const [activeTab, setActiveTab] = useState(
    defaultActiveTab ?? tabs[0]?.id
  );

  if (!tabs.length) return null;

  const selectedTab =
    tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  const activeIndex = tabs.findIndex(
    (tab) => tab.id === selectedTab.id
  );

  return (
    <div className={`w-full flex flex-col gap-3 ${className}`} id={id}>
      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label="Professional background"
        className="relative flex items-center w-full bg-brand/20 p-1 rounded-md"
      >
        {/* Sliding Background */}
        <div
          aria-hidden="true"
          className="absolute top-1 bottom-1 left-1 rounded-md bg-brand/50 transition-transform duration-300 ease-in-out"
          style={{
            width: `calc((100% - 8px) / ${tabs.length})`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />

        {tabs.map((item) => {
          const isActive = selectedTab.id === item.id;

          return (
            <button
              id={`${id}-tab-${item.id}`}
              key={item.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`${id}-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(item.id)}
              className={`relative z-10 h-10 flex-1 min-w-0 rounded-md cursor-pointer text-[16px] font-medium tracking-wider transition-colors duration-300 ${
                isActive
                  ? "text-heading"
                  : "text-subheading hover:text-heading"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div
        key={selectedTab.id}
        id={`${id}-panel-${selectedTab.id}`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${selectedTab.id}`}
        tabIndex={0}
        className="tab-panel-enter w-full min-w-0 mt-4"
      >
        {selectedTab.content}
      </div>
    </div>
  );
};
