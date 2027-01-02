import { inlinePng } from './inline-png'
import type { SVGProps } from 'react'

import type { IconComponent } from '../../types'
const AcedatacloudLight: IconComponent = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    data-artwork-kind="tile"
    viewBox="0 0 512 512"
    {...props}
  >
    <image
      width={512}
      height={512}
      href={inlinePng}
    />
  </svg>
)
export { AcedatacloudLight }
export default AcedatacloudLight
