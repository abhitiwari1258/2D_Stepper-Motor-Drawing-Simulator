import React from "react";

const Controls = ({ startSimulation, clearCanvas, handleFileUpload }) => {

  return (
    <div style={{ marginBottom: "15px" }}>

      <button onClick={startSimulation}>
        Start Simulation
      </button>

      <button onClick={clearCanvas} style={{ marginLeft: "10px" }}>
        Clear
      </button>

      <input
        type="file"
        accept=".svg"
        onChange={handleFileUpload}
        style={{ marginLeft: "10px" }}
      />

    </div>
  );

};

export default Controls;


// import React from "react";

// const Controls = ({ startSimulation, clearCanvas, speed, setSpeed }) => {
//   return (
//     <div style={{ marginBottom: "15px" }}>

//       <button onClick={startSimulation}>
//         Start Simulation
//       </button>

//       <button onClick={clearCanvas} style={{ marginLeft: "10px" }}>
//         Clear Drawing
//       </button>

//       <div style={{ marginTop: "10px" }}>
//         Motor Speed:
//         <input
//           type="range"
//           min="10"
//           max="200"
//           value={speed}
//           onChange={(e) => setSpeed(Number(e.target.value))}
//         />
//       </div>

//     </div>
//   );
// };

// export default Controls;