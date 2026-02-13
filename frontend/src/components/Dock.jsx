import React, { useRef } from "react";
import {
  User,
  Briefcase,
  Mail,
  Terminal as TerminalIcon,
  Grid,
} from "lucide-react";
import gsap from "gsap";

const DockItem = ({ icon: Icon, label, onClick, isOpen }) => {
  const itemRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(itemRef.current, {
      y: -5,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(itemRef.current, {
      y: 0,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  return (
    <div className="flex flex-col items-center gap-2 group">
      <button
        ref={itemRef}
        className={`relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                    ${isOpen ? "bg-os-accent/20 border-os-accent/50" : "bg-white/5 hover:bg-white/10 border-white/10"}
                    border backdrop-blur-md shadow-lg
                `}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      >
        <Icon
          size={22}
          className={
            isOpen ? "text-os-accent" : "text-gray-300 group-hover:text-white"
          }
        />

        {/* Active Indicator (Linux style bar) */}
        {isOpen && (
          <span className="absolute -bottom-1 w-4 h-1 bg-os-accent rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
        )}
      </button>

      {/* Tooltip */}
      <span className="text-[10px] font-medium text-white/90 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-10 px-3 py-1 bg-gray-900 rounded shadow-lg border border-white/10 pointer-events-none whitespace-nowrap">
        {label}
      </span>
    </div>
  );
};

const Dock = ({ openWindow, windows }) => {
  return (
    <div className="fixed bottom-4 left-4 right-4 h-16 bg-[#0a0a0a]/80 backdrop-blur-xl z-50 flex flex-row md:flex-col items-center justify-evenly md:justify-start py-2 md:py-4 gap-2 md:gap-3 rounded-2xl md:rounded-none md:top-7 md:left-0 md:bottom-0 md:w-16 md:right-auto border border-[#333] md:border-y-0 md:border-l-0 md:border-r shadow-2xl transition-all duration-300">
      {/* Kali Menu / Grid */}
      <div className="flex flex-col items-center gap-2 group md:mb-2">
        <button
          className="relative w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 bg-transparent hover:bg-white/10"
          onClick={() => {}}
        >
          <Grid size={24} className="text-gray-300 group-hover:text-blue-400" />
        </button>
      </div>

      <div className="w-px h-8 md:w-8 md:h-px bg-white/10 md:mb-2"></div>

      <DockItem
        icon={TerminalIcon}
        label="Terminal"
        onClick={() => openWindow("terminal")}
        isOpen={windows.find((w) => w.id === "terminal")?.isOpen}
      />
      <DockItem
        icon={Briefcase}
        label="Projects"
        onClick={() => openWindow("work")}
        isOpen={windows.find((w) => w.id === "work")?.isOpen}
      />
      <DockItem
        icon={User}
        label="Profile"
        onClick={() => openWindow("about")}
        isOpen={windows.find((w) => w.id === "about")?.isOpen}
      />
      <DockItem
        icon={Mail}
        label="Contact"
        onClick={() => openWindow("contact")}
        isOpen={windows.find((w) => w.id === "contact")?.isOpen}
      />
    </div>
  );
};

export default Dock;
