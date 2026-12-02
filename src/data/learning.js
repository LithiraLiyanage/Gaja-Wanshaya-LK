export const quiz = [
  {
    question: 'ශ්‍රී ලංකා අලියාගේ විද්‍යාත්මක නාමය කුමක්ද?',
    options: [
      'Elephas maximus maximus',
      'Loxodonta africana',
      'Panthera pardus kotiya',
      'Elephas maximus borneensis',
    ],
    answer: 0,
    explanation: 'Sri Lankan elephants are a subspecies of the Asian elephant.',
  },
  {
    question: 'අලි ඇතුන්ට ඇති ප්‍රධාන තර්ජනයක් කුමක්ද?',
    options: ['වැසි වනාන්තර වැඩිවීම', 'මනුෂ්‍ය–අලි ගැටුම', 'ආරක්ෂිත වාසස්ථාන', 'ජල සංරක්ෂණය'],
    answer: 1,
    explanation: 'Human–elephant conflict and habitat loss threaten elephant survival.',
  },
  {
    question: 'වන අලියෙකු දුටු විට කළ යුත්තේ කුමක්ද?',
    options: ['කෑම දීම', 'ළඟට යාම', 'ආරක්ෂිත දුරක් තබා මඟපෙන්වන්නාගේ උපදෙස් පිළිපැදීම', 'Flash භාවිතය'],
    answer: 2,
    explanation: 'Observe quietly from a safe distance and follow your guide.',
  },
  {
    question: 'අලි රැළකට බොහෝවිට නායකත්වය දෙන්නේ කවුද?',
    options: ['වැඩිහිටි ගැහැණු අලියෙක්', 'පැටවෙක්', 'පිරිමි කොටියෙක්', 'සංචාරකයෙක්'],
    answer: 0,
    explanation: 'Female-led family groups are often guided by an experienced matriarch.',
  },
  {
    question: 'අලි ඇතුන් වනාන්තරයට උපකාර කරන එක් ක්‍රමයක් කුමක්ද?',
    options: ['දිය පහරවල් අවහිර කිරීම', 'බීජ විසුරුවා හැරීම', 'ගස් සියල්ල ඉවත් කිරීම', 'ප්ලාස්ටික් එකතු කිරීම'],
    answer: 1,
    explanation: 'Seed dispersal helps regenerate forests and maintain biodiversity.',
  },
  {
    question: 'Elephant corridor එකක් වැදගත් ඇයි?',
    options: [
      'සංචාරකයන්ට වාහන නැවැත්වීමට',
      'අලින්ට ගමන් කිරීම වැළැක්වීමට',
      'අලි ඇතුන් පෝෂණය කිරීමට',
      'වාසස්ථාන අතර ආරක්ෂිතව ගමන් කිරීමට',
    ],
    answer: 3,
    explanation: 'Habitat connections help elephants move between feeding and water areas.',
  },
];
export const checklist = [
  {
    id: 'distance',
    title: 'Keep a respectful distance',
    description: 'අලි ඇතුන්ට ළඟා නොවී මඟපෙන්වන්නාගේ උපදෙස් පිළිපදින්න.',
  },
  { id: 'feeding', title: 'Never feed wild elephants', description: 'වන අලින්ට ආහාර ලබා නොදෙන්න.' },
  { id: 'quiet', title: 'Observe quietly', description: 'හඬ සහ flash photography අවම කරන්න.' },
  { id: 'waste', title: 'Leave no waste', description: 'ප්ලාස්ටික් සහ කසළ නැවත රැගෙන යන්න.' },
  {
    id: 'welfare',
    title: 'Choose welfare-first experiences',
    description: 'සතුන්ට අනවශ්‍ය පීඩනයක් ඇති කරන ක්‍රියාකාරකම් මඟහරින්න.',
  },
];
export const facts = [
  {
    title: 'Water is life',
    description: 'වැව්, දිය දොළ සහ ජල මූලාශ්‍ර අලි රැළවලට අත්‍යවශ්‍ය වේ.',
    icon: 'water',
  },
  {
    title: 'Ecosystem engineers',
    description: 'අලි ඇතුන් බීජ පතුරවමින් වනාන්තර නැවත වර්ධනයට දායක වේ.',
    icon: 'leaf',
  },
  {
    title: 'Family first',
    description: 'පැටවුන් රැකබලා ගැනීම සහ ඉගෙනීම සඳහා රැළේ බැඳීම් වැදගත් වේ.',
    icon: 'users',
  },
  {
    title: 'A powerful memory',
    description: 'ජල මූලාශ්‍ර සහ ගමන් මාර්ග මතක තබා ගැනීම ඔවුන්ගේ පැවැත්මට වැදගත් ය.',
    icon: 'book',
  },
  {
    title: 'Connected landscapes',
    description: 'අලි ගමන් මාර්ග සහ වාසස්ථාන අතර සම්බන්ධතා ඔවුන්ගේ නිදහස් ගමනට උපකාරී වේ.',
    icon: 'map',
  },
];
export const census = [
  {
    year: 2011,
    count: 5879,
    source: 'National Audit Office, performance audit on human-elephant conflict (section 5.1.1)',
    url: 'https://www.auditorgeneral.gov.lk/web/images/special_report/2020/10_xv/Final-Report-Elephant-Conflict.pdf#page=130',
  },
  {
    year: 2024,
    count: 7451,
    source:
      'Lanka Environment Fund, reporting the Department of Wildlife Conservation survey (2026)',
    url: 'https://www.lankaenvironmentfund.org/content/sri-lankas-wild-elephant-population-rises-to-7-451-survey-finds',
  },
];
