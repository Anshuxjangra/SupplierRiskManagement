import React from 'react'; // Import React (if you're using older versions of React or not using JSX transforms)
import './App.css';
import Header from './Components/header'; // Ensure the component file is named Header.js
import Home from './Components/home'; // Ensure the component file is named Home.js

function App() {
  return (
    <div>
      <Header />
      <Home />
    </div>
  );
}

export default App;
