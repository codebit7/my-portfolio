import React from "react";
import "./Skeleton.css";

const Skeleton = ({ width = "100%", height = 16, radius = 8, style }) => (
  <span
    className="skeleton"
    aria-hidden="true"
    style={{ width, height, borderRadius: radius, ...style }}
  />
);

export default Skeleton;