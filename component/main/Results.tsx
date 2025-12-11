"use client"

import { useMemo } from "react";

import { useContractStore } from "@/store/useContractStore";
import { useFormStore } from "@/store/useFormStore";
import { validateInputs } from "@/services/calculator";

import { ResultsPanel } from "./ResultPanel";

const Results = () => {
    const currentSpec = useContractStore((state) => state.currentSpec())
    const {formState} = useFormStore()

      const errors = useMemo(
    () => validateInputs(formState, currentSpec),
    [formState, currentSpec]
  );
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="lg:col-span-5">
      <div className="lg:sticky lg:top-8">
        <ResultsPanel
          spec={currentSpec}
          hasErrors={hasErrors}
        />

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-400">
            Note: Calculations are estimates. Past performance is not indicative
            of future results. Always verify with your broker.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results;
