import { Card, Stack, Text, Title } from '@mantine/core'

export const metadata = { title: 'Board — HelpChess' }

export default function BoardPage() {
  return (
    <Stack gap="lg">
      <Title order={2}>Board</Title>
      <Card withBorder>
        <Text c="dimmed" size="sm">
          Kanban board will appear here.
        </Text>
      </Card>
    </Stack>
  )
}
