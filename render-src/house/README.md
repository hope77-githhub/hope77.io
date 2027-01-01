# 건물 소스

홈 건물의 모양, 재질, 빛을 만드는 파이썬 코드입니다. 사이트를 고치거나 프로젝트를 추가할 때는 필요하지 않고, 방이나 벽, 나무를 바꿀 때만 씁니다.

## 준비

파이썬 3.13에 `bpy`(Blender), `numpy`, `scipy`, `pillow`를 설치합니다. 그래픽 카드는 없어도 됩니다.

## 순서

```bash
cd render-src/house
mkdir -p tex out web look
python textures.py            # 재질 그림 (tex/)
python clouds.py              # 구름의 모양 (tex/clouds_n.webp)
python webtex.py              # 재질 그림을 웹용으로 줄여 src/assets/house/tex에 저장
python wood.py                # 멀리 보이는 나무 그림
python preview.py views=top4,desk,r0   # 미리보기 (look/)
python export.py              # 건물 모양 (web/house.json, web/house.bin.gz)
bash bakeall.sh 6             # 빛 계산 (out/). 1은 빠른 확인용, 클수록 잡티가 줄어듭니다
bash clean.sh                 # 잡티를 없애고 그림으로 저장 (web/)
cp web/house.json web/house.bin.gz web/light.json ../../src/assets/house/
cp web/*.webp ../../src/assets/house/light/
```

CPU 네 개로 `bakeall.sh 1`이 20분쯤 걸리고, 숫자에 비례해 길어집니다. 방 하나만 바꿨다면 `bake.py`와 `denoise.py`에 그 방 이름만 적으면 됩니다. 단, 면의 수나 크기가 바뀌면 `export.py`도 함께 돌려야 빛 그림의 자리가 맞습니다.

전시실은 길의 오른쪽이나 왼쪽에 놓이고, 왼쪽에 놓일 때는 반 바퀴 돌아갑니다. 하늘빛과 전등은 어느 쪽이든 같지만 해는 드는 방향이 달라서, 해의 빛 그림만 두 벌(`-R`, `-L`)을 만듭니다.

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `museum.py` | 저택, 유리 복도, 전시실, 끝 홀. 치수는 맨 위에 모여 있고 `plan.js`와 같습니다 |
| `props.py` | 방마다 놓이는 물건과 전등, 안내 데스크, 라운지 |
| `park.py` | 나무, 조각, 호수, 테라스, 바닷가 |
| `textures.py`, `mats.py` | 재질 그림과 색 |
| `clouds.py` | 구름의 모양. 네 변이 서로 이어지는 그림 한 장입니다 |
| `kit.py` | 상자, 관, 곡면 같은 기본 도형과 빛 그림의 자리 배치 |
| `layout.py` | 해의 위치, 빛 그림의 크기 |
| `bake.py`, `denoise.py` | 빛 계산과 정리 |
| `export.py` | 브라우저가 읽는 파일로 저장 |
| `wood.py` | 멀리 보이는 나무를 그림 두 장으로 저장 |
| `cull.py`, `hidden.json` | 빛이 전혀 닿지 않는 면(바닥에 붙은 가구 밑 등)을 찾아 빼는 목록. 첫 빛 계산 뒤에 한 번만 돌립니다 |
| `blend.py`, `preview.py` | Blender에 넘기기, 미리보기 |

방을 새로 꾸미려면 `props.py`에 함수를 하나 만들어 `FURNISH`에 넣고, `museum.py`의 `ROOMS`에 이름을 더합니다. 그다음 `src/components/landing/house/plan.js`의 `FURNISHED`에서 프로젝트와 그 이름을 잇고, `route.js`의 `MAIN`에 어디를 볼지 적습니다.
