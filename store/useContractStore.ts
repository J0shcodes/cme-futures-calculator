import { create } from "zustand";
import { ContractKey, ContractSpec } from "@/types";
import { CONTRACT_SPECS } from "@/constants";

type ContractStore = {
    contract: ContractKey
    setContract: (contract: ContractKey) => void
    currentSpec: () => ContractSpec
}

export const useContractStore = create<ContractStore>()((set, get) => ({
    contract: "ES",
    setContract: (contract) => set({contract}),
    currentSpec: () => CONTRACT_SPECS[get().contract]
}))