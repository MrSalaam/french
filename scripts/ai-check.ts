import 'dotenv/config'
import { generateText } from '../src/lib/ai/gemini'

generateText('Réponds seulement par: Bonjour, je suis prêt.', { system: 'You are a French tutor.' })
  .then((t) => console.log('AI OK ->', t.trim()))
  .catch((e) => {
    console.error('AI check failed:', e.message)
    process.exitCode = 1
  })
