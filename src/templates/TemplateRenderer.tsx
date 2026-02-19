import type { BiodataData, TemplateId } from '../types/biodata'
import ClassicTraditional from './ClassicTraditional'
import RoyalElegant from './RoyalElegant'
import ModernFusion from './ModernFusion'
import PeacockParadise from './PeacockParadise'
import DivineLotus from './DivineLotus'
import RangoliFestive from './RangoliFestive'
import SandalwoodGrace from './SandalwoodGrace'

interface Props {
  templateId: TemplateId
  data: BiodataData
  photo: string | null
}

export default function TemplateRenderer({ templateId, data, photo }: Props) {
  switch (templateId) {
    case 'classic-traditional':
      return <ClassicTraditional data={data} photo={photo} />
    case 'royal-elegant':
      return <RoyalElegant data={data} photo={photo} />
    case 'modern-fusion':
      return <ModernFusion data={data} photo={photo} />
    case 'peacock-paradise':
      return <PeacockParadise data={data} photo={photo} />
    case 'divine-lotus':
      return <DivineLotus data={data} photo={photo} />
    case 'rangoli-festive':
      return <RangoliFestive data={data} photo={photo} />
    case 'sandalwood-grace':
      return <SandalwoodGrace data={data} photo={photo} />
  }
}
