import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import DetailsCard from "../components/Cards/DetailsCard";
import fetchDetails from "../utils/api/dailyDetails";

export default function DetailsSection() {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetchDetails(setDetails);
  }, []);

  if (details === null) {
    return <Loader />;
  }

  return (
    <>
      <DetailsCard title="Businesses Count" value={details.businesses_count} />
      <DetailsCard title="Individuals Count" value={details.individual_count} />
      <DetailsCard title="Today’s Tickets" value={details.today_tickets} />
      <DetailsCard title="Total Users" value={details.total_users} />
    </>
  );
}
