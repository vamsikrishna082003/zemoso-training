//import React from "react";
import { EmailField } from "../../molecules/Emailfield";
import { PasswordField } from "../../molecules/Pswdfield";
import { Button } from "../../atoms/Button";
import "./index.css";
import { Heading, Paragraph} from "../../atoms/Textelements"

export const LoginForm = () => (
  <div className="login-form">
     <Heading text="Login to Seeder " />
     <Paragraph text="Enter your mail id and password to login" />
    <EmailField />
    <PasswordField />
    <a href="#" className="forgot-password">Forgot Password?</a>
    <Button label="Continue" />
  </div>
);