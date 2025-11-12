"use client";

import { createFirstCity } from "@/app/actions/cityActions";
import { useTransition } from "react";

const CreateFirstCityButton = () => {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      className="btn btn-info text-white rounded"
      onClick={() => startTransition(() => createFirstCity())}
      disabled={isPending}
    >
      {isPending ? "Creating..." : "Create City"}
    </button>
  );
};

export default CreateFirstCityButton;
