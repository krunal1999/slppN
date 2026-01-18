import { z } from "zod";

const baseSchema = z.object({
  email: z
    .string("Please Enter Valid Email ID")
    .email("Please Enter Valid Email ID"),
  password: z
    .string(
      "Password Must Contain 6 to 16 character including lowercase,uppercase,number"
    )
    .min(
      6,
      "Password Must Contain 6 to 16 character including lowercase,uppercase,number"
    )
    .max(
      16,
      "Password Must Contain 6 to 16 character including lowercase,uppercase,number"
    )
    // .regex(
    //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/,
    //   "Password Must Contain 6 to 16 character including lowercase,uppercase,number"
    // ),
});

export const registrationSchema = baseSchema.extend({
  fullName: z
    .string({ required_error: "Please Enter Valid Username" })
    .min(3, "Username must be more than 3 letters"),

  // dob: z.string({ required_error: "Date of birth is required" }).refine(
  //   (value) => {
  //     const dob = new Date(value);
  //     const ageDiff = new Date() - dob;
  //     const age = ageDiff / (1000 * 60 * 60 * 24 * 365.25);
  //     return age >= 16;
  //   },
  //   { message: "You must be at least 16 years old" }
  // ),
  dob: z.string(),

  bioID: z
    .string({ required_error: "Bio ID is required" })
    .min(10, "Bio ID must be exactly 10 characters long")
    .max(10, "Bio ID must be exactly 10 characters long"),
});

export const loginSchema = baseSchema;
