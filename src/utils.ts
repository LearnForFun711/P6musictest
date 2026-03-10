import { Question, QuestionGroup, DYNAMICS_MAP, TEMPO_MAP, ARTICULATION_MAP, RECORDER_FINGERINGS } from './types';

const FULL_SONGS = [
  {
    id: 'song-tina',
    name: 'Tina, Singu (南非民歌)',
    key: 'G',
    meter: '2/4',
    abc: 'X:1\nT:Tina, Singu\nM:2/4\nL:1/8\nK:G\nd2 d2 | d2 d2 | d e d c | B2 G2 | A A A A | A2 A2 | A B A G | F2 D2 |]'
  },
  {
    id: 'song-meadowlands',
    name: 'The Meadowlands (捷克民歌)',
    key: 'G',
    meter: '4/4',
    abc: 'X:1\nT:The Meadowlands\nM:4/4\nL:1/4\nK:G\nD | G G G G | G F E D | E E E E | E D C B, |]'
  },
  {
    id: 'song-little-bees',
    name: 'Little Bees (小蜜蜂)',
    key: 'G',
    meter: '2/4',
    abc: 'X:1\nT:Little Bees\nM:2/4\nL:1/4\nK:G\nd B | B2 | c A | A2 | G A | B c | d d | d2 |]'
  },
  {
    id: 'song-ode-to-joy',
    name: 'Ode to Joy (歡樂頌)',
    key: 'C',
    meter: '4/4',
    abc: 'X:1\nT:Ode to Joy\nM:4/4\nL:1/4\nK:C\nE E F G | G F E D | C C D E | E>D D2 |]'
  },
  {
    id: 'song-twinkle',
    name: 'Twinkle Twinkle Little Star',
    key: 'C',
    meter: '4/4',
    abc: 'X:1\nT:Twinkle Twinkle\nM:4/4\nL:1/4\nK:C\nC C G G | A A G2 | F F E E | D D C2 |]'
  },
  {
    id: 'song-london-bridge',
    name: 'London Bridge is Falling Down',
    key: 'F',
    meter: '4/4',
    abc: 'X:1\nT:London Bridge\nM:4/4\nL:1/4\nK:F\nG A G F | E F G2 | D E F2 | E F G2 |]'
  },
  {
    id: 'song-lavenders-blue',
    name: 'Lavender\'s Blue',
    key: 'Bb',
    meter: '3/4',
    abc: 'X:1\nT:Lavender\'s Blue\nM:3/4\nL:1/4\nK:Bb\nF | B B B | B A G | F G A | B2 |]'
  }
];

const SOLFEGE_MAPS: Record<string, Record<string, string>> = {
  'C': { 'C': 'Do', 'D': 'Re', 'E': 'Mi', 'F': 'Fa', 'G': 'Sol', 'A': 'La', 'B': 'Ti' },
  'G': { 'G': 'Do', 'A': 'Re', 'B': 'Mi', 'C': 'Fa', 'D': 'Sol', 'E': 'La', 'F#': 'Ti' },
  'F': { 'F': 'Do', 'G': 'Re', 'A': 'Mi', 'Bb': 'Fa', 'C': 'Sol', 'D': 'La', 'E': 'Ti' },
};

export const generateQuestions = (selectedCategory: string = 'all'): (Question | QuestionGroup)[] => {
  let questions: Question[] = [];
  let groups: QuestionGroup[] = [];

  const createQuestion = (q: Omit<Question, 'answer'>, correctValue: string): Question => {
    const shuffled = [...q.options].sort(() => 0.5 - Math.random());
    return {
      ...q,
      options: shuffled,
      answer: shuffled.indexOf(correctValue)
    };
  };

  // 1. Dynamics
  Object.keys(DYNAMICS_MAP).forEach((key, idx) => {
    const correctValue = DYNAMICS_MAP[key];
    const otherOptions = Object.values(DYNAMICS_MAP).filter(v => v !== correctValue);
    const options = [correctValue, ...otherOptions.sort(() => 0.5 - Math.random()).slice(0, 3)];
    
    questions.push(createQuestion({
      id: `dyn-${idx}`,
      type: 'dynamics',
      category: '力度記號',
      question: `音樂符號「${key}」是什麼意思？`,
      options,
      explanation: `「${key}」代表 ${correctValue}。`,
    }, correctValue));
  });

  // 1.1 Tempo Terms
  Object.keys(TEMPO_MAP).forEach((key, idx) => {
    const correctValue = TEMPO_MAP[key];
    const otherOptions = Object.values(TEMPO_MAP).filter(v => v !== correctValue);
    const options = [correctValue, ...otherOptions.sort(() => 0.5 - Math.random()).slice(0, 3)];
    
    questions.push(createQuestion({
      id: `tempo-${idx}`,
      type: 'general',
      category: '音樂常識',
      question: `音樂術語「${key}」是什麼意思？`,
      options,
      explanation: `「${key}」代表 ${correctValue}。`,
    }, correctValue));
  });

  // 1.2 Articulation Terms
  Object.keys(ARTICULATION_MAP).forEach((key, idx) => {
    const correctValue = ARTICULATION_MAP[key];
    const otherOptions = Object.values(ARTICULATION_MAP).filter(v => v !== correctValue);
    const options = [correctValue, ...otherOptions.sort(() => 0.5 - Math.random()).slice(0, 3)];
    
    questions.push(createQuestion({
      id: `art-${idx}`,
      type: 'general',
      category: '音樂常識',
      question: `音樂術語「${key}」是什麼意思？`,
      options,
      explanation: `「${key}」代表 ${correctValue}。`,
    }, correctValue));
  });

  // 2. Note Names & Solfege (Limited Range: C to E')
  const scales = [
    { name: 'C Major', key: 'C', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'c', 'd', 'e'] },
    { name: 'G Major', key: 'G', notes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#', 'g', 'a', 'b'] },
    { name: 'F Major', key: 'F', notes: ['F', 'G', 'A', 'Bb', 'C', 'D', 'E', 'f', 'g', 'a'] },
  ];

  scales.forEach(scale => {
    scale.notes.forEach((note, idx) => {
      // Note Name Question
      questions.push(createQuestion({
        id: `note-${scale.key}-${idx}`,
        type: 'note-name',
        category: '音名與唱名',
        question: `在 ${scale.name} 中，這個音符的音名是什麼？`,
        abc: `X:1\nM:4/4\nL:1/4\nK:${scale.key}\n${note}2 |]`,
        options: [...new Set(scale.notes.map(n => n.toUpperCase()))],
        explanation: `在 ${scale.name} 的五線譜上，這個位置是 ${note.toUpperCase()}。`,
      }, note.toUpperCase()));

      // Solfege Question
      const solfege = SOLFEGE_MAPS[scale.key]?.[note.replace('#', '').replace('b', '').toUpperCase()];
      if (solfege) {
        questions.push(createQuestion({
          id: `sol-${scale.key}-${idx}`,
          type: 'solfege',
          category: '音名與唱名',
          question: `在 ${scale.name} 中，這個音符的「唱名」是什麼？`,
          abc: `X:1\nM:4/4\nL:1/4\nK:${scale.key}\n${note}2 |]`,
          options: ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Ti'],
          explanation: `在 ${scale.key} 大調中，${note.toUpperCase()} 的唱名是 ${solfege}。`,
        }, solfege));
      }
    });
  });

  // 2.5 Intervals
  const intervals = [
    { k: 'C', n1: 'C', n2: 'D', name: '2度', e: 'C 到 D 是 2 度。' },
    { k: 'C', n1: 'C', n2: 'E', name: '3度', e: 'C 到 E 是 3 度。' },
    { k: 'C', n1: 'C', n2: 'F', name: '4度', e: 'C 到 F 是 4 度。' },
    { k: 'C', n1: 'C', n2: 'G', name: '5度', e: 'C 到 G 是 5 度。' },
    { k: 'C', n1: 'C', n2: 'A', name: '6度', e: 'C 到 A 是 6 度。' },
    { k: 'C', n1: 'C', n2: 'B', name: '7度', e: 'C 到 B 是 7 度。' },
    { k: 'C', n1: 'C', n2: 'c', name: '8度', e: '低音 C 到高音 C 是 8 度。' },
    { k: 'G', n1: 'G', n2: 'B', name: '3度', e: 'G 到 B 是 3 度。' },
    { k: 'G', n1: 'G', n2: 'd', name: '5度', e: 'G 到 D 是 5 度。' },
    { k: 'F', n1: 'F', n2: 'A', name: '3度', e: 'F 到 A 是 3 度。' },
    { k: 'F', n1: 'F', n2: 'c', name: '5度', e: 'F 到 C 是 5 度。' },
    { k: 'C', n1: 'E', n2: 'G', name: '3度', e: 'E 到 G 是 3 度。' },
    { k: 'C', n1: 'D', n2: 'F', name: '3度', e: 'D 到 F 是 3 度。' },
    { k: 'C', n1: 'G', n2: 'B', name: '3度', e: 'G 到 B 是 3 度。' },
    { k: 'C', n1: 'A', n2: 'c', name: '3度', e: 'A 到 C 是 3 度。' },
  ];

  intervals.forEach((int, idx) => {
    questions.push(createQuestion({
      id: `int-${idx}`,
      type: 'interval',
      category: '音程',
      question: `請問這兩個音符之間的音程（距離）是多少度？`,
      abc: `X:1\nM:4/4\nL:1/4\nK:${int.k}\n${int.n1} ${int.n2} |]`,
      options: ['2度', '3度', '4度', '5度', '6度'],
      explanation: int.e,
    }, int.name));
  });

  // 3. Chord Analysis
  const chordData = [
    { key: 'C', notes: 'C E G', name: 'I (Tonic)', desc: 'C 大調的主和弦' },
    { key: 'C', notes: 'F A c', name: 'IV (Subdominant)', desc: 'C 大調的下屬和弦' },
    { key: 'C', notes: 'G B d', name: 'V (Dominant)', desc: 'C 大調的屬和弦' },
    { key: 'G', notes: 'G B d', name: 'I (Tonic)', desc: 'G 大調的主和弦' },
    { key: 'G', notes: 'C E G', name: 'IV (Subdominant)', desc: 'G 大調的下屬和弦' },
    { key: 'G', notes: 'D F# A', name: 'V (Dominant)', desc: 'G 大調的屬和弦' },
    { key: 'F', notes: 'F A c', name: 'I (Tonic)', desc: 'F 大調的主和弦' },
    { key: 'F', notes: 'Bb D F', name: 'IV (Subdominant)', desc: 'F 大調的下屬和弦' },
    { key: 'F', notes: 'C E G', name: 'V (Dominant)', desc: 'F 大調的屬和弦' },
  ];

  chordData.forEach((chord, idx) => {
    questions.push(createQuestion({
      id: `chord-${idx}`,
      type: 'chord-analysis',
      category: '音名與唱名',
      question: `請問這組音符構成的是什麼和弦？`,
      abc: `X:1\nM:4/4\nL:1/4\nK:${chord.key}\n[${chord.notes.split(' ').join('')}]4 |]`,
      options: ['I (Tonic)', 'IV (Subdominant)', 'V (Dominant)', 'vi (Submediant)'],
      explanation: `這組音符是 ${chord.notes}，在 ${chord.key} 大調中是 ${chord.desc}。`,
    }, chord.name));
  });

  // 4. Recorder (Basic + Advanced)
  const additionalRecorder = [
    { note: 'C', fingering: [true, true, true, true, true, true, true, true], e: '這是低音 C 的指法。' },
    { note: 'D', fingering: [true, true, true, true, true, true, true, false], e: '這是低音 D 的指法。' },
    { note: 'E', fingering: [true, true, true, true, true, true, false, false], e: '這是低音 E 的指法。' },
    { note: 'F', fingering: [true, true, true, true, false, true, true, false], e: '這是低音 F 的指法。' },
    { note: 'G', fingering: [true, true, true, true, false, false, false, false], e: '這是低音 G 的指法。' },
    { note: 'A', fingering: [true, true, true, false, false, false, false, false], e: '這是低音 A 的指法。' },
    { note: 'B', fingering: [true, true, false, false, false, false, false, false], e: '這是低音 B 的指法。' },
    { note: 'C\'', fingering: [true, false, true, false, false, false, false, false], e: '這是高音 C 的指法。' },
    { note: 'D\'', fingering: [false, false, true, false, false, false, false, false], e: '這是高音 D 的指法。' },
    { note: 'F#', fingering: [true, true, true, true, false, true, true, false], e: '這是 F# 的指法。' },
    { note: 'Bb', fingering: [true, true, false, true, true, false, false, false], e: '這是 Bb 的指法。' },
  ];
  
  additionalRecorder.forEach((item, idx) => {
    questions.push(createQuestion({
      id: `rec-ext-${idx}`,
      type: 'recorder',
      category: '牧童笛',
      question: `圖中的牧童笛指法代表哪一個音？`,
      recorderFingering: item.fingering,
      options: ['F#', 'Bb', 'G', 'A', 'B'],
      explanation: item.e,
    }, item.note));
  });

  // 5. General Knowledge (Expanded)
  const moreGeneralData = [
    { q: '以下哪件樂器屬於「木管樂器」？', o: ['小提琴', '長笛', '小號', '定音鼓'], a: '長笛', e: '長笛是木管樂器家族的一員。' },
    { q: '以下哪件樂器屬於「銅管樂器」？', o: ['單簧管', '雙簧管', '小號', '大提琴'], a: '小號', e: '小號是銅管樂器。' },
    { q: '以下哪件樂器屬於「弦樂器」？', o: ['鋼琴', '小提琴', '長笛', '薩克斯管'], a: '小提琴', e: '小提琴是弦樂器。' },
    { q: '以下哪件樂器屬於「敲擊樂器」？', o: ['鋼琴', '小提琴', '定音鼓', '雙簧管'], a: '定音鼓', e: '定音鼓是敲擊樂器。' },
    { q: '一個「附點二分音符」等於多少個「四分音符」？', o: ['2個', '3個', '4個', '1.5個'], a: '3個', e: '二分音符是 2 拍，附點增加一半（1 拍），總共 3 拍。' },
    { q: '在 3/4 拍中，每小節有多少拍？', o: ['2 拍', '3 拍', '4 拍', '6 拍'], a: '3 拍', e: '3/4 拍代表以四分音符為一拍，每小節有三拍。' },
    { q: '在 6/8 拍中，以什麼音符為一拍？', o: ['四分音符', '八分音符', '二分音符', '十六分音符'], a: '八分音符', e: '6/8 拍代表以八分音符為一拍，每小節有六拍。' },
    { q: '「二段體」通常由多少個部分組成？', o: ['一個', '兩個', '三個', '四個'], a: '兩個', e: '二段體 (Binary Form) 由 A 和 B 兩個部分組成。' },
    { q: '「三段體」通常由多少個部分組成？', o: ['一個', '兩個', '三個', '四個'], a: '三個', e: '三段體 (Ternary Form) 由 A-B-A 三個部分組成。' },
    { q: '高音譜號又稱為？', o: ['G 譜號', 'F 譜號', 'C 譜號', 'D 譜號'], a: 'G 譜號', e: '高音譜號的中心圍繞著五線譜的第二線（G 音）。' },
    { q: '低音譜號又稱為？', o: ['G 譜號', 'F 譜號', 'C 譜號', 'D 譜號'], a: 'F 譜號', e: '低音譜號的兩點位於第四線（F 音）的上下。' },
  ];

  moreGeneralData.forEach((item, idx) => {
    questions.push(createQuestion({
      id: `gen-ext-${idx}`,
      type: 'general',
      category: '音樂常識',
      question: item.q,
      options: item.o,
      explanation: item.e,
    }, item.a));
  });

  // 6. Rhythm Dictation (Ear Training)
  const rhythmDictationData = [
    {
      abc: 'X:1\nM:4/4\nL:1/8\nK:C\nc2 cc c4 |',
      options: [
        'X:1\nM:4/4\nL:1/8\nK:C\nc2 cc c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc2 c2 c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\ncc cc c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc4 c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc2 c2 c2 c2 |'
      ],
      explanation: '這段節奏是：四分音符 - 兩個八分音符 - 二分音符。'
    },
    {
      abc: 'X:1\nM:3/4\nL:1/8\nK:C\nc3c cc c2 |',
      options: [
        'X:1\nM:3/4\nL:1/8\nK:C\nc3c cc c2 |',
        'X:1\nM:3/4\nL:1/8\nK:C\nc2 c2 c2 c2 |',
        'X:1\nM:3/4\nL:1/8\nK:C\nc4 cc |',
        'X:1\nM:3/4\nL:1/8\nK:C\n(3c2c2c2 c4 |',
        'X:1\nM:3/4\nL:1/8\nK:C\nc3c c4 |'
      ],
      explanation: '這段節奏包含附點四分音符、八分音符和兩個八分音符。'
    },
    {
      abc: 'X:1\nM:4/4\nL:1/8\nK:C\n(3c2c2c2 c2 c4 |',
      options: [
        'X:1\nM:4/4\nL:1/8\nK:C\n(3c2c2c2 c2 c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\ncc cc c2 c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc4 c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\ncc cc cc cc |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc2 c2 c2 c2 |'
      ],
      explanation: '這段節奏包含三連音。'
    },
    {
      abc: 'X:1\nM:2/4\nL:1/8\nK:C\ncc c2 | c4 |',
      options: [
        'X:1\nM:2/4\nL:1/8\nK:C\ncc c2 | c4 |',
        'X:1\nM:2/4\nL:1/8\nK:C\ncccc | c2 c2 |',
        'X:1\nM:2/4\nL:1/8\nK:C\nc2 c2 | c4 |',
        'X:1\nM:2/4\nL:1/8\nK:C\n(3c2c2c | c2 |',
        'X:1\nM:2/4\nL:1/8\nK:C\nc3c c2 | c4 |'
      ],
      explanation: '這段節奏包含八分音符、四分音符和全音符（在 2/4 拍中）。'
    },
    {
      abc: 'X:1\nM:4/4\nL:1/8\nK:C\nc4 c3c cc |',
      options: [
        'X:1\nM:4/4\nL:1/8\nK:C\nc4 c3c cc |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc4 c2 c2 c2 |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc2 c2 c3c c2 |',
        'X:1\nM:4/4\nL:1/8\nK:C\n(3c2c2c2 c4 c2 |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc8 |'
      ],
      explanation: '這段節奏包含二分音符、附點四分音符和八分音符。'
    },
    {
      abc: 'X:1\nM:3/4\nL:1/8\nK:C\nc2 c2 c2 | c4 c2 |',
      options: [
        'X:1\nM:3/4\nL:1/8\nK:C\nc2 c2 c2 | c4 c2 |',
        'X:1\nM:3/4\nL:1/8\nK:C\ncc cc cc | c2 c2 c2 |',
        'X:1\nM:3/4\nL:1/8\nK:C\nc2 c2 c2 | c2 c2 c2 |',
        'X:1\nM:3/4\nL:1/8\nK:C\nc6 | c6 |',
        'X:1\nM:3/4\nL:1/8\nK:C\nc2 c4 | c4 c2 |'
      ],
      explanation: '這段節奏在 3/4 拍中，由四分音符和二分音符組成。'
    },
    {
      abc: 'X:1\nM:4/4\nL:1/8\nK:C\ncc cc c4 | cc cc c4 |',
      options: [
        'X:1\nM:4/4\nL:1/8\nK:C\ncc cc c4 | cc cc c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc2 c2 c4 | c2 c2 c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\ncc cc cc cc | cc cc cc cc |',
        'X:1\nM:4/4\nL:1/8\nK:C\nc4 c4 | c4 c4 |',
        'X:1\nM:4/4\nL:1/8\nK:C\n(3c2c2c2 c4 | (3c2c2c2 c4 |'
      ],
      explanation: '這段節奏由八分音符和二分音符組成。'
    }
  ];

  rhythmDictationData.forEach((rhy, idx) => {
    questions.push(createQuestion({
      id: `rhy-dict-${idx}`,
      type: 'rhythm-dictation',
      category: '拍號與節奏',
      question: '請聆聽節奏兩次，然後選出正確的樂譜。',
      abc: rhy.abc,
      options: rhy.options,
      renderOptionsAsMusic: true,
      explanation: rhy.explanation,
    }, rhy.abc));
  });

  // 9. Dictation (Ear Training)
  const dictationData = [
    {
      abc: 'X:1\nM:4/4\nL:1/4\nK:C\nC E G c |',
      options: [
        'X:1\nM:4/4\nL:1/4\nK:C\nC E G c |',
        'X:1\nM:4/4\nL:1/4\nK:C\nC D E F |',
        'X:1\nM:4/4\nL:1/4\nK:C\nC G E C |',
        'X:1\nM:4/4\nL:1/4\nK:C\nC E F G |'
      ],
      explanation: '這段旋律是 C 大調的主和弦分解音：C-E-G-c。'
    },
    {
      abc: 'X:1\nM:4/4\nL:1/4\nK:C\nC2 D2 | E4 |',
      options: [
        'X:1\nM:4/4\nL:1/4\nK:C\nC2 D2 | E4 |',
        'X:1\nM:4/4\nL:1/4\nK:C\nC D E F | G4 |',
        'X:1\nM:4/4\nL:1/4\nK:C\nC4 | D4 |',
        'X:1\nM:4/4\nL:1/4\nK:C\nC2 E2 | G4 |'
      ],
      explanation: '這段旋律包含二分音符和全音符。'
    },
    {
      abc: 'X:1\nM:2/4\nL:1/8\nK:C\nC D E F | G2 G2 |',
      options: [
        'X:1\nM:2/4\nL:1/8\nK:C\nC D E F | G2 G2 |',
        'X:1\nM:2/4\nL:1/8\nK:C\nC E G c | G2 G2 |',
        'X:1\nM:2/4\nL:1/8\nK:C\nC D E F | G4 |',
        'X:1\nM:2/4\nL:1/8\nK:C\n(3CDE F2 | G2 G2 |'
      ],
      explanation: '這段旋律由八分音符和二分音符組成。'
    },
    {
      abc: 'X:1\nM:4/4\nL:1/4\nK:C\nG E E2 | F D D2 |',
      options: [
        'X:1\nM:4/4\nL:1/4\nK:C\nG E E2 | F D D2 |',
        'X:1\nM:4/4\nL:1/4\nK:C\nG G E E | F F D D |',
        'X:1\nM:4/4\nL:1/4\nK:C\nG2 E2 | F2 D2 |',
        'X:1\nM:4/4\nL:1/4\nK:C\nC E G c | G4 |'
      ],
      explanation: '這段旋律包含四分音符和二分音符。'
    },
    {
      abc: 'X:1\nM:3/4\nL:1/4\nK:C\nC D E | F G A | B2 c |',
      options: [
        'X:1\nM:3/4\nL:1/4\nK:C\nC D E | F G A | B2 c |',
        'X:1\nM:3/4\nL:1/4\nK:C\nC E G | F A c | G2 C |',
        'X:1\nM:3/4\nL:1/4\nK:C\nC2 D | E2 F | G2 G |',
        'X:1\nM:3/4\nL:1/4\nK:C\nC D E F G A | B2 c |'
      ],
      explanation: '這是一個上行的音階片段。'
    }
  ];

  dictationData.forEach((dict, idx) => {
    questions.push(createQuestion({
      id: `dict-${idx}`,
      type: 'dictation',
      category: '聽音辨譜',
      question: '請聆聽音樂兩次，然後選出正確的樂譜。',
      abc: dict.abc,
      options: dict.options,
      renderOptionsAsMusic: true,
      explanation: dict.explanation,
    }, dict.abc));
  });

  // 7. Grouped Listening Questions
  const listeningGroups = [
    {
      id: 'lis-group-1',
      title: '聆聽練習：莫札特小夜曲',
      abc: 'X:1\nQ:1/4=140\nM:4/4\nL:1/4\nK:G\nG2 D G | B2 G B | d g d B | G4 |]',
      questions: [
        { q: '這首樂曲的速度如何？', o: ['中速 (Moderato)', '輕快 (Allegro)', '緩慢 (Adagio)'], a: '輕快 (Allegro)', e: '這段旋律節奏明快，是典型的 Allegro 速度。' },
        { q: '這首樂曲的氣氛是怎樣的？', o: ['活潑', '莊嚴', '悲傷'], a: '活潑', e: '大調旋律通常聽起來比較活潑。' },
        { q: '這首歌曲的調性是？', o: ['C Major', 'G Major', 'F Major'], a: 'G Major', e: '樂譜開頭有一個升號，且以 G 音結束，是 G 大調。' },
      ]
    },
    {
      id: 'lis-group-2',
      title: '聆聽練習：舒伯特小夜曲',
      abc: 'X:1\nQ:1/4=60\nM:3/4\nL:1/8\nK:Dm\n(A,D) (FA) (df) | (e3 d) d2 | (A,D) (FA) (df) | (e3 d) d2 |]',
      questions: [
        { q: '這首樂曲的速度如何？', o: ['中速 (Moderato)', '輕快 (Allegro)', '緩慢 (Adagio)'], a: '緩慢 (Adagio)', e: '這段旋律速度緩慢，充滿抒情色彩。' },
        { q: '這首樂曲的拍號是？', o: ['2/4', '3/4', '4/4'], a: '3/4', e: '每小節有三個四分音符的時值。' },
        { q: '這首歌曲的氣氛是？', o: ['活潑', '憂傷', '憤怒'], a: '憂傷', e: '小調旋律通常帶有憂傷或深沉的情感。' },
      ]
    },
    {
      id: 'lis-group-3',
      title: '聆聽練習：貝多芬命運交響曲',
      abc: 'X:1\nQ:1/4=108\nM:2/4\nL:1/8\nK:Eb\nz GGG | E4 | z FFF | D4 |]',
      questions: [
        { q: '這首樂曲的開頭動機是由多少個音符組成的？', o: ['3個', '4個', '5個'], a: '4個', e: '著名的「命運」動機是由三個短音和一個長音組成的，共 4 個音符。' },
        { q: '這首樂曲的力度在開頭是？', o: ['很弱 (pp)', '很強 (ff)', '中強 (mf)'], a: '很強 (ff)', e: '這首交響曲以極具震撼力的強奏開頭。' },
        { q: '這首樂曲的拍號是？', o: ['2/4', '3/4', '4/4'], a: '2/4', e: '樂譜標示為 2/4 拍。' },
      ]
    }
  ];

  listeningGroups.forEach(group => {
    const groupQuestions = group.questions.map((q, idx) => createQuestion({
      id: `${group.id}-q${idx}`,
      type: 'listening',
      category: '聆聽',
      question: q.q,
      options: q.o,
      explanation: q.e,
      groupId: group.id,
      abc: group.abc
    }, q.a));

    groups.push({
      id: group.id,
      type: 'listening',
      title: group.title,
      abc: group.abc,
      questions: groupQuestions
    });
  });

  // 8. Comprehensive Song Analysis
  FULL_SONGS.forEach(song => {
    const songQuestions = [
      createQuestion({
        id: `${song.id}-key`,
        type: 'song-analysis',
        category: '綜合歌曲分析',
        question: `請問這首《${song.name}》是由什麼大調寫成的？`,
        abc: song.abc,
        options: ['C Major', 'G Major', 'F Major', 'Bb Major'],
        explanation: `看調號（Key Signature），這首歌是 ${song.key} 大調。`,
      }, `${song.key} Major`),
      createQuestion({
        id: `${song.id}-meter`,
        type: 'song-analysis',
        category: '綜合歌曲分析',
        question: `請問這首《${song.name}》的拍號是什麼？`,
        abc: song.abc,
        options: ['2/4', '3/4', '4/4', '6/8'],
        explanation: `樂譜開頭標示的拍號是 ${song.meter}。`,
      }, song.meter)
    ];

    groups.push({
      id: song.id,
      type: 'song-analysis',
      title: `歌曲分析：${song.name}`,
      abc: song.abc,
      questions: songQuestions
    });
  });

  if (selectedCategory === 'all') {
    // Flatten for mixed quiz
    const flattened: (Question | QuestionGroup)[] = [...questions];
    groups.forEach(g => flattened.push(...g.questions));
    return flattened;
  }

  const filteredQuestions = questions.filter(q => q.category === selectedCategory);
  const filteredGroups = groups.filter(g => g.questions.some(q => q.category === selectedCategory));

  if (selectedCategory === '聆聽' || selectedCategory === '綜合歌曲分析' || selectedCategory === '聽音辨譜' || selectedCategory === '拍號與節奏') {
    // Return the questions from the groups
    const groupQuestions: Question[] = [];
    filteredGroups.forEach(g => groupQuestions.push(...g.questions));
    // Also include individual questions for these categories
    return [...groupQuestions, ...filteredQuestions];
  }

  return filteredQuestions;
};
