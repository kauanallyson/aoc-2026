import matijaoe from '@matijaoe/eslint-config'

export default [
  { ignores: ['CLAUDE.md', 'CLAUDE.md/**'] },
  ...matijaoe({
    rules: {
      'no-console': 'off',
    },
  }),
]
