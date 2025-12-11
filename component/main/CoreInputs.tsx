"use client";

import { useFormStore } from "@/store/useFormStore";
import { InputGroup } from "../InputGroup";
import { useContractStore } from "@/store/useContractStore";
import { ValidationErrors } from "@/types";

const CoreInputs = ({errors}: {errors: ValidationErrors}) => {
  const { formState, updateField } = useFormStore();

  const currentSpec = useContractStore((state) => state.currentSpec())

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
      <InputGroup
        label="Entry Price"
        value={formState.entryPrice}
        onChange={(v) => updateField("entryPrice", v)}
        error={errors.entryPrice}
        required
        placeholder={`e.g. ${currentSpec.tickValue > 50 ? "4500.25" : "75.50"}`}
      />
      <InputGroup
        label="Exit Price"
        value={formState.exitPrice}
        onChange={(v) => updateField("exitPrice", v)}
        error={errors.exitPrice}
        required
      />
      <InputGroup
        label="Quantity"
        value={formState.quantity}
        onChange={(v) => updateField("quantity", v)}
        required
      />
      <InputGroup
        label="Comm. / Contract (RT)"
        value={formState.commission}
        onChange={(v) => updateField("commission", v)}
        prefix="$"
        placeholder="0.00"
        tooltip="Round-turn commission per contract"
      />
    </div>
  );
};

export default CoreInputs;
