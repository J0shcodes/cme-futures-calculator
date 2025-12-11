import { TradeState, ValidationErrors } from "@/types";
import { create } from "zustand";
import { DEFAULT_TRADE_STATE } from "@/constants";
import { validateInputs } from "@/services/calculator";

type FormStore = {
    formState: TradeState
    setFormState: (updater: TradeState | ((prev: TradeState) => TradeState)) => void
    updateField: <K extends keyof TradeState>(field: K, value: TradeState[K]) => void
    // errors: ValidationErrors
}

export const useFormStore = create<FormStore>()((set, get) => ({
    formState: DEFAULT_TRADE_STATE,
    setFormState: (updater) => set((state) => ({
        formState: typeof updater === "function" ? (updater as (prev: TradeState) => TradeState)(state.formState) : updater
    })),
    updateField: (field, value) => set((state) => ({
        formState: {
            ...state.formState,
            [field]: value
        }
    })),
    // errors: validateInputs(get().formState)
}))