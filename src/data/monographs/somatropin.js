// DEMONSTRATION CONTENT ONLY - not clinically validated. Do not use for patient care.
export default {
  id: 'somatropin',
  name: 'Somatropin',
  commonName: 'Growth hormone',
  synonyms: ['GH', 'recombinant human growth hormone', 'rhGH'],
  category: 'growth',
  drugClass: 'Pituitary hormone — growth hormone',
  status: 'published',
  licensing: 'Licensed for use in children for the indications listed',
  version: '1.3',
  lastReviewed: '2026-09-14',
  nextReview: '2028-09-14',
  author: 'Paediatric Endocrine Pharmacy Team',

  summary:
    'Recombinant human growth hormone given by daily subcutaneous injection for growth failure in children with confirmed growth hormone deficiency and other licensed indications.',

  keyPoints: [
    'Initiation by a paediatric endocrinologist only. Ongoing prescribing may be shared with primary care under a shared care agreement.',
    'Doses are usually calculated by body surface area (mg/m²/week) or weight (mg/kg/day) and rounded to the nearest device increment.',
    'Review height velocity, IGF-1 and adherence at every clinic visit.'
  ],

  highAlert: {
    title: 'Check device and dose units',
    body: 'Several brands of somatropin are available with different devices and strengths. Prescribe by brand and confirm the dose in milligrams, not in "clicks" or millilitres.'
  },

  indications: [
    {
      title: 'Growth hormone deficiency',
      doses: [
        {
          route: 'Subcutaneous injection',
          population: 'Child',
          dose: '23–39 micrograms/kg once daily (0.7–1 mg/m² once daily)',
          frequency: 'Once daily, usually in the evening',
          notes: 'Adjust according to response and IGF-1.',
        }
      ]
    },
    {
      title: 'Turner syndrome',
      doses: [
        {
          route: 'Subcutaneous injection',
          population: 'Child',
          dose: '45–50 micrograms/kg once daily (1.4 mg/m² once daily)',
          frequency: 'Once daily',
          notes: 'Consider adding oxandrolone after age 10 years (specialist only).',
        }
      ]
    },
    {
      title: 'Prader–Willi syndrome',
      doses: [
        {
          route: 'Subcutaneous injection',
          population: 'Child',
          dose: '1 mg/m² once daily; maximum 2.7 mg daily',
          frequency: 'Once daily',
          notes: 'Screen for obstructive sleep apnoea before starting and if symptoms develop.',
        }
      ]
    },
    {
      title: 'Small for gestational age (no catch-up growth by 4 years)',
      doses: [
        {
          route: 'Subcutaneous injection',
          population: 'Child aged 4 years and over',
          dose: '35 micrograms/kg once daily (1 mg/m² once daily)',
          frequency: 'Once daily',
          notes: 'Stop if height velocity is less than 1 SD above the mean after the first year.',
        }
      ]
    }
  ],

  presentations: [
    { brand: 'Brand A', form: 'Pre-filled pen', strengths: ['5 mg/1.5 mL', '10 mg/1.5 mL', '15 mg/1.5 mL'] },
    { brand: 'Brand B', form: 'Cartridge for reusable pen', strengths: ['6 mg', '12 mg'] },
    { brand: 'Brand C', form: 'Needle-free device', strengths: ['4 mg', '8 mg'] }
  ],

  administration: [
    'Inject subcutaneously into the thigh, abdomen or buttock, rotating sites to reduce lipoatrophy.',
    'Give in the evening to mimic the physiological release of growth hormone.',
    'Allow refrigerated pens to reach room temperature before injecting.'
  ],

  monitoring: [
    { parameter: 'Height and weight', frequency: 'Every 4–6 months', comment: 'Plot on an appropriate growth chart.' },
    { parameter: 'IGF-1', frequency: '3 months after starting or changing dose, then annually', comment: 'Aim for the upper half of the age-appropriate reference range.' },
    { parameter: 'Thyroid function', frequency: 'Before starting and annually', comment: 'Treatment may unmask central hypothyroidism.' },
    { parameter: 'HbA1c / fasting glucose', frequency: 'Annually', comment: 'Particularly in Turner and Prader–Willi syndromes.' },
    { parameter: 'Bone age', frequency: 'Annually or as indicated', comment: '' }
  ],

  contraindications: [
    'Evidence of tumour activity',
    'Closed epiphyses (for growth promotion)',
    'Acute critical illness',
    'Prader–Willi syndrome with severe obesity or severe respiratory impairment'
  ],

  cautions: [
    'Diabetes mellitus — insulin requirements may change',
    'History of intracranial lesion',
    'Scoliosis — may progress during rapid growth',
    'Slipped capital femoral epiphysis — assess any child with a limp or hip or knee pain'
  ],

  sideEffects: {
    common: ['Injection site reactions', 'Headache', 'Arthralgia', 'Peripheral oedema'],
    uncommon: ['Idiopathic intracranial hypertension', 'Carpal tunnel syndrome', 'Gynaecomastia'],
    rare: ['Slipped capital femoral epiphysis', 'Pancreatitis']
  },

  interactions: [
    { drug: 'Glucocorticoids', effect: 'May reduce the growth-promoting effect. Review the glucocorticoid dose.' },
    { drug: 'Insulin and oral antidiabetic drugs', effect: 'Somatropin may increase insulin resistance.' },
    { drug: 'Oral oestrogens', effect: 'May increase somatropin dose requirements.' }
  ],

  counselling: [
    'Store unopened pens in the fridge (2–8°C). Do not freeze.',
    'Report persistent headache, vomiting or visual disturbance urgently.',
    'Report a limp or hip or knee pain.',
    'If a dose is missed, skip it and give the next dose as usual. Do not double up.'
  ],

  references: [
    'Example reference 1 — national guidance on growth hormone in children (demonstration).',
    'Example reference 2 — summary of product characteristics, Brand A (demonstration).'
  ]
}
