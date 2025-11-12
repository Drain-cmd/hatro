"use client";

import { useCitiesContext } from "../lib/cities/client";
import CreateFirstCityButton from "@/components/cities/CreateFirstCityButton";
import CityButton from "./CityButton";

const CitiesDisplay = () => {
  const citiesList = useCitiesContext();
  return (
    <div>
      {citiesList.length === 0 && <CreateFirstCityButton />}
      {citiesList.map((city) => (
        <CityButton key={`city-${city.id}`} city={city} />
      ))}
    </div>
  );
};

export default CitiesDisplay;
