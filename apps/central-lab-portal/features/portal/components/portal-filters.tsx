"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { RefreshCw, Search, X } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";

import { Button } from "@/components/ui/button";
import { DataTableFilters } from "@/components/ui/data-table-filters";
import { Input } from "@/components/ui/input";
import { useDataTableFilters } from "@/components/ui/use-data-table-filters";
import { useNavigation } from "@/hooks/use-navigation";

export function PortalFilters() {
  const searchParams = useSearchParams();
  const { navigate, refresh } = useNavigation();
  const [isPending, startTransition] = useTransition();

  const currentSearch = searchParams.get("q") || "";
  const [searchValue, setSearchValue] = useState(currentSearch);

  // Use the data table filters hook
  const {
    filters,
    actions: { handleFiltersChange, handleClearFilters },
  } = useDataTableFilters();

  // Debounced search function (300ms delay)
  const debouncedSearch = useDebouncedCallback((value: string) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (value.trim()) {
        params.set("q", value.trim());
      } else {
        params.delete("q");
      }
      params.set("page", "1"); // Reset to first page
      navigate(`?${params.toString()}`, { scroll: false });
    });
  }, 300);

  // Trigger debounced search when searchValue changes
  useEffect(() => {
    debouncedSearch(searchValue);
  }, [searchValue, debouncedSearch]);

  // Manual search handler (for button click)
  const handleSearch = () => {
    // Cancel any pending debounced calls
    debouncedSearch.flush();
  };

  const handleClearSearch = () => {
    setSearchValue("");
    // The useEffect will trigger the debounced search with empty value
  };

  const handleRefresh = () => {
    startTransition(() => {
      refresh();
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      // Immediately execute search on Enter key
      debouncedSearch.flush();
    }
  };

  return (
    <div className='flex items-center gap-2'>
      <div className='flex flex-1 items-center gap-2'>
        <div className='relative flex-1 max-w-md'>
          <Search className='absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground' />
          <Input
            placeholder='Search by batch lot, farm name, or farmer...'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className='pl-10 pr-10 text-base'
            style={{ opacity: isPending ? 0.7 : 1 }}
          />
          {searchValue && (
            <Button
              variant='ghost'
              size='sm'
              onClick={handleClearSearch}
              className='absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0'
            >
              <X className='h-4 w-4' />
            </Button>
          )}
        </div>
      </div>

      <DataTableFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClearFilters={handleClearFilters}
      />

      <Button variant='outline' size='icon' onClick={handleRefresh} disabled={isPending}>
        <RefreshCw className={`h-5 w-5 ${isPending ? "animate-spin" : ""}`} />
      </Button>
    </div>
  );
}
