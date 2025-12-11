"use client"

import { useMemo } from "react";

import CoreInputs from "./CoreInputs";
import DirectionToggle from "./DirectionToggle";
import { validateInputs } from "@/services/calculator";
import { useFormStore } from "@/store/useFormStore";
import { useContractStore } from "@/store/useContractStore";
import RiskInputs from "./RiskInputs";

const Inputs = () => {
    const {formState} = useFormStore()
    const currentSpec = useContractStore((state) => state.currentSpec())

    const errors = useMemo(
    () => validateInputs(formState, currentSpec),
    [formState, currentSpec]
  );
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-5 pb-2 border-b border-slate-100">
        Trade Parameters
      </h3>

      {/* Direction Toggle */}
      <DirectionToggle />

      {/* Core Inputs */}
      <CoreInputs errors={errors} />

      {/* Risk Inputs */}
      <RiskInputs errors={errors} />
    </div>
  );
};

export default Inputs;
