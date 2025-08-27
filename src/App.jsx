import React from "react";
import Section1 from "./sections/Section1";
import Section2 from "./sections/Section2";
import Gallery from "./sections/Gallery";

function App() {
  return (
    <div className="w-full flex flex-col">
      <Section1 />
      <Gallery />
      <Section2 />
    </div>
  );
}

export default App;
