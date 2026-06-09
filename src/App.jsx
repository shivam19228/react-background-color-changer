import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}>

      {/* Project heading center mein dikhegi */}
      <div className="flex justify-center items-center h-full">
        <div className="text-center font-bold">

          <img
            src={reactLogo}
            alt="React Logo"
            className="w-36  mx-auto mb-4"
          />

          <h1 className="text-5xl font-bold text-white text-center">
            PROJECT-1 USING REACT
            <br />
            <span className="text-3xl">
              BACKGROUND COLOR CHANGER
            </span>
          </h1>

          <p className="text-white text-xl mt-4">
            Current Color: {color}
          </p>
        </div>
      </div>

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button
            onClick={() => setColor("red")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "red" }}
          >Red</button>

          <button
            onClick={() => setColor("green")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "green" }}
          >Green</button>

          <button
            onClick={() => setColor("blue")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "blue" }}
          >Blue</button>

          <button
            onClick={() => setColor("orange")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "orange" }}
          >Orange</button>

          <button
            onClick={() => setColor("pink")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "pink" }}
          >Pink</button>

          <button
            onClick={() => setColor("black")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "black" }}
          >Black</button>

          <button
            onClick={() => setColor("purple")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "purple" }}
          >Purple</button>

          <button
            onClick={() => setColor("indigo")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "indigo" }}
          >Indigo</button>

          <button
            onClick={() => setColor("gold")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "gold" }}
          >Gold</button>

          <button
            onClick={() => setColor("gray")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "gray" }}
          >Gray</button>

          <button
            onClick={() => setColor("olive")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "olive" }}
          >Reset</button>
        </div>
      </div>
    </div>
  )
}

export default App
