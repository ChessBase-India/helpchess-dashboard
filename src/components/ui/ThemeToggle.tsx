'use client'

import { ActionIcon, Tooltip, useMantineColorScheme, useComputedColorScheme } from '@mantine/core'
import { IconMoon, IconSun } from '@tabler/icons-react'
import classes from './ThemeToggle.module.css'

export function ThemeToggle() {
  const { setColorScheme } = useMantineColorScheme()
  const computed = useComputedColorScheme('light', { getInitialValueInEffect: true })

  return (
    <Tooltip label="Toggle color scheme" position="bottom">
      <ActionIcon
        variant="subtle"
        color="gray"
        size="lg"
        onClick={() => setColorScheme(computed === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle color scheme"
      >
        <IconSun className={`${classes.icon} ${classes.light}`} stroke={1.5} />
        <IconMoon className={`${classes.icon} ${classes.dark}`} stroke={1.5} />
      </ActionIcon>
    </Tooltip>
  )
}
