import { certificateSlides } from '../data/content'
import { PhotoStrip } from './PhotoStrip'
import { Section } from './Section'

export function Certificates() {
  return (
    <Section
      id="credentials"
      index="06"
      title="Certificates"
      band={<PhotoStrip slides={certificateSlides} label="Certificates" />}
    />
  )
}
