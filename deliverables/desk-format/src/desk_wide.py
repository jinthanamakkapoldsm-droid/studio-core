# The desk that does not exist, bright version: a 16:9 monitor seen at an angle, like a phone clip of a real desk.
# SCREEN=<picture> puts that picture on the screen as light; without it the screen is black, for compositing a clip.
# Props, wood, wall and room light: Poly Haven (CC0), fetched by src/get_assets.py into $PH.
# PH=<folder> blender -b ../hospital-series/model/hospital.blend -P src/desk_wide.py -- <plate.png> [samples] [scale%]
import bpy, sys, os, math, json, random
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view
a = sys.argv[sys.argv.index('--') + 1:]; OUT = a[0]; SAMPLES = int(a[1]) if len(a) > 1 else 64; PCT = int(a[2]) if len(a) > 2 else 100
sc = bpy.context.scene; random.seed(4); C = sc.collection
# the hospital becomes a small model that stands on the desk
hub = bpy.data.objects.new('hub', None); C.objects.link(hub)
for o in list(bpy.data.objects):
    if o.type in ('LIGHT', 'CAMERA'): bpy.data.objects.remove(o)
    elif o is not hub:
        if o.name.split('__')[0] == 'plan': o.hide_render = True
        if o.parent is None: o.parent = hub
hub.scale = [.0066] * 3; hub.location = (.30, .02, .0150); hub.rotation_euler[2] = math.radians(-24)
def mat(n, c, rough=.6, metal=0, emit=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = emit
    return m
def fin(o, n, m, bevel=0, par=None):
    o.name = n; o.data.materials.clear(); o.data.materials.append(m)
    if bevel: q = o.modifiers.new('b', 'BEVEL'); q.width = bevel; q.segments = 4
    for p in o.data.polygons: p.use_smooth = True
    o.data.use_auto_smooth = True
    if par: o.parent = par
    return o
def box(n, p, s, m, b=.002, rot=0, par=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p, rotation=(0, 0, math.radians(rot))); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False); return fin(o, n, m, b, par)
def cyl(n, p, r, h, m, b=.001, r2=None, rot=(0, 0, 0), v=64):
    bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r, radius2=r if r2 is None else r2, depth=h, location=p, rotation=rot); return fin(bpy.context.object, n, m, b)
PH = os.environ['PH']
def pbr(n, size, rot=0, bump=1, tint=None):
    m = mat(n, (1, 1, 1)); t = m.node_tree; b = t.nodes['Principled BSDF']; N = t.nodes.new; co = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = [1 / size] * 3; mp.inputs['Rotation'].default_value = rot; t.links.new(co.outputs['Object'], mp.inputs[0])
    def img(f, c):
        i = N('ShaderNodeTexImage'); i.image = bpy.data.images.load(f'{PH}/{n}/{f}.jpg'); i.image.colorspace_settings.name = c; i.projection = 'BOX'; i.projection_blend = .1; t.links.new(mp.outputs[0], i.inputs[0]); return i.outputs[0]
    d = img('Diffuse', 'sRGB')
    if tint: x = N('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.inputs[7].default_value = (*tint, 1); t.links.new(d, x.inputs[6]); d = x.outputs[2]
    nm = N('ShaderNodeNormalMap'); nm.inputs[0].default_value = bump
    t.links.new(d, b.inputs['Base Color']); t.links.new(img('Rough', 'Non-Color'), b.inputs['Roughness']); t.links.new(img('nor_gl', 'Non-Color'), nm.inputs[1]); t.links.new(nm.outputs[0], b.inputs['Normal']); return m
def prop(n, p, rot=0, s=1, only=None, drop=()):
    old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{PH}/{n}/{n}.gltf'); new = [o for o in bpy.data.objects if o not in old]; e = bpy.data.objects.new(n, None); C.objects.link(e)
    for o in new:
        if o.type == 'MESH' and ((only and o.name.split('.')[0] not in only) or o.name in drop): o.hide_render = True
        if o.parent is None: o.parent = e
    e.location = p; e.rotation_euler = [math.radians(q) for q in (rot if isinstance(rot, tuple) else (0, 0, rot))]; e.scale = [s] * 3; return e
WOOD = pbr('white_oak_veneer', .9, (0, 0, math.pi / 2), .5, (1.0, .97, .90)); FELT = pbr('denim_fabric_05', .25, (0, 0, 0), .8, (2.1, 2.05, 1.95))
WALL = mat('wall', (.66, .62, .56), .85); t = WALL.node_tree; nz = t.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 260; nz.inputs['Detail'].default_value = 6; bp = t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .10; bp.inputs['Distance'].default_value = .002   # rolled paint
t.links.new(nz.outputs[0], bp.inputs['Height']); t.links.new(bp.outputs[0], t.nodes['Principled BSDF'].inputs['Normal'])
def screen_mat():
    m = mat('off', (.004, .004, .005), .22); f = os.environ.get('SCREEN')
    if f:
        t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(f); i.extension = 'CLIP'; c = t.nodes.new('ShaderNodeTexCoord'); p = t.nodes.new('ShaderNodeMapping'); x = t.nodes.new('ShaderNodeSeparateXYZ'); k = t.nodes.new('ShaderNodeCombineXYZ')
        t.links.new(c.outputs['Generated'], x.inputs[0]); t.links.new(x.outputs[0], k.inputs[0]); t.links.new(x.outputs[2], k.inputs[1]); t.links.new(k.outputs[0], i.inputs[0])
        b = t.nodes['Principled BSDF']; t.links.new(i.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = float(os.environ.get('SE', 1.15))
    return m
BLACK, DARK, METAL, WHITE = mat('black', (.012, .013, .015), .42), mat('dark', (.03, .035, .04), .5), mat('metal', (.42, .42, .43), .32, 1), mat('wh', (.62, .60, .56), .55)
TEAL, SUN, GREEN, SOIL = mat('teal', (.012, .115, .135), .5), mat('sun', (.90, .43, .03), .3), mat('green', (.05, .2, .06), .6), mat('soilp', (.05, .03, .02), .9)
box('desk', (0, -.1, -.0175), (2.6, 1.1, .035), WOOD, .004); box('wall', (0, .47, .8), (5, .04, 2.8), WALL, 0)
box('shelf', (0, .345, .93), (2.6, .21, .032), mat('shelf', (.80, .78, .74), .45), .003)
box('mat', (.0, -.20, .0015), (.80, .30, .003), FELT, .001)
# monitor, turned upright so that the 9:16 clip fills it
SW, SH = .70, .70 * 9 / 16; mon = bpy.data.objects.new('mon', None); C.objects.link(mon); mon.location = (0, .1, .385); mon.rotation_euler = (math.radians(-3), 0, 0)
box('panel', (0, .012, 0), (SW + .018, .022, SH + .018), BLACK, .005, 0, mon); box('back', (0, .035, 0), (.42, .04, .24), DARK, .01, 0, mon)
scr = box('screen', (0, .0, 0), (SW, .002, SH), screen_mat(), 0, 0, mon)
cyl('neck', (0, .165, .17), .016, .34, METAL, .001); box('foot', (0, .14, .004), (.21, .17, .006), METAL, .004)
# our logo, printed on the desk mat
li = bpy.data.images.load(os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../brand-thinktobe/v2/line-dark.png')); LW = .20; LH = LW * li.size[1] / li.size[0]
bpy.ops.mesh.primitive_plane_add(size=1, location=(-.275, -.262, .0034)); lg = bpy.context.object; lg.scale = (LW, LH, 1); lm = mat('logo', (1, 1, 1), .8); t = lm.node_tree; n = t.nodes.new('ShaderNodeTexImage'); n.image = li; n.extension = 'CLIP'
t.links.new(n.outputs[0], t.nodes['Principled BSDF'].inputs['Base Color']); t.links.new(n.outputs[1], t.nodes['Principled BSDF'].inputs['Alpha']); lg.data.materials.append(lm)
# keyboard and mouse, no brand
def cap(p, w, d, h, m, par):   # a real key: wide foot, narrow top
    v = [(sx * w / 2, sy * d / 2, 0) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))] + [(sx * (w / 2 - .0014), sy * (d / 2 - .0014), h) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    me = bpy.data.meshes.new('cap'); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]); o = bpy.data.objects.new('cap', me); C.objects.link(o); o.location = p; return fin(o, 'cap', m, .0012, par)
kb = bpy.data.objects.new('kb', None); C.objects.link(kb); kb.location = (-.055, -.185, .004); kb.rotation_euler = (math.radians(3), 0, math.radians(3))
ALU, CAPW, CAPG = mat('alu', (.55, .55, .54), .35, .9), mat('capw', (.78, .77, .74), .5), mat('capg', (.40, .41, .41), .5)
box('kbase', (0, 0, .004), (.302, .118, .009), ALU, .004, 0, kb)
U = .0192; ROWS = [[1] * 13 + [2], [1.5] + [1] * 12 + [1.5], [1.75] + [1] * 11 + [2.25], [2.25] + [1] * 10 + [2.75], [1.25] * 3 + [6.25] + [1.25] * 4]
for r, row in enumerate(ROWS):
    x = -7.5 * U
    for i, w in enumerate(row):
        cap((x + w * U / 2, .0425 - r * .0212, .0085), w * U - .0022, .0186, .0052, CAPG if w > 1 and w < 6 else CAPW, kb); x += w * U
# mouse: a smooth low dome
bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1, location=(.165, -.20, .006)); o = bpy.context.object; o.scale = (.031, .056, .030); o.rotation_euler[2] = math.radians(-8); fin(o, 'mouse', CAPW); box('mbase', (.165, -.20, .005), (.05, .09, .004), DARK, .002, -8)
prop('potted_plant_04', (.40, .23, 0), 40, .95)
prop('desk_lamp_arm_01', (-.52, .27, 0), 205, .72)
prop('book_encyclopedia_set_01', (.10, .345, .946), 0, .8, only={f'book_encyclopedia_set_01_book{k:02d}' for k in range(1, 8)})
prop('potted_plant_02', (-.22, .345, .946), 60, .42)
prop('round_spectacles', (-.27, .03, .021), 150)
prop('stationery_supplies', (-.50, .06, .074), 0, 1, only={'stationery_supplies_pencilcup'})
for n, y, z, w in (('pencil_new_a', 76, .05, 20), ('pencil_new_b', 97, .055, 160), ('pencil_used', 80, .03, 250), ('pen_blue', 100, .03, 60)): prop('stationery_supplies', (-.403, .06, z), (0, y, w), 1, only={'stationery_supplies_' + n})
# light: warm lamp from the left, warm strip behind the monitor, cool light from the screen
def area(n, p, tgt, s, e, c):
    l = bpy.data.lights.new(n, 'AREA'); l.size = s; l.energy = e; l.color = c; o = bpy.data.objects.new(n, l); C.objects.link(o); o.location = p; o.rotation_euler = (Vector(tgt) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False
area('window', (1.9, -.9, 1.35), (0, .1, .25), 1.0, 34, (1, .965, .90)); area('strip', (0, .2, .40), (0, .47, .40), .45, 2.2, (1, .70, .40))
l = bpy.data.lights.new('bulb', 'POINT'); l.energy = 2.4; l.color = (1, .66, .34); l.shadow_soft_size = .03; o = bpy.data.objects.new('bulb', l); C.objects.link(o); o.location = (-.47, .21, .36)
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; t = wd.node_tree; en = t.nodes.new('ShaderNodeTexEnvironment'); en.image = bpy.data.images.load(PH + '/lythwood_room.hdr'); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value[2] = math.radians(float(os.environ.get('HR', 90))); tc = t.nodes.new('ShaderNodeTexCoord')
t.links.new(tc.outputs['Generated'], mp.inputs[0]); t.links.new(mp.outputs[0], en.inputs[0]); t.links.new(en.outputs[0], t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value = float(os.environ.get('HE', .5))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); C.objects.link(cam); sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 36; cam.data.lens = 26; cam.location = (-.40, -.93, .62); T = Vector((.0, .1, .335)); cam.rotation_euler = ((T - cam.location).to_track_quat('-Z', 'Y').to_matrix() @ Matrix.Rotation(math.radians(-2.5), 3, 'Z')).to_euler()
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = (T - cam.location).length; cam.data.dof.aperture_fstop = 5.6
r = sc.render; r.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 5; sc.cycles.sample_clamp_indirect = 2; sc.cycles.caustics_reflective = sc.cycles.caustics_refractive = False
r.threads_mode = 'FIXED'; r.threads = 4; r.resolution_x, r.resolution_y, r.resolution_percentage = 1188, 2112, PCT; sc.view_settings.view_transform = 'Filmic'; sc.view_settings.look = 'Medium High Contrast'; sc.view_settings.exposure = float(os.environ.get('EX', -.05))
r.filepath = OUT; r.image_settings.file_format = 'PNG'; bpy.context.view_layer.update()
P = [world_to_camera_view(sc, cam, mon.matrix_world @ Vector((x * SW / 2, -.0012, z * SH / 2))) for x, z in ((-1, 1), (1, 1), (-1, -1), (1, -1))]
json.dump([[p.x * 1188, (1 - p.y) * 2112] for p in P], open(OUT.replace('.png', '.json'), 'w'))
bpy.ops.render.render(write_still=True)
