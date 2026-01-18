import React, { useState } from "react";
import Modal from "./Modal";
import axios from "axios";
import { toast } from "react-toastify";

const Card = ({ petition, onPetitionCreated }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const axiosInstance = axios.create({
    withCredentials: true,
  });

  const isAuthenticated = JSON.parse(localStorage.getItem("user"));

  let signedPetitionByme = false;

  if (petition.signatures.includes(isAuthenticated._id)) {
    signedPetitionByme = true;
  }

  const openModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  const closeModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  const handleSign = async (id) => {
    // console.log(id)
    const data = {
      petId: id,
      userId: isAuthenticated?._id,
    };

    try {
      const response = await axiosInstance.post(
        `${serverUrl}/slpp/signpetition`,
        data
      );

      console.log(response);

      if (response.status === 200) {
        onPetitionCreated();
        toast.success("Petition Has Been Signed");
      }
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  const handleResponsByAdmin = async (data) => {
    try {
      const response = await axiosInstance.post(
        `${serverUrl}/slpp/updateresponse`,
        data
      );

      console.log(response);

      if (response.status === 200) {
        onPetitionCreated();
        toast.success("Petition Has Been Signed");
      }
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  return (
    <div
      className="p-4 border rounded shadow h-[400px] flex flex-col justify-between overflow-hidden"
      onClick={openModal}
    >
      <div className="h-[300px]">
        <div className="flex items-center justify-between">
          {petition.status === "open" ? (
            <p className="bg-green-500 text-white px-4 py-2 rounded-full text-sm inline-flex items-center justify-center font-medium">
              Status: {petition.status}
            </p>
          ) : (
            <p className="bg-red-500 text-white px-4 py-2 rounded-full text-sm inline-flex items-center justify-center font-medium">
              Status: {petition.status}
            </p>
          )}
          <p>
            {petition.current_signature_count} /{" "}
            {petition.threshold_signature_count}
          </p>
        </div>

        <h2 className="text-lg font-bold py-2">{petition.title}</h2>
        <p className="text-lg py-4 text-wrap">{petition.content}</p>
        <hr />
        <p className="mt-4">
          <span className="font-bold">Response:</span>{" "}
          {petition.response || "No response yet"}
        </p>
      </div>

      {isAuthenticated?.role !== "admin" ? (
        <button
          className={`px-4 z-1 py-2 mt-2 text-white ${
            petition.status === "closed" || signedPetitionByme
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-500"
          } rounded`}
          disabled={petition.status === "closed"}
        >
          {!signedPetitionByme ? " Sign Petition" : "Signed"}
        </button>
      ) : (
        <button
          className={`px-4 z-1 py-2 mt-2 text-white ${
            petition.status === "closed"
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-500"
          } rounded`}
          disabled={petition.status === "closed"}
        >
          write Response
        </button>
      )}

      {isModalOpen && (
        <Modal
          petition={petition}
          closeModal={closeModal}
          handleSign={handleSign}
          signedPetitionByme={signedPetitionByme}
          isAuthenticated={isAuthenticated}
          handleResponsByAdmin={handleResponsByAdmin}
        />
      )}
    </div>
  );
};

export default Card;
