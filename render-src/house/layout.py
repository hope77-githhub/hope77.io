# Which surfaces share a picture of light, where the sun stands, and the whole building put together.
import math
from kit import pack
import museum
ATLAS = {n: {'villa': 2048, 'gate': 256}.get(n, 1024) for n in museum.PIECES}   # a picture of light for every piece, and its size
SUNS = {'sunA': .2, 'sunB': .5, 'sunC': .8}
NORTH, LEAN = math.radians(37.57), math.radians(-10); HALF = math.acos(-math.tan(NORTH) * math.tan(LEAN))
def sun_at(share):
    """The way to the sun at a share of the day, as walk/sunPath.js has it. The front looks west, and the sun comes up out of the sea."""
    hour = (2 * share - 1) * HALF; high = math.sin(NORTH) * math.sin(LEAN) + math.cos(NORTH) * math.cos(LEAN) * math.cos(hour); flat = math.sqrt(1 - high * high)
    turn = math.atan2(math.sin(hour), math.cos(hour) * math.sin(NORTH) - math.tan(LEAN) * math.cos(NORTH)); east, north = -math.sin(turn) * flat, -math.cos(turn) * flat
    return (-north, east, high)
BARE = ('glass', 'pond', 'dome', 'leaf', 'grass', 'glow', 'screen', 'pane', 'sea', 'lawn')      # what has no light of its own to keep
def assemble(n=7, scale=1.0, trees=True, flip=False):
    """The building for n projects, every piece's surfaces in their places in its picture."""
    for a, size in ATLAS.items():
        ps = museum.piece(a)[0]
        # the other pieces keep their places as they are until their light is worked out anew
        for p in ps: p['bake'] = p['mat'].split('.')[0] not in BARE
        if 'lm' not in ps[0]: [p.__setitem__('lm', p['L'] * 0) for p in ps]; print(a, 'pixels per metre', round(pack([p for p in ps if p['bake']], int(size * scale), least=2.5 if a == 'villa' else 0), 1), flush=True)
    return museum.build(n, trees, flip)
