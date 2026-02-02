"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  Lock,
  Star,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Home,
  X,
  BookOpen,
  Brain,
  Sparkles,
  Command,
  Settings,
  History,
  Download,
  Smartphone,
  Camera,
} from "lucide-react";
import { useBrowserStore } from "@/lib/store";
import { PrivacyShield } from "./privacy-shield";
import { cn } from "@/lib/utils";
import { isBookmarked, saveBookmark, saveHistory } from "@/lib/storage";
import { config } from "@/lib/config";
import { isElectron } from "@/lib/api";
import { useBrowserActions } from "@/lib/hooks";
import { SearchService, Suggestion } from "@/lib/services";

export function Omnibox() {
  const {
    activeTabId,
    tabs,
    history,
    bookmarks,
    updateTab,
    toggleCopilot,
    sidebarOpen,
    toggleSidebar,
    openSidebarPanel,
  } = useBrowserStore();
  const { navigateTo, reload, goBack, goForward, addTab, closeCurrentTab } =
    useBrowserActions();

  const activeTab = tabs.find((t) => t.id === activeTabId);
  const isLoading = activeTab?.isLoading || false;

  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchServiceRef = useRef<SearchService | null>(null);

  // Initialize Search Service
  useEffect(() => {
    searchServiceRef.current = new SearchService(history, bookmarks);
  }, []);

  // Update Search Service Data
  useEffect(() => {
    if (searchServiceRef.current) {
      searchServiceRef.current.updateData(history, bookmarks);
    }
  }, [history, bookmarks]);

  // Sync input with active tab URL (unless focused)
  useEffect(() => {
    if (!isFocused && activeTab?.url) {
      // Don't show pandora://newtab
      setInput(activeTab.url === "pandora://newtab" ? "" : activeTab.url);
    }
  }, [activeTab?.url, isFocused]);

  // --- Search Logic ---
  useEffect(() => {
    if (!input.trim()) {
      setSuggestions([]);
      return;
    }

    const fetchSuggestions = async () => {
      if (searchServiceRef.current) {
        const results = await searchServiceRef.current.getSuggestions(input);

        // Add "Search Google" if looking like a query and not only commands
        const isCommand = input.startsWith("/");
        if (
          !isCommand &&
          !input.includes("://") &&
          !input.startsWith("localhost")
        ) {
          // Check if already in results
          const hasGoogle = results.some((r) => r.id === "search-google");
          if (!hasGoogle) {
            results.push({
              id: "search-google",
              title: `Search Google for "${input}"`,
              url: `${config.browser.defaultSearchEngine}${encodeURIComponent(
                input,
              )}`,
              type: "search",
            });
          }
        }
        setSuggestions(results);
        setSelectedIndex(0);
      }
    };

    const timer = setTimeout(fetchSuggestions, 200); // 200ms Debounce
    return () => clearTimeout(timer);
  }, [input]);

  // --- Handlers ---

  const handleExecute = (suggestion: Suggestion) => {
    if (suggestion.type === "command") {
      // Execute Command
      switch (suggestion.url) {
        case "/new":
          addTab();
          break;
        case "/close":
          closeCurrentTab();
          break;
        case "/history":
          openSidebarPanel("history");
          break;
        case "/downloads":
          openSidebarPanel("downloads");
          break;
        case "/settings":
          openSidebarPanel("settings");
          break;
        case "/mobile":
          alert("Mobile share not implemented yet (QR Code)");
          break;
      }
      // Clear special command input
      setInput("");
    } else {
      // Navigate
      navigateTo(suggestion.url);
    }

    setIsFocused(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (suggestions.length > 0) {
        handleExecute(suggestions[selectedIndex]);
      } else {
        // Direct navigation
        navigateTo(input);
        setIsFocused(false);
        inputRef.current?.blur();
      }
    } else if (e.key === "Escape") {
      setIsFocused(false);
      inputRef.current?.blur();
      // Reset to current URL
      setInput(
        activeTab?.url === "pandora://newtab" ? "" : activeTab?.url || "",
      );
    }
  };

  const toggleBookmark = () => {
    if (!activeTab?.url || activeTab.url === "pandora://newtab") return;
    saveBookmark({
      id: Date.now().toString(),
      title: activeTab.title || activeTab.url,
      url: activeTab.url,
      createdAt: Date.now(),
    });
  };

  const isSecure = activeTab?.url.startsWith("https://");

  return (
    <div className="h-16 bg-[#05050a]/80 backdrop-blur-3xl border-t border-white/5 flex items-center px-4 gap-4 z-50 relative shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      {/* Omnibox Input */}
      <div
        className={cn(
          "flex-1 flex items-center gap-3 h-11 px-5 bg-[#1a1a24]/50 border border-white/5 rounded-full transition-all duration-300 relative group shadow-inner hover:bg-[#1a1a24]/80",
          isFocused &&
            "border-blue-500/50 ring-2 ring-blue-500/20 bg-black shadow-[0_0_20px_rgba(59,130,246,0.1)]",
        )}
      >
        {/* Progress Bar */}
        {isLoading && (
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden rounded-b-xl">
            <div className="h-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 animate-progress-indeterminate" />
          </div>
        )}

        <PrivacyShield url={activeTab?.url || ""} isLoading={isLoading}>
          {isSecure ? (
            <Lock
              size={14}
              className="text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]"
            />
          ) : (
            <Search size={14} className="text-gray-500" />
          )}
        </PrivacyShield>

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-[12px] text-gray-100 placeholder:text-gray-600 outline-hidden font-medium tracking-tight selection:bg-blue-500/30"
          placeholder="Search or enter address"
        />

        {input && (
          <button
            onClick={() => {
              setInput("");
              inputRef.current?.focus();
            }}
            className="p-1 hover:bg-white/10 rounded-full text-gray-500 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => window.electron?.send("reader:toggle", {})}
          className="p-2 hover:bg-white/10 rounded-full text-gray-500 hover:text-white transition-colors"
          title="Reader Mode"
        >
          <BookOpen size={20} />
        </button>

        <button
          onClick={toggleCopilot}
          className={cn(
            "p-2 rounded-full transition-all",
            activeTabId
              ? "text-purple-400 hover:bg-purple-500/10"
              : "text-gray-500",
          )}
        >
          <Sparkles size={20} />
        </button>

        <button
          onClick={toggleSidebar}
          className="p-2 rounded-full text-gray-500 hover:bg-white/5 hover:text-white transition-colors"
        >
          {sidebarOpen ? <X size={20} /> : <Settings size={20} />}
        </button>
      </div>

      {/* Suggestions Dropdown (Bottom Sheet Style) */}
      {isFocused && suggestions.length > 0 && (
        <div className="absolute bottom-[calc(100%+12px)] left-2 right-2 bg-[#0a0a0f]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-100 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="max-h-[400px] overflow-y-auto py-2 custom-scrollbar">
            {suggestions.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id + index}
                  onMouseDown={(e) => e.preventDefault()} // Prevent blur on click
                  onClick={() => handleExecute(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 cursor-pointer transition-all border-l-2 border-transparent",
                    index === selectedIndex
                      ? "bg-white/5 border-blue-500"
                      : "hover:bg-white/5",
                  )}
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                      item.type === "command"
                        ? "bg-purple-500/10 text-purple-400"
                        : item.type === "bookmark"
                          ? "bg-yellow-500/10 text-yellow-400"
                          : item.type === "search"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-white/5 text-gray-400",
                    )}
                  >
                    {IconComp ? (
                      <IconComp size={16} />
                    ) : item.type === "bookmark" ? (
                      <Star size={16} />
                    ) : item.type === "history" ? (
                      <History size={16} />
                    ) : (
                      <Search size={16} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-medium text-gray-200 truncate flex items-center gap-2">
                      {item.title}
                      {item.type === "command" && (
                        <span className="text-[8px] bg-white/10 px-1.5 py-0.5 rounded text-gray-400 uppercase tracking-wilder">
                          CMD
                        </span>
                      )}
                    </div>
                    <div className="text-[9px] text-gray-500 truncate font-mono">
                      {item.description || item.url}
                    </div>
                  </div>
                  {index === selectedIndex && (
                    <span className="text-xs text-gray-500 pr-2">↵ Enter</span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="h-6 bg-black/40 border-t border-white/5 flex items-center justify-between px-4 text-[8px] text-gray-600 uppercase tracking-widest">
            <span>Arc Engine v2.0</span>
            <span>{suggestions.length} results</span>
          </div>
        </div>
      )}
    </div>
  );
}
