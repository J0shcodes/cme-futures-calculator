"use client";

import { InputGroup } from "../InputGroup";
import { useFormStore } from "@/store/useFormStore";

const PositionSizing = () => {
  const { formState, updateField } = useFormStore();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-5 pb-2 border-b border-slate-100 flex justify-between items-center">
        <span>Position Sizing Calculator</span>
        <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-1 rounded">
          Optional
        </span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputGroup
          label="Account Size"
          value={formState.accountSize}
          onChange={(v) => updateField("accountSize", v)}
          prefix="$"
        />
        <InputGroup
          label="Max Risk %"
          value={formState.maxRiskPercent}
          onChange={(v) => updateField("maxRiskPercent", v)}
          suffix="%"
        />
      </div>
    </div>
  );
};

export default PositionSizing;
