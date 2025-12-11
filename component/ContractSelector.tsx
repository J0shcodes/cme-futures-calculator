"use client"

import { CONTRACT_SPECS } from "@/constants"
import { ContractKey } from "@/types"
import { useContractStore } from "@/store/useContractStore";

const ContractSelector = () => {
  const {contract, setContract} = useContractStore()

    return (
        <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">Select Contract</label>
            <select
                value={contract}
                onChange={(e) => setContract(e.target.value as ContractKey)}
                className="w-full md:w-64 bg-white border border-slate-300 rounded-lg py-2.5 px-4 text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-medium"
            >
                {Object.entries(CONTRACT_SPECS).map(([key, spec]) => (
                    <option key={key} value={key}>{key} - {spec.name}</option>
                ))}
            </select>
        </div>
    )
}

export default ContractSelector