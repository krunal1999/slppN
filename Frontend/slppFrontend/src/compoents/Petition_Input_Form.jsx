// src/components/PetitionForm.jsx
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Petition_Input_Form = ({ onPetitionCreated }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const userID = "6761ef5509ebb21e67da3d00";

  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const axiosInstance = axios.create({
    withCredentials: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    const data = { title, content, userID };

    const response = await axiosInstance.post(
      `${serverUrl}/slpp/addpetition`,
      data
    );

    if (response.status === 201) {
      toast.success("Petition Created");
    } else {
      toast.error("Petition did not created");
    }

    onPetitionCreated();
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="my-4">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="block w-full p-2 mb-2 border border-r-2 rounded"
        required
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="block w-full p-2 mb-2 border rounded"
        required
      ></textarea>
      <button
        type="submit"
        className="px-4 py-2 text-white bg-purple-500 rounded"
      >
        Create New Petition
      </button>
    </form>
  );
};

export default Petition_Input_Form;
