import React from "react";
import { convertToMotorSteps } from "./utils/bresenham";

function SVGUpload({ setPath }) {

  const handleFile = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (file.type !== "image/svg+xml") {
    alert("Please upload a valid SVG file");
    return;
  }

  const reader = new FileReader();

  reader.onload = (event) => {
    try {
      const parser = new DOMParser();
      const xml = parser.parseFromString(
        event.target.result,
        "image/svg+xml"
      );

      const parserError = xml.querySelector("parsererror");
      if (parserError) {
        alert("Invalid SVG file");
        return;
      }

      const pathElement = xml.querySelector("path");

      if (!pathElement) {
        alert("No <path> found in SVG");
        return;
      }

      const d = pathElement.getAttribute("d");

      if (!d) {
        alert("Path has no data");
        return;
      }

      console.log("SVG Path Data:", d);

      // 👉 CALL THIS FUNCTION FROM PROPS
      onPathExtracted(d);

    } catch (err) {
      console.error(err);
      alert("Error processing SVG");
    }
  };

  reader.readAsText(file);
};

  // const handleUpload = (e) => {

  //   const file = e.target.files[0];
  //   const reader = new FileReader();

  //   reader.onload = function (event) {

  //     const parser = new DOMParser();
  //     const svgDoc = parser.parseFromString(event.target.result, "image/svg+xml");

  //     const pathElement = svgDoc.querySelector("path");

  //     const length = pathElement.getTotalLength();

  //     let points = [];

  //     for (let i = 0; i < length; i += 2) {

  //       const pt = pathElement.getPointAtLength(i);

  //       points.push({
  //         x: pt.x,
  //         y: pt.y
  //       });

  //     }

  //     const motorPath = convertToMotorSteps(points);

  //     setPath(motorPath);
  //   };

  //   reader.readAsText(file);
  // };

  return (
    <input type="file" accept=".svg" onChange={handleFile} />
  );
}

export default SVGUpload;