import { useState } from "react";

const Projects = () => {
  const [showSensorModule, setShowSensorModule] = useState(false);

  return (
    <div className="h-max ml-10">
      <div className="flex justify-center">
        <h2 className="text-6xl font-semibold drop-shadow-lg mt-4">Projects</h2>
      </div>
      <div className="mt-8 flex flex-row grid grid-cols-3 items-center gap-12 mt-32 justify-center ml-6 mr-6 ">
        <div className="border-solid pl-[20px] pr-[20px] pb-[15px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div className="relative">
            <img
              src={
                showSensorModule
                  ? "/assets/sensormodule.jpg"
                  : "/assets/plantgpt-inlab.jpg"
              }
              className="rounded-lg w-full h-64 object-contain"
              alt={
                showSensorModule
                  ? "PlantGPT sensor module"
                  : "PlantGPT in-lab setup"
              }
            ></img>
            <button
              type="button"
              aria-label="Show PlantGPT in-lab setup image"
              onClick={() => setShowSensorModule(false)}
              className="absolute left-2 top-1/2 -translate-y-1/2 text-black"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="size-7 drop-shadow-lg"
              >
                <path
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m15 5-7 7 7 7"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m15 5-7 7 7 7"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Show PlantGPT sensor module image"
              onClick={() => setShowSensorModule(true)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-black"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="size-7 drop-shadow-lg"
              >
                <path
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m9 5 7 7-7 7"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m9 5 7 7-7 7"
                />
              </svg>
            </button>
          </div>
          <div className="min-h-[140px]">
            <h3 className="text-4xl">PlantGPT</h3>
            <p className="text-md">
              Explores conversational user interfaces applied to plant care,
              enabling users to engage in verbal dialogue while receiving
              personalized recommendations based on plant health data and voice
              interactions.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-4xl bg-[#3bbec2] border-2 w-[80px] h-[27px] text-center text-sm">
              Python
            </div>
            <div className="rounded-4xl bg-[#3bbec2] border-2 w-[160px] h-[27px] text-center text-sm">
              LLama 3.1 Model
            </div>
            <div className="rounded-4xl bg-[#3bbec2] border-2 w-[80px] h-[27px] text-center text-sm">
              Arduino
            </div>
            <div className="rounded-4xl bg-[#3bbec2] border-2 w-[80px] h-[27px] text-center text-sm">
              Sensors
            </div>
          </div>
          <div className="flex items-center mt-8 gap-16 mb-2 justify-center">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://drive.google.com/file/d/1qsCxRKyD-LGE8upmpEHl69D74tfElpia/view?usp=sharing"
                className="text-black hover:underline"
              >
                View Demo
              </a>
            </div>
          </div>
        </div>
        <div className="border-solid pl-[20px] pr-[20px] pb-[15px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div>
            <div className="flex justify-center mb-8">
              <img
                src="/assets/spelmaninnovationdirectory.png"
                className="rounded-lg max-h-64"
              ></img>
            </div>
            <div className="min-h-[140px] mt-4">
              <h3 className="text-4xl mb-6">Spelman Innovation Directory</h3>
              <p className="text-md mt-4">
                A full-stack community directory website for the Spelman
                Innovation Lab where students, faculty, and staff create
                profiles to showcase their projects to lab visitors.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              React
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              TypeScript
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              Firebase
            </div>
          </div>
          <div className="flex items-center mt-8 gap-16 mb-2 justify-center">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://directory.spelmaninnovation.org/"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Website
              </a>
            </div>
          </div>
        </div>
        <div className="border-solid pl-[20px] pr-[20px] pb-[15px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div className="flex justify-center">
            <img
              src="/assets/quizzeroonihome.png"
              className="rounded-lg max-h-64"
            ></img>
          </div>
          <div className="min-h-[140px]">
            <h3 className="text-4xl">Quizzerooni</h3>
            <p className="text-md">
              Developed a Jeopardy-style quiz game using React.js and Cluebase
              API and leveraged GoDaddy's internal generative AI tool for
              GoDaddy employees and products, to generate diverse answer
              choices.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              React.js
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              JavaScript
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              Cluebase API
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              GoCaas
            </div>
          </div>
          <div className="flex items-center mt-8 gap-16 mb-2 justify-center">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://github.com/tdees01/quizzerooni"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source Code
              </a>
            </div>
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://drive.google.com/file/d/1knNpWeSUtL2ln8rrz5eTafo81tk0n5PF/view?usp=sharing"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Demo
              </a>
            </div>
          </div>
        </div>
        <div className="border-solid pl-[20px] pr-[20px] pb-[15px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div>
            <img
              src="/assets/raspberry_p_i_1.jpg"
              className="rounded-lg grid content-center max-h-64 w-full"
            ></img>
          </div>
          <div className="min-h-[140px]">
            <h3 className="text-4xl">Raspberry P.I.</h3>
            <p className="text-md">
              A cost-effective home security system that integrates features
              like motion detection, LED alerts, and photo/video monitoring,
              resulting in a 51% decrease in price compared to commercial
              alternatives.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-full bg-[#3bbec2] border-2 mt-2 mb-2 pt-1 pb-1 pl-2 pr-2 text-center text-sm inline-flex items-center justify-center">
              Python
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 mt-2 mb-2 pt-1 pb-1 pl-2 pr-2 text-center text-sm inline-flex items-center justify-center">
              Motion Sensor
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 mt-2 mb-2 pt-1 pb-1 pl-2 pr-2 text-center text-sm inline-flex items-center justify-center">
              Arduino
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 mt-2 mb-2 pt-1 pb-1 pl-2 pr-2 text-center text-sm inline-flex items-center justify-center">
              Camera
            </div>
          </div>
          <div className="flex items-center mt-8 gap-16 mb-2 justify-center">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://github.com/tdees01/quizzerooni"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source Code
              </a>
            </div>
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://drive.google.com/file/d/1knNpWeSUtL2ln8rrz5eTafo81tk0n5PF/view?usp=sharing"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Demo
              </a>
            </div>
          </div>
        </div>
        <div className="border-solid pl-[20px] pr-[20px] pb-[15px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div>
            <img
              src="/assets/whatsthescoop2.png"
              className="rounded-lg grid content-center ml-10 max-h-64 w-64"
            ></img>
          </div>
          <div className="min-h-[140px]">
            <h3 className="text-4xl">What's The Scoop</h3>
            <p className="text-md">
              What’s the Scoop solves the problem of discovering, comparing, and
              selecting quality ice cream shops and menu options in their area.
              This will increase visibility of local shops, make finding the
              right ice cream shop in the area easier for the user, and foster a
              community of ice cream lovers to share and engage with other
              users.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-4xl bg-[#3bbec2] border-2 w-[70px] h-[30px] text-center text-sm">
              Figma
            </div>
            <div className="rounded-4xl bg-[#3bbec2] border-2 w-[90px] h-[30px] text-center text-sm">
              Material UI
            </div>
            <div className="rounded-4xl bg-[#3bbec2] border-2 w-[150px] h-[30px] text-center text-sm">
              UI/UX Design
            </div>
          </div>
          <div className="flex items-center mt-8 gap-16 mb-2 justify-center">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://drive.google.com/file/d/1ZyMQ8V5d1JQ7VFbtgXSZGjeJTDFNZo7e/view?usp=drive_link"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Prototype
              </a>
            </div>
          </div>
        </div>
        {/* //scholarix */}
        <div className="border-solid pl-[20px] pr-[20px] pb-[15px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div>
            <img
              src="/assets/scholarix.png"
              className="rounded-lg grid content-center ml-4 mr-4 max-h-64 w-[320px] h-[260px]"
            ></img>
          </div>
          <div className="min-h-[140px]">
            <h3 className="text-4xl">Scholarix</h3>
            <p className="text-md">
              Scholarship finder platform for Spelman College students,
              utilizing profile info to curate list of scholarships that match
              student qualifications and interests.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              JavaScript
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              React
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              SupaBase
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              CSS
            </div>
          </div>
          <div className="flex items-center mt-8 gap-8 mb-2 justify-center">
            <div className="flex items-center space-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://github.com/tdees01/scholarix"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source Code
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://drive.google.com/file/d/1jJqqaW77sfalBNe8qA5LsMb_DbgcU8kS/view?usp=sharing"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Demo
              </a>
            </div>
          </div>
        </div>
        <div className="border-solid pl-[20px] pr-[20px] pb-[20px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div className="flex justify-center">
            <img
              src="/assets/GalaxyGasNGo_Screenshot.png"
              className="rounded-lg w-full max-h-64 object-contain"
              alt="Galaxy Gas-N-Go screenshot"
            />
          </div>
          <div className="min-h-[140px]">
            <h3 className="text-4xl">Galaxy Gas-N-Go</h3>
            <p className="text-md">
              A sci-fi action platformer game set in a futuristic universe where
              a small group of astronauts are on the run from the Galaxy Mafia,
              but stop inside a gas station to load up on slushies and encounter
              the slushie monster.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              GameMaker Studio 2
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              GameMaker Language
            </div>
          </div>
          <div className="flex items-center mt-8 gap-8 mb-2 justify-center">
            <div className="flex items-center space-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://tdees.itch.io/galaxy-gas-n-go"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Play Game
              </a>
            </div>
          </div>
        </div>
        <div className="border-solid pl-[20px] pr-[20px] pb-[20px] pt-[15px] border-2 bg-white shadow-xl/20 drop-shadow-xl rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-115 h-[645px] max-w-[400px] flex flex-col justify-between">
          <div className="flex justify-center">
            <img
              src="/assets/after-hours_cover.png"
              className="rounded-lg w-full max-h-64 object-contain"
              alt="After Hours cover"
            />
          </div>
          <div>
            <h3 className="text-4xl mt-2">After Hours</h3>
            <p className="text-md mt-2">
              Amara Bailey, a college student, gets trapped on her campus over
              night. When a mysterious steam causes her to lose memories every
              hour, the player must help Amara navigate her campus full of
              uncovered secrets and fading clues to discover the truth, before
              her memories are lost forever. Does she save herself by
              forgetting, or risk everything to uncover the conspiracy brewing
              beneath the steam grates?
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              Twine
            </div>
            <div className="rounded-full bg-[#3bbec2] border-2 px-3 py-1 text-center text-sm inline-flex items-center justify-center">
              Interactive Text-Based Game
            </div>
          </div>
          <div className="flex items-center mt-4 gap-8 mb-8 justify-center">
            <div className="flex items-center space-x-2 mb-8">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              <a
                href="https://tdees.itch.io/after-hours"
                className="text-black hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Play Game
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects