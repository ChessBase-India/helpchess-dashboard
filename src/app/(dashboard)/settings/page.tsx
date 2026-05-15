import { Card, Stack, Text, Title } from '@mantine/core'

export const metadata = { title: 'Settings — HC Dash' }

export default function SettingsPage() {
  return (
    <Stack gap="lg">
      <Title order={2}>Settings</Title>
      <Card withBorder>
        <Text c="dimmed" size="sm">
          Settings will appear here.
        </Text>
      </Card>
    </Stack>
  )
}
