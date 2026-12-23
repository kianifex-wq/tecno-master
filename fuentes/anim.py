import sys,base64,io,os
from PIL import Image,ImageDraw,ImageFilter
from playwright.sync_api import sync_playwright
import numpy as np
W,H=480,384;me=int(sys.argv[1])
y,x=np.mgrid[0:H,0:W];d=np.clip(np.hypot((x-W/2)/1.25,y-H*.46)/300,0,1)[...,None]
bg=Image.fromarray(((1-d)*np.array([109,127,152])+d*np.array([30,37,49])).astype('uint8')).convert('RGBA')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']);g=b.new_page();g.goto('file:///home/claude/video/figs.html');g.wait_for_function('window.OK')
    ids=g.evaluate('Object.keys(EX)')
    for i,id in enumerate(ids):
        if i%2!=me or os.path.exists(f'sitio/assets/ej/{id}.webp'):continue
        T=g.evaluate(f"D('{id}')");st=g.evaluate(f"EX['{id}'].A.k.length");n=1 if st<2 else max(10,min(34,round(T*10)))
        fr=[]
        for f in range(n):
            im=Image.open(io.BytesIO(base64.b64decode(g.evaluate(f"F('{id}',{f/n},{W},{H},{{lw:1.15}})").split(',')[1]))).convert('RGBA');c=bg.copy();c.alpha_composite(im);fr.append(c.convert('RGB'))
        o=f'sitio/assets/ej/{id}.webp'
        if n>1:fr[0].save(o,save_all=True,append_images=fr[1:],duration=max(20,round(T*1000/n)),loop=0,quality=62,method=4)
        else:fr[0].save(o,quality=80)
        fr[n//2 if n>1 else 0].save(f'sitio/assets/ej/{id}.jpg',quality=80)
    print('ok')
