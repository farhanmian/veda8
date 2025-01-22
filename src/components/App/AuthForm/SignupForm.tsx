"use client";

import Loading from "@/components/partials/Loading";
import { BASE_URL } from "@/utils/constant";
import axios from "axios";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
export const ValidateExpressions = {
  email:
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  mobile: /^[0-9]{10}$/,
  gst: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
};

const SignupForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const router = useRouter();
  const pathname = usePathname();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [eyesToggle, setEyesToggle] = useState(false);
  const [doctorSignup, setDoctorSignup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const clearForm = () => {
    setEmail("");
    setUsername("");
    setPassword("");
  };

  useEffect(() => {
    // if (pathname !== "");
  }, [pathname]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      const url = doctorSignup
        ? `${BASE_URL}/doctor/registerDoctor`
        : `${BASE_URL}/doctor/loginDoctor`;

      const body: {
        email: string;
        password: string;
        name?: string;
        socialMediaLogin?: string;
      } = {
        email: email,
        password: password,
      };

      if (doctorSignup) {
        body["name"] = username;
        body["socialMediaLogin"] = "none";
      }

      const response = await axios.post(url, body);
      console.log("register response", response.data);

      if (doctorSignup) {
        toast.success("User registered successfully! Please login");
        setDoctorSignup(false);
      } else {
        toast.success("Logged in successfully!");
        const saveData = { email: email, username: response.data.data.name };
        console.log("save data", saveData);
        localStorage.setItem("userData", JSON.stringify(saveData));
        if (response.data.data.qualificationDegree) {
          router.push("/doctor/dashboard");
        } else {
          router.push("/doctor/profile");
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
  };

  return (
    <>
      <form
        onSubmit={handleSignup}
        className="flex items-center justify-center flex-col h-full px-20  text-center"
        // onSubmit={handleSubmit}
      >
        <h2 className="font-extrabold mb-8 text-3xl text-black">
          Doctor <br />
          {doctorSignup ? "Signup" : "Login"}
        </h2>
        {doctorSignup && (
          <input
            disabled={isLoading}
            type="username"
            placeholder="Username"
            value={username}
            className="bg-gray-200 text-sm border-none px-2 py-3 my-3 w-full"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        )}

        <input
          disabled={isLoading}
          type="email"
          placeholder="Email"
          value={email}
          className="bg-gray-200 text-sm border-none px-2 py-3 my-3 w-full"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="w-full relative">
          <input
            disabled={isLoading}
            type={eyesToggle ? "text" : "password"}
            placeholder="Password"
            value={password}
            className="bg-gray-200 text-sm border-none px-2 py-3 my-3 w-full"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Image
            src={eyesToggle ? "/images/showEyes.svg" : "/images/hideEyes.svg"}
            alt=""
            className="absoluteCenter right-1 w-6 cursor-pointer"
            onClick={() => setEyesToggle((s) => !s)}
            width={24}
            height={24}
          />
        </div>

        <a
          onClick={() => {
            setDoctorSignup(!doctorSignup);
          }}
          className="cursor-pointer text-left mr-auto text-sm hover:underline"
        >
          {doctorSignup
            ? "Already have an account? Signin"
            : "Don't have an account? Signup"}
        </a>

        <button
          disabled={isLoading}
          className={`${
            isLoading ? "text-transparent pointer-events-none" : "text-white"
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
      {/* </div> */}
      {/* </div>
      </div> */}
    </>
  );
};

export default SignupForm;
