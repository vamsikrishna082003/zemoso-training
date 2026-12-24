import React from "react";
import "./index.css";

type InputProps = {
  type: string;
  placeholder: string;
};

export const Input: React.FC<InputProps> = ({ type, placeholder }) => (
  <input className="input" type={type} placeholder={placeholder} />
);