import { Card, Stack, Text, Title } from '@mantine/core'

export const metadata = { title: 'Tasks — HC Dash' }

export default function TasksPage() {
  return (
    <Stack gap="lg">
      <Title order={2}>Tasks</Title>
      <Card withBorder>
        <Text c="dimmed" size="sm">
          Your tasks will appear here.
        </Text>
      </Card>
    </Stack>
  )
}
