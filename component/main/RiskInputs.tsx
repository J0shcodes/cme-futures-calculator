import { ValidationErrors } from "@/types";
import { InputGroup } from "../InputGroup";
import { useFormStore } from "@/store/useFormStore";

const RiskInputs = ({ errors }: { errors: ValidationErrors }) => {
  const { formState, updateField } = useFormStore();
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
      <InputGroup
        label="Stop Loss"
        value={formState.stopLoss}
        onChange={(v) => updateField("stopLoss", v)}
        error={errors.stopLoss}
        tooltip="Price level where the trade becomes invalid"
      />
      <InputGroup
        label="Target Price"
        value={formState.targetPrice}
        onChange={(v) => updateField("targetPrice", v)}
        error={errors.targetPrice}
      />
    </div>
  );
};

export default RiskInputs;
