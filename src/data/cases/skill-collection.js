import skillUniverse from '../../assets/images/skills/01_universe.webp';
import skillAsk from '../../assets/images/skills/02_ask.webp';
import skillPlanet from '../../assets/images/skills/03_skill.webp';
import skillList from '../../assets/images/skills/04_list.webp';

// =========================================================================
// 7. 스킬 컬렉션 (Skill Collection): 설치한 Claude 스킬을 모아 보여 주는 로컬 사이트
// =========================================================================
const skillCollection = {
  id: 'log-entry-skill-collection',
  category: 'Developer Tool & 3D Web',
  badgeTextKo: '완료 · 코드 공개',
  badgeTextEn: 'Completed · Open Source',
  badgeType: 'success',
  titleKo: '스킬 컬렉션 — 설치한 Claude 스킬을 3D 우주로 보고, 하고 싶은 일로 찾는 사이트',
  titleEn: 'Skill Collection — See Your Installed Claude Skills as a 3D Universe, and Find One by What You Want to Do',
  tabLabelKo: '스킬 컬렉션',
  tabLabelEn: 'Skill Collection',
  oneLinerKo: '컴퓨터에 설치한 Claude 스킬을 한곳에 모아 보여 주고, 하고 싶은 일을 적으면 맞는 스킬을 찾아 주는 로컬 사이트입니다.',
  oneLinerEn: 'A local site that gathers the Claude skills installed on a computer and, when you type what you want to do, finds the skill for it.',
  // The three things to know first, shown under the name: what it does, then the fact behind it
  highlights: [
    {
      titleKo: '문장으로 스킬 찾기',
      titleEn: 'Find a skill by a sentence',
      textKo: '하고 싶은 일을 적으면 맞는 스킬과 켜는 말을 안내',
      textEn: 'Type what you want to do and get the skill and the words that start it'
    },
    {
      titleKo: '출처별 자동 정리',
      titleEn: 'Grouped by source',
      textKo: '설치 기록을 읽어 스킬 74개를 저장소별로 묶음',
      textEn: 'Reads the install records and groups 74 skills by repository'
    },
    {
      titleKo: '3D 우주로 보기',
      titleEn: 'Seen as a 3D universe',
      textKo: '저장소는 은하, 스킬은 행성으로 표시',
      textEn: 'Repositories are galaxies and skills are planets'
    }
  ],
  roleKo: '개인 프로젝트 · 기획, 스킬 읽기 · 로컬 서버, 추천 계산, 3D 화면',
  roleEn: 'Personal Project · Planning, Skill Scanner & Local Server, Matching, 3D Interface',
  roleItemsKo: ['개인 프로젝트', '기획', '스킬 읽기 · 로컬 서버', '추천 계산', '3D 화면'],
  roleItemsEn: ['Personal Project', 'Planning', 'Skill Scanner & Local Server', 'Matching', '3D Interface'],
  period: '2026.12',
  periodEn: '2026.12',
  repoUrl: 'https://github.com/hope77-githhub/skill-collection',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['Python', 'JavaScript', 'three.js', 'GLSL'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['스킬 지침서 (SKILL.md)', '스킬 설치 기록', '한국어 설명집 (스킬 74개)'],
  dataUsedEn: ['Skill guides (SKILL.md)', 'Skill install records', 'Korean catalogue of 74 skills'],

  story: {
    problem: {
      headlineKo: '스킬이 늘수록 무엇이 설치돼 있고 어떻게 켜는지 알기 어려웠습니다.',
      headlineEn: 'The more skills were installed, the harder it was to tell what was there and how to use it.',
      pointsKo: [
        '흩어진 위치: 스킬은 직접 설치, 플러그인, 앱 기본, 프로젝트, 내장까지 **다섯 갈래**로 나뉘어 있습니다.',
        '외워야 하는 이름: 원하는 스킬을 콕 집어 쓰려면 **영어 이름**을 알고 있어야 합니다.',
        '보이지 않는 스킬: 같은 저장소에 **아직 설치하지 않은 스킬**이 더 있어도 컴퓨터에는 나타나지 않습니다.'
      ],
      pointsEn: [
        'Scattered places: skills come from **five sources**, namely direct installs, plugins, the desktop app, project folders, and those built into Claude Code.',
        'Names to remember: calling one particular skill means knowing **its exact name**.',
        'Skills you cannot see: a repository may hold more skills **that are not installed yet**, and nothing on the computer says so.'
      ]
    },
    approach: {
      headlineKo: '설치 기록만 읽어 정리하고, 이름 대신 하고 싶은 일로 찾게 했습니다.',
      headlineEn: 'Sort the skills from install records alone, and let people search by what they want to do instead of by name.',
      pointsKo: [
        '짐작하지 않기: 출처를 이름으로 추측하지 않고 **설치 기록에 적힌 저장소**로 묶습니다.',
        '읽기만 하기: 스킬 파일은 고치지 않습니다. 사이트도 **이 컴퓨터에서만** 열립니다.',
        '문장으로 찾기: 하고 싶은 일을 적으면 맞는 스킬과 **켜는 말**을 보여 줍니다.'
      ],
      pointsEn: [
        'No guessing: skills are grouped by **the repository in the install record**, never by what their names look like.',
        'Read only: skill files are never changed, and the site opens **only on this computer**.',
        'Search by sentence: type what you want to do, and it shows the skill and **the words that start it**.'
      ]
    },
    method: {
      headlineKo: '파일을 읽고, 저장소별로 묶고, 낱말을 비교해 추천합니다.',
      headlineEn: 'It reads the files, groups them by repository, and recommends by comparing words.',
      data: [
        {
          nameKo: '스킬 지침서 (SKILL.md)',
          nameEn: 'Skill guides (SKILL.md)',
          descKo: '스킬 이름과 설명, 단계 제목, 글 길이, 함께 든 실행 프로그램 수',
          descEn: 'Name, description, step headings, length, and the number of scripts inside'
        },
        {
          nameKo: '설치 기록',
          nameEn: 'Install records',
          descKo: '스킬 설치 도구와 Claude 앱이 남긴 파일에 적힌 GitHub 저장소 주소',
          descEn: 'GitHub addresses in the files left by the skill installer and the Claude app'
        },
        {
          nameKo: '한국어 설명집',
          nameEn: 'Korean catalogue',
          descKo: '스킬 74개의 쓰임새, 예시 문장, 일하는 순서와 추천용 낱말 887개',
          descEn: 'For 74 skills: purpose, example requests, working steps, and 887 keywords for matching'
        }
      ],
      methods: [
        {
          nameKo: '낱말 비교 추천',
          nameEn: 'Matching by words',
          descKo: '설명집 낱말과 두 글자씩 겹치는 정도를 더하고, 흔한 낱말일수록 점수를 낮춤',
          descEn: 'Adds up shared keywords and overlapping two-letter pieces, and scores common words lower'
        },
        {
          nameKo: '로컬 서버 (Python 표준 라이브러리)',
          nameEn: 'Local server (Python standard library)',
          descKo: '추가 패키지 없이 스킬 폴더를 읽어 화면에 전달',
          descEn: 'Reads the skill folders and serves the page with no extra packages'
        },
        {
          nameKo: '3D 우주 (three.js · GLSL)',
          nameEn: '3D universe (three.js, GLSL)',
          descKo: '하늘, 은하, 행성을 사진 파일 없이 셰이더 계산으로 그림',
          descEn: 'Draws the sky, galaxies, and planets in shaders, without any picture files'
        }
      ]
    },
    solution: {
      headlineKo: '저장소는 은하, 스킬은 행성으로 보여 주고 문장 하나로 스킬을 찾습니다.',
      headlineEn: 'Repositories became galaxies and skills became planets, and one sentence finds the right skill.',
      flow: [
        { titleKo: '스킬 폴더 읽기', titleEn: 'Read the skill folders' },
        { titleKo: '저장소별로 묶기', titleEn: 'Group by repository' },
        { titleKo: '한국어 설명 붙이기', titleEn: 'Add Korean descriptions' },
        { titleKo: '3D 우주로 보기', titleEn: 'Show as a 3D universe' },
        { titleKo: '하고 싶은 일로 찾기', titleEn: 'Find by what you want to do' }
      ],
      pointsKo: [
        '행성에 담은 정보: 지침서가 길수록 행성이 크고, 실행 프로그램이 든 스킬은 **고리**를 두릅니다.',
        '일하는 순서: 탐사선이 행성을 돌며 스킬이 하는 일을 **단계별로** 보여 줍니다.',
        '자동 반영: 새 스킬을 설치하고 사이트 창으로 돌아오면 **다시 읽어** 보여 줍니다.'
      ],
      pointsEn: [
        'Planets carry facts: the longer the guide, the bigger the planet, and a skill with scripts inside wears **a ring**.',
        'Order of work: a probe circles the planet and shows what the skill does **step by step**.',
        'Always current: install a new skill, return to the window, and the site **reads the folders again**.'
      ]
    },
    result: {
      headlineKo: '스킬 74개를 한곳에 모았고, 시험 문장 47개 모두 맞는 스킬이 첫 번째로 나왔습니다.',
      headlineEn: '74 skills are described in one place, and in all 47 test requests the right skill came first.',
      metrics: [
        {
          valueKo: '74개',
          valueEn: '74',
          labelKo: '한국어 설명을 붙인 스킬',
          labelEn: 'Skills described in Korean',
          noteKo: '예시 문장, 일하는 순서, 추천 낱말 포함',
          noteEn: 'With example requests, steps, and keywords'
        },
        {
          valueKo: '47 / 47',
          valueEn: '47 / 47',
          labelKo: '맞는 스킬이 첫 번째로 나온 시험 문장',
          labelEn: 'Test requests with the right skill first',
          noteKo: '저장소에 든 시험 문장 기준',
          noteEn: 'On the test requests kept in the repository'
        },
        {
          valueKo: '45개',
          valueEn: '45',
          labelKo: '통과한 자동 시험',
          labelEn: 'Automated tests passed',
          noteKo: '스킬 읽기, 추천, 서버, 저장소 확인',
          noteEn: 'Scanning, matching, server, repository check'
        },
        {
          valueKo: '0개',
          valueEn: '0',
          labelKo: '따로 설치할 패키지',
          labelEn: 'Packages to install',
          noteKo: 'Python 3만 있으면 인터넷 없이 실행',
          noteEn: 'Runs offline with Python 3 alone'
        }
      ]
    },
    lessons: {
      headlineKo: '추천은 맞히는 것만큼, 모를 때 모른다고 하는 것이 중요했습니다.',
      headlineEn: 'For a recommendation, saying "I am not sure" mattered as much as being right.',
      pointsKo: [
        '모를 때 구분하기: 점수가 낮으면 **딱 맞는 스킬이 없다**고 먼저 알리고 가까운 스킬만 보여 줍니다.',
        '없는 기능 거르기: 로고 제작처럼 맡을 스킬이 없는 부탁에는 **확실한 답을 내지 않습니다.**',
        '기록이 없으면 없다고 쓰기: 출처를 알 수 없는 스킬은 **"출처 기록 없음"**으로 묶습니다.'
      ],
      pointsEn: [
        'Mark the unsure ones: when scores are low, it first says **no skill fits exactly** and then shows only close ones.',
        'Do not promise what is not there: for a request no skill covers, such as making a logo, it **gives no firm answer**.',
        'Say when there is no record: skills of unknown origin are grouped as **"no source on record"**.'
      ],
      nextKo: ['처음 보는 문장에서도 맞는지 시험 문장 늘리기', 'Claude Code 업데이트로 늘어난 내장 스킬 목록 반영하기'],
      nextEn: ['Add test requests written by other people', 'Keep the list of built-in skills in step with Claude Code updates']
    }
  },

  sections: [
    {
      titleKo: '화면',
      titleEn: 'Screens',
      tocKo: '화면',
      tocEn: 'Screens',
      summaryKo: '우주, 추천, 스킬 설명, 목록까지 화면 4장입니다.',
      summaryEn: 'Four screens: the universe, a search, one skill, and the list.',
      highlight: true,
      contentKo: `### 세 단계로 다가가는 우주
- **은하**: 같은 GitHub 저장소에서 온 스킬 모음입니다.
- **행성**: 스킬 하나입니다. 아직 설치하지 않은 스킬은 어두운 암석으로 나옵니다.
- **탐사선**: 스킬이 일하는 순서를 따라 행성을 돕니다.

화면은 스킬 63개를 설치한 예시 컴퓨터에서 찍었습니다.`,
      contentEn: `### A Universe in Three Steps
- **Galaxy**: a set of skills from the same GitHub repository.
- **Planet**: one skill. Those not installed yet are shown as dark rocks.
- **Probe**: circles the planet along the skill's working steps.

The pictures were taken on an example computer with 63 skills installed. The site's own text is in Korean.`,
      screenshots: [
        {
          src: skillUniverse,
          wide: true,
          titleKo: '1. 전체 화면: 저장소마다 은하 하나',
          titleEn: '1. The Whole Universe: One Galaxy per Repository',
          descKo: '왼쪽에는 모음집과 스킬 개수가 나옵니다.\n설치하지 않은 스킬이 남은 저장소는 "7개 중 1개 설치"처럼 표시합니다.',
          descEn: 'The collections and their sizes are listed on the left. Where some skills are not installed yet, it says so, such as "1 of 7 installed".'
        },
        {
          src: skillAsk,
          titleKo: '2. 하고 싶은 일로 찾기',
          titleEn: '2. Finding by What You Want to Do',
          descKo: '"에러가 나는데 원인을 모르겠어"라고 적으면 디버깅 스킬을 추천합니다.',
          descEn: 'Typing "I get an error and do not know why" brings up the debugging skill.'
        },
        {
          src: skillPlanet,
          titleKo: '3. 스킬 설명과 일하는 순서',
          titleEn: '3. One Skill and Its Steps',
          descKo: '켜는 말과 직접 부르는 이름은 눌러서 복사합니다.\n탐사선은 지금 설명하는 단계에 섭니다.',
          descEn: 'The words that start the skill can be copied with one press. The probe stops at the step being explained.'
        },
        {
          src: skillList,
          titleKo: '4. 목록으로 보기',
          titleEn: '4. As a List',
          descKo: '모음집별, 쓰임새별로 묶어 봅니다. 3D를 켤 수 없는 브라우저에서는 이 화면이 먼저 나옵니다.',
          descEn: 'Grouped by collection or by purpose. Browsers that cannot show 3D start here.'
        }
      ]
    },
    {
      titleKo: '스킬 읽기 · 저장소별 묶기',
      titleEn: 'Reading Skills & Grouping by Repository',
      tocKo: '읽기 · 묶기',
      tocEn: 'Reading & grouping',
      summaryKo: '흩어진 스킬 폴더를 읽고, 설치 기록으로 출처를 확인하는 방법입니다.',
      summaryEn: 'How the scattered folders are read, and how the source is taken from install records.',
      contentKo: `### 읽는 곳
- 직접 설치한 폴더, 플러그인, 데스크톱 앱, 프로젝트 폴더에서 SKILL.md를 찾습니다.
- Claude Code 내장 스킬은 파일이 없어서 설명집에 적은 목록 25개를 씁니다.

### 출처 확인
- \`.skill-lock.json\`, \`skills-lock.json\`, 플러그인 목록에 적힌 GitHub 주소를 읽습니다.
- 주소가 같은 스킬을 한 모음집으로 묶습니다.
- 기록이 없는 스킬은 "출처 기록 없음"으로 따로 둡니다.

### 설치하지 않은 스킬
- \`python3 main.py --check-repos\`를 실행할 때만 GitHub에서 저장소의 스킬 목록을 확인합니다.
- 결과를 파일에 적어 두므로, 평소에는 인터넷 없이 열립니다.`,
      contentEn: `### Where It Looks
- It finds SKILL.md files in directly installed folders, plugins, the desktop app, and project folders.
- Skills built into Claude Code have no files, so a list of 25 in the catalogue is used.

### Where a Skill Came From
- GitHub addresses are read from \`.skill-lock.json\`, \`skills-lock.json\`, and the plugin list.
- Skills with the same address form one collection.
- Skills with no record are kept apart as "no source on record".

### Skills Not Installed Yet
- Only \`python3 main.py --check-repos\` goes to GitHub, to list the skills in each repository.
- The result is kept in a file, so day to day the site opens without the internet.`
    },
    {
      titleKo: '추천 계산',
      titleEn: 'How It Recommends',
      tocKo: '추천 계산',
      tocEn: 'Matching',
      summaryKo: 'AI 없이 낱말을 비교해 점수를 매기는 방법입니다.',
      summaryEn: 'How requests are scored by comparing words, without AI.',
      contentKo: `### 점수를 더하는 세 가지
- **설명집 낱말**: "모달", "부드럽게"처럼 미리 적어 둔 낱말이 문장에 있으면 더합니다.
- **두 글자 겹침**: 한글을 두 글자씩 잘라 비교합니다. "모달이", "모달을"처럼 조사가 붙어도 겹칩니다.
- **스킬 이름**: 이름을 직접 적으면 크게 더합니다.

### 흔한 낱말은 낮게
- 여러 스킬에 나오는 낱말일수록 점수를 낮춥니다.
- 1등 점수의 42%에 못 미치는 스킬은 보여 주지 않습니다.

### 한계
- Claude가 실제로 스킬을 고르는 방식과는 다릅니다. 낱말이 겹치지 않으면 틀릴 수 있습니다.`,
      contentEn: `### Three Things Add to the Score
- **Catalogue keywords**: words written down in advance, such as "modal" or "smoothly", found in the request.
- **Two-letter overlap**: Korean is compared in two-letter pieces, so a word still matches when a particle is attached.
- **The skill's name**: typing the name itself adds a lot.

### Common Words Count Less
- The more skills a word appears in, the less it adds.
- Skills below 42% of the top score are not shown.

### Limits
- This is not how Claude itself picks a skill. If no words overlap, the answer can be wrong.`
    },
    {
      titleKo: '로컬 서버와 안전',
      titleEn: 'The Local Server & Safety',
      tocKo: '서버 · 안전',
      tocEn: 'Server & safety',
      summaryKo: '이 컴퓨터 밖에서는 스킬 내용을 읽을 수 없게 한 방법입니다.',
      summaryEn: 'How the skill files are kept from anything outside this computer.',
      contentKo: `- 서버는 \`127.0.0.1\`에서만 열립니다. 다른 주소로 들어온 요청은 거절합니다.
- 원문을 볼 때 파일 경로를 받지 않습니다. 찾아 둔 스킬의 식별 이름만 받습니다.
- 스킬 파일의 내용은 화면에 글자로만 넣어, 코드로 실행되지 않습니다.
- 웹 폴더 밖의 파일을 여는 주소는 자동 시험으로 막혀 있는지 확인합니다.`,
      contentEn: `- The server listens on \`127.0.0.1\` only, and turns away requests that arrive under any other address.
- To show a guide it never takes a file path, only the id of a skill it has already found.
- What is inside a skill file is put on the page as plain text, so it cannot run as code.
- Automated tests check that addresses leading outside the web folder are refused.`
    }
  ]
};

export default skillCollection;
