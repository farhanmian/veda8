"use client";
import { useEffect, useState } from "react";

import SignUp from "./SignupForm";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import { BASE_URL } from "@/utils/constant";
import { toast } from "react-toastify";
import Loading from "@/components/partials/Loading";

const LoginForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [eyesToggle, setEyesToggle] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("signUp");
  const [activeForm, setActiveForm] = useState("signUp");
  const [userSignup, setUserSignup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const clearForm = () => {
    setEmail("");
    setUsername("");
    setPassword("");
  };

  useEffect(() => {
    clearForm();
  }, [activeTab]);

  const updateActiveTabHandler = () => {
    if (activeTab === "signIn") {
      setActiveTab("signUp");
      setTimeout(() => {
        setActiveForm("signUp");
      }, 100);
    } else {
      setActiveTab("signIn");
      setTimeout(() => {
        setActiveForm("signIn");
      }, 100);
    }
  };

  const handleUserSignin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      const url = userSignup
        ? `${BASE_URL}/patient/registerPatient`
        : `${BASE_URL}/patient/loginPatient`;

      const body: {
        email: string;
        password: string;
        name?: string;
        socialMediaLogin?: string;
      } = {
        email: email,
        password: password,
      };

      if (userSignup) {
        body["name"] = username;
        body["socialMediaLogin"] = "none";
      }

      const response = await axios.post(url, body);
      console.log("register response", response.data);

      if (userSignup) {
        toast.success("Patient registered successfully! Please login");
        setUserSignup(false);
      } else {
        toast.success("Logged in successfully!");
        const saveData = { email: email, username: response.data.data.name };
        console.log("save data", saveData);
        localStorage.setItem("patientData", JSON.stringify(saveData));
        if (response.data.data.qualificationDegree) {
          router.push("/patient/dashboard");
        } else {
          router.push("/patient/profile");
        }
        // onClose();
      }
      clearForm();

      // router.push("/doctor/dashboard");
    } catch (err) {
      const message = (err as { response: { data: { message: string } } })
        .response.data.message as string;
      toast.error(message);
      console.log("login err", err);
    } finally {
      setIsLoading(false);
    }

    // onClose();
    // router.push("/doctor/profile");
  };

  return (
    <>
      <div
        id="formContainer"
        className="w-full fixed z-50 top-0 left-0 m-auto h-[100dvh] flex  justify-center items-center col-span-3"
      >
        <div
          onClick={onClose}
          className="absolute w-full h-full top-0 left-0 bg-black/80"
        />

        <div className="max-w-7xl w-full h-[70%] shadow-2xl rounded-xl overflow-hidden relative flex bg-white">
          <div
            className={`flex-1 h-full w-1/2 absolute top-0 transition-all duration-300 ${
              activeTab === "signUp" ? "left-1/2" : "left-0"
            }`}
          >
            <>
              {activeForm === "signUp" ? (
                <SignUp onClose={onClose} />
              ) : (
                <form
                  onSubmit={handleUserSignin}
                  className={`flex items-center justify-center flex-col w-full h-full px-20  text-center`}
                >
                  <h2 className="font-extrabold mb-8 text-3xl text-black">
                    User <br /> {userSignup ? "Sign Up" : "Login"}
                  </h2>

                  {userSignup && (
                    <input
                      type="username"
                      placeholder="Username"
                      value={username}
                      className="bg-gray-200 text-sm border-none px-2 py-3 my-3 w-full"
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  )}

                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    className="bg-gray-200 text-sm border-none px-2 py-3 my-3 w-full"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <div className="w-full relative">
                    <input
                      type={eyesToggle ? "text" : "password"}
                      placeholder="Password"
                      value={password}
                      className="bg-gray-200 text-sm border-none px-2 py-3 my-3 w-full"
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <Image
                      src={
                        eyesToggle
                          ? "/images/showEyes.svg"
                          : "/images/hideEyes.svg"
                      }
                      width={24}
                      height={24}
                      alt=""
                      className="absoluteCenter right-1 w-6 cursor-pointer"
                      onClick={() => setEyesToggle((s) => !s)}
                    />
                  </div>
                  <a
                    onClick={() => {
                      setUserSignup(!userSignup);
                    }}
                    className="cursor-pointer text-left mr-auto text-sm hover:underline"
                  >
                    {userSignup
                      ? "Already have an account? Signin"
                      : "Don't have an account? Signup"}
                  </a>
                  {/* <button className="border rounded-full bg-[var(--primary-color)]  text-white font-bold text_sm uppercase px-14 py-4 tracking-wide transition-ease-in duration-100 hover:scale-[97%]  mt-8">
                    Sign IN
                  </button> */}

                  <button
                    disabled={isLoading}
                    className={`${
                      isLoading
                        ? "text-transparent pointer-events-none"
                        : "text-white"
                    } border relative flex justify-center items-center rounded-full bg-[var(--primary-color)]  font-bold text_sm uppercase px-14 py-4 tracking-wide transition-ease-in duration-100 hover:scale-[97%]  mt-8`}
                  >
                    Sign up
                    {isLoading && (
                      <div className="absolute ">
                        <Loading size="30" />
                      </div>
                    )}
                  </button>
                </form>
              )}
            </>
          </div>

          <div
            className={`flex-1 h-full flex items-center justify-center flex-col bg-[var(--primary-color)] absolute w-1/2 transition-all duration-300 top-0 ${
              activeTab === "signIn" ? "left-1/2" : "left-0"
            }`}
          >
            <h2 className="font-extrabold mb-8 text-3xl text-white">
              {activeForm === "signUp"
                ? "Are you a User?"
                : "Are you a Doctor?"}
            </h2>
            {/* <h4 className="text-white my-10">Register your company</h4> */}
            <button
              onClick={updateActiveTabHandler}
              className="border rounded-full bg-transparent  text-[var(--primary-color)] bg-white font-bold text_sm uppercase px-14 py-3 tracking-wide transition-ease-in duration-200 shadow-md hover:shadow-lg active:shadow-sm mt-8"
            >
              {activeForm === "signUp" ? "User" : "Doctor"} Sign Up
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
