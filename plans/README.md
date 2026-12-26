# 애니메이션 수정 계획

커밋 `33109be`를 기준으로 사이트의 움직임을 점검하고 쓴 계획입니다. 계획 하나가 문제 하나를 다룹니다. 다섯 계획은 모두 적용했습니다. 각 문서에는 지금 코드, 목표 값, 순서, 건드리지 않을 것, 확인 방법이 모두 들어 있어 그 문서만 보고 작업할 수 있습니다.

| 순서 | 계획 | 내용 | 중요도 | 상태 |
|---|---|---|---|---|
| 1 | [001](001-keep-mini-game-keys-in-the-game.md) | 미니게임을 쓰지 않을 때 화살표 키와 Ctrl+A를 페이지에 돌려준다 | HIGH | DONE |
| 2 | [002](002-make-garage-panel-interruptible.md) | 개러지 패널을 여는 도중에 닫아도 튀지 않게 한다 | HIGH | DONE |
| 3 | [003](003-dismiss-sheet-on-a-flick.md) | 휴대폰 시트가 보통 속도로 쓸어내려도 닫히게 한다 | MEDIUM | DONE |
| 4 | [005](005-bring-garage-project-list-in-as-one.md) | 개러지의 프로젝트 목록을 한 덩어리로 올린다 | MEDIUM | DONE |
| 5 | [004](004-add-press-feedback-to-rows.md) | 목록 줄과 메뉴를 누를 때 반응하게 한다 | MEDIUM | DONE |

## 순서와 관계

- 다섯 계획은 서로 기다릴 필요가 없습니다. 효과가 크고 고칠 양이 적은 순서입니다.
- 002와 005는 둘 다 `src/styles/world.css`를 고칩니다. 동시에 하지 말고 하나씩 합니다. 먼저 한 쪽 때문에 줄 번호가 밀리므로 선택자 이름으로 찾습니다.
- `src/styles/motion.css`는 어느 계획에서도 고치지 않습니다. transitions.dev 레시피를 그대로 옮겨 둔 파일입니다.

## 찾았지만 계획을 쓰지 않은 것

| 중요도 | 위치 | 내용 |
|---|---|---|
| MEDIUM | `src/styles/world.css:1711`, `:1829` | 개러지의 프로젝트 화면에서 나올 때 `ease-in`으로 사라지고, 개러지로 돌아오기까지 약 0.64초가 걸린다 |
| LOW | `src/components/landing/SubBoard.jsx:75` | 교체 보드의 불빛이 바뀌는 도중에 다른 일을 고르면 앞의 것이 갑자기 끝난 모습으로 바뀐다 |
| LOW | `src/styles/ui.css:1694` | 움직임 줄이기 설정에서 페이드까지 거의 다 없어진다. 시트 뒤 배경의 페이드도 사라진다 |
| LOW | `src/styles/components.css:9`, `:5256`, `:5424`, `:5450` | `transition: all`이 네 곳에서 쓰인다 |
| LOW | `src/styles/world.css:557`, `:1740`, `src/styles/paddock-lounge.css:118`, `src/styles/landing.css:878` | 공통 토큰 대신 손으로 적은 곡선이 있다 |

## 움직임을 더하면 좋은 곳

- 개러지의 프로젝트 목록: 올라올 때는 움직이는데 닫을 때는 바로 사라진다 (`src/components/world/GarageWorld.jsx:566`).
- 홈의 주소 복사 버튼: 글자가 바뀌면서 폭이 129px에서 150px로 뛰고, 옆 링크가 21px 밀린다 (`src/components/landing/LeadSection.jsx:76`).
- 개러지의 프로젝트 화면에서 이전과 다음: 그림이 방향 없이 바로 바뀐다. 프로젝트 페이지에는 방향이 있다 (`src/components/world/GarageWorld.jsx:197`).
