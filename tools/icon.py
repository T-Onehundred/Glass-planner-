"""Draws the app icon: a real glass star, part full of molten gold, in Blender's Cycles.
pip install bpy scipy scikit-image, then: python3 tools/icon.py icon.png
Roomier one for Android: python3 tools/icon.py mask.png '{"size":512,"scale":0.93,"dx":0.015,"dy":0.03}'
Shrink the first to 180, 192 and 512 for img/."""
import sys,json,math,numpy as np,bpy
from scipy.ndimage import gaussian_filter
from skimage.measure import marching_cubes
O=dict(size=1024,spp=96,level=.16,wave=.022,tiltz=9,yaw=-14,pitch=4,scale=1.0,dx=0,dy=0,wall=.075,puff=.40,depth=.46,inner=.57,round=.17,
 top='#2f6fd6',mid='#4f93ea',bot='#a9d2fb',glow='#ffffff',glowk=.35,gx=.36,gy=.72,gold1='#ffd45e',gold2='#f39a12',emit=.35,liquid=True,solid=False,
 key=520,rim=420,fillk=140,worldc='#9cc4ff',worldk=.55,shadow=.55,shadowc='#1b3f8f',lens=85,glassc='#ffffff',ior=1.46,rough=0.0,exposure=0.0,tick=False,sky=None)
O.update({'level': 0.2, 'inner': 0.5, 'round': 0.15, 'scale': 1.1, 'wall': 0.05, 'edge': 1.0, 'edgep': 3.2, 'edgeb': 1.25, 'yaw': -16, 'pitch': 6, 'dy': 0.02, 'dx': 0.02, 'top': '#1f1566', 'mid': '#6134ba', 'bot': '#ff7d9a', 'glowk': 0, 'worldc': '#cfc0ff', 'edgec': '#f6f0ff', 'shadowc': '#ffb02e', 'shadow': 0.7, 'halo': 0.22, 'haloc': '#ff8f6a', 'gold1': '#ffd62a', 'gold2': '#f59600', 'goldedge': '#a84400', 'core': 0.75, 'emit': 0.42, 'sss': 0.0, 'metal': 0.6, 'lrough': 0.28, 'rim': 380, 'worldk': 0.5, 'key': 600, 'fillk': 120, 'size': 1024, 'spp': 64})  # the look that won
out=sys.argv[1];O.update(json.loads(sys.argv[2]) if len(sys.argv)>2 else {})
def lin(h):
    c=np.array([int(h[i:i+2],16)/255 for i in(1,3,5)]);return tuple(np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4))+(1.,)
# ---- shape
N=300;L=1.28;ax=np.linspace(-L,L,N);X,Y=np.meshgrid(ax,ax,indexing='ij')
def sd(R,r,rho):
    R2,r2=R-rho/math.sin(math.radians(32)) if rho else R,r-rho*.9
    P=np.array([[(R2 if k%2==0 else r2)*math.sin(k*math.pi/5),(R2 if k%2==0 else r2)*math.cos(k*math.pi/5)]for k in range(10)])
    d=np.full(X.shape,9.);ins=np.zeros(X.shape,bool)
    for i in range(10):
        a,b=P[i],P[(i+1)%10];e=b-a;wx,wy=X-a[0],Y-a[1];t=np.clip((wx*e[0]+wy*e[1])/(e@e),0,1)
        d=np.minimum(d,np.hypot(wx-e[0]*t,wy-e[1]*t));c=((a[1]>Y)!=(b[1]>Y))&(X<(b[0]-a[0])*(Y-a[1])/(b[1]-a[1]+1e-12)+a[0]);ins^=c
    return np.where(ins,-d,d)-rho
D=gaussian_filter(sd(1.16,1.16*O['inner'],O['round']),5.0)
Mz=np.linspace(-.62,.62,150);Z=Mz[None,None,:]
def pil(off):
    d=D[:,:,None]+off;t=np.clip(-d/(O['depth']-off*.6),-9,1);return (Z/(O['puff']-off))**2+(1-t)**2-1
def mesh(F,name,mat,flip=False):
    v,f,_,_=marching_cubes(F.astype(np.float32),0,spacing=(ax[1]-ax[0],ax[1]-ax[0],Mz[1]-Mz[0]));v-=np.array([L,L,.62]);v=np.c_[v[:,0],-v[:,2],v[:,1]]
    m=bpy.data.meshes.new(name);m.from_pydata(v.tolist(),[],(f[:,::-1] if flip else f).tolist());m.update();m.shade_smooth();o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o);m.materials.append(mat)
    import bmesh;b=bmesh.new();b.from_mesh(m);bmesh.ops.recalc_face_normals(b,faces=b.faces);
    if flip:bmesh.ops.reverse_faces(b,faces=b.faces)
    b.to_mesh(m);b.free();return o
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def mat(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;t.nodes.clear();return m,t,t.nodes.new('ShaderNodeOutputMaterial')
gm,t,o=mat('glass');g=t.nodes.new('ShaderNodeBsdfGlass');g.inputs['IOR'].default_value=O['ior'];g.inputs['Roughness'].default_value=O['rough'];g.inputs['Color'].default_value=lin(O['glassc']);lw=t.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;pw=t.nodes.new('ShaderNodeMath');pw.operation='POWER';pw.inputs[1].default_value=O.get('edgep',5.);ml=t.nodes.new('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=O.get('edge',.8);ml.use_clamp=True
ee=t.nodes.new('ShaderNodeEmission');ee.inputs[0].default_value=lin(O.get('edgec','#ffffff'));ee.inputs[1].default_value=O.get('edgeb',1.1);mx=t.nodes.new('ShaderNodeMixShader');K=t.links.new;K(lw.outputs['Facing'],pw.inputs[0]);K(pw.outputs[0],ml.inputs[0]);K(ml.outputs[0],mx.inputs[0]);K(g.outputs[0],mx.inputs[1]);K(ee.outputs[0],mx.inputs[2]);K(mx.outputs[0],o.inputs[0])
g0=g;gi,t,o=mat('glass in');g=t.nodes.new('ShaderNodeBsdfGlass');g.inputs['IOR'].default_value=O['ior'];g.inputs['Color'].default_value=lin(O['glassc']);t.links.new(g.outputs[0],o.inputs[0])
hm,t,o=mat('honey');co=t.nodes.new('ShaderNodeTexCoord');sx=t.nodes.new('ShaderNodeSeparateXYZ');mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=-.95;mr.inputs[2].default_value=O['level']+.02 if O['liquid'] else .9
rp=t.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=lin(O['gold2']);rp.color_ramp.elements[1].color=lin(O['gold1'])
p=t.nodes.new('ShaderNodeBsdfPrincipled');L_=t.links.new;L_(co.outputs['Object'],sx.inputs[0]);L_(sx.outputs[2],mr.inputs[0]);L_(mr.outputs[0],rp.inputs[0]);lw2=t.nodes.new('ShaderNodeLayerWeight');lw2.inputs[0].default_value=O.get('blend',.45);pp=t.nodes.new('ShaderNodeMath');pp.operation='POWER';pp.inputs[1].default_value=O.get('corep',1.6);mc=t.nodes.new('ShaderNodeMix');mc.data_type='RGBA';mk=t.nodes.new('ShaderNodeMath');mk.operation='MULTIPLY';mk.inputs[1].default_value=O.get('core',0.);mk.use_clamp=True
L_(lw2.outputs['Facing'],pp.inputs[0]);L_(pp.outputs[0],mk.inputs[0]);L_(mk.outputs[0],mc.inputs[0]);L_(rp.outputs[0],mc.inputs[6]);mc.inputs[7].default_value=lin(O.get('goldedge','#c65a00'));L_(mc.outputs[2],p.inputs['Base Color']);L_(mc.outputs[2],p.inputs['Emission Color']);p.inputs['Metallic'].default_value=O.get('metal',0.)
p.inputs['Emission Strength'].default_value=O['emit'];p.inputs['Roughness'].default_value=O.get('lrough',.12);p.inputs['IOR'].default_value=1.4;p.inputs['Subsurface Weight'].default_value=O.get('sss',.6);p.inputs['Subsurface Radius'].default_value=(.5,.28,.08);p.inputs['Subsurface Scale'].default_value=.35;L_(p.outputs[0],o.inputs[0])
R=bpy.data.objects.new('rig',None);bpy.context.collection.objects.link(R)
w=O['wall'];objs=[]
if not O['solid']:objs+=[mesh(pil(0),'outer',gm)]
if not O['solid']:objs+=[mesh(pil(w),'inner',gi,True)]
if O['liquid'] or O['solid']:
    F=pil(w-.012 if not O['solid'] else 0)
    if not O['solid']:
        a=math.radians(O['tiltz']);U=X*math.cos(a)+Y*math.sin(a);V=-X*math.sin(a)+Y*math.cos(a)
        lv=O['level']+O['wave']*np.sin(U*4.2+.6)+O['wave']*.4*np.sin(U*8.5+2);P=(V-lv)[:,:,None]*3.0+0*Z;k=.12;h=np.clip(.5+.5*(F-P)/k,0,1);F=F*h+P*(1-h)+k*h*(1-h)
    objs+=[mesh(F,'liquid',hm)]
for q in objs:q.parent=R
R.rotation_euler=(math.radians(O['pitch']),math.radians(O['tiltz']),math.radians(O['yaw']));R.scale=(O['scale'],)*3;R.location=(O['dx'],0,O['dy'])
# ---- backdrop, camera, light
bm,t,o=mat('back');em=t.nodes.new('ShaderNodeEmission');im=t.nodes.new('ShaderNodeTexImage');B=512;yy,xx=np.mgrid[0:B,0:B]/(B-1)
if O['sky']:
    from PIL import Image;A=np.asarray(Image.open(O['sky']).convert('RGB').resize((B,B)),float)[::-1]/255;A=np.where(A<=.04045,A/12.92,((A+.055)/1.055)**2.4)
else:
    c0,c1,c2=[np.array(lin(O[k])[:3]) for k in('bot','mid','top')];s=lambda e:e*e*(3-2*e);A=np.where(yy[...,None]<.5,c0+(c1-c0)*s(np.clip(yy*2,0,1))[...,None],c1+(c2-c1)*s(np.clip(yy*2-1,0,1))[...,None])
    gl=np.exp(-(((xx-O['gx'])**2+(yy-O['gy'])**2)/.09))[...,None]*O['glowk'];A=A*(1-gl)+np.array(lin(O['glow'])[:3])*gl
sh=np.exp(-(((xx-.5-O['dx']*.2)/.27)**2+((yy-.105)/.035)**2)**1.0)[...,None]*O['shadow'];A=A*(1-sh)+np.array(lin(O['shadowc'])[:3])*sh
if O.get('halo'):
    hl=(np.exp(-(((xx-.5)**2+(yy-.44)**2)/O.get('halor',.07)))*O['halo'])[...,None];A=A*(1-hl)+np.array(lin(O.get('haloc','#ffb84a'))[:3])*hl
if O.get('stars'):
    rs=np.random.RandomState(O.get('seed',4))
    for _ in range(O['stars']):
        a_,b_,r_=rs.uniform(.05,.95),rs.uniform(.62,.97),rs.uniform(.0022,.0042);q=np.exp(-((xx-a_)**2+(yy-b_)**2)/r_**2)[...,None]*.9;A=A*(1-q)+q
img=bpy.data.images.new('b',B,B,float_buffer=True);img.colorspace_settings.name='Linear Rec.709' if 'Linear Rec.709' in [e.name for e in bpy.types.ColorManagedInputColorspaceSettings.bl_rna.properties['name'].enum_items] else 'Non-Color'
img.pixels.foreach_set(np.concatenate([A,np.ones((B,B,1))],2).astype(np.float32).ravel());im.image=img;im.extension='EXTEND';t.links.new(im.outputs[0],em.inputs[0]);t.links.new(em.outputs[0],o.inputs[0])
cam=bpy.data.cameras.new('c');cam.lens=O['lens'];cam.sensor_width=36;C=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(C);dist=2.62*O['lens']/36;C.location=(0,-dist,0);C.rotation_euler=(math.pi/2,0,0);S.camera=C
bd=1.6;half=(dist+bd)*18/O['lens'];pl=bpy.data.meshes.new('p');pl.from_pydata([(-half,bd,-half),(half,bd,-half),(half,bd,half),(-half,bd,half)],[],[(0,1,2,3)]);uv=pl.uv_layers.new();
for i,u in enumerate([(0,0),(1,0),(1,1),(0,1)]):uv.data[i].uv=u
pl.materials.append(bm);po=bpy.data.objects.new('p',pl);bpy.context.collection.objects.link(po);po.visible_diffuse=False
def area(loc,sz,pw,col='#ffffff'):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size,l.size_y=sz;l.energy=pw;l.color=lin(col)[:3];a=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(a);a.location=loc
    from mathutils import Vector;a.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler();a.visible_camera=False;return a
area((-3.2,-3.4,4.0),(2.2,2.2),O['key']);area((3.8,.6,1.6),(.7,4.2),O['rim']);area((-3.9,.8,-.6),(.6,3.6),O['rim']*.7);area((1.5,-4.5,-2.4),(3,1.6),O['fillk'],'#ffe2b0')
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=lin(O['worldc']);W.node_tree.nodes['Background'].inputs[1].default_value=O['worldk']
S.render.engine='CYCLES';cy=S.cycles;cy.device='CPU';cy.samples=O['spp'];cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=18;cy.transmission_bounces=16;cy.glossy_bounces=6;cy.diffuse_bounces=3;cy.sample_clamp_indirect=6;cy.caustics_refractive=True;cy.blur_glossy=.4;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02
if O.get('mask'):
    po.hide_render=True;S.render.film_transparent=True;cy.samples=4;cy.use_denoising=False;cy.film_transparent_glass=False
    for q in objs:
        if q.name!='outer' and not O['solid']:q.hide_render=True
S.render.resolution_x=S.render.resolution_y=O['size'];S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=O['exposure'];S.render.image_settings.file_format='PNG';S.render.filepath=out;bpy.ops.render.render(write_still=True)
