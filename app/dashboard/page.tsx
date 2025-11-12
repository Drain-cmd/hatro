import ServerCitiesProvider from "../lib/cities/server";
import CitiesDisplay from "./CitiesDisplay";

const DashboardPage = () => {
  return (
    <div className="mx-auto my-4 flex flex-col items-center justify-center w-auto">
      List of cities :
      <ServerCitiesProvider>
        <CitiesDisplay />
      </ServerCitiesProvider>
    </div>
  );
};

export default DashboardPage;
