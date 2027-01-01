import numpy as np
V=[];F=[];g=''
for l in open('mh/base.obj'):
    if l[:2]=='v ':V.append([float(a) for a in l.split()[1:4]])
    elif l[:2]=='g ':g=l.split()[1]
    elif l[:2]=='f ' and g=='body':
        q=[int(t.split('/')[0])-1 for t in l.split()[1:]];F.append(q if len(q)==4 else q+[q[-1]])
V=np.array(V);F=np.array(F)
for n,w in[('asian-male-young',1),('universal-male-young-averagemuscle-averageweight',0),('universal-male-young-maxmuscle-averageweight',1)]:
    for l in open(f'mh/{n}.target'):
        if l.strip() and l[0]!='#':
            a=l.split();V[int(a[0])]+=w*np.array([float(x) for x in a[1:4]])
n=F.max()+1;V=V[:n]
def cc(V,F):
    nv=len(V);fp=V[F].mean(1);nf=len(F)
    E=np.stack([F,np.roll(F,-1,1)],2).reshape(-1,2);S=np.sort(E,1);u,inv=np.unique(S,axis=0,return_inverse=True);inv=inv.ravel()
    fi=np.repeat(np.arange(nf),4);ne=len(u);cnt=np.bincount(inv,minlength=ne)
    sf=np.stack([np.bincount(inv,fp[fi,k],ne) for k in range(3)],1);mid=V[u].mean(1)
    ep=np.where((cnt==2)[:,None],(V[u].sum(1)+sf)/4,mid)
    val=np.bincount(F.ravel(),minlength=nv).astype(float);val[val==0]=1
    Q=np.stack([np.bincount(F.ravel(),np.repeat(fp[:,k],4),nv) for k in range(3)],1)/val[:,None]
    ec=np.bincount(u.ravel(),minlength=nv).astype(float);ec[ec==0]=1
    R=np.stack([np.bincount(u.ravel(),np.repeat(mid[:,k],2),nv) for k in range(3)],1)/ec[:,None]
    nV=(Q+2*R+(val-3)[:,None]*V)/val[:,None]
    b=np.unique(u[cnt!=2]);nV[b]=V[b]
    e=inv.reshape(nf,4)+nv+nf;f=np.arange(nf)+nv
    nF=np.concatenate([np.stack([F[:,i],e[:,i],f,e[:,i-1]],1) for i in range(4)])
    return np.concatenate([nV,fp,ep]),nF
for _ in range(2):V,F=cc(V,F)
N=np.zeros_like(V);a=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]])
for i in range(4):np.add.at(N,F[:,i],a)
N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
np.savez('nguoi.npz',V=V,N=N,F=F);print(V.min(0),V.max(0),len(F))
