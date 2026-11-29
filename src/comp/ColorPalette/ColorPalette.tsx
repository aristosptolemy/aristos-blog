import { getAllColors } from '@lib/microcms'
import ColorPaletteClient from './ColorPaletteClient'

export default async function ColorPalette() {
  const colors = await getAllColors()

  return <ColorPaletteClient colors={colors.contents} />
}

