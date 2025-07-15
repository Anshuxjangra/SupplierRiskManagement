import React, { useRef } from "react"; // Import React (if you're using older versions of React or not using JSX transforms)
import "./App.css";
import Header from "./Components/header"; // Ensure the component file is named Header.js
import Home from "./Components/home"; // Ensure the component file is named Home.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
<<<<<<< HEAD

function App() {

=======
// import Grandopening from "./Components/Grandopening";
function App() {
  //work for grand opening starts
  // const [showGrandOpening, setShowGrandOpening] = useState(true);
  // const startTimer = () => {
  //   setTimeout(() => {
  //     setShowGrandOpening(false);
  //   }, 2500);
  // };
  //work for grand opening ends
>>>>>>> 6801958b2e92a70b6ad28e53c665cd68c6884daf

  //check for authentication
  // useEffect(() => {
  //   const auth = localStorage.getItem("token");
  //   if (auth) {
  //     //login
  //   } else {
  //     // log out page
  //   }
  // });
  //scrolling to selected category work starts
  const solutionsRef = useRef(null);
  const domainRef = useRef(null);
  const plantRef = useRef(null);
  const businessRef = useRef(null);

  const scrollToSection = (section) => {
    switch (section) {
      case "Solution":
        solutionsRef.current.scrollIntoView({ behavior: "smooth" });
        break;
      case "Domain":
        domainRef.current.scrollIntoView({ behavior: "smooth" });
        break;
      case "Plant":
        domainRef.current.scrollIntoView({ behavior: "smooth" });
        break;
      case "Business":
        domainRef.current.scrollIntoView({ behavior: "smooth" });
        break;
      default:
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  //scrolling to selected category work starts

  return (
    <div>
      {/* {showGrandOpening ? (
        <Grandopening onClick={startTimer} />
      ) : ( */}
        <Router>
          <Header onScroll={scrollToSection} />
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  solutionsRef={solutionsRef}
                  domainRef={domainRef}
                  plantRef={plantRef}
                  businessRef={businessRef}
                />
              }
            />
          </Routes>
        </Router>
      {/* )} */}
    </div>
  );
}

export default App;
