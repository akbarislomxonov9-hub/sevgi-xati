import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import { Check, Download, LoaderCircle } from 'lucide-react';
import type { Wire } from '@/lib/letters';

export function drawQR(canvas:HTMLCanvasElement,text:string,color='#C92B60',heart=true,frame=false){
 canvas.width=920;canvas.height=920;const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw new Error('QR chizib bo‘lmadi');
 const qr=QRCode.create(text,{errorCorrectionLevel:'M'});const n=qr.modules.size;const cell=Math.floor((heart?435:690)/(n+8));if(cell<2)throw new Error('Xat QR uchun juda uzun. Matnni qisqartiring.');
 const side=(n+8)*cell;ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,920,920);
 if(heart){ctx.fillStyle=color;const angle=-Math.PI*3/4;for(let y=90;y<850;y+=10)for(let x=55;x<870;x+=10){const hx=(x-460)/380,hy=-(y-425)/360;const inside=Math.pow(hx*hx+hy*hy-1,3)-hx*hx*hy*hy*hy<0;const dx=x-460,dy=y-465;const rx=dx*Math.cos(angle)+dy*Math.sin(angle),ry=-dx*Math.sin(angle)+dy*Math.cos(angle);if(inside&&(Math.abs(rx)>side/2+15||Math.abs(ry)>side/2+15)&&((x*7+y*11)%31>4))ctx.fillRect(x,y,8,8);}}
 ctx.save();ctx.translate(460,heart?465:460);if(heart)ctx.rotate(-Math.PI*3/4);ctx.fillStyle='#FFFFFF';ctx.fillRect(-side/2,-side/2,side,side);ctx.fillStyle=color;
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.modules.get(r,c))ctx.fillRect(-side/2+(c+4)*cell,-side/2+(r+4)*cell,cell,cell);ctx.restore();
 if(frame){ctx.strokeStyle='#FFFFFF';ctx.lineWidth=10;for(const [x,y,sx,sy] of [[70,100,1,1],[850,100,-1,1],[70,830,1,-1],[850,830,-1,-1]]){if(x===undefined||y===undefined||sx===undefined||sy===undefined)continue;ctx.beginPath();ctx.moveTo(x,y+sy*45);ctx.lineTo(x,y);ctx.lineTo(x+sx*45,y);ctx.stroke();}}
 const image=ctx.getImageData(0,0,920,920);const decoded=jsQR(image.data,920,920,{inversionAttempts:'dontInvert'});return decoded?.data===text;
}
export function QRArt({text='https://yurakxat.uz/#xat=sevgi',color='#C92B60',heart=true,frame=false,onReady}:{text?:string,color?:string,heart?:boolean,frame?:boolean,onReady?:(ok:boolean)=>void}){const ref=useRef<HTMLCanvasElement>(null);const [error,setError]=useState('');useEffect(()=>{try{if(ref.current){const ok=drawQR(ref.current,text,color,heart,frame);onReady?.(ok);setError(ok?'':'Bu QR tekshiruvdan o‘tmadi. Klassik shaklni tanlang.');}}catch(e){setError(e instanceof Error?e.message:'QR yaratilmadi');onReady?.(false);}},[text,color,heart,frame,onReady]);return <><canvas ref={ref} className="qr-art" aria-label="Yurakchali QR kod"/>{error&&<p className="error small">{error}</p>}</>;}
export async function downloadCard(w:Wire,url:string){const canvas=document.createElement('canvas');const ok=drawQR(canvas,url,w.color,w.shape==='Yurakcha',w.frame);if(!ok)throw new Error('QR skanerlanishi tasdiqlanmadi. Klassik shaklni tanlang.');const out=document.createElement('canvas');out.width=1040;out.height=1300;const ctx=out.getContext('2d');if(!ctx)return;ctx.fillStyle='#FDF8F7';ctx.fillRect(0,0,1040,1300);ctx.fillStyle='#FFFFFF';ctx.fillRect(40,40,960,1220);ctx.fillStyle='#2A171C';ctx.textAlign='center';ctx.font='42px Georgia';ctx.fillText(`Kimga: ${w.to||'Sevgilim'}`,520,135,900);ctx.drawImage(canvas,60,180);ctx.font='italic 30px Georgia';ctx.fillText(w.caption,520,1160,900);ctx.font='20px sans-serif';ctx.fillStyle=w.color;ctx.fillText('YurakXat · Yurakdan yurakka',520,1220);const a=document.createElement('a');a.href=out.toDataURL('image/png');a.download='YurakXat-karta.png';a.click();}
export function QRStatus({ok}:{ok:boolean}){return <span className="qr-status">{ok?<Check size={14}/>:<LoaderCircle size={14}/>} {ok?'QR kod tekshirildi — o‘qishga tayyor':'QR kod tekshirilmoqda'}</span>}
export { Download };
