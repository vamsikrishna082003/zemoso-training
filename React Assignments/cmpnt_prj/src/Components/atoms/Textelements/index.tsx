import React from "react";
import "./index.css";

type HeadingProps = {
  text: string;
};

export const Heading: React.FC<HeadingProps> = ({ text }) => (
  <h1 className="heading">{text}</h1>
);

type ParagraphProps = {
  text: string;
};

export const Paragraph: React.FC<ParagraphProps> = ({ text }) => (
  <p className="paragraph">{text}</p>
);