# Builds the series' one hospital diorama. Run: blender -b -P build_hospital.py -- <out.glb> [cover.png camera-name]
# Every object is named "<group>__<part>"; the video code shows or hides parts by group, so episodes can grow the same model.
import bpy, sys, math
from mathutils import Vector
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else 'hospital.glb'

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
M = {}
def mat(name, hexc, rough=0.75, metal=0.0, alpha=1.0, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    c = tuple(int(hexc[i:i+2], 16) / 255 for i in (1, 3, 5))
    c = tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c) + (1,)
    b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if alpha < 1: b.inputs['Alpha'].default_value = alpha; m.blend_method = 'BLEND'
    if emit: b.inputs['Emission Color'].default_value = c; b.inputs['Emission Strength'].default_value = emit
    M[name] = m; return m
for n, c, *r in [('soil', '#B07A55'), ('soil2', '#8E5E40'), ('grass', '#8CCB7A'), ('grass2', '#6FB36A'), ('road', '#5E6670'), ('line', '#F4F1E8'),
                 ('white', '#F5F3EE'), ('wall', '#E9EEF0'), ('teal', '#2BA3A8'), ('teal2', '#1C7C84'), ('glass', '#9ED8E6', 0.15, 0, 0.45),
                 ('floor', '#DDE6E8'), ('orfloor', '#BFE3E0'), ('steel', '#A9B4BC', 0.4, 0.6), ('duct', '#8FD3F0', 0.5, 0.3), ('gas', '#3FAE62', 0.5, 0.2),
                 ('orange', '#FF8A3D'), ('red', '#E4412B'), ('yellow', '#FFC94A'), ('trunk', '#7A5236'), ('leaf', '#5DAF5E'), ('leaf2', '#4C9B57'),
                 ('house', '#F2E3C9'), ('roofr', '#C9674A'), ('win', '#FFE6A3', 0.5, 0, 1, 2.5), ('dark', '#2E3A44'), ('water', '#5DB7D8', 0.2), ('blueline', '#3B8FE0'), ('purple', '#7B5CC4'), ('panel', '#FFF4DE', 0.5, 0, 1, 4.0), ('winband', '#5E9FB8', 0.15, 0.2)]:
    mat(n, c, *r)

def obj(o, name, m, bevel=0.0, seg=3):
    o.name = name; o.data.name = name
    o.data.materials.append(M[m])
    if bevel:
        b = o.modifiers.new('bv', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'
    bpy.ops.object.shade_smooth() if False else None
    return o
def box(name, c, s, m, bevel=0.05, seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=c); o = bpy.context.object; o.scale = s
    bpy.ops.object.transform_apply(scale=True); return obj(o, name, m, bevel, seg)
def cyl(name, c, r, h, m, v=32, bevel=0.03, rot=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=h, location=c, rotation=rot or (0, 0, 0)); o = bpy.context.object
    o = obj(o, name, m, bevel); bpy.ops.object.shade_smooth(); return o
def sph(name, c, r, m, sub=3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=r, location=c); o = obj(bpy.context.object, name, m); bpy.ops.object.shade_smooth(); return o
def cone(name, c, r, h, m):
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=r, depth=h, location=c); o = obj(bpy.context.object, name, m); bpy.ops.object.shade_smooth(); return o
def pipe(name, pts, r, m):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 4; cu.use_fill_caps = True
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for p, q in zip(sp.points, pts): p.co = (*q, 1)
    o = bpy.data.objects.new(name, cu); sc.collection.objects.link(o); o.data.materials.append(M[m])
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target='MESH'); o.select_set(False); return o

# ---- site: a 30 x 30 board, soil sides, grass top, road at the front (+y is back, x right; viewer looks from -y)
box('site__soil', (0, 0, -0.9), (30, 30, 1.8), 'soil', 0.25, 4)
box('site__soil_band', (0, 0, -1.55), (30.05, 30.05, 0.5), 'soil2', 0.2, 3)
box('site__grass', (0, 0, 0.04), (29.6, 29.6, 0.1), 'grass', 0.04)
box('site__road', (0, -12.6, 0.1), (29.6, 3.6, 0.06), 'road', 0.02)
for i in range(7): box(f'site__dash{i}', (-12 + i * 4, -12.6, 0.14), (1.6, 0.18, 0.02), 'line', 0)
box('site__walk', (0, -10.3, 0.1), (29.6, 1.0, 0.06), 'line', 0.02)
import random; random.seed(7)
trees = [(-13, 8), (-13, 3), (-13, -2), (-13, -7), (13, -7), (12.5, -2.5), (-9, 12.5), (-4, 13), (2, 13), (-12, 12.6), (13, 12.6), (-6.5, -8.6), (6.5, -8.6), (-10.5, -8.6), (10.5, -8.6)]
for k, (x, y) in enumerate(trees):
    h = 0.9 + random.random() * 0.5
    cyl(f'site__trunk{k}', (x, y, 0.1 + h / 2), 0.12, h, 'trunk', 12, 0.02)
    sph(f'site__leaf{k}', (x, y, 0.1 + h + 0.55), 0.75 + random.random() * 0.25, 'leaf' if k % 2 else 'leaf2', 4)
box('site__signpost', (-4, -9.2, 0.6), (0.12, 0.12, 1.1), 'trunk', 0.02)
box('site__sign', (-4, -9.25, 1.3), (2.6, 0.1, 1.0), 'white', 0.04)

# ---- city: houses along the back edge outside the plot line, windows light up (blackout scene switches them)
for k, x in enumerate([-11, -7.5, 9, 12.2]):
    box(f'city__house{k}', (x, 11.2, 0.75), (2.4, 2.0, 1.3), 'house', 0.06)
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=1.9, depth=1.0, location=(x, 11.2, 1.9), rotation=(0, 0, math.pi / 4))
    o = obj(bpy.context.object, f'city__roof{k}', 'roofr', 0.03); o.scale = (1.0, 0.85, 1); bpy.ops.object.transform_apply(scale=True)
    for j, dx in enumerate((-0.5, 0.5)): box(f'city__win{k}_{j}', (x + dx, 10.18, 0.85), (0.45, 0.06, 0.45), 'win', 0)

# ---- plan: clean (blue) and dirty (orange) paths drawn on the ground before the building rises
pipe('plan__clean', [(-6, -9.6, 0.16), (-6, -3, 0.16), (-2, -3, 0.16), (-2, 3, 0.16)], 0.14, 'blueline')
pipe('plan__dirty', [(7.5, 9, 0.16), (7.5, 2, 0.16), (3, 2, 0.16), (3, -1, 0.16)], 0.14, 'orange')
box('plan__outline', (0, 0, 0.12), (14.2, 10.2, 0.02), 'line', 0)
box('plan__outline_in', (0, 0, 0.13), (13.8, 9.8, 0.02), 'grass', 0)

# ---- building: podium 14 x 10 (floors 1-2), tower 9 x 7 (floors 3-6). The front (-y) face is cut away.
FH = 1.25
def storey(g, z, w, d, x0=0, y0=0, floormat='floor'):
    box(f'{g}__slab', (x0, y0, z + 0.08), (w, d, 0.16), 'white', 0.05)
    box(f'{g}__back', (x0, y0 + d / 2 - 0.08, z + FH / 2 + 0.08), (w, 0.16, FH), 'wall', 0.03)
    box(f'{g}__left', (x0 - w / 2 + 0.08, y0, z + FH / 2 + 0.08), (0.16, d, FH), 'wall', 0.03)
    box(f'{g}__right', (x0 + w / 2 - 0.08, y0, z + FH / 2 + 0.08), (0.16, d, FH), 'wall', 0.03)
    box(f'{g}__glassL', (x0 - w / 2 + 0.2, y0, z + FH / 2 + 0.1), (0.04, d * 0.8, FH * 0.55), 'glass', 0)
    for i in range(3): box(f'{g}__light{i}', (x0 - w / 3 + i * w / 3, y0, z + FH - 0.025), (w / 3.6, d * 0.5, 0.03), 'panel', 0)  # just under the next slab
    box(f'{g}__winR', (x0 + w / 2 + 0.01, y0, z + FH * 0.6), (0.04, d * 0.86, FH * 0.42), 'winband', 0.01)
    box(f'{g}__winB', (x0, y0 + d / 2 + 0.01, z + FH * 0.6), (w * 0.9, 0.04, FH * 0.42), 'winband', 0.01)
    for i in range(5): box(f'{g}__col{i}', (x0 - w / 2 + 0.25 + i * (w - 0.5) / 4, y0 - d / 2 + 0.25, z + FH / 2 + 0.08), (0.22, 0.22, FH), 'white', 0.03)
z1, z2 = 0.12, 0.12 + FH
storey('f1', z1, 14, 10); storey('f2', z2, 14, 10)
for k in range(4): storey(f'f{k + 3}', 0.12 + FH * (k + 2), 9, 7, 2, 1)
box('roof__slab', (2, 1, 0.12 + FH * 6 + 0.1), (9.2, 7.2, 0.2), 'white', 0.06)
box('roof__podium', (0, 0, 0.12 + FH * 2 + 0.06), (14, 10, 0.12), 'white', 0.05)  # kept below the tower slab: coplanar solids render black in Cycles
box('roof__parapet', (2, 1 + 3.55, 0.12 + FH * 6 + 0.35), (9.2, 0.1, 0.3), 'teal', 0.02)
# ER canopy at the front left, teal band
box('f1__canopy', (-5, -6.2, 1.05), (4.2, 2.6, 0.14), 'teal', 0.05)
for x in (-6.8, -3.2): cyl(f'f1__canopy_post{int(x)}', (x, -7.2, 0.55), 0.08, 0.95, 'steel', 12)
box('f2__band', (0, -4.98, z2 + FH + 0.02), (14, 0.06, 0.2), 'teal', 0)

# ---- rooms: OR on floor 2 left, wards on tower floors, lobby on floor 1
box('or__floor', (-4, -1, z2 + 0.17), (4.6, 4.2, 0.02), 'orfloor', 0)
for nm, c, s in [('wb', (-4, 1.05, z2 + 0.7), (4.6, 0.1, 1.1)), ('wl', (-6.25, -1, z2 + 0.7), (0.1, 4.2, 1.1)), ('wr', (-1.75, -1, z2 + 0.7), (0.1, 4.2, 1.1))]:
    box(f'or__{nm}', c, s, 'white', 0.02)
box('or__table', (-4, -1.2, z2 + 0.45), (0.6, 1.6, 0.12), 'steel', 0.03)
cyl('or__table_leg', (-4, -1.2, z2 + 0.3), 0.08, 0.3, 'steel', 12)
cyl('or__lamp', (-4, -1.2, z2 + 1.15), 0.35, 0.08, 'white', 24)
cyl('or__lamp_arm', (-4, -1.2, z2 + 1.28), 0.03, 0.22, 'steel', 8)
for i in range(2): box(f'or__machine{i}', (-5.4 + i * 2.8, 0.3, z2 + 0.5), (0.5, 0.4, 0.7), 'teal2', 0.04)
for k in range(4):
    zz = 0.12 + FH * (k + 2)
    for i in range(3):
        x = -0.8 + i * 2.4
        box(f'f{k+3}__bed{i}', (x, 3.4, zz + 0.38), (0.9, 1.6, 0.2), 'white', 0.06)
        box(f'f{k+3}__blanket{i}', (x, 3.1, zz + 0.5), (0.92, 1.0, 0.06), 'teal', 0.03)
        box(f'f{k+3}__div{i}', (x + 1.2, 3.2, zz + 0.6), (0.06, 1.8, 0.9), 'wall', 0.01)
box('f1__desk', (2.5, -2.5, z1 + 0.45), (3.2, 0.7, 0.7), 'teal', 0.06)
box('f1__desk_top', (2.5, -2.5, z1 + 0.82), (3.4, 0.8, 0.06), 'white', 0.03)

# ---- air and gas: ducts across floor 2 ceiling and up to rooftop AHU; green O2 line to the OR
pipe('air__main', [(-6.5, 3.5, z2 + 1.2), (-4, 3.5, z2 + 1.2), (-4, 0.5, z2 + 1.2)], 0.18, 'duct')
pipe('air__riser', [(-6.5, 3.5, z2 + 1.2), (-6.5, 3.5, z2 + FH + 0.5)], 0.18, 'duct')
box('air__ahu', (-5, 3.2, z2 + FH + 0.65), (2.6, 1.4, 0.9), 'steel', 0.08)
box('air__hepa', (-4, -1.2, z2 + 1.3), (1.4, 1.0, 0.06), 'duct', 0.02)
pipe('gas__o2', [(6.6, 4.5, 0.4), (6.6, 4.5, z2 + 1.05), (-1.9, 4.5, z2 + 1.05), (-1.9, 0.5, z2 + 1.05), (-3.3, 0.5, z2 + 1.05)], 0.06, 'gas')
cyl('gas__tank', (9.6, 3.2, 1.3), 0.6, 2.4, 'white', 24)
cyl('gas__tank2', (10.9, 3.2, 1.1), 0.5, 2.0, 'white', 24)

# ---- power: transformer + generator with exhaust, cable to the building
box('power__gen', (10, -3.5, 0.7), (2.6, 1.4, 1.2), 'yellow', 0.1)
cyl('power__stack', (10.9, -3.2, 1.9), 0.12, 1.4, 'steel', 12)
box('power__xfmr', (10, -6, 0.55), (1.4, 1.2, 0.9), 'dark', 0.06)
for i in range(3): box(f'power__fin{i}', (10.75, -6.3 + i * 0.3, 0.55), (0.1, 0.18, 0.7), 'steel', 0.01)
pipe('power__cable', [(8.7, -3.5, 0.2), (7.2, -3.5, 0.2)], 0.07, 'orange')

# ---- backyard: chiller plant + cooling towers, wastewater tanks, laundry and kitchen block
box('back__chiller', (-10, 4.5, 0.75), (3.2, 2.0, 1.3), 'steel', 0.1)
for i in range(2):
    cyl(f'back__tower{i}', (-11 + i * 2, 7.6, 0.8), 0.75, 1.4, 'white', 32)
    cyl(f'back__fan{i}', (-11 + i * 2, 7.6, 1.55), 0.55, 0.1, 'dark', 24)
for i in range(3): cyl(f'back__wwt{i}', (7.5 + i * 2.0, 8.5, 0.5), 0.8, 0.8, 'water' if i == 1 else 'teal2', 32)
box('back__laundry', (11.5, 4.5, 0.9), (3.4, 2.6, 1.6), 'house', 0.08)
box('back__laundry_band', (11.5, 3.18, 1.45), (3.4, 0.05, 0.25), 'purple', 0)

# ---- fire: smoke barrier across floor 4 with a door, red zone marker on the left half
zf = 0.12 + FH * 3
box('fire__barrier', (2, 1, zf + 0.72), (0.14, 7, FH), 'orange', 0.02)
box('fire__door', (2, -1.5, zf + 0.55), (0.18, 1.0, 0.9), 'red', 0.02)

# ---- access: door frames in four colours (public / semi / restricted / sterile)
for i, (m, x) in enumerate([('blueline', 3.5), ('yellow', 0.5), ('orange', -1.6), ('red', -4)]):
    box(f'access__door{i}', (x, -4.7 if i == 0 else -3.05, (z2 if i == 3 else z1) + 0.6), (1.0, 0.1, 1.0), m, 0.03)

# ---- mesh data for the video: one binary file of triangles (position + normal, y-up) and a JSON index per object
def export_mesh(path):
    import json, struct
    dg = bpy.context.evaluated_depsgraph_get(); idx = []; buf = bytearray()
    for o in sorted(bpy.data.objects, key=lambda o: o.name):
        if o.type != 'MESH': continue
        me = o.evaluated_get(dg).to_mesh(); me.transform(o.matrix_world)
        try: me.calc_normals_split()
        except AttributeError: pass
        me.calc_loop_triangles()
        start = len(buf) // 24
        for t in me.loop_triangles:
            for li, vi in zip(t.loops, t.vertices):
                v = me.vertices[vi].co; n = me.loops[li].normal if t.use_smooth else t.normal
                buf += struct.pack('<6f', v.x, v.z, -v.y, n.x, n.z, -n.y)
        m = o.material_slots[0].material if o.material_slots else None
        idx.append([o.name, m.name if m else 'white', start, len(buf) // 24 - start])
        o.evaluated_get(dg).to_mesh_clear()
    mats = {}
    for m in bpy.data.materials:
        b = m.node_tree.nodes['Principled BSDF'].inputs
        mats[m.name] = dict(c=[round(x, 4) for x in b['Base Color'].default_value[:3]], r=round(b['Roughness'].default_value, 3), m=round(b['Metallic'].default_value, 3),
                            a=round(b['Alpha'].default_value, 3), e=round(b['Emission Strength'].default_value, 3))
    open(path + '.bin', 'wb').write(bytes(buf)); json.dump(dict(objects=idx, materials=mats), open(path + '.json', 'w'))
    print('MESH', len(idx), 'objects', len(buf) // 24, 'vertices')
export_mesh(OUT.replace('.glb', '-mesh'))

# ---- export (modifiers applied)
for o in bpy.data.objects: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_apply=True, export_yup=True, export_lights=False, export_cameras=False)
print('EXPORTED', OUT, len(bpy.data.objects))
bpy.ops.wm.save_as_mainfile(filepath=OUT.replace('.glb', '.blend'))
