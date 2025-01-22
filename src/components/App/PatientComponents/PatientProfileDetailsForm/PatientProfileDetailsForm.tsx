"use client";

import { Input } from "@/components/partials/Input";
import SelectDropdown from "@/components/partials/SelectDropdown";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import styles from "./PatientProfileDetailsForm.module.css";
import axios from "axios";
import { BASE_URL } from "@/utils/constant";
import { toast } from "react-toastify";
import Loading from "@/components/partials/Loading";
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
  {
    label: "Height",
    name: "height",
    placeholder: "Enter your height in inches",
    type: "number",
  },
  {
    label: "Weight",
    name: "weight",
    placeholder: "Enter your weight in kg",
    type: "number",
  },
  {
    label: "Age",
    name: "age",
    placeholder: "Enter your age",
    type: "number",
  },
  {
    label: "Gender",
    name: "gender",
    placeholder: "Select Gender",
    options: ["Male", "Female", "Other"],
  },
  {
    label: "Facility Looking For",
    name: "facilityLooking",
    placeholder: "What facility are you looking for?",
  },
  {
    label: "Date of Birth",
    name: "dateOfBirth",
    placeholder: "Enter your date of birth",
    type: "date",
  },
  {
    label: "Blood Group",
    name: "bloodGroup",
    placeholder: "Enter your blood group",
  },
  {
    label: "Marital Status",
    name: "maritalStatus",
    placeholder: "Select Marital Status",
    options: ["Single", "Married"],
  },
  {
    label: "Emergency Contact Name",
    name: "emergencyContact.name",
    placeholder: "Enter emergency contact name",
  },
  {
    label: "Emergency Contact Relation",
    name: "emergencyContact.relation",
    placeholder: "Enter relation to emergency contact",
  },
  {
    label: "Emergency Contact Number",
    name: "emergencyContact.contactNumber",
    placeholder: "Enter emergency contact number",
    type: "number",
  },
  {
    label: "Location",
    name: "location",
    placeholder: "Enter your location",
  },
  {
    label: "Allergies",
    name: "allergies",
    placeholder: "List any allergies",
  },
  {
    label: "Current Medication",
    name: "currentMedication",
    placeholder: "List current medications",
  },
  {
    label: "Past Medication",
    name: "pastMedication",
    placeholder: "List past medications",
  },
  {
    label: "Chronic Diseases",
    name: "chronicDiseases",
    placeholder: "List any chronic diseases",
  },
  {
    label: "Injuries",
    name: "injuries",
    placeholder: "List any injuries",
  },
  {
    label: "Surgeries",
    name: "surgeries",
    placeholder: "List any surgeries",
  },
  {
    label: "Smoking Habits",
    name: "smokingHabits",
    placeholder: "Describe smoking habits",
  },
  {
    label: "Alcohol Consumption",
    name: "alcoholConsumption",
    placeholder: "Describe alcohol consumption",
  },
  {
    label: "Activity Level",
    name: "activityLevel",
    placeholder: "Describe activity level",
  },
  {
    label: "Food Preference",
    name: "foodPreference",
    placeholder: "Describe food preference",
  },
  {
    label: "Occupation",
    name: "occupation",
    placeholder: "Enter your occupation",
  },
];

type FormDataType = {
  customSpecialization?: string;
  [key: string]: any;
};

const PatientProfileDetailsForm = () => {
  const navigate = useRouter();

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    socialMediaLogin: "none",
    mobile: "",
    height: "",
    weight: "",
    age: "",
    gender: "",
    medicalDisease: "",
    facilityLooking: "",
    dateOfBirth: "",
    bloodGroup: "",
    maritalStatus: "",
    emergencyContact: {
      name: "",
      relation: "",
      contactNumber: "",
    },
    location: "",
    allergies: "",
    currentMedication: "",
    pastMedication: "",
    chronicDiseases: "",
    injuries: "",
    surgeries: "",
    smokingHabits: "",
    alcoholConsumption: "",
    activityLevel: "",
    foodPreference: "",
    occupation: "",
  });

  // Multi-specialist
  const [isLoading, setIsLoading] = useState(false);
  const [fieldError, setFieldError] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const sotredUserData = localStorage.getItem("patientData");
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
        `${BASE_URL}/patient/updatePatient`, // Ensure this URL is correct
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the correct content type
          },
        }
      );

      console.log("update patient response", response);

      // navigate.push("/doctor/dashboard");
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

  return (
    <section className={`py-12 ${styles.section}`}>
      <div className="w-full mx-auto p-4 min-h-[82vh] max-w-6xl">
        <div className="bg-white/80 border border-gray-200 shadow-md rounded-lg p-6">
          <h2 className="font-bold mb-7 text-center">Complete Your Profile</h2>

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
                      min={item.name === "height" ? undefined : 0}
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
        </div>
      </div>
    </section>
  );
};

export default PatientProfileDetailsForm;
