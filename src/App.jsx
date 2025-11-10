import React from "react";
import { useState } from "react";
import img from "./images/Account.png";
import img2 from "./images/Avatar stack.png";
import img3 from "./images/image 38.png";
import img4 from "./images/Stack__Container.png";
import img5 from "./images/Stack__Container (1).png";
import img6 from "./images/image 38 (1).png";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div
      className={`
        ${darkMode
          ? "bg-[#1F2937] text-white min-h-screen transition-colors duration-500"
          : "bg-white text-black min-h-screen transition-colors duration-1000"}
      `}
    >
      
      <div
        className={`nav fixed top-[0px] z-50 backdrop-blur-md w-full border-[1px] flex ${
          darkMode ? "border-gray-700" : "border-gray-300"
        }`}
      >
        <h1 className="border-r-[1px] border-r-gray-700 w-[275px] flex gap-[8px] px-[26px] py-[24px] text-[18px] font-[600]">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <span>☰</span>
          </button>
          Open
        </h1>
        <nav className="w-full px-[32px] py-[16px] flex items-center justify-between h-[65px] ">
          <div className="links flex gap-[30px]">
            <a href="#">📋 Board</a>
            <a href="#">📃 List</a>
            <a href="#">📆 Calendar</a>
          </div>
          <div className="flex gap-[20px]">
            <input
              className={`w-[200px] h-[40px] outline-none rounded-[6px] border-[1px] p-[8px] ${
                darkMode
                  ? "bg-[#1F2937] border-gray-700"
                  : "bg-white border-gray-300"
              }`}
              type="search"
              placeholder="🔍 Search"
            />
            <div className="span flex items-center gap-[4px]">
              <span>🔔</span>
              <span>👤</span>
            </div>
          </div>
        </nav>
      </div>

      <div
        className={`fixed top-0 left-0 h-screen w-[240px] border-r z-50 py-[24px] px-[26px] transform transition-transform duration-500 
        ${menuOpen ? "translate-x-[0px]" : "translate-x-[-100%]"}
        ${
          darkMode
            ? "bg-[#111827] border-gray-700 text-white transition-all duration-500"
            : "bg-white border-gray-300 text-[#344054] transition-all duration-1000"
        }`}
      >
        <button className="text-[18px]" onClick={() => setMenuOpen(false)}>
          ❌ Close
        </button>
        <div
          className={`mt-[25px] ml-[-25px] w-[239px] h-screen px-[26px] py-[24px] flex flex-col gap-[20px] text-[14px] text-[#344054] font-[500] ${
            darkMode ? "text-white" : "text-[#344054]"
          }`}
        >
          <a href="#">📊 Dashboard</a>
          <a href="#">🧩 Projects ▼</a>
          <a href="#">📋 Tasks 🔟 </a>
          <a href="#">💬 Messages</a>
          <a href="#">👥 Users</a>
          <div className="dark-light flex flex-col gap-[24px] mt-[260px]">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-[200px] h-[40px] rounded-xl border ${
                darkMode
                  ? "border-gray-500 bg-[#1F2937] text-white"
                  : "border-gray-300 bg-white text-black"
              }`}
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
            <hr className={darkMode ? "border-gray-600" : "border-gray-300"} />
            <img className="" src={img} alt="" />
          </div>
        </div>
      </div>

      <header className="flex items-center justify-center gap-[215px] ml-[240px]">
        <div className="flex flex-col gap-[10px] items-start  mt-[100px]">
          <p className="text-[12px] font-[500]">
            Projects ⏭️ International ⏭️ Product Web
          </p>
          <h1 className="text-[36px] font-[700]">My Tasks</h1>
          <img src={img2} alt="" />
        </div>
        <div className="span-2 flex items-center gap-[8px] ml-[600px]">
          <span>👤</span>
          <span>⋯</span>
          <button className="w-[133px] h-[40px] rounded-md bg-[#1458DD] text-white">
            + New Task
          </button>
        </div>
      </header>

      <section
        className={`nav mt-[30px] h-[73px] border-[1px] flex items-center gap-[313px] ${
          darkMode ? "border-gray-700" : "border-gray-300"
        }`}
      >
        <input
          className={`ml-[265px] w-[236px] h-[40px] outline-none rounded-[6px] border-[1px] p-[8px] ${
            darkMode
              ? "bg-[#1F2937] border-gray-700"
              : "bg-white border-gray-300"
          }`}
          type="search"
          placeholder="🔍 Search"
        />
        <div className="text flex gap-[30px]">
          <h4>Subtasks ▼</h4>
          <h4>Me ▼</h4>
          <h4>Assigness ▼</h4>
        </div>
        <div className="span-3">
          <span>📋 🗂 🧩 📄</span>
        </div>
      </section>

      <section className="section-2 ml-[265px] mt-[30px] flex gap-[50px]">
        <div className="card">
          <div className="text-3 flex gap-[253px]">
            <h1 className="text-[18px]">Backlog</h1>
            <h1 className="text-[18px]">+ ⋯</h1>
          </div>
          <div draggable={true} className="mini-card mt-[16px] flex flex-col gap-[16px] items-start px-[16px] shadow-lg w-[350px] h-[330px] rounded-md">
            <div className="flex gap-[8px] mt-[32px]">
              <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                Feedback
              </h5>
              <h5 className="w-[39px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#EC5962] bg-[#FDF2F2]">
                Bug
              </h5>
            </div>
            <div className="flex gap-[105px] items-center">
              <p className="text-[16px] font-[500]">
                Improve cards readability
              </p>
              <h5 className="text-[20px]">⋯</h5>
            </div>
            <img src={img3} alt="" />
            <div className="flex gap-[212px]">
              <h5 className="text-[12px] font-[500]">🏳️ 21/03/22</h5>
              <h5 className="text-[12px] font-[500]">D-18</h5>
            </div>
            <div className="flex gap-[88px]">
              <img src={img4} alt="" />
              <p>💬 12 comments 📁 0 files</p>
            </div>
          </div>
          <div draggable={true} className="mini-card-2 mt-[12px] flex flex-col items-start gap-[16px] px-[16px] py-[16px] shadow-lg w-[350px] h-[190px] rounded-md">
            <h5 className="w-[98px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#3069FE] bg-[#EEF3FF]">
              Design System
            </h5>
            <div className="flex gap-[105px]">
              <p className="text-[16px] font-[500]">
                Improve cards readability
              </p>
              <h5>⋯</h5>
            </div>
            <p className="text-[14px] font-[400]">
              As a team license owner, I want to use <br /> multiplied limits
            </p>
            <div className="flex gap-[212px]">
              <h5 className="text-[12px] font-[500]">🚩 21/03/22</h5>
              <h5 className="text-[12px] font-[500]">D-18</h5>
            </div>
          </div>
        </div>
        <div className="card-2">
          <div className="text-3 flex gap-[240px]">
            <h1 className="text-[18px]">To do 4️⃣</h1>
            <h1 className="text-[18px]">+ ⋯</h1>
          </div>
          <div draggable={true} className="mini-card mt-[20px] flex flex-col items-start gap-[16px]  w-[350px] h-[230px] px-[16px] py-[16px] shadow-lg rounded-md">
            <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
              Feedback
            </h5>
            <div className="flex gap-[105px] items-center">
              <p className="text-[16px] font-[500]">
                Improve cards readability
              </p>
              <h5 className="text-[20px]">⋯</h5>
            </div>
            <p className="text-[14px] font-[400]">
              As a team license owner, I want to use <br /> multiplied limits
            </p>
            <div className="flex gap-[212px]">
              <h5 className="text-[12px] font-[500]">🚩 21/03/22</h5>
              <h5 className="text-[12px] font-[500]">D-18</h5>
            </div>
            <div className="flex gap-[72px]">
              <img src={img5} alt="" />
              <p>💬 12 comments 📁 0 files</p>
            </div>
          </div>
          <div draggable={true} className="mini-card-2 mt-[10px] flex flex-col gap-[16px] w-[350px] h-[160px] rounded-md shadow-lg px-[16px]">
            <div className="flex gap-[8px] mt-[32px]">
              <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                Feedback
              </h5>
              <h5 className="w-[98px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#3069FE] bg-[#EEF3FF]">
                Design System
              </h5>
              <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                Feedback
              </h5>
            </div>
            <div className="flex gap-[105px] items-center">
              <p className="text-[16px] font-[500]">
                Improve cards readability
              </p>
              <h5 className="text-[20px]">⋯</h5>
            </div>
            <div className="flex gap-[72px]">
              <img src={img5} alt="" />
              <p>💬 12 comments 📁 0 files</p>
            </div>
          </div>
          <div draggable={true} className="mini-card-3 flex flex-col gap-[16px] mt-[10px] w-[350px] h-[118px] rounded-md shadow-lg px-[16px]">
            <div className="flex gap-[8px] mt-[32px]">
              <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                Feedback
              </h5>
              <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                Feedback
              </h5>
            </div>
            <div className="flex gap-[105px] items-center">
              <p className="text-[16px] font-[500]">
                Improve cards readability
              </p>
              <h5 className="text-[20px]">⋯</h5>
            </div>
          </div>
        </div>
        <div className="card-3">
          <div className="text-3 flex gap-[195px]">
            <h1 className="text-[18px]">In progress 2️⃣</h1>
            <h1 className="text-[18px]">+ ⋯</h1>
          </div>
          <div draggable={true} className="mini-card mt-[10px] flex flex-col gap-[16px] w-[350px] h-[160px] rounded-md shadow-lg px-[16px]">
            <div className="flex gap-[8px] mt-[32px]">
              <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                Feedback
              </h5>
              <h5 className="w-[39px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#EC5962] bg-[#FDF2F2]">
                Bug
              </h5>
              <h5 className="w-[98px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#3069FE] bg-[#EEF3FF]">
                Design System
              </h5>
            </div>
            <div className="flex gap-[105px] items-center">
              <p className="text-[16px] font-[500]">
                Improve cards readability
              </p>
              <h5 className="text-[20px]">⋯</h5>
            </div>
            <div className="flex gap-[72px]">
              <img src={img5} alt="" />
              <p>💬 12 comments 📁 0 files</p>
            </div>
          </div>
          <div draggable={true} className="mini-card-2 flex flex-col gap-[16px] px-[16px] shadow-lg w-[358px] h-[350px] rounded-md">
            <div className="flex flex-col gap-[16px] mt-[10px]">
              <div className="flex gap-[8px] mt-[32px]">
                <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                  Feedback
                </h5>
                <h5 className="w-[72px] h-[24px] rounded-[4px] text-[13px] text-center font-[500] text-[#4F9C20] bg-[#EBFAE2]">
                  Feedback
                </h5>
              </div>
              <div className="flex gap-[105px] items-center">
                <p className="text-[16px] font-[500]">
                  Improve cards readability
                </p>
                <h5 className="text-[20px]">⋯</h5>
              </div>
            </div>
            <img src={img6} alt="" />
            <div className="flex gap-[212px]">
              <h5 className="text-[12px] font-[500]">🏳️ 21/03/22</h5>
              <h5 className="text-[12px] font-[500]">D-18</h5>
            </div>
            <div className="flex gap-[88px]">
              <img src={img5} alt="" />
              <p>💬 12 comments 📁 0 files</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;
