"use client";

import { Input } from "@/components/partials/Input";
import SelectDropdown from "@/components/partials/SelectDropdown";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import styles from "./DoctorProfileDetailsForm.module.css";
import axios from "axios";
import { BASE_URL } from "@/utils/constant";
import { toast } from "react-toastify";
import Loading from "@/components/partials/Loading";
import WeeklySchedule from "../WeeklySchedule/WeeklySchedule";
import { WeeklyScheduleType } from "@/store/types";
import { initialWeeklySchedule } from "@/utils/utils";

const specializations = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Dermatology",
  "Psychiatry",
  "Oncology",
  "Gynecology",
  "Other",
];

const identityProofTypes = [
  "Driver's License",
  "Passport",
  "National ID",
  "Other",
];

const formFields = [
  { label: "Name", name: "name", placeholder: "Full Name", disabled: true },
  {
    label: "Email",
    name: "email",
    placeholder: "Email Address",
    disabled: true,
  },
  {
    label: "Mobile",
    name: "mobile",
    placeholder: "Primary Mobile Number",
    type: "number",
    minLength: 10,
  },
  // {
  //   label: "Alternate Number",
  //   name: "alternateNumber",
  //   placeholder: "Alternate Mobile Number (Optional)",
  //   type: "number",
  //   minLength: 10,
  // },
  {
    label: "Gender",
    name: "gender",
    placeholder: "Select Gender",
    options: ["Male", "Female", "Other"],
  },
  {
    label: "Country",
    name: "country",
    placeholder: "Enter your country",
  },
  {
    label: "City",
    name: "city",
    placeholder: "Enter your city",
  },
  {
    label: "Specialization",
    name: "specialties",
    placeholder: "Select Specialization",
    options: specializations,
  },
  {
    label: "Total Experience",
    name: "experienceYears",
    placeholder: "Total Number of Experience",
    type: "number",
  },
  {
    label: "Skill",
    name: "skill",
    placeholder: "Enter your Skill",
  },
  {
    label: "Degree",
    name: "qualificationDegree",
    placeholder: "e.g., MBBS, MD",
  },
  {
    label: "College",
    name: "qualificationCollege",
    placeholder: "Graduated College",
  },
  {
    label: "Qualification Year",
    name: "qualificationYear",
    placeholder: "Enter your Qualification Year",
    type: "number",
  },
  // {
  //   label: "Registration Number",
  //   name: "registrationNumber",
  //   placeholder: "Enter your College Registration Number",
  //   type: "number",
  // },
  // {
  //   label: "Registration Council",
  //   name: "registrationCouncil",
  //   placeholder: "Enter Registration Council",
  // },
  // {
  //   label: "Registration Year",
  //   name: "registrationYear",
  //   placeholder: "Enter your College Registration Year",
  //   type: "number",
  // },
  {
    label: "Description",
    name: "shortDescription",
    placeholder: "Write a short description about yourself.",
  },
  {
    label: "Identity Proof Type",
    name: "identityProofType",
    placeholder: "Select Proof Type",
    options: identityProofTypes,
  },
  {
    label: "Identity Proof Number",
    name: "identityProofNumber",
    placeholder: "Proof Number",
  },
  {
    label: "Upload Identity Proof",
    name: "identityProofFile",
    placeholder: "Upload Identity Proof",
    type: "file",
    col: "col-span-2",
  },
  {
    label: "Upload Qualification Proof",
    name: "qualificationProof",
    placeholder: "Upload Qualification Proof",
    type: "file",
    col: "col-span-2",
  },
  {
    label: "Upload Registration Proof",
    name: "registrationProofImage",
    placeholder: "Upload Registration Proof",
    type: "file",
    col: "col-span-2",
  },
];

type FormDataType = {
  customSpecialization?: string;
  [key: string]: any;
};

const DoctorProfileDetailsForm = () => {
  const navigate = useRouter();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    socialMediaLogin: "none",
    // alternateEmail: "",
    // password: "",
    mobile: "",
    gender: "",
    experienceYears: "",
    specialties: "",
    customSpecialization: "",
    qualificationDegree: "",
    qualificationCollege: "",
    identityProofType: "",
    identityProofNumber: "",
    identityProofFile: null,
    registrationProofImage: null,
    qualificationProof: null,
    // registrationNumber: "",
    // registrationCouncil: "",
    // registrationYear: "",
    country: "",
    city: "",
    shortDescription: "",
    other: "",
    qualificationYear: "",
    skill: "",
    weeklySchedule: initialWeeklySchedule,
  });

  // Multi-specialist
  const [isLoading, setIsLoading] = useState(false);
  const [fieldError, setFieldError] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const sotredUserData = localStorage.getItem("userData");
    if (sotredUserData) {
      const userData = JSON.parse(sotredUserData) as {
        username: string;
        email: string;
      };
      setFormData({
        ...formData,
        email: userData.email,
        name: userData.username,
      });
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, files, type } = e.target as HTMLInputElement;
    const formCopy = { ...formData };
    if (type === "file" && files) {
      console.log("name:", name, "files:", files);
      formCopy[name] = files;
    } else {
      formCopy[name] = value;
    }

    setFormData(formCopy);

    if (
      (name === "mobile" || name === "alternateNumber") &&
      value.length > 10
    ) {
      setFieldError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (step === 1) {
      setStep(2);
      return;
    }

    // Validate mobile and alternate number
    if (
      formData.mobile.length < 10 ||
      (formData.alternateNumber && formData.alternateNumber.length < 10)
    ) {
      toast.error("Please enter a valid number");
      return; // Prevent submission if validation fails
    }

    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      formDataToSend.append(
        key,
        value.length > 0 ? value : "some random value"
      );
    });

    // Append custom specialization if it exists
    if (formData.customSpecialization) {
      formDataToSend.append("specialties", formData.customSpecialization);
    }

    try {
      setIsLoading(true);
      const response = await axios.put(
        `${BASE_URL}/doctor/updateDoctor`, // Ensure this URL is correct
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the correct content type
          },
        }
      );

      navigate.push("/doctor/dashboard");
    } catch (err) {
      const errMsg = (err as { response: { data: { message: string } } })
        .response.data.message;

      toast.error(errMsg);
      setIsLoading(false);
    }
  };

  const handleErrorCheck = (name: string) => {
    if (
      (name === "mobile" || name === "alternateNumber") &&
      formData[name]?.length < 10
    ) {
      setFieldError((prev) => ({ ...prev, [name]: "Invalid Number" }));
      return;
    } else {
      setFieldError((prev) => ({ ...prev, [name]: "" }));
      return;
    }
  };

  const weeklyTimeChangeHandler = (e: WeeklyScheduleType) => {
    console.log("WeeklyScheduleType", e);
    const updatedWeeklySchedule: {
      [key: string]: { from: string; to: string }[];
    } = {};
    Object.keys(e).forEach((day) => {
      const value = e[day];
      updatedWeeklySchedule[`${day}`] = [
        { from: value.morning.start, to: value.morning.end },
        { from: value.evening.start, to: value.evening.end },
      ];
    });

    setFormData((prev) => ({ ...prev, weeklySchedule: updatedWeeklySchedule }));
  };

  return (
    <section className={`py-12 ${styles.section}`}>
      <div className="w-full mx-auto p-4 min-h-[82vh] max-w-6xl">
        <div className="bg-white/80 border border-gray-200 shadow-md rounded-lg p-6">
          <h2 className="font-bold mb-7 text-center">Complete Your Profile</h2>
          {step === 1 && (
            <form onSubmit={handleSubmit}>
              <div className="grid gap-5">
                {formFields.map((item, i) => (
                  <>
                    {item.options ? (
                      item.name === "specialties" ? (
                        <div key={i}>
                          <SelectDropdown
                            label={item.label}
                            options={item.options}
                            // containerClassName={item.col || ""}
                            onChange={handleChange}
                            name={item.name}
                            disabled={isLoading}
                            required
                            value={`${
                              formData[item.name as keyof typeof formData]
                            }`}
                          />

                          {formData.specialties === "Other" && (
                            <Input
                              placeholder={"Enter Custom Specialization"}
                              name={"customSpecialization"}
                              onChange={handleChange}
                              containerClassName="mt-2"
                              required
                              disabled={isLoading}
                            />
                          )}
                        </div>
                      ) : (
                        <SelectDropdown
                          key={i}
                          label={item.label}
                          options={item.options}
                          // containerClassName={item.col || ""}
                          onChange={handleChange}
                          name={item.name}
                          required
                          value={`${
                            formData[item.name as keyof typeof formData]
                          }`}
                        />
                      )
                    ) : (
                      <Input
                        key={i}
                        label={item.label}
                        value={
                          item.type === "file"
                            ? null
                            : formData[item.name as keyof typeof formData]
                        }
                        placeholder={item.placeholder}
                        disabled={item.disabled || isLoading}
                        required
                        name={item.name}
                        onChange={handleChange}
                        type={item.type}
                        minLength={item.minLength || 0}
                        onBlur={() => handleErrorCheck(item.name)}
                        error={fieldError[item.name]}
                      />
                    )}
                  </>
                ))}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`${
                  isLoading ? "text-transparent" : "text-white"
                } w-max relative flex justify-center items-center px-20 mx-auto mt-10 bg-[var(--primary-lightdark)] py-3 rounded-md hover:bg-[var(--primary-dark-color)] transition duration-300`}
              >
                Next
                {isLoading && (
                  <div className="absolute ">
                    <Loading size="30" />
                  </div>
                )}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit}>
              <WeeklySchedule
                onChange={(e) => {
                  weeklyTimeChangeHandler(e);
                }}
              />

              <button
                type="submit"
                disabled={isLoading}
                className={`${
                  isLoading ? "text-transparent" : "text-white"
                } w-max relative flex justify-center items-center px-20 mx-auto mt-10 bg-[var(--primary-lightdark)] py-3 rounded-md hover:bg-[var(--primary-dark-color)] transition duration-300`}
              >
                Save Profile Details
                {isLoading && (
                  <div className="absolute ">
                    <Loading size="30" />
                  </div>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default DoctorProfileDetailsForm;
