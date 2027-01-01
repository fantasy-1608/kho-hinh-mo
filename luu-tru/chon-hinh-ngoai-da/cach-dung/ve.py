import numpy as np,warnings
warnings.filterwarnings('ignore')
from scipy import ndimage as nd
from PIL import Image
D=np.load('nguoi.npz');V,N,F=D['V'],D['N'],D['F'];T=np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]])
def rot(ax,d):
    d=np.radians(d);c,s=np.cos(d),np.sin(d);return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
# tam: điểm giữa (x,y,z), cao: số đơn vị theo chiều cao ảnh, R: xoay mô hình, giu: lọc đỉnh
def chup(tam,cao,R=np.eye(3),giu=None,W=900,H=1080,ss=2):
    w,h=W*ss,H*ss;k=h/cao;P=(V-np.array(tam))@R.T;n=N@R.T
    X=P[:,0]*k+w/2;Y=-P[:,1]*k+h/2;Z=P[:,2]
    t=T
    if giu is not None:t=t[giu(V)[t].all(1)]
    x,y=X[t],Y[t];t=t[(x.max(1)>0)&(x.min(1)<w)&(y.max(1)>0)&(y.min(1)<h)]
    t=t[n[t].mean(1)[:,2]>-.25]
    x,y=X[t],Y[t];m=np.ceil(np.maximum(np.ptp(x,1),np.ptp(y,1))*1.5).astype(int)+1
    zb=np.full(w*h,-1e9);nb=np.zeros((w*h,3),np.float32)
    for s in np.unique(m):
        q=t[m==s];i,j=np.meshgrid(np.arange(s+1),np.arange(s+1));o=i+j<=s;a=i[o]/s;b=j[o]/s;B=np.stack([1-a-b,a,b],1)
        for c in np.array_split(q,max(1,len(q)*len(B)//3000000)):
            px=np.rint(X[c]@B.T).astype(int).ravel();py=np.rint(Y[c]@B.T).astype(int).ravel();z=(Z[c]@B.T).ravel()
            ok=(px>=0)&(px<w)&(py>=0)&(py<h);id=(py*w+px);nn=np.einsum('tvk,sv->tsk',n[c],B).reshape(-1,3)
            id,z,nn=id[ok],z[ok],nn[ok];r=np.lexsort((z,id));id,z,nn=id[r],z[r],nn[r];l=np.r_[id[1:]!=id[:-1],True] if len(id) else np.zeros(0,bool)
            id,z,nn=id[l],z[l],nn[l];u=z>zb[id];zb[id[u]]=z[u];nb[id[u]]=nn[u]
    return zb.reshape(h,w)*k/ss,nb.reshape(h,w,3)/(np.linalg.norm(nb.reshape(h,w,3),axis=2)[...,None]+1e-9)
def to(z,n,kieu='da',ss=2,net=3.2,sau=1.0):
    m=z>-1e8;L=np.array([-.45,.55,.7]);L=L/np.linalg.norm(L);d=(n@L);f=n[...,2]
    zz=np.where(m,z,np.nan);lo=nd.minimum_filter(np.where(m,z,1e9),3);hi=np.where(m,z,-1e9)
    nep=m&((hi-lo)>7)&(lo>-1e8)          # nếp chồng nhau
    vien=m&~nd.binary_erosion(m,iterations=1,border_value=1)
    e=nd.binary_dilation(vien,iterations=int(net*ss/2))|nd.binary_dilation(nep,iterations=max(1,int(net*ss/3.2)))
    mf=m.astype(float)
    def mo(s):g=nd.gaussian_filter(np.where(m,z,0),s)/np.maximum(nd.gaussian_filter(mf,s),1e-3);return g
    trong=nd.binary_erosion(m,iterations=1)
    nx=[nd.gaussian_filter(n[...,i]*mf,3*ss)/np.maximum(nd.gaussian_filter(mf,3*ss),1e-3) for i in(0,1)]
    lom=-(np.gradient(nx[0],axis=1)-np.gradient(nx[1],axis=0))*ss*26     # chỗ lõm thì tối, chỗ gồ thì sáng
    xa=np.clip(nd.distance_transform_edt(m)/(14*ss),0,1);lom=np.clip(lom*xa,-.35,.9)
    goc={'da':((250,226,206),(226,178,150),(255,244,234),(74,50,42)),'net':((255,250,245),(240,222,208),(255,255,255),(34,40,42)),'xam':((236,238,238),(176,184,188),(255,255,255),(40,48,52))}[kieu]
    A,B,C,E=[np.array(c,float) for c in goc]
    s=np.clip((.62-d)/.95,0,1)[...,None]**1.15;r=(np.clip(1-f,0,1)**2.2)[...,None];hl=(np.clip((d-.86)/.14,0,1)**2)[...,None]
    c=A+(B-A)*np.clip(s*1.0+r*.6+lom[...,None]*sau,0,1.35);c=c+(C-c)*hl*.7
    I=np.where(m[...,None],c,255.);ee=nd.gaussian_filter(e.astype(float),.7*ss/2)[...,None];I=I*(1-ee)+E*ee
    return Image.fromarray(np.clip(I,0,255).astype('uint8')).resize((z.shape[1]//ss,z.shape[0]//ss),Image.LANCZOS)
