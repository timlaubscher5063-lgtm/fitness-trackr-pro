import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

function RoutineDetailPage() {
  const { id } = useParams();
  const [routine, setRoutine] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API}/routines/${id}`)
      .then((res) => res.json())
      .then((json) => setRoutine(json))
      .catch((err) => console.error(err));
  }, []);
  console.log(routine);
  return (
    <div>
      {routine ? (
        <p>
          Routine {routine?.name} by {routine?.creatorName}
        </p>
      ) : (
        <p>Loading...</p>
      )}
      {routine?.sets && (
        <ul>
          {routine.sets.map((set) => (
            <li>{set.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RoutineDetailPage;
