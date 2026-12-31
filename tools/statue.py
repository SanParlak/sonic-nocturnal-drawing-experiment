"""The lady in the harbour, sculpted from distance fields: 124 units from her sandals to the tip of the flame.  python statue.py out.npz"""
import sys
import numpy as np
from skimage.measure import marching_cubes
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
def cap(P,a,b,r0,r1=None):
    r1=r0 if r1 is None else r1;a=np.array(a,'f');b=np.array(b,'f');d=b-a;t=np.clip(((P[0]-a[0])*d[0]+(P[1]-a[1])*d[1]+(P[2]-a[2])*d[2])/(d@d),0,1);return np.sqrt((P[0]-a[0]-d[0]*t)**2+(P[1]-a[1]-d[1]*t)**2+(P[2]-a[2]-d[2]*t)**2)-(r0+(r1-r0)*t)
def ell(P,c,r):q=np.sqrt(sum(((P[i]-c[i])/r[i])**2 for i in range(3)));return(q-1)*min(r)
def ridge(a,s=.55):return np.abs(np.sin(a))**s            # cloth: round on the outside, sharp where it folds in
def body(P):
    x,y,z=P;Z=[-4,0,8,20,32,44,54,59,63,66,68.5];rx=np.interp(z,Z,[15.5,15,14,12.8,12.2,11.4,10.6,10.4,10.6,7.2,3]);ry=np.interp(z,Z,[12.5,12,11.4,10.4,9.8,9.2,8.4,8,7.2,5.2,3]);cx=np.interp(z,[0,20,45,70],[0,.6,1,0]);X=x-cx
    th=np.arctan2(X,-y);r=np.sqrt((X/rx)**2+(y/ry)**2);d=(r-1)*ry
    # the gown: long straight folds to the floor
    low=1.25*ridge(th*9.5+.5*np.sin(z*.07))+.5*ridge(th*21+1+z*.03);
    # the cloak: from her left shoulder, across, and down past the right hip
    e=30+X*.62+2.2*np.sin(th*3);over=np.clip((z-e)*.55,0,1);dg=z*.42-X*.62;cl=1.15*ridge(dg*.86+.5*np.sin(th*2)+.35*np.sin(z*.13))+.5*ridge(dg*2.1+th*1.6)+1.5
    top=np.clip((z-54)*.2,0,1);ch=.6*ridge(X*.8+np.sign(X)*(z-60)*.2)+.35*ridge(X*1.9+z*.08)+.4
    disp=low*(1-over)+(cl*(1-top)+ch*top)*over;d=d-disp*np.clip((68-z)*.25,0,1)
    d=smin(d,ell(P,(-5,-8,24),(5,4.6,13)),3.2)                # a knee, about to take a step
    d=smin(d,ell(P,(-3.9,-5.6,60),(4,3.4,4.6))-.25*ridge(x*1.6+z*.5),2);d=smin(d,ell(P,(4.2,-5.6,60),(4,3.4,4.6))-.25*ridge(x*1.6-z*.5),2)
    g=cap(P,(-13.6,-4,27),(-11.6,-3.4,6),5.3,2.2)-1.2*ridge(np.arctan2(x+12.6,-y-4)*4.5+z*.06);d=smin(d,smax(g,z-29.6-.05*(x+18),.5),.9) # where the cloak hangs over her arm: a foothold
    hang=cap(P,(12.5,-3,50),(14.5,-3,20),3.4,2.2)-1.1*ridge(np.arctan2(x-13.5,-y-3)*4+z*.05);d=smin(d,hang,1.4)
    # shoulders and arms
    d=np.maximum(d,z-68.6);s=cap(P,(-7,0,63.4),(7.5,0,63.4),4);d=smin(d,s,2.5)
    a=np.arctan2(x+11,-y);slv=smin(cap(P,(-9,0,64),(-13.6,-.6,82),4.7,3.9),cap(P,(-9.6,1.4,60),(-14.8,1.6,78),4.2,2.4),2)-.9*ridge(z*.8+x*.7+.6*np.sin(a*2));d=smin(d,slv,1.6)
    arm=smin(cap(P,(-13.2,-.6,80),(-14.6,-.8,87),3.4,3),cap(P,(-14.6,-.8,87),(-16.4,-1,101),3.0,2.15),1.2);d=smin(d,arm,.5)
    d=smin(d,cap(P,(9.6,0,62.6),(14.6,.4,50),4.3,4)-.7*ridge(z*1.05-x*.9)-.25*ridge(z*2.3),1.8);d=smin(d,cap(P,(14.6,.2,50),(16.8,-6.4,46.4),3,2),1)
    return d
def hand_torch(P):
    x,y,z=P;X=x+16.5;Y=y+1;d=cap(P,(-16.5,-1,101),(-16.5,-1,104.4),2.5,2.6);
    for i in range(4):d=smin(d,cap(P,(-18.6,-2.7,102+i*1.15),(-14.6,-3.5,102.2+i*1.15),.72),.25)
    d=smin(d,cap(P,(-14.2,-2,101.5),(-16.8,-3.9,105.8),.8,.65),.3)
    r=np.sqrt(X*X+Y*Y);p=np.interp(z,[96,97,99,104,107,108.2,109,109.8,109.81],[.2,1.4,1.1,1.5,2.6,4.2,5.6,5.6,0]);t=np.maximum(r-p-.18*ridge(np.arctan2(X,Y)*8)*(z<108),np.maximum(96-z,z-109.8))*.8;d=np.minimum(d,t)
    bar=np.abs(np.sqrt((r-5.3)**2+(z-111.8)**2))-.2;posts=np.maximum(np.maximum(np.abs(r-5.3)-.13,np.abs(np.sin(np.arctan2(X,Y)*9))*.55-.12),np.maximum(109.7-z,z-111.8));d=np.minimum(d,np.where(y<3,np.minimum(bar,posts),9));return d
def flame(P):
    x,y,z=P;X=x+16.5;Y=y+1;u=np.clip((z-110)/14.5,0,1);a=np.arctan2(X,Y);tw=a+z*.32;r=np.sqrt((X-np.sin(z*.38)*.9*u)**2+Y**2);p=3.7*np.sin(np.clip(u*.94+.13,0,1)*np.pi)**.8*(1-u*.35)+.35*ridge(tw*3,.8);return np.maximum((r-p)*.7,110-z)
def tablet(P):
    x,y,z=P;a,b=np.radians(-9),np.radians(12);X=(x-13)*np.cos(a)-(z-52)*np.sin(a);Z=(x-13)*np.sin(a)+(z-52)*np.cos(a);Y=y+8.4;Y,X=Y*np.cos(b)-X*np.sin(b),Y*np.sin(b)+X*np.cos(b);q=[np.abs(X)-4.3,np.abs(Y)-.8,np.abs(Z)-6.9];d=np.maximum(np.maximum(q[0],q[1]),q[2])-.2;return np.maximum(d,-np.maximum(np.maximum(np.abs(X)-3.7,np.abs(Y+1)-.35),np.abs(Z)-6.2))
def head(P):
    x,y,z=P;ax=np.abs(x);A=(ax,y,z)
    d=ell(P,(0,.2,77.6),(5,5.7,7));d=smin(d,ell(P,(0,-1.4,74),(3.9,4.6,5)),1.2);d=smin(d,ell(P,(0,-4.3,71),(1.9,2,1.7)),1)      # skull, jaw, chin
    d=smin(d,ell(A,(2.7,-3.7,75),(1.7,1.7,2)),1);d=smin(d,cap(A,(.5,-5.7,79.6),(3.7,-4.1,79.7),.55,.45),.7)                        # cheeks, brow
    d=smax(d,-ell(A,(2.05,-6.1,78),(1.5,1.25,.95)),.6);d=smin(d,ell(A,(2.05,-4.7,77.95),(1.25,.95,.78)),.12);d=smin(d,cap(A,(.95,-5.35,78.5),(3.2,-4.7,78.45),.24),.2);d=smin(d,cap(A,(1,-5.2,77.25),(3,-4.7,77.4),.17),.2)
    d=smin(d,cap(P,(0,-5.5,79.6),(0,-7.3,75.5),.55,.72),.45);d=smin(d,ell(A,(.75,-6.1,75.35),(.5,.75,.42)),.25)                       # nose
    m=np.minimum(cap(A,(0,-6.05,73.62),(1.55,-5.3,73.35),.4,.18),cap(A,(0,-5.95,72.85),(1.35,-5.3,73.05),.46,.2));d=smin(d,m,.22);d=smax(d,-cap(A,(0,-6.6,73.25),(1.6,-5.6,73.2),.12),.1)
    d=smin(d,cap(P,(0,.6,64),(0,0,72),3.5,3.1),1.2)
    # hair: waves parted in the middle, gathered at the back
    h=ell(P,(0,1,78.6),(5.9,6.1,6.9))-.45*ridge(ax*1.5-z*1.1+y*.8);h=np.maximum(h,-ell(P,(0,-6.6,75.6),(4.4,4.9,5.6)));d=smin(d,h,.2);d=smin(d,ell(A,(5.2,1.4,72.8),(1.3,1.9,3.2))-.25*ridge(z*2.2+y),.4)
    d=smin(d,np.maximum(ell(P,(0,.4,65),(6,5.6,2.6))-.4*ridge(np.arctan2(x,-y)*7),z-69),.8)
    return d
def crown(P):
    x,y,z=P;r=np.sqrt((x/1.06)**2+(y-.6)**2);R=np.interp(z,[80.4,81.6,84.6,85.2],[5.5,5.7,6.5,6.7]);d=np.maximum(np.abs(r-R+.55)-.6,np.maximum(80.6-z,z-85.3));a=np.arctan2(x,-(y-.6));w=np.maximum(np.maximum(np.abs(((a*6.2+.5)%1)-.5)-.27,np.abs(z-83.3)-.8),r*0);d=np.where(y<2,np.maximum(d,-np.maximum(w,-(r-R+.35))),d);d=np.minimum(d,np.maximum(r-R+.3,np.abs(z-84.9)-.35));return d*.8
def mesh(f,lo,hi,s):
    g=[np.arange(lo[i],hi[i]+s,s,dtype='f') for i in range(3)];P=np.meshgrid(*g,indexing='ij');v,t,_,_=marching_cubes(f(P).astype('f'),0,spacing=(s,)*3);return v+np.array(lo),t[:,::-1]
if __name__=='__main__':
    o={}
    for n,f,lo,hi,s in(('body',body,(-22,-17,-2),(21,16,102),.24),('head',head,(-8,-9.5,63),(8,9,87),.12),('crown',crown,(-8,-8,80),(8,9,86),.1),('torch',hand_torch,(-23,-8,95),(-10,6,112.6),.11),('flame',flame,(-22,-7,109.5),(-11,5,125),.14),('tab',tablet,(5,-14,43),(21,-3,61),.12)):
        v,t=mesh(f,lo,hi,s);o[n+'V']=v.astype('f');o[n+'F']=t.astype('i4');print(n,len(v),len(t),flush=True)
    np.savez_compressed(sys.argv[1],**o)
