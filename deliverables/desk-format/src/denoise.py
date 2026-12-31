# Open Image Denoise on a PNG (pip install oidn). python src/denoise.py in.png out.png
import sys, subprocess, numpy as np, oidn
w, h = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', sys.argv[1]]).decode().split(','))
x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']), np.uint8).reshape(h, w, 3)
a = np.ascontiguousarray(x.astype(np.float32) / 255); r = np.zeros_like(a)
d = oidn.NewDevice(); oidn.CommitDevice(d); f = oidn.NewFilter(d, 'RT')
oidn.SetSharedFilterImage(f, 'color', a, oidn.FORMAT_FLOAT3, w, h); oidn.SetSharedFilterImage(f, 'output', r, oidn.FORMAT_FLOAT3, w, h)
oidn.CommitFilter(f); oidn.ExecuteFilter(f); print(oidn.GetDeviceError(d))
o = (np.clip(r * .9 + a * .1, 0, 1) * 255 + .5).astype(np.uint8)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w}x{h}', '-i', '-', '-update', '1', '-frames:v', '1', sys.argv[2]], input=o.tobytes(), check=True)
