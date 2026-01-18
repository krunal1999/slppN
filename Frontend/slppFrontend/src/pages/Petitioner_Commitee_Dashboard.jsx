import React, { useState, useEffect } from "react";
import Petition_Input_Form from "../compoents/Petition_Input_Form.jsx";
import Petition_Show_List from "../compoents/Petition_Show_List.jsx";

// import { mockPetitions } from "../assets/mock_data.js";
import axios from "axios";
import { toast } from "react-toastify";

const Petitioner_Commitee_Dashboard = () => {
  const [petitions, setPetitions] = useState([]);
  const [counter, setCounter] = useState(0);

  const [thresholdSign, setThresholdSign] = useState(0);

  const isAuthenticated = JSON.parse(localStorage.getItem("user"));
  // console.log("isAuthenticated", isAuthenticated);

  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const axiosInstance = axios.create({
    withCredentials: true,
  });

  let tvalue1;
  useEffect(() => {
    const fetchPetitions = async () => {
      const response = await axiosInstance.get(
        `${serverUrl}/slpp/getallpetitions`
      );

      tvalue1 = response.data.petitions[0].threshold_signature_count;

      setThresholdSign(tvalue1);

      setPetitions(response.data.petitions);
    };
    fetchPetitions();
  }, [counter]);

  const updateThreshold = async () => {
    try {
      const response = await axiosInstance.post(
        `${serverUrl}/slpp/updatethresoldsign`,
        { value: thresholdSign }
      );

      if (response.status == 200) {
        setCounter((prev) => prev + 1);
        toast.success("Successfully updated threshold ");
      }
    } catch (error) {
      toast.error("threshold limit not updated ");
    }

    try {
    } catch (error) {
      console.log(error.response);

      const errorMessage = error.response?.data?.message || error.message;

      toast.error(errorMessage);
    }
  };

  if (!isAuthenticated) return <p>Please log in to access the dashboard.</p>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Petitioner_Commitee_Dashboard</h1>
        <div className="flex items-center ustify-stretch gap-4">
          <p className="text-xl font-medium text-gray-700">
            {" "}
            welcome, {isAuthenticated.fullName}
          </p>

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
      <hr />

      <div className="mt-6 flex gap-4">
        <h2 className="text-lg font-bold mb-2">current Petition Threshold</h2>
        <div className="flex items-center gap-4">
          <input
            type="number"
            min="0"
            value={thresholdSign}
            onChange={(e) => {
              const value = Math.max(0, parseInt(e.target.value || "0", 10));
              setThresholdSign(value);
            }}
            className="border border-gray-300 p-2 rounded w-40"
            placeholder="Enter threshold"
          />
          <button
            onClick={updateThreshold}
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Update Threshold
          </button>
        </div>
      </div>
      <br />
      <hr />

      <br />

      {/* <Petition_Input_Form
        onPetitionCreated={() => setCounter((prev) => prev + 1)}
      /> */}
      <Petition_Show_List
        petitions={petitions}
        onPetitionCreated={() => setCounter((prev) => prev + 1)}
      />
    </div>
  );
};

export default Petitioner_Commitee_Dashboard;
