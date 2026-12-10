import type { ProductSectionGroup } from './product-groups'
import type { Product } from './types'

interface MarkdownSection {
  title: string
  groups: ProductSectionGroup<Product>[]
}

function escapeMarkdown(text: string) {
  return text
    .replace(/\s*\r?\n\s*/g, ' ')
    .trim()
    .replace(/[\\`*_{}[\]()#+\-.!<>|&~]/g, '\\$&')
}

export function formatGroceryMarkdown(title: string, sections: MarkdownSection[]) {
  const blocks = [`# ${escapeMarkdown(title)}`]
  for (const section of sections) {
    blocks.push(`## ${escapeMarkdown(section.title)}`)
    for (const group of section.groups) {
      if (group.products.length === 0) continue
      if (group.label) blocks.push(`### ${escapeMarkdown(group.label)}`)
      blocks.push(
        group.products
          .map((product) => {
            const notes = product.notes ? ` — ${escapeMarkdown(product.notes)}` : ''
            return `- [${product.is_picked ? 'x' : ' '}] ${escapeMarkdown(product.name)} × ${product.quantity}${notes}`
          })
          .join('\n')
      )
    }
  }
  return blocks.join('\n\n') + '\n'
}
