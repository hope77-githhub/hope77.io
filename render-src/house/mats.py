# What everything is made of. tex: the picture set in tex/, tint multiplies its colour, rough is added to its roughness.
hexlin = lambda s: tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(s[i:i + 2], 16) / 255 for i in (1, 3, 5)))
DOOR = ['#7f60d8', '#3b7de6', '#e23a2c', '#23935c', '#e6aa2e', '#df79a5', '#24a0ae']  # the projects' colours, as in showTexts.js
M = {
    'travertine': dict(tex='travertine'), 'concrete': dict(tex='concrete', tint=(.92, .92, .93)), 'concrete.dark': dict(tex='concrete', tint=(.36, .37, .39)),
    'oak': dict(tex='oak', tint=(.92, .90, .88)), 'oak.pale': dict(tex='oak', tint=(1.25, 1.28, 1.34)), 'oak.dark': dict(tex='oak', tint=(.30, .25, .22)),
    'veneer': dict(tex='veneer', tint=(.95, .92, .90)), 'veneer.pale': dict(tex='veneer', tint=(1.22, 1.25, 1.30)), 'veneer.dark': dict(tex='veneer', tint=(.30, .25, .22)),
    'stone': dict(tex='stone', tint=(1.12, 1.03, .90)), 'stone.dark': dict(tex='stone', tint=(.20, .205, .215)), 'moss': dict(tex='moss'), 'gravel': dict(tex='gravel', tint=(1.7, 1.56, 1.32)),
    'plaster': dict(tex='plaster'),
    'bronze': dict(col=(.060, .047, .038), rough=.42, metal=.6), 'steel': dict(col=(.52, .53, .55), rough=.32, metal=1), 'black': dict(col=(.022, .022, .024), rough=.5),
    'white': dict(col=(.78, .78, .77), rough=.45), 'rubber': dict(col=(.018, .018, .019), rough=.75), 'leather': dict(col=(.235, .105, .050), rough=.48),
    'linen': dict(tex='carpet', tint=(.95, .90, .82)), 'rug': dict(tex='carpet', tint=(.20, .20, .215)),
    'pond': dict(col=(.010, .020, .020), rough=.06), 'bark': dict(tex='bark', tint=(.72, .68, .64)), 'bark.pale': dict(tex='bark', tint=(1.3, 1.3, 1.3)),
    'glow.warm': dict(glow=(1.0, .78, .52), power=9), 'glow.cool': dict(glow=(.86, .93, 1.0), power=9),
}
for i, c in enumerate(DOOR):
    l = hexlin(c); M[f'door{i}'] = dict(col=l, rough=.38); M[f'glow.door{i}'] = dict(glow=l, power=7)
# the walls and ceilings of the rooms
for i, (w, c) in enumerate([('#3f3668', '#3b3650'), ('#c9d6e6', '#f0f3f6'), ('#2c4288', '#1a1c24'), ('#1f4a3a', '#22342b'), ('#e0a32e', '#f2f3ee'), ('#f0d3c8', '#f7ece6'), ('#2a4657', '#0d141a')]):
    M[f'plaster.w{i}'] = dict(tex='plaster', tint=tuple(v / .78 for v in hexlin(w))); M[f'plaster.c{i}'] = dict(tex='plaster', tint=tuple(v / .78 for v in hexlin(c)))
M['oak.floor'] = dict(tex='oak', tint=(.98, .95, .93)); M['moss.turf'] = dict(tex='moss', tint=(.9, 1.15, .8)); M['moss.lawn'] = dict(tex='moss', tint=(.9, .9, .85))
_f = lambda s, **kw: dict(col=hexlin(s), rough=kw.pop('rough', .6), **kw)
M.update({'foam.a': _f('#4b4766', rough=.95), 'foam.b': _f('#6f62a8', rough=.95), 'foam.c': _f('#2c2a38', rough=.95), 'foam.d': _f('#17171b', rough=.95), 'file.a': _f('#2f62b0'), 'file.b': _f('#7fa6d8'), 'file.c': _f('#4b5563'), 'file.d': _f('#dbe3ec'),
    'book.a': _f('#d98ea8'), 'book.b': _f('#7d97b8'), 'book.c': _f('#efe3da'), 'book.d': _f('#b9647f'), 'paper': _f('#f1eee8', rough=.9), 'yellow': _f('#e9b92c', rough=.45), 'navy': _f('#16275c'), 'rim': dict(col=(.045, .045, .05), rough=.32, metal=.7), 'key': _f('#2a2b2f'), 'net': _f('#e8e8e4', rough=.8), 'chalk': _f('#eceee6', rough=.9), 'cone': _f('#e2703a', rough=.5),
    'cloth.red': _f('#b3202c', rough=.85), 'cloth.green': _f('#1f7a4b', rough=.85), 'cloth.blue': _f('#25408f', rough=.85), 'slate': _f('#23222c', rough=.8), 'slate.blue': _f('#22344f', rough=.8), 'slate.navy': _f('#1b2236', rough=.8), 'slate.green': _f('#24443a', rough=.8), 'slate.turf': _f('#2f4a2c', rough=.8), 'slate.night': _f('#14222b', rough=.8),
    'pitch.white': _f('#eef0ec', rough=.35), 'pitch.green': _f('#123f2d', rough=.45), 'planet.sand': _f('#cda878', rough=.8), 'planet.blue': _f('#2b6a8f', rough=.7), 'planet.teal': _f('#4fb3b3', rough=.7), 'planet.violet': _f('#8f74d0', rough=.7), 'planet.red': _f('#c0563a', rough=.8), 'planet.grey': _f('#9aa0a6', rough=.9), 'planet.ring': _f('#b8a284', rough=.8),
    'glow.violet': dict(glow=(.72, .62, 1), power=6), 'glow.red': dict(glow=(1, .10, .06), power=4), 'glow.teal': dict(glow=(.16, .78, .95), power=6), 'glow.star': dict(glow=(.9, .95, 1), power=4), 'pane': dict(glow=(.95, .98, 1), power=3), 'frame.about': _f('#cfc8bd')})
for i, c in enumerate(['#f0463a', '#f2a53a', '#4fd07e', '#4a9bf5', '#d8dde8']): M[f'led{i}'] = dict(glow=hexlin(c), power=2.5); M[f'frame.cert{i}'] = _f('#f3efe6')
for s in ('voice.voice', 'telemetry.high', 'telemetry.low', 'telemetry.order', 'telemetry.radio', 'dressing.card', 'office.laptop', 'planets.laptop'): M['screen.' + s] = dict(glow={'office.laptop': (.8, .85, .9), 'dressing.card': (.03, .16, .11)}.get(s, (.05, .07, .12)), power=.35)      # as dark as what will be on them
M.update({'leaf.maple': dict(tex='maple', alpha=1, tint=(.54, 1.35, 1.2)), 'leaf.green': dict(tex='broad', alpha=1, tint=(.8, .85, .8)), 'grass': dict(tex='blades', alpha=1), 'rock': dict(tex='concrete', tint=(.52, .53, .54))})
M['glow.moon'] = dict(glow=(1, .88, .70), power=3.2)
M.update({'cast': dict(tex='cast'), 'cast.dark': dict(tex='cast', tint=(.30, .31, .33)), 'lead': dict(col=(.155, .165, .175), rough=.55, metal=.4), 'alu': dict(col=(.74, .75, .77), rough=.42, metal=.2), 'alu.under': dict(col=(.66, .665, .675), rough=.46, metal=.35)})
for i, c in enumerate(DOOR): l = hexlin(c); M[f'rug.{i}'] = dict(tex='carpet', tint=tuple(.10 + .55 * v for v in l))
M.update({f'cart.{i}': _f(c, rough=.5) for i, c in enumerate(('#b6a3f5', '#eec49a', '#8fdda6', '#6fa3ef', '#f2897c', '#8ee6d4', '#f4c257', '#c3e37c', '#f5a6c8'))})      # the labels of the cartridges (props.py)
M.update({'console': dict(col=(.70, .68, .62), rough=.38), 'button.a': _f('#e8a33a', rough=.35), 'button.b': _f('#2f8f9a', rough=.35)})
M.update({'own': dict(col=(.45, .45, .46), rough=.38, own=1), 'own.wall': dict(tex='plaster', tint=(.80, .80, .81), own=.55), 'own.rug': dict(tex='carpet', tint=(.34, .34, .36), own=.6), 'screen.showcase.main': dict(glow=(.05, .07, .12), power=.35)})
M['dome'] = dict(glow=(1, 1, 1), power=1)   # the pane over the slit: it spreads what the sky and the sun give it
M.update({'bronze.pale': dict(col=(.30, .20, .11), rough=.36, metal=.85), 'glass': dict(col=(1, 1, 1), rough=0, clear=1)})

# the villa, the galleries of white brick, and the park
M.update({'brick': dict(tex='brick'), 'paver': dict(tex='paver', tint=(.80, .84, .86)), 'slates': dict(tex='slates', tint=(.85, .85, .88)), 'lawn': dict(tex='lawn', tint=(.72, .78, .66)),
    'plank': dict(tex='oak', tint=(.98, .80, .60)), 'beam': dict(tex='veneer', tint=(.80, .58, .38)), 'post': dict(tex='veneer', tint=(.155, .125, .105)), 'felt': dict(tex='gravel', tint=(.30, .31, .32)),
    'render': dict(tex='plaster', tint=(.96, .955, .94)), 'granite': dict(tex='stone', tint=(.72, .73, .74)), 'granite.split': dict(tex='concrete', tint=(.50, .49, .49)), 'pave': dict(tex='stone', tint=(.86, .84, .80)), 'pebble': dict(tex='gravel', tint=(1.15, 1.08, .98)),
    'pane.dark': dict(col=(.020, .025, .030), rough=.04), 'door': dict(col=(.035, .075, .070), rough=.35), 'brass': dict(col=(.72, .50, .22), rough=.28, metal=1), 'patina': dict(col=(.085, .062, .040), rough=.38, metal=.75),
    'steel.dark': dict(col=(.030, .031, .034), rough=.45, metal=.3), 'steel.rust': dict(col=(.175, .068, .032), rough=.78), 'marble': dict(col=(.74, .73, .70), rough=.35), 'beechbark': dict(tex='beechbark', tint=(1.05, 1.03, 1.0)), 'sea': dict(col=(.012, .040, .062), rough=.12),
    'leaf.willow': dict(tex='willow', alpha=1, tint=(.95, 1.0, .85)), 'leaf.creeper': dict(tex='maple', alpha=1, tint=(.48, 1.15, 1.05)), 'glow.brass': dict(glow=(1, .80, .52), power=5)})
M.update({'leaf.beech': dict(tex='broad', alpha=1, tint=(.62, .78, .60)), 'leaf.oak': dict(tex='broad', alpha=1, tint=(.95, .92, .70))})
M.update({'boards': dict(tex='veneer', tint=(.62, .60, .56)), 'coast': dict(glow=(.52, .62, .72), power=1)})
M['lawn']['tint'] = (.86, .84, .78); M['leaf.green']['tint'] = (.95, 1.0, .95); M['leaf.oak']['tint'] = (1.12, 1.03, .85); M['leaf.beech']['tint'] = (.88, .98, .82)
M['plank']['tint'] = (1.08, 1.0, .88); M['beam']['tint'] = (.98, .85, .68); M['post']['tint'] = (.24, .185, .15); M['paver']['tint'] = (.90, .98, .98); M['felt']['tint'] = (.36, .37, .375); M['steel.rust']['col'] = (.20, .085, .045)
M['steel.rust']['col'] = (.165, .066, .034); M['lawn']['tint'] = (.80, .80, .66)
M['paver']['tint'] = (.90, .97, 1.0)
M.update({'walnut': dict(tex='veneer', tint=(.155, .105, .078)), 'linen.bud': dict(col=(.62, .60, .55), rough=.9)})      # the board of the plan on the desk, and the buds of the twigs beside it

# the rooms, each in the colours of its project
_l = lambda s, k=1: tuple(k * v for v in hexlin(s))
M.update({'floor.voice': dict(tex='carpet', tint=(.15, .13, .235)), 'floor.checks': dict(tex='plaster', tint=(.80, .87, .97)), 'asphalt': dict(tex='carpet', tint=(.115, .118, .128)), 'floor.dressing': dict(tex='carpet', tint=(.10, .20, .155)), 'floor.stripe': dict(tex='carpet', tint=(.135, .27, .205)), 'floor.planets': dict(tex='carpet', tint=(.07, .15, .20)), 'orbit': _f('#4f93a3', rough=.9), 'night.band': _f('#17303d', rough=.7),
    'felt.violet': _f('#2e2748', rough=.95), 'bar': _f('#a99fd6', rough=.7), 'seat': _f('#1a191f', rough=.55), 'pane.dark': dict(col=(.020, .025, .030), rough=.04), 'rack': _f('#20262e', rough=.5), 'rack.face': _f('#39424e', rough=.45), 'light.table': dict(glow=(.80, .91, 1), power=1.3), 'glow.blue': dict(glow=(.35, .62, 1), power=5), 'glass.red': _f('#f0b3ab', rough=.2), 'tile.bad': _f('#e0352b', rough=.4),
    'carbon': dict(col=(.030, .031, .034), rough=.28, metal=.2), 'leather.black': _f('#17171a', rough=.6), 'card.bronze': dict(col=_l('#b27a4e'), rough=.34, metal=.55), 'card.silver': dict(col=_l('#c3c8cf'), rough=.30, metal=.55), 'card.gold': dict(col=_l('#e6b64c'), rough=.30, metal=.55), 'card.mint': dict(col=_l('#86e6cf'), rough=.30, metal=.25), 'card.dark': _f('#16201c', rough=.4), 'card.deep': _f('#0f3528', rough=.45), 'glow.green': dict(glow=(.16, 1, .48), power=5),
    'car.blue': dict(col=_l('#16308f'), rough=.24, metal=.25), 'lit.green': dict(glow=(.12, .95, .42), power=1.1), 'lit.red': dict(glow=(1, .07, .04), power=1.5), 'sign.green': dict(glow=(.10, 1, .42), power=2.2), 'shirt.red': _f('#c8372d', rough=.5), 'shirt.blue': _f('#25408f', rough=.5), 'badge': dict(col=_l('#b98a3a'), rough=.42, metal=.35), 'slide': _f('#0f1730', rough=.45),
    'zone': _f('#f0b429', rough=.7), 'gold': dict(col=_l('#d9a441'), rough=.30, metal=.7), 'gold.pale': dict(col=_l('#ecc878'), rough=.38, metal=.5), 'sheet.dark': _f('#1d2430', rough=.42), 'sheet.pale': _f('#e8ebee', rough=.45), 'paper.sheet': _f('#f6f0e2', rough=.9), 'squares': _f('#c9674f', rough=.9), 'mark.pink': _f('#f3a9c4', rough=.85), 'mark.red': _f('#eda79c', rough=.85), 'ink': _f('#23252e', rough=.9), 'pencil': _f('#d3302c', rough=.35), 'graphite': _f('#2b2b2e', rough=.4), 'board.green': _f('#2f5a47', rough=.8)})
for i, c in enumerate(['#d9473c', '#e89a34', '#45b873', '#4489e0', '#d5d9e3']): M[f'role{i}'] = _f(c, rough=.5)        # the five places of a team, as on the screen of its room
for i, c in enumerate(['#f3f6f9', '#dbe6f3', '#b4cdec', '#7ea8e2', '#3b7de6']): M[f'tile{i}'] = _f(c, rough=.38)       # the values of a match
