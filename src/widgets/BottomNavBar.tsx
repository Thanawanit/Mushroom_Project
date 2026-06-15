import React from 'react';
import { Home, Camera, History } from 'lucide-react';

export type TabType = 'home' | 'scan' | 'history';

interface BottomNavBarProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export default function BottomNavBar({ activeTab, onChangeTab }: BottomNavBarProps) {
  const tabs = [
    { id: 'home' as TabType, label: 'สำรวจ', icon: Home },
    { id: 'scan' as TabType, label: 'สแกน', icon: Camera },
    { id: 'history' as TabType, label: 'ประวัติ', icon: History },
  ];

  return (
    <div className="bg-white border-t border-neutral-100 px-2 py-2 flex justify-around items-center rounded-b-3xl select-none" id="bottom-navigation-bar">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            onClick={() => onChangeTab(tab.id)}
            className="flex flex-col items-center justify-center flex-1 py-1 group focus:outline-none transition-all duration-150 relative"
          >
            {/* Pill Active Backdrop */}
            <div
              className={`px-6 py-1.5 rounded-full transition-all duration-300 flex justify-center items-center ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700 scale-102 font-semibold'
                  : 'text-neutral-400 group-hover:text-neutral-600'
              }`}
            >
              <IconComponent 
                className={`w-5 h-5 transition-transform duration-200 ${
                  isActive ? 'scale-110 stroke-[2.5px]' : 'scale-100 stroke-[1.8px]'
                }`} 
              />
            </div>
            
            {/* Label */}
            <span
              className={`text-[11px] font-medium mt-1 transition-all duration-200 ${
                isActive ? 'text-emerald-700 font-bold' : 'text-neutral-500'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
