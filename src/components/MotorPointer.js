import React from "react";
import { Circle } from "react-konva";

const MotorPointer = ({ x, y }) => {
  return (
    <Circle
      x={x}
      y={y}
      radius={6}
      fill="blue"
    />
  );
};

export default MotorPointer;