import { type Meta, type StoryObj } from "@storybook/react-vite";
import Placeholder from "./Placeholder";

const meta = {
  title: "Shared/Placeholder",
  component: Placeholder,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    SecondaryText: "This is a placeholder for the about page.",
  },
};
