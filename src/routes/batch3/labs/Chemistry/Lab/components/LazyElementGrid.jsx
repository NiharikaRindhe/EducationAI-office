import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Search, Loader2 } from "lucide-react";
import InventoryCard from "./InventoryCard";

const INITIAL_BATCH = 20;
const BATCH_SIZE = 20;

/**
 * Lazy loading element grid for the Inventory Panel.
 * Lazily loads elements in batches as the user scrolls, eliminating lag
 * when rendering 118 periodic table elements.
 */
export default function LazyElementGrid({
  items,
  onAdd,
  isItemDisabled,
  showAtomicNum = false,
  theme = "light",
  searchQuery = "",
}) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const sentinelRef = useRef(null);

  // Reset pagination when search query changes
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
  }, [searchQuery]);

  // IntersectionObserver to load next batch when scrolling near bottom
  useEffect(() => {
    if (visibleCount >= items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount(prev => Math.min(prev + BATCH_SIZE, items.length));
        }
      },
      { rootMargin: "140px" }
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observer.observe(currentSentinel);
    }

    return () => {
      if (currentSentinel) {
        observer.unobserve(currentSentinel);
      }
    };
  }, [items.length, visibleCount]);

  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-8 flex flex-col items-center gap-2 text-slate-400"
      >
        <Search size={20} className="opacity-30" />
        <p className="text-xs font-medium">No elements match "{searchQuery}"</p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        {visibleItems.map((item, i) => (
          <InventoryCard
            key={item.id}
            index={Math.min(i % BATCH_SIZE, 6)}
            item={item}
            onAdd={onAdd}
            disabled={isItemDisabled ? isItemDisabled(item) : false}
            showAtomicNum={showAtomicNum}
            theme={theme}
          />
        ))}
      </div>

      {/* Infinite scroll sentinel & subtle status */}
      {hasMore && (
        <div
          ref={sentinelRef}
          className="py-2.5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 font-medium"
        >
          <Loader2 size={12} className="animate-spin text-slate-400" />
          <span>Loading more ({visibleCount}/{items.length})...</span>
        </div>
      )}
    </div>
  );
}
