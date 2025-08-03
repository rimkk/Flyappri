import React from 'react';
import FlyPopover from './FlyPopover';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="demo-container">
        <h1>Fly App Popover Demo</h1>
        <p>This is a dark mode popover component based on the Figma design</p>
        <FlyPopover />
      </div>
    </div>
  );
}

export default App; 