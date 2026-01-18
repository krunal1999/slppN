import { Petition } from "../models/petitionSchema.js";

export const addpetition = async (req, res) => {
  console.log(req.body);
  const getData = req.body;
  const data = {
    title: getData.title,
    content: getData.content,
    petitioner_details: getData.userID,
  };
  
  try {
    const newPetition = new Petition(data);

    const a = await newPetition.save();
    //     console.log(a)

    return res.status(201).json({
      message: "Petition created successfully!",
    });
  } catch (error) {
    console.error("Error creating petition:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const getAllPetitions = async (req, res) => {
  const petitions = (await Petition.find()).reverse();

  return res.status(201).json({
    message: "Petition created successfully!",
    petitions,
  });
};

export const signPetition = async (req, res) => {
  console.log(req.body);

  try {
    const { petId, userId } = req.body;
    const petition = await Petition.findById(petId);

    if (!petition) {
      const error = new Error("Petition not found");
      error.statusCode = 404;
      throw error;
    }

    if (petition.signatures.includes(userId)) {
      const error = new Error("User Already Signed");
      error.statusCode = 409;
      throw error;
    }

    petition.signatures.push(userId);
    petition.current_signature_count += 1;

    await petition.save();

    res.status(200).json({ message: "Petition has been signed" });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "An unknown error occurred";
    res.status(statusCode).json({ message: message });
  }
};

export const updateResponse = async (req, res) => {
  const { content, id } = req.body;
  // console.log(content);

  try {
    const updatedPetition = await Petition.findByIdAndUpdate(
      id,
      {
        $set: {
          response: content,
          status: "closed",
        },
      },
      { new: true }
    );

    if (!updatedPetition) {
      const error = new Error("Petition not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      message: "Petition updated successfully",
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "An unknown error occurred";
    res.status(statusCode).json({ message: message });
  }
};

export const updatethresoldsign = async (req, res) => {
  const value = req.body.value;
  // console.log(value);

  try {
    const result = await Petition.updateMany(
      { status: "open" },
      { $set: { threshold_signature_count: value } }
    );

    res.status(200).json({
      message: `Successfully updated threshold for ${result.modifiedCount} petitions.`,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "An unknown error occurred";
    res.status(statusCode).json({ message: message });
  }
};

export const getPetitions = async (req, res) => {
  const { status } = req.query;
  // console.log(status);

  const query = {};
  if (status) {
    query.status = status;
  }

  const petitions = await Petition.find(query);

  return res.status(201).json({
    petitions,
  });
};
