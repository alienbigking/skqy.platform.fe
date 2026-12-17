import { languageOptions as petLanguageOptions } from '../../petMessages/components/pet-message-options'

export const languageOptions = [
  { value: 'all', label: '通用' },
  ...petLanguageOptions
]

export const categoryOptions = [
  ['efficiency', '效率'],
  ['ai', '人工智能'],
  ['dev', '开发'],
  ['study', '学习'],
  ['video', '视频'],
  ['social', '社交'],
  ['shopping', '购物'],
  ['design', '设计']
].map(([value, label]) => ({ value, label }))
