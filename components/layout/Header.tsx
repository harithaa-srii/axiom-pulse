"use client";

import React from "react";
import { FiChevronDown, FiStar, FiBell, FiVolume2 } from "react-icons/fi";
import { RiSearch2Line } from "react-icons/ri";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-950 border-b border-gray-800 z-50 h-16 text-[#fcfcfc]">
      <div className="h-full px-6 py-3 flex items-center justify-between gap-8">
        {/* Left Side - Logo and Navigation */}
        <div className="flex items-center gap-8 flex-1">
          {/* Logo */}{" "}
          <div className="flex flex-row items-center flex-shrink-0">
            {" "}
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[36px] h-[36px] sm:w-[36px] sm:h-[36px] text-[#fcfcfc]"
            >
              {" "}
              <g clipPath="url(#clip0_88_28967)">
                {" "}
                <path
                  d="M24.1384 17.3876H11.8623L18.0001 7.00012L24.1384 17.3876Z"
                  fill="currentColor"
                ></path>{" "}
                <path
                  d="M31 29.0003L5 29.0003L9.96764 20.5933L26.0324 20.5933L31 29.0003Z"
                  fill="currentColor"
                ></path>{" "}
              </g>{" "}
              <defs>
                {" "}
                <clipPath id="clip0_88_28967">
                  {" "}
                  <rect
                    width="26"
                    height="22"
                    fill="white"
                    transform="translate(5 7)"
                  ></rect>{" "}
                </clipPath>{" "}
              </defs>{" "}
            </svg>{" "}
            <svg
              width="102"
              height="21"
              viewBox="0 0 103 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="max-w-[102px] hidden 2xl:block text-[#fcfcfc] ml-2"
            >
              {" "}
              <path
                d="M56.1914 18.3745V1.33447H59.7434L64.8074 15.3265L69.8714 1.33447H73.4234V18.3745H70.8314V5.89447L66.2474 18.3505H63.3674L58.7834 5.89447V18.3745H56.1914Z"
                fill="currentColor"
              ></path>{" "}
              <path
                d="M45.9362 18.7584C40.9922 18.7584 37.9922 15.3984 37.9922 9.87844C37.9922 4.35844 40.9922 0.950439 45.9362 0.950439C50.9282 0.950439 53.9042 4.35844 53.9042 9.87844C53.9042 15.3984 50.9282 18.7584 45.9362 18.7584ZM45.9362 16.3824C49.2482 16.3824 51.2162 13.9824 51.2162 9.87844C51.2162 5.77444 49.2482 3.32644 45.9362 3.32644C42.6482 3.32644 40.6802 5.77444 40.6802 9.87844C40.6802 13.9824 42.6482 16.3824 45.9362 16.3824Z"
                fill="currentColor"
              ></path>{" "}
              <path
                d="M33.1055 18.3745V1.33447H35.6975V18.3745H33.1055Z"
                fill="currentColor"
              ></path>{" "}
              <path
                d="M16.9023 18.3745L22.5663 9.83047L16.9503 1.33447H19.9983L24.1983 7.81447L28.3263 1.33447H31.3503L25.7343 9.78247L31.4223 18.3745H28.3743L24.1503 11.7985L19.9263 18.3745H16.9023Z"
                fill="currentColor"
              ></path>{" "}
              <path
                d="M0.980469 18.3745L7.12447 1.33447H10.4125L16.5565 18.3745H13.7965L12.2365 13.9345H5.27647L3.74047 18.3745H0.980469ZM6.09247 11.5825H11.4445L8.75647 3.80647L6.09247 11.5825Z"
                fill="currentColor"
              ></path>{" "}
              <path
                d="M99.2929 18.6624C97.0311 18.6624 95.5703 16.9661 95.5703 14.3116C95.5703 11.6571 97.0311 9.96069 99.2929 9.96069C101.539 9.96069 103 11.6571 103 14.3116C103 16.9661 101.539 18.6624 99.2929 18.6624ZM99.2929 17.6729C100.926 17.6729 101.916 16.4006 101.916 14.3116C101.916 12.2225 100.926 10.9502 99.2929 10.9502C97.6437 10.9502 96.6541 12.2225 96.6541 14.3116C96.6541 16.4006 97.6437 17.6729 99.2929 17.6729Z"
                fill="currentColor"
              ></path>{" "}
              <path
                d="M90.9961 18.4742V10.1494H91.8914L91.9385 11.7987C92.2684 10.6835 92.9438 10.1494 94.0276 10.1494H94.7501V11.1547H93.9962C92.7396 11.1547 92.0328 12.0186 92.0328 13.4008V18.4742H90.9961Z"
                fill="currentColor"
              ></path>{" "}
              <path
                d="M81.2461 18.4741V7.32202H85.1572C87.6075 7.32202 89.0525 8.57859 89.0525 10.6519C89.0525 12.7253 87.6075 13.9818 85.1572 13.9818H82.3142V18.4741H81.2461ZM82.3142 12.9452H85.1572C86.9792 12.9452 87.9216 12.1441 87.9216 10.6519C87.9216 9.14405 86.9792 8.35869 85.1572 8.35869H82.3142V12.9452Z"
                fill="currentColor"
              ></path>{" "}
            </svg>{" "}
          </div>
          {/* Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-4">
            <a className="text-[14px] font-medium text-[#fcfcfc] hover:bg-[#1e2a5c] hover:text-[#526FFF] px-3 py-1.5 rounded transition-colors">
              Discover
            </a>
            <a className="text-[14px] font-medium text-[#526FFF]">Pulse</a>
            <a className="text-[14px] font-medium text-[#fcfcfc] hover:bg-[#1e2a5c] hover:text-[#526FFF] px-3 py-1.5 rounded transition-colors">
              Trackers
            </a>
            <a className="text-[14px] font-medium text-[#fcfcfc] hover:bg-[#1e2a5c] hover:text-[#526FFF] px-3 py-1.5 rounded transition-colors">
              Perpetuals
            </a>
            <a className="text-[14px] font-medium text-[#fcfcfc] hover:bg-[#1e2a5c] hover:text-[#526FFF] px-3 py-1.5 rounded transition-colors">
              Yield
            </a>
            <a className="text-[14px] font-medium text-[#fcfcfc] hover:bg-[#1e2a5c] hover:text-[#526FFF] px-3 py-1.5 rounded transition-colors">
              Vision
            </a>
            <a className="text-[14px] font-medium text-[#fcfcfc] hover:bg-[#1e2a5c] hover:text-[#526FFF] px-3 py-1.5 rounded transition-colors">
              Portfolio
            </a>
            <a className="text-[14px] font-medium text-[#fcfcfc] hover:bg-[#1e2a5c] hover:text-[#526FFF] px-3 py-1.5 rounded transition-colors">
              Rewards
            </a>
          </nav>
        </div>

        {/* Center - Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <button
              type="button"
              className="hidden sm:flex flex-shrink-0 whitespace-nowrap border-[#2f363e] border-[1px]
              flex-row h-[32px] sm:px-[2px] md:px-[2px] lg:px-[2px]
              2xl:pl-[3px] 2xl:pr-[2px] gap-[6px]
              justify-center items-center rounded-full
              hover:bg-[rgba(82,111,255,0.15)] transition-colors duration-125 w-full"
            >
              <RiSearch2Line className="text-[18px] text-[#fcfcfc]" />
              <span className="text-[12px] text-[#999] font-medium hidden 2xl:block">
                Search by token or CA...
              </span>
              <div className="hidden 2xl:block border-[#2f363e] border-[1px] text-[12px] h-[20px] px-[6px] rounded-full">
                /
              </div>
            </button>
          </div>
        </div>

        {/* Right Side - Controls */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Network Selector */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 border border-gray-800 rounded-full text-xs text-[#fcfcfc] hover:border-gray-700 transition-colors">
              <img src="/icons/sol-fill.svg" className="w-4 h-4" />
              <span className="font-medium">SOL</span>
              <FiChevronDown size={12} />
            </button>
            {/* Dropdown Menu */}
            <div
              className="absolute right-0 top-full mt-1 rounded-xl bg-[#05060b] border border-gray-800 shadow-xl z-50
  opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-150"
            >
              <div className="p-1 flex flex-col gap-[4px] min-w-[152px]">
                {/* Selected Solana */}
                <button
                  type="button"
                  className="relative w-full px-[12px] h-[40px] text-left text-[14px]
      rounded-[4px] transition-all duration-150 active:scale-[0.98]
      bg-[rgba(82,111,255,0.16)] text-gray-100 hover:bg-[rgba(82,111,255,0.24)]"
                >
                  <div className="flex items-center gap-2">
                    <img src="/icons/sol-fill.svg" width={18} height={18} />
                    <span className="font-medium text-gray-50">Solana</span>
                  </div>
                </button>

                {/* BNB */}
                <button
                  type="button"
                  className="relative w-full px-[12px] h-[40px] text-left text-[14px]
      rounded-[4px] transition-all duration-150 active:scale-[0.98]
      text-gray-400 hover:bg-gray-800"
                >
                  <div className="flex items-center gap-2">
                    <img src="/icons/bnb-fill.svg" width={18} height={18} />
                    <span className="font-medium text-gray-300">BNB</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Deposit Button */}
          <button className="px-5 h-8 rounded-full bg-[#526FFF] text-black text-[13px] font-semibold hover:bg-[#5b77ff]">
            Deposit
          </button>

          {/* Icons */}
          <div className="hidden sm:flex items-center gap-[8px] lg:gap-[16px]">
            <button className="bg-[#151821] hover:bg-[#1e2230] w-[32px] h-[32px] rounded-full flex items-center justify-center">
              <FiStar className="text-[18px] text-[#f5f7ff]" />
            </button>

            {/* Bell icon – red dot REMOVED */}
            <button className="bg-[#151821] hover:bg-[#1e2230] w-[32px] h-[32px] rounded-full flex items-center justify-center">
              <FiBell className="text-[18px] text-[#f5f7ff]" />
            </button>

            {/* Wallet pill */}
            <button className="w-fit min-w-max bg-[#151821] flex h-[32px] px-[12px] py-[8px] gap-[8px] items-center rounded-full hover:bg-[#1e2230]">
              <i className="ri-wallet-line text-[18px] text-[#f5f7ff]" />
              <div className="hidden xl:flex gap-[4px] items-center">
                <img src="/icons/sol-fill.svg" width={16} height={16} />
                <span className="text-[14px] font-semibold text-[#f5f7ff]">
                  0
                </span>
              </div>
              <div className="hidden xl:block w-[1px] h-full bg-[#2b3140]" />
              <div className="hidden xl:flex gap-[4px] items-center">
                <img src="/icons/usdc-perps.svg" width={18} height={28} />
                <span className="text-[14px] font-semibold text-[#f5f7ff]">
                  0
                </span>
              </div>
              <FiChevronDown className="text-[18px] text-[#f5f7ff]" />
            </button>

            {/* User avatar */}
            <button className="relative w-[28px] h-[28px] rounded-full bg-[#151821] hover:bg-[#1e2230]">
              <span className="absolute bottom-[-2px] right-[-2px] w-[8px] h-[8px] bg-[#30c77b] rounded-full" />
            </button>

            {/* Settings */}
            <button className="bg-[#151821] w-[32px] h-[32px] rounded-full flex items-center justify-center hover:bg-[#1e2230]">
              <i className="ri-user-settings-line text-[18px] text-[#f5f7ff]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
