"use client";

import ButtonWhite from "@/components/partials/ButtonWhite";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import LoginForm from "../AuthForm/LoginForm";
import { usePathname, useRouter } from "next/navigation";
import NextLink from "next/link";
import {
  ArrowDown,
  Bell,
  Calendar,
  ChartColumnBig,
  ChevronDown,
  ClipboardPlus,
  Layers,
} from "lucide-react";
import { Nav as RsuiteNav } from "rsuite";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loading from "@/components/partials/Loading";

const navLinks = [
  { text: "Home", link: "/" },
  { text: "Dashboard", link: "/doctor/dashboard" },
  { text: "Features", link: "/" },
  { text: "Pricing", link: "/" },
];

const navBtns = [
  // {
  //   text: "Make an appointment",
  //   icon: <Calendar size={20} />,
  // },
  {
    text: "Write a prescription",
    icon: <ClipboardPlus size={20} />,
  },
  {
    text: "Generate report",
    icon: <ChartColumnBig size={20} />,
  },
];

const loggedInNavBtns = [
  {
    icon: <Layers />,
  },
  {
    icon: <Bell />,
  },
];

let isInitial = true;

const Nav = () => {
  const router = useRouter();
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const [userData, setUserData] = useState<null | {
    username: string;
    email: string;
  }>();
  const [showUserOptions, setShowUserOptions] = useState(false);
  const userOptionsRef = useRef<HTMLDivElement | null>(null);

  // if pathname changes, close signup form
  useEffect(() => {
    if (isInitial) {
      isInitial = false;
      return;
    }
    setShowLoginForm(false);
  }, [pathname]);

  // checking if the user is logged in
  useEffect(() => {
    const userData = async () => {
      setIsLoading(true);
      const storedData = localStorage.getItem("userData");
      if (storedData) {
        const user = JSON.parse(storedData) as {
          username: string;
          email: string;
        };
        setUserData(user);
      } else {
        // router.push("/"); // commenting out for now
      }
      setTimeout(() => {
        setIsLoading(false);
      }, 300);
    };
    userData();
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userOptionsRef.current &&
        !userOptionsRef.current.contains(event.target as Node)
      ) {
        setShowUserOptions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("userData");
    setUserData(null);
    toast.success("Logged out successfully!");
    router.push("/");
  };

  const dontShowLogo = ["/doctor/dashboard"];
  const hasSidebar = ["/doctor/dashboard"];
  const profilePath = "/doctor/profile";

  console.log("pathname", pathname);

  return isLoading ? (
    <div className="fixed top-0 left-0 w-full h-full bg-white flex justify-center items-center z-50">
      <Loading size="80" color="#ee9ca7" />
    </div>
  ) : (
    <>
      <ToastContainer />

      {pathname !== "/" && <div className="pt-20" />}
      {!isLoading && !userData && (
        <nav
          className={`w-full px-3 ${
            pathname === "/"
              ? ""
              : "bg-white fixed z-30 top-0 drop-shadow-sm border-b border-b-gray-200"
          }`}
        >
          <div
            className={`${
              dontShowLogo.includes(pathname) ? "px-8" : "innerContainer"
            } flex justify-between items-center py-2`}
          >
            {dontShowLogo.includes(pathname) ? (
              <div />
            ) : (
              <Link href="/">
                <Image
                  src={"/images/logo.png"}
                  alt="logo"
                  width={80}
                  height={80}
                />
              </Link>
            )}
            <div className="flex items-center gap-10">
              {navLinks.map((link, i) => (
                <NextLink
                  href={link.link}
                  key={i}
                  className="uppercase text-[#3a3e48] font-medium text-sm py-6 cursor-pointer hover:text-[var(--primary-color)] duration-200"
                >
                  {link.text}
                </NextLink>
              ))}

              <ButtonWhite onClick={() => setShowLoginForm(true)}>
                GET STARTED
              </ButtonWhite>
            </div>
          </div>
        </nav>
      )}

      {!isLoading && userData && (
        <nav
          className={`${
            hasSidebar.includes(pathname) ? "pl-64" : ""
          } fixed top-0 right-0 bg-white z-30 w-full`}
        >
          <div className="py-4 px-8 flex items-center justify-between drop-shadow-sm border-b border-b-gray-200">
            {pathname !== profilePath && (
              <div className="flex items-center gap-x-4">
                {/* {navBtns.map((item, i) => (
                  <button
                    key={i}
                    className="px-4 py-2 rounded-3xl duration-200 hover:bg-[var(--primary-lightdark)] flex items-center gap-x-1 bg-[var(--primary-light)] cursor-pointer"
                  >
                    {item.icon}
                    {item.text}
                  </button>
                ))} */}
              </div>
            )}

            <div className="flex ml-auto">
              {loggedInNavBtns.map((item, i) => (
                <button
                  key={i}
                  className="cursor-pointer text-red-500 w-10 h-10"
                >
                  {item.icon}
                </button>
              ))}
            </div>

            <div ref={userOptionsRef} className="relative ml-4">
              <div
                onClick={() => {
                  setShowUserOptions(!showUserOptions);
                }}
                className="flex items-center cursor-pointer text-sm font-normal capitalize"
              >
                <Image
                  src={"/images/users/user-1.jpg"}
                  width={100}
                  height={100}
                  alt="userImg"
                  className="rounded-full w-11 h-11 overflow-hidden mr-2 object-cover"
                />
                <p>{userData.username}</p>
                <ChevronDown
                  size={16}
                  className={`ml-1 mt-0.5 duration-200 ${
                    showUserOptions ? "-rotate-180" : ""
                  }`}
                />
              </div>

              <div
                className={`absolute top-[120%] right-0 px-3 py-2 bg-white shadow-md duration-200 rounded-lg flex flex-col gap-y-2 w-40 ${
                  showUserOptions
                    ? "opacity-100 visible"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                <button
                  onClick={logoutHandler}
                  className="px-4 py-2 border border-red-500 hover:bg-red-500 hover:text-white duration-200 rounded-full"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}

      {showLoginForm && <LoginForm onClose={() => setShowLoginForm(false)} />}
    </>
  );
};

export default Nav;
