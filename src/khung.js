export const W=900,H=1080;            // cỡ một mặt; tấm hai mặt rộng gấp đôi
export const r1=n=>Math.round(n*10)/10;
export const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Đường cong kín đi qua các điểm.
export const smooth=p=>{const n=p.length;let d=`M${p[0]}`;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];
  d+=`C${r1(b[0]+(c[0]-a[0])/6)},${r1(b[1]+(c[1]-a[1])/6)} ${r1(c[0]-(e[0]-b[0])/6)},${r1(c[1]-(e[1]-b[1])/6)} ${c}`}return d+'Z'};
