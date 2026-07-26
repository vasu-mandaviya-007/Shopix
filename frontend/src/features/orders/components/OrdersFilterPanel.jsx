import { useState, useRef, useEffect } from "react";
import { HiOutlineAdjustmentsHorizontal, HiPlus, HiCheck } from "react-icons/hi2";

const toISO = (d) => d.toISOString().split('T')[0];

export const DATE_PRESETS = [
    {
        id: "last30", label: "Last 30 days",
        range: () => {
            const to = new Date();
            const from = new Date();
            from.setDate(from.getDate() - 30);
            return { from: toISO(from), to: toISO(to) };
        },
    },
    {
        id: "this_year", label: "This Year",
        range: () => {
            const year = new Date().getFullYear();
            return { from: `${year}-01-01`, to: toISO(new Date()) };
        },
    },
    {
        id: "last_year", label: "Last Year",
        range: () => {
            const year = new Date().getFullYear() - 1;
            return { from: `${year}-01-01`, to: `${year}-12-31` };
        },
    },
    {
        id: "older", label: "Older",
        range: () => {
            const year = new Date().getFullYear() - 2;
            return { from: "", to: `${year}-12-31` };
        },
    },
];

const arraysEqual = (a, b) =>
    a.length === b.length && [...a].sort().every((v, i) => v === [...b].sort()[i]);

/**
 * Fully self-contained order filter: owns its own open/closed state and
 * draft values. Parent only supplies the currently APPLIED filters and
 * gets notified via onApply / onClear — it never has to know whether
 * the panel is a desktop dropdown or a mobile bottom sheet.
 */
const OrdersFilterPanel = ({
    isDesktop,
    statusOptions,       // e.g. [{id:'in_progress', label:'In Progress'}, ...] — no "all" here
    appliedStatuses,      // array of ids, [] = no status filter
    appliedDatePreset,
    appliedCustomFrom,
    appliedCustomTo,
    onApply,
    onClear,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [draftStatuses, setDraftStatuses] = useState(appliedStatuses);
    const [draftDatePreset, setDraftDatePreset] = useState(appliedDatePreset);
    const [draftCustomFrom, setDraftCustomFrom] = useState(appliedCustomFrom);
    const [draftCustomTo, setDraftCustomTo] = useState(appliedCustomTo);

    const panelRef = useRef(null);

    useEffect(() => {
        if (!isDesktop) return; // mobile sheet closes via its own overlay click
        const handleClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) setIsOpen(false);
        };
        if (isOpen) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen, isDesktop]);

    const openPanel = () => {
        setDraftStatuses(appliedStatuses);
        setDraftDatePreset(appliedDatePreset);
        setDraftCustomFrom(appliedCustomFrom);
        setDraftCustomTo(appliedCustomTo);
        setIsOpen(true);
    };

    const toggleStatus = (id) => {
        setDraftStatuses((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    };

    const pickPreset = (id) => {
        setDraftDatePreset((prev) => (prev === id ? null : id));
        setDraftCustomFrom("");
        setDraftCustomTo("");
    };

    const handleCustomChange = (which, value) => {
        if (which === "from") setDraftCustomFrom(value);
        else setDraftCustomTo(value);
        setDraftDatePreset(null); // typing a custom date deselects any preset
    };

    // Nothing has changed since the currently applied filters → Apply stays disabled
    const isUnchanged =
        arraysEqual(draftStatuses, appliedStatuses) &&
        draftDatePreset === appliedDatePreset &&
        draftCustomFrom === appliedCustomFrom &&
        draftCustomTo === appliedCustomTo;

    const handleApply = () => {
        let from = "", to = "";
        if (draftCustomFrom || draftCustomTo) {
            from = draftCustomFrom;
            to = draftCustomTo;
        } else if (draftDatePreset) {
            ({ from, to } = DATE_PRESETS.find((p) => p.id === draftDatePreset).range());
        }
        onApply({
            statuses: draftStatuses,
            datePreset: draftCustomFrom || draftCustomTo ? null : draftDatePreset,
            customFrom: draftCustomFrom,
            customTo: draftCustomTo,
            from,
            to,
        });
        setIsOpen(false);
    };

    const handleClear = () => {
        setDraftStatuses([]);
        setDraftDatePreset(null);
        setDraftCustomFrom("");
        setDraftCustomTo("");
        onClear();
        setIsOpen(false);
    };

    const activeFilterCount =
        appliedStatuses.length + (appliedDatePreset || appliedCustomFrom || appliedCustomTo ? 1 : 0);

    const FilterBody = () => (
        <>
            <div>
                <p className="text-sm font-bold text-gray-900 mb-3">Order Status</p>
                <div className="flex flex-wrap gap-2">
                    {statusOptions.map((f) => {
                        const selected = draftStatuses.includes(f.id);
                        return (
                            <button
                                key={f.id}
                                onClick={() => toggleStatus(f.id)}
                                className={`cursor-pointer flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-lg border transition-colors ${selected
                                        ? "bg-slate-800 border-slate-800 text-white"
                                        : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                                    }`}
                            >
                                {f.label}
                                {selected ? <HiCheck size={15} /> : <HiPlus size={15} className="text-gray-400" />}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-6">
                <p className="text-sm font-bold text-gray-900 mb-3">Order Time</p>
                <div className="flex flex-wrap gap-2">
                    {DATE_PRESETS.map((p) => {
                        const selected = draftDatePreset === p.id;
                        return (
                            <button
                                key={p.id}
                                onClick={() => pickPreset(p.id)}
                                className={`cursor-pointer flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-lg border transition-colors ${selected
                                        ? "bg-slate-800 border-slate-800 text-white"
                                        : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                                    }`}
                            >
                                {p.label}
                                {selected ? <HiCheck size={15} /> : <HiPlus size={15} className="text-gray-400" />}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-3">
                    <p className="text-xs font-semibold text-gray-500 mb-2">or pick a custom range</p>
                    <div className="flex items-center gap-2">
                        <input
                            type="date"
                            value={draftCustomFrom}
                            onChange={(e) => handleCustomChange("from", e.target.value)}
                            className="flex-1 min-w-0 text-xs border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                        />
                        <span className="text-gray-300 text-xs shrink-0">to</span>
                        <input
                            type="date"
                            value={draftCustomTo}
                            onChange={(e) => handleCustomChange("to", e.target.value)}
                            className="flex-1 min-w-0 text-xs border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                        />
                    </div>
                </div>
            </div>
        </>
    );

    return (
        <div className="relative shrink-0" ref={panelRef}>
            <button
                onClick={() => (isOpen ? setIsOpen(false) : openPanel())}
                className={`relative cursor-pointer flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border transition-colors ${activeFilterCount > 0
                        ? "bg-slate-800 border-slate-800 text-white"
                        : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
            >
                <HiOutlineAdjustmentsHorizontal size={16} />
                <span className="hidden sm:inline">Filters</span>
                {activeFilterCount > 0 && (
                    <span className="flex items-center justify-center w-4 h-4 rounded-full bg-white text-slate-800 text-mobile-1 font-bold">
                        {activeFilterCount}
                    </span>
                )}
            </button>

            {/* Desktop — floating dropdown */}
            {isDesktop && isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-xl shadow-lg z-20 p-4 animate-fade-in">
                    <FilterBody />
                    <div className="flex items-center gap-2 mt-6 pt-4 border-t border-gray-100">
                        <button
                            onClick={handleClear}
                            className="cursor-pointer flex-1 text-xs font-semibold text-gray-500 hover:text-gray-700 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                            Clear
                        </button>
                        <button
                            onClick={handleApply}
                            disabled={isUnchanged}
                            className="cursor-pointer flex-1 text-xs disabled:bg-gray-400 disabled:opacity-70 disabled:cursor-not-allowed font-semibold text-white bg-slate-800 hover:bg-slate-700 py-2 rounded-lg transition-colors"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            )}

            {/* Mobile — full bottom sheet */}
            {!isDesktop && isOpen && (
                <div className="fixed inset-0 z-100 flex flex-col justify-end">
                    <div className="absolute inset-0 bg-black/30 animate-fade-in" onClick={() => setIsOpen(false)} />
                    <div className="relative bg-white rounded-t-2xl max-h-[85vh] flex flex-col animate-slide-up">

                        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 shrink-0">
                            <h2 className="text-base font-bold text-gray-900">Filters</h2>
                            <button onClick={handleClear} disabled={isUnchanged} className="text-xs font-semibold text-primary-500 disabled:text-gray-400 hover:text-gray-600">
                                Clear Filter
                            </button>
                        </div>

                        <div className="px-4 py-4 overflow-y-auto">
                            <FilterBody />
                        </div>

                        <div className="flex items-center gap-3 px-4 py-4 border-t border-gray-100 shrink-0">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="flex-1 text-sm font-semibold text-primary-600 border border-primary-500 py-2.5 rounded-xl"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleApply}
                                disabled={isUnchanged}
                                className="flex-1 text-sm disabled:bg-gray-400 disabled:opacity-70 disabled:cursor-not-allowed font-semibold text-white bg-primary-500 hover:bg-primary-600 py-2.5 rounded-xl transition-colors"
                            >
                                Apply
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default OrdersFilterPanel;