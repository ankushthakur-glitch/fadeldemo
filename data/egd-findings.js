/**
 * DEMO DATA — the EGD findings diagram.
 *
 * The counterpart to data/colon-findings.js, for the tab that asks for it —
 * see PROCEDURE_REPORT_TYPES in data/procedure-report.js and the 'egd' entry
 * in DIAGRAMS (js/screens/encounter.js). Read that file's own header first:
 * the field language, the walking helpers and the renderer are all shared
 * through js/lib/segment-findings.js, which was already written generic
 * ("it knows nothing about colonoscopy") rather than specific to the colon —
 * this file is what proves that out, the same schema driving a different
 * organ with no change to the code that renders it.
 *
 * WHAT IS REUSED RATHER THAN RETYPED
 * A biopsy, an injection and a complication are the same three questions
 * wherever the scope is pointed, so COLD_BIOPSY_GROUP, INJECTION_GROUP,
 * COMPLICATION_GROUP and NOTES_FIELD are imported from colon-findings.js
 * rather than copied — two intervention panels answering "was it biopsied"
 * in different words is exactly the drift this codebase's other shared-list
 * comments (INJECTION_AGENTS, FINDING_COMPLICATIONS) already argue against.
 *
 * WHAT IS NOT: the eleven colon finding types do not all apply here.
 * Hemorrhoid, Anastomosis and Diverticulum are anatomy a scope only meets
 * going in the other direction, so EGD_FINDING_TYPES is eight, not eleven —
 * Polyp, Mass/Lesion, Mucosal inflammation, Ulceration, Vascular
 * abnormality, Stricture, Normal and Other. Mucosal inflammation and
 * Stricture keep the shape of their colon equivalents but swap the
 * colitis-specific scores (SES-CD, Mayo, Rutgeerts) and etiologies for the
 * ones an upper endoscopist actually reaches for — the LA Classification for
 * reflux esophagitis, and a stricture etiology list headed by peptic and
 * caustic rather than diverticular and ischemic.
 */
import {
  REMOVAL_METHODS,
  COLD_BIOPSY_GROUP,
  INJECTION_GROUP,
  COMPLICATION_GROUP,
  NOTES_FIELD,
} from './colon-findings.js';

/* --- Where a finding sits ----------------------------------------------------
   AUDIT: rebuilt a second time (gap report row 36) once the user found Dev's
   actual illustration — assets/img/egd-diagram.svg's hand-drawn stand-in,
   built the first time round because Dev's hotspots were extracted with no
   image underneath them, is retired in favour of pointing straight at Dev's
   own PNG (see the 'egd' entry in DIAGRAMS, js/screens/encounter.js). Dev's
   image is exactly 652×611 — the same box its own <polygon> hotspots were
   always given in — so every number below is Dev's own coordinates
   converted straight to percentages of that box, not a proportion estimated
   against a drawing of this repo's own the way the first two passes had to
   be. `polygon` (percentages WITHIN the hotspot's own box — see the note in
   js/lib/segment-findings.js) is carried on every segment whose four (or
   seven) points are not already a plain rectangle in Dev's own markup —
   only Upper Esophagus is, so it is the one entry with none. --- */
export const EGD_SEGMENTS = [
  { id: 'upper-esophagus', label: 'Upper Esophagus', hotspot: { left: 40.8, top: 29.5, width: 7.1, height: 9.5 } },
  {
    id: 'middle-esophagus',
    label: 'Middle Esophagus',
    hotspot: { left: 40.6, top: 39.0, width: 7.4, height: 9.2 },
    polygon: '2.1% 0%, 97.9% 0%, 100% 100%, 0% 100%',
  },
  {
    id: 'lower-esophagus',
    label: 'Lower Esophagus',
    hotspot: { left: 40.6, top: 48.1, width: 8.1, height: 9.5 },
    polygon: '0% 0%, 100% 0%, 100% 96.6%, 9.4% 100%',
  },
  {
    id: 'gej',
    label: 'GEJ / Z-line',
    hotspot: { left: 41.4, top: 57.3, width: 9.8, height: 6.2 },
    polygon: '0% 5.3%, 75% 0%, 100% 84.2%, 28.1% 100%',
  },
  {
    id: 'fundus',
    label: 'Fundus',
    hotspot: { left: 51.2, top: 57.6, width: 13.5, height: 9.5 },
    polygon: '0% 51.7%, 29.5% 6.9%, 77.3% 0%, 100% 44.8%, 93.2% 100%, 47.7% 93.1%, 6.8% 75.9%',
  },
  {
    id: 'gastric-body',
    label: 'Gastric Body',
    hotspot: { left: 46.8, top: 64.8, width: 17.6, height: 16.0 },
    polygon: '30.4% 0%, 96.5% 14.3%, 100% 46.9%, 89.6% 85.7%, 47.8% 100%, 7.8% 91.8%, 0% 46.9%',
  },
  {
    id: 'antrum',
    label: 'Antrum',
    hotspot: { left: 43.7, top: 79.5, width: 13.3, height: 9.8 },
    polygon: '33.3% 0%, 86.2% 13.3%, 100% 56.7%, 70.1% 96.7%, 19.5% 100%, 0% 53.3%',
  },
  {
    id: 'pylorus',
    label: 'Pylorus',
    hotspot: { left: 37.1, top: 81.2, width: 7.7, height: 7.2 },
    polygon: '8% 0%, 92% 9.1%, 100% 86.4%, 32% 100%, 0% 50%',
  },
  {
    id: 'duodenal-bulb',
    label: 'Duodenal Bulb (D1)',
    hotspot: { left: 31.4, top: 76.6, width: 7.5, height: 7.2 },
    polygon: '0% 4.5%, 95.9% 0%, 100% 90.9%, 6.1% 100%',
  },
  {
    id: 'duodenum-d2',
    label: 'Duodenum D2',
    hotspot: { left: 31.0, top: 83.1, width: 8.0, height: 11.8 },
    polygon: '11.5% 5.6%, 100% 0%, 92.3% 94.4%, 0% 100%',
  },
  {
    id: 'duodenum-d3',
    label: 'Duodenum D3',
    hotspot: { left: 35.6, top: 92.3, width: 17.5, height: 6.2 },
    polygon: '0% 21.1%, 59.6% 0%, 100% 31.6%, 94.7% 94.7%, 15.8% 100%',
  },
  {
    id: 'duodenum-d4',
    label: 'Duodenum D4',
    hotspot: { left: 50.6, top: 89.0, width: 7.7, height: 9.5 },
    polygon: '0% 0%, 96% 6.9%, 100% 100%, 8% 100%',
  },
];

/* --- Shared option lists, upper-GI specific ---------------------------------- */

/** Esophagitis graded the way an upper endoscopist actually grades it. */
export const LA_CLASSIFICATION = [
  'A — One or more mucosal breaks ≤5 mm, not extending between mucosal folds',
  'B — At least one mucosal break >5 mm, not extending between mucosal folds',
  'C — Mucosal break extending between the tops of two or more mucosal folds, involving <75% of the circumference',
  'D — Mucosal break involving ≥75% of the circumference',
];

/** What narrows an upper-GI lumen, headed by the two causes that actually do. */
export const EGD_STRICTURE_ETIOLOGIES = [
  'Peptic',
  'Caustic ingestion',
  'Radiation',
  'Eosinophilic esophagitis',
  'Anastomotic',
  'Malignant',
  'Post-surgical adhesion',
  'Unknown',
];

/* --- The eight finding types --------------------------------------------------
   Same order principle as COLON_FINDING_TYPES: commonest first, Normal and
   Other last because they are what gets picked when nothing above fits. --- */
export const EGD_FINDING_TYPES = [
  {
    id: 'polyp',
    label: 'Polyp',
    fields: [
      { kind: 'number', id: 'count', label: 'Number of polyps', placeholder: 'e.g. 1', unit: 'polyps' },
      {
        kind: 'row',
        items: [
          { kind: 'range', id: 'size', label: 'Size (mm)', fromPlaceholder: 'From', toPlaceholder: 'To' },
          {
            kind: 'select',
            id: 'morphology',
            label: 'Morphology',
            placeholder: 'Select...',
            options: ['Sessile', 'Pedunculated', 'Semi-pedunculated', 'Flat'],
          },
        ],
      },
      NOTES_FIELD,
      {
        kind: 'panel',
        label: 'Intervention',
        icon: 'stethoscope',
        groups: [
          {
            label: 'Polypectomy',
            fields: [
              {
                kind: 'checks',
                id: 'removalMethods',
                label: 'Removal method (select all that apply)',
                options: REMOVAL_METHODS,
                boxed: false,
              },
            ],
          },
          COLD_BIOPSY_GROUP,
          COMPLICATION_GROUP,
        ],
      },
    ],
  },

  {
    id: 'mass',
    label: 'Mass / Lesion',
    fields: [
      {
        kind: 'checks',
        id: 'characteristics',
        label: 'Characteristics',
        options: [
          'Ulcerated', 'Bleeding', 'Friable', 'Necrotic', 'Polypoid', 'Flat',
          'Infiltrating', 'Submucosal', 'Circumferential',
        ],
        alert: ['Bleeding'],
        boxed: true,
      },
      { kind: 'number', id: 'size', label: 'Size (mm)', placeholder: 'e.g. 25', unit: 'mm' },
      {
        kind: 'row',
        items: [
          { kind: 'segmented', id: 'obstructing', label: 'Obstructing', options: ['Yes', 'No'] },
          { kind: 'segmented', id: 'traversed', label: 'Traversed', options: ['Yes', 'No'] },
        ],
      },
      { kind: 'checks', id: 'intervention', label: 'Intervention', options: ['Cold biopsy forceps', 'Dilation'], boxed: true },
      NOTES_FIELD,
    ],
  },

  {
    id: 'inflammation',
    label: 'Mucosal inflammation',
    fields: [
      {
        kind: 'checks',
        id: 'appearance',
        label: 'Appearance',
        options: ['Erythema', 'Loss of vascular pattern', 'Friability', 'Granularity', 'Exudates', 'Atrophy'],
        boxed: true,
      },
      { kind: 'segmented', id: 'severity', label: 'Inflammation severity', options: ['Mild', 'Moderate', 'Severe'] },
      /* The colon diagram offers SES-CD, Mayo and Rutgeerts side by side because
         which one applies is a property of the patient rather than of the
         bowel — here there is one instrument that actually gets reached for,
         so there is one select rather than three. */
      {
        kind: 'select',
        id: 'laClassification',
        label: 'LA Classification (reflux esophagitis)',
        placeholder: 'Select grade...',
        options: LA_CLASSIFICATION,
      },
      { kind: 'checks', id: 'intervention', label: 'Intervention', options: ['Cold biopsies'], boxed: true },
      NOTES_FIELD,
    ],
  },

  {
    id: 'ulceration',
    label: 'Ulceration',
    fields: [
      { kind: 'segmented', id: 'size', label: 'Size', options: ['Small', 'Medium', 'Large'] },
      { kind: 'checks', id: 'appearance', label: 'Appearance', options: ['Shallow', 'Deep', 'Irregular'], boxed: true },
      /* The Forrest classification by another name — the same ladder of
         stigmata the colon diagram's own ulceration type asks for, which is
         exactly as standard a reading in the stomach and duodenum as it is
         in the colon, so it is imported in spirit rather than renamed. */
      {
        kind: 'select',
        id: 'stigmata',
        label: 'Stigmata of bleeding',
        placeholder: 'Select...',
        options: [
          'None — clean base',
          'Flat pigmented spot',
          'Adherent clot',
          'Non-bleeding visible vessel',
          'Active oozing',
          'Active spurting',
        ],
      },
      { kind: 'checks', id: 'features', label: 'Additional features', options: ['Friable', 'Exudate'], boxed: true },
      {
        kind: 'panel',
        label: 'Intervention',
        icon: 'stethoscope',
        groups: [
          { fields: [{ kind: 'checks', id: 'intervention', label: '', options: ['Cold biopsy forceps'], boxed: true }] },
          INJECTION_GROUP,
        ],
      },
      NOTES_FIELD,
    ],
  },

  {
    id: 'vascular',
    label: 'Vascular abnormality',
    fields: [
      {
        kind: 'select',
        id: 'appearance',
        label: 'Appearance',
        placeholder: 'Select type...',
        options: [
          'Angiodysplasia',
          'Esophageal varices',
          'Gastric varices',
          'Dieulafoy lesion',
          'Portal hypertensive gastropathy',
          'Gastric antral vascular ectasia (GAVE)',
        ],
      },
      { kind: 'number', id: 'count', label: 'Number', placeholder: 'e.g. 2', unit: 'lesions' },
      { kind: 'segmented', id: 'size', label: 'Size', options: ['Small', 'Medium', 'Large'] },
      { kind: 'segmented', id: 'features', label: 'Features', options: ['Bleeding', 'Non-bleeding'] },
      NOTES_FIELD,
    ],
  },

  {
    id: 'stricture',
    label: 'Stricture',
    fields: [
      {
        kind: 'segmented',
        id: 'appearance',
        label: 'Appearance',
        options: ['Simple', 'Complex', 'Ring-like', 'Fibrotic', 'Inflammatory'],
      },
      { kind: 'number', id: 'length', label: 'Length (mm)', placeholder: 'mm', unit: 'mm long' },
      {
        kind: 'select',
        id: 'etiology',
        label: 'Etiology',
        placeholder: 'Select etiology',
        options: EGD_STRICTURE_ETIOLOGIES,
      },
      { kind: 'segmented', id: 'traversed', label: 'Traversed', options: ['Yes', 'No', 'Post dilation'] },
      { kind: 'segmented', id: 'dilation', label: 'Dilation performed', options: ['Yes', 'No'] },
      { kind: 'segmented', id: 'biopsyTaken', label: 'Biopsy taken', options: ['Yes', 'No'] },
      NOTES_FIELD,
    ],
  },

  {
    id: 'normal',
    label: 'Normal',
    fields: [
      { kind: 'checks', id: 'biopsy', label: 'Biopsy', options: ['Cold biopsy forceps'], boxed: true },
      NOTES_FIELD,
    ],
  },

  {
    id: 'other',
    label: 'Other',
    fields: [
      NOTES_FIELD,
      {
        kind: 'panel',
        label: 'Intervention',
        icon: 'stethoscope',
        groups: [COLD_BIOPSY_GROUP, INJECTION_GROUP, COMPLICATION_GROUP],
      },
    ],
  },
];
