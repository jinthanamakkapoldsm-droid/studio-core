# Builds the village where the series' patients live, as extra parts next to the hospital model (same materials, same export format).
# Run: blender -b -P build_village.py -- village.glb     Writes village-mesh.bin/.json next to it.
# Boards (Blender x, y): village at (-60, 0), the road to town at (-60, -60), grandma's home in front of the hospital at (0, -23).
import os, sys, random
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'build_hospital.py')).read()
exec(src[:src.index('# ---- site:')])                                             # materials and the box/cyl/... helpers
exec(src[src.index('def export_mesh'):src.index("export_mesh(OUT")])
for n, c, *r in [('wood', '#A8703F'), ('wood2', '#7F4F2B'), ('thatch', '#B5533C'), ('paddy', '#A9D65C'), ('paddy2', '#93C94E'), ('dirt', '#D8B384'),
                 ('truck', '#3E7CB1'), ('tyre', '#23292E', 0.9), ('townwall', '#C9D3DA'), ('townwall2', '#D9CDBB'), ('lampw', '#FFF1B8', 0.5, 0, 1, 6.0)]:
    mat(n, c, *r)
random.seed(11)

def board(g, x, y, w, d, top='grass'):
    box(f'{g}__soil', (x, y, -0.9), (w, d, 1.8), 'soil', 0.25, 4)
    box(f'{g}__soilband', (x, y, -1.55), (w + .05, d + .05, 0.5), 'soil2', 0.2, 3)
    box(f'{g}__grass', (x, y, 0.04), (w - .4, d - .4, 0.1), top, 0.04)
def tree(g, k, x, y, s=1.0):
    h = (0.9 + random.random() * 0.5) * s
    cyl(f'{g}__trunk{k}', (x, y, 0.1 + h / 2), 0.12 * s, h, 'trunk', 12, 0.02)
    sph(f'{g}__leaf{k}', (x, y, 0.1 + h + 0.55 * s), (0.75 + random.random() * 0.25) * s, 'leaf' if k % 2 else 'leaf2', 4)
def gable(name, x, y, z, w, d, h, m, over=.35):
    """Pitched roof, ridge along x."""
    W, D = w / 2 + over, d / 2 + over
    v = [(-W, -D, 0), (W, -D, 0), (W, D, 0), (-W, D, 0), (-W, 0, h), (W, 0, h)]
    me = bpy.data.meshes.new(name); me.from_pydata([(a + x, b + y, c + z) for a, b, c in v], [], [(3, 2, 1, 0), (0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5)])
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); return obj(o, name, m, 0.04)
def stilt_house(g, x, y, s=1.0):
    """Wooden house on low posts: porch and steps toward the viewer (-y)."""
    f = lambda a, b, c: (x + a * s, y + b * s, c * s)
    q = lambda a, b, c: (a * s, b * s, c * s)
    for i, (a, b) in enumerate([(-1.7, -1.9), (1.7, -1.9), (-1.7, 1.2), (1.7, 1.2), (0, -1.9), (0, 1.2)]): box(f'{g}__post{i}', f(a, b, .4), q(.18, .18, .75), 'wood2', .02)
    box(f'{g}__deck', f(0, -.35, .82), q(4.0, 3.7, .14), 'wood', .03)
    box(f'{g}__walls', f(0, .4, 1.65), q(3.6, 2.0, 1.55), 'wood', .04)
    for i in range(5): box(f'{g}__plank{i}', f(0, -.612, 1.1 + i * .29), q(3.6, .03, .03), 'wood2', 0)
    box(f'{g}__door', f(-.5, -.63, 1.45), q(.75, .06, 1.15), 'wood2', .02)
    for i, a in enumerate((.95, )): box(f'{g}__win{i}', f(a, -.64, 1.65), q(.75, .06, .6), 'win', 0)
    gable(f'{g}__roof', x, y - .25 * s, 2.4 * s, 3.8 * s, 3.4 * s, 1.15 * s, 'thatch', .4 * s)
    for i, a in enumerate((-1.7, 1.7)): box(f'{g}__rail{i}', f(a, -1.35, 1.2), q(.08, 1.6, .08), 'wood2', .01)
    for i in range(3): box(f'{g}__step{i}', f(-.5, -2.4 - i * .28, .68 - i * .24), q(1.0, .3, .1), 'wood', .02)
def small_house(g, k, x, y):
    box(f'{g}__house{k}', (x, y, .75), (2.2, 1.8, 1.3), 'house' if k % 2 else 'wood', .05)
    gable(f'{g}__roof{k}', x, y, 1.4, 2.2, 1.8, .85, 'thatch', .25)
    box(f'{g}__win{k}_0', (x + .45, y - .92, .85), (.5, .06, .45), 'win', 0)
    box(f'{g}__sdoor{k}', (x - .45, y - .92, .6), (.5, .06, .9), 'wood2', 0)
def paddies(g, x, y, nx, ny, w, d):
    for i in range(nx):
        for j in range(ny):
            cx, cy = x + i * (w + .3), y + j * (d + .3)
            box(f'{g}__pad{i}_{j}', (cx, cy, .13), (w, d, .1), 'paddy' if (i + j) % 2 else 'paddy2', .03)
            for r in range(4): box(f'{g}__rice{i}_{j}_{r}', (cx, cy - d / 2 + (r + .5) * d / 4, .25), (w * .88, .12, .2), 'paddy2' if (i + j) % 2 else 'paddy', .04)

# ---- village
V = -60
board('village', V, 0, 30, 30)
box('village__road', (V, -9.5, .11), (29.6, 2.6, .06), 'dirt', .02)
box('village__lane', (V - .5, -5.6, .11), (1.1, 5.4, .05), 'dirt', .02)
stilt_house('hut', V, 0, 1.15)
paddies('village', V - 12, 4.5, 3, 3, 3.3, 2.8); paddies('village', V + 5.4, 6.5, 3, 2, 2.7, 2.8)
for k, (x, y) in enumerate([(-9.5, -4.8), (9.5, -4.6), (11, 1.2), (-11, -.4), (5.6, 2.8)]): small_house('nb', k, V + x, y)
for k, (x, y) in enumerate([(-4.2, 2.6), (4.2, -1.2), (-5.2, -2.2), (3.2, 3.4), (-13, -6.6), (13, -6.8), (-13.2, 13.2), (0, 12.8), (13, 13), (-6, -12.6), (6.5, -12.8), (12, -12.4)]): tree('village', k, V + x, y, 1.15)

# ---- the way to town: a long strip, village end on the left, town and its hospital on the right
R = -60
board('trip', V, R, 64, 13)
box('trip__road', (V, R - 2.5, .11), (63.6, 2.8, .06), 'road', .02)
for i in range(15): box(f'trip__dash{i}', (V - 30 + i * 4.3, R - 2.5, .15), (1.6, .14, .02), 'line', 0)
small_house('trip', 0, V - 28, R + 2.5); small_house('trip', 1, V - 24.5, R + 3.2)
paddies('trip', V - 20, R + 1.2, 6, 2, 3.4, 1.8)
for k in range(9): tree('trip', k, V - 21 + k * 3.6, R + (5.3 if k % 2 else -5.3), 1.0)
def tower(k, x, y, w, d, h, m):
    box(f'town__blk{k}', (x, y, h / 2 + .1), (w, d, h), m, .06)
    for j in range(int(h / 1.1)): box(f'town__band{k}_{j}', (x, y - d / 2 - .01, .85 + j * 1.1), (w * .84, .04, .5), 'winband', 0)
tower(0, V + 13, R + 3, 3, 3, 3.6, 'townwall2'); tower(1, V + 16.8, R + 3.6, 3, 2.6, 5.4, 'townwall'); tower(2, V + 29.6, R + 3.4, 3, 3, 4.4, 'townwall2')
tower(3, V + 23.2, R + 2.9, 7.6, 3.6, 7.8, 'white')                                  # the town's own hospital: plain, no red cross
box('town__canopy', (V + 23.2, R + .4, 1.25), (3.6, 1.5, .14), 'teal', .04)
for i, a in enumerate((-1.6, 1.6)): cyl(f'town__cpost{i}', (V + 23.2 + a, R - .2, .65), .07, 1.1, 'steel', 12)
box('town__crown', (V + 23.2, R + 1.08, 7.75), (7.62, .06, .5), 'teal', 0)

# ---- grandma's home as a small island in front of the hospital: house vs hospital, and "close to home" at the end
H = -23.5
board('home', 0, H, 13, 9)
stilt_house('home', -2.2, H + .6, .95)
box('home__path', (2.8, H + 1.6, .11), (1.1, 5.6, .05), 'dirt', .02)
box('home__bridge', (2.8, H + 6.6, .02), (1.3, 4.6, .14), 'wood', .03)               # joins the island to the hospital's road
for k, (x, y) in enumerate([(-5.4, 2.6), (5.2, 1.8), (4.9, -2.8), (-5.3, -2.6)]): tree('home', k, x, H + y, .95)

# ---- pickup, modelled at the origin heading +x; the film moves the whole group
box('truck__body', (0, 0, .5), (2.5, 1.05, .42), 'truck', .08)
box('truck__cab', (.35, 0, .92), (.95, .98, .55), 'truck', .12)
box('truck__glass', (.35, 0, .97), (.7, 1.0, .3), 'winband', .02)
box('truck__bedL', (-.7, .48, .8), (1.05, .07, .22), 'truck', .02); box('truck__bedR', (-.7, -.48, .8), (1.05, .07, .22), 'truck', .02)
for i, (a, b) in enumerate([(.8, .5), (.8, -.5), (-.8, .5), (-.8, -.5)]): cyl(f'truck__wheel{i}', (a, b, .28), .26, .18, 'tyre', 24, .03, (math.pi / 2, 0, 0))
for i, b in enumerate((.34, -.34)): box(f'truck__lamp{i}', (1.26, b, .55), (.05, .2, .14), 'lampw', 0)

export_mesh(OUT.replace('.glb', '-mesh'))
bpy.ops.wm.save_as_mainfile(filepath=OUT.replace('.glb', '.blend'))
