const convertToMotorSteps = (points) => {
  let motorPath = [];

  for (let i = 0; i < points.length; i++) {

    if (i === 0) {
      motorPath.push({
        ...points[i],
        steps: 0
      });
      continue;
    }

    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;

    const dist = Math.sqrt(dx * dx + dy * dy);

    motorPath.push({
      ...points[i],
      steps: Math.round(dist)
    });
  }

  return motorPath;
};