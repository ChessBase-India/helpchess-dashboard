import { Card, Stack, Text, Title } from '@mantine/core'

export const metadata = { title: 'Team — HC Dash' }

export default function TeamPage() {
  return (
    <Stack gap="lg">
      <Title order={2}>Team</Title>
      <Card withBorder>
        <Text c="dimmed" size="sm">
          Team members will appear here.
        </Text>
      </Card>
    </Stack>
  )
}
