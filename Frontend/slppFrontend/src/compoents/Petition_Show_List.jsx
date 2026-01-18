// src/components/PetitionList.jsx
import React from "react";
import Card from "./Card";

const Petition_Show_List = ({ petitions, onPetitionCreated }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {petitions &&
        petitions.map((petition) => (
          <Card key={petition._id} petition={petition} onPetitionCreated={onPetitionCreated} />
        ))}
    </div>
  );
};

export default Petition_Show_List;
