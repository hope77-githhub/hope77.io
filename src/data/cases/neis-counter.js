// =========================================================================
// 4. NEIS Letter Counter (개선 버전)
// =========================================================================
const neisCounter = {
  id: 'log-entry-neis',
  category: 'Internal Utility & Automation',
  badgeTextKo: '완료 · 배포 중',
  badgeTextEn: 'Completed · Live',
  badgeType: 'success',
  titleKo: 'NEIS Letter Counter — 생활기록부 바이트 계산 & 엑셀 중복 문장 탐지 도구',
  titleEn: 'NEIS Letter Counter — Byte Counter & Excel Duplicate-Sentence Finder for School Records',
  tabLabelKo: 'NEIS 문자 계산기',
  tabLabelEn: 'NEIS Letter Counter',
  oneLinerKo: '생활기록부 글자 수를 NEIS 규격대로 세고, 엑셀 속 중복 문장을 찾아 주는 도구입니다.',
  oneLinerEn: 'A tool that counts school-record length exactly the NEIS way and finds duplicate sentences in Excel by row number.',
  // The three things to know first, shown under the name: what it does, then the fact behind it
  highlights: [
    {
      titleKo: 'NEIS 규격 글자 수 계산',
      titleEn: 'Counts the way NEIS does',
      textKo: '길이 초과를 입력 전에 미리 확인',
      textEn: 'Text that is too long is caught before entry'
    },
    {
      titleKo: '중복 문장 찾기',
      titleEn: 'Finds duplicate sentences',
      textKo: '1시간 넘던 확인을 2초로 줄이고 행 번호로 표시',
      textEn: 'Over an hour of checking down to 2 seconds, with row numbers'
    },
    {
      titleKo: '서버 없는 처리',
      titleEn: 'No server',
      textKo: '엑셀을 보내지 않고 브라우저 안에서만 읽음',
      textEn: 'Excel files are read inside the browser and never uploaded'
    }
  ],
  roleKo: '프론트엔드 개발 (바이트 계산 엔진 · SheetJS 엑셀 파서 · 중복 탐지 구현)',
  roleEn: 'Frontend development (byte engine, SheetJS Excel parser, duplicate detection)',
  roleItemsKo: ['프론트엔드 개발', '바이트 계산 엔진', 'SheetJS 엑셀 파서', '중복 탐지 구현'],
  roleItemsEn: ['Frontend Development', 'Byte Engine', 'SheetJS Excel Parser', 'Duplicate Detection'],
  period: '2026.09',
  periodEn: '2026.09',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['React', 'JavaScript', 'SheetJS'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['생활기록부 엑셀 파일', 'NEIS 바이트 규격'],
  dataUsedEn: ['School-record Excel files', 'NEIS byte rules'],

  story: {
    problem: {
      headlineKo: '선생님들은 바이트 초과와 중복 문장 찾기로 밤늦게까지 일했습니다.',
      headlineEn: 'Every school-record season, teachers stayed late fighting "byte limit exceeded" errors and hunting for duplicate sentences.',
      pointsKo: [
        'NEIS 규격: 글자 수를 독자 방식으로 세서, 맞춘 문장도 **길이 초과**로 튕겼습니다.',
        '중복 찾기: 겹치는 문장을 Ctrl+F로 하나씩 찾느라 **1시간 이상** 걸렸습니다.',
        '개인정보: 학생 평가는 민감 정보라 **외부 서버 도구는 쓸 수 없었습니다.**'
      ],
      pointsEn: [
        'NEIS, the national school administration system, counts length by **its own rules**. Text sized with ordinary counters was often rejected as too long.',
        'Finding overlapping sentences across hundreds of students meant pressing Ctrl+F in Excel one sentence at a time: **over an hour** of work.',
        'Student evaluations are sensitive personal data, so **tools that upload to a server were off-limits.**'
      ]
    },
    approach: {
      headlineKo: 'NEIS 규격대로 세고, 데이터는 브라우저 밖으로 보내지 않습니다.',
      headlineEn: 'Build a tool that counts exactly the NEIS way and never sends data outside the browser.',
      pointsKo: [
        '규격 그대로: NEIS가 세는 방식을 **그대로 따라** 입력 오류를 미리 막습니다.',
        '서버 없이: 엑셀을 올리지 않고 **브라우저 메모리 안에서만** 읽습니다.',
        '중복은 행 번호로: **어느 행과 겹치는지** 보여 주고, 고친 내용은 바로 저장합니다.'
      ],
      pointsEn: [
        'Same rules as NEIS: counting **exactly the way NEIS does** prevents input errors before they happen.',
        'No server: Excel files are read **only in browser memory**, never uploaded, so personal data stays on the machine.',
        'Duplicates by row number: the tool says **which rows overlap**. Fixes are made in place and saved back to Excel.'
      ]
    },
    method: {
      headlineKo: '선생님들의 엑셀을 그대로 받아, 규격 계산과 문장 비교로 처리했습니다.',
      headlineEn: 'The teachers\' own Excel files are the input, processed with spec-exact counting and sentence-level comparison.',
      data: [
        {
          nameKo: '생활기록부 엑셀 파일',
          nameEn: 'School-record Excel files',
          descKo: '학생별 평가 문장이 행(Row)마다 담긴 시트 (수백 행)',
          descEn: 'Sheets with one student\'s evaluation per row (hundreds of rows)'
        },
        {
          nameKo: 'NEIS 바이트 규격',
          nameEn: 'NEIS byte rules',
          descKo: '한글 3바이트, 영문 · 숫자 · 공백 1바이트, 줄바꿈 2바이트',
          descEn: 'Hangul 3 bytes; letters, digits, and spaces 1 byte; line break 2 bytes'
        }
      ],
      methods: [
        {
          nameKo: '인메모리 처리 (SheetJS)',
          nameEn: 'In-memory processing (SheetJS)',
          descKo: '엑셀을 서버 전송 없이 브라우저 안에서 읽고 씀',
          descEn: 'Reads and writes Excel inside the browser with no server transfer'
        },
        {
          nameKo: '유니코드 기반 바이트 계산',
          nameEn: 'Unicode-based byte counting',
          descKo: '글자마다 한글 · 영문 · 공백 같은 종류를 가려 NEIS 방식으로 합산',
          descEn: 'Sorts every character into types such as Hangul, Latin, or space and sums bytes the NEIS way'
        },
        {
          nameKo: '문장 분리 + 해시맵 색인',
          nameEn: 'Sentence splitting + hash-map index',
          descKo: '문장 단위로 나눠, 같은 문장이 나온 행을 해시맵에 기록',
          descEn: 'Splits text into sentences and records the rows each sentence appears in, for instant lookup'
        }
      ]
    },
    solution: {
      headlineKo: '엑셀을 열면 2초 안에 중복 행을 표시하고, 고친 파일을 바로 내려받습니다.',
      headlineEn: 'I built a tool that marks duplicate rows within 2 seconds of opening an Excel file and exports the edits straight back to Excel.',
      flow: [
        { titleKo: '엑셀 열기 (전송 없음)', titleEn: 'Open Excel (no upload)' },
        { titleKo: 'NEIS 규격 바이트 계산', titleEn: 'Count bytes the NEIS way' },
        { titleKo: '문장 단위 중복 탐지', titleEn: 'Detect duplicate sentences' },
        { titleKo: '중복 행 번호 표시', titleEn: 'Show duplicate row numbers' },
        { titleKo: '수정 후 엑셀 내려받기', titleEn: 'Edit and download Excel' }
      ],
      pointsKo: [
        '행 번호로 표시: "Row 5, Row 19와 중복"처럼 **겹치는 위치**를 보여 줍니다.',
        '즉시 재계산: 화면에서 문장을 고치면 바이트 수와 중복 여부를 **바로 다시 계산**합니다.',
        '한 번에 내려받기: 수정 사항을 반영한 .xlsx 파일을 **한 번에** 내려받습니다.'
      ],
      pointsEn: [
        'Row numbers: it shows **where each overlap is**, e.g. "duplicate of Row 5, Row 19".',
        'Instant recount: editing a sentence on screen **recalculates** bytes and duplicates right away.',
        'One-click download: the edited sheet downloads as an .xlsx file **in one click**.'
      ]
    },
    result: {
      headlineKo: '1시간 넘던 중복 확인이 2초로 줄고, 길이 초과 오류를 미리 막습니다.',
      headlineEn: 'Duplicate checks dropped from over an hour to 2 seconds, and NEIS length errors are caught before entry.',
      metrics: [
        {
          valueKo: '1시간+ → 2초',
          valueEn: '1 h+ → 2 s',
          labelKo: '수백 행 중복 문장 확인',
          labelEn: 'Duplicate check across hundreds of rows',
          noteKo: '확인 작업 시간 90% 이상 단축',
          noteEn: '90%+ less checking time'
        },
        {
          valueKo: '100%',
          valueEn: '100%',
          labelKo: 'NEIS 바이트 규격 일치',
          labelEn: 'Match with NEIS byte rules',
          noteKo: '일반 글자 수와 다른 규격 그대로',
          noteEn: 'The same rules NEIS uses, unlike generic counters'
        },
        {
          valueKo: '0건',
          valueEn: '0',
          labelKo: '입력 시 길이 초과 반려',
          labelEn: 'Length rejections when entering into NEIS',
          noteKo: '입력 전에 미리 확인',
          noteEn: 'Caught before entry'
        },
        {
          valueKo: '0건',
          valueEn: '0',
          labelKo: '외부 서버 전송 데이터',
          labelEn: 'Data sent to any server',
          noteKo: '모든 처리를 브라우저 안에서',
          noteEn: 'Everything runs in the browser'
        }
      ]
    },
    lessons: {
      headlineKo: '서버 없는 설계가 신뢰를, 현장 규칙에 맞춘 설계가 쓸모를 만들었습니다.',
      headlineEn: 'I learned that in sensitive fields a no-server design earns trust, and fitting real workplace rules is what makes a tool useful.',
      pointsKo: [
        '서버 없는 설계: 개인정보가 밖으로 나가지 않는다는 점이 **가장 큰 신뢰**를 줬습니다.',
        '현장 규칙 알기: 바이트 계산 · 중복 행 같은 규칙을 깊이 알수록 **체감 효용이 컸습니다.**'
      ],
      pointsEn: [
        'A design with no server: in security-sensitive administration and education, processing only inside the browser earned **the most trust**.',
        'Fit the workplace rules: when even a small-looking task is built on a close grasp of its rules, such as byte counting and finding duplicate rows, **users feel the difference.**'
      ]
    }
  },

  sections: [
    {
      titleKo: '바이트 계산 엔진',
      titleEn: 'Byte Counting Engine',
      tocKo: '바이트 계산',
      tocEn: 'Byte counting',
      summaryKo: '글자마다 종류를 가려 NEIS 규격대로 바이트를 더하는 방법입니다.',
      summaryEn: 'How each character is typed and counted the NEIS way.',
      contentKo: `### 코드포인트 순회
- 자바스크립트 문자열을 유니코드 코드포인트 단위로 돌며 글자마다 종류를 가립니다.
- 종류별 바이트를 NEIS 규격대로 더합니다.
- 줄바꿈은 \`\\r\\n\` 기준 2바이트로 셉니다.`,
      contentEn: `### Walking the Code Points
- The JavaScript string is walked one Unicode code point at a time to find each character's type.
- Bytes per type are added up by the NEIS rules.
- A line break counts as 2 bytes, as \`\\r\\n\`.`
    },
    {
      titleKo: '엑셀 처리 · 중복 탐지',
      titleEn: 'Excel Handling & Duplicate Detection',
      tocKo: '엑셀 · 중복',
      tocEn: 'Excel & duplicates',
      summaryKo: '브라우저 안에서 엑셀을 읽고 쓰며, 문장 단위로 중복을 찾는 방법입니다.',
      summaryEn: 'How Excel is read and written in the browser, and how duplicates are found per sentence.',
      contentKo: `### 엑셀 읽기 (SheetJS)
- 엑셀 파일을 브라우저 안에서 가상 워크북으로 파싱합니다.
- 수백 행의 텍스트 셀을 2초 안에 메모리에 올립니다. 네트워크 전송은 없습니다.

### 중복 탐지
- 정규식으로 글을 문장 단위로 나눕니다.
- 문장마다 나온 횟수와 행 번호를 맵에 캐싱해, 같은 문장이 나오면 바로 행을 찾습니다.

### 내보내기
- 내려받는 엑셀 파일은 원본 서식을 그대로 유지합니다.`,
      contentEn: `### Reading Excel (SheetJS)
- The Excel file is parsed into a virtual workbook inside the browser.
- Hundreds of rows of text cells load into memory within 2 seconds, with no network transfer.

### Finding Duplicates
- A regular expression splits the text into sentences.
- Each sentence's count and row numbers are cached in a map, so a repeat is matched to its rows at once.

### Export
- The downloaded Excel file keeps the original formatting.`
    }
  ]
};

export default neisCounter;
