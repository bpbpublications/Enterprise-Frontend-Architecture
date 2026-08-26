import type { Meta, StoryObj } from '@storybook/react';
import { TextField } from './TextField';

const meta: Meta<typeof TextField> = {
  title: 'WGB/TextField',
  component: TextField,
};

export default meta;
type Story = StoryObj<typeof TextField>;

export const Default: Story = {
  args: { label: 'Recipient account number', placeholder: '1234567890' },
};

export const WithHint: Story = {
  args: {
    label: 'Recipient account number',
    hint: '10 digits, no dashes or spaces.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Recipient account number',
    defaultValue: '123',
    error: 'Enter a valid 10-digit WGB account number.',
  },
};

export const Required: Story = {
  args: { label: 'Amount', required: true, type: 'number' },
};
