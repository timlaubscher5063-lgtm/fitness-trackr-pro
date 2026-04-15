import { useState, useEffect } from "react";
import { getRoutines } from "../api/routines";
import RoutineList from "./RoutineList";

function RoutinePage() {
  const [routines, setRoutines] = useState([]);

  const syncRoutines = async () => {
    const data = await getRoutines();
    console.log(data);
    setRoutines(data);
  };

  useEffect(() => {
    syncRoutines();
  }, []);
  return (
    <>
      <h1>Routines</h1>
      <RoutineList routines={routines} />
    </>
  );
}

export default RoutinePage;
