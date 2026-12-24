import type { Meta, StoryObj } from '@storybook/react';

import { EmailField } from '.';

const meta = {
  component: EmailField,
} satisfies Meta<typeof EmailField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {}
};