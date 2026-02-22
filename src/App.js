import React, { useState, useEffect } from "react";
import { bresenham } from "./utils/bresenham";
import GridCanvas from "./components/GridCanvas";
import MotorPointer from "./components/MotorPointer";
import Controls from "./components/Controls";
import { Line } from "react-konva";
import { parseSVG, makeAbsolute } from "svg-path-parser";

const STEPS_PER_PIXEL = 0.2;
function App() {

  const [speed, setSpeed] = useState(1); // 1x default
  const [lines, setLines] = useState([]);
  const [drawing, setDrawing] = useState(false);
  const [path, setPath] = useState([]);
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  // const [speed, setSpeed] = useState(50);
  const [steps, setSteps] = useState(0);

  // useEffect(() => {
  //   if (!running || path.length === 0) return;

  //   const interval = setInterval(() => {
  //     setIndex(prev => {
  //       if (prev >= path.length - 1) {
  //         setRunning(false); // STOP simulation
  //         return prev;
  //       }
  //       return prev + 1;
  //     });
  //   }, speed);

  //   return () => clearInterval(interval);

  // }, [running, path, speed]);

  useEffect(() => {
    if (!running) return;

    let animationFrame;

    const animate = () => {
      setIndex(prev => {
        const next = prev + speed;

        if (next >= path.length - 1) {
          setRunning(false);
          return path.length - 1;
        }

        return next;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);

  }, [running, path.length, speed]);





  const startSimulation = () => {

    if (running) return;

    if (path.length > 0) {
      setIndex(0);
      setRunning(true);
      return;
    }

    if (lines.length === 0) {
      alert("Draw something or upload SVG first");
      return;
    }

    const points = lines[0].points;
    const coords = [];

    let totalSteps = 0;

    for (let i = 0; i < points.length - 2; i += 2) {

      const x1 = points[i];
      const y1 = points[i + 1];

      const x2 = points[i + 2];
      const y2 = points[i + 3];

      const dx = x2 - x1;
      const dy = y2 - y1;

      const distance = Math.sqrt(dx * dx + dy * dy);

      const motorSteps = Math.max(1, Math.round(distance * STEPS_PER_PIXEL));

      totalSteps += motorSteps;

      coords.push({
        x: x2,
        y: y2,
        steps: motorSteps,
        totalSteps
      });
    }

    setPath(coords);
    setIndex(0);
    setRunning(true);
  };

  const clearCanvas = () => {
    setLines([]);
    setPath([]);
    setRunning(false);
    setIndex(0);
    setSteps(0);
  };

  const handleMouseDown = (e) => {
    setDrawing(true);

    const pos = e.target.getStage().getPointerPosition();

    setLines([...lines, { points: [pos.x, pos.y] }]);
  };

  const handleMouseMove = (e) => {
    if (!drawing) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();

    let lastLine = { ...lines[lines.length - 1] };

    lastLine.points = lastLine.points.concat([point.x, point.y]);

    const newLines = lines.slice(0, lines.length - 1).concat(lastLine);

    setLines(newLines);
  };

  const handleMouseUp = () => {
    setDrawing(false);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.type !== "image/svg+xml") {
      alert("Please upload a valid SVG file");
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target.result;

        const parser = new DOMParser();
        const xml = parser.parseFromString(text, "image/svg+xml");

        const parserError = xml.querySelector("parsererror");
        if (parserError) {
          alert("Invalid SVG");
          return;
        }

        const pathElement = xml.querySelector("path");
        if (!pathElement) {
          alert("SVG must contain a <path>");
          return;
        }

        const d = pathElement.getAttribute("d");
        const commands = makeAbsolute(parseSVG(d));

        const coords = [];
        let prevX = 0;
        let prevY = 0;

        commands.forEach(cmd => {
          if (cmd.x !== undefined && cmd.y !== undefined) {

            const x = cmd.x;
            const y = cmd.y;

            const points = bresenham(
              Math.round(prevX),
              Math.round(prevY),
              Math.round(x),
              Math.round(y)
            );

            points.forEach(p => {
              coords.push({
                x: p.x,
                y: p.y,
                steps: 1,
                totalSteps: coords.length + 1
              });
            });

            prevX = x;
            prevY = y;
          }
        });

        setPath(coords);
        setLines([]);
        setIndex(0);
        setRunning(false);

      } catch (err) {
        console.error(err);
        alert("Error processing SVG");
      }
    };

    reader.readAsText(file);
  };

  const currentPoint = path[Math.floor(index)];

  // styles

const styles = {

  appWrapper: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    backgroundColor: "#f4f6f9"
  },

  header: {
    padding: "15px 30px",
    backgroundColor: "#0f172a",
    color: "white",
    fontSize: "20px",
    fontWeight: "bold"
  },

  container: {
    display: "flex",
    flex: 1
  },

  leftPanel: {
    width: "250px",
    padding: "20px",
    backgroundColor: "#1e293b",
    color: "white",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  centerPanel: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff"
  },

  rightPanel: {
    width: "280px",
    padding: "20px",
    backgroundColor: "#0f172a",
    color: "white"
  },

  primaryBtn: {
    padding: "10px",
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  secondaryBtn: {
    padding: "10px",
    backgroundColor: "#475569",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  dangerBtn: {
    padding: "10px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  infoBox: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#1e293b",
    borderRadius: "8px",
    lineHeight: "1.8"
  }
};

  return (
  <div style={styles.appWrapper}>

    {/* 🔷 HEADER */}
    <div style={styles.header}>
      <h2 style={{ margin: 0 }}>Stepper Motor Drawing Simulator</h2>
    </div>

    {/* 🔷 MAIN LAYOUT */}
    <div style={styles.container}>

      {/* LEFT PANEL */}
      <div style={styles.leftPanel}>
        <h3>Controls</h3>

        <button style={styles.primaryBtn} onClick={startSimulation}>
          Start Simulation
        </button>

        <button style={styles.secondaryBtn} onClick={() => setRunning(false)}>
          Pause
        </button>

        <button style={styles.secondaryBtn} onClick={() => {
          setRunning(false);
          setIndex(0);
        }}>
          Reset
        </button>

        <button style={styles.dangerBtn} onClick={clearCanvas}>
          Clear Canvas
        </button>

        <input
          type="file"
          accept=".svg"
          onChange={handleFileUpload}
          style={{ marginTop: 20 }}
        />
      </div>

      {/* CENTER PANEL */}
      <div style={styles.centerPanel}>
        <GridCanvas
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke="red"
              strokeWidth={2}
            />
          ))}

          {path.length > 0 && (
            <Line
              points={path.flatMap(p => [p.x, p.y])}
              stroke="green"
              strokeWidth={2}
            />
          )}

          {running && currentPoint && (
            <MotorPointer
              x={currentPoint.x}
              y={currentPoint.y}
            />
          )}
        </GridCanvas>
      </div>

      {/* RIGHT PANEL */}
      <div style={styles.rightPanel}>
        <h3>Motor Dashboard</h3>

        <div style={styles.infoBox}>
          <p>Status: {running ? "Running" : "Stopped"}</p>
          <p>X: {path[Math.floor(index)] ? Math.round(path[Math.floor(index)].x) : 0}</p>
          <p>Y: {path[Math.floor(index)] ? Math.round(path[Math.floor(index)].y) : 0}</p>
          <p>Segment Steps: {path[Math.floor(index)]?.steps || 0}</p>
          <p>Total Steps: {path[Math.floor(index)]?.totalSteps || 0}</p>
        </div>

        <div style={{ marginTop: 30 }}>
          <label>Speed: {speed}x</label>
          <input
            type="range"
            min="1"
            max="10"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>

    </div>
  </div>
);


  // return (
  //   <div style={{ padding: "20px" }}>

  //     <h2>Stepper Motor Drawing Simulator</h2>

  //     <Controls
  //       startSimulation={startSimulation}
  //       clearCanvas={clearCanvas}
  //       speed={speed}
  //       setSpeed={setSpeed}
  //       handleFileUpload={handleFileUpload}
  //     />

  //     {/* ✅ Canvas ONLY */}
  //     <GridCanvas
  //       onMouseDown={handleMouseDown}
  //       onMouseMove={handleMouseMove}
  //       onMouseUp={handleMouseUp}
  //     >

  //       {lines.map((line, i) => (
  //         <Line
  //           key={i}
  //           points={line.points}
  //           stroke="red"
  //           strokeWidth={2}
  //         />
  //       ))}

  //       {path.length > 0 && (
  //         <Line
  //           points={path.flatMap(p => [p.x, p.y])}
  //           stroke="green"
  //           strokeWidth={2}
  //         />
  //       )}

  //       {running && currentPoint && (
  //         <MotorPointer
  //           x={currentPoint.x}
  //           y={currentPoint.y}
  //         />
  //       )}

  //     </GridCanvas>

  //     {/* ✅ HTML Controls OUTSIDE Canvas */}
  //     <div style={{ marginTop: 20 }}>
  //       <button onClick={startSimulation} disabled={running}>
  //         Start
  //       </button>

  //       <button onClick={() => setRunning(false)}>
  //         Pause
  //       </button>

  //       <button onClick={() => {
  //         setRunning(false);
  //         setIndex(0);
  //       }}>
  //         Reset
  //       </button>
  //     </div>

  //     <div style={{ marginTop: 20 }}>
  //       <label>Speed: {speed}x</label>
  //       <input
  //         type="range"
  //         min="1"
  //         max="10"
  //         value={speed}
  //         onChange={(e) => setSpeed(Number(e.target.value))}
  //       />
  //     </div>

  //     <div style={{ marginTop: 20 }}>
  //       <h4>Motor Dashboard</h4>
  //       <p>Running: {running ? "Yes" : "No"}</p>
  //       <p>Current Index: {Math.floor(index)}</p>
  //       <p>Total Points: {path.length}</p>
  //     </div>

  //     {path[Math.floor(index)] && (
  //       <>
  //         <h3>X : {Math.round(path[Math.floor(index)].x)}</h3>
  //         <h3>Y : {Math.round(path[Math.floor(index)].y)}</h3>
  //         <h3>Segment Steps : {path[Math.floor(index)].steps}</h3>
  //         <h3>Total Steps : {path[Math.floor(index)].totalSteps || 0}</h3>
  //         <h3>Total Motor Steps: {steps}</h3>
  //       </>
  //     )}

  //   </div>
  // );
}

export default App;

