"use client";

import { Globe, Trash2, Upload, Download, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Bookmark } from "@/lib/storage";
import { useState, useEffect, useRef } from "react";
import { useBrowserStore } from "@/lib/store";
import { motion } from "framer-motion";
import { List } from "react-window";
import { AutoSizer } from "react-virtualized-auto-sizer";
import { cn } from "@/lib/utils";

export function BookmarksPanel() {
  const {
    bookmarks,
    deleteBookmark,
    loadBookmarks,
    updateTab,
    activeTabId,
    bookmarksLoaded,
    exportBookmarks,
    importBookmarks,
  } = useBrowserStore();

  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadBookmarks();
  }, [loadBookmarks]);

  const handleNavigate = (url: string) => {
    if (activeTabId) {
      updateTab(activeTabId, { url, title: url, isLoading: true });
    }
  };

  const handleExport = async () => {
    try {
      const json = await exportBookmarks();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pandora-bookmarks-${
        new Date().toISOString().split("T")[0]
      }.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Export failed:", e);
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    try {
      const text = await file.text();
      await importBookmarks(text);
    } catch (e) {
      console.error("Import failed:", e);
      // Could show toast here
    } finally {
      setIsImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const Row = ({ index, style, ariaAttributes }: any) => {
    const bookmark = bookmarks[index];
    return (
      <div style={style} {...ariaAttributes} className="px-1">
        <div
          className="group flex items-center gap-2 p-2 rounded-lg hover:bg-foreground/5 cursor-pointer h-full"
          onClick={() => handleNavigate(bookmark.url)}
        >
          <div className="w-8 h-8 rounded bg-foreground/5 flex items-center justify-center shrink-0">
            {bookmark.favicon ? (
              <img
                src={bookmark.favicon}
                alt=""
                className="w-4 h-4"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            ) : (
              <Globe className="w-4 h-4 text-foreground/40" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground truncate font-medium">
              {bookmark.title}
            </p>
            <p className="text-xs text-foreground/40 truncate font-mono">
              {new URL(bookmark.url).hostname}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              deleteBookmark(bookmark.id);
            }}
            className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded transition-all"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 flex flex-col min-h-0"
    >
      {/* Header Actions */}
      <div className="flex items-center gap-2 p-3 border-b border-foreground/5">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".json"
          className="hidden"
        />
        <button
          onClick={handleImportClick}
          disabled={isImporting}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-1.5 bg-foreground/5 hover:bg-foreground/10 text-foreground/60 hover:text-foreground text-xs font-medium rounded-md transition-colors"
        >
          {isImporting ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <Upload size={12} />
          )}
          Import
        </button>
        <button
          onClick={handleExport}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-1.5 bg-foreground/5 hover:bg-foreground/10 text-foreground/60 hover:text-foreground text-xs font-medium rounded-md transition-colors"
        >
          <Download size={12} />
          Export
        </button>
      </div>

      {!bookmarksLoaded ? (
        <div className="space-y-2 p-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-2 p-2">
              <Skeleton className="h-4 w-4 rounded" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-2 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center mb-3">
            <Upload className="w-6 h-6 text-foreground/20" />
          </div>
          <p className="text-foreground/40 text-sm font-medium">
            No bookmarks yet
          </p>
          <p className="text-foreground/30 text-xs mt-1">
            Import from another browser or add some!
          </p>
        </div>
      ) : (
        <div className="flex-1 min-h-0">
          <AutoSizer
            renderProp={({
              height,
              width,
            }: {
              height: number | undefined;
              width: number | undefined;
            }) => (
              <List
                style={{ height: height || 0, width: width || 0 } as any}
                rowCount={bookmarks.length}
                rowHeight={60}
                rowComponent={Row}
                rowProps={{} as any}
                className="no-scrollbar"
              />
            )}
          />
        </div>
      )}
    </motion.div>
  );
}
