import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BsFillBoxSeamFill } from "react-icons/bs";
import { MdErrorOutline } from "react-icons/md";
import { HiChevronLeft } from "react-icons/hi";
import { IoSearchSharp, IoClose } from "react-icons/io5";
import { fetchOrders } from "../../api/orderApi";
import { OrdersSkeleton } from "../../components/skeleton/ProfileDashboadSkeletons";
import { useQuery } from "@tanstack/react-query";
import { useIsDesktop } from "../../hooks/useIsDesktop";
import OrderCard from "./components/OrderCard";
import OrdersFilterPanel from "./components/OrdersFilterPanel";

const STATUS_OPTIONS = [
    { id: "in_progress", label: "In Progress" },
    { id: "delivered", label: "Delivered" },
    { id: "returned", label: "Returned" },
    { id: "cancelled", label: "Cancelled" },
];

const STATUS_BUCKET_MAP = {
    pending: "in_progress",
    paid: "in_progress",
    "on hold": "in_progress",
    processing: "in_progress",
    shipped: "in_progress",
    "out for delivery": "in_progress",
    delivered: "delivered",
    cancelled: "cancelled",
    failed: "cancelled",
    returned: "returned",
    refunded: "returned",
};

const bucketOf = (status) => {
    const s = status?.toLowerCase() || "";
    return STATUS_BUCKET_MAP[s] || "in_progress";
};

const orderDate = (order) => order.date || order.created_at?.split('T')[0];

const MyOrders = () => {

    const navigate = useNavigate();
    const isDesktop = useIsDesktop();

    const [searchTerm, setSearchTerm] = useState("");

    const [appliedStatuses, setAppliedStatuses] = useState([]);
    const [appliedDatePreset, setAppliedDatePreset] = useState(null);
    const [appliedCustomFrom, setAppliedCustomFrom] = useState("");
    const [appliedCustomTo, setAppliedCustomTo] = useState("");
    const [appliedFrom, setAppliedFrom] = useState("");
    const [appliedTo, setAppliedTo] = useState("");

    const { data: orders, isLoading: loading, isError } = useQuery({
        queryKey: ["Orders"],
        queryFn: fetchOrders,
        staleTime: 60 * 100 * 5
    });

    const allOrders = orders || [];

    const handleFilterApply = ({ statuses, datePreset, customFrom, customTo, from, to }) => {
        setAppliedStatuses(statuses);
        setAppliedDatePreset(datePreset);
        setAppliedCustomFrom(customFrom);
        setAppliedCustomTo(customTo);
        setAppliedFrom(from);
        setAppliedTo(to);
    };

    const clearAllFilters = () => {
        setAppliedStatuses([]);
        setAppliedDatePreset(null);
        setAppliedCustomFrom("");
        setAppliedCustomTo("");
        setAppliedFrom("");
        setAppliedTo("");
    };

    const handleChipClick = (id) => {
        setAppliedStatuses(id === "all" ? [] : [id]);
    };

    const filteredOrders = useMemo(() => {
        return allOrders.filter((o) => {
            if (appliedStatuses.length > 0 && !appliedStatuses.includes(bucketOf(o.status))) return false;
            if (appliedFrom && orderDate(o) < appliedFrom) return false;
            if (appliedTo && orderDate(o) > appliedTo) return false;
            if (searchTerm.trim()) {
                const q = searchTerm.trim().toLowerCase();
                const idMatch = String(o.uid).toLowerCase().includes(q);
                const nameMatch = o.items?.some(i => i.product_name?.toLowerCase().includes(q));
                if (!idMatch && !nameMatch) return false;
            }
            return true;
        });
    }, [allOrders, appliedStatuses, appliedFrom, appliedTo, searchTerm]);

    const showControls = !loading && !isError && allOrders.length > 0;

    return (
        <div className="bg-white rounded-lg overflow-hidden">

            {!isDesktop && (
                <div className='sticky top-0 z-10 bg-white border-b border-gray-100 flex items-center gap-2 px-3 py-3'>
                    <button
                        onClick={() => navigate("/profile")}
                        aria-label="Back"
                        className='cursor-pointer h-9 w-9 flex items-center justify-center rounded-full text-gray-600 active:bg-gray-100 transition-colors shrink-0'
                    >
                        <HiChevronLeft size={22} />
                    </button>
                    <h1 className='text-sm font-semibold text-gray-900 truncate'>My Orders</h1>
                </div>
            )}

            {isDesktop && (
                <div className='flex items-center justify-between px-6 py-5 border-b border-gray-100'>
                    <div>
                        <h1 className="text-sm sm:text-base font-bold text-gray-900">My Orders</h1>
                        {showControls && (
                            <p className='text-xs text-gray-400 mt-0.5'>
                                {allOrders.length} order{allOrders.length !== 1 ? 's' : ''} placed
                            </p>
                        )}
                    </div>
                </div>
            )}

            {showControls && (
                <div className="flex items-center gap-2 px-4 sm:px-6 py-3 border-b border-gray-100">
                    <div className="relative flex-1">
                        <IoSearchSharp className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search your order here"
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-8 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white transition-colors"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm("")}
                                className="absolute cursor-pointer right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <IoClose size={16} />
                            </button>
                        )}
                    </div>

                    <OrdersFilterPanel
                        isDesktop={isDesktop}
                        statusOptions={STATUS_OPTIONS}
                        appliedStatuses={appliedStatuses}
                        appliedDatePreset={appliedDatePreset}
                        appliedCustomFrom={appliedCustomFrom}
                        appliedCustomTo={appliedCustomTo}
                        onApply={handleFilterApply}
                        onClear={clearAllFilters}
                    />
                </div>
            )}

            {showControls && (
                <div className="flex items-center gap-2 px-4 sm:px-6 py-3 overflow-x-auto no-scrollbar border-b border-gray-100">
                    {[{ id: "all", label: "All" }, ...STATUS_OPTIONS].map((f) => {
                        const count = f.id === "all" ? allOrders.length : allOrders.filter(o => bucketOf(o.status) === f.id).length;
                        const isActive = f.id === "all" ? appliedStatuses.length === 0 : appliedStatuses.length === 1 && appliedStatuses[0] === f.id;
                        return (
                            <button
                                key={f.id}
                                onClick={() => handleChipClick(f.id)}
                                className={`shrink-0 cursor-pointer flex items-center gap-1.5 text-mobile-2 md:text-xs font-semibold px-3 py-1 md:px-3.5 md:py-1.5 rounded-full border transition-colors ${isActive
                                    ? "bg-slate-800 border-slate-800 text-white"
                                    : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                                    }`}
                            >
                                {f.label}
                                {count > 0 && (
                                    <span className={`text-mobile-1 font-bold ${isActive ? "text-white/70" : "text-gray-400"}`}>
                                        {count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            )}

            <div className="px-4 sm:px-6 py-4 sm:py-6">

                {loading ? (
                    <OrdersSkeleton count={3} />

                ) : isError ? (

                    <div className="py-12 sm:py-16 flex flex-col items-center justify-center text-center px-4">
                        <div className='w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-4 sm:mb-5'>
                            <MdErrorOutline className='text-2xl sm:text-3xl text-red-300' />
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-1.5">Couldn't load orders</h2>
                        <p className="text-xs sm:text-sm text-gray-400 mb-6 max-w-xs leading-relaxed">
                            Something went wrong while fetching your orders. Please try again.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className='bg-slate-800 cursor-pointer hover:bg-slate-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors'
                        >
                            Retry
                        </button>
                    </div>

                ) : allOrders.length === 0 ? (

                    <div className="py-12 sm:py-16 flex flex-col items-center justify-center text-center px-4">
                        <div className='w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-4 sm:mb-5'>
                            <BsFillBoxSeamFill className='text-2xl sm:text-3xl text-gray-200' />
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-1.5">No orders yet</h2>
                        <p className="text-xs sm:text-sm text-gray-400 mb-6 max-w-xs leading-relaxed">
                            Looks like you haven't placed any orders yet. Start shopping to see them here!
                        </p>
                        <button
                            onClick={() => navigate("/")}
                            className='bg-slate-800 cursor-pointer hover:bg-slate-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors'
                        >
                            Start Shopping
                        </button>
                    </div>

                ) : filteredOrders.length === 0 ? (

                    <div className="py-12 sm:py-16 flex flex-col items-center justify-center text-center px-4">
                        <div className='w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-4 sm:mb-5'>
                            <BsFillBoxSeamFill className='text-2xl sm:text-3xl text-gray-200' />
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-1.5">No matching orders</h2>
                        <p className="text-xs sm:text-sm text-gray-400 mb-6 max-w-xs leading-relaxed">
                            Try adjusting your search or filters.
                        </p>
                        <button
                            onClick={() => { setSearchTerm(""); clearAllFilters(); }}
                            className='bg-slate-800 cursor-pointer hover:bg-slate-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors'
                        >
                            Clear Search & Filters
                        </button>
                    </div>

                ) : (
                    <div className='space-y-3 sm:space-y-4'>
                        {filteredOrders.map((order) => (
                            <OrderCard key={order.uid || order.id} order={order} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;



