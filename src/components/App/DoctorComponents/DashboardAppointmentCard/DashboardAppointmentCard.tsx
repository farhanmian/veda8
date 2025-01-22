import React from "react";
import "./DashboardAppointmentCard.css";
import Image, { StaticImageData } from "next/image";
import dayjs from "dayjs";

/* Don't forget to download the CSS file too 
OR remove the following line if you're already using Tailwind */

type Props = {
  image: string | StaticImageData;
  name: string;
  email: string;
  treatment: string;
  location: string;
  scheduleDate: string;
  scheduleTime: string;
  remainingTime?: string;
};

const DashboardAppointmentCard: React.FC<Props> = (props) => {
  return (
    <div id="webcrumbs">
      <div className="w-[320px] bg-gradient-to-b from-[var(--primary-color)] to-[var(--primary-dark-color)] text-white rounded-lg shadow-lg p-6 relative">
        {" "}
        <div className="absolute top-2 right-2 bg-pink-500 text-xs text-white font-semibold px-3 py-1 rounded-full">
          0h 00 m 00 s
        </div>
        <div className="flex flex-col items-center text-center">
          <Image
            src={props.image}
            alt="Profile"
            width={90}
            height={90}
            className="w-[90px] h-[90px] rounded-full object-cover border-4 border-white"
          />
          <h2 className="text-lg font-title font-semibold mt-4">
            {props.name}
          </h2>
          <p className="text-sm text-neutral-200">{props.email}</p>
        </div>
        <div className="mt-5 text-sm">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-[20px] text-purple-200">
              medical_information
            </span>
            <div>{props.treatment}</div>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-[20px] text-purple-200">
              location_on
            </span>
            <div>{props.location}</div>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-[20px] text-purple-200">
              calendar_today
            </span>
            <div>{dayjs(props.scheduleDate).format("dddd, MMMM DD, YYYY")}</div>
            {/* Tuesday, February 09, 2019 */}
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[20px] text-purple-200">
              schedule
            </span>
            <div>{props.scheduleTime}</div>
          </div>
        </div>
        <div className="mt-6 flex gap-4">
          <button className="flex-1 bg-white text-purple-600 font-medium text-sm py-2 px-4 rounded-md flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">check</span>
            <span className="ml-2">Confirm</span>
          </button>
          <button className="flex-1 bg-white text-red-500 font-medium text-sm py-2 px-4 rounded-md flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">close</span>
            <span className="ml-2">Cancel</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardAppointmentCard;
