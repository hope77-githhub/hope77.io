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
  // One sentence that says exactly what it is: the same one in the room, the list, the garage and on its page
  summaryKo: '생활기록부를 입력하기 전에, NEIS 길이 제한을 넘거나 서로 겹치는 문장을 찾아 주는 선생님용 도구입니다.',
  summaryEn: 'A tool for teachers that finds school-record sentences too long for NEIS, or used twice.',
  // The story in three lines (room and list): what was wrong, how it was fixed, what came of it
  brief: {
    startKo: '맞춰 쓴 문장도 NEIS에서 길이 초과로 튕겼고, 겹치는 문장은 Ctrl+F로 1시간 넘게 찾았습니다.',
    startEn: 'NEIS turned away sentences as too long, and finding duplicates with Ctrl+F took teachers over an hour.',
    fixKo: '글자마다 NEIS 규격의 바이트로 세고, 같은 문장이 나온 행을 모두 기록하게 했습니다.',
    fixEn: 'It counts every character in bytes the NEIS way, and records each row a sentence appears in.',
    resultKo: '겹치는 문장을 행 번호로 알려 줍니다. 1시간 넘던 확인이 2초로 줄었습니다.',
    resultEn: 'Duplicates are listed by row number. A check of over an hour now takes 2 seconds.'
  },
  roleKo: '프론트엔드 개발 (바이트 계산 엔진 · SheetJS 엑셀 파서 · 중복 탐지 구현)',
  roleEn: 'Frontend development (byte engine, SheetJS Excel parser, duplicate detection)',
  roleItemsKo: ['프론트엔드 개발', '바이트 계산 엔진', 'SheetJS 엑셀 파서', '중복 탐지 구현'],
  roleItemsEn: ['Frontend Development', 'Byte Engine', 'SheetJS Excel Parser', 'Duplicate Detection'],
  period: '2026.09',
  periodEn: '2026.09',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['JavaScript', 'SheetJS'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['생활기록부 엑셀 파일', 'NEIS 바이트 규격'],
  dataUsedEn: ['School-record Excel files', 'NEIS byte rules'],

  story: {
    kind: 'trouble',
    start: {
      headlineKo: '선생님들은 길이 초과와 겹치는 문장을 잡느라 밤늦게까지 일했습니다.',
      headlineEn: 'Every school-record season, teachers stayed late over length errors and duplicate sentences.',
      textKo: [
        '학교 행정 시스템 NEIS는 글자 수를 독자 방식으로 셉니다. 그래서 길이를 맞춰 쓴 문장도 입력하면 길이 초과로 튕겼습니다.',
        '학생 수백 명의 문장이 서로 겹치는지는 엑셀에서 Ctrl+F로 하나씩 찾았습니다. 1시간이 넘게 걸리는 일이었습니다.'
      ],
      textEn: [
        'NEIS, the national school administration system, counts length by its own rules. Text sized with an ordinary counter was often rejected as too long.',
        'Finding overlapping sentences across hundreds of students meant pressing Ctrl+F in Excel one sentence at a time: over an hour of work.'
      ]
    },
    fix: {
      turns: [
        {
          titleKo: 'NEIS가 세는 방식을 그대로 따랐습니다',
          titleEn: 'I counted exactly the way NEIS does',
          textKo: '한글은 3바이트, 영문과 숫자와 공백은 1바이트, 줄바꿈은 2바이트로 셉니다. 이제 길이가 넘는 문장을 입력하기 전에 알 수 있습니다.',
          textEn: 'Hangul is 3 bytes; letters, digits and spaces are 1; a line break is 2. A sentence that is too long now shows before it is entered.'
        },
        {
          titleKo: '겹치는 문장은 행 번호로 짚어 줬습니다',
          titleEn: 'I pointed to duplicates by row number',
          textKo: '글을 문장으로 나누고, 같은 문장이 나온 행을 모두 기록했습니다. "총 3건"처럼 나오고, 누르면 5행, 19행, 23행이 모두 보여서 하나씩 찾지 않아도 됩니다.',
          textEn: 'The text is split into sentences, and every row a sentence appears in is recorded. It says “3 found”, and a press lists rows 5, 19 and 23, so nobody has to search.'
        },
        {
          titleKo: '학생 평가라서 서버로 보낼 수 없었습니다',
          titleEn: 'Student evaluations could not go to a server',
          textKo: '민감한 개인정보라 외부 서버를 쓰는 도구는 쓸 수 없었습니다. 그래서 엑셀을 올리지 않고 **브라우저 안에서만** 읽고 쓰게 만들었습니다.',
          textEn: 'They are sensitive personal data, so tools that upload were off-limits. The Excel file is read and written **only inside the browser**.'
        }
      ]
    },
    made: {
      headlineKo: '엑셀을 열면 2초 안에 겹치는 행이 보이고, 고친 파일을 바로 내려받습니다.',
      headlineEn: 'Open an Excel file, see the duplicate rows within 2 seconds, and download the corrected file.',
      flow: [
        { titleKo: '엑셀 열기 (전송 없음)', titleEn: 'Open Excel (no upload)' },
        { titleKo: 'NEIS 규격 바이트 계산', titleEn: 'Count bytes the NEIS way' },
        { titleKo: '문장 단위 중복 탐지', titleEn: 'Detect duplicate sentences' },
        { titleKo: '중복 행 번호 표시', titleEn: 'Show duplicate row numbers' },
        { titleKo: '수정 후 엑셀 내려받기', titleEn: 'Edit and download Excel' }
      ],
      does: [
        {
          titleKo: 'NEIS 규격 글자 수 계산',
          titleEn: 'Counts the way NEIS does',
          textKo: '길이 초과를 입력 전에 미리 확인',
          textEn: 'Text that is too long is caught before entry'
        },
        {
          titleKo: '중복 문장 찾기',
          titleEn: 'Finds duplicate sentences',
          textKo: '고치는 즉시 바이트 수와 중복 여부를 다시 계산',
          textEn: 'Every edit recounts the bytes and the duplicates right away'
        },
        {
          titleKo: '엑셀로 내려받기',
          titleEn: 'Back to Excel',
          textKo: '수정한 내용을 반영한 .xlsx 파일을 한 번에 저장',
          textEn: 'The corrected sheet downloads as one .xlsx file'
        }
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

  sources: {
    summaryKo: '선생님들의 엑셀을 그대로 받아, 규격 계산과 문장 비교로 처리했습니다.',
    summaryEn: 'The teachers’ own Excel files, processed with NEIS counting and sentence comparison.',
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
- 고친 내용에 바이트 수와 중복 확인 결과를 더해 새 엑셀 파일로 내려받습니다.`,
      contentEn: `### Reading Excel (SheetJS)
- The Excel file is parsed into a virtual workbook inside the browser.
- Hundreds of rows of text cells load into memory within 2 seconds, with no network transfer.

### Finding Duplicates
- A regular expression splits the text into sentences.
- Each sentence's count and row numbers are cached in a map, so a repeat is matched to its rows at once.

### Export
- The corrected text, with its byte counts and the duplicates found, downloads as a new Excel file.`
    }
  ]
};

export default neisCounter;
