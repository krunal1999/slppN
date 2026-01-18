import React, { useState, useEffect } from "react";
import Petition_Input_Form from "../compoents/Petition_Input_Form.jsx";
import Petition_Show_List from "../compoents/Petition_Show_List.jsx";

// import { mockPetitions } from "../assets/mock_data.js";
import axios from "axios";

const Petitioner_Dashboard = () => {
  const [petitions, setPetitions] = useState([]);
  const [counter, setCounter] = useState(0);
  const isAuthenticated = JSON.parse(localStorage.getItem("user"));
  console.log("isAuthenticated", isAuthenticated);

  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const axiosInstance = axios.create({
    withCredentials: true,
  });

  useEffect(() => {
    const fetchPetitions = async () => {
      const response = await axiosInstance.get(
        `${serverUrl}/slpp/getallpetitions`
      );
      // console.log(response.data.petitions);
      // console.log("rendering now .....");

      setPetitions(response.data.petitions);
    };
    fetchPetitions();
  }, [counter]);

  if (!isAuthenticated) return <p>Please log in to access the dashboard.</p>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Petitioner Dashboard</h1>
        <div className="flex items-center ustify-stretch gap-4">
          <p className="text-xl font-medium text-gray-700"> welcome, {isAuthenticated.fullName}</p>
         
          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.reload();
            }}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        </div>
      </div>
      <Petition_Input_Form
        onPetitionCreated={() => setCounter((prev) => prev + 1)}
      />
      <Petition_Show_List
        petitions={petitions}
        onPetitionCreated={() => setCounter((prev) => prev + 1)}
      />
    </div>
  );
};

export default Petitioner_Dashboard;
