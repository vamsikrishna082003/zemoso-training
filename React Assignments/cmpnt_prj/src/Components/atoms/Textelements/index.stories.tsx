//import React from "react";
import { Heading, Paragraph } from ".";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Heading> = {
  title: "Atoms/TextElements",
  component: Heading,
  tags: ["autodocs"],

};

export default meta;


type HeadingStory = StoryObj<typeof Heading>;

export const HeadingDefault: HeadingStory = {
  args: {
    text: "Login to Seeder",
  },
};


export const ParagraphDefault = () => (
  <Paragraph text="Enter your mail id and password to login" />
);
