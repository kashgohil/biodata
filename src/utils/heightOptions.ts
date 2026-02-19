export function generateHeightOptions(): string[] {
  const options: string[] = []
  for (let feet = 4; feet <= 6; feet++) {
    const maxInches = feet === 6 ? 6 : 11
    for (let inches = 0; inches <= maxInches; inches++) {
      options.push(`${feet}'${inches}"`)
    }
  }
  return options
}

export const heightOptions = generateHeightOptions()
