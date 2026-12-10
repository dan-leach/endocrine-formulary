// Static content bundled with the client for the proof of concept.
// In future this is replaced by API responses: see src/services/formularyService.js.
import somatropin from './monographs/somatropin.js'
import testosterone from './monographs/testosterone.js'
import hydrocortisone from './monographs/hydrocortisone.js'

export const categories = [
  { id: 'growth', name: 'Growth', description: 'Growth hormone and related treatments for short stature.' },
  { id: 'puberty', name: 'Puberty', description: 'Sex steroids, puberty induction and puberty suppression.' },
  { id: 'adrenal', name: 'Adrenal', description: 'Glucocorticoid and mineralocorticoid replacement.' },
  { id: 'thyroid', name: 'Thyroid', description: 'Treatment of hypothyroidism and hyperthyroidism.' },
  { id: 'pituitary', name: 'Pituitary and posterior pituitary', description: 'Diabetes insipidus and other pituitary disorders.' },
  { id: 'bone', name: 'Bone and calcium', description: 'Vitamin D, calcium and bisphosphonates.' }
]

export const monographs = [somatropin, testosterone, hydrocortisone]

// Placeholder entries that show how the A to Z looks with content still in development.
export const draftEntries = [
  { id: 'levothyroxine', name: 'Levothyroxine', category: 'thyroid', status: 'draft', summary: 'Thyroid hormone replacement for congenital and acquired hypothyroidism.' },
  { id: 'carbimazole', name: 'Carbimazole', category: 'thyroid', status: 'draft', summary: 'Antithyroid drug for hyperthyroidism, including Graves\' disease.' },
  { id: 'desmopressin', name: 'Desmopressin', category: 'pituitary', status: 'draft', summary: 'Synthetic vasopressin analogue for cranial diabetes insipidus.' },
  { id: 'fludrocortisone', name: 'Fludrocortisone', category: 'adrenal', status: 'draft', summary: 'Mineralocorticoid replacement in primary adrenal insufficiency and CAH.' },
  { id: 'leuprorelin', name: 'Leuprorelin', category: 'puberty', status: 'draft', summary: 'GnRH analogue for central precocious puberty.' },
  { id: 'oestradiol', name: 'Oestradiol', category: 'puberty', status: 'draft', summary: 'Oestrogen for pubertal induction in hypogonadal females.' },
  { id: 'alfacalcidol', name: 'Alfacalcidol', category: 'bone', status: 'draft', summary: 'Active vitamin D analogue for hypoparathyroidism and hypophosphataemic rickets.' }
]
