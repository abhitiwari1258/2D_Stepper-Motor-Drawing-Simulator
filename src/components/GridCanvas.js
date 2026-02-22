import React from "react";
import { Stage, Layer, Line } from "react-konva";

const GridCanvas = ({ children, ...events }) => {

  const width = 800;
  const height = 500;
  const gridSize = 25;

  const lines = [];

  for (let i = 0; i < width / gridSize; i++) {
    lines.push(
      <Line
        key={"v" + i}
        points={[i * gridSize, 0, i * gridSize, height]}
        stroke="#ddd"
      />
    );
  }

  for (let j = 0; j < height / gridSize; j++) {
    lines.push(
      <Line
        key={"h" + j}
        points={[0, j * gridSize, width, j * gridSize]}
        stroke="#ddd"
      />
    );
  }

  return (
    <Stage width={width} height={height} {...events}>
      <Layer>
        {lines}
        {children}
      </Layer>
    </Stage>
  );
};

export default GridCanvas;