"use client"

import { ContractInfo } from "../ContractInfo";
import Inputs from "./Inputs";
import PositionSizing from "./PositionSizing";
import Results from "./Results";
import { useContractStore } from "@/store/useContractStore";

const Main = () => {
  const {contract} = useContractStore()

  const currentSpec = useContractStore((state) => state.currentSpec())

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-7 space-y-6">
            
            <ContractInfo spec={currentSpec} contractCode={contract} />

            <Inputs/>

            {/* Position Sizing Section */}
            <PositionSizing />

          </div>

          {/* Right Column: Results - Sticky Desktop */}
          <Results />
        </div>
    )
}

export default Main