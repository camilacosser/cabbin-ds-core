import type { Meta, StoryObj } from "@storybook/react";
import { SettingRow } from "../setting-row/SettingRow";
import { Toggle } from "../toggle/Toggle";
import { SettingsSection } from "./SettingsSection";

const meta = {
  title: "Components/SettingsSection",
  component: SettingsSection,
  tags: ["autodocs"],
  args: { title: "Personal information", children: null },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-colossal max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SettingsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PersonalInformation: Story = {
  render: (args) => (
    <SettingsSection {...args}>
      <SettingRow title="First and last name" value="Aira Noi Limotium" actionLabel="Edit" />
      <SettingRow title="Airline" value="Emirates" actionLabel="Edit" />
      <SettingRow title="Email address" value="a***m@gmail.com" actionLabel="Edit" />
    </SettingsSection>
  ),
};

export const Notifications: Story = {
  args: { title: "Notifications" },
  render: (args) => (
    <SettingsSection {...args}>
      <SettingRow title="Account activity & reminders" strong description="Confirm account activity and get important reminders." />
      <div className="flex flex-col gap-small">
        <Toggle label="Email" defaultChecked locked />
        <Toggle label="WhatsApp" locked />
      </div>
    </SettingsSection>
  ),
};

export const Privacy: Story = {
  args: { title: "Privacy" },
  render: (args) => (
    <SettingsSection {...args}>
      <SettingRow title="Cookie preferences" description="Control what type of cookies you’d like to allow on Cabbin" chevron />
      <SettingRow title="Delete my account" chevron />
    </SettingsSection>
  ),
};
