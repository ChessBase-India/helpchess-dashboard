import { createTheme, type MantineColorsTuple } from '@mantine/core'

// Generated from #6000fc via @mantine/colors-generator
const brand: MantineColorsTuple = [
  '#f7ecff',
  '#e7d6fb',
  '#caaaf1',
  '#ac7ce8',
  '#9354e0',
  '#833bdb',
  '#7b2eda',
  '#6921c2',
  '#5d1cae',
  '#501599',
]

export const theme = createTheme({
  primaryColor: 'brand',
  colors: { brand },
  defaultRadius: 'md',
  fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyMonospace: 'ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, monospace',
  headings: {
    fontFamily: 'var(--font-heading), var(--font-inter), sans-serif',
    fontWeight: '700',
  },
  components: {
    Button: {
      defaultProps: { radius: 'md' },
    },
    TextInput: {
      defaultProps: { radius: 'md' },
    },
    PasswordInput: {
      defaultProps: { radius: 'md' },
    },
    Card: {
      defaultProps: { radius: 'md' },
    },
  },
})
