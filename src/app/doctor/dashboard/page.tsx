"use client";

import React from "react";
import styles from "@/styles/Dashbord.module.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Settings,
  MessageCircle,
  Calendar,
  Users,
  UserPlus,
  Monitor,
  Layout,
  PlusCircle,
  FileText,
  FileSpreadsheet,
  ClipboardPlus,
  ChartColumnBig,
} from "lucide-react";

import NextLink from "next/link";

import DashboardAppointmentCard from "@/components/App/DoctorComponents/DashboardAppointmentCard/DashboardAppointmentCard";
import LatestReportChart from "@/components/App/DoctorComponents/LatestReportChart/LatestReportChart";
import DiseaseReportChart from "@/components/App/DoctorComponents/DiseaseReportChart/DiseaseReportChart";
import DashboardCalendar from "@/components/App/DoctorComponents/DashboardCalendar/DashboardCalendar";
import Image from "next/image";
import dayjs from "dayjs";

// Sample data for the activity chart
const activityData = [
  { month: "JAN", consultations: 40, patients: 25 },
  { month: "FEB", consultations: 15, patients: 15 },
  { month: "MAR", consultations: 30, patients: 20 },
  { month: "APR", consultations: 25, patients: 10 },
  { month: "MAY", consultations: 35, patients: 15 },
  { month: "JUN", consultations: 20, patients: 25 },
  { month: "JUL", consultations: 45, patients: 20 },
];

const Sidebar = () => (
  <div
    className={`${styles.sidebar} text-black font-medium h-screen w-64 p-4 fixed z-40 left-0 top-0`}
  >
    <div className="mb-8">
      <NextLink style={{ display: "inline-block" }} href={"/"}>
        <h1 className="text-2xl font-bold">NSSPL</h1>
      </NextLink>

      {/* <NextLink href="/">
        <Image src={"/images/logo.png"} alt="logo" width={80} height={80} />
      </NextLink> */}
    </div>
    <nav>
      <SidebarLink icon={<Monitor />} text="Dashboard" active />
      <SidebarLink icon={<Layout />} text="Components" />
      <SidebarLink icon={<Calendar />} text="Appointments" />
      <SidebarLink icon={<Users />} text="Doctors" />
      <SidebarLink icon={<UserPlus />} text="Patients" />
      <SidebarLink icon={<MessageCircle />} text="Messages" notifications={3} />
      <SidebarLink icon={<Settings />} text="Settings" />
    </nav>
  </div>
);

const SidebarLink: React.FC<{
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  notifications?: number;
}> = ({ icon, text, active, notifications }) => (
  <div
    className={`flex items-center cursor-pointer p-3 rounded-lg mb-2 ${
      active
        ? "bg-[var(--primary-dark-color)] text-white"
        : "hover:bg-[var(--primary-lightdark)] hover:text-gray-100"
    }`}
  >
    <span className="mr-3">{icon}</span>
    <span>{text}</span>
    {notifications && (
      <span className="ml-auto bg-orange-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
        {notifications}
      </span>
    )}
  </div>
);

const ActionButton: React.FC<{ icon: React.ReactNode; text: string }> = ({
  icon,
  text,
}) => (
  <button className="flex items-center px-4 py-2 text-sm rounded-lg bg-[var(--primary-light)] hover:bg-[var(--primary-lightdark)] duration-200 text-black mr-4">
    {icon}
    <span className="ml-2 font-medium">{text}</span>
  </button>
);

const StatCard: React.FC<{
  number: string;
  details: string[];
  heading: string;
  description: string;
}> = ({ number, details, heading, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm">
    <h2 className="font-medium text-lg">{heading}</h2>
    <p className="text-xs text-gray-500  mb-3">{description}</p>
    <div className="flex items-center gap-x-3">
      <h2 className="text-6xl font-bold mb-2">{number}</h2>
      <div className="text-gray-600 text-sm max-w-[60%]">
        {details.map((item, i) => (
          <p key={i}>{item}</p>
        ))}
      </div>
    </div>
  </div>
);

const QuickAccessCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  count: string;
  background: string;
  textColor?: string;
}> = ({ icon, title, count, background, textColor }) => (
  <div
    className={`${background} p-6 rounded-lg cursor-pointer hover:shadow-lg hover:-translate-y-1 duration-300 ${
      textColor ? textColor : "text-white"
    }`}
  >
    <div className="flex justify-between items-center mb-8">
      {icon}
      <span className="text-sm bg-white bg-opacity-20 px-2 py-1 rounded">
        {count} NEW
      </span>
    </div>
    <h3 className="text-lg font-medium">{title}</h3>
  </div>
);

const PatientRow: React.FC<{
  name: string;
  specialty: string;
  image?: string;
}> = ({ name, specialty, image }) => (
  <div className="flex items-center justify-between p-3 hover:bg-gray-50">
    <div className="flex items-center">
      <Image
        src={image ? image : `/api/placeholder/40/40`}
        alt={name}
        width={40}
        height={40}
        className="w-10 h-10 rounded-full mr-3 object-cover"
      />
      <span>{name}</span>
    </div>
    <div className="flex items-center">
      <span className="text-purple-600 mr-4">{specialty}</span>
      <button className="text-gray-400">•••</button>
    </div>
  </div>
);

const patientRowData = [
  {
    name: "Olivia Wilson",
    specialty: "Cardiology",
    image: "/images/users/user-1.jpg",
  },
  {
    name: "Oliver Barnes",
    specialty: "Pathology",
    image: "/images/users/user-2.jpg",
  },
  {
    name: "Maya Cooper",
    specialty: "Gastroenterology",
    image: "/images/users/user-2.jpg",
  },
  {
    name: "Adam King",
    specialty: "Endocrinology",
    image: "/images/users/user-1.jpg",
  },
  {
    name: "Julia Henderson",
    specialty: "Orthodontics",
    image: "/images/users/user-1.jpg",
  },
  {
    name: "Sienna Butler",
    specialty: "Pediatrics",
    image: "/images/users/user-2.jpg",
  },
];

/*
<DashboardAppointmentCard
  image={
    "https://tools-api.webcrumbs.org/image-placeholder/90/90/avatars/1"
  }
  name="Patrick Alexander"
  email="email@website.com"
  treatment="Dermatology, Dr. Joshua A."
  location="54 Medical Center, Room 34"
  scheduleDate="2024-08-08"
  scheduleTime="10:00 - 10:30"
/>
*/

const appointmentCardData = [
  {
    image: "https://tools-api.webcrumbs.org/image-placeholder/90/90/avatars/1",
    name: "Patrick Alexander",
    email: "email@website.com",
    treatment: "Dermatology, Dr. Joshua A.",
    location: "54 Medical Center, Room 34",
    scheduleDate: "2024-08-08",
    scheduleTime: "10:00 - 10:30",
  },
  {
    image: "https://tools-api.webcrumbs.org/image-placeholder/90/90/avatars/2",
    name: "Julia Henderson",
    email: "email@123.com",
    treatment: "Dermatology, Dr. Joshua A.",
    location: "54 Medical Center, Room 34",
    scheduleDate: "2024-09-08",
    scheduleTime: "10:00 - 10:30",
  },
  {
    image: "https://tools-api.webcrumbs.org/image-placeholder/90/90/avatars/3",
    name: "Patrick Alexander",
    email: "email@website.com",
    treatment: "Dermatology, Dr. Joshua A.",
    location: "54 Medical Center, Room 34",
    scheduleDate: "2024-10-08",
    scheduleTime: "10:00 - 10:30",
  },
  // {
  //   image: "https://tools-api.webcrumbs.org/image-placeholder/90/90/avatars/4",
  //   name: "Patrick Alexander",
  //   email: "email@website.com",
  //   treatment: "Dermatology, Dr. Joshua A.",
  //   location: "54 Medical Center, Room 34",
  //   scheduleDate: "2024-11-08",
  //   scheduleTime: "10:00 - 10:30",
  // },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <div className="ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-medium mb-1">
              Good morning, Dr Roberts
            </h1>
            <p className="text-gray-600 text-sm">
              Here are your appointments today. You can set your visit
              preferences here.
            </p>
          </div>
          <div className="flex">
            <ActionButton
              // icon={<FileText className="w-4 h-4" />}
              icon={<ClipboardPlus size={20} />}
              text="Write a prescription"
            />
            <ActionButton
              // icon={<FileSpreadsheet className="w-4 h-4" />}
              icon={<ChartColumnBig size={20} />}
              text="Generate report"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <StatCard
            heading="Upcoming Appointments"
            number="12"
            details={["5 Upcoming", "7 Pending"]}
            // description="TODAY 11, Dec 2024"
            description={`TODAY ${dayjs().format("DD, MMM YYYY")}`}
          />
          <StatCard
            heading="New Patients"
            number="15"
            // details={["1 PREGNANCY", "10 DIABETES", "14 KIDS"]}
            details={[]}
            description="REGISTERED IN JANUARY"
          />
          <StatCard
            heading="Alert"
            number="48"
            details={[
              "New flue cases registered all over the states with potential longer number",
            ]}
            description="LAST MONTH"
          />
        </div>

        {/* Quick Access Grid */}
        <div className="grid grid-cols-6 gap-6 mb-8">
          <QuickAccessCard
            icon={<MessageCircle className="w-7 h-7" />}
            title="Active Conversations"
            count="3"
            background="bg-purple-600"
          />
          <QuickAccessCard
            icon={<FileSpreadsheet className="w-7 h-7" />}
            title="Laboratory Results"
            count="14"
            background="bg-cyan-400"
          />
          <QuickAccessCard
            icon={<Calendar className="w-7 h-7" />}
            title="Video Consultations"
            count="2"
            background="bg-[var(--primary-color)]"
          />
          <QuickAccessCard
            icon={<Users className="w-7 h-7" />}
            title="Important Patients"
            count="0"
            background="bg-white"
            textColor="#222"
          />
          <QuickAccessCard
            icon={<FileText className="w-7 h-7" />}
            title="Reports Archive"
            count="0"
            background="bg-white"
            textColor="#222"
          />
          <QuickAccessCard
            icon={<PlusCircle className="w-7 h-7" />}
            title="Payments"
            count="0"
            background="bg-white"
            textColor="#222"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Activity Chart */}
          <div className="col-span-2 bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-medium mb-4">Activity</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="consultations"
                    stroke="#00bcd4"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="patients"
                    stroke="#e91e63"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Patients */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-medium mb-4">Recent Patients</h3>
            <div className="space-y-2">
              {patientRowData.map((item, i) => (
                <PatientRow
                  key={i}
                  name={item.name}
                  specialty={item.specialty}
                  image={item.image}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Appointments */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h3 className="text-lg font-medium mb-4">Upcoming Appointments</h3>
          <div className="space-x-4 flex overflow-x-auto">
            {appointmentCardData.map((item, i) => (
              <DashboardAppointmentCard
                key={i}
                image={item.image}
                name={item.name}
                email={item.email}
                treatment={item.email}
                location={item.location}
                scheduleDate={item.scheduleDate}
                scheduleTime={item.scheduleTime}
              />
            ))}
          </div>
        </div>

        {/* charts */}
        <div className="flex space-x-6" id="dashboardBottomCharts">
          <div className="bg-white p-5 rounded-md shadow-sm mb-8 w-full">
            <h3 className="text-lg font-medium mb-4">Latest Reports</h3>
            <LatestReportChart />
          </div>

          <div className="bg-white p-5 rounded-md shadow-sm mb-8 w-full">
            <h3 className="text-lg font-medium mb-4">Diseases Report</h3>
            <DiseaseReportChart />
          </div>

          <div className="bg-white p-5 rounded-md shadow-sm mb-8 w-full">
            <h3 className="text-lg font-medium mb-4">Calendar</h3>
            <DashboardCalendar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
