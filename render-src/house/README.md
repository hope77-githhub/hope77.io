# 건물 소스

홈 건물의 모양, 재질, 빛을 만드는 파이썬 코드입니다. 사이트를 고치거나 프로젝트를 추가할 때는 필요하지 않고, 방이나 벽, 나무를 바꿀 때만 씁니다.

## 준비

파이썬 3.13에 `bpy`(Blender), `numpy`, `scipy`, `pillow`를 설치합니다. 그래픽 카드는 없어도 됩니다.

## 순서

```bash
cd render-src/house
mkdir -p tex out web look
python textures.py            # 재질 그림 (tex/)
python webtex.py              # 재질 그림을 웹용으로 줄여 src/assets/house/tex에 저장
python photos.py 사진폴더      # 그중 벽돌, 나무, 돌, 잔디 등을 실제 사진으로 바꿈. webtex.py 다음에 돌립니다
python leaves.py 사진폴더      # 나뭇가지 그림을 실제 잎 사진으로 바꿈. webtex.py 다음에 돌립니다
python sky.py 하늘폴더         # 하늘 사진 세 장 (src/assets/house/sky)
python wood.py                # 멀리 보이는 나무 그림
python preview.py views=top4,desk,r0   # 미리보기 (look/)
python export.py              # 건물 모양 (web/house.json, web/house.bin.gz)
bash bakeall.sh 6             # 빛 계산 (out/). 1은 빠른 확인용, 클수록 잡티가 줄어듭니다
bash clean.sh                 # 잡티를 없애고 그림으로 저장 (web/)
cp web/house.json web/house.bin.gz web/light.json ../../src/assets/house/
cp web/*.webp ../../src/assets/house/light/
```

CPU 네 개로 `bakeall.sh 1`이 20분쯤 걸리고, 숫자에 비례해 길어집니다. 방 하나만 바꿨다면 `bake.py`와 `denoise.py`에 그 방 이름만 적으면 됩니다. 단, 면의 수나 크기가 바뀌면 `export.py`도 함께 돌려야 빛 그림의 자리가 맞습니다.

그래픽카드가 있으면 훨씬 빠릅니다. 예를 들어 저택만 AMD 그래픽카드로 계산할 때는 `CARD=HIP python bake.py 192 sky,lamps,sunA,sunB,sunC 7 0 1 villa`로 2분이 걸립니다. NVIDIA는 `CARD=OPTIX`입니다.

## 입장 영상과 실사 사진

첫 화면의 입장 영상(`src/assets/video/entry`)과 휴대폰에서 보이는 장소별 사진(`src/assets/house/places`)도 같은 건물을 Blender로 찍은 것입니다. 건물이나 공원, 프로젝트 목록을 바꿨다면 다시 만들어야 화면이 서로 맞습니다.

```bash
node tell.mjs                                                   # 서 있는 자리와 전등 자리 (places.json, lamps.json)
CARD=HIP python film.py light=day shape=wide w=1600 n=36 out=film/day-wide     # 낮·밤, 가로·세로(w=810) 네 벌
python join.py film/day-wide ../../src/assets/video/entry/entry-wide-day.mp4 5500   # 세로는 3200
CARD=HIP python film.py light=day shape=wide w=1920 n=160 views=front out=front     # 영상이 시작되는 정지 화면. 세로는 w=1080
python album.py front ../../src/assets/house/first
CARD=HIP python places.py light=day shape=tall w=1080 n=80 out=places/tall-day      # 가로는 w=1920
python album.py places ../../src/assets/house/places            # 사진을 웹용으로 저장
```

영상 한 벌은 420장이고, 그래픽카드로 30분쯤 걸립니다. 중간에 멈춰도 이미 찍은 장은 건너뜁니다.

전시실은 길의 오른쪽이나 왼쪽에 놓이고, 왼쪽에 놓일 때는 반 바퀴 돌아갑니다. 하늘빛과 전등은 어느 쪽이든 같지만 해는 드는 방향이 달라서, 해의 빛 그림만 두 벌(`-R`, `-L`)을 만듭니다.

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `museum.py` | 저택, 유리 복도, 전시실, 끝 홀. 치수는 맨 위에 모여 있고 `plan.js`와 같습니다 |
| `props.py` | 방마다 놓이는 물건과 전등, 안내 데스크, 라운지 |
| `park.py` | 나무, 조각, 호수, 테라스, 바닷가 |
| `shapes.py`, `shapes.json` | 방에 놓이는 글자, 손글씨, 문양, 사람 모형의 윤곽 |
| `cardump.js`, `car.py`, `car.json.gz` | F125 방에 세운 자동차. 차고의 자동차(`garageCar.js`)에서 모양과 색만 가져와 면을 줄인 것입니다 |
| `textures.py`, `mats.py` | 재질 그림과 색 |
| `photos.py` | 실제 표면을 찍은 사진으로 만든 재질 그림 |
| `leaves.py` | 스캔한 잎을 한 장씩 얹어 만든 나뭇가지 그림과 잎마다의 기울기 |
| `sky.py`, `hdr.py` | 하늘 사진을 브라우저용으로 저장 |
| `kit.py` | 상자, 관, 곡면 같은 기본 도형과 빛 그림의 자리 배치 |
| `layout.py` | 해의 위치, 빛 그림의 크기 |
| `bake.py`, `denoise.py` | 빛 계산과 정리 |
| `export.py` | 브라우저가 읽는 파일로 저장 |
| `wood.py` | 멀리 보이는 나무를 그림 두 장으로 저장 |
| `cull.py`, `hidden.json` | 빛이 전혀 닿지 않는 면(바닥에 붙은 가구 밑 등)을 찾아 빼는 목록. 첫 빛 계산 뒤에 한 번만 돌립니다. 방 하나만 새로 꾸몄다면 `python cull.py room.voice`처럼 그 방만 적습니다 |
| `film.py`, `filmway.py` | 입장 영상. 카메라가 지나는 자리는 `filmway.py`에 있습니다 |
| `places.py`, `album.py` | 장소별 실사 사진과 웹용 저장 |
| `join.py` | 영상의 장면을 잇고 mp4로 저장 |
| `tell.mjs`, `extras.js` | 페이지에만 있는 것(서 있는 자리, 전등, 안내 데스크 평면도)을 렌더러에 알려 줌 |
| `blend.py`, `preview.py` | Blender에 넘기기, 미리보기 |

방을 새로 꾸미려면 `props.py`에 함수를 하나 만들어 `FURNISH`에 넣고, `museum.py`의 `ROOMS`에 이름을 더합니다. 그다음 `src/components/landing/house/plan.js`의 `FURNISHED`에서 프로젝트와 그 이름을 잇고, `route.js`의 `MAIN`에 어디를 볼지 적습니다.

## 사진 출처

모두 저작권 표시 없이 쓸 수 있는 CC0 사진입니다. 원본은 크기가 커서 저장소에 넣지 않았습니다.

| 쓰는 곳 | 출처 |
| --- | --- |
| 하늘(낮, 노을, 밤) | Poly Haven `kloofendal_48d_partly_cloudy_puresky`, `qwantani_sunset_puresky`, `qwantani_moonrise_puresky` (4K HDR) |
| 벽돌, 바닥, 지붕, 나무, 벽, 돌, 나무껍질 | Poly Haven `whitewashed_brick`, `red_brick_floor`, `grey_roof_tiles_02`, `laminate_floor_03`, `oak_veneer_01`, `painted_plaster_wall`, `rock_face_03`, `bark_brown_02`, `japanese_sycamore` (1K) |
| 잔디, 대리석, 카펫, 자갈 | ambientCG `Grass005`, `Marble012`, `Carpet016`, `Gravel041` (1K) |
| 나뭇잎(초록 잎, 단풍잎) | ambientCG `LeafSet024`, `LeafSet028` (1K PNG) |

재질 사진은 이름이 같은 폴더에 `c`(색), `n`(노멀), `r`(거칠기), `a`(틈새 그늘), `d`(높이) `.jpg`로 넣습니다.
