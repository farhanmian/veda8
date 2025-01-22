import React from "react";

const ButtonWhite: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
}> = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      id="buttonWhite"
      className="bg-white border border-gray-100 hover:border-[var(--primary-color)] text-[var(--primary-color)] font-medium rounded-2xl px-5 py-1.5 text-sm hover:bg-[var(--primary-color)] hover:text-white duration-200 ]"
    >
      {children}
    </button>
  );
};

export default ButtonWhite;
