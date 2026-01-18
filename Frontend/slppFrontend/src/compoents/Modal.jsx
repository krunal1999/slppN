import React, { useState } from "react";

const Modal = ({
  petition,
  closeModal,
  handleSign,
  signedPetitionByme,
  isAuthenticated,
  handleResponsByAdmin,
}) => {
  const [content, setContent] = useState("");

  function handleClick() {
    // console.log("model closed");
    closeModal();
  }

  function handleSign1() {
    // console.log("clicked sign");
    handleSign(petition._id);
  }

  function handleSubmit(e) {
    e.preventDefault();
    e.stopPropagation();

    const data = { content, id: petition._id };

    handleResponsByAdmin(data);

    setContent("");
  }

  return (
    <div
      className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="bg-white p-6 rounded-lg h-[800px] w-full max-w-2xl overflow-y-scroll">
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
        <h2 className="text-2xl font-bold mb-4 py-4">{petition.title}</h2>
        <p className="text-lg mb-4">{petition.content}</p>
        <hr />
        <p className="mt-4">
          <span className="font-bold">Response:</span>{" "}
          {petition.response || "No response yet"}
        </p>
        <button
          onClick={handleClick}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
        >
          Close
        </button>

        {isAuthenticated?.role !== "admin" ? (
          <button
            onClick={handleSign1}
            className={`px-4 z-1 py-2 mt-2 ml-4 text-white ${
              petition.status === "closed" || signedPetitionByme
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-500"
            } rounded`}
            disabled={petition.status === "closed" || signedPetitionByme}
          >
            {!signedPetitionByme ? " Sign Petition" : "Signed"}
          </button>
        ) : (
          <>
            {petition.current_signature_count >=
            petition.threshold_signature_count ? (
              <>
                {petition.status !== "closed" ? (
                  <form className="my-4 z-56">
                    <textarea
                      placeholder="Content"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="block w-full p-2 mb-2 border rounded"
                      required
                      autoFocus
                    ></textarea>
                    <button
                      onClick={handleSubmit}
                      className={`px-4 z-1 py-2 mt-2 text-white ${
                        petition.status === "closed"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-green-500"
                      } rounded`}
                      disabled={petition.status === "closed"}
                    >
                      Write Response
                    </button>
                  </form>
                ) : null}
              </>
            ) : (
              <button
                className={`px-4 z-1 py-2 mt-4 ml-4 text-white ${
                  petition.status === "closed"
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-500"
                } rounded`}
                disabled={petition.status === "closed"}
              >
                Need More Singature
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Modal;
