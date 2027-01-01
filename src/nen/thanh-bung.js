// Bụng và lưng. Mặt trước: bên phải người bệnh nằm bên trái hình. Mặt sau thì ngược lại.
import {nen,DS} from './da.js';
const nua='C178,210 232,330 240,440 C246,540 196,620 184,730 C176,830 184,960 196,1100';
const than=`M176,90 ${nua} L704,1100 C716,960 724,830 716,730 C704,620 654,540 660,440 C668,330 722,210 724,90 Z`;
const vien=`<path d="M176,90 ${nua}M724,90 C722,210 668,330 660,440 C654,540 704,620 716,730 C724,830 716,960 704,1100" fill="none" stroke="#22282a" stroke-width="5" stroke-linecap="round"/>`;
const soft=(d,w=3)=>`<path d="${d}" fill="none" stroke="#8b918c" stroke-width="${w}" stroke-linecap="round"/>`;
const doi=f=>f+`<g transform="translate(900,0) scale(-1,1)">${f}</g>`;
const ve=`<path d="${than}" fill="#fde9e0"/><path d="M176,90 ${nua}M724,90 C722,210 668,330 660,440 C654,540 704,620 716,730 C724,830 716,960 704,1100" fill="none" stroke="#22282a" stroke-width="5" stroke-linecap="round"/>`
 +doi(soft('M436,232 C400,262 330,330 262,428',4)+soft('M362,330 C338,460 346,700 402,880')+soft('M214,690 C226,676 246,676 258,692',5)+soft('M232,742 C276,806 336,862 398,900',4))
 +soft('M450,214 C440,226 440,242 450,254 C460,242 460,226 450,214',3)+soft('M450,270 V520')+soft('M450,606 V880')
 +soft('M404,912 C430,930 470,930 496,912',4)+soft('M450,990 V1100',5)+soft('M384,1000 C410,990 430,985 450,990 C470,985 490,990 516,1000')
 +'<ellipse cx="450" cy="562" rx="17" ry="22" fill="#e6d3c4" stroke="#22282a" stroke-width="4"/><path d="M441,556Q450,548 459,556" fill="none" stroke="#22282a" stroke-width="3"/>'
 +'<rect y="95" width="900" height="70" fill="url(#ve-mo)"/><rect y="0" width="900" height="96" fill="#fff"/>';
const lung=`<path d="${than}" fill="#fde9e0"/>`+vien+soft('M450,170 V800',5)+doi(soft('M408,300 C396,420 396,560 420,700')+soft('M214,690 C280,650 350,664 404,724',4)+soft('M300,300 C330,360 350,400 356,450')+soft('M196,1010 C280,1060 380,1050 446,1000',5))
 +'<circle cx="404" cy="756" r="6" fill="#8b918c"/><circle cx="496" cy="756" r="6" fill="#8b918c"/>'+soft('M450,846 V1000',5)
 +'<rect y="95" width="900" height="70" fill="url(#ve-mo)"/><rect y="0" width="900" height="96" fill="#fff"/>';
const M=[...DS.filter(k=>!['wire','khung','loxuong','dutlia','momcut','nepbot','bang'].includes(k))];M.unshift('trocar','trocarcam','trocarkhau');M.splice(M.indexOf('arrow'),0,'hmnt');
export default nen('thanh-bung','Bụng và lưng',[['Mặt trước',ve,[[92,600,'Phải'],[808,600,'Trái']]],['Mặt sau',lung,[[92,600,'Trái'],[808,600,'Phải']]]],[450,640],{ben:null,manh:M,them:{trocar:{x:450,y:500,a:0,k:1,mm:10},trocarcam:{x:450,y:520,a:0,k:1},trocarkhau:{x:450,y:620,a:0,k:1},hmnt:{x:330,y:640,a:0,k:1}}});
