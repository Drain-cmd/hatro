import { ICity } from "@/types/cities";
import Link from "next/link";

interface ICityButton {
  city: ICity;
}

const CityButton = ({ city }: ICityButton) => {
  return <div className="btn btn-info text-white"><Link href={`cities/${city.id}`}>{city.name}</Link></div>;
};

export default CityButton;
