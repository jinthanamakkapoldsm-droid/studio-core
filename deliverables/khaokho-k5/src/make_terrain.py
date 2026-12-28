"""Crop the Copernicus GLO-30 tile around Khao Ya and resample route K5.
usage: make_terrain.py N16E100.tif N16E101.tif data.json out.js"""
import sys, json, base64, math
import numpy as np, tifffile
from scipy.ndimage import map_coordinates, gaussian_filter1d, gaussian_filter
tif, tif2, data, out = sys.argv[1:5]
Z = np.hstack([tifffile.imread(tif), tifffile.imread(tif2)]).astype(float)   # N17..N16, E100..E102
LON0, LON1, LAT0, LAT1 = 100.925, 101.035, 16.505, 16.615
r0, r1 = round((17-LAT1)*3600), round((17-LAT0)*3600)
c0, c1 = round((LON0-100)*3600), round((LON1-100)*3600)
G = gaussian_filter(Z[r0:r1, c0:c1], 0.7)
route = json.load(open(data))['R']['K5']['p']
lat = np.array([p[0] for p in route]); lon = np.array([p[1] for p in route]); ele = np.array([p[2] for p in route], float)
K = 111195*math.cos(math.radians(16.56))
clat, clon = lat[0], lon[0]
x = (lon-clon)*K; z = (clat-lat)*111195             # x east, z south, metres
s = np.r_[0, np.cumsum(np.hypot(np.diff(x), np.diff(z)))]
top = int(ele.argmax())
dem = map_coordinates(Z, [(17-lat)*3600, (lon-100)*3600], order=1)
print('DEM vs route elevation: mean abs diff %.1f m, max %.1f m; summit route %.0f dem %.0f'%(abs(dem-ele).mean(), abs(dem-ele).max(), ele[top], dem[top]))
S = np.linspace(0, s[top], 400)
f = lambda v, k: gaussian_filter1d(np.interp(S, s[:top+1], v[:top+1]), k, mode='nearest')
rx, rz = f(x, 1.2), f(z, 1.2); re = np.interp(S, s[:top+1], ele[:top+1]); re = np.r_[re[0], gaussian_filter1d(re, 2, mode='nearest')[1:-1], re[-1]]
h, w = G.shape
obj = dict(w=w, h=h, x0=(100+c0/3600-clon)*K, z0=(clat-(17-r0/3600))*111195, dx=K/3600, dz=111195/3600,
  min=float(G.min()), scale=0.05, dist=float(s[top]),
  route=[[round(a,1), round(b,1), round(c,1)] for a,b,c in zip(rx,rz,re)],
  dem=base64.b64encode(((G-G.min())/0.05).round().astype('<u2').tobytes()).decode())
open(out, 'w').write('export default '+json.dumps(obj)+';\n')
print(w, h, G.min(), G.max(), 'one-way', s[top], 'summit xz', rx[-1], rz[-1])
i=S.searchsorted(s[top]-1000); print('last km mean slope %.1f%%'%((re[-1]-re[i])/10))
