// DEMONSTRATION CONTENT ONLY - not clinically validated. Do not use for patient care.
export default {
  id: 'testosterone',
  name: 'Testosterone',
  commonName: 'Testosterone esters',
  synonyms: ['testosterone enantate', 'testosterone undecanoate', 'androgen'],
  category: 'puberty',
  drugClass: 'Androgen',
  status: 'published',
  licensing: 'Some preparations are unlicensed for use in children (off-label)',
  version: '2.0',
  lastReviewed: '2026-06-02',
  nextReview: '2028-06-02',
  author: 'Paediatric Endocrine Pharmacy Team',

  summary:
    'Androgen replacement used to induce and maintain puberty in adolescent males with hypogonadism, and short-term for constitutional delay of growth and puberty.',

  keyPoints: [
    'Specialist initiation only. Start at a low dose and increase gradually over 2–3 years to mimic natural puberty.',
    'Check bone age before starting. Rapid escalation may compromise final adult height.',
    'Intramuscular preparations are the most common choice; transdermal gel is an alternative in older adolescents.'
  ],

  highAlert: {
    title: 'Risk of transfer from topical gel',
    body: 'Testosterone gel can transfer to others through skin contact and cause virilisation in women and children. Patients must wash their hands after applying it and cover the application site.'
  },

  indications: [
    {
      title: 'Induction of puberty (hypogonadism)',
      doses: [
        {
          route: 'Deep intramuscular injection (testosterone enantate)',
          population: 'Child aged 12 years and over',
          dose: 'Initially 50 mg every 4 weeks, then increase by 50 mg every 6 months to 250 mg every 4 weeks',
          frequency: 'Every 4 weeks',
          notes: 'Titrate to clinical response, Tanner stage and growth velocity.'
        },
        {
          route: 'Transdermal gel (testosterone 2%)',
          population: 'Child aged 14 years and over',
          dose: 'Initially 10 mg once daily, then increase gradually to 40–60 mg once daily',
          frequency: 'Once daily, in the morning',
          notes: 'Unlicensed use. Apply to clean, dry skin on the upper arm or thigh.'
        }
      ]
    },
    {
      title: 'Constitutional delay of growth and puberty',
      doses: [
        {
          route: 'Deep intramuscular injection (testosterone enantate)',
          population: 'Child aged 12 years and over',
          dose: '50–100 mg every 4 weeks for 3–6 months',
          frequency: 'Every 4 weeks',
          notes: 'Reassess after 3–6 months. A further course may be needed if puberty does not progress.'
        }
      ]
    },
    {
      title: 'Maintenance (established hypogonadism, adult dose reached)',
      doses: [
        {
          route: 'Deep intramuscular injection (testosterone undecanoate)',
          population: 'Adolescent with completed pubertal induction',
          dose: '1 g every 10–14 weeks',
          frequency: 'Every 10–14 weeks',
          notes: 'Inject very slowly over 2 minutes. Observe for 30 minutes after injection.'
        }
      ]
    }
  ],

  presentations: [
    { brand: 'Generic', form: 'Solution for injection (testosterone enantate in oil)', strengths: ['250 mg/mL'] },
    { brand: 'Brand D', form: 'Solution for injection (testosterone undecanoate)', strengths: ['1 g/4 mL'] },
    { brand: 'Brand E', form: 'Transdermal gel', strengths: ['2% (10 mg per metered pump)'] }
  ],

  administration: [
    'Intramuscular: give by deep intramuscular injection into the gluteal muscle or lateral thigh. Oily solution — inject slowly.',
    'Small doses (for example 50 mg) can be measured with a 1 mL syringe from a 250 mg/mL ampoule.',
    'Gel: apply to clean, dry, intact skin. Do not apply to the genitals. Wait for the gel to dry before dressing.'
  ],

  monitoring: [
    { parameter: 'Height, weight and Tanner stage', frequency: 'Every 4–6 months', comment: '' },
    { parameter: 'Bone age', frequency: 'Before starting, then annually', comment: 'Watch for disproportionate advancement.' },
    { parameter: 'Full blood count (haematocrit)', frequency: 'Before starting, then annually', comment: 'Withhold if haematocrit is above 0.54.' },
    { parameter: 'Serum testosterone (trough)', frequency: 'When the adult dose is reached', comment: 'Take the sample just before the next dose is due.' },
    { parameter: 'Liver function tests', frequency: 'Annually', comment: '' }
  ],

  contraindications: [
    'Androgen-dependent malignancy',
    'Hypercalcaemia',
    'Severe hepatic impairment'
  ],

  cautions: [
    'Epilepsy and migraine (may be aggravated by fluid retention)',
    'Cardiac or renal impairment',
    'Rapid acceleration of bone maturation in younger children',
    'Sleep apnoea'
  ],

  sideEffects: {
    common: ['Acne', 'Injection site pain', 'Mood changes', 'Increased haematocrit'],
    uncommon: ['Gynaecomastia', 'Priapism', 'Hypertension'],
    rare: ['Pulmonary oil microembolism (undecanoate)', 'Hepatic tumours']
  },

  interactions: [
    { drug: 'Warfarin and other coumarins', effect: 'Increases the anticoagulant effect. Monitor INR.' },
    { drug: 'Insulin', effect: 'May reduce insulin requirements.' },
    { drug: 'Ciclosporin', effect: 'May increase ciclosporin levels.' }
  ],

  counselling: [
    'Explain the expected timeline of pubertal changes and that it is gradual.',
    'Gel: wash your hands after applying and cover the site with clothing. Avoid skin-to-skin contact with others.',
    'Report a painful or persistent erection immediately.',
    'Report mood changes or aggressive behaviour.'
  ],

  references: [
    'Example reference 1 — society guidance on pubertal induction (demonstration).',
    'Example reference 2 — summary of product characteristics, testosterone enantate (demonstration).'
  ]
}
