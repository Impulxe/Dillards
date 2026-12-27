"use client";

import React from "react";

const MainLogo = () => {
  return (
    <div
      className="mt-4 mb-8 w-full flex justify-center cursor-pointer"
      onClick={() => window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: "https://gloffers.com" } }, "*")}
    >
      <img
        src="/dillardslogo.png"
        alt="Dillard's Logo"
        className="h-20 sm:h-24 w-auto object-contain transition-all duration-700 hover:brightness-110"
      />
    </div>
  );
};

export default MainLogo;