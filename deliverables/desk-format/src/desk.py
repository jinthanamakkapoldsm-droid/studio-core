# The desk that does not exist: a monitor on a desk, as one still plate for any 9:16 clip.
# Props, wood, wall and room light: Poly Haven (CC0), fetched by src/get_assets.py into $PH.
# PH=<folder> blender -b ../hospital-series/model/hospital.blend -P src/desk.py -- <plate.png> [samples] [scale%]
import bpy, sys, os, math, json, random
from mathutils import Vector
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
hub.scale = [.0068] * 3; hub.location = (-.195, -.085, .0150); hub.rotation_euler[2] = math.radians(14)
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
WOOD = pbr('natural_walnut_veneer', .55, (0, 0, 0), .5, (.78, .47, .29))
WALL = pbr('beige_wall_001', 1.6, (0, 0, 0), .5)
BLACK, DARK, METAL, WHITE = mat('black', (.012, .013, .015), .42), mat('dark', (.03, .035, .04), .5), mat('metal', (.42, .42, .43), .32, 1), mat('wh', (.62, .60, .56), .55)
TEAL, SUN, GREEN, SOIL = mat('teal', (.012, .115, .135), .5), mat('sun', (.90, .43, .03), .3), mat('green', (.05, .2, .06), .6), mat('soilp', (.05, .03, .02), .9)
box('desk', (0, -.05, -.02), (2.4, 1.0, .04), WOOD, .004); box('wall', (0, .47, .8), (4, .04, 2.6), WALL, 0)
box('shelf', (0, .36, .985), (2.0, .2, .025), WOOD, .003)
# monitor, turned upright so that the 9:16 clip fills it
SW, SH = .372, .372 * 16 / 9; mon = bpy.data.objects.new('mon', None); C.objects.link(mon); mon.location = (0, .1, .455); mon.rotation_euler = (0, 0, 0)
box('panel', (0, .012, 0), (SW + .018, .022, SH + .018), BLACK, .005, 0, mon); box('back', (0, .035, 0), (.2, .04, .3), DARK, .01, 0, mon)
scr = box('screen', (0, .0, 0), (SW, .002, SH), mat('off', (.004, .004, .005), .25), 0, 0, mon)
box('neck', (0, .165, .25), (.05, .014, .5), METAL, .004); box('foot', (0, .14, .004), (.23, .18, .008), METAL, .005)
# keyboard and mouse, no brand
kb = bpy.data.objects.new('kb', None); C.objects.link(kb); kb.location = (.105, -.12, .009); kb.rotation_euler[2] = math.radians(-3)
box('kbase', (0, 0, 0), (.29, .112, .014), WHITE, .005, 0, kb)
for r in range(5):
    for c in range(14):
        if r == 0 and 4 <= c <= 8: continue
        box('key', (-.1332 + c * .0205, -.042 + r * .021, .0105), (.0175, .0175, .008), SUN if (r, c) == (4, 0) else (TEAL if c in (0, 13) else WHITE), .002, 0, kb)
box('space', (-.0102, -.042, .0105), (.0995, .0175, .008), WHITE, .002, 0, kb)
prop('potted_plant_04', (.285, .22, 0), 40, 1.05)
prop('desk_lamp_arm_01', (-.40, .30, .0), 188, .92)
prop('book_encyclopedia_set_01', (-.33, .30, 0), 0, .8, only={f'book_encyclopedia_set_01_book{k:02d}' for k in range(1, 7)})
prop('round_spectacles', (.225, .02, .024), 205)
prop('stationery_supplies', (-.345, .12, .074), 0, 1, only={'stationery_supplies_pencilcup'})
for n, y, z, w in (('pencil_new_a', 76, .05, 20), ('pencil_new_b', 97, .055, 160), ('pencil_used', 80, .03, 250), ('pen_blue', 100, .03, 60)): prop('stationery_supplies', (-.248, .12, z), (0, y, w), 1, only={'stationery_supplies_' + n})
# light: warm lamp from the left, warm strip behind the monitor, cool light from the screen
def area(n, p, tgt, s, e, c):
    l = bpy.data.lights.new(n, 'AREA'); l.size = s; l.energy = e; l.color = c; o = bpy.data.objects.new(n, l); C.objects.link(o); o.location = p; o.rotation_euler = (Vector(tgt) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False
area('key', (-1.3, -.9, 1.5), (0, 0, .2), .45, 7.5, (1, .80, .60)); area('strip', (0, .2, .5), (0, .47, .5), .40, 2.6, (1, .60, .28)); area('scr', (0, .06, .45), (.0, -.6, .1), .35, .9, (.80, .93, 1))
l = bpy.data.lights.new('bulb', 'SPOT'); l.energy = 9; l.color = (1, .68, .38); l.spot_size = 2.3; l.shadow_soft_size = .03; o = bpy.data.objects.new('bulb', l); C.objects.link(o); o.location = [float(v) for v in os.environ.get('BULB', '-.30,.13,.60').split(',')]; o.rotation_euler = (0, math.radians(-8), 0)
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; t = wd.node_tree; en = t.nodes.new('ShaderNodeTexEnvironment'); en.image = bpy.data.images.load(PH + '/comfy_cafe.hdr'); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value[2] = math.radians(float(os.environ.get('HR', 90))); tc = t.nodes.new('ShaderNodeTexCoord')
t.links.new(tc.outputs['Generated'], mp.inputs[0]); t.links.new(mp.outputs[0], en.inputs[0]); t.links.new(en.outputs[0], t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value = float(os.environ.get('HE', .42))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); C.objects.link(cam); sc.camera = cam
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 36; cam.data.lens = 37.5; cam.location = (0, -1.12, .72); cam.rotation_euler = (math.pi / 2, 0, 0); cam.data.shift_y = -.285; T = Vector((0, .1, .72))   # level camera with lens shift: verticals stay upright
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = (T - cam.location).length; cam.data.dof.aperture_fstop = 5.6
r = sc.render; r.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = False; sc.cycles.max_bounces = 5; sc.cycles.sample_clamp_indirect = 2; sc.cycles.caustics_reflective = sc.cycles.caustics_refractive = False
r.threads_mode = 'FIXED'; r.threads = 4; r.resolution_x, r.resolution_y, r.resolution_percentage = 1188, 2112, PCT; sc.view_settings.view_transform = 'Filmic'; sc.view_settings.look = 'Medium High Contrast'; sc.view_settings.exposure = float(os.environ.get('EX', .2))
r.filepath = OUT; r.image_settings.file_format = 'PNG'; bpy.context.view_layer.update()
P = [world_to_camera_view(sc, cam, mon.matrix_world @ Vector((x * SW / 2, -.0012, z * SH / 2))) for x, z in ((-1, 1), (1, 1), (-1, -1), (1, -1))]
json.dump([[p.x * 1188, (1 - p.y) * 2112] for p in P], open(OUT.replace('.png', '.json'), 'w'))
bpy.ops.render.render(write_still=True)
