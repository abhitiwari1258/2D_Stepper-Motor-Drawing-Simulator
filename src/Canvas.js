import React, { useRef, useEffect } from "react";

function Canvas({ path }) {

  const canvasRef = useRef(null);

  useEffect(() => {

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    drawPath(ctx, path);

  }, [path]);

  const drawPath = (ctx, points) => {

    if (!points || points.length === 0) return;

    ctx.clearRect(0, 0, 600, 600);

    ctx.beginPath();

    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }

    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={600}
      style={{ border: "1px solid black" }}
    />
  );
}

export default Canvas;