// DEMONSTRATION CONTENT ONLY - not clinically validated. Do not use for patient care.
export default {
  id: 'hydrocortisone',
  name: 'Hydrocortisone',
  commonName: 'Glucocorticoid replacement',
  synonyms: ['cortisol', 'adrenal insufficiency', 'CAH', 'sick day rules'],
  category: 'adrenal',
  drugClass: 'Corticosteroid — glucocorticoid',
  status: 'published',
  licensing: 'Licensed for use in children',
  version: '1.1',
  lastReviewed: '2026-03-21',
  nextReview: '2028-03-21',
  author: 'Paediatric Endocrine Pharmacy Team',

  summary:
    'Physiological glucocorticoid replacement for adrenal insufficiency, including congenital adrenal hyperplasia (CAH), with stress dosing during illness.',

  keyPoints: [
    'Daily replacement doses are calculated by body surface area and usually split into 3 or 4 doses.',
    'Every patient must have written sick day rules and an emergency injection kit.',
    'Use the granules in capsules for opening for accurate low doses in infants and young children.'
  ],

  highAlert: {
    title: 'Adrenal crisis is a medical emergency',
    body: 'Never stop hydrocortisone suddenly. If a patient with adrenal insufficiency is vomiting, unable to take oral medicine or collapsed, give intramuscular hydrocortisone immediately and call 999.'
  },

  indications: [
    {
      title: 'Adrenal insufficiency — maintenance',
      doses: [
        {
          route: 'By mouth',
          population: 'Child',
          dose: '8–10 mg/m² per day in 3–4 divided doses',
          frequency: 'Three or four times daily',
          notes: 'Give the largest dose in the early morning.',
        }
      ]
    },
    {
      title: 'Congenital adrenal hyperplasia — maintenance',
      doses: [
        {
          route: 'By mouth',
          population: 'Child',
          dose: '10–15 mg/m² per day in 3 divided doses',
          frequency: 'Three times daily',
          notes: 'Given with fludrocortisone (and sodium chloride supplements in infancy).',
        }
      ]
    },
    {
      title: 'Sick day rules (fever over 38°C or illness needing antibiotics)',
      doses: [
        {
          route: 'By mouth',
          population: 'Child',
          dose: 'Double the usual daily dose, given as 4 doses spread evenly over 24 hours',
          frequency: 'Every 6 hours',
          notes: 'Continue until 24–48 hours after recovery.'
        }
      ]
    },
    {
      title: 'Adrenal crisis / emergency',
      doses: [
        { route: 'IM or IV injection', population: 'Infant up to 1 year', dose: '25 mg', frequency: 'Single dose, then as advised', notes: '' },
        { route: 'IM or IV injection', population: 'Child 1–5 years', dose: '50 mg', frequency: 'Single dose, then as advised', notes: '' },
        { route: 'IM or IV injection', population: 'Child 6 years and over', dose: '100 mg', frequency: 'Single dose, then as advised', notes: 'Follow with continuous infusion or 6-hourly boluses in hospital.' }
      ]
    }
  ],

  presentations: [
    { brand: 'Brand F', form: 'Granules in capsules for opening', strengths: ['0.5 mg', '1 mg', '2 mg', '5 mg'] },
    { brand: 'Generic', form: 'Tablets', strengths: ['10 mg', '20 mg'] },
    { brand: 'Generic', form: 'Powder for solution for injection', strengths: ['100 mg vial'] }
  ],

  administration: [
    'Granules: open the capsule and sprinkle the granules onto a spoonful of cold or room-temperature soft food. Do not chew.',
    'Tablets may be dispersed in water for doses that are a multiple of 2.5 mg.',
    'Emergency injection: reconstitute the 100 mg vial with 2 mL water for injections and give the dose for the child\'s age intramuscularly into the outer thigh.'
  ],

  monitoring: [
    { parameter: 'Growth (height velocity) and weight', frequency: 'Every 3–4 months', comment: 'Over-replacement slows growth.' },
    { parameter: 'Blood pressure', frequency: 'Every clinic visit', comment: '' },
    { parameter: '17-OHP / androstenedione (CAH)', frequency: 'Every 3–6 months', comment: 'Blood spot profiles may be used.' },
    { parameter: 'Bone age (CAH)', frequency: 'Annually', comment: '' }
  ],

  contraindications: [
    'No absolute contraindications when used as replacement therapy'
  ],

  cautions: [
    'Increase the dose during intercurrent illness, surgery and trauma',
    'Hypoglycaemia during illness in young children',
    'Drug interactions that alter cortisol metabolism'
  ],

  sideEffects: {
    common: ['Weight gain and growth suppression (with over-replacement)'],
    uncommon: ['Hypertension', 'Mood changes', 'Sleep disturbance'],
    rare: ['Cushingoid features']
  },

  interactions: [
    { drug: 'Carbamazepine, phenytoin, rifampicin', effect: 'Increase hydrocortisone metabolism. A higher dose may be needed.' },
    { drug: 'Itraconazole, ritonavir', effect: 'Reduce hydrocortisone metabolism. Risk of Cushingoid effects.' }
  ],

  counselling: [
    'Carry a steroid emergency card and consider a medical alert bracelet.',
    'Make sure carers and the school know the sick day rules and how to give the emergency injection.',
    'Never run out of tablets or granules. Keep a spare supply.',
    'If a dose is vomited within 30 minutes, repeat it. If vomiting again, give the emergency injection.'
  ],

  references: [
    'Example reference 1 — national guidance on adrenal insufficiency in children (demonstration).',
    'Example reference 2 — patient support group sick day rules leaflet (demonstration).'
  ]
}
