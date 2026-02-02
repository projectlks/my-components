"use client";

import { JSX, useEffect, useRef, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

import {
    GroupedSearchResult,
    RecentSearch,
    SearchGroup,
    SearchResultItem,
} from "@/app/types/type";
import { DARK_ICON, LIGHT_ICON, NAVIGATION } from "@/app/data/navigation";

import ResultItem from "./ResultItem";
import { deleteRecentSearch, getRecentSearches, saveRecentSearch } from "@/libs/recentSearch";
import { useSearchKeyboard } from "@/app/hooks/useSearchKeyboard";
import { useGroupedSearch } from "@/app/hooks/useGroupedSearch";
import { useTheme } from "next-themes";
// import { url } from "inspector";

/* =====================================================
   SEARCH DATA
===================================================== */

const SEARCH_GROUPS: SearchGroup[] = NAVIGATION;

/* =====================================================
   COMPONENT
===================================================== */

export default function SearchModal(): JSX.Element {
    /* -----------------------------
       State
    ------------------------------ */
    const [open, setOpen] = useState<boolean>(false);
    const [query, setQuery] = useState<string>("");
    const [results, setResults] = useState<GroupedSearchResult[]>([]);
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const [recent, setRecent] = useState<RecentSearch[]>([]);
    
  const { theme  } = useTheme();

    let globalIndex = -1;

    const inputRef = useRef<HTMLInputElement | null>(null);
    const router = useRouter();

    /* -----------------------------
       Ctrl / Cmd + K shortcut
    ------------------------------ */
    useEffect(() => {
        const handler = (e: KeyboardEvent): void => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setOpen(true);
                setTimeout(() => inputRef.current?.focus(), 50);
            }

            if (e.key === "Escape") {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);

    /* -----------------------------
       Search logic
    ------------------------------ */
    useGroupedSearch({
        query,
        searchGroups: SEARCH_GROUPS,
        setResults,
    });

    const flatResults: SearchResultItem[] = results.flatMap(
        (group) => group.results
    );

    /* -----------------------------
       Keyboard handler
    ------------------------------ */
    const handleKeyDown = useSearchKeyboard({
        query,
        activeIndex,
        setActiveIndex,
        setOpen,
        setQuery,
        flatResults,
        recent,
    });

    /* -----------------------------
       Effects
    ------------------------------ */
    useEffect(() => {
        setActiveIndex(0);
    }, [results]);

    useEffect(() => {
        if (open) {
            requestAnimationFrame(() => {
                inputRef.current?.focus();
            });

            setRecent(getRecentSearches());
        }

    }, [open]);

    useEffect(() => {
        const el = document.querySelector('[aria-selected="true"]');
        el?.scrollIntoView({ block: "nearest" });
    }, [activeIndex]);

    /* =====================================================
       UI
    ===================================================== */

    return (
        <>
            {/* Search Button */}
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="p-1 md:pr-2 flex items-center text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-700 md:space-x-2 rounded-full"
            >
                <MagnifyingGlassIcon className="w-4 h-4" />
                <span className="text-xs whitespace-nowrap hidden md:flex">
                    Ctrl + K
                </span>
            </button>

            {/* Modal */}
            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Search"
                    className="fixed inset-0 bg-black/40 p-4 z-50 flex justify-center items-start pt-20"
                    onClick={() => setOpen(false)}
                >
                    <div
                        className="bg-white dark:bg-gray-900 w-full max-w-3xl rounded-lg shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Search Input */}
                        <div className="flex items-center gap-2 border-b border-gray-100 px-4 rounded-t-lg dark:bg-gray-800">
                            <MagnifyingGlassIcon className="w-4 h-4 text-gray-500" />

                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search ..."
                                className="flex-1 bg-transparent outline-none pl-3 pr-4 h-14 text-sm appearance-none"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />

                            <button onClick={() => { setOpen(false); setQuery("") }} type="button" className=" appearance-none border border-gray-200 bg-center bg-no-repeat rounded-md w-8 h-6 text-[0px] "




                                style={{
                                    backgroundImage: theme === "dark" ?  DARK_ICON : LIGHT_ICON
                                }}




                            > </button>
                        </div>

                        {/* Results */}
                        <div className="max-h-[50vh] md:px-6 px-4 overflow-y-auto">
                            {/* Recent */}
                            {query === "" && recent.length > 0 && (
                                <div className="mb-4">
                                    <div className="pt-6 uppercase text-gray-900 dark:text-gray-200 text-base font-semibold mb-4">
                                        Recent
                                    </div>

                                    <ul role="listbox" className="flex flex-col space-y-1">
                                        {recent.map((item) => {
                                            globalIndex++;

                                            return (
                                                <ResultItem
                                                    key={item.url}
                                                    item={{
                                                        id: 0,
                                                        title: item.label,
                                                        url: item.url,
                                                    }}
                                                    isActive={globalIndex === activeIndex}
                                                    onSelect={() => {
                                                        setOpen(false);
                                                        router.push(item.url);
                                                    }}
                                                    onDelete={() => { deleteRecentSearch(item.url); setRecent((prev) => prev.filter(i => i.url !== item.url)) }}
                                                />
                                            );
                                        })}
                                    </ul>
                                </div>
                            )}

                            {/* Empty states */}
                            {query === "" && recent.length === 0 && (
                                <div className="text-gray-400 flex justify-center items-center h-60">
                                    No recent
                                </div>
                            )}

                            {query !== "" && results.length === 0 && (
                                <div className="text-gray-400 flex justify-center items-center h-60">
                                    No results
                                </div>
                            )}

                            {/* Search results */}
                            {results.map((group) => (
                                <div key={group.title} className="mb-4">
                                    <div className="pt-6 uppercase text-gray-900 dark:text-gray-200 text-base font-semibold mb-4">
                                        {group.title}
                                    </div>

                                    <ul role="listbox" className="flex flex-col space-y-1">
                                        {group.results.map((item) => {
                                            globalIndex++;

                                            return (
                                                <ResultItem
                                                    key={item.id}
                                                    item={item}
                                                    isActive={globalIndex === activeIndex}
                                                    onSelect={() => {
                                                        saveRecentSearch({
                                                            label: item.title,
                                                            url: item.url,
                                                            tag: item.tag,
                                                        });

                                                        setQuery("");
                                                        setOpen(false);
                                                        router.push(item.url);
                                                    }}
                                                />
                                            );
                                        })}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
