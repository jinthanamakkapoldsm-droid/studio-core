# Cycles still of the diorama. Run: blender -b hospital.blend -P render_still.py -- <out.png> [hide groups or object names, comma] [samples] [scale%]
import bpy, sys, math
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]
OUT = a[0]; HIDE = [g for g in (a[1] if len(a) > 1 else '').split(',') if g]
SAMPLES = int(a[2]) if len(a) > 2 else 64; PCT = int(a[3]) if len(a) > 3 else 100
sc = bpy.context.scene
for o in bpy.data.objects:
    g = o.name.split('__')[0]
    o.hide_render = g in HIDE or o.name in HIDE
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = False   # Ubuntu's Blender has no OpenImageDenoise: more samples instead
sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 3; sc.cycles.glossy_bounces = 2; sc.cycles.transparent_max_bounces = 4
sc.cycles.sample_clamp_indirect = 3
sc.render.threads_mode = 'FIXED'; sc.render.threads = 4
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1080, 1920, PCT
sc.view_settings.view_transform = 'Standard'   # keeps the palette as strong as in the video
sc.view_settings.look = 'None'
# world: soft sky colour plus sun
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.62, 0.84, 0.95, 1); bg.inputs[1].default_value = .72
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sc.collection.objects.link(sun)
sun.data.energy = 1.75; sun.data.color = (1, .92, .8); sun.data.angle = math.radians(12); sun.rotation_euler = (math.radians(50), math.radians(10), math.radians(-35))
for m in bpy.data.materials:                                    # dim the ceiling panels: less noise, no blown-out rooms
    for nd in (m.node_tree.nodes if m.use_nodes else []):
        if nd.type == 'BSDF_PRINCIPLED' and nd.inputs['Emission Strength'].default_value > 1: nd.inputs['Emission Strength'].default_value = .8
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
import os
cv = [float(v) for v in os.environ.get('CAM', '25.96,-54.28,50.4,0,0,3.2,70').split(',')]   # camera x,y,z, target x,y,z, lens mm
cam.data.lens = cv[6]; cam.data.sensor_width = 36
tgt = Vector(cv[3:6]); cam.location = Vector(cv[0:3])
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = (tgt - cam.location).length; cam.data.dof.aperture_fstop = 1.0
sc.render.filepath = OUT; sc.render.image_settings.file_format = 'PNG'
bpy.ops.render.render(write_still=True)
print('RENDERED', OUT)
