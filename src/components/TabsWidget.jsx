import { useState } from "react";

const widgetClasses = "bg-[#232830]/90 rounded-2xl shadow-[0_2px_18px_0_rgba(30,33,36,0.4)] w-full max-w-2xl p-8 relative flex flex-col";

const tabs = [
    { key: "about", label: "About Me" },
    { key: "experience", label: "Experiences" },
    { key: "recommended", label: "Recommended" }
];

export default function TabsWidget() {
    const [activeTab, setActiveTab] = useState("about");

    return (
        <div className={widgetClasses}>
            {/* Question Mark Icon */}
            <div className="absolute top-5 left-5 flex items-center justify-center w-7 h-7">
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        fill="none"
                    />
                    <text
                        x="12"
                        y="16"
                        textAnchor="middle"
                        fontSize="14"
                        fontFamily="Arial, sans-serif"
                        fill="#9CA3AF"
                    >
                        ?
                    </text>
                </svg>
            </div>
            {/* Tabs Row */}
            <div className="w-full flex justify-between items-center mb-5 gap-5 px-7">
                {tabs.map(tab => (
                    <button
                        key={tab.key}
                        className={`flex-1 px-0 py-2 rounded-xl font-semibold text-base transition-all duration-200
              ${activeTab === tab.key
                                ? "bg-[#16171B] text-white shadow-md"
                                : "bg-[#22252B] text-gray-300"}
              hover:bg-[#262A31] hover:text-gray-100`}
                        onClick={() => setActiveTab(tab.key)}
                        style={{
                            minWidth: "115px",
                            boxShadow: activeTab === tab.key ? "0px 2px 10px rgba(0,0,0,0.11)" : undefined
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            {/* Scrollable Content */}
            <div className="scrollbar-thin scrollbar-thumb-[#353B44] scrollbar-track-transparent overflow-y-auto text-gray-200 text-base leading-relaxed px-1"
                style={{ maxHeight: 110 }}>
                {activeTab === "about" && (
                    <div>
                        <p>Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.</p>
                        <p className="mt-2">I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9–10 AM. This is a…</p>
                    </div>
                )}
                {activeTab === "experience" && (
                    <div>Experiences is of 3 Years in Salesforce.</div>
                )}
                {activeTab === "recommended" && (
                    <div>My age is 30.</div>
                )}
            </div>
        </div>
    );
}
