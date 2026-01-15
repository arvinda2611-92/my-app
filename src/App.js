import './App.css';
import Navbar from './components/Navbar';
import jsonContent from "./content/appContent.json";
import { APP_CONTENT } from "./content/appContent";
// import { APP_CONFIG } from "./content/configs/appConfig";
import TextForm from './components/TextForm';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';

import { Routes, Route } from 'react-router-dom';

// let name = "Arvindkumar"
function App() {
  return (
    <>
      {/* <h6>Hello {name} <br />Reading content from JS file : {APP_CONTENT.header.mainTitle}<br />Reading Json file : {jsonContent.header.mainTitle}</h6> */}
      <Navbar title={jsonContent.navbar.title} />
      <div className="container-fluid my-3">
        <Routes>
          <Route path="/" element={<TextForm lblTitle="Enter the text here!" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          {/* Optional 404 route */}
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
