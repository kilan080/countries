'use client';

import { FiSun, FiMoon } from "react-icons/fi";

import { useTheme } from "@/store/StateManager";


export default function Navbar() {
    const {isDarkMode, toggleTheme} = useTheme();


    return (
       <div
            className={`fixed top-0 left-0 w-full px-6 py-2 z-50 flex justify-between items-center shadow-md transition-colors duration-200 ${
                isDarkMode ? 'bg-[#1f2a35] text-[#ffffff]' : 'bg-[#fafafa] text-[#0d1416]'
            }`}
            >
            <h1
                className="font-semibold"
                aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            >
                Where in the world?
            </h1>

            <button
                onClick={toggleTheme}
                className={`flex items-center gap-1.5 p-2 rounded-3xl transition-all duration-200 hover:scale-105 active:scale-95 ${
                isDarkMode ? 'text-[#ffffff]' : 'text-[#0d1416]'
                }`}
            >
                {isDarkMode ? <FiSun size={24} /> : <FiMoon size={24} />}
                <p className="font-semibold">
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                </p>
            </button>
        </div>

    )
}