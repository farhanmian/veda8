"use client";
import WeeklySchedule from "@/components/App/DoctorComponents/WeeklySchedule/WeeklySchedule";
import Loading from "@/components/partials/Loading";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const route = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState<null | {
    username: string;
    email: string;
  }>();

  useEffect(() => {
    const userData = async () => {
      setIsLoading(false);
      const storedData = localStorage.getItem("userData");
      if (storedData) {
        const user = JSON.parse(storedData) as {
          username: string;
          email: string;
        };
        setUserData(user);
        route.push("/doctor/dashboard");
      }
      setIsLoading(false);
    };
    userData();
  }, []);

  return (
    <>
      <header className="" id="homeHeader">
        <div
          id="homeHeaderImg"
          className="w-full fixed h-screen top-0 -z-10"
        ></div>
        <div className="innerContainer flex items-center min-h-[85vh] justify-between gap-x-10">
          {/* <Image
            src={"/images/home-page.png"}
            alt="home header"
            width={2000}
            height={2000}
            className="w-full"
          /> */}

          <div className="max-w-xl w-full">
            <h1 className="text-5xl font-bold text-[var(--primary-color)] mb-2">
              Creative medical UI Kit
            </h1>
            <h1 className="text-5xl mb-5 font-light">
              for powerful applications
            </h1>

            <p className="text-base text-gray-500 font-light">
              Using the latest web technologies, HTML, CSS, Javascript, with
              Sass and Gulp file included, this layout can be a strong starting
              point in creating your product design, landing page and
              administration dashboard.
            </p>
          </div>

          <Image
            src={"/images/header-img.png"}
            alt="header img"
            width={800}
            height={800}
            className="max-w-2xl w-1/2"
          />
        </div>
      </header>
    </>
  );
}
