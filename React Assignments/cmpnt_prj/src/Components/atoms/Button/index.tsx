import React from "react";
import "./index.css";

type ButtonProps = {
  label: string;
  onClick?: () => void;
};

export const Button: React.FC<ButtonProps> = ({ label, onClick }) => (
  <button className="button" onClick={onClick}>{label}</button>
);