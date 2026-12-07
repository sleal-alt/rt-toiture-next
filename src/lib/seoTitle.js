// Le gabarit du layout ajoute « | RT Toiture 74 » (16 caractères) : limite à 65 au total
const MAX_TITLE = 65 - ' | RT Toiture 74'.length

// Renvoie le premier title qui tient dans la limite, sinon le dernier (le plus court)
export function fitTitle(...candidates) {
  return candidates.find(t => t.length <= MAX_TITLE) ?? candidates[candidates.length - 1]
}
