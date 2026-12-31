# Fetch the CC0 props from Poly Haven. python src/get_assets.py <absolute folder>
import json,os,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
A=sys.argv[1]; C=['curl','-s','-f','-m','60','-A','studio-asset-fetch/1.0']
M=['desk_lamp_arm_01','potted_plant_04','book_encyclopedia_set_01','stationery_supplies','round_spectacles']
T=['natural_walnut_veneer','beige_wall_001']
def info(n): return json.loads(subprocess.check_output(C+['https://api.polyhaven.com/files/'+n]))
jobs=[('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/%s_2k.hdr'%h,f'{A}/{h}.hdr') for h in ('comfy_cafe',)]
def ok(p): 
    p=os.path.normpath(p); assert p.startswith(A+'/'),p; return p
for n in M:
    g=info(n)
    if 'gltf' not in g: print('no gltf',n,list(g)); continue
    g=g['gltf']['1k']['gltf']; jobs.append((g['url'],ok(f'{A}/{n}/{n}.gltf')))
    for r,v in g['include'].items(): jobs.append((v['url'],ok(f'{A}/{n}/{r}')))
for n in T:
    f=info(n)
    for k in ('Diffuse','nor_gl','Rough'): jobs.append((f[k]['2k']['jpg']['url'],ok(f'{A}/{n}/{k}.jpg')))
def dl(j):
    assert j[0].startswith('https://dl.polyhaven.org/'),j[0]
    os.makedirs(os.path.dirname(j[1]),exist_ok=True); return subprocess.run(C+['-o',j[1],j[0]]).returncode,j[1]
with ThreadPoolExecutor(8) as e: r=list(e.map(dl,jobs))
print(len(r),[x for x in r if x[0]])
