import './App.css';
import profile from "./assets/copy.jpg";
import { Routes, Route, Link } from "react-router-dom";
import About from "./About";

function App() {
  return (
    <>
      {/* Header */}
      <div className="fixed top-0 left-0 w-full h-[100px] bg-green-500 z-50 flex items-center px-4">
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.PKovLqBqy6DZ-8w_B8t7eQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="Logo"
          className="h-[90px] w-[90px] rounded-full border-4 border-white animate-spin360"
        />

        <h1 className="ml-10 text-3xl font-bold text-white font-serif italic">
          Sonu Shukla
        </h1>

        <div className="ml-96">
          <Link to="/">
            <button className="shadow-md px-4 py-2 hover:bg-orange-500 hover:text-white transition">
              Home
            </button>
          </Link>
        </div>

        <div className="ml-20">
          <Link to="/about">
            <button className="shadow-md px-4 py-2 hover:bg-orange-500 hover:text-white transition">
              About
            </button>
          </Link>
        </div>
      </div>

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <div className="h-[600px] w-full mt-24 flex items-center justify-between px-24 overflow-hidden">
              
              {/* Left Text */}
              <div className="flex flex-col animate-slideRightToLeft">
                <p className="text-3xl font-bold font-serif">
                  Hello Everyone,
                </p>
                <p className="text-3xl font-bold font-serif pt-3">
                  My name Sonu Shukla
                </p>
                <p className="text-3xl font-bold font-serif pt-3">
                  I am dedicated Teacher
                </p>
                <p className="text-3xl font-bold font-serif pt-3">
                  Pre-Nursery To 12th Class.
                </p>
              </div>

              {/* Right Image (🔥 animation WORKING) */}
              <div className="h-[400px] w-[400px] rounded-full border-4 border-white overflow-hidden animate-zoomOut">
                <img
                  src={profile}
                  alt="Sonu Shukla"
                  className="h-full w-full object-cover rounded-full"
                />
              </div>
            </div>
          }
        />

        <Route path="/about" element={<About />} />
      </Routes>

      {/* Footer */}
      <footer className="bg-green-500 text-white p-4">
        <p className="text-center">© 2026 My Website</p>
      </footer>
    </>
  );
}

export default App;