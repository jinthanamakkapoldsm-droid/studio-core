# Frames from render_world.cjs -> assets/world.mp4 and assets/anchors.js. (in the episode folder) python3 ../hospital-series/engine/pack_world.py <frames dir>
import sys, os, json, subprocess, glob
d = sys.argv[1]
js = sorted(glob.glob(f'{d}/*.json')); assert len(js) == len(glob.glob(f'{d}/*.jpg')) and int(os.path.basename(js[-1])[:5]) == len(js) - 1, len(js)
open('assets/anchors.js', 'w').write('window.ANCHORS=' + json.dumps([json.load(open(f)) for f in js], separators=(',', ':')))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{d}/%05d.jpg', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '15', '-g', '30',
                '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', 'assets/world.mp4'], check=True)
print('world.mp4', os.path.getsize('assets/world.mp4') // 1000, 'kB')
