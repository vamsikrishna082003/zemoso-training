import React, { ReactNode } from "react";
import "./index.css";

type LoginTemplateProps = {
  children: ReactNode;
};

export const LoginTemplate: React.FC<LoginTemplateProps> = ({ children }) => (
  <div className="login-template">
    {children}
  </div>
);
