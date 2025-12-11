"use client"

import { useFormStore } from "@/store/useFormStore";
import { TradeDirection } from "@/types";

const DirectionToggle = () => {
    const { formState, updateField } = useFormStore()

    const Directions: TradeDirection[] = ["Long", "Short"]

    return (
        <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">Direction</label>
            <div className="flex rounded-lg overflow-hidden border border-slate-200 p-1 bg-slate-50">
                {Directions.map((dir) => {
                    const isActive = formState.direction === dir;
                    const activeClass = dir === 'Long'
                        ? 'bg-white text-emerald-700 shadow-sm border-emerald-100'
                        : 'bg-white text-rose-700 shadow-sm border-rose-100';

                    return (
                        <button
                            key={dir}
                            onClick={() => updateField('direction', dir)}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${isActive ? activeClass : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {dir}
                        </button>
                    );
                })}
            </div>
        </div>
    )
}

export default DirectionToggle