import ClientCitiesProvider from "@/app/lib/cities/client";
import { getAllCities } from "@/app/actions/cityActions";

interface ICityPageProps {
  params: { id: string };
}

export default async function CityPage({ params }: ICityPageProps) {
  const { id } = await params;

  const cities = await getAllCities(); // server fetch

  const currentCity = cities[id];

  return (
    <ClientCitiesProvider cities={cities}>
      {currentCity ? <div>{currentCity.name}</div> : <div>No city</div>}
    </ClientCitiesProvider>
  );
}
