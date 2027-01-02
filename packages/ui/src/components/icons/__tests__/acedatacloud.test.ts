import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { getProviderIconAssetMetrics } from '../provider-icon-metrics'
import { AcedatacloudIcon } from '../providers/acedatacloud/acedatacloud'
import { resolveProviderIconRef } from '../registry'

// The official asset's checksum prevents a traced, cropped or recolored replacement.
const officialLogoSha256 = '3e2c6e2d1a61a549dae2374ec4444c77f4c2617c8f3772bdd4cd6e52bf20767e'

describe('Ace Data Cloud brand asset', () => {
  it.each(['light', 'dark'] as const)(
    'preserves the official PNG and canvas in the %s source and component',
    (theme) => {
      const source = readFileSync(
        new URL(`../../../../icons/providers/${theme}/acedatacloud.svg`, import.meta.url),
        'utf8'
      )
      const rendered = renderToStaticMarkup(createElement(AcedatacloudIcon, { variant: theme }))
      for (const content of [source, rendered]) {
        const embedded = content.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/)?.[1]
        expect(embedded).toBeDefined()
        expect(
          createHash('sha256')
            .update(Buffer.from(embedded ?? '', 'base64'))
            .digest('hex')
        ).toBe(officialLogoSha256)
        expect(content).toContain('viewBox="0 0 512 512"')
      }
    }
  )

  it('registers the transparent logo as a provider mark', () => {
    const ref = resolveProviderIconRef('acedatacloud')
    expect(ref?.kind).toBe('provider')
    expect(ref?.key).toBe('acedatacloud')
    expect(getProviderIconAssetMetrics({ kind: 'provider', iconId: ref!.key }).kind).toBe('mark')
  })
})
