from ve import *
from concurrent.futures import ProcessPoolExecutor as PE
a=lambda *p:np.array(p,float)
def khung(tren,nhin):   # hàng: phải, lên, về phía người xem
    u=tren/np.linalg.norm(tren);w=nhin-(nhin@u)*u;w/=np.linalg.norm(w);return np.stack([np.cross(u,w),u,w])
goi=a(-1.44,-3.61,.1);hong=a(-1.02,.34,-.15);co=a(-1.8,-7.52,.08);tr=hong-co
phai=lambda v:v[:,0]<.02
vai,kh,cot=a(-1.76,4.66,.1),a(-3.33,2.87,.08),a(-4.58,1.69,1.84)
m3,m2,m5=a(-5.03,1.18,2.66),a(-4.86,1.31,2.83),a(-5.13,1.0,2.28)
ngang=m2-m5;tay=m3-cot;long=np.cross(tay,ngang)  # hướng pháp tuyến bàn tay
tayonly=lambda v:(v-kh)@(cot-kh)>-.9*np.linalg.norm(cot-kh)
xa=lambda v:(v[:,0]<-2.2)
chan=lambda v:(v[:,0]<.02)&(v[:,1]<-5.2)
C={'goi_truoc':(goi,4.4,khung(tr,a(-.12,0,1)),phai),'goi_sau':(goi,4.4,khung(tr,a(.12,0,-1)),phai),'goi_ngoai':(goi,4.4,khung(tr,a(-1,0,0)),phai),
 'tay_a':((m3*1.25-cot*.25),2.9,khung(-tay,long),xa),'tay_b':((m3*1.25-cot*.25),2.9,khung(-tay,-long),xa),
 'chan_mu':(a(-1.85,-7.45,.72),3.1,khung(a(0,.75,-.66),a(0,.66,.75)),chan),'chan_gan':(a(-1.85,-7.9,.72),2.9,khung(a(0,0,-1),a(0,-1,0)),chan),
 'cang_a':((kh+cot)/2,4.3,khung(kh-cot,long),xa),'cang_b':((kh+cot)/2,4.3,khung(kh-cot,-long),xa)}
def lam(k):
    t,c,R,g=C[k];z,n=chup(t,c,R,g)
    for s in('da','net','xam'):to(z,n,s,sau=2.1).save(f'ra/{k}_{s}.png')
if __name__=='__main__':
    import os;os.makedirs('ra',exist_ok=True)
    with PE(4) as p:list(p.map(lam,C))
    o=Image.new('RGB',(9*300,360),'white')
    for i,k in enumerate(C):o.paste(Image.open(f'ra/{k}_da.png').resize((300,360)),(i*300,0))
    o.save('t2.png')
