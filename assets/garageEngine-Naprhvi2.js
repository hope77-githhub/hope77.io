import{p as rh,T as va,a as $u}from"./index-B1vfFgV5.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ec="187",lr={ROTATE:0,DOLLY:1,PAN:2},rr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,ah=1,Ju=2,kr=1,Qu=2,Fr=3,Rs=0,Wn=1,ei=2,Vn=0,Hr=1,so=2,oh=3,lh=4,Lf=5,Pi=100,ju=101,ed=102,td=103,nd=104,Or=200,id=201,sd=202,rd=203,Df=204,If=205,ll=206,ad=207,cl=208,od=209,ld=210,cd=211,hd=212,fd=213,ud=214,hl=0,fl=1,ul=2,qr=3,dl=4,pl=5,ml=6,gl=7,Nf=0,dd=1,pd=2,$i=0,tc=1,nc=2,ic=3,sc=4,rc=5,uo=6,ac=7,Uf=300,ur=301,Zr=302,Qa=303,Ro=304,Ji=1e3,oi=1001,_l=1002,Mn=1003,md=1004,xa=1005,Sn=1006,Co=1007,Yi=1008,Zn=1009,Ff=1010,Of=1011,$r=1012,oc=1013,Li=1014,li=1015,mn=1016,lc=1017,cc=1018,Cs=1020,Bf=35902,zf=35899,kf=1021,Hf=1022,Mi=1023,hs=1026,qi=1027,Gf=1028,hc=1029,Ps=1030,fc=1031,uc=1033,ja=33776,eo=33777,to=33778,no=33779,vl=35840,xl=35841,Ml=35842,Sl=35843,yl=36196,El=37492,bl=37496,Tl=37488,wl=37489,ro=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Ll=37811,Dl=37812,Il=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,Xl=36283,Yl=36284,ao=36285,ql=36286,gd=3200,oo=0,_d=1,ls="",qn="srgb",Kr="srgb-linear",lo="linear",Jt="srgb",Po=7680,vd=519,xd=512,Md=513,Sd=514,Vf=515,yd=516,Ed=517,Wf=518,Xf=519,bd=35044,ch="300 es",Si=2e3,Jr=2001;function Td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){const i=Qr("canvas");return i.style.display="block",i}const hh={};function fh(...i){const e="THREE."+i.shift();console.log(e,...i)}function Yf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xt(...i){i=Yf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Gt(...i){i=Yf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){const e=i.join(" ");e in hh||(hh[e]=!0,xt(...i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Rd={[hl]:hl,[ul]:ml,[dl]:dl,[qr]:pl,[fl]:fl,[ml]:ul,[gl]:gl,[pl]:qr};class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uh=1234567;const Gr=Math.PI/180,dr=180/Math.PI;function Ns(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function dc(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vr(i,e,t){return(1-t)*i+t*e}function Ld(i,e,t,n){return Vr(i,e,1-Math.exp(-t*n))}function Dd(i,e=1){return e-Math.abs(dc(i,e*2)-e)}function Id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fd(i,e){return i+Math.random()*(e-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(uh=i);let e=uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zd(i){return i*Gr}function kd(i){return i*dr}function Hd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),p=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array)return i;const t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $f(i,e){if(e.constructor===Float32Array)return i;const t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ts={DEG2RAD:Gr,RAD2DEG:dr,generateUUID:Ns,clamp:Ct,euclideanModulo:dc,mapLinear:Cd,inverseLerp:Pd,lerp:Vr,damp:Ld,pingpong:Dd,smoothstep:Id,smootherstep:Nd,randInt:Ud,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Hd,ceilPowerOfTwo:Gd,floorPowerOfTwo:qf,setQuaternionFromProperEuler:Vd,normalize:$f,denormalize:Zf},wc=class wc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;let Ae=wc;class yi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(f!==b||l!==p||c!==d||h!==g){let u=l*p+c*d+h*g+f*b;u<0&&(p=-p,d=-d,g=-g,b=-b,u=-u);let m=1-o;if(u<.9995){const M=Math.acos(u),A=Math.sin(M);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A,l=l*m+p*o,c=c*m+d*o,h=h*m+g*o,f=f*m+b*o}else{l=l*m+p*o,c=c*m+d*o,h=h*m+g*o,f=f*m+b*o;const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*p,e[t+1]=l*g+h*p+c*f-o*d,e[t+2]=c*g+h*d+o*p-l*f,e[t+3]=h*g-o*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"YXZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"ZXY":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"ZYX":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"YZX":this._x=p*h*f+c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f-p*d*g;break;case"XZY":this._x=p*h*f-c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f+p*d*g;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=n+o+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ac=class Ac{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;let U=Ac;const Lo=new U,dh=new yi,Rc=class Rc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],d=n[5],g=n[8],b=s[0],u=s[3],m=s[6],M=s[1],A=s[4],y=s[7],P=s[2],R=s[5],_=s[8];return r[0]=a*b+o*M+l*P,r[3]=a*u+o*A+l*R,r[6]=a*m+o*y+l*_,r[1]=c*b+h*M+f*P,r[4]=c*u+h*A+f*R,r[7]=c*m+h*y+f*_,r[2]=p*b+d*M+g*P,r[5]=p*u+d*A+g*R,r[8]=p*m+d*y+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,p=o*l-h*r,d=c*r-a*l,g=t*f+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=p*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Do.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rc.prototype.isMatrix3=!0;let wt=Rc;const Do=new wt,ph=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){const i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:n,transfer:Jt,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}const kt=Wd();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vs;class Xd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=Qr("canvas")),Vs.width=e.width,Vs.height=e.height;const s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yd=0;class mc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Io(s[a].image)):r.push(Io(s[a]))}else r=Io(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}let qd=0;const No=new U;class Dn extends fs{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,n=oi,s=oi,r=Sn,a=Yi,o=Mi,l=Zn,c=Dn.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ns(),this.name="",this.source=new mc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(No).x}get height(){return this.source.getSize(No).y}get depth(){return this.source.getSize(No).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case _l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case _l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Uf;Dn.DEFAULT_ANISOTROPY=1;const Cc=class Cc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],d=l[5],g=l[9],b=l[2],u=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-b)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+b)<.1&&Math.abs(g+u)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,y=(d+1)/2,P=(m+1)/2,R=(h+p)/4,_=(f+b)/4,S=(g+u)/4;return A>y&&A>P?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=R/n,r=_/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=S/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=_/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((u-g)*(u-g)+(f-b)*(f-b)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(u-g)/M,this.y=(f-b)/M,this.z=(p-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cc.prototype.isVector4=!0;let sn=Cc;class Zd extends fs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new mc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends Zd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kf extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $d extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fo=class fo{constructor(e,t,n,s,r,a,o,l,c,h,f,p,d,g,b,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,p,d,g,b,u)}set(e,t,n,s,r,a,o,l,c,h,f,p,d,g,b,u){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=p,m[3]=d,m[7]=g,m[11]=b,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const p=a*h,d=a*f,g=o*h,b=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=p-b*c,t[9]=-o*l,t[2]=b-p*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*h,d=l*f,g=c*h,b=c*f;t[0]=p+b*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*h,d=l*f,g=c*h,b=c*f;t[0]=p-b*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*h,d=a*f,g=o*h,b=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=p*c+b,t[1]=l*f,t[5]=b*c+p,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-p*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=p-b*f}else if(e.order==="XZY"){const p=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+b,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=b*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Jd)}lookAt(e,t,n){const s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),is.crossVectors(n,Jn),is.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),is.crossVectors(n,Jn)),is.normalize(),Ma.crossVectors(Jn,is),s[0]=is.x,s[4]=Ma.x,s[8]=Jn.x,s[1]=is.y,s[5]=Ma.y,s[9]=Jn.y,s[2]=is.z,s[6]=Ma.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],d=n[13],g=n[2],b=n[6],u=n[10],m=n[14],M=n[3],A=n[7],y=n[11],P=n[15],R=s[0],_=s[4],S=s[8],D=s[12],C=s[1],O=s[5],H=s[9],X=s[13],I=s[2],Y=s[6],q=s[10],ne=s[14],Ie=s[3],ee=s[7],ve=s[11],Ee=s[15];return r[0]=a*R+o*C+l*I+c*Ie,r[4]=a*_+o*O+l*Y+c*ee,r[8]=a*S+o*H+l*q+c*ve,r[12]=a*D+o*X+l*ne+c*Ee,r[1]=h*R+f*C+p*I+d*Ie,r[5]=h*_+f*O+p*Y+d*ee,r[9]=h*S+f*H+p*q+d*ve,r[13]=h*D+f*X+p*ne+d*Ee,r[2]=g*R+b*C+u*I+m*Ie,r[6]=g*_+b*O+u*Y+m*ee,r[10]=g*S+b*H+u*q+m*ve,r[14]=g*D+b*X+u*ne+m*Ee,r[3]=M*R+A*C+y*I+P*Ie,r[7]=M*_+A*O+y*Y+P*ee,r[11]=M*S+A*H+y*q+P*ve,r[15]=M*D+A*X+y*ne+P*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],d=e[14],g=e[3],b=e[7],u=e[11],m=e[15],M=l*d-c*p,A=o*d-c*f,y=o*p-l*f,P=a*d-c*h,R=a*p-l*h,_=a*f-o*h;return t*(b*M-u*A+m*y)-n*(g*M-u*P+m*R)+s*(g*A-b*P+m*_)-r*(g*y-b*R+u*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],d=e[11],g=e[12],b=e[13],u=e[14],m=e[15],M=t*o-n*a,A=t*l-s*a,y=t*c-r*a,P=n*l-s*o,R=n*c-r*o,_=s*c-r*l,S=h*b-f*g,D=h*u-p*g,C=h*m-d*g,O=f*u-p*b,H=f*m-d*b,X=p*m-d*u,I=M*X-A*H+y*O+P*C-R*D+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/I;return e[0]=(o*X-l*H+c*O)*Y,e[1]=(s*H-n*X-r*O)*Y,e[2]=(b*_-u*R+m*P)*Y,e[3]=(p*R-f*_-d*P)*Y,e[4]=(l*C-a*X-c*D)*Y,e[5]=(t*X-s*C+r*D)*Y,e[6]=(u*y-g*_-m*A)*Y,e[7]=(h*_-p*y+d*A)*Y,e[8]=(a*H-o*C+c*S)*Y,e[9]=(n*C-t*H-r*S)*Y,e[10]=(g*R-b*y+m*M)*Y,e[11]=(f*y-h*R-d*M)*Y,e[12]=(o*D-a*O-l*S)*Y,e[13]=(t*O-n*D+s*S)*Y,e[14]=(b*A-g*P-u*M)*Y,e[15]=(h*P-f*A+p*M)*Y,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,p=r*c,d=r*h,g=r*f,b=a*h,u=a*f,m=o*f,M=l*c,A=l*h,y=l*f,P=n.x,R=n.y,_=n.z;return s[0]=(1-(b+m))*P,s[1]=(d+y)*P,s[2]=(g-A)*P,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(p+m))*R,s[6]=(u+M)*R,s[7]=0,s[8]=(g+A)*_,s[9]=(u-M)*_,s[10]=(1-(p+b))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length();const o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);const c=1/a,h=1/o,f=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Si,l=!1){const c=this.elements,h=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s);let g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===Si)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Jr)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Si,l=!1){const c=this.elements,h=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===Si)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Jr)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fo.prototype.isMatrix4=!0;let Vt=fo;const Ws=new U,pi=new Vt,Kd=new U(0,0,0),Jd=new U(1,1,1),is=new U,Ma=new U,Jn=new U,gh=new Vt,_h=new yi;class Qi{constructor(e=0,t=0,n=0,s=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qd=0;const vh=new U,Xs=new yi,Fi=new Vt,Sa=new U,Cr=new U,jd=new U,ep=new yi,xh=new U(1,0,0),Mh=new U(0,1,0),Sh=new U(0,0,1),yh={type:"added"},tp={type:"removed"},Ys={type:"childadded",child:null},Uo={type:"childremoved",child:null};class yn extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new U,t=new Qi,n=new yi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new wt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Cr,Sa,this.up):Fi.lookAt(Sa,Cr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new U(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tn extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const np={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const b of e.hand.values()){const u=t.getJointPose(b,n),m=this._getHandJoint(c,b);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Oo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=kt.workingColorSpace){if(e=dc(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oo(a,r,e+1/3),this.g=Oo(a,r,e),this.b=Oo(a,r,e-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(e,t=qn){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){const n=Jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return kt.workingToColorSpace(Un.copy(this),e),Math.round(Ct(Un.r*255,0,255))*65536+Math.round(Ct(Un.g*255,0,255))*256+Math.round(Ct(Un.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(Un.copy(this),t);const n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=qn){kt.workingToColorSpace(Un.copy(this),e);const t=Un.r,n=Un.g,s=Un.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(ya);const n=Vr(ss.h,ya.h,t),s=Vr(ss.s,ya.s,t),r=Vr(ss.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new gt;gt.NAMES=Jf;class _c{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=t}clone(){return new _c(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ip extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new U,Oi=new U,Bo=new U,Bi=new U,qs=new U,Zs=new U,Eh=new U,zo=new U,ko=new U,Ho=new U,Go=new sn,Vo=new sn,Wo=new sn;class vi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Oi.subVectors(n,t),Bo.subVectors(e,t);const a=mi.dot(mi),o=mi.dot(Oi),l=mi.dot(Bo),c=Oi.dot(Oi),h=Oi.dot(Bo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Go.setScalar(0),Vo.setScalar(0),Wo.setScalar(0),Go.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,n),Wo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Vo,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Oi.subVectors(e,t),mi.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),mi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return vi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qs.subVectors(s,n),Zs.subVectors(r,n),zo.subVectors(e,n);const l=qs.dot(zo),c=Zs.dot(zo);if(l<=0&&c<=0)return t.copy(n);ko.subVectors(e,s);const h=qs.dot(ko),f=Zs.dot(ko);if(h>=0&&f<=h)return t.copy(s);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(qs,a);Ho.subVectors(e,r);const d=qs.dot(Ho),g=Zs.dot(Ho);if(g>=0&&d<=g)return t.copy(r);const b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Zs,o);const u=h*g-d*f;if(u<=0&&f-h>=0&&d-g>=0)return Eh.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Eh,o);const m=1/(u+b+p);return a=b*m,o=p*m,t.copy(n).addScaledVector(qs,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ls{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),ba.subVectors(this.max,Pr),$s.subVectors(e.a,Pr),Ks.subVectors(e.b,Pr),Js.subVectors(e.c,Pr),rs.subVectors(Ks,$s),as.subVectors(Js,Ks),ps.subVectors($s,Js);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-ps.z,ps.y,rs.z,0,-rs.x,as.z,0,-as.x,ps.z,0,-ps.x,-rs.y,rs.x,0,-as.y,as.x,0,-ps.y,ps.x,0];return!Xo(t,$s,Ks,Js,ba)||(t=[1,0,0,0,1,0,0,0,1],!Xo(t,$s,Ks,Js,ba))?!1:(Ta.crossVectors(rs,as),t=[Ta.x,Ta.y,Ta.z],Xo(t,$s,Ks,Js,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new U,new U,new U,new U,new U,new U,new U,new U],gi=new U,Ea=new Ls,$s=new U,Ks=new U,Js=new U,rs=new U,as=new U,ps=new U,Pr=new U,ba=new U,Ta=new U,ms=new U;function Xo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);const o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Xi=sp();function sp(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function rp(i){Math.abs(i)>65504&&xt("DataUtils.toHalfFloat(): Value out of range."),i=Ct(i,-65504,65504),Xi.floatView[0]=i;const e=Xi.uint32View[0],t=e>>23&511;return Xi.baseTable[t]+((e&8388607)>>Xi.shiftTable[t])}function ap(i){const e=i>>10;return Xi.uint32View[0]=Xi.mantissaTable[Xi.offsetTable[e]+(i&1023)]+Xi.exponentTable[e],Xi.floatView[0]}class wa{static toHalfFloat(e){return rp(e)}static fromHalfFloat(e){return ap(e)}}const gn=new U,Aa=new Ae;let op=0;class cs extends fs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bd,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.array)}}class Qf extends cs{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class jf extends cs{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ot extends cs{constructor(e,t,n){super(new Float32Array(e),t,n)}}const lp=new Ls,Lr=new U,Yo=new U;class po{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);const t=Lr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(Yo)),this.expandByPoint(Lr.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let cp=0;const ni=new Vt,qo=new yn,Qs=new U,Qn=new Ls,Dr=new Ls,Rn=new U;class En extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Td(e)?jf:Qf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(Qn.min,Dr.min),Qn.expandByPoint(Rn),Rn.addVectors(Qn.max,Dr.max),Qn.expandByPoint(Rn)):(Qn.expandByPoint(Dr.min),Qn.expandByPoint(Dr.max))}Qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(e,c),Rn.add(Qs)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cs(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new U,l[D]=new U;const h=new U,f=new U,p=new U,d=new Ae,g=new Ae,b=new Ae,u=new U,m=new U;function M(D,C,O){c[D]=c[C]=c[O]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),p.fromBufferAttribute(n,O),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),b.fromBufferAttribute(r,O),f.sub(h),p.sub(h),g.sub(d),b.sub(d);const H=1/(g.x*b.y-b.x*g.y);isFinite(H)&&(u.copy(f).multiplyScalar(b.y).addScaledVector(p,-g.y).multiplyScalar(H),m.copy(p).multiplyScalar(g.x).addScaledVector(f,-b.x).multiplyScalar(H),o[D].add(u),o[C].add(u),o[O].add(u),l[D].add(m),l[C].add(m),l[O].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,C=A.length;D<C;++D){const O=A[D],H=O.start,X=O.count;for(let I=H,Y=H+X;I<Y;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new U,P=new U,R=new U,_=new U;function S(D){R.fromBufferAttribute(s,D),_.copy(R);const C=o[D];y.copy(C),y.sub(R.multiplyScalar(R.dot(C))).normalize(),P.crossVectors(_,C);const H=P.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,H)}for(let D=0,C=n.count;D<C;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cs(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let p=0,d=e.count;p<d;p+=3){const g=e.getX(p+0),b=e.getX(p+1),u=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,u),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h);let d=0,g=0;for(let b=0,u=l.length;b<u;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let m=0;m<h;m++)p[g++]=c[d++]}return new cs(p,h,f)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new En,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zo=new U,hp=new U,fp=new wt;class Ri{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Zo.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fp.getNormalMatrix(e),s=this.coplanarPoint(Zo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let up=0;class xr extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Hr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Df,this.blendDst=If,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ki=new U,$o=new U,Ra=new U,Ca=new U;class vc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$o.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub($o);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-a*a);let f,p,d,g;if(h>0)if(f=a*l-o,p=a*o-l,g=r*h,f>=0)if(p>=-g)if(p<=g){const b=1/h;f*=b,p*=b,d=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($o).addScaledVector(Ra,p),d}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);const n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,p=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,u=t.z-a.z,m=n.x-a.x,M=n.y-a.y,A=n.z-a.z,y=Math.abs(l),P=Math.abs(c),R=Math.abs(h);let _,S,D,C,O,H,X,I,Y,q,ne,Ie;if(y>=P&&y>=R?(D=l,H=f,Y=g,Ie=m,l>=0?(_=c,S=h,C=p,O=d,X=b,I=u,q=M,ne=A):(_=h,S=c,C=d,O=p,X=u,I=b,q=A,ne=M)):P>=R?(D=c,H=p,Y=b,Ie=M,c>=0?(_=h,S=l,C=d,O=f,X=u,I=g,q=A,ne=m):(_=l,S=h,C=f,O=d,X=g,I=u,q=m,ne=A)):(D=h,H=d,Y=u,Ie=A,h>=0?(_=l,S=c,C=f,O=p,X=g,I=b,q=m,ne=M):(_=c,S=l,C=p,O=f,X=b,I=g,q=M,ne=m)),D===0)return null;const ee=_/D,ve=S/D,Ee=1/D,Ge=C-ee*H,Ze=O-ve*H,fe=X-ee*Y,We=I-ve*Y,rt=q-ee*Ie,lt=ne-ve*Ie,Ve=rt*We-lt*fe,ct=Ge*lt-Ze*rt,At=fe*Ze-We*Ge;if(s){if(Ve<0||ct<0||At<0)return null}else if((Ve<0||ct<0||At<0)&&(Ve>0||ct>0||At>0))return null;const mt=Ve+ct+At;if(mt===0)return null;const Mt=Ee*(Ve*H+ct*Y+At*Ie);return(mt>0?Mt<0:Mt>0)?null:this.at(Mt/mt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ar extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bh=new Vt,gs=new vc,Pa=new po,Th=new U,La=new U,Da=new U,Ia=new U,Ko=new U,Na=new U,wh=new U,Ua=new U;class On extends yn{constructor(e=new En,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Ko.fromBufferAttribute(f,e),a?Na.addScaledVector(Ko,h):Na.addScaledVector(Ko.sub(t),h))}t.add(Na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Pa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Pa,Th)===null||gs.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(bh.copy(r).invert(),gs.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=p.length;g<b;g++){const u=p[g],m=a[u.materialIndex],M=Math.max(u.start,d.start),A=Math.min(o.count,Math.min(u.start+u.count,d.start+d.count));for(let y=M,P=A;y<P;y+=3){const R=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=Fa(this,m,e,n,c,h,f,R,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let u=g,m=b;u<m;u+=3){const M=o.getX(u),A=o.getX(u+1),y=o.getX(u+2);s=Fa(this,a,e,n,c,h,f,M,A,y),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=p.length;g<b;g++){const u=p[g],m=a[u.materialIndex],M=Math.max(u.start,d.start),A=Math.min(l.count,Math.min(u.start+u.count,d.start+d.count));for(let y=M,P=A;y<P;y+=3){const R=y,_=y+1,S=y+2;s=Fa(this,m,e,n,c,h,f,R,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let u=g,m=b;u<m;u+=3){const M=u,A=u+1,y=u+2;s=Fa(this,a,e,n,c,h,f,M,A,y),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}}function dp(i,e,t,n,s,r,a,o){let l;if(e.side===Wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Rs,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,La),i.getVertexPosition(l,Da),i.getVertexPosition(c,Ia);const h=dp(i,e,t,n,La,Da,Ia,wh);if(h){const f=new U;vi.getBarycoord(wh,La,Da,Ia,f),s&&(h.uv=vi.getInterpolatedAttribute(s,o,l,c,f,new Ae)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,f,new Ae)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new U,materialIndex:0};vi.getNormal(La,Da,Ia,p.normal),h.face=p,h.barycoord=f}return h}class jr extends Dn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Mn,h=Mn,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _s=new po,pp=new Ae(.5,.5),Oa=new U;class pr{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],d=r[7],g=r[8],b=r[9],u=r[10],m=r[11],M=r[12],A=r[13],y=r[14],P=r[15];if(s[0].setComponents(c-a,d-h,m-g,P-M).normalize(),s[1].setComponents(c+a,d+h,m+g,P+M).normalize(),s[2].setComponents(c+o,d+f,m+b,P+A).normalize(),s[3].setComponents(c-o,d-f,m-b,P-A).normalize(),n)s[4].setComponents(l,p,u,y).normalize(),s[5].setComponents(c-l,d-p,m-u,P-y).normalize();else if(s[4].setComponents(c-l,d-p,m-u,P-y).normalize(),t===Si)s[5].setComponents(c+l,d+p,m+u,P+y).normalize();else if(t===Jr)s[5].setComponents(l,p,u,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=pp.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Oa.x=s.normal.x>0?e.max.x:e.min.x,Oa.y=s.normal.y>0?e.max.y:e.min.y,Oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ah=new Vt;class xc{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pr),n[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new pr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new xc().copy(this)}}class eu extends Dn{constructor(e=[],t=ur,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mp extends Dn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ds extends Dn{constructor(e,t,n=Li,s,r,a,o=Mn,l=Mn,c,h=hs,f=1){if(h!==hs&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:f};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tu extends Ds{constructor(e,t=Li,n=ur,s,r,a=Mn,o=Mn,l,c=hs){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nu extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dn extends En{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let p=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function g(b,u,m,M,A,y,P,R,_,S,D){const C=y/_,O=P/S,H=y/2,X=P/2,I=R/2,Y=_+1,q=S+1;let ne=0,Ie=0;const ee=new U;for(let ve=0;ve<q;ve++){const Ee=ve*O-X;for(let Ge=0;Ge<Y;Ge++){const Ze=Ge*C-H;ee[b]=Ze*M,ee[u]=Ee*A,ee[m]=I,c.push(ee.x,ee.y,ee.z),ee[b]=0,ee[u]=0,ee[m]=R>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(Ge/_),f.push(1-ve/S),ne+=1}}for(let ve=0;ve<S;ve++)for(let Ee=0;Ee<_;Ee++){const Ge=p+Ee+Y*ve,Ze=p+Ee+Y*(ve+1),fe=p+(Ee+1)+Y*(ve+1),We=p+(Ee+1)+Y*ve;l.push(Ge,Ze,We),l.push(Ze,fe,We),Ie+=6}o.addGroup(d,Ie,D),d+=Ie,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zi extends En{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){const d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fn extends En{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],d=[];let g=0;const b=[],u=n/2;let m=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(d,2));function M(){const y=new U,P=new U;let R=0;const _=(t-e)/n;for(let S=0;S<=r;S++){const D=[],C=S/r,O=C*(t-e)+e;for(let H=0;H<=s;H++){const X=H/s,I=X*l+o,Y=Math.sin(I),q=Math.cos(I);P.x=O*Y,P.y=-C*n+u,P.z=O*q,f.push(P.x,P.y,P.z),y.set(Y,_,q).normalize(),p.push(y.x,y.y,y.z),d.push(X,1-C),D.push(g++)}b.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){const C=b[D][S],O=b[D+1][S],H=b[D+1][S+1],X=b[D][S+1];(e>0||D!==0)&&(h.push(C,O,X),R+=3),(t>0||D!==r-1)&&(h.push(O,H,X),R+=3)}c.addGroup(m,R,0),m+=R}function A(y){const P=g,R=new Ae,_=new U;let S=0;const D=y===!0?e:t,C=y===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,u*C,0),p.push(0,C,0),d.push(.5,.5),g++;const O=g;for(let H=0;H<=s;H++){const I=H/s*l+o,Y=Math.cos(I),q=Math.sin(I);_.x=D*q,_.y=u*C,_.z=D*Y,f.push(_.x,_.y,_.z),p.push(0,C,0),R.x=Y*.5+.5,R.y=q*.5*C+.5,d.push(R.x,R.y),g++}for(let H=0;H<s;H++){const X=P+H,I=O+H;y===!0?h.push(I,I+1,X):h.push(I+1,I,X),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Di{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new Vt;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Mc extends Di{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*f+this.aX,c=p*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gp extends Mc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Sc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,d*=h,s(a,o,p,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Rh=new U,Ch=new U,Jo=new Sc,Qo=new Sc,jo=new Sc;class ea extends Di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ch.subVectors(s[0],s[1]).add(s[0]),c=Ch);const f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rh),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(p),d),u=Math.pow(p.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),u<1e-4&&(u=b),Jo.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,b,u),Qo.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,b,u),jo.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,b,u)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Qo.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),jo.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Jo.calc(l),Qo.calc(l),jo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ph(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _p(i,e){const t=1-i;return t*t*e}function vp(i,e){return 2*(1-i)*i*e}function xp(i,e){return i*i*e}function Wr(i,e,t,n){return _p(i,e)+vp(i,t)+xp(i,n)}function Mp(i,e){const t=1-i;return t*t*t*e}function Sp(i,e){const t=1-i;return 3*t*t*i*e}function yp(i,e){return 3*(1-i)*i*i*e}function Ep(i,e){return i*i*i*e}function Xr(i,e,t,n,s){return Mp(i,e)+Sp(i,t)+yp(i,n)+Ep(i,s)}class iu extends Di{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bp extends Di{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class su extends Di{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tp extends Di{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends Di{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Di{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y),Wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ph(o,l.x,c.x,h.x,f.x),Ph(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}}var co=Object.freeze({__proto__:null,ArcCurve:gp,CatmullRomCurve3:ea,CubicBezierCurve:iu,CubicBezierCurve3:bp,EllipseCurve:Mc,LineCurve:su,LineCurve3:Tp,QuadraticBezierCurve:ru,QuadraticBezierCurve3:au,SplineCurve:ou});class wp extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new co[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Lh extends wp{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new su(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new ru(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new iu(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ou(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Mc(e,t,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sr extends Lh{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Lh().fromJSON(s))}return this}}function Ap(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=lu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Dp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let p=t;p<s;p+=t){const d=i[p],g=i[p+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ta(r,a,t,o,l,c,0),a}function lu(i,e,t,n,s){let r;if(s===Vp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Dh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Dh(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(ia(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mr(t,t.next)||ln(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Op(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Cp(i,n,s,r):Rp(i)){e.push(l.i,i.i,c.i),ia(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Pp(Is(i),e),ta(i,e,t,n,s,r,2)):a===2&&Lp(i,e,t,n,s,r):ta(Is(i),e,t,n,s,r,1);break}}}function Rp(i){const e=i.prev,t=i,n=i.next;if(ln(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),p=Math.max(s,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=d&&Br(s,o,r,l,a,c,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cp(i,e,t,n){const s=i.prev,r=i,a=i.next;if(ln(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,p=a.y,d=Math.min(o,l,c),g=Math.min(h,f,p),b=Math.max(o,l,c),u=Math.max(h,f,p),m=Zl(d,g,e,t,n),M=Zl(b,u,e,t,n);let A=i.prevZ,y=i.nextZ;for(;A&&A.z>=m&&y&&y.z<=M;){if(A.x>=d&&A.x<=b&&A.y>=g&&A.y<=u&&A!==s&&A!==a&&Br(o,h,l,f,c,p,A.x,A.y)&&ln(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=d&&y.x<=b&&y.y>=g&&y.y<=u&&y!==s&&y!==a&&Br(o,h,l,f,c,p,y.x,y.y)&&ln(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=b&&A.y>=g&&A.y<=u&&A!==s&&A!==a&&Br(o,h,l,f,c,p,A.x,A.y)&&ln(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=b&&y.y>=g&&y.y<=u&&y!==s&&y!==a&&Br(o,h,l,f,c,p,y.x,y.y)&&ln(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!mr(n,s)&&hu(n,t,t.next,s)&&na(n,s)&&na(s,n)&&(e.push(n.i,t.i,s.i),ia(t),ia(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function Lp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kp(a,o)){let l=fu(a,o);a=Is(a,a.next),l=Is(l,l.next),ta(a,e,t,n,s,r,0),ta(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Dp(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=lu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zp(c))}s.sort(Ip);for(let r=0;r<s.length;r++)t=Np(s[r],t);return t}function Ip(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Np(i,e){const t=Up(i,e);if(!t)return e;const n=fu(t,i);return Is(n,n.next),Is(t,t.next)}function Up(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(mr(i,t))return t;do{if(mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);na(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Fp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Fp(i,e){return ln(i.prev,i,e.prev)<0&&ln(e.next,i,i.next)<0}function Op(i,e,t,n){let s=i;do s.z===0&&(s.z=Zl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bp(s)}function Bp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Zl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Br(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&cu(i,e,t,n,s,r,a,o)}function kp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hp(i,e)&&(na(i,e)&&na(e,i)&&Gp(i,e)&&(ln(i.prev,i,e.prev)||ln(i,e.prev,e))||mr(i,e)&&ln(i.prev,i,i.next)>0&&ln(e.prev,e,e.next)>0)}function ln(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mr(i,e){return i.x===e.x&&i.y===e.y}function hu(i,e,t,n){const s=za(ln(i,e,t)),r=za(ln(i,e,n)),a=za(ln(t,n,i)),o=za(ln(t,n,e));return!!(s!==r&&a!==o||s===0&&Ba(i,t,e)||r===0&&Ba(i,n,e)||a===0&&Ba(t,i,n)||o===0&&Ba(t,e,n))}function Ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Hp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return ln(i.prev,i,i.next)<0?ln(i,e,i.next)>=0&&ln(i,i.prev,e)>=0:ln(i,e,i.prev)<0||ln(i,i.next,e)<0}function Gp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fu(i,e){const t=$l(i.i,i.x,i.y),n=$l(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dh(i,e,t,n){const s=$l(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Wp{static triangulate(e,t,n=2){return Ap(e,t,n)}}class or{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return or.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Ih(e),Nh(n,e);let a=e.length;t.forEach(Ih);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nh(n,t[l]);const o=Wp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ih(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ss extends En{constructor(e=new sr([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Xp;let A,y=!1,P,R,_,S;if(m){A=m.getSpacedPoints(h),y=!0,p=!1;const K=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(h,K),R=new U,_=new U,S=new U}p||(u=0,d=0,g=0,b=0);const D=o.extractPoints(c);let C=D.shape;const O=D.holes;if(!or.isClockWise(C)){C=C.reverse();for(let K=0,Ye=O.length;K<Ye;K++){const j=O[K];or.isClockWise(j)&&(O[K]=j.reverse())}}function X(K){const j=10000000000000001e-36;let w=K[0];for(let le=1;le<=K.length;le++){const Le=le%K.length,Te=K[Le],$e=Te.x-w.x,ie=Te.y-w.y,Se=$e*$e+ie*ie,N=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(w.x),Math.abs(w.y)),Ce=j*N*N;if(Se<=Ce){K.splice(Le,1),le--;continue}w=Te}}X(C),O.forEach(X);const I=O.length,Y=C;for(let K=0;K<I;K++){const Ye=O[K];C=C.concat(Ye)}function q(K,Ye,j){return Ye||Gt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Ye,j)}const ne=C.length;function Ie(K,Ye,j){let w,le,Le;const Te=K.x-Ye.x,$e=K.y-Ye.y,ie=j.x-K.x,Se=j.y-K.y,N=Te*Te+$e*$e,Ce=Te*Se-$e*ie;if(Math.abs(Ce)>Number.EPSILON){const ze=Math.sqrt(N),xe=Math.sqrt(ie*ie+Se*Se),W=Ye.x-$e/ze,$=Ye.y+Te/ze,Ne=j.x-Se/xe,we=j.y+ie/xe,E=((Ne-W)*Se-(we-$)*ie)/(Te*Se-$e*ie);w=W+Te*E-K.x,le=$+$e*E-K.y;const v=w*w+le*le;if(v<=2)return new Ae(w,le);Le=Math.sqrt(v/2)}else{let ze=!1;Te>Number.EPSILON?ie>Number.EPSILON&&(ze=!0):Te<-Number.EPSILON?ie<-Number.EPSILON&&(ze=!0):Math.sign($e)===Math.sign(Se)&&(ze=!0),ze?(w=-$e,le=Te,Le=Math.sqrt(N)):(w=Te,le=$e,Le=Math.sqrt(N/2))}return new Ae(w/Le,le/Le)}const ee=[];for(let K=0,Ye=Y.length,j=Ye-1,w=K+1;K<Ye;K++,j++,w++)j===Ye&&(j=0),w===Ye&&(w=0),ee[K]=Ie(Y[K],Y[j],Y[w]);const ve=[];let Ee,Ge=ee.concat();for(let K=0,Ye=I;K<Ye;K++){const j=O[K];Ee=[];for(let w=0,le=j.length,Le=le-1,Te=w+1;w<le;w++,Le++,Te++)Le===le&&(Le=0),Te===le&&(Te=0),Ee[w]=Ie(j[w],j[Le],j[Te]);ve.push(Ee),Ge=Ge.concat(Ee)}let Ze;if(u===0)Ze=or.triangulateShape(Y,O);else{const K=[],Ye=[];for(let j=0;j<u;j++){const w=j/u,le=d*Math.cos(w*Math.PI/2),Le=g*Math.sin(w*Math.PI/2)+b;for(let Te=0,$e=Y.length;Te<$e;Te++){const ie=q(Y[Te],ee[Te],Le);ct(ie.x,ie.y,-le),w===0&&K.push(ie)}for(let Te=0,$e=I;Te<$e;Te++){const ie=O[Te];Ee=ve[Te];const Se=[];for(let N=0,Ce=ie.length;N<Ce;N++){const ze=q(ie[N],Ee[N],Le);ct(ze.x,ze.y,-le),w===0&&Se.push(ze)}w===0&&Ye.push(Se)}}Ze=or.triangulateShape(K,Ye)}const fe=Ze.length,We=g+b;for(let K=0;K<ne;K++){const Ye=p?q(C[K],Ge[K],We):C[K];y?(_.copy(P.normals[0]).multiplyScalar(Ye.x),R.copy(P.binormals[0]).multiplyScalar(Ye.y),S.copy(A[0]).add(_).add(R),ct(S.x,S.y,S.z)):ct(Ye.x,Ye.y,0)}for(let K=1;K<=h;K++)for(let Ye=0;Ye<ne;Ye++){const j=p?q(C[Ye],Ge[Ye],We):C[Ye];y?(_.copy(P.normals[K]).multiplyScalar(j.x),R.copy(P.binormals[K]).multiplyScalar(j.y),S.copy(A[K]).add(_).add(R),ct(S.x,S.y,S.z)):ct(j.x,j.y,f/h*K)}for(let K=u-1;K>=0;K--){const Ye=K/u,j=d*Math.cos(Ye*Math.PI/2),w=g*Math.sin(Ye*Math.PI/2)+b;for(let le=0,Le=Y.length;le<Le;le++){const Te=q(Y[le],ee[le],w);ct(Te.x,Te.y,f+j)}for(let le=0,Le=O.length;le<Le;le++){const Te=O[le];Ee=ve[le];for(let $e=0,ie=Te.length;$e<ie;$e++){const Se=q(Te[$e],Ee[$e],w);y?ct(Se.x,Se.y+A[h-1].y,A[h-1].x+j):ct(Se.x,Se.y,f+j)}}}rt(),lt();function rt(){const K=s.length/3;if(p){let Ye=0,j=ne*Ye;for(let w=0;w<fe;w++){const le=Ze[w];At(le[2]+j,le[1]+j,le[0]+j)}Ye=h+u*2,j=ne*Ye;for(let w=0;w<fe;w++){const le=Ze[w];At(le[0]+j,le[1]+j,le[2]+j)}}else{for(let Ye=0;Ye<fe;Ye++){const j=Ze[Ye];At(j[2],j[1],j[0])}for(let Ye=0;Ye<fe;Ye++){const j=Ze[Ye];At(j[0]+ne*h,j[1]+ne*h,j[2]+ne*h)}}n.addGroup(K,s.length/3-K,0)}function lt(){const K=s.length/3;let Ye=0;Ve(Y,Ye),Ye+=Y.length;for(let j=0,w=O.length;j<w;j++){const le=O[j];Ve(le,Ye),Ye+=le.length}n.addGroup(K,s.length/3-K,1)}function Ve(K,Ye){let j=K.length;for(;--j>=0;){const w=j;let le=j-1;le<0&&(le=K.length-1);for(let Le=0,Te=h+u*2;Le<Te;Le++){const $e=ne*Le,ie=ne*(Le+1),Se=Ye+w+$e,N=Ye+le+$e,Ce=Ye+le+ie,ze=Ye+w+ie;mt(Se,N,Ce,ze)}}}function ct(K,Ye,j){l.push(K),l.push(Ye),l.push(j)}function At(K,Ye,j){Mt(K),Mt(Ye),Mt(j);const w=s.length/3,le=M.generateTopUV(n,s,w-3,w-2,w-1);Tt(le[0]),Tt(le[1]),Tt(le[2])}function mt(K,Ye,j,w){Mt(K),Mt(Ye),Mt(w),Mt(Ye),Mt(j),Mt(w);const le=s.length/3,Le=M.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);Tt(Le[0]),Tt(Le[1]),Tt(Le[3]),Tt(Le[1]),Tt(Le[2]),Tt(Le[3])}function Mt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Tt(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new co[s.type]().fromJSON(s)),new Ss(n,e.options)}}const Xp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],p=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],u=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-f),new Ae(p,1-g),new Ae(b,1-m)]:[new Ae(o,1-l),new Ae(h,1-f),new Ae(d,1-g),new Ae(u,1-m)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ra extends En{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ct(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,f=new U,p=new Ae,d=new U,g=new U,b=new U;let u=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:u=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-u,d.z=m*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:u=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-u,d.z=m*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(g)}for(let M=0;M<=t;M++){const A=n+M*h*s,y=Math.sin(A),P=Math.cos(A);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*y,f.y=e[R].y,f.z=e[R].x*P,a.push(f.x,f.y,f.z),p.x=M/t,p.y=R/(e.length-1),o.push(p.x,p.y);const _=l[3*R+0]*y,S=l[3*R+1],D=l[3*R+0]*P;c.push(_,S,D)}}for(let M=0;M<t;M++)for(let A=0;A<e.length-1;A++){const y=A+M*e.length,P=y,R=y+e.length,_=y+e.length+1,S=y+1;r.push(P,R,S),r.push(_,S,R)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.points,e.segments,e.phiStart,e.phiLength)}}class zt extends En{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,p=t/l,d=[],g=[],b=[],u=[];for(let m=0;m<h;m++){const M=m*p-a;for(let A=0;A<c;A++){const y=A*f-r;g.push(y,-M,0),b.push(0,0,1),u.push(A/o),u.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const A=M+c*m,y=M+c*(m+1),P=M+1+c*(m+1),R=M+1+c*m;d.push(A,y,R),d.push(y,P,R)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(b,3)),this.setAttribute("uv",new Ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class ys extends En{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new U,p=new U,d=[],g=[],b=[],u=[];for(let m=0;m<=n;m++){const M=[],A=m/n,y=a+A*o,P=e*Math.cos(y),R=Math.sqrt(e*e-P*P);let _=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const D=S/t,C=s+D*r;f.x=-R*Math.cos(C),f.y=P,f.z=R*Math.sin(C),g.push(f.x,f.y,f.z),p.copy(f).normalize(),b.push(p.x,p.y,p.z),u.push(D+_,1-A),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){const A=h[m][M+1],y=h[m][M],P=h[m+1][M],R=h[m+1][M+1];(m!==0||a>0)&&d.push(A,y,R),(m!==n-1||l<Math.PI)&&d.push(y,P,R)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(b,3)),this.setAttribute("uv",new Ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Es extends En{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],f=[],p=new U,d=new U,g=new U;for(let b=0;b<=n;b++){const u=a+b/n*o;for(let m=0;m<=s;m++){const M=m/s*r;d.x=(e+t*Math.cos(u))*Math.cos(M),d.y=(e+t*Math.cos(u))*Math.sin(M),d.z=t*Math.sin(u),c.push(d.x,d.y,d.z),p.x=e*Math.cos(M),p.y=e*Math.sin(M),g.subVectors(d,p).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let u=1;u<=s;u++){const m=(s+1)*b+u-1,M=(s+1)*(b-1)+u-1,A=(s+1)*(b-1)+u,y=(s+1)*b+u;l.push(m,M,y),l.push(M,A,y)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class gr extends En{constructor(e=new au(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new Ae;let h=new U;const f=[],p=[],d=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(d,2));function b(){for(let A=0;A<t;A++)u(A);u(r===!1?t:0),M(),m()}function u(A){h=e.getPointAt(A/t,h);const y=a.normals[A],P=a.binormals[A];for(let R=0;R<=s;R++){const _=R/s*Math.PI*2,S=Math.sin(_),D=-Math.cos(_);l.x=D*y.x+S*P.x,l.y=D*y.y+S*P.y,l.z=D*y.z+S*P.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=t;A++)for(let y=1;y<=s;y++){const P=(s+1)*(A-1)+(y-1),R=(s+1)*A+(y-1),_=(s+1)*A+y,S=(s+1)*(A-1)+y;g.push(P,R,S),g.push(R,_,S)}}function M(){for(let A=0;A<=t;A++)for(let y=0;y<=s;y++)c.x=A/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new gr(new co[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function _r(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Uh(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gn(i){const e={};for(let t=0;t<i.length;t++){const n=_r(i[t]);for(const s in n)e[s]=n[s]}return e}function Uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}const xi={clone:_r,merge:Gn};var Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class du extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ri extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Kp extends xr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Jp extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qp extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jp{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){const d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const e0=new jp;class aa{constructor(e){this.manager=e!==void 0?e:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}aa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class t0 extends Error{constructor(e,t){super(e),this.response=t}}class n0 extends aa{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Yr.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&xt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Hi[e],f=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=p?parseInt(p):0,g=d!==0;let b=0;const u=new ReadableStream({start(m){M();function M(){f.read().then(({done:A,value:y})=>{if(A)m.close();else{b+=y.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let R=0,_=h.length;R<_;R++){const S=h[R];S.onProgress&&S.onProgress(P)}m.enqueue(y),M()}},A=>{m.error(A)})}}});return new Response(u)}else throw new t0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),p=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(p);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Yr.add(`file:${e}`,c);const h=Hi[e];delete Hi[e];for(let f=0,p=h.length;f<p;f++){const d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let f=0,p=h.length;f<p;f++){const d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const js=new WeakMap;class i0 extends aa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Yr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=js.get(a);f===void 0&&(f=[],js.set(a,f)),f.push({onLoad:t,onError:s})}return a}const o=Qr("img");function l(){h(),t&&t(this);const f=js.get(this)||[];for(let p=0;p<f.length;p++){const d=f[p];d.onLoad&&d.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Yr.remove(`image:${e}`);const p=js.get(this)||[];for(let d=0;d<p.length;d++){const g=p[d];g.onError&&g.onError(f)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class s0 extends aa{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new jr,o=new n0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Gt(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){const t=new jr;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:oi,e.wrapT=t.wrapT!==void 0?t.wrapT:oi,e.magFilter=t.magFilter!==void 0?t.magFilter:Sn,e.minFilter=t.minFilter!==void 0?t.minFilter:Sn,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Yi),t.mipmapCount===1&&(e.minFilter=Sn),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class r0 extends aa{constructor(e){super(e)}load(e,t,n,s){const r=new Dn,a=new i0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class yc extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class a0 extends yc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const el=new Vt,Oh=new U,Bh=new U;class pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Jr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ka=new U,Ha=new yi,Ti=new U;class mu extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Ha,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ka,Ha,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const os=new U,zh=new Ae,kh=new Ae;class ai extends mu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,zh,kh),t.subVectors(kh,zh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class o0 extends pu{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ga extends yc{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new o0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ec extends mu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class l0 extends pu{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c0 extends yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new l0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const er=-90,tr=1;class Kl extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ai(er,tr,e,t);s.layers=this.layers,this.add(s);const r=new ai(er,tr,e,t);r.layers=this.layers,this.add(r);const a=new ai(er,tr,e,t);a.layers=this.layers,this.add(a);const o=new ai(er,tr,e,t);o.layers=this.layers,this.add(o);const l=new ai(er,tr,e,t);l.layers=this.layers,this.add(l);const c=new ai(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class h0 extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class f0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=u0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function u0(){this._document.hidden===!1&&this.reset()}const Hh=new Vt;class d0{constructor(e,t,n=0,s=1/0){this.ray=new vc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(Gh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jl(e[s],this,n,t);return n.sort(Gh),n}}function Gh(i,e){return i.distance-e.distance}function Jl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Jl(r[a],e,t,!0)}}class Vh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class p0 extends fs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Wh(i,e,t,n){const s=m0(n);switch(t){case kf:return i*e;case Gf:return i*e/s.components*s.byteLength;case hc:return i*e/s.components*s.byteLength;case Ps:return i*e*2/s.components*s.byteLength;case fc:return i*e*2/s.components*s.byteLength;case Hf:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case uc:return i*e*4/s.components*s.byteLength;case ja:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case yl:case El:case Tl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case ro:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case Zn:case Ff:return{byteLength:1,components:1};case $r:case Of:case mn:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Li:case oc:case li:return{byteLength:4,components:1};case Bf:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function g0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){const g=f[p],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++p,f[p]=b)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){const b=f[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,P0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,L0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,H0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Eg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ug=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Og=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ut={alphahash_fragment:_0,alphahash_pars_fragment:v0,alphamap_fragment:x0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:y0,aomap_fragment:E0,aomap_pars_fragment:b0,batching_pars_vertex:T0,batching_vertex:w0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:z0,common:k0,defaultnormal_vertex:H0,displacementmap_pars_vertex:G0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:Y0,colorspace_pars_fragment:q0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:K0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:lm,envmap_vertex:Q0,fog_vertex:j0,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:fm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:_m,lightprobes_pars_fragment:vm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:ym,map_fragment:Em,map_pars_fragment:bm,map_particle_fragment:Tm,map_particle_pars_fragment:wm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Pm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Im,normal_fragment_begin:Nm,normal_fragment_maps:Um,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Vm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:Ym,project_vertex:qm,dithering_fragment:Zm,dithering_pars_fragment:$m,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:jm,shadowmap_vertex:eg,shadowmask_pars_fragment:tg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:fg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:_g,backgroundCube_vert:vg,backgroundCube_frag:xg,cube_vert:Mg,cube_frag:Sg,depth_vert:yg,depth_frag:Eg,distance_vert:bg,distance_frag:Tg,equirect_vert:wg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ig,meshmatcap_vert:Ng,meshmatcap_frag:Ug,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:zg,meshphysical_vert:kg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:Yg,shadow_frag:qg,sprite_vert:Zg,sprite_frag:$g},at={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Ci={basic:{uniforms:Gn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Gn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Gn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Gn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Gn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Gn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Gn([at.points,at.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Gn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Gn([at.common,at.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Gn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Gn([at.sprite,at.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Gn([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Gn([at.lights,at.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Ci.physical={uniforms:Gn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};const Va={r:0,b:0,g:0},Kg=new Vt,_u=new wt;_u.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e,t,n,s,r){const a=new gt(0);let o=s===!0?0:1,l,c,h=null,f=0,p=null;function d(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){const y=M.backgroundBlurriness>0;A=e.get(A,y)}return A}function g(M){let A=!1;const y=d(M);y===null?u(a,o):y&&y.isColor&&(u(y,1),A=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(M,A){const y=d(A);y&&y.isCubeTexture?(c===void 0&&(c=new On(new dn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:_r(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_u),c.material.toneMapped=kt.getTransfer(y.colorSpace)!==Jt,(h!==y||f!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new On(new zt(2,2),new pn({name:"BackgroundMaterial",uniforms:_r(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=kt.getTransfer(y.colorSpace)!==Jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function u(M,A){M.getRGB(Va,uu(i)),t.buffers.color.setClear(Va.r,Va.g,Va.b,A,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,u(a,o)},render:g,addToRenderList:b,dispose:m}}function Qg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(O,H,X,I,Y){let q=!1;const ne=f(O,I,X,H);r!==ne&&(r=ne,c(r.object)),q=d(O,I,X,Y),q&&g(O,I,X,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(O,H,X,I),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function f(O,H,X,I){const Y=I.wireframe===!0;let q=n[H.id];q===void 0&&(q={},n[H.id]=q);const ne=O.isInstancedMesh===!0?O.id:0;let Ie=q[ne];Ie===void 0&&(Ie={},q[ne]=Ie);let ee=Ie[X.id];ee===void 0&&(ee={},Ie[X.id]=ee);let ve=ee[Y];return ve===void 0&&(ve=p(l()),ee[Y]=ve),ve}function p(O){const H=[],X=[],I=[];for(let Y=0;Y<t;Y++)H[Y]=0,X[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:X,attributeDivisors:I,object:O,attributes:{},index:null}}function d(O,H,X,I){const Y=r.attributes,q=H.attributes;let ne=0;const Ie=X.getAttributes();for(const ee in Ie)if(Ie[ee].location>=0){const Ee=Y[ee];let Ge=q[ee];if(Ge===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(Ge=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(Ge=O.instanceColor)),Ee===void 0||Ee.attribute!==Ge||Ge&&Ee.data!==Ge.data)return!0;ne++}return r.attributesNum!==ne||r.index!==I}function g(O,H,X,I){const Y={},q=H.attributes;let ne=0;const Ie=X.getAttributes();for(const ee in Ie)if(Ie[ee].location>=0){let Ee=q[ee];Ee===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(Ee=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(Ee=O.instanceColor));const Ge={};Ge.attribute=Ee,Ee&&Ee.data&&(Ge.data=Ee.data),Y[ee]=Ge,ne++}r.attributes=Y,r.attributesNum=ne,r.index=I}function b(){const O=r.newAttributes;for(let H=0,X=O.length;H<X;H++)O[H]=0}function u(O){m(O,0)}function m(O,H){const X=r.newAttributes,I=r.enabledAttributes,Y=r.attributeDivisors;X[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),Y[O]!==H&&(i.vertexAttribDivisor(O,H),Y[O]=H)}function M(){const O=r.newAttributes,H=r.enabledAttributes;for(let X=0,I=H.length;X<I;X++)H[X]!==O[X]&&(i.disableVertexAttribArray(X),H[X]=0)}function A(O,H,X,I,Y,q,ne){ne===!0?i.vertexAttribIPointer(O,H,X,Y,q):i.vertexAttribPointer(O,H,X,I,Y,q)}function y(O,H,X,I){b();const Y=I.attributes,q=X.getAttributes(),ne=H.defaultAttributeValues;for(const Ie in q){const ee=q[Ie];if(ee.location>=0){let ve=Y[Ie];if(ve===void 0&&(Ie==="instanceMatrix"&&O.instanceMatrix&&(ve=O.instanceMatrix),Ie==="instanceColor"&&O.instanceColor&&(ve=O.instanceColor)),ve!==void 0){const Ee=ve.normalized,Ge=ve.itemSize,Ze=e.get(ve);if(Ze===void 0)continue;const fe=Ze.buffer,We=Ze.type,rt=Ze.bytesPerElement,lt=We===i.INT||We===i.UNSIGNED_INT||ve.gpuType===oc;if(ve.isInterleavedBufferAttribute){const Ve=ve.data,ct=Ve.isInterleavedBuffer===!0?Ve.stride:Ve.itemSize,At=ve.offset;if(Ve.isInstancedInterleavedBuffer||Ve.isInstancedBufferAttribute){for(let mt=0;mt<ee.locationSize;mt++)m(ee.location+mt,Ve.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let mt=0;mt<ee.locationSize;mt++)u(ee.location+mt);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let mt=0;mt<ee.locationSize;mt++)A(ee.location+mt,Ge/ee.locationSize,We,Ee,ct*rt,(At+Ge/ee.locationSize*mt)*rt,lt)}else{if(ve.isInstancedBufferAttribute){for(let Ve=0;Ve<ee.locationSize;Ve++)m(ee.location+Ve,ve.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ve=0;Ve<ee.locationSize;Ve++)u(ee.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Ve=0;Ve<ee.locationSize;Ve++)A(ee.location+Ve,Ge/ee.locationSize,We,Ee,Ge*rt,Ge/ee.locationSize*Ve*rt,lt)}}else if(ne!==void 0){const Ee=ne[Ie];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(ee.location,Ee);break;case 3:i.vertexAttrib3fv(ee.location,Ee);break;case 4:i.vertexAttrib4fv(ee.location,Ee);break;default:i.vertexAttrib1fv(ee.location,Ee)}}}}M()}function P(){D();for(const O in n){const H=n[O];for(const X in H){const I=H[X];for(const Y in I){const q=I[Y];for(const ne in q)h(q[ne].object),delete q[ne];delete I[Y]}}delete n[O]}}function R(O){if(n[O.id]===void 0)return;const H=n[O.id];for(const X in H){const I=H[X];for(const Y in I){const q=I[Y];for(const ne in q)h(q[ne].object),delete q[ne];delete I[Y]}}delete n[O.id]}function _(O){for(const H in n){const X=n[H];for(const I in X){const Y=X[I];if(Y[O.id]===void 0)continue;const q=Y[O.id];for(const ne in q)h(q[ne].object),delete q[ne];delete Y[O.id]}}}function S(O){for(const H in n){const X=n[H],I=O.isInstancedMesh===!0?O.id:0,Y=X[I];if(Y!==void 0){for(const q in Y){const ne=Y[q];for(const Ie in ne)h(ne[Ie].object),delete ne[Ie];delete Y[q]}delete X[I],Object.keys(X).length===0&&delete n[H]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:u,disableUnusedAttributes:M}}function jg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Mi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==li&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:y,maxSamples:P,samples:R}}function t_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ri,o=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,d){const g=f.clippingPlanes,b=f.clipIntersection,u=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{const M=r?0:n,A=M*4;let y=m.clippingState||null;l.value=y,y=h(g,p,A,d);for(let P=0;P!==A;++P)y[P]=t[P];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,d,g){const b=f!==null?f.length:0;let u=null;if(b!==0){if(u=l.value,g!==!0||u===null){const m=d+b*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(u===null||u.length<m)&&(u=new Float32Array(m));for(let A=0,y=d;A!==b;++A,y+=4)a.copy(f[A]).applyMatrix4(M,o),a.normal.toArray(u,y),u[y+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,u}}class bc extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new dn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Vn});r.uniforms.tEquirect.value=t;const a=new On(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Sn),new Kl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Xh=256,n_=3,i_=20,vu=256,xu=16,s_=3,r_=new U,a_=new gt;class ws{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kl(1,10,null),this._boxMesh=new On(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=r_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(a_));const u=new Kl(n,s,h);return u.position.copy(o),u.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xh,qf(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===Zr?this._setSize(e.image.length===0?Xh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Yh(e,!1,!1),n=Math.log2(e)-n_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ur||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=l_());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xu);for(let a=0;a<=n;a++){const o=ws.lodToRoughness(a,n);if(a>n-s_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Yh(i,e,t){return new bc(i,{minFilter:Yi,generateMipmaps:e,type:mn,colorSpace:Kr,depthBuffer:t})}function oa(i,e,t){return new pn({name:i,uniforms:e,vertexShader:Ut.cube_vert,fragmentShader:t,side:Wn,blending:Vn,depthTest:!1,depthWrite:!1})}function o_(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l_(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c_(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qh(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zh(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?a(p):r(p)}function r(p){if(p&&p.isTexture){const d=p.mapping;if(d===Qa||d===Ro)if(e.has(p)){const g=e.get(p).texture;return o(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const b=new bc(g.height);return b.fromEquirectangularTexture(i,p),e.set(p,b),p.addEventListener("dispose",c),o(b.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const d=p.mapping,g=d===Qa||d===Ro,b=d===ur||d===Zr;if(g||b){let u=t.get(p);const m=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new ws(i)),u=g?n.fromEquirectangular(p,u):n.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{const M=p.image;return g&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new ws(i)),u=g?n.fromEquirectangular(p):n.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function o(p,d){return d===Qa?p.mapping=ur:d===Ro&&(p.mapping=Zr),p}function l(p){let d=0;const g=6;for(let b=0;b<g;b++)p[b]!==void 0&&d++;return d===g}function c(p){const d=p.target;d.removeEventListener("dispose",c);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(p){const d=p.target;d.removeEventListener("dispose",h);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function f_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function u_(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const u in g.attributes)e.remove(g.attributes[u]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){const b=g.attributes;for(const u in b)e.update(b[u],i.ARRAY_BUFFER)}function f(g){const b=g.index,u=g.attributes.position;let m=0;if(u===void 0)return;const M=b!==null?b.array.length:u.array.length/3-1,A=u.count>=65535?jf:Qf,y=new A(Math.ceil(M/3)*6,1),P=y.array;if(b!==null){const _=b.array;m=b.version;for(let S=0,D=0;S<M;S+=3){const C=_[S+0],O=_[S+1],H=_[S+2];P[D++]=C,P[D++]=O,P[D++]=O,P[D++]=H,P[D++]=H,P[D++]=C}}else{m=u.version;for(let _=0,S=0;_<M;_+=3){const D=_+0,C=_+1,O=_+2;P[S++]=D,P[S++]=C,P[S++]=C,P[S++]=O,P[S++]=O,P[S++]=D}}y.version=m;const R=r.get(g);R&&e.remove(R),r.set(g,y)}function p(g){const b=r.get(g);if(b){const u=g.index;u!==null&&b.version<u.version&&f(g)}else f(g);return r.get(g)}function d(){for(const g in s){const b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function d_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*a,d),t.update(p,n,d))}function h(f,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let b=0;for(let u=0;u<d;u++)b+=p[u];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,e,t){const n=new WeakMap,s=new sn;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==f){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let A=0;d===!0&&(A=1),g===!0&&(A=2),b===!0&&(A=3);let y=o.attributes.position.count*A,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*P*4*f),_=new Kf(R,y,P,f);_.type=li,_.needsUpdate=!0;const S=A*4;for(let C=0;C<f;C++){const O=u[C],H=m[C],X=M[C],I=y*P*4*C;for(let Y=0;Y<O.count;Y++){const q=Y*S;d===!0&&(s.fromBufferAttribute(O,Y),R[I+q+0]=s.x,R[I+q+1]=s.y,R[I+q+2]=s.z,R[I+q+3]=0),g===!0&&(s.fromBufferAttribute(H,Y),R[I+q+4]=s.x,R[I+q+5]=s.y,R[I+q+6]=s.z,R[I+q+7]=0),b===!0&&(s.fromBufferAttribute(X,Y),R[I+q+8]=s.x,R[I+q+9]=s.y,R[I+q+10]=s.z,R[I+q+11]=X.itemSize===4?s.w:1)}}p={count:f,texture:_,size:new Ae(y,P)},n.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function g_(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const __={[tc]:"LINEAR_TONE_MAPPING",[nc]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[uo]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function v_(i,e,t,n,s,r){const a=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new En;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));const f=new du({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new On(h,f),d=new Ec(-1,1,1,-1,0,1);let g=null,b=null,u=!1,m,M=null,A=[],y=!1;this.setSize=function(P,R){a.setSize(P,R),o!==null&&o.setSize(P,R),l!==null&&l.setSize(P,R);for(let _=0;_<A.length;_++){const S=A[_];S.setSize&&S.setSize(P,R)}},this.setEffects=function(P){A=P,y=A.length>0&&A[0].isRenderPass===!0;const R=a.width,_=a.height;A.length>0&&o===null&&(o=new Cn(R,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(R,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&A.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ds(R,_),r===!0&&(c.format=qi,c.type=Cs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<A.length;D++){const C=A[D];C.setSize&&C.setSize(R,_),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(P,R){if(u||P.toneMapping===$i&&A.length===0)return!1;if(M=R,R!==null){const _=R.width,S=R.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&P.setRenderTarget(a),m=P.toneMapping,P.toneMapping=$i,!0},this.hasRenderPass=function(){return y},this.end=function(P,R){P.toneMapping=m,u=!0;let _=a,S=o;for(let D=0;D<A.length;D++){const C=A[D];C.enabled!==!1&&(C.render(P,S,_,R),C.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(g!==P.outputColorSpace||b!==P.toneMapping){g=P.outputColorSpace,b=P.toneMapping,f.defines={},kt.getTransfer(g)===Jt&&(f.defines.SRGB_TRANSFER="");const D=__[b];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(M),P.render(p,d),M=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Mu=new Dn,Su=new Ds(1,1),yu=new tu(1),Eu=new Kf,bu=new $d,Tu=new eu,$h=[],Kh=[],Jh=new Float32Array(16),Qh=new Float32Array(9),jh=new Float32Array(4);function Mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mo(i,e){let t=Kh[e];t===void 0&&(t=new Int32Array(e),Kh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function S_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function E_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,n))return;jh.set(n),i.uniformMatrix2fv(this.addr,!1,jh),Tn(t,n)}}function b_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),Tn(t,n)}}function T_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,n))return;Jh.set(n),i.uniformMatrix4fv(this.addr,!1,Jh),Tn(t,n)}}function w_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function C_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function P_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function go(i){return i.version===0&&(i.compareFunction=Xf,i.needsUpdate=!0),i}function N_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=go(Su):r=Mu,t.setTexture2D(e||r,s)}function U_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bu,s)}function F_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=go(yu):r=Tu,t.setTextureCube(e||r,s)}function O_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eu,s)}function B_(i){switch(i){case 5126:return x_;case 35664:return M_;case 35665:return S_;case 35666:return y_;case 35674:return E_;case 35675:return b_;case 35676:return T_;case 5124:case 35670:return w_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){const t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function H_(i,e){const t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function G_(i,e){const t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){const t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W_(i,e){const t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X_(i,e){const t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y_(i,e){i.uniform1iv(this.addr,e)}function q_(i,e){i.uniform2iv(this.addr,e)}function Z_(i,e){i.uniform3iv(this.addr,e)}function $_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function J_(i,e){i.uniform2uiv(this.addr,e)}function Q_(i,e){i.uniform3uiv(this.addr,e)}function j_(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){const n=this.cache,s=e.length,r=mo(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=go(Su):a=Mu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tv(i,e,t){const n=this.cache,s=e.length,r=mo(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bu,r[a])}function nv(i,e,t){const n=this.cache,s=e.length,r=mo(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=go(yu):a=Tu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iv(i,e,t){const n=this.cache,s=e.length,r=mo(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Eu,r[a])}function sv(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return Y_;case 35667:case 35671:return q_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return J_;case 36295:return Q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}class rv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}}class av{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}}class ov{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function lv(i,e,t){const n=i.name,s=n.length;for(tl.lastIndex=0;;){const r=tl.exec(n),a=tl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ef(t,c===void 0?new rv(o,i,e):new av(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ov(o),ef(t,f)),t=f}}}class io{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);lv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function tf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cv=37297;let hv=0;function fv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const nf=new wt;function uv(i){kt._getMatrix(nf,kt.workingColorSpace,i);const e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fv(i.getShaderSource(e),o)}else return r}function dv(i,e){const t=uv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const pv={[tc]:"Linear",[nc]:"Reinhard",[ic]:"Cineon",[sc]:"ACESFilmic",[uo]:"AgX",[ac]:"Neutral",[rc]:"Custom"};function mv(i,e){const t=pv[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wa=new U;function gv(){kt.getLuminanceCoefficients(Wa);const i=Wa.x.toFixed(4),e=Wa.y.toFixed(4),t=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function vv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zr(i){return i!==""}function rf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(Mv,Sv)}function Sv(i,e){const t=Ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ql(t)}const yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(yv,Ev)}function Ev(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const bv={[kr]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Tv(i){return bv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wv={[Zr]:"ENVMAP_MODE_REFRACTION"};function Av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rv={[Nf]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function Cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rv[i.combine]||"ENVMAP_BLENDING_NONE"}function Pv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Tv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Av(t),f=Cv(t),p=_v(t),d=vv(r),g=s.createProgram();let b,u,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(zr).join(`
`),b.length>0&&(b+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(zr).join(`
`),u.length>0&&(u+=`
`)):(b=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),u=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Ut.tonemapping_pars_fragment:"",t.toneMapping!==$i?mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,dv("linearToOutputTexel",t.outputColorSpace),gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=Ql(a),a=rf(a,t),a=af(a,t),o=Ql(o),o=rf(o,t),o=af(o,t),a=of(a),o=of(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,u=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=m+b+a,A=m+u+o,y=tf(s,s.VERTEX_SHADER,M),P=tf(s,s.FRAGMENT_SHADER,A);s.attachShader(g,y),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(C){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(y)||"",X=s.getShaderInfoLog(P)||"",I=O.trim(),Y=H.trim(),q=X.trim();let ne=!0,Ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,P);else{const ee=sf(s,y,"vertex"),ve=sf(s,P,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+ee+`
`+ve)}else I!==""?xt("WebGLProgram: Program Info Log:",I):(Y===""||q==="")&&(Ie=!1);Ie&&(C.diagnostics={runnable:ne,programLog:I,vertexShader:{log:Y,prefix:b},fragmentShader:{log:q,prefix:u}})}s.deleteShader(y),s.deleteShader(P),_=new io(s,g),S=xv(s,g)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,cv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=P,this}let Lv=0;class Dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Iv(e),t.set(e,n)),n}}class Iv{constructor(e){this.id=Lv++,this.code=e,this.usedTimes=0}}function Nv(i){return i===Ps||i===ro||i===ao}function Uv(i,e,t,n,s,r){const a=new gc,o=new Dv,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,D,C,O,H){const X=C.fog,I=O.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ne=e.get(_.envMap||Y,q),Ie=p[_.type];let ee=n.precision;_.precision!==null&&(ee=n.getMaxPrecision(_.precision),ee!==_.precision&&xt("WebGLProgram.getParameters:",_.precision,"not supported, using",ee,"instead."));const ve=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Ee=ve!==void 0?ve.length:0;let Ge=0;I.morphAttributes.position!==void 0&&(Ge=1),I.morphAttributes.normal!==void 0&&(Ge=2),I.morphAttributes.color!==void 0&&(Ge=3);let Ze,fe,We,rt;if(Ie){const st=Ci[Ie];Ze=st.vertexShader,fe=st.fragmentShader}else{Ze=_.vertexShader,fe=_.fragmentShader;const st=o.getVertexShaderStage(_),Lt=o.getFragmentShaderStage(_);o.update(_,st,Lt),We=st.id,rt=Lt.id}const lt=i.getRenderTarget(),Ve=i.state.buffers.depth.getReversed(),ct=O.isInstancedMesh===!0,At=O.isBatchedMesh===!0,mt=!!_.map,Mt=!!_.matcap,Tt=!!ne,K=Tt&&ne.isPMREMTexture===!0,Ye=!!_.aoMap,j=!!_.lightMap,w=!!_.bumpMap&&_.wireframe===!1,le=!!_.normalMap,Le=!!_.displacementMap,Te=!!_.emissiveMap,$e=!!_.metalnessMap,ie=!!_.roughnessMap,Se=_.anisotropy>0,N=_.clearcoat>0,Ce=_.diffuseRoughness>0,ze=_.dispersion>0,xe=_.retroreflectivity>0,W=_.iridescence>0,$=_.sheen>0,Ne=_.transmission>0,we=Se&&!!_.anisotropyMap,E=N&&!!_.clearcoatMap,v=N&&!!_.clearcoatNormalMap,V=N&&!!_.clearcoatRoughnessMap,k=Ce&&!!_.diffuseRoughnessMap,pe=W&&!!_.iridescenceMap,Fe=W&&!!_.iridescenceThicknessMap,J=$&&!!_.sheenColorMap,he=$&&!!_.sheenRoughnessMap,me=!!_.specularMap,ke=!!_.specularColorMap,B=!!_.specularIntensityMap,_e=Ne&&!!_.transmissionMap,ge=Ne&&!!_.thicknessMap,qe=!!_.gradientMap,Be=!!_.alphaMap,Ke=_.alphaTest>0,pt=!!_.alphaHash,Pt=!!_.extensions;let Xe=$i;_.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const et=K?ne.isCompressedCubeTexture?ne.image[0].mipmaps:ne.mipmaps:null,Rt={shaderID:Ie,shaderType:_.type,shaderName:_.name,vertexShader:Ze,fragmentShader:fe,defines:_.defines,customVertexShaderID:We,customFragmentShaderID:rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ee,batching:At,batchingColor:At&&O._colorsTexture!==null,instancing:ct,instancingColor:ct&&O.instanceColor!==null,instancingMorph:ct&&O.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:mt,matcap:Mt,envMap:Tt,envMapMode:Tt&&ne.mapping,envMapPMREM:K,envMapMaxLod:K?et.length-1:null,envMapSize:K?et[0].width:null,aoMap:Ye,lightMap:j,bumpMap:w,normalMap:le,displacementMap:Le,emissiveMap:Te,normalMapObjectSpace:le&&_.normalMapType===_d,normalMapTangentSpace:le&&_.normalMapType===oo,packedNormalMap:le&&_.normalMapType===oo&&Nv(_.normalMap.format),metalnessMap:$e,roughnessMap:ie,anisotropy:Se,anisotropyMap:we,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Ce,diffuseRoughnessMap:k,dispersion:ze,retroreflection:xe,iridescence:W,iridescenceMap:pe,iridescenceThicknessMap:Fe,sheen:$,sheenColorMap:J,sheenRoughnessMap:he,specularMap:me,specularColorMap:ke,specularIntensityMap:B,transmission:Ne,transmissionMap:_e,thicknessMap:ge,gradientMap:qe,opaque:_.transparent===!1&&_.blending===Hr&&_.alphaToCoverage===!1,alphaMap:Be,alphaTest:Ke,alphaHash:pt,combine:_.combine,mapUv:mt&&d(_.map.channel),aoMapUv:Ye&&d(_.aoMap.channel),lightMapUv:j&&d(_.lightMap.channel),bumpMapUv:w&&d(_.bumpMap.channel),normalMapUv:le&&d(_.normalMap.channel),displacementMapUv:Le&&d(_.displacementMap.channel),emissiveMapUv:Te&&d(_.emissiveMap.channel),metalnessMapUv:$e&&d(_.metalnessMap.channel),roughnessMapUv:ie&&d(_.roughnessMap.channel),anisotropyMapUv:we&&d(_.anisotropyMap.channel),clearcoatMapUv:E&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:k&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:J&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:he&&d(_.sheenRoughnessMap.channel),specularMapUv:me&&d(_.specularMap.channel),specularColorMapUv:ke&&d(_.specularColorMap.channel),specularIntensityMapUv:B&&d(_.specularIntensityMap.channel),transmissionMapUv:_e&&d(_.transmissionMap.channel),thicknessMapUv:ge&&d(_.thicknessMap.channel),alphaMapUv:Be&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(le||Se),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(mt||Be),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:H.filter(st=>st.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:mt&&_.map.isVideoTexture===!0&&kt.getTransfer(_.map.colorSpace)===Jt,decodeVideoTextureEmissive:Te&&_.emissiveMap.isVideoTexture===!0&&kt.getTransfer(_.emissiveMap.colorSpace)===Jt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ei,flipSided:_.side===Wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&_.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function b(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(u(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function u(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){const S=p[_.type];let D;if(S){const C=Ci[S];D=xi.clone(C.uniforms)}else D=_.uniforms;return D}function A(_,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Pv(i,S,_,s),c.push(D),h.set(S,D)),D}function y(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function R(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:M,acquireProgram:A,releaseProgram:y,releaseShaderCache:P,programs:c,dispose:R}}function Fv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function o(p,d,g,b,u,m){let M=i[e];return M===void 0?(M={id:p.id,object:p,geometry:d,material:g,materialVariant:a(p),groupOrder:b,renderOrder:p.renderOrder,z:u,group:m},i[e]=M):(M.id=p.id,M.object=p,M.geometry=d,M.material=g,M.materialVariant=a(p),M.groupOrder=b,M.renderOrder=p.renderOrder,M.z=u,M.group=m),e++,M}function l(p,d,g,b,u,m,M){M.reversedDepth===!0&&(u=-u);const A=o(p,d,g,b,u,m);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(p,d,g,b,u,m){const M=o(p,d,g,b,u,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(p,d){t.length>1&&t.sort(p||Ov),n.length>1&&n.sort(d||cf),s.length>1&&s.sort(d||cf)}function f(){for(let p=e,d=i.length;p<d;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Bv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new hf,i.set(n,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new gt};break;case"SpotLight":t={position:new U,direction:new U,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function kv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Hv=0;function Gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vv(i){const e=new zv,t=kv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new Vt,a=new Vt;function o(c){let h=0,f=0,p=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,g=0,b=0,u=0,m=0,M=0,A=0,y=0,P=0,R=0,_=0,S=0,D=0,C=0;c.sort(Gv);for(let H=0,X=c.length;H<X;H++){const I=c[H],Y=I.color,q=I.intensity,ne=I.distance;let Ie=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ps?Ie=I.shadow.map.texture:Ie=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*q,f+=Y.g*q,p+=Y.b*q;else if(I.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(I.sh.coefficients[ee],q);C++}else if(I.isSunLight){const ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ve=I.shadow,Ee=t.get(I);Ee.shadowIntensity=ve.intensity,Ee.shadowBias=ve.bias,Ee.shadowNormalBias=ve.normalBias,Ee.shadowRadius=ve.radius,Ee.shadowMapSize.copy(ve.mapSize).multiply(ve.getFrameExtents()),n.sunShadow[g]=Ee,n.sunShadowMap[g]=Ie;const Ge=ve.getViewportCount();for(let Ze=0;Ze<Ge;Ze++)n.sunShadowMatrix[b+Ze]=ve.getMatrix(Ze),n.sunShadowCascade[b+Ze]=ve._cascadeData[Ze];b+=Ge,g++}n.sun[d]=ee,d++}else if(I.isDirectionalLight){const ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ve=I.shadow,Ee=t.get(I);Ee.shadowIntensity=ve.intensity,Ee.shadowBias=ve.bias,Ee.shadowNormalBias=ve.normalBias,Ee.shadowRadius=ve.radius,Ee.shadowMapSize=ve.mapSize,n.directionalShadow[u]=Ee,n.directionalShadowMap[u]=Ie,n.directionalShadowMatrix[u]=I.shadow.matrix,P++}n.directional[u]=ee,u++}else if(I.isSpotLight){const ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(Y).multiplyScalar(q),ee.distance=ne,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,n.spot[M]=ee;const ve=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,ve.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[M]=ve.matrix,I.castShadow){const Ee=t.get(I);Ee.shadowIntensity=ve.intensity,Ee.shadowBias=ve.bias,Ee.shadowNormalBias=ve.normalBias,Ee.shadowRadius=ve.radius,Ee.shadowMapSize=ve.mapSize,n.spotShadow[M]=Ee,n.spotShadowMap[M]=Ie,_++}M++}else if(I.isRectAreaLight){const ee=e.get(I);ee.color.copy(Y).multiplyScalar(q),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=ee,A++}else if(I.isPointLight){const ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){const ve=I.shadow,Ee=t.get(I);Ee.shadowIntensity=ve.intensity,Ee.shadowBias=ve.bias,Ee.shadowNormalBias=ve.normalBias,Ee.shadowRadius=ve.radius,Ee.shadowMapSize=ve.mapSize,Ee.shadowCameraNear=ve.camera.near,Ee.shadowCameraFar=ve.camera.far,n.pointShadow[m]=Ee,n.pointShadowMap[m]=Ie,n.pointShadowMatrix[m]=I.shadow.matrix,R++}n.point[m]=ee,m++}else if(I.isHemisphereLight){const ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(q),ee.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[y]=ee,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const O=n.hash;(O.sunLength!==d||O.directionalLength!==u||O.pointLength!==m||O.spotLength!==M||O.rectAreaLength!==A||O.hemiLength!==y||O.numSunShadows!==g||O.numDirectionalShadows!==P||O.numPointShadows!==R||O.numSpotShadows!==_||O.numSpotMaps!==S||O.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=u,n.spot.length=M,n.rectArea.length=A,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,O.sunLength=d,O.directionalLength=u,O.pointLength=m,O.spotLength=M,O.rectAreaLength=A,O.hemiLength=y,O.numSunShadows=g,O.numDirectionalShadows=P,O.numPointShadows=R,O.numSpotShadows=_,O.numSpotMaps=S,O.numLightProbes=C,n.version=Hv++)}function l(c,h){let f=0,p=0,d=0,g=0,b=0,u=0;const m=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){const y=c[M];if(y.isSunLight){const P=n.sun[f];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(m),f++}else if(y.isDirectionalLight){const P=n.directional[p];P.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),p++}else if(y.isSpotLight){const P=n.spot[g];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),g++}else if(y.isRectAreaLight){const P=n.rectArea[b];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(y.width*.5,0,0),P.halfHeight.set(0,y.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){const P=n.point[d];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const P=n.hemi[u];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(m),u++}}}return{setup:o,setupView:l,state:n}}function ff(i){const e=new Vv(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ff(i),e.set(s,[o])):r>=a.length?(o=new ff(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Zv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],uf=new Vt,Ir=new U,nl=new U;function $v(i,e,t){let n=new pr;const s=new Ae,r=new Ae,a=new sn,o=new Jp,l=new Qp,c={},h=t.maxTextureSize,f={[Rs]:Wn,[Wn]:Rs,[ei]:ei},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Xv,fragmentShader:Yv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new En;g.setAttribute("position",new cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new On(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let m=this.type;this.render=function(R,_,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||R.length===0)return;this.type===Qu&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);const D=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Vn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const X=m!==this.type;X&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=R.length;I<Y;I++){const q=R[I],ne=q.shadow;if(ne===void 0){xt("WebGLShadowMap:",q,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);const Ie=ne.getFrameExtents();s.multiply(Ie),r.copy(ne.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ie.x),s.x=r.x*Ie.x,ne.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ie.y),s.y=r.y*Ie.y,ne.mapSize.y=r.y));const ee=i.state.buffers.depth.getReversed();if(ne.camera._reversedDepth=ee,ne.map===null||X===!0){if(ne.map!==null&&(ne.map.depthTexture!==null&&(ne.map.depthTexture.dispose(),ne.map.depthTexture=null),ne.map.dispose()),this.type===Fr){if(q.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ne.map=new Cn(s.x,s.y,{format:Ps,type:mn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),ne.map.texture.name=q.name+".shadowMap",ne.map.depthTexture=new Ds(s.x,s.y,li),ne.map.depthTexture.name=q.name+".shadowMapDepth",ne.map.depthTexture.format=hs,ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Mn,ne.map.depthTexture.magFilter=Mn}else q.isPointLight?(ne.map=new bc(s.x),ne.map.depthTexture=new tu(s.x,Li)):(ne.map=new Cn(s.x,s.y),ne.map.depthTexture=new Ds(s.x,s.y,Li)),ne.map.depthTexture.name=q.name+".shadowMap",ne.map.depthTexture.format=hs,this.type===kr?(ne.map.depthTexture.compareFunction=ee?Wf:Vf,ne.map.depthTexture.minFilter=Sn,ne.map.depthTexture.magFilter=Sn):(ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Mn,ne.map.depthTexture.magFilter=Mn);ne.camera.updateProjectionMatrix()}ne.map.isWebGLCubeRenderTarget!==!0&&(ne.map.width!==s.x||ne.map.height!==s.y)&&ne.map.setSize(s.x,s.y);const ve=ne.map.isWebGLCubeRenderTarget?6:ne.getViewportCount();q.isPointLight!==!0&&ne.updateMatrices(q,S);const Ee=ne.camera.layers.mask&4294967294?ne.camera.layers:S.layers;for(let Ge=0;Ge<ve;Ge++){const Ze=ne.getCamera(Ge);if(q.isPointLight){const fe=ne.camera,We=ne.matrix,rt=q.distance||fe.far;rt!==fe.far&&(fe.far=rt,fe.updateProjectionMatrix()),Ir.setFromMatrixPosition(q.matrixWorld),fe.position.copy(Ir),nl.copy(fe.position),nl.add(qv[Ge]),fe.up.copy(Zv[Ge]),fe.lookAt(nl),fe.updateMatrixWorld(),We.makeTranslation(-Ir.x,-Ir.y,-Ir.z),uf.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),ne._frustum.setFromProjectionMatrix(uf,fe.coordinateSystem,fe.reversedDepth)}if(ne.map.isWebGLCubeRenderTarget)i.setRenderTarget(ne.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(ne.map),i.clear());const fe=ne.getViewport(Ge);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),H.viewport(a)}n=ne.getFrustum(Ge),y(_,S,Ze,q,Ee,this.type)}ne.isPointLightShadow!==!0&&this.type===Fr&&M(ne,S),ne.needsUpdate=!1}m=this.type,u.needsUpdate=!1,i.setRenderTarget(D,C,O)};function M(R,_){const S=e.update(b);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new Cn(s.x,s.y,{format:Ps,type:mn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),p.uniforms.shadow_pass.value=R.map.depthTexture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,S,p,b,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,S,d,b,null)}function A(R,_,S,D){let C=null;const O=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)C=O;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const H=C.uuid,X=_.uuid;let I=c[H];I===void 0&&(I={},c[H]=I);let Y=I[X];Y===void 0&&(Y=C.clone(),I[X]=Y,_.addEventListener("dispose",P)),C=Y}if(C.visible=_.visible,C.wireframe=_.wireframe,D===Fr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const H=i.properties.get(C);H.light=S}return C}function y(R,_,S,D,C,O){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===Fr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);const I=e.update(R),Y=R.material;if(Array.isArray(Y)){const q=I.groups;for(let ne=0,Ie=q.length;ne<Ie;ne++){const ee=q[ne],ve=Y[ee.materialIndex];if(ve&&ve.visible){const Ee=A(R,ve,D,O);R.onBeforeShadow(i,R,_,S,I,Ee,ee),i.renderBufferDirect(S,null,I,Ee,R,ee),R.onAfterShadow(i,R,_,S,I,Ee,ee)}}}else if(Y.visible){const q=A(R,Y,D,O);R.onBeforeShadow(i,R,_,S,I,q,null),i.renderBufferDirect(S,null,I,q,R,null),R.onAfterShadow(i,R,_,S,I,q,null)}}const X=R.children;for(let I=0,Y=X.length;I<Y;I++)y(X[I],_,S,D,C,O)}function P(R){R.target.removeEventListener("dispose",P);for(const S in c){const D=c[S],C=R.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Kv(i,e){function t(){let B=!1;const _e=new sn;let ge=null;const qe=new sn(0,0,0,0);return{setMask:function(Be){ge!==Be&&!B&&(i.colorMask(Be,Be,Be,Be),ge=Be)},setLocked:function(Be){B=Be},setClear:function(Be,Ke,pt,Pt,Xe){Xe===!0&&(Be*=Pt,Ke*=Pt,pt*=Pt),_e.set(Be,Ke,pt,Pt),qe.equals(_e)===!1&&(i.clearColor(Be,Ke,pt,Pt),qe.copy(_e))},reset:function(){B=!1,ge=null,qe.set(-1,0,0,0)}}}function n(){let B=!1,_e=!1,ge=null,qe=null,Be=null;return{setReversed:function(Ke){if(_e!==Ke){const pt=e.get("EXT_clip_control");Ke?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),_e=Ke;const Pt=Be;Be=null,this.setClear(Pt)}},getReversed:function(){return _e},setTest:function(Ke){Ke?Ve(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Ke){ge!==Ke&&!B&&(i.depthMask(Ke),ge=Ke)},setFunc:function(Ke){if(_e&&(Ke=Rd[Ke]),qe!==Ke){switch(Ke){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qe=Ke}},setLocked:function(Ke){B=Ke},setClear:function(Ke){Be!==Ke&&(Be=Ke,_e&&(Ke=1-Ke),i.clearDepth(Ke))},reset:function(){B=!1,ge=null,qe=null,Be=null,_e=!1}}}function s(){let B=!1,_e=null,ge=null,qe=null,Be=null,Ke=null,pt=null,Pt=null,Xe=null;return{setTest:function(et){B||(et?Ve(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(et){_e!==et&&!B&&(i.stencilMask(et),_e=et)},setFunc:function(et,Rt,st){(ge!==et||qe!==Rt||Be!==st)&&(i.stencilFunc(et,Rt,st),ge=et,qe=Rt,Be=st)},setOp:function(et,Rt,st){(Ke!==et||pt!==Rt||Pt!==st)&&(i.stencilOp(et,Rt,st),Ke=et,pt=Rt,Pt=st)},setLocked:function(et){B=et},setClear:function(et){Xe!==et&&(i.clearStencil(et),Xe=et)},reset:function(){B=!1,_e=null,ge=null,qe=null,Be=null,Ke=null,pt=null,Pt=null,Xe=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},f={},p={},d=new WeakMap,g=[],b=null,u=!1,m=null,M=null,A=null,y=null,P=null,R=null,_=null,S=new gt(0,0,0),D=0,C=!1,O=null,H=null,X=null,I=null,Y=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,Ie=0;const ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(Ie=parseFloat(/^WebGL (\d)/.exec(ee)[1]),ne=Ie>=1):ee.indexOf("OpenGL ES")!==-1&&(Ie=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),ne=Ie>=2);let ve=null,Ee={};const Ge=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),fe=new sn().fromArray(Ge),We=new sn().fromArray(Ze);function rt(B,_e,ge,qe){const Be=new Uint8Array(4),Ke=i.createTexture();i.bindTexture(B,Ke),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<ge;pt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,qe,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(_e+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Ke}const lt={};lt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ve(i.DEPTH_TEST),a.setFunc(qr),w(!1),le(ah),Ve(i.CULL_FACE),Ye(Vn);function Ve(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function ct(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function At(B,_e){return p[B]!==_e?(i.bindFramebuffer(B,_e),p[B]=_e,B===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=_e),B===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function mt(B,_e){let ge=g,qe=!1;if(B){ge=d.get(_e),ge===void 0&&(ge=[],d.set(_e,ge));const Be=B.textures;if(ge.length!==Be.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Ke=0,pt=Be.length;Ke<pt;Ke++)ge[Ke]=i.COLOR_ATTACHMENT0+Ke;ge.length=Be.length,qe=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,qe=!0);qe&&i.drawBuffers(ge)}function Mt(B){return b!==B?(i.useProgram(B),b=B,!0):!1}const Tt={[Pi]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};Tt[td]=i.MIN,Tt[nd]=i.MAX;const K={[Or]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[Df]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[cl]:i.DST_COLOR,[ll]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[If]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(B,_e,ge,qe,Be,Ke,pt,Pt,Xe,et){if(B===Vn){u===!0&&(ct(i.BLEND),u=!1);return}if(u===!1&&(Ve(i.BLEND),u=!0),B!==Lf){if(B!==m||et!==C){if((M!==Pi||P!==Pi)&&(i.blendEquation(i.FUNC_ADD),M=Pi,P=Pi),et)switch(B){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",B);break}else switch(B){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",B);break}A=null,y=null,R=null,_=null,S.set(0,0,0),D=0,m=B,C=et}return}Be=Be||_e,Ke=Ke||ge,pt=pt||qe,(_e!==M||Be!==P)&&(i.blendEquationSeparate(Tt[_e],Tt[Be]),M=_e,P=Be),(ge!==A||qe!==y||Ke!==R||pt!==_)&&(i.blendFuncSeparate(K[ge],K[qe],K[Ke],K[pt]),A=ge,y=qe,R=Ke,_=pt),(Pt.equals(S)===!1||Xe!==D)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Xe),S.copy(Pt),D=Xe),m=B,C=!1}function j(B,_e){B.side===ei?ct(i.CULL_FACE):Ve(i.CULL_FACE);let ge=B.side===Wn;_e&&(ge=!ge),w(ge),B.blending===Hr&&B.transparent===!1?Ye(Vn):Ye(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const qe=B.stencilWrite;o.setTest(qe),qe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ve(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function w(B){O!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),O=B)}function le(B){B!==Ku?(Ve(i.CULL_FACE),B!==H&&(B===ah?i.cullFace(i.BACK):B===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),H=B}function Le(B){B!==X&&(ne&&i.lineWidth(B),X=B)}function Te(B,_e,ge){B?(Ve(i.POLYGON_OFFSET_FILL),(I!==_e||Y!==ge)&&(I=_e,Y=ge,a.getReversed()&&(_e=-_e,ge=-ge),i.polygonOffset(_e,ge))):ct(i.POLYGON_OFFSET_FILL)}function $e(B){B?Ve(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function ie(B){B===void 0&&(B=i.TEXTURE0+q-1),ve!==B&&(i.activeTexture(B),ve=B)}function Se(B,_e,ge){ge===void 0&&(ve===null?ge=i.TEXTURE0+q-1:ge=ve);let qe=Ee[ge];qe===void 0&&(qe={type:void 0,texture:void 0},Ee[ge]=qe),(qe.type!==B||qe.texture!==_e)&&(ve!==ge&&(i.activeTexture(ge),ve=ge),i.bindTexture(B,_e||lt[B]),qe.type=B,qe.texture=_e)}function N(){const B=Ee[ve];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function xe(){try{i.texSubImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function W(){try{i.texSubImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function we(){try{i.texStorage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function E(){try{i.texStorage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function v(){try{i.texImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function V(){try{i.texImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function k(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function pe(B,_e){f[B]!==_e&&(i.pixelStorei(B,_e),f[B]=_e)}function Fe(B){fe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),fe.copy(B))}function J(B){We.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),We.copy(B))}function he(B,_e){let ge=c.get(_e);ge===void 0&&(ge=new WeakMap,c.set(_e,ge));let qe=ge.get(B);qe===void 0&&(qe=i.getUniformBlockIndex(_e,B.name),i.uniformBlockBinding(_e,qe,qe),ge.set(B,qe))}function me(B,_e,ge){const Be=c.get(_e).get(B);l[Be]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,Be,ge),l[Be]=ge)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ve=null,Ee={},p={},l={},d=new WeakMap,g=[],b=null,u=!1,m=null,M=null,A=null,y=null,P=null,R=null,_=null,S=new gt(0,0,0),D=0,C=!1,O=null,H=null,X=null,I=null,Y=null,fe.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ve,disable:ct,bindFramebuffer:At,drawBuffers:mt,useProgram:Mt,setBlending:Ye,setMaterial:j,setFlipSided:w,setCullFace:le,setLineWidth:Le,setPolygonOffset:Te,setScissorTest:$e,activeTexture:ie,bindTexture:Se,unbindTexture:N,compressedTexImage2D:Ce,compressedTexImage3D:ze,texImage2D:v,texImage3D:V,pixelStorei:pe,getParameter:k,updateUBOMapping:he,uniformBlockBinding:me,texStorage2D:we,texStorage3D:E,texSubImage2D:xe,texSubImage3D:W,compressedTexSubImage2D:$,compressedTexSubImage3D:Ne,scissor:Fe,viewport:J,reset:ke}}function Jv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,f=new Set;let p;const d=new WeakMap,g=new Set,b=new FinalizationRegistry(E=>g.delete(E));let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return u?new OffscreenCanvas(E,v):Qr("canvas")}function M(E,v,V){let k=1;const pe=we(E);if((pe.width>V||pe.height>V)&&(k=V/Math.max(pe.width,pe.height)),k<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Fe=Math.floor(k*pe.width),J=Math.floor(k*pe.height);p===void 0&&(p=m(Fe,J));const he=v?m(Fe,J):p;return he.width=Fe,he.height=J,he.getContext("2d").drawImage(E,0,0,Fe,J),xt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Fe+"x"+J+")."),he}else return"data"in E&&xt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),E;return E}function A(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function P(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(E,v,V,k,pe,Fe=!1){if(E!==null){if(i[E]!==void 0)return i[E];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J;k&&(J=e.get("EXT_texture_norm16"),J||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=v;if(v===i.RED&&(V===i.FLOAT&&(he=i.R32F),V===i.HALF_FLOAT&&(he=i.R16F),V===i.UNSIGNED_BYTE&&(he=i.R8),V===i.UNSIGNED_SHORT&&J&&(he=J.R16_EXT),V===i.SHORT&&J&&(he=J.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(he=i.R8UI),V===i.UNSIGNED_SHORT&&(he=i.R16UI),V===i.UNSIGNED_INT&&(he=i.R32UI),V===i.BYTE&&(he=i.R8I),V===i.SHORT&&(he=i.R16I),V===i.INT&&(he=i.R32I)),v===i.RG&&(V===i.FLOAT&&(he=i.RG32F),V===i.HALF_FLOAT&&(he=i.RG16F),V===i.UNSIGNED_BYTE&&(he=i.RG8),V===i.UNSIGNED_SHORT&&J&&(he=J.RG16_EXT),V===i.SHORT&&J&&(he=J.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(he=i.RG8UI),V===i.UNSIGNED_SHORT&&(he=i.RG16UI),V===i.UNSIGNED_INT&&(he=i.RG32UI),V===i.BYTE&&(he=i.RG8I),V===i.SHORT&&(he=i.RG16I),V===i.INT&&(he=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(he=i.RGB8UI),V===i.UNSIGNED_SHORT&&(he=i.RGB16UI),V===i.UNSIGNED_INT&&(he=i.RGB32UI),V===i.BYTE&&(he=i.RGB8I),V===i.SHORT&&(he=i.RGB16I),V===i.INT&&(he=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),V===i.UNSIGNED_INT&&(he=i.RGBA32UI),V===i.BYTE&&(he=i.RGBA8I),V===i.SHORT&&(he=i.RGBA16I),V===i.INT&&(he=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&J&&(he=J.RGB16_EXT),V===i.SHORT&&J&&(he=J.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),v===i.RGBA){const me=Fe?lo:kt.getTransfer(pe);V===i.FLOAT&&(he=i.RGBA32F),V===i.HALF_FLOAT&&(he=i.RGBA16F),V===i.UNSIGNED_BYTE&&(he=me===Jt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&J&&(he=J.RGBA16_EXT),V===i.SHORT&&J&&(he=J.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function _(E,v){let V;return E?v===null||v===Li||v===Cs?V=i.DEPTH24_STENCIL8:v===li?V=i.DEPTH32F_STENCIL8:v===$r&&(V=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Li||v===Cs?V=i.DEPTH_COMPONENT24:v===li?V=i.DEPTH_COMPONENT32F:v===$r&&(V=i.DEPTH_COMPONENT16),V}function S(E,v){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Mn&&E.minFilter!==Sn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function D(E){const v=new WeakRef(E);n.get(E).__ref=v,g.add(v),b.register(E,v,v)}function C(E){const v=n.get(E).__ref;v!==void 0&&(g.delete(v),b.unregister(v))}function O(E){X(E.target)}function H(E){I(E.target)}function X(E){E.removeEventListener("dispose",O),C(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function I(E){E.removeEventListener("dispose",H),C(E),Ie(E)}function Y(){for(const E of g){const v=E.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):X(v))}g.clear(),f.clear()}function q(E){const v=n.get(E);if(v.__webglInit===void 0)return;const V=E.source,k=d.get(V);if(k){const pe=k[v.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&ne(E),Object.keys(k).length===0&&d.delete(V)}n.remove(E)}function ne(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const V=E.source,k=d.get(V);delete k[v.__cacheKey],a.memory.textures--}function Ie(E){const v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();const V=E.depthTexture;if(V&&V.renderTarget===E&&X(V),E.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(v.__webglFramebuffer[pe]))for(let Fe=0;Fe<v.__webglFramebuffer[pe].length;Fe++)i.deleteFramebuffer(v.__webglFramebuffer[pe][Fe]);else i.deleteFramebuffer(v.__webglFramebuffer[pe]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[pe])}else{if(Array.isArray(v.__webglFramebuffer))for(let pe=0;pe<v.__webglFramebuffer.length;pe++)i.deleteFramebuffer(v.__webglFramebuffer[pe]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let pe=0;pe<v.__webglColorRenderbuffer.length;pe++)v.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[pe]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=E.textures;for(let pe=0,Fe=k.length;pe<Fe;pe++){const J=n.get(k[pe]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[pe])}n.remove(E)}let ee=0;function ve(){ee=0}function Ee(){return ee}function Ge(E){ee=E}function Ze(){const E=ee;return E>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,E}function fe(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function We(E,v){const V=n.get(E);if(E.isVideoTexture&&$(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){const k=E.image;if(k===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,E,v);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function rt(E,v){const V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){j(V,E,v);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function lt(E,v){const V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){j(V,E,v);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function Ve(E,v){const V=n.get(E);if(E.version>0&&V.__version!==E.version){w(V,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}const ct={[Ji]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},At={[Mn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},mt={[xd]:i.NEVER,[Xf]:i.ALWAYS,[Md]:i.LESS,[Vf]:i.LEQUAL,[Sd]:i.EQUAL,[Wf]:i.GEQUAL,[yd]:i.GREATER,[Ed]:i.NOTEQUAL};function Mt(E,v){if(v.type===li&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Sn||v.magFilter===Co||v.magFilter===xa||v.magFilter===Yi||v.minFilter===Sn||v.minFilter===Co||v.minFilter===xa||v.minFilter===Yi)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ct[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ct[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ct[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,At[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,At[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,mt[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Mn||v.minFilter!==xa&&v.minFilter!==Yi||v.type===li&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Tt(E,v){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",O),D(v));const k=v.source;let pe=d.get(k);pe===void 0&&(pe={},d.set(k,pe));const Fe=fe(v);if(Fe!==E.__cacheKey){pe[Fe]===void 0&&(pe[Fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),pe[Fe].usedTimes++;const J=pe[E.__cacheKey];J!==void 0&&(pe[E.__cacheKey].usedTimes--,J.usedTimes===0&&ne(v)),E.__cacheKey=Fe,E.__webglTexture=pe[Fe].texture}return V}function K(E,v,V){return Math.floor(Math.floor(E/V)/v)}function Ye(E,v,V,k){const Fe=E.updateRanges;if(Fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,k,v.data);else{Fe.sort((B,_e)=>B.start-_e.start);let J=0;for(let B=1;B<Fe.length;B++){const _e=Fe[J],ge=Fe[B],qe=_e.start+_e.count,Be=K(ge.start,v.width,4),Ke=K(_e.start,v.width,4);ge.start<=qe+1&&Be===Ke&&K(ge.start+ge.count-1,v.width,4)===Be?_e.count=Math.max(_e.count,ge.start+ge.count-_e.start):(++J,Fe[J]=ge)}Fe.length=J+1;const he=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let B=0,_e=Fe.length;B<_e;B++){const ge=Fe[B],qe=Math.floor(ge.start/4),Be=Math.ceil(ge.count/4),Ke=qe%v.width,pt=Math.floor(qe/v.width),Pt=Be,Xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,pt),t.texSubImage2D(i.TEXTURE_2D,0,Ke,pt,Pt,Xe,V,k,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function j(E,v,V){let k=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=i.TEXTURE_3D);const pe=Tt(E,v),Fe=v.source;t.bindTexture(k,E.__webglTexture,i.TEXTURE0+V);const J=n.get(Fe);if(Fe.version!==J.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const Xe=kt.getPrimaries(kt.workingColorSpace),et=v.colorSpace===ls?null:kt.getPrimaries(v.colorSpace),Rt=v.colorSpace===ls||Xe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let me=M(v.image,!1,s.maxTextureSize);me=Ne(v,me);const ke=r.convert(v.format,v.colorSpace),B=r.convert(v.type);let _e=R(v.internalFormat,ke,B,v.normalized,v.colorSpace,v.isVideoTexture);Mt(k,v);let ge;const qe=v.mipmaps,Be=v.isVideoTexture!==!0,Ke=J.__version===void 0||pe===!0,pt=Fe.dataReady,Pt=S(v,me);if(v.isDepthTexture)_e=_(v.format===qi,v.type),Ke&&(Be?t.texStorage2D(i.TEXTURE_2D,1,_e,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,_e,me.width,me.height,0,ke,B,null));else if(v.isDataTexture)if(qe.length>0){Be&&Ke&&t.texStorage2D(i.TEXTURE_2D,Pt,_e,qe[0].width,qe[0].height);for(let Xe=0,et=qe.length;Xe<et;Xe++)ge=qe[Xe],Be?pt&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,ge.width,ge.height,ke,B,ge.data):t.texImage2D(i.TEXTURE_2D,Xe,_e,ge.width,ge.height,0,ke,B,ge.data);v.generateMipmaps=!1}else Be?(Ke&&t.texStorage2D(i.TEXTURE_2D,Pt,_e,me.width,me.height),pt&&Ye(v,me,ke,B)):t.texImage2D(i.TEXTURE_2D,0,_e,me.width,me.height,0,ke,B,me.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Be&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,_e,qe[0].width,qe[0].height,me.depth);for(let Xe=0,et=qe.length;Xe<et;Xe++)if(ge=qe[Xe],v.format!==Mi)if(ke!==null)if(Be){if(pt)if(v.layerUpdates.size>0){const Rt=Wh(ge.width,ge.height,v.format,v.type);for(const st of v.layerUpdates){const Lt=ge.data.subarray(st*Rt/ge.data.BYTES_PER_ELEMENT,(st+1)*Rt/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,st,ge.width,ge.height,1,ke,Lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,0,ge.width,ge.height,me.depth,ke,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Xe,_e,ge.width,ge.height,me.depth,0,ge.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?pt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,0,ge.width,ge.height,me.depth,ke,B,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Xe,_e,ge.width,ge.height,me.depth,0,ke,B,ge.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Be&&Ke&&t.texStorage2D(i.TEXTURE_2D,Pt,_e,qe[0].width,qe[0].height);for(let Xe=0,et=qe.length;Xe<et;Xe++)ge=qe[Xe],v.format!==Mi?ke!==null?Be?pt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Xe,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Xe,_e,ge.width,ge.height,0,ge.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?pt&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,ge.width,ge.height,ke,B,ge.data):t.texImage2D(i.TEXTURE_2D,Xe,_e,ge.width,ge.height,0,ke,B,ge.data)}else if(v.isDataArrayTexture)if(Be){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,_e,me.width,me.height,me.depth),pt)if(v.layerUpdates.size>0){const Xe=Wh(me.width,me.height,v.format,v.type);for(const et of v.layerUpdates){const Rt=me.data.subarray(et*Xe/me.data.BYTES_PER_ELEMENT,(et+1)*Xe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,me.width,me.height,1,ke,B,Rt)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,ke,B,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,me.width,me.height,me.depth,0,ke,B,me.data);else if(v.isData3DTexture)Be?(Ke&&t.texStorage3D(i.TEXTURE_3D,Pt,_e,me.width,me.height,me.depth),pt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,ke,B,me.data)):t.texImage3D(i.TEXTURE_3D,0,_e,me.width,me.height,me.depth,0,ke,B,me.data);else if(v.isFramebufferTexture){if(Ke)if(Be)t.texStorage2D(i.TEXTURE_2D,Pt,_e,me.width,me.height);else{let Xe=me.width,et=me.height;for(let Rt=0;Rt<Pt;Rt++)t.texImage2D(i.TEXTURE_2D,Rt,_e,Xe,et,0,ke,B,null),Xe>>=1,et>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const Xe=i.canvas;if(Xe.hasAttribute("layoutsubtree")||Xe.setAttribute("layoutsubtree","true"),me.parentNode!==Xe){Xe.appendChild(me),f.add(v),Xe.onpaint=et=>{const Rt=et.changedElements;for(const st of f)Rt.includes(st.image)&&(st.needsUpdate=!0)},Xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,me);else{const Rt=i.RGBA,st=i.RGBA,Lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,st,Lt,me)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Be&&Ke){const Xe=we(qe[0]);t.texStorage2D(i.TEXTURE_2D,Pt,_e,Xe.width,Xe.height)}for(let Xe=0,et=qe.length;Xe<et;Xe++)ge=qe[Xe],Be?pt&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,ke,B,ge):t.texImage2D(i.TEXTURE_2D,Xe,_e,ke,B,ge);v.generateMipmaps=!1}else if(Be){if(Ke){const Xe=we(me);t.texStorage2D(i.TEXTURE_2D,Pt,_e,Xe.width,Xe.height)}pt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,B,me)}else t.texImage2D(i.TEXTURE_2D,0,_e,ke,B,me);A(v)&&v.mipmapsAutoUpdate===!0&&y(k),J.__version=Fe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function w(E,v,V){if(v.image.length!==6)return;const k=Tt(E,v),pe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);const Fe=n.get(pe);if(pe.version!==Fe.__version||k===!0){t.activeTexture(i.TEXTURE0+V);const J=kt.getPrimaries(kt.workingColorSpace),he=v.colorSpace===ls?null:kt.getPrimaries(v.colorSpace),me=v.colorSpace===ls||J===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const ke=v.isCompressedTexture||v.image[0].isCompressedTexture,B=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let st=0;st<6;st++)!ke&&!B?_e[st]=M(v.image[st],!0,s.maxCubemapSize):_e[st]=B?v.image[st].image:v.image[st],_e[st]=Ne(v,_e[st]);const ge=_e[0],qe=r.convert(v.format,v.colorSpace),Be=r.convert(v.type);let Ke=R(v.internalFormat,qe,Be,v.normalized,v.colorSpace);const pt=v.isVideoTexture!==!0,Pt=Fe.__version===void 0||k===!0,Xe=pe.dataReady;let et=S(v,ge);Mt(i.TEXTURE_CUBE_MAP,v);let Rt;if(v.isDepthTexture){if(Ke=_(v.format===qi,v.type),Pt)if(pt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ke,ge.width,ge.height);else for(let st=0;st<6;st++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ke,ge.width,ge.height,0,qe,Be,null)}else if(ke){pt&&Pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Ke,ge.width,ge.height);for(let st=0;st<6;st++){Rt=_e[st].mipmaps;for(let Lt=0;Lt<Rt.length;Lt++){const $t=Rt[Lt];v.format!==Mi?qe!==null?pt?Xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,0,0,$t.width,$t.height,qe,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,Ke,$t.width,$t.height,0,$t.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,0,0,$t.width,$t.height,qe,Be,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt,Ke,$t.width,$t.height,0,qe,Be,$t.data)}}}else{if(Rt=v.mipmaps,pt&&Pt){Rt.length>0&&et++;const st=we(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Ke,st.width,st.height)}for(let st=0;st<6;st++)if(B){pt?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,_e[st].width,_e[st].height,qe,Be,_e[st].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ke,_e[st].width,_e[st].height,0,qe,Be,_e[st].data);for(let Lt=0;Lt<Rt.length;Lt++){const ci=Rt[Lt].image[st].image;pt?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,0,0,ci.width,ci.height,qe,Be,ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,Ke,ci.width,ci.height,0,qe,Be,ci.data)}}else{pt?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,qe,Be,_e[st]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Ke,qe,Be,_e[st]);for(let Lt=0;Lt<Rt.length;Lt++){const $t=Rt[Lt];pt?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,0,0,qe,Be,$t.image[st]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Lt+1,Ke,qe,Be,$t.image[st])}}}A(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Fe.__version=pe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function le(E,v,V,k,pe,Fe){const J=r.convert(V.format,V.colorSpace),he=r.convert(V.type),me=R(V.internalFormat,J,he,V.normalized,V.colorSpace),ke=n.get(v),B=n.get(V);if(B.__renderTarget=v,!ke.__hasExternalTextures){const _e=Math.max(1,v.width>>Fe),ge=Math.max(1,v.height>>Fe);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Fe,me,_e,ge,v.depth,0,J,he,null):t.texImage2D(pe,Fe,me,_e,ge,0,J,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),W(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,pe,B.__webglTexture,0,xe(v)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,pe,B.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(E,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const k=v.depthTexture,pe=k&&k.isDepthTexture?k.type:null,Fe=_(v.stencilBuffer,pe),J=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;W(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(v),Fe,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(v),Fe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,E)}else{const k=v.textures;for(let pe=0;pe<k.length;pe++){const Fe=k[pe],J=r.convert(Fe.format,Fe.colorSpace),he=r.convert(Fe.type),me=R(Fe.internalFormat,J,he,Fe.normalized,Fe.colorSpace);W(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(v),me,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(v),me,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,me,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(E,v,V){const k=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=n.get(v.depthTexture);pe.__renderTarget=v;const Fe=k?v.depthTexture.image[0]:v.depthTexture.image;(!pe.__webglTexture||Fe.width!==v.width||Fe.height!==v.height)&&(Fe.width=v.width,Fe.height=v.height,v.depthTexture.needsUpdate=!0),k?Ve(v.depthTexture,0):We(v.depthTexture,0);const J=pe.__webglTexture,he=xe(v),me=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ke=v.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===hs)W(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,me,J,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,ke,me,J,0);else if(v.depthTexture.format===qi)W(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,me,J,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,ke,me,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(E){const v=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const k=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){const pe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",pe)};k.addEventListener("dispose",pe),v.__depthDisposeCallback=pe}v.__boundDepthTexture=k}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let k=0;k<6;k++)Te(v.__webglFramebuffer[k],E,k);else E.texture.mipmaps.length>0?Te(v.__webglFramebuffer[0],E,0):Te(v.__webglFramebuffer,E,0);else if(V){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=i.createRenderbuffer(),Le(v.__webglDepthbuffer[k],E,!1);else{const pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=v.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Fe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Le(v.__webglDepthbuffer,E,!1);else{const pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,v,V){const k=n.get(E);v!==void 0&&le(k.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&$e(E)}function Se(E){const v=E.texture,V=n.get(E),k=n.get(v);E.addEventListener("dispose",H),D(E);const pe=E.textures,Fe=E.isWebGLCubeRenderTarget===!0,J=pe.length>1;if(J||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=v.version,a.memory.textures++),Fe){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(v.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let me=0;me<v.mipmaps.length;me++)V.__webglFramebuffer[he][me]=i.createFramebuffer()}else V.__webglFramebuffer[he]=i.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)V.__webglFramebuffer[he]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(J)for(let he=0,me=pe.length;he<me;he++){const ke=n.get(pe[he]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&W(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){const me=pe[he];V.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const ke=r.convert(me.format,me.colorSpace),B=r.convert(me.type),_e=R(me.internalFormat,ke,B,me.normalized,me.colorSpace,E.isXRRenderTarget===!0),ge=xe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,_e,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,V.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,v);for(let he=0;he<6;he++)if(v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)le(V.__webglFramebuffer[he][me],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else le(V.__webglFramebuffer[he],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);A(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(J){for(let he=0,me=pe.length;he<me;he++){const ke=pe[he],B=n.get(ke);let _e=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(_e=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,B.__webglTexture),Mt(_e,ke),le(V.__webglFramebuffer,E,ke,i.COLOR_ATTACHMENT0+he,_e,0),A(ke)&&y(_e)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,k.__webglTexture),Mt(he,v),v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)le(V.__webglFramebuffer[me],E,v,i.COLOR_ATTACHMENT0,he,me);else le(V.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,he,0);A(v)?y(he):v.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&$e(E)}function N(E){const v=E.textures;for(let V=0,k=v.length;V<k;V++){const pe=v[V];if(A(pe)&&pe.mipmapsAutoUpdate===!0){const Fe=P(E),J=n.get(pe).__webglTexture;t.bindTexture(Fe,J),y(Fe),t.unbindTexture()}}}const Ce=[];function ze(E){if(E.samples>0){if(W(E)===!1){const v=E.textures,V=E.width,k=E.height;let pe=i.COLOR_BUFFER_BIT;const Fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(E),he=v.length>1;if(he)for(let ke=0;ke<v.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let ke=0;ke<v.length;ke++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[ke]);const B=n.get(v[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,V,k,0,0,V,k,pe,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+ke),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ce.push(Fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let ke=0;ke<v.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,J.__webglColorRenderbuffer[ke]);const B=n.get(v[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function xe(E){return Math.min(s.maxSamples,E.samples)}function W(E){const v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $(E){const v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ne(E,v){const V=E.colorSpace,k=E.format,pe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Kr&&V!==ls&&(kt.getTransfer(V)===Jt?(k!==Mi||pe!==Zn)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",V)),v}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=ve,this.getTextureUnits=Ee,this.setTextureUnits=Ge,this.setTexture2D=We,this.setTexture2DArray=rt,this.setTexture3D=lt,this.setTextureCube=Ve,this.rebindTextures=ie,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=le,this.useMultisampledRTT=W,this.dispose=Y}function Qv(i,e){function t(n,s=ls){let r;const a=kt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ff)return i.BYTE;if(n===Of)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===kf)return i.ALPHA;if(n===Hf)return i.RGB;if(n===Mi)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Gf)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===ja||n===eo||n===to||n===no)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===xl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===El||n===bl||n===Tl||n===wl||n===ro||n===Al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===El)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Ll||n===Dl||n===Il||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===Yl||n===ao||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:jv,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new On(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nx extends fs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,d=null,g=null;const b=typeof XRWebGLBinding<"u",u=new tx,m={},M=t.getContextAttributes();let A=null,y=null;const P=[],R=[],_=new Ae;let S=null,D=null;const C=new ai;C.viewport=new sn;const O=new ai;O.viewport=new sn;const H=[C,O],X=new h0;let I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let We=P[fe];return We===void 0&&(We=new Fo,P[fe]=We),We.getTargetRaySpace()},this.getControllerGrip=function(fe){let We=P[fe];return We===void 0&&(We=new Fo,P[fe]=We),We.getGripSpace()},this.getHand=function(fe){let We=P[fe];return We===void 0&&(We=new Fo,P[fe]=We),We.getHandSpace()};function q(fe){const We=R.indexOf(fe.inputSource);if(We===-1)return;const rt=P[We];rt!==void 0&&(rt.update(fe.inputSource,fe.frame,c||a),rt.dispatchEvent({type:fe.type,data:fe.inputSource}))}function ne(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",Ie);for(let fe=0;fe<P.length;fe++){const We=R[fe];We!==null&&(R[fe]=null,P[fe].disconnect(We))}I=null,Y=null,u.reset();for(const fe in m)delete m[fe];if(e.setRenderTarget(A),d=null,p=null,f=null,s=null,y=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),D!==null){const fe=D.camera;fe.fov=D.fov,fe.zoom=D.zoom,fe.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){o=fe,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",Ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,lt=null,Ve=null;M.depth&&(Ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,rt=M.stencil?qi:hs,lt=M.stencil?Cs:Li);const ct={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ct),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Cn(p.textureWidth,p.textureHeight,{format:Mi,type:Zn,depthTexture:new Ds(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,rt),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Ie(fe){for(let We=0;We<fe.removed.length;We++){const rt=fe.removed[We],lt=R.indexOf(rt);lt>=0&&(R[lt]=null,P[lt].disconnect(rt))}for(let We=0;We<fe.added.length;We++){const rt=fe.added[We];let lt=R.indexOf(rt);if(lt===-1){for(let ct=0;ct<P.length;ct++)if(ct>=R.length){R.push(rt),lt=ct;break}else if(R[ct]===null){R[ct]=rt,lt=ct;break}if(lt===-1)break}const Ve=P[lt];Ve&&Ve.connect(rt)}}function ee(fe,We){We===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(We.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let We=fe.near,rt=fe.far;u.texture!==null&&(u.depthNear>0&&(We=u.depthNear),u.depthFar>0&&(rt=u.depthFar)),X.near=O.near=C.near=We,X.far=O.far=C.far=rt,(I!==X.near||Y!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),I=X.near,Y=X.far),X.layers.mask=fe.layers.mask|6,C.layers.mask=X.layers.mask&-5,O.layers.mask=X.layers.mask&-3;const lt=fe.parent,Ve=X.cameras;ee(X,lt);for(let ct=0;ct<Ve.length;ct++)ee(Ve[ct],lt);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&fe.isPerspectiveCamera&&(D={camera:fe,fov:fe.fov,zoom:fe.zoom}),ve(fe,X,lt)};function ve(fe,We,rt){rt===null?fe.matrix.copy(We.matrixWorld):(fe.matrix.copy(rt.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(We.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(We.projectionMatrix),fe.projectionMatrixInverse.copy(We.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=dr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(fe){l=fe,p!==null&&(p.fixedFoveation=fe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=fe)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(X)},this.getCameraTexture=function(fe){return m[fe]};let Ee=null;function Ge(fe,We){if(h=We.getViewerPose(c||a),g=We,h!==null){const rt=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let lt=!1;rt.length!==X.cameras.length&&(X.cameras.length=0,lt=!0);for(let mt=0;mt<rt.length;mt++){const Mt=rt[mt];let Tt=null;if(d!==null)Tt=d.getViewport(Mt);else{const Ye=f.getViewSubImage(p,Mt);Tt=Ye.viewport,mt===0&&(e.setRenderTargetTextures(y,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(y))}let K=H[mt];K===void 0&&(K=new ai,K.layers.enable(mt),K.viewport=new sn,H[mt]=K),K.matrix.fromArray(Mt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Mt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),mt===0&&(X.matrix.copy(K.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),lt===!0&&X.cameras.push(K)}const Ve=s.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();const mt=f.getDepthInformation(rt[0]);mt&&mt.isValid&&mt.texture&&u.init(mt,s.renderState)}if(Ve&&Ve.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let mt=0;mt<rt.length;mt++){const Mt=rt[mt].camera;if(Mt){let Tt=m[Mt];Tt||(Tt=new nu,m[Mt]=Tt);const K=f.getCameraImage(Mt);Tt.sourceTexture=K}}}}for(let rt=0;rt<P.length;rt++){const lt=R[rt],Ve=P[rt];lt!==null&&Ve!==void 0&&Ve.update(lt,We,c||a)}Ee&&Ee(fe,We),We.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:We}),g=null}const Ze=new gu;Ze.setAnimationLoop(Ge),this.setAnimationLoop=function(fe){Ee=fe},this.dispose=function(){}}}const ix=new Vt,wu=new wt;wu.set(-1,0,0,0,1,0,0,0,1);function sx(i,e){function t(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function n(u,m){m.color.getRGB(u.fogColor.value,uu(i)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,M,A,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),f(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),p(u,m),m.isMeshPhysicalMaterial&&d(u,m,y)):m.isMeshMatcapMaterial?(r(u,m),g(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),b(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(a(u,m),m.isLineDashedMaterial&&o(u,m)):m.isPointsMaterial?l(u,m,M,A):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,t(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===Wn&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,t(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===Wn&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,t(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,t(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);const M=e.get(m),A=M.envMap,y=M.envMapRotation;A&&(u.envMap.value=A,u.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(wu),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,u.aoMapTransform))}function a(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform))}function o(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function l(u,m,M,A){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*M,u.scale.value=A*.5,m.map&&(u.map.value=m.map,t(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function f(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function p(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function d(u,m,M){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,m){m.matcap&&(u.matcap.value=m.matcap)}function b(u,m){const M=e.get(m).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rx(i,e,t,n){let s={},r={};function a(M,A){const y=A.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,A){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",u));const P=A.program;n.updateUBOMapping(M,P);const R=e.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){const A=i.createBuffer(),y=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,P),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){const A=s[M.id],y=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,_=y.length;R<_;R++){const S=y[R];if(Array.isArray(S))for(let D=0,C=S.length;D<C;D++)h(S[D],R,D,P);else h(S,R,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,y,P){if(p(M,A,y,P)===!0){const R=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let D=0;D<_.length;D++){const C=_[D],O=b(C,!0);f(C,M.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function f(M,A,y){typeof M=="number"||typeof M=="boolean"?A[y]=M:M.isMatrix3?(A[y]=M.elements[0],A[y+1]=M.elements[1],A[y+2]=M.elements[2],A[y+3]=0,A[y+4]=M.elements[3],A[y+5]=M.elements[4],A[y+6]=M.elements[5],A[y+7]=0,A[y+8]=M.elements[6],A[y+9]=M.elements[7],A[y+10]=M.elements[8],A[y+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-y),y):M.toArray(A,y)}function p(M,A,y,P){const R=M.value,_=A+"_"+y;if(Array.isArray(R)){P[_]===void 0&&(P[_]=[]);const S=P[_];let D=!1;for(let C=0;C<R.length;C++)d(R[C],S,C)===!0&&(D=!0);return D}return d(R,P,_)}function d(M,A,y){if(A[y]===void 0)return typeof M=="number"||typeof M=="boolean"?A[y]=M:ArrayBuffer.isView(M)?A[y]=M.slice():A[y]=M.clone(),!0;{const P=A[y];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return A[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function g(M){const A=M.uniforms;let y=0;const P=16;for(let _=0,S=A.length;_<S;_++){const D=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,O=D.length;C<O;C++){const H=D[C],X=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(A[_])||Array.isArray(H.value);let Y=y;for(let ne=0,Ie=X.length;ne<Ie;ne++){const ee=X[ne],ve=b(ee,I),Ee=y%P,Ge=Ee%ve.boundary,Ze=Ee+Ge;y+=Ge,Ze!==0&&P-Ze<ve.storage&&(y+=P-Ze),ne===0&&(Y=y),y+=ve.storage}const q=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new q((y-Y)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Y}}const R=y%P;return R>0&&(y+=P-R),M.__size=y,M.__cache={},this}function b(M,A){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function u(M){const A=M.target;A.removeEventListener("dispose",u),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}const ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function ox(){return wi===null&&(wi=new jr(ax,16,16,Ps,mn),wi.name="DFG_LUT",wi.minFilter=Sn,wi.magFilter=Sn,wi.wrapS=oi,wi.wrapT=oi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class lx{constructor(e={}){const{canvas:t=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const b=d,u=new Set([uc,fc,hc]),m=new Set([Zn,Li,$r,Cs,lc,cc]),M=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let P=null,R=null;const _=[],S=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let O=!1,H=null,X=null,I=null,Y=null;this._outputColorSpace=qn;let q=0,ne=0,Ie=null,ee=-1,ve=null;const Ee=new sn,Ge=new sn;let Ze=null;const fe=new gt(0);let We=0,rt=t.width,lt=t.height,Ve=1,ct=null,At=null;const mt=new sn(0,0,rt,lt),Mt=new sn(0,0,rt,lt);let Tt=!1;const K=new pr,Ye=new xc;let j=!1,w=!1;const le=new Vt,Le=new U,Te=new sn,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function Se(){return Ie===null?Ve:1}let N=n;function Ce(T,G){return t.getContext(T,G)}let ze,xe,W,$,Ne,we,E,v,V,k,pe,Fe,J,he,me,ke,B,_e,ge,qe,Be,Ke,pt;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ec}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Rt,!1),t.addEventListener("webglcontextcreationerror",st,!1),N===null){const G="webgl2";if(N=Ce(G,T),N===null)throw Ce(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(T){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Rt,!1),t.removeEventListener("webglcontextcreationerror",st,!1),Gt("WebGLRenderer: "+T.message),T}function Pt(){ze=new f_(N),ze.init(),Be=new Qv(N,ze),xe=new e_(N,ze,e,Be),W=new Kv(N,ze),xe.reversedDepthBuffer&&p&&W.buffers.depth.setReversed(!0),X=N.createFramebuffer(),I=N.createFramebuffer(),Y=N.createFramebuffer(),$=new p_(N),Ne=new Fv,we=new Jv(N,ze,W,Ne,xe,Be,$),E=new h_(C),v=new g0(N),Ke=new Qg(N,v),V=new u_(N,v,$,Ke),k=new g_(N,V,v,Ke,$),_e=new m_(N,xe,we),me=new t_(Ne),pe=new Uv(C,E,ze,xe,Ke,me),Fe=new sx(C,Ne),J=new Bv,he=new Wv(ze),B=new Jg(C,E,W,k,g,l),ke=new $v(C,k,xe),pt=new rx(N,$,xe,W),ge=new jg(N,ze,$),qe=new d_(N,ze,$),$.programs=pe.programs,C.capabilities=xe,C.extensions=ze,C.properties=Ne,C.renderLists=J,C.shadowMap=ke,C.state=W,C.info=$}b!==Zn&&(D=new v_(b,t.width,t.height,o,s,r));const Xe=new nx(C,N);this.xr=Xe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(T){T!==void 0&&(Ve=T,this.setSize(rt,lt,!1))},this.getSize=function(T){return T.set(rt,lt)},this.setSize=function(T,G,ce=!0){if(Xe.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=T,lt=G,t.width=Math.floor(T*Ve),t.height=Math.floor(G*Ve),ce===!0&&(t.style.width=T+"px",t.style.height=G+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(rt*Ve,lt*Ve).floor()},this.setDrawingBufferSize=function(T,G,ce){rt=T,lt=G,Ve=ce,t.width=Math.floor(T*ce),t.height=Math.floor(G*ce),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(b===Zn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ee)},this.getViewport=function(T){return T.copy(mt)},this.setViewport=function(T,G,ce,te){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,G,ce,te),W.viewport(Ee.copy(mt).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(Mt)},this.setScissor=function(T,G,ce,te){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,G,ce,te),W.scissor(Ge.copy(Mt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){W.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){ct=T},this.setTransparentSort=function(T){At=T},this.getClearColor=function(T){return T.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,ce=!0){let te=0;if(T){let ae=!1;if(Ie!==null){const Qe=Ie.texture.format;ae=u.has(Qe)}if(ae){const Qe=Ie.texture.type,ht=m.has(Qe),je=B.getClearColor(),nt=B.getClearAlpha(),ft=je.r,bt=je.g,Nt=je.b;ht?(M[0]=ft,M[1]=bt,M[2]=Nt,M[3]=nt,N.clearBufferuiv(N.COLOR,0,M)):(A[0]=ft,A[1]=bt,A[2]=Nt,A[3]=nt,N.clearBufferiv(N.COLOR,0,A))}else te|=N.COLOR_BUFFER_BIT}G&&(te|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(te|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&N.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Rt,!1),t.removeEventListener("webglcontextcreationerror",st,!1),B.dispose(),J.dispose(),he.dispose(),we.dispose(),Ne.dispose(),E.dispose(),k.dispose(),V.dispose(),Ke.dispose(),pt.dispose(),pe.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",wn),Xe.removeEventListener("sessionend",la),An.stop()};function et(T){T.preventDefault(),fh("WebGLRenderer: Context Lost."),O=!0}function Rt(){fh("WebGLRenderer: Context Restored."),O=!1;const T=$.autoReset,G=ke.enabled,ce=ke.autoUpdate,te=ke.needsUpdate,ae=ke.type;Pt(),$.autoReset=T,ke.enabled=G,ke.autoUpdate=ce,ke.needsUpdate=te,ke.type=ae}function st(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Lt(T){const G=T.target;G.removeEventListener("dispose",Lt),$t(G)}function $t(T){ci(T),Ne.remove(T)}function ci(T){const G=Ne.get(T).programs;G!==void 0&&(G.forEach(function(ce){pe.releaseProgram(ce)}),T.isShaderMaterial&&pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,ce,te,ae,Qe){G===null&&(G=$e);const ht=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,je=xo(T,G,ce,te,ae);W.setMaterial(te,ht);let nt=ce.index,ft=1;if(te.wireframe===!0){if(nt=V.getWireframeAttribute(ce),nt===void 0)return;ft=2}const bt=ce.drawRange,Nt=ce.attributes.position;let ut=bt.start*ft,Ft=(bt.start+bt.count)*ft;Qe!==null&&(ut=Math.max(ut,Qe.start*ft),Ft=Math.min(Ft,(Qe.start+Qe.count)*ft)),nt!==null?(ut=Math.max(ut,0),Ft=Math.min(Ft,nt.count)):Nt!=null&&(ut=Math.max(ut,0),Ft=Math.min(Ft,Nt.count));const jt=Ft-ut;if(jt<0||jt===1/0)return;Ke.setup(ae,te,je,ce,nt);let Kt,Xt=ge;if(nt!==null&&(Kt=v.get(nt),Xt=qe,Xt.setIndex(Kt)),ae.isMesh)te.wireframe===!0?(W.setLineWidth(te.wireframeLinewidth*Se()),Xt.setMode(N.LINES)):Xt.setMode(N.TRIANGLES);else if(ae.isLine){let vn=te.linewidth;vn===void 0&&(vn=1),W.setLineWidth(vn*Se()),ae.isLineSegments?Xt.setMode(N.LINES):ae.isLineLoop?Xt.setMode(N.LINE_LOOP):Xt.setMode(N.LINE_STRIP)}else ae.isPoints?Xt.setMode(N.POINTS):ae.isSprite&&Xt.setMode(N.TRIANGLES);if(ae.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Xt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const vn=ae._multiDrawStarts,dt=ae._multiDrawCounts,Pn=ae._multiDrawCount,Wt=nt?v.get(nt).bytesPerElement:1,In=Ne.get(te).currentProgram.getUniforms();for(let an=0;an<Pn;an++)In.setValue(N,"_gl_DrawID",an),Xt.render(vn[an]/Wt,dt[an])}else if(ae.isInstancedMesh)Xt.renderInstances(ut,jt,ae.count);else if(ce.isInstancedBufferGeometry){const vn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,dt=Math.min(ce.instanceCount,vn);Xt.renderInstances(ut,jt,dt)}else Xt.render(ut,jt)};function us(T,G,ce,te){H!==null&&T.isNodeMaterial&&H.setObject(te,T),j===!0&&me.setState(T,ce,!1),T.transparent===!0&&T.side===ei&&T.forceSinglePass===!1?(T.side=Wn,T.needsUpdate=!0,fi(T,G,te),T.side=Rs,T.needsUpdate=!0,fi(T,G,te),T.side=ei):fi(T,G,te)}this.compile=function(T,G,ce=null){ce===null&&(ce=T),H!==null&&H.renderStart(T,G,ce),R=he.get(ce),R.init(G),S.push(R),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(G.layers)&&(R.pushLight(ae),ae.castShadow&&R.pushShadow(ae))}),T!==ce&&T.traverseVisible(function(ae){ae.isLight&&ae.layers.test(G.layers)&&(R.pushLight(ae),ae.castShadow&&R.pushShadow(ae))}),R.setupLights(),H!==null&&H.updateLights(R.state.lightsArray),w=this.localClippingEnabled,j=me.init(this.clippingPlanes,w),j===!0&&me.setGlobalState(this.clippingPlanes,G),H!==null&&ke.render(R.state.shadowsArray,ce,G);const te=new Set;return T.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Qe=ae.material;if(Qe)if(Array.isArray(Qe))for(let ht=0;ht<Qe.length;ht++){const je=Qe[ht];us(je,ce,G,ae),te.add(je)}else us(Qe,ce,G,ae),te.add(Qe)}),R=S.pop(),H!==null&&H.renderEnd(),te},this.compileAsync=function(T,G,ce=null){const te=this.compile(T,G,ce);return new Promise(ae=>{function Qe(){if(te.forEach(function(ht){const nt=Ne.get(ht).currentProgram;(nt===void 0||nt.isReady())&&te.delete(ht)}),te.size===0){ae(T);return}setTimeout(Qe,10)}ze.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let Ei=null;function hi(T){Ei&&Ei(T)}function wn(){An.stop()}function la(){An.start()}const An=new gu;An.setAnimationLoop(hi),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(T){Ei=T,Xe.setAnimationLoop(T),T===null?An.stop():An.start()},Xe.addEventListener("sessionstart",wn),Xe.addEventListener("sessionend",la),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(T,G);const ce=Xe.enabled===!0&&Xe.isPresenting===!0,te=D!==null&&(Ie===null||ce)&&D.begin(C,Ie);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(G),G=Xe.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,G,Ie),R=he.get(T,S.length),R.init(G),R.state.textureUnits=we.getTextureUnits(),S.push(R),le.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ye.setFromArrayCamera(G):K.setFromProjectionMatrix(le,Si,G.reversedDepth),w=this.localClippingEnabled,j=me.init(this.clippingPlanes,w),P=J.get(T,_.length),P.init(),_.push(P),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){const ht=C.xr.getDepthSensingMesh();ht!==null&&ji(ht,G,-1/0,C.sortObjects)}ji(T,G,0,C.sortObjects),P.finish(),H!==null&&H.updateLights(R.state.lightsArray),C.sortObjects===!0&&P.sort(ct,At),ie=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,ie&&B.addToRenderList(P,T),this.info.autoReset===!0&&this.info.reset(),j===!0&&me.beginShadows();const ae=R.state.shadowsArray;if(ke.render(ae,T,G),j===!0&&me.endShadows(),(te&&D.hasRenderPass())===!1){const ht=P.opaque,je=P.transmissive;if(R.setupLights(),G.isArrayCamera){const nt=G.cameras;if(je.length>0)for(let ft=0,bt=nt.length;ft<bt;ft++){const Nt=nt[ft];Sr(ht,je,T,Nt)}ie&&B.render(T);for(let ft=0,bt=nt.length;ft<bt;ft++){const Nt=nt[ft];ca(P,T,Nt,Nt.viewport)}}else je.length>0&&Sr(ht,je,T,G),ie&&B.render(T),ca(P,T,G)}Ie!==null&&ne===0&&(we.updateMultisampleRenderTarget(Ie),we.updateRenderTargetMipmap(Ie)),te&&D.end(C),T.isScene===!0&&T.onAfterRender(C,T,G),Ke.resetDefaultState(),ee=-1,ve=null,S.pop(),S.length>0?(R=S[S.length-1],we.setTextureUnits(R.state.textureUnits),j===!0&&me.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,H!==null&&H.renderEnd()};function ji(T,G,ce,te){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)ce=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){const ht=G.isArrayCamera?Ye:K;if(!T.frustumCulled||T.intersectsFrustum(ht)){te&&Te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(le);const je=k.update(T),nt=T.material;nt.visible&&P.push(T,je,nt,ce,Te.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){const ht=G.isArrayCamera?Ye:K;if(!T.frustumCulled||T.intersectsFrustum(ht)){const je=k.update(T),nt=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Te.copy(T.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),Te.copy(je.boundingSphere.center)),Te.applyMatrix4(T.matrixWorld).applyMatrix4(le)),Array.isArray(nt)){const ft=je.groups;for(let bt=0,Nt=ft.length;bt<Nt;bt++){const ut=ft[bt],Ft=nt[ut.materialIndex];Ft&&Ft.visible&&P.push(T,je,Ft,ce,Te.z,ut,G)}}else nt.visible&&P.push(T,je,nt,ce,Te.z,null,G)}}}const Qe=T.children;for(let ht=0,je=Qe.length;ht<je;ht++)ji(Qe[ht],G,ce,te)}function ca(T,G,ce,te){const{opaque:ae,transmissive:Qe,transparent:ht}=T;R.setupLightsView(ce),j===!0&&me.setGlobalState(C.clippingPlanes,ce),te&&W.viewport(Ee.copy(te)),ae.length>0&&Fs(ae,G,ce),Qe.length>0&&Fs(Qe,G,ce),ht.length>0&&Fs(ht,G,ce),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Sr(T,G,ce,te){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[te.id]===void 0){const ut=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[te.id]=new Cn(1,1,{generateMipmaps:!0,type:ut?mn:Zn,minFilter:Yi,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}const Qe=R.state.transmissionRenderTarget[te.id],ht=te.viewport||Ee;Qe.setSize(ht.z*C.transmissionResolutionScale,ht.w*C.transmissionResolutionScale);const je=C.getRenderTarget(),nt=C.getActiveCubeFace(),ft=C.getActiveMipmapLevel();C.setRenderTarget(Qe),C.getClearColor(fe),We=C.getClearAlpha(),We<1&&C.setClearColor(16777215,.5),C.clear(),ie&&B.render(ce);const bt=C.toneMapping;C.toneMapping=$i;const Nt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),R.setupLightsView(te),j===!0&&me.setGlobalState(C.clippingPlanes,te),Fs(T,ce,te),we.updateMultisampleRenderTarget(Qe),we.updateRenderTargetMipmap(Qe),ze.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ft=0,jt=G.length;Ft<jt;Ft++){const Kt=G[Ft],{object:Xt,geometry:vn,material:dt,group:Pn}=Kt;if(dt.side===ei&&Xt.layers.test(te.layers)){const Wt=dt.side;dt.side=Wn,dt.needsUpdate=!0,ha(Xt,ce,te,vn,dt,Pn),dt.side=Wt,dt.needsUpdate=!0,ut=!0}}ut===!0&&(we.updateMultisampleRenderTarget(Qe),we.updateRenderTargetMipmap(Qe))}C.setRenderTarget(je,nt,ft),C.setClearColor(fe,We),Nt!==void 0&&(te.viewport=Nt),C.toneMapping=bt}function Fs(T,G,ce){const te=G.isScene===!0?G.overrideMaterial:null;for(let ae=0,Qe=T.length;ae<Qe;ae++){const ht=T[ae],{object:je,geometry:nt,group:ft}=ht;let bt=ht.material;bt.allowOverride===!0&&te!==null&&(bt=te),je.layers.test(ce.layers)&&ha(je,G,ce,nt,bt,ft)}}function ha(T,G,ce,te,ae,Qe){H!==null&&ae.isNodeMaterial&&H.setObject(T,ae),T.onBeforeRender(C,G,ce,te,ae,Qe),T.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ae.onBeforeRender(C,G,ce,te,T,Qe),ae.transparent===!0&&ae.side===ei&&ae.forceSinglePass===!1?(ae.side=Wn,ae.needsUpdate=!0,C.renderBufferDirect(ce,G,te,ae,T,Qe),ae.side=Rs,ae.needsUpdate=!0,C.renderBufferDirect(ce,G,te,ae,T,Qe),ae.side=ei):C.renderBufferDirect(ce,G,te,ae,T,Qe),T.onAfterRender(C,G,ce,te,ae,Qe)}function fa(T){let G=0;for(const ce of T)ce.texture!==null&&G++;return G}function fi(T,G,ce){G.isScene!==!0&&(G=$e);const te=Ne.get(T),ae=R.state.lights,Qe=R.state.shadowsArray,ht=ae.state.version,je=pe.getParameters(T,ae.state,Qe,G,ce,R.state.lightProbeGridArray),nt=pe.getProgramCacheKey(je);let ft=te.programs;te.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,te.fog=G.fog;const bt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;te.envMap=E.get(T.envMap||te.environment,bt),te.envMapRotation=te.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,ft===void 0&&(T.addEventListener("dispose",Lt),ft=new Map,te.programs=ft,te.programVariants=new Map);let Nt=ft.get(nt);if(Nt!==void 0){if(te.currentProgram===Nt&&te.lightsStateVersion===ht)return yr(T,je),Nt}else je.uniforms=pe.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,ce,je),T.onBeforeCompile(je,C),Nt=pe.acquireProgram(je,nt),ft.set(nt,Nt),te.uniforms=je.uniforms;const ut=te.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ut.clippingPlanes=me.uniform),yr(T,je),te.needsLights=Er(T),te.lightsStateVersion=ht,te.needsLights&&(ut.ambientLightColor.value=ae.state.ambient,ut.lightProbe.value=ae.state.probe,ut.sunLights.value=ae.state.sun,ut.sunLightShadows.value=ae.state.sunShadow,ut.directionalLights.value=ae.state.directional,ut.directionalLightShadows.value=ae.state.directionalShadow,ut.spotLights.value=ae.state.spot,ut.spotLightShadows.value=ae.state.spotShadow,ut.rectAreaLights.value=ae.state.rectArea,ut.ltc_1.value=ae.state.rectAreaLTC1,ut.ltc_2.value=ae.state.rectAreaLTC2,ut.pointLights.value=ae.state.point,ut.pointLightShadows.value=ae.state.pointShadow,ut.hemisphereLights.value=ae.state.hemi,ut.sunShadowMatrix.value=ae.state.sunShadowMatrix,ut.sunShadowCascade.value=ae.state.sunShadowCascade,ut.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,ut.spotLightMatrix.value=ae.state.spotLightMatrix,ut.spotLightMap.value=ae.state.spotLightMap,ut.pointShadowMatrix.value=ae.state.pointShadowMatrix),te.numLightProbeGrids=fa(R.state.lightProbeGridArray),te.currentProgram=Nt,te.uniformsList=null,Nt}function ds(T,G,ce,te,ae){const Qe=Ne.get(T),ht=Qe.currentProgram.id+","+te+","+ae;let je=Qe.programVariants.get(ht);return je===void 0?(je=fi(T,G,ce),Qe.programVariants.set(ht,je)):(Qe.currentProgram=je,Qe.uniformsList=null,Qe.outputColorSpace=te,Qe.toneMapping=ae),je}function es(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=io.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function yr(T,G){const ce=Ne.get(T);ce.outputColorSpace=G.outputColorSpace,ce.batching=G.batching,ce.batchingColor=G.batchingColor,ce.instancing=G.instancing,ce.instancingColor=G.instancingColor,ce.instancingMorph=G.instancingMorph,ce.skinning=G.skinning,ce.morphTargets=G.morphTargets,ce.morphNormals=G.morphNormals,ce.morphColors=G.morphColors,ce.morphTargetsCount=G.morphTargetsCount,ce.numClippingPlanes=G.numClippingPlanes,ce.numIntersection=G.numClipIntersection,ce.vertexAlphas=G.vertexAlphas,ce.vertexTangents=G.vertexTangents,ce.toneMapping=G.toneMapping}function xo(T,G,ce,te,ae){G.isScene!==!0&&(G=$e),we.resetTextureUnits();const Qe=G.fog,ht=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?G.environment:null,je=Ie===null?C.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:kt.workingColorSpace,nt=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,ft=E.get(te.envMap||ht,nt),bt=te.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Nt=!!ce.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ut=!!ce.morphAttributes.position,Ft=!!ce.morphAttributes.normal,jt=!!ce.morphAttributes.color;let Kt=$i;te.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Kt=C.toneMapping);const Xt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,vn=Xt!==void 0?Xt.length:0,dt=Ne.get(te),Pn=R.state.lights;if(j===!0&&(w===!0||T!==ve)){const en=T===ve&&te.id===ee;me.setState(te,T,en)}let Wt=!1,In=!1;te.version===dt.__version?dt.needsLights&&dt.lightsStateVersion!==Pn.state.version||ae.isBatchedMesh&&dt.batching===!1||!ae.isBatchedMesh&&dt.batching===!0||ae.isBatchedMesh&&dt.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&dt.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&dt.instancing===!1||!ae.isInstancedMesh&&dt.instancing===!0||ae.isSkinnedMesh&&dt.skinning===!1||!ae.isSkinnedMesh&&dt.skinning===!0||ae.isInstancedMesh&&dt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&dt.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&dt.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&dt.instancingMorph===!1&&ae.morphTexture!==null||dt.envMap!==ft||te.fog===!0&&dt.fog!==Qe||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==me.numPlanes||dt.numIntersection!==me.numIntersection)||dt.vertexAlphas!==bt||dt.vertexTangents!==Nt||dt.morphTargets!==ut||dt.morphNormals!==Ft||dt.morphColors!==jt||dt.morphTargetsCount!==vn||dt.numLightProbeGrids!==fa(R.state.lightProbeGridArray)?Wt=!0:(dt.outputColorSpace!==je||dt.toneMapping!==Kt)&&(In=!0):(Wt=!0,dt.__version=te.version);let an=dt.currentProgram;(Wt===!0||In===!0)&&(an=In===!0?ds(te,G,ae,je,Kt):fi(te,G,ae),H&&te.isNodeMaterial&&H.onUpdateProgram(te,an,dt));let Yt=!1,$n=!1,di=!1;const vt=an.getUniforms(),qt=dt.uniforms;if(W.useProgram(an.program)&&(Yt=!0,$n=!0,di=!0),te.id!==ee&&(ee=te.id,$n=!0),Yt||ve!==T){W.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(N,"projectionMatrix",T.projectionMatrix),vt.setValue(N,"viewMatrix",T.matrixWorldInverse);const on=vt.map.cameraPosition;on!==void 0&&on.setValue(N,Le.setFromMatrixPosition(T.matrixWorld)),xe.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&vt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),ve!==T&&(ve=T,$n=!0,di=!0)}if(dt.needsLights&&(Pn.state.sunShadowMap.length>0&&vt.setValue(N,"sunShadowMap",Pn.state.sunShadowMap,we),Pn.state.directionalShadowMap.length>0&&vt.setValue(N,"directionalShadowMap",Pn.state.directionalShadowMap,we),Pn.state.spotShadowMap.length>0&&vt.setValue(N,"spotShadowMap",Pn.state.spotShadowMap,we),Pn.state.pointShadowMap.length>0&&vt.setValue(N,"pointShadowMap",Pn.state.pointShadowMap,we)),ae.isSkinnedMesh){vt.setOptional(N,ae,"bindMatrix"),vt.setOptional(N,ae,"bindMatrixInverse");const en=ae.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),vt.setValue(N,"boneTexture",en.boneTexture,we))}ae.isBatchedMesh&&(vt.setOptional(N,ae,"batchingTexture"),vt.setValue(N,"batchingTexture",ae._matricesTexture,we),vt.setOptional(N,ae,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",ae._indirectTexture,we),vt.setOptional(N,ae,"batchingColorTexture"),ae._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",ae._colorsTexture,we));const Xn=ce.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&_e.update(ae,ce,an),($n||dt.receiveShadow!==ae.receiveShadow)&&(dt.receiveShadow=ae.receiveShadow,vt.setValue(N,"receiveShadow",ae.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&G.environment!==null&&(qt.envMapIntensity.value=G.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=ox()),$n){if(vt.setValue(N,"toneMappingExposure",C.toneMappingExposure),dt.needsLights&&ui(qt,di),Qe&&te.fog===!0&&Fe.refreshFogUniforms(qt,Qe),Fe.refreshMaterialUniforms(qt,te,Ve,lt,R.state.transmissionRenderTarget[T.id]),dt.needsLights&&dt.numLightProbeGrids>0){const en=y;let on=0;for(const un of R.state.lightProbeGridArray)un.texture!==null&&(en.textures[on]=un.texture,en.min[on]=un.boundingBox.min,en.max[on]=un.boundingBox.max,en.resolution[on]=un.resolution,on++);for(const un in en)en[un].length=on;qt.probesSH.value=en.textures,qt.probesMin.value=en.min,qt.probesMax.value=en.max,qt.probesResolution.value=en.resolution}io.upload(N,es(dt),qt,we)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(io.upload(N,es(dt),qt,we),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&vt.setValue(N,"center",ae.center),vt.setValue(N,"modelViewMatrix",ae.modelViewMatrix),vt.setValue(N,"normalMatrix",ae.normalMatrix),vt.setValue(N,"modelMatrix",ae.matrixWorld),te.uniformsGroups!==void 0){const en=te.uniformsGroups;for(let on=0,un=en.length;on<un;on++){const ua=en[on];pt.update(ua,an),pt.bind(ua,an)}}return an}function ui(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Er(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return Ie},this.setRenderTargetTextures=function(T,G,ce){const te=Ne.get(T);te.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=G,Ne.get(T.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ce,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const ce=Ne.get(T);ce.__webglFramebuffer=G,ce.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,ce=0){Ie=T,q=G,ne=ce;let te=null,ae=!1,Qe=!1;if(T){const je=Ne.get(T);if(je.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(N.FRAMEBUFFER,je.__webglFramebuffer),Ee.copy(T.viewport),Ge.copy(T.scissor),Ze=T.scissorTest,W.viewport(Ee),W.scissor(Ge),W.setScissorTest(Ze),ee=-1;return}else if(je.__webglFramebuffer===void 0)we.setupRenderTarget(T);else if(je.__hasExternalTextures)we.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const bt=T.depthTexture;if(je.__boundDepthTexture!==bt){if(bt!==null&&Ne.has(bt)&&(T.width!==bt.image.width||T.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(T)}}const nt=T.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Qe=!0);const ft=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ft[G])?te=ft[G][ce]:te=ft[G],ae=!0):T.samples>0&&we.useMultisampledRTT(T)===!1?te=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(ft)?te=ft[ce]:te=ft,Ee.copy(T.viewport),Ge.copy(T.scissor),Ze=T.scissorTest}else Ee.copy(mt).multiplyScalar(Ve).floor(),Ge.copy(Mt).multiplyScalar(Ve).floor(),Ze=Tt;if(ce!==0&&(te=X),W.bindFramebuffer(N.FRAMEBUFFER,te)&&W.drawBuffers(T,te),W.viewport(Ee),W.scissor(Ge),W.setScissorTest(Ze),ae){const je=Ne.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,je.__webglTexture,ce)}else if(Qe){const je=G;for(let nt=0;nt<T.textures.length;nt++){const ft=Ne.get(T.textures[nt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+nt,ft.__webglTexture,ce,je)}}else if(T!==null&&ce!==0){const je=Ne.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,ce)}ee=-1};function _n(T){const G=Ne.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=xe.textureFormatReadable(T.format),G.__typeReadable=xe.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,ce,te,ae,Qe,ht,je=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(nt=nt[ht],Array.isArray(nt)&&(nt=nt[0])),nt){W.bindFramebuffer(N.FRAMEBUFFER,nt);try{const ft=T.textures[je],bt=ft.format,Nt=ft.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+je);const ut=_n(ft);if(ut.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-te&&ce>=0&&ce<=T.height-ae&&N.readPixels(G,ce,te,ae,Be.convert(bt),Be.convert(Nt),Qe)}finally{const ft=Ie!==null?Ne.get(Ie).__webglFramebuffer:null;W.bindFramebuffer(N.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(T,G,ce,te,ae,Qe,ht,je=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(nt=nt[ht],Array.isArray(nt)&&(nt=nt[0])),nt)if(G>=0&&G<=T.width-te&&ce>=0&&ce<=T.height-ae){W.bindFramebuffer(N.FRAMEBUFFER,nt);const ft=T.textures[je],bt=ft.format,Nt=ft.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+je);const ut=_n(ft);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ft),N.bufferData(N.PIXEL_PACK_BUFFER,Qe.byteLength,N.STREAM_READ),N.readPixels(G,ce,te,ae,Be.convert(bt),Be.convert(Nt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const jt=Ie!==null?Ne.get(Ie).__webglFramebuffer:null;W.bindFramebuffer(N.FRAMEBUFFER,jt);const Kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ad(N,Kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ft),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Qe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ft),N.deleteSync(Kt),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,ce=0){const te=Math.pow(2,-ce),ae=Math.floor(T.image.width*te),Qe=Math.floor(T.image.height*te),ht=G!==null?G.x:0,je=G!==null?G.y:0;we.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,ce,0,0,ht,je,ae,Qe),W.unbindTexture()},this.copyTextureToTexture=function(T,G,ce=null,te=null,ae=0,Qe=0){let ht,je,nt,ft,bt,Nt,ut,Ft,jt;const Kt=T.isCompressedTexture?T.mipmaps[Qe]:T.image;if(ce!==null)ht=ce.max.x-ce.min.x,je=ce.max.y-ce.min.y,nt=ce.isBox3?ce.max.z-ce.min.z:1,ft=ce.min.x,bt=ce.min.y,Nt=ce.isBox3?ce.min.z:0;else{const vt=Math.pow(2,-ae);ht=Math.floor(Kt.width*vt),je=Math.floor(Kt.height*vt),T.isDataArrayTexture?nt=Kt.depth:T.isData3DTexture?nt=Math.floor(Kt.depth*vt):nt=1,ft=0,bt=0,Nt=0}te!==null?(ut=te.x,Ft=te.y,jt=te.z):(ut=0,Ft=0,jt=0);const Xt=Be.convert(G.format),vn=Be.convert(G.type);let dt;G.isData3DTexture?(we.setTexture3D(G,0),dt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(we.setTexture2DArray(G,0),dt=N.TEXTURE_2D_ARRAY):(we.setTexture2D(G,0),dt=N.TEXTURE_2D),W.activeTexture(N.TEXTURE0),W.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),W.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),W.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const Pn=W.getParameter(N.UNPACK_ROW_LENGTH),Wt=W.getParameter(N.UNPACK_IMAGE_HEIGHT),In=W.getParameter(N.UNPACK_SKIP_PIXELS),an=W.getParameter(N.UNPACK_SKIP_ROWS),Yt=W.getParameter(N.UNPACK_SKIP_IMAGES);W.pixelStorei(N.UNPACK_ROW_LENGTH,Kt.width),W.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt.height),W.pixelStorei(N.UNPACK_SKIP_PIXELS,ft),W.pixelStorei(N.UNPACK_SKIP_ROWS,bt),W.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);const $n=T.isDataArrayTexture||T.isData3DTexture,di=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const vt=Ne.get(T),qt=Ne.get(G),Xn=Ne.get(vt.__renderTarget),en=Ne.get(qt.__renderTarget);W.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),W.bindFramebuffer(N.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let on=0;on<nt;on++)$n&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,ae,Nt+on),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(G).__webglTexture,Qe,jt+on)),N.blitFramebuffer(ft,bt,ft+ht,bt+je,ut,Ft,ut+ht,Ft+je,N.DEPTH_BUFFER_BIT,N.NEAREST);W.bindFramebuffer(N.READ_FRAMEBUFFER,null),W.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ae!==0||T.isRenderTargetTexture||Ne.has(T)){const vt=Ne.get(T),qt=Ne.get(G);W.bindFramebuffer(N.READ_FRAMEBUFFER,I),W.bindFramebuffer(N.DRAW_FRAMEBUFFER,Y);for(let Xn=0;Xn<nt;Xn++)$n?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,ae,Nt+Xn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,ae),di?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,Qe,jt+Xn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,Qe),ae!==0?N.blitFramebuffer(ft,bt,ft+ht,bt+je,ut,Ft,ut+ht,Ft+je,N.COLOR_BUFFER_BIT,N.NEAREST):di?N.copyTexSubImage3D(dt,Qe,ut,Ft,jt+Xn,ft,bt,ht,je):N.copyTexSubImage2D(dt,Qe,ut,Ft,ft,bt,ht,je);W.bindFramebuffer(N.READ_FRAMEBUFFER,null),W.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else di?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(dt,Qe,ut,Ft,jt,ht,je,nt,Xt,vn,Kt.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(dt,Qe,ut,Ft,jt,ht,je,nt,Xt,Kt.data):N.texSubImage3D(dt,Qe,ut,Ft,jt,ht,je,nt,Xt,vn,Kt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Qe,ut,Ft,ht,je,Xt,vn,Kt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Qe,ut,Ft,Kt.width,Kt.height,Xt,Kt.data):N.texSubImage2D(N.TEXTURE_2D,Qe,ut,Ft,ht,je,Xt,vn,Kt);W.pixelStorei(N.UNPACK_ROW_LENGTH,Pn),W.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Wt),W.pixelStorei(N.UNPACK_SKIP_PIXELS,In),W.pixelStorei(N.UNPACK_SKIP_ROWS,an),W.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt),Qe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&N.generateMipmap(dt),W.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&we.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?we.setTextureCube(T,0):T.isData3DTexture?we.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?we.setTexture2DArray(T,0):we.setTexture2D(T,0),W.unbindTexture()},this.resetState=function(){q=0,ne=0,Ie=null,W.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}}const df={type:"change"},Tc={type:"start"},Au={type:"end"},Xa=new vc,pf=new Ri,cx=Math.cos(70*Ts.DEG2RAD),xn=new U,Yn=2*Math.PI,Zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},il=1e-6;class hx extends p0{constructor(e,t=null){super(e,t),this.state=Zt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lr.ROTATE,MIDDLE:lr.DOLLY,RIGHT:lr.PAN},this.touches={ONE:rr.ROTATE,TWO:rr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new yi,this._lastTargetPosition=new U,this._quat=new yi().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vh,this._sphericalDelta=new Vh,this._scale=1,this._panOffset=new U,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new U,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ux.bind(this),this._onPointerDown=fx.bind(this),this._onPointerUp=dx.bind(this),this._onContextMenu=Mx.bind(this),this._onMouseWheel=gx.bind(this),this._onKeyDown=_x.bind(this),this._onTouchStart=vx.bind(this),this._onTouchMove=xx.bind(this),this._onMouseDown=px.bind(this),this._onMouseMove=mx.bind(this),this._interceptControlDown=Sx.bind(this),this._interceptControlUp=yx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Zt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(df),this.update(),this.state=Zt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;xn.copy(t).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),t.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=xn.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xa.origin.copy(this.object.position),Xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xa.direction))<cx?this.object.lookAt(this.target):(pf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xa.intersectPlane(pf,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>il||8*(1-this._lastQuaternion.dot(this.object.quaternion))>il||this._lastTargetPosition.distanceToSquared(this.target)>il?(this.dispatchEvent(df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yn/60*this.autoRotateSpeed*e:Yn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){xn.setFromMatrixColumn(t,0),xn.multiplyScalar(-e),this._panOffset.add(xn)}_panUp(e,t){this.screenSpacePanning===!0?xn.setFromMatrixColumn(t,1):(xn.setFromMatrixColumn(t,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(e),this._panOffset.add(xn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function fx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ux(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function dx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Au),this.state=Zt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function px(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Zt.DOLLY;break;case lr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zt.ROTATE}break;case lr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zt.PAN}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(Tc)}function mx(i){switch(this.state){case Zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function gx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Zt.NONE||(i.preventDefault(),this.dispatchEvent(Tc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Au))}function _x(i){this.enabled!==!1&&this._handleKeyDown(i)}function vx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case rr.ROTATE:if(this.enableRotate===!1){this.state=Zt.NONE;break}this._handleTouchStartRotate(i),this.state=Zt.TOUCH_ROTATE;break;case rr.PAN:if(this.enablePan===!1){this.state=Zt.NONE;break}this._handleTouchStartPan(i),this.state=Zt.TOUCH_PAN;break;default:this.state=Zt.NONE}break;case 2:switch(this.touches.TWO){case rr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Zt.TOUCH_DOLLY_PAN;break;case rr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Zt.TOUCH_DOLLY_ROTATE;break;default:this.state=Zt.NONE}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(Tc)}function xx(i){switch(this._trackPointer(i),this.state){case Zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Zt.NONE}}function Mx(i){this.enabled!==!1&&i.preventDefault()}function Sx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ex(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new En;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let p=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0;const f=[];for(let p=0;p<i.length;++p){const d=i[p].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(const h in r){const f=mf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){const d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][p]);const g=mf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function mf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new cs(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/t;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<t;g++){const b=h.getComponent(p,g);o.setComponent(p+f,g,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const As={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bx=new Ec(-1,1,1,-1,0,1);class Tx extends En{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}}const wx=new Tx;class _o{constructor(e){this._mesh=new On(wx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class jl extends Us{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xi.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _o(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gf extends Us{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Ax extends Us{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Rx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jl(As),this.copyPass.material.blending=Vn,this.timer=new f0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gf!==void 0&&(a instanceof gf?n=!0:a instanceof Ax&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Cx extends Us{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new gt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Px={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class vr extends Us{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,a,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Cn(r,a,{type:mn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Cn(r,a,{type:mn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=Px;this.highPassUniforms=xi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xi.clone(As.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:As.vertexShader,fragmentShader:As.fragmentShader,premultipliedAlpha:!0,blending:so,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new gt,this._oldClearAlpha=1,this._basic=new ar,this._fsQuad=new _o(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}vr.BlurDirectionX=new Ae(1,0);vr.BlurDirectionY=new Ae(0,1);const Ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Lx extends Us{constructor(){super(),this.isOutputPass=!0,this.uniforms=xi.clone(Ya.uniforms),this.material=new du({name:Ya.name,uniforms:this.uniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader}),this._fsQuad=new _o(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},kt.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ic?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===rc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const qa={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ae},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Vt},cameraProjectionMatrixInverse:{value:new Vt},cameraWorldMatrix:{value:new Vt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Za={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},sl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Dx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Ix(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],l=2*Math.PI*o/n,c=new U(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new jr(s,e,e);return r.wrapS=Ji,r.wrapT=Ji,r.needsUpdate=!0,r}function Ix(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}const $a={defines:{SAMPLES:16,SAMPLE_VECTORS:Ru(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ae},cameraProjectionMatrixInverse:{value:new Vt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ru(i,e,t){const n=Nx(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Nx(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new U(Math.cos(r),Math.sin(r),a))}return n}class Ux{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,f=(l+c)*h,p=l-f,d=c-f,g=e-p,b=t-d;let u,m;g>b?(u=1,m=0):(u=0,m=1);const M=g-u+h,A=b-m+h,y=g-1+2*h,P=b-1+2*h,R=l&255,_=c&255,S=this.perm[R+this.perm[_]]%12,D=this.perm[R+u+this.perm[_+m]]%12,C=this.perm[R+1+this.perm[_+1]]%12;let O=.5-g*g-b*b;O<0?n=0:(O*=O,n=O*O*this._dot(this.grad3[S],g,b));let H=.5-M*M-A*A;H<0?s=0:(H*=H,s=H*H*this._dot(this.grad3[D],M,A));let X=.5-y*y-P*P;return X<0?r=0:(X*=X,r=X*X*this._dot(this.grad3[C],y,P)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),p=Math.floor(n+c),d=1/6,g=(h+f+p)*d,b=h-g,u=f-g,m=p-g,M=e-b,A=t-u,y=n-m;let P,R,_,S,D,C;M>=A?A>=y?(P=1,R=0,_=0,S=1,D=1,C=0):M>=y?(P=1,R=0,_=0,S=1,D=0,C=1):(P=0,R=0,_=1,S=1,D=0,C=1):A<y?(P=0,R=0,_=1,S=0,D=1,C=1):M<y?(P=0,R=1,_=0,S=0,D=1,C=1):(P=0,R=1,_=0,S=1,D=1,C=0);const O=M-P+d,H=A-R+d,X=y-_+d,I=M-S+2*d,Y=A-D+2*d,q=y-C+2*d,ne=M-1+3*d,Ie=A-1+3*d,ee=y-1+3*d,ve=h&255,Ee=f&255,Ge=p&255,Ze=this.perm[ve+this.perm[Ee+this.perm[Ge]]]%12,fe=this.perm[ve+P+this.perm[Ee+R+this.perm[Ge+_]]]%12,We=this.perm[ve+S+this.perm[Ee+D+this.perm[Ge+C]]]%12,rt=this.perm[ve+1+this.perm[Ee+1+this.perm[Ge+1]]]%12;let lt=.6-M*M-A*A-y*y;lt<0?s=0:(lt*=lt,s=lt*lt*this._dot3(this.grad3[Ze],M,A,y));let Ve=.6-O*O-H*H-X*X;Ve<0?r=0:(Ve*=Ve,r=Ve*Ve*this._dot3(this.grad3[fe],O,H,X));let ct=.6-I*I-Y*Y-q*q;ct<0?a=0:(ct*=ct,a=ct*ct*this._dot3(this.grad3[We],I,Y,q));let At=.6-ne*ne-Ie*Ie-ee*ee;return At<0?o=0:(At*=At,o=At*At*this._dot3(this.grad3[rt],ne,Ie,ee)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,f,p,d,g;const b=(e+t+n+s)*l,u=Math.floor(e+b),m=Math.floor(t+b),M=Math.floor(n+b),A=Math.floor(s+b),y=(u+m+M+A)*c,P=u-y,R=m-y,_=M-y,S=A-y,D=e-P,C=t-R,O=n-_,H=s-S,X=D>C?32:0,I=D>O?16:0,Y=C>O?8:0,q=D>H?4:0,ne=C>H?2:0,Ie=O>H?1:0,ee=X+I+Y+q+ne+Ie,ve=a[ee][0]>=3?1:0,Ee=a[ee][1]>=3?1:0,Ge=a[ee][2]>=3?1:0,Ze=a[ee][3]>=3?1:0,fe=a[ee][0]>=2?1:0,We=a[ee][1]>=2?1:0,rt=a[ee][2]>=2?1:0,lt=a[ee][3]>=2?1:0,Ve=a[ee][0]>=1?1:0,ct=a[ee][1]>=1?1:0,At=a[ee][2]>=1?1:0,mt=a[ee][3]>=1?1:0,Mt=D-ve+c,Tt=C-Ee+c,K=O-Ge+c,Ye=H-Ze+c,j=D-fe+2*c,w=C-We+2*c,le=O-rt+2*c,Le=H-lt+2*c,Te=D-Ve+3*c,$e=C-ct+3*c,ie=O-At+3*c,Se=H-mt+3*c,N=D-1+4*c,Ce=C-1+4*c,ze=O-1+4*c,xe=H-1+4*c,W=u&255,$=m&255,Ne=M&255,we=A&255,E=o[W+o[$+o[Ne+o[we]]]]%32,v=o[W+ve+o[$+Ee+o[Ne+Ge+o[we+Ze]]]]%32,V=o[W+fe+o[$+We+o[Ne+rt+o[we+lt]]]]%32,k=o[W+Ve+o[$+ct+o[Ne+At+o[we+mt]]]]%32,pe=o[W+1+o[$+1+o[Ne+1+o[we+1]]]]%32;let Fe=.6-D*D-C*C-O*O-H*H;Fe<0?h=0:(Fe*=Fe,h=Fe*Fe*this._dot4(r[E],D,C,O,H));let J=.6-Mt*Mt-Tt*Tt-K*K-Ye*Ye;J<0?f=0:(J*=J,f=J*J*this._dot4(r[v],Mt,Tt,K,Ye));let he=.6-j*j-w*w-le*le-Le*Le;he<0?p=0:(he*=he,p=he*he*this._dot4(r[V],j,w,le,Le));let me=.6-Te*Te-$e*$e-ie*ie-Se*Se;me<0?d=0:(me*=me,d=me*me*this._dot4(r[k],Te,$e,ie,Se));let ke=.6-N*N-Ce*Ce-ze*ze-xe*xe;return ke<0?g=0:(ke*=ke,g=ke*ke*this._dot4(r[pe],N,Ce,ze,xe)),27*(h+f+p+d+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}class Ai extends Us{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Dx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Cn(this.width,this.height,{type:mn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new pn({defines:Object.assign({},qa.defines),uniforms:xi.clone(qa.uniforms),vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,blending:Vn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Kp,this.normalMaterial.blending=Vn,this.pdMaterial=new pn({defines:Object.assign({},$a.defines),uniforms:xi.clone($a.uniforms),vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new pn({defines:Object.assign({},Za.defines),uniforms:xi.clone(Za.uniforms),vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader,blending:Vn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new pn({uniforms:xi.clone(As.uniforms),vertexShader:As.vertexShader,fragmentShader:As.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:cl,blendDst:Or,blendEquation:Pi,blendSrcAlpha:ll,blendDstAlpha:Or,blendEquationAlpha:Pi}),this.blendMaterial=new pn({uniforms:xi.clone(sl.uniforms),vertexShader:sl.vertexShader,fragmentShader:sl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Lf,blendSrc:cl,blendDst:Or,blendEquation:Pi,blendSrcAlpha:ll,blendDstAlpha:Or,blendEquationAlpha:Pi}),this._fsQuad=new _o(null),this._originalClearColor=new gt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new Ds;s.format=qi,s.type=Cs,this.normalRenderTarget=new Cn(this.width,this.height,{minFilter:Mn,magFilter:Mn,type:mn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ru(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Ai.OUTPUT.Off:break;case Ai.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ai.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ai.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ai.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Ai.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Ai.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Ux,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new jr(s,e,e,Mi,Zn);return r.wrapS=Ji,r.wrapT=Ji,r.needsUpdate=!0,r}}Ai.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Nr=new U;function ii(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Nr.copy(e),Nr[n]=0,Nr.normalize();const c=.5*a/(a+o),h=1-Nr.angleTo(i)/l;return Math.sign(Nr[t])===1?h*c:o/(a+o)+c+c*(1-h)}class ho extends dn{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,b=new U,u=.5/a;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,p[m+0]=c.x,p[m+1]=c.y,p[m+2]=c.z,Math.floor(m/g)){case 0:b.set(1,0,0),d[M+0]=ii(b,c,"z","y",r,n),d[M+1]=1-ii(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),d[M+0]=1-ii(b,c,"z","y",r,n),d[M+1]=1-ii(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),d[M+0]=1-ii(b,c,"x","z",r,e),d[M+1]=ii(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),d[M+0]=1-ii(b,c,"x","z",r,e),d[M+1]=1-ii(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),d[M+0]=1-ii(b,c,"x","y",r,e),d[M+1]=1-ii(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),d[M+0]=ii(b,c,"x","y",r,e),d[M+1]=1-ii(b,c,"y","x",r,t);break}}static fromJSON(e){return new ho(e.width,e.height,e.depth,e.segments,e.radius)}}class vo extends On{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new gt(t.color):new gt(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||vo.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Ri,f=new U,p=new U,d=new U,g=new Vt,b=new U(0,0,-1),u=new sn,m=new U,M=new U,A=new sn,y=new Vt,P=new Cn(r,a,{samples:c,type:mn}),R=new pn({name:l.name!==void 0?l.name:"unspecified",uniforms:xi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=P.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(_,S,D){const C=this.getReflectionCamera(D);if(p.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(D.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(p,d),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(p),g.extractRotation(D.matrixWorld),b.set(0,0,-1),b.applyMatrix4(g),b.add(d),M.subVectors(p,b),M.reflect(f).negate(),M.add(p),C.position.copy(m),C.up.set(0,1,0),C.up.applyMatrix4(g),C.up.reflect(f),C.lookAt(M),C.far=D.far,C.updateMatrixWorld(),C.projectionMatrix.copy(D.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(C.projectionMatrix),y.multiply(C.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,p),h.applyMatrix4(C.matrixWorldInverse),u.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const H=C.projectionMatrix;C.isOrthographicCamera?(A.x=(Math.sign(u.x)+H.elements[8])/H.elements[0],A.y=(Math.sign(u.y)+H.elements[9])/H.elements[5],A.z=-D.far,A.w=1):(A.x=(Math.sign(u.x)+H.elements[8])/H.elements[0],A.y=(Math.sign(u.y)+H.elements[9])/H.elements[5],A.z=-1,A.w=(1+H.elements[10])/H.elements[14]),u.multiplyScalar(2/u.dot(A)),H.elements[2]=u.x,H.elements[6]=u.y,C.isOrthographicCamera?(H.elements[10]=u.z-o,H.elements[14]=u.w-1):(H.elements[10]=u.z+1-o,H.elements[14]=u.w),n.visible=!1;const X=_.getRenderTarget(),I=_.xr.enabled,Y=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(P),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(S,C),_.xr.enabled=I,_.shadowMap.autoUpdate=Y,_.setRenderTarget(X);const q=D.viewport;q!==void 0&&_.state.viewport(q),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let S=this._reflectionCameras.get(_);return S===void 0&&(S=_.clone(),this._reflectionCameras.set(_,S)),S}}}vo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};class Fx extends s0{constructor(e){super(e),this.type=mn}parse(e){const a=function(S,D){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(D||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(D||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(D||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(D||""))}},h=`
`,f=function(S,D,C){D=D||1024;let H=S.pos,X=-1,I=0,Y="",q=String.fromCharCode.apply(null,new Uint16Array(S.subarray(H,H+128)));for(;0>(X=q.indexOf(h))&&I<D&&H<S.byteLength;)Y+=q,I+=q.length,H+=128,q=String.fromCharCode.apply(null,new Uint16Array(S.subarray(H,H+128)));return-1<X?(S.pos+=I+X+1,Y+q.slice(0,X)):!1},p=function(S){const D=/^#\?(\S+)/,C=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,O=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,H=/^\s*FORMAT=(\S+)\s*$/,X=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let Y,q;for((S.pos>=S.byteLength||!(Y=f(S)))&&a(1,"no header found"),(q=Y.match(D))||a(3,"bad initial token"),I.valid|=1,I.programtype=q[1],I.string+=Y+`
`;Y=f(S),Y!==!1;){if(I.string+=Y+`
`,Y.charAt(0)==="#"){I.comments+=Y+`
`;continue}if((q=Y.match(C))&&(I.gamma=parseFloat(q[1])),(q=Y.match(O))&&(I.exposure=parseFloat(q[1])),(q=Y.match(H))&&(I.valid|=2,I.format=q[1]),(q=Y.match(X))&&(I.valid|=4,I.height=parseInt(q[1],10),I.width=parseInt(q[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||a(3,"missing format specifier"),I.valid&4||a(3,"missing image size specifier"),I},d=function(S,D,C){const O=D;if(O<8||O>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);O!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");const H=new Uint8Array(4*D*C);H.length||a(4,"unable to allocate buffer space");let X=0,I=0;const Y=4*O,q=new Uint8Array(4),ne=new Uint8Array(Y);let Ie=C;for(;Ie>0&&I<S.byteLength;){I+4>S.byteLength&&a(1),q[0]=S[I++],q[1]=S[I++],q[2]=S[I++],q[3]=S[I++],(q[0]!=2||q[1]!=2||(q[2]<<8|q[3])!=O)&&a(3,"bad rgbe scanline format");let ee=0,ve;for(;ee<Y&&I<S.byteLength;){ve=S[I++];const Ge=ve>128;if(Ge&&(ve-=128),(ve===0||ee+ve>Y)&&a(3,"bad scanline data"),Ge){const Ze=S[I++];for(let fe=0;fe<ve;fe++)ne[ee++]=Ze}else ne.set(S.subarray(I,I+ve),ee),ee+=ve,I+=ve}const Ee=O;for(let Ge=0;Ge<Ee;Ge++){let Ze=0;H[X]=ne[Ge+Ze],Ze+=O,H[X+1]=ne[Ge+Ze],Ze+=O,H[X+2]=ne[Ge+Ze],Ze+=O,H[X+3]=ne[Ge+Ze],X+=4}Ie--}return H},g=function(S,D,C,O){const H=S[D+3],X=Math.pow(2,H-128)/255;C[O+0]=S[D+0]*X,C[O+1]=S[D+1]*X,C[O+2]=S[D+2]*X,C[O+3]=1},b=function(S,D,C,O){const H=S[D+3],X=Math.pow(2,H-128)/255;C[O+0]=wa.toHalfFloat(Math.min(S[D+0]*X,65504)),C[O+1]=wa.toHalfFloat(Math.min(S[D+1]*X,65504)),C[O+2]=wa.toHalfFloat(Math.min(S[D+2]*X,65504)),C[O+3]=wa.toHalfFloat(1)},u=new Uint8Array(e);u.pos=0;const m=p(u),M=m.width,A=m.height,y=d(u.subarray(u.pos),M,A);let P,R,_;switch(this.type){case li:_=y.length/4;const S=new Float32Array(_*4);for(let C=0;C<_;C++)g(y,C*4,S,C*4);P=S,R=li;break;case mn:_=y.length/4;const D=new Uint16Array(_*4);for(let C=0;C<_;C++)b(y,C*4,D,C*4);P=D,R=mn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:A,data:P,header:m.string,gamma:m.gamma,exposure:m.exposure,type:R,colorSpace:Kr,minFilter:Sn,magFilter:Sn,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}const Ox="RED BULL",_f="RED BULL RACING";function fr(i,e,t,n,s,r,{text:a=Ox,sub:o=null,subColor:l=s,italic:c=!0,outline:h=null}={}){i.save(),i.textAlign="center",i.textBaseline="middle";const f=n*.42,p=n*.12,d=o?t-(n+p+f)/2+n/2:t;i.font=`${c?"italic ":""}800 ${n}px ${r}`,h&&(i.lineJoin="round",i.lineWidth=n*.14,i.strokeStyle=h,i.strokeText(a,e,d)),i.fillStyle=s,i.fillText(a,e,d),o&&(i.fillStyle=l,i.font=`${c?"italic ":""}700 ${f}px ${r}`,i.letterSpacing=`${f*.5}px`,i.fillText(o,e+f*.25,d+n/2+p+f/2),i.letterSpacing="0px"),i.restore()}const vs="#192670",vf="#0a1033",Bx="#22389a",Gi="#d22a33",nr="#f5c22b",xf="#ee7a1e",rl="#0c0d10",zx=new U(0,1,0),jn=1.7,Mf=.95,Sf=.944,bs=(i,e,t)=>Math.min(t,Math.max(e,i)),xs=(i,e,t)=>i+(e-i)*t,kn=(i,e,t)=>{const n=bs((t-i)/(e-i),0,1);return n*n*(3-2*n)};function yf(i,e=48){const t=[[.235,-i/2-.014],[.33,-i/2-.018],[.362,-i/2-.01],[.377,-i/2+.014],[.381,0],[.377,i/2-.014],[.362,i/2+.01],[.33,i/2+.018],[.235,i/2+.014]].map(([n,s])=>new Ae(n,s));return new ra(t,e).rotateZ(Math.PI/2)}function Ka({makeCanvas:i,toTexture:e,font:t},n){const[s,r]=i(512,128);r.fillStyle="#1c1e22",r.fillRect(0,0,512,128),r.lineWidth=2;for(let a=0;a<512;a+=32)r.strokeStyle="rgba(0,0,0,0.55)",r.beginPath(),r.moveTo(a,0),r.lineTo(a,128),r.stroke(),r.strokeStyle="rgba(255,255,255,0.06)",r.beginPath(),r.moveTo(a+2,0),r.lineTo(a+2,128),r.stroke();return r.fillStyle=n,r.fillRect(0,18,512,6),r.fillRect(0,104,512,6),r.fillStyle="#d8dbe0",r.fillRect(230,46,52,36),r.fillStyle="#1c1e22",r.font=`700 18px ${t}`,r.textAlign="center",r.fillText("77",256,71),new nn({color:"#ffffff",map:e(s),roughness:.95})}function kx(i,e){const t=i.length,n=[],s=new Array(t);for(let r=0;r<t-1;r++)n.push((e[r+1]-e[r])/(i[r+1]-i[r]));s[0]=n[0],s[t-1]=n[t-2];for(let r=1;r<t-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<t-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}const a=s[r]/n[r],o=s[r+1]/n[r],l=a*a+o*o;if(l>9){const c=3/Math.sqrt(l);s[r]=c*a*n[r],s[r+1]=c*o*n[r]}}return r=>{if(r<=i[0])return e[0];if(r>=i[t-1])return e[t-1];let a=0;for(;r>i[a+1];)a++;const o=i[a+1]-i[a],l=(r-i[a])/o,c=l*l,h=c*l;return(2*h-3*c+1)*e[a]+(h-2*c+l)*o*s[a]+(-2*h+3*c)*e[a+1]+(h-c)*o*s[a+1]}}const sa=[[2.935,.022,.105,.02,.12,.14,.022,.15,.16,0],[2.88,.055,.095,.05,.115,.16,.055,.18,.205,0],[2.72,.088,.105,.078,.13,.205,.088,.235,.265,0],[2.4,.13,.125,.112,.16,.27,.13,.305,.35,0],[2,.178,.13,.155,.19,.34,.178,.385,.44,0],[1.6,.222,.125,.195,.21,.41,.222,.46,.525,0],[1.2,.272,.11,.238,.22,.47,.272,.528,.596,0],[.86,.312,.08,.268,.23,.515,.318,.572,.638,0],[.8,.322,.07,.278,.33,.548,.328,.582,.648,0],[.74,.332,.065,.28,.362,.565,.68,.588,.654,0],[.62,.346,.06,.28,.348,.574,.76,.596,.66,0],[.5,.356,.06,.28,.336,.575,.786,.6,.66,1],[.2,.37,.06,.285,.31,.56,.8,.613,.665,1],[-.1,.376,.06,.3,.285,.52,.786,.634,.69,1],[-.3,.374,.06,.31,.27,.48,.746,.66,.725,1],[-.42,.368,.06,.315,.262,.455,.716,.672,.745,0],[-.6,.348,.06,.32,.245,.42,.67,.675,.745,0],[-.9,.29,.06,.31,.215,.35,.566,.645,.72,0],[-1.3,.2,.06,.27,.175,.27,.39,.555,.625,0],[-1.7,.135,.06,.2,.145,.22,.25,.45,.505,0],[-2.05,.1,.09,.12,.15,.2,.15,.36,.405,0],[-2.32,.07,.14,.06,.17,.22,.085,.29,.325,0]],Ur=sa[0][0],al=sa[sa.length-1][0],Ef=["m","b","u","lo","hi","p","s","top","ck"],Cu=(()=>{const i=[...sa].reverse(),e=i.map(n=>n[0]),t=Ef.map((n,s)=>kx(e,i.map(r=>r[s+1])));return n=>{const s={};return Ef.forEach((r,a)=>s[r]=t[a](n)),s}})();function bf(i){const e=Cu(i),{m:t,b:n,lo:s,hi:r,s:a,top:o}=e,l=Math.max(e.p,t),c=Math.min(e.u,l),h=bs(e.ck,0,1),f=bs((l-t)/.12,0,1);return[[0,n],[c*.55,n],[c,n+.008],[c+(l-c)*.55,s-(s-n)*.38],[l-.016*f,s],[l,s+(r-s)*.5],[l-.022*f,r],[l-(l-t)*.42,r+(a-r)*.38],[t,a-.012],[xs(t*.86,.268,h),xs(a+(o-a)*.42,a+.006,h)],[xs(t*.55,.245,h),xs(a+(o-a)*.76,a-.004,h)],[xs(t*.25,.232,h),xs(o-.004,.36,h)],[0,xs(o,.36,h)]]}const Pu=i=>{const e=i*i,t=e*i;return[(-t+2*e-i)/2,(3*t-5*e+2)/2,(-3*t+4*e+i)/2,(t-e)/2]},Hx=i=>{const e=i*i;return[(-3*e+4*i-1)/2,(9*e-10*i)/2,(-9*e+8*i+1)/2,(3*e-2*i)/2]},Gx=(i,e)=>e<0?[-i[-e][0],i[-e][1]]:e>12?[-i[24-e][0],i[24-e][1]]:i[e],Tf=i=>{const e=Math.min(11,Math.floor(i)),t=i-e;return{i:e,w:Pu(t),d:Hx(t)}},wf=(i,e,t)=>{let n=0,s=0,r=0,a=0;for(let l=0;l<4;l++){const c=Gx(i,e.i-1+l);n+=e.w[l]*c[0],s+=e.w[l]*c[1],r+=e.d[l]*c[0],a+=e.d[l]*c[1]}const o=Math.hypot(r,a)||1;return t[0]=n,t[1]=s,t[2]=a/o,t[3]=-r/o,t};function Vx({makeCanvas:i,toTexture:e,font:t,lite:n=!1}){const s=new tn,r=new tn;s.add(r);const a=[],o=(j,w=.42)=>new ri({color:j,roughness:w,metalness:0,clearcoat:1,clearcoatRoughness:.05}),l=o(vs),c=o(rl,.38),h=16,f=256,p=(j,w)=>(j+w&3)<2,d=(()=>{const[j,w]=i(f,f);w.lineWidth=1;for(let Le=0;Le<f/h;Le++)for(let Te=0;Te<f/h;Te++){const $e=Te*h,ie=Le*h,Se=p(Te,Le),N=Se?w.createLinearGradient($e,ie,$e,ie+h):w.createLinearGradient($e,ie,$e+h,ie);N.addColorStop(0,"#07080a"),N.addColorStop(.5,Se?"#22252b":"#1b1e23"),N.addColorStop(1,"#07080a"),w.fillStyle=N,w.fillRect($e,ie,h,h),w.strokeStyle="rgba(255, 255, 255, 0.035)";for(let Ce=3;Ce<h;Ce+=4)w.beginPath(),Se?(w.moveTo($e,ie+Ce+.5),w.lineTo($e+h,ie+Ce+.5)):(w.moveTo($e+Ce+.5,ie),w.lineTo($e+Ce+.5,ie+h)),w.stroke()}const le=e(j);return le.repeat.set(12,12),le})(),g=new ri({color:"#ffffff",map:d,roughness:.36,metalness:.15,clearcoat:1,clearcoatRoughness:.08}),b=new nn({color:"#07080a",roughness:.7});new nn({color:"#9aa1a8",roughness:.25,metalness:.95});const u=(j,w,le=0,Le=0,Te=0,$e=r)=>{const ie=new On(j,w);return ie.position.set(le,Le,Te),ie.castShadow=!0,ie.receiveShadow=!0,$e.add(ie),ie},m=new tn;s.add(m);const M=(j,w,le=.024,Le=.008,Te=g,$e=m)=>{const ie=new U(...j),Se=new U(...w),N=new Fn(1,1,1,10).scale(Le,ie.distanceTo(Se),le);N.applyQuaternion(new yi().setFromUnitVectors(zx,Se.clone().sub(ie).normalize()));const Ce=u(N,Te,0,0,0,$e);return Ce.position.copy(ie).add(Se).multiplyScalar(.5),Ce},A=(j,w,{x:le=0,e:Le=.55,segs:Te=n?20:32,colorAt:$e=null}={})=>{const ie=[];for(let xe=0;xe<j.length-1;xe++){const W=j[Math.max(0,xe-1)],$=j[xe],Ne=j[xe+1],we=j[Math.min(j.length-1,xe+2)];for(let E=0;E<4;E++){const v=Pu(E/4);ie.push($.map((V,k)=>v[0]*W[k]+v[1]*$[k]+v[2]*Ne[k]+v[3]*we[k]))}}ie.push(j[j.length-1]);const Se=[],N=[];ie.forEach(([xe,W,$,Ne])=>{const we=($+Ne)/2,E=Math.max(.003,(Ne-$)/2);for(let v=0;v<=Te;v++){const V=-Math.PI/2+v/Te*Math.PI*2,k=Math.cos(V),pe=Math.sin(V);Se.push(le+Math.sign(k)*Math.abs(k)**Le*Math.max(.003,W),we+Math.sign(pe)*Math.abs(pe)**Le*E,xe)}});const Ce=Te+1;for(let xe=0;xe<ie.length-1;xe++)for(let W=0;W<Te;W++){const $=xe*Ce+W;N.push($,$+Ce,$+1,$+1,$+Ce,$+Ce+1)}for(const[xe,W]of[[0,!1],[ie.length-1,!0]]){const[$,,Ne,we]=ie[xe],E=Se.length/3;Se.push(le,(Ne+we)/2,$);for(let v=0;v<Te;v++)N.push(...W?[E,xe*Ce+v+1,xe*Ce+v]:[E,xe*Ce+v,xe*Ce+v+1])}const ze=new En;if(ze.setAttribute("position",new Ot(Se,3)),$e){const xe=[],W=new gt;for(let $=0;$<Se.length;$+=3)W.set($e(Se[$+1],Se[$+2])),xe.push(W.r,W.g,W.b);ze.setAttribute("color",new Ot(xe,3))}return ze.setIndex(N),ze.computeVertexNormals(),u(ze,w)},y=n?1024:1536,P=n?512:768,[R,_]=i(y,P),S=e(R,{repeat:!1});S.anisotropy=8;const D=(j,w,le,{size:Le,italic:Te=!0,stroke:$e=null})=>{const[ie,Se]=i(w,le);return Se.font=`${Te?"italic ":""}800 ${Le}px ${t}`,Se.textAlign="center",Se.textBaseline="middle",$e&&(Se.lineJoin="round",Se.lineWidth=Le*.12,Se.strokeStyle=$e,Se.strokeText(j,w/2,le/2+Le*.04)),Se.fillStyle="#ffffff",Se.fillText(j,w/2,le/2+Le*.04),{w,h:le,data:Se.getImageData(0,0,w,le).data}},C=(j,w,le)=>{const[Le,Te]=i(j,w);return le(Te,j,w),{w:j,h:w,data:Te.getImageData(0,0,j,w).data}},O=(j,w,le)=>{if(w<0||w>=1||le<0||le>=1)return-1;const Le=(Math.floor(le*j.h)*j.w+Math.floor(w*j.w))*4;return j.data[Le+3]?Le:-1},H=j=>[parseInt(j.slice(1,3),16),parseInt(j.slice(3,5),16),parseInt(j.slice(5,7),16)],X=H(vs),I=H(vf),Y=H(Bx),q=H(Gi),ne=H(nr),Ie=H(xf),ee=[20,22,26],ve=[6,7,9],Ee=[28,30,34],Ge=(j,w,le)=>[j[0]+(w[0]-j[0])*le,j[1]+(w[1]-j[1])*le,j[2]+(w[2]-j[2])*le],Ze=()=>{const j=D("77",256,160,{size:136,stroke:Gi}),w=D("HOPE77",640,112,{size:92,italic:!1}),le=C(512,192,(xe,W,$)=>fr(xe,W/2,$/2,92,Gi,t,{sub:"RACING",subColor:"#ffffff",outline:"#ffffff"})),Le=C(512,112,(xe,W,$)=>fr(xe,W/2,$/2,74,Gi,t,{outline:"#ffffff"})),Te=C(256,256,(xe,W,$)=>{xe.fillStyle=Gi,xe.beginPath(),xe.arc(W/2,$/2,W/2-2,0,Math.PI*2),xe.fill(),xe.fillStyle="#ffffff",xe.beginPath(),xe.arc(W/2,$/2,W/2-16,0,Math.PI*2),xe.fill(),xe.fillStyle=vf,xe.font=`italic 800 ${W*.5}px ${t}`,xe.textAlign="center",xe.textBaseline="middle",xe.fillText("77",W/2-4,$/2+W*.03)}),$e=C(128,112,(xe,W,$)=>{const Ne=we=>{xe.beginPath(),xe.moveTo(W/2,4+we*1.6),xe.lineTo(W-4-we*1.4,$-4-we*.7),xe.lineTo(4+we*1.4,$-4-we*.7),xe.closePath(),xe.fill()};xe.lineJoin="round",xe.fillStyle="#111215",Ne(0),xe.fillStyle=nr,Ne(8),xe.fillStyle="#111215",xe.beginPath(),[[68,36],[52,66],[63,66],[56,92],[78,58],[66,58],[74,36]].forEach(([we,E],v)=>v?xe.lineTo(we,E):xe.moveTo(we,E)),xe.closePath(),xe.fill()}),ie=_.createImageData(y,P),Se=ie.data,N=[];for(let xe=0;xe<P;xe++){const W=1-(xe+.5)/P,$=W<.5?1:-1,Ne=$>0?W*24:(1-W)*24;N.push({side:$,t:Ne,pw:Tf(Ne)})}const Ce=[0,0,0,0];let ze=7;for(let xe=0;xe<y;xe++){const W=Ur-(xe+.5)/y*(Ur-al),$=bf(W),Ne=bs(Cu(W).ck,0,1);for(let we=0;we<P;we++){const{side:E,t:v,pw:V}=N[we];wf($,V,Ce);const k=Ce[1],pe=Ce[2],Fe=Ce[3];let J=Ge(I,X,kn(-.55,.2,Fe));if(J=Ge(J,Y,kn(.45,.95,Fe)*.8),v>2.6&&W>2.16){const Be=kn(.05,.45,Fe)*kn(2.16,2.3,W),Ke=W>2.84?q:W>2.5?Ge(Ie,q,kn(2.7,2.84,W)):Ge(ne,Ie,kn(2.32,2.6,W));J=Ge(J,Ke,W>2.86?1:Be)}v<2.4&&(J=ee),W<.803&&W>.742&&v>3.6&&v<7.4&&(J=ve),Ne>.5&&(v>10.55?J=ve:v>9.9&&(J=Ee));let he=J[0],me=J[1],ke=J[2],B=-1,_e=null;if(Fe>.5&&W<2.1&&W>1.92?(_e=Te,B=O(Te,(.09+E*Ce[0])/.18,(W-1.92)/.18)):pe>.3&&W<-.62&&W>-1.34&&v>6.3?(_e=le,B=O(le,E>0?(-.62-W)/.72:(W+1.34)/.72,(.65-k)/.27)):pe>.3&&W<-1.46&&W>-1.76&&v>6?(_e=j,B=O(j,E>0?(-1.46-W)/.3:(W+1.76)/.3,(.45-k)/.13)):pe>.5&&W<2.62&&W>2.22&&v>3?(_e=Le,B=O(Le,E>0?(2.62-W)/.4:(W-2.22)/.4,(.27-k)/.09)):pe>.55&&W<.68&&W>.56&&k>.42&&k<.53?(_e=$e,B=O($e,E>0?(.68-W)/.12:(W-.56)/.12,(.53-k)/.11)):pe>.55&&W<.5&&W>-.5&&(_e=w,B=O(w,E>0?(.5-W)/1:(W+.5)/1,(.525-k)/.175)),B>=0){const Be=_e.data[B+3]/255;he+=(_e.data[B]-he)*Be,me+=(_e.data[B+1]-me)*Be,ke+=(_e.data[B+2]-ke)*Be}(Math.abs(W-1)<.003||Math.abs(W+.64)<.003&&v>6||Math.abs(W+1.52)<.003&&v>5)&&(he*=.55,me*=.55,ke*=.55),ze=ze*16807%2147483647;const ge=1+(ze/2147483647-.5)*.015,qe=(we*y+xe)*4;Se[qe]=bs(he*ge,0,255),Se[qe+1]=bs(me*ge,0,255),Se[qe+2]=bs(ke*ge,0,255),Se[qe+3]=255}}_.putImageData(ie,0,0),S.needsUpdate=!0};Ze();{const j=n?.07:.035,w=new Set(sa.map($=>$[0]));for(let $=Ur;$>al;$-=j)w.add(Math.round($*1e4)/1e4);const le=[...w].sort(($,Ne)=>Ne-$),Le=n?3:4,Te=[];for(let $=0;$<=12*Le;$++)Te.push([1,$/Le]);for(let $=12*Le-1;$>=0;$--)Te.push([-1,$/Le]);const $e=Te.map(([,$])=>Tf($)),ie=[],Se=[],N=[],Ce=[0,0,0,0];le.forEach($=>{const Ne=bf($);Te.forEach(([we,E],v)=>{wf(Ne,$e[v],Ce),ie.push(we*Ce[0],Ce[1],$),Se.push((Ur-$)/(Ur-al),we>0?E/24:1-E/24)})});const ze=Te.length;for(let $=0;$<le.length-1;$++)for(let Ne=0;Ne<ze-1;Ne++){const we=$*ze+Ne,E=we+ze;N.push(we,E,we+1,we+1,E,E+1)}for(const[$,Ne]of[[0,!0],[le.length-1,!1]]){const we=ie.length/3;let E=0,v=0;for(let k=0;k<ze;k++){const pe=($*ze+k)*3;ie.push(ie[pe],ie[pe+1],ie[pe+2]),Se.push(Se[($*ze+k)*2],.25),E+=ie[pe],v+=ie[pe+1]}const V=ie.length/3;ie.push(E/ze,v/ze,le[$]),Se.push(Ne?0:1,.25);for(let k=0;k<ze-1;k++)N.push(...Ne?[V,we+k+1,we+k]:[V,we+k,we+k+1])}const xe=new En;xe.setAttribute("position",new Ot(ie,3)),xe.setAttribute("uv",new Ot(Se,2)),xe.setIndex(N),xe.computeVertexNormals();const W=o("#ffffff");W.map=S,u(xe,W)}{const j=o("#ffffff");j.vertexColors=!0;const w=new gt(vs),le=new gt(xf),Le=new gt(nr),Te=new gt;A([[-.31,.105,.66,.92],[-.42,.13,.66,.965],[-.62,.125,.66,.95],[-.95,.1,.64,.86],[-1.35,.06,.58,.7],[-1.75,.025,.47,.52]],j,{colorAt:(ie,Se)=>{const N=kn(-1.2,-.8,Se);return Te.copy(w).lerp(le,kn(.74,.8,ie)*N),Te.lerp(Le,kn(.8,.88,ie)*N)}}),u(new Zi(1,28).scale(.072,.1,1),b,0,.805,-.306),u(new dn(.075,.04,.16),b,0,.99,-.47)}{const j=new sr([new Ae(.95,.85),new Ae(2.12,.6),new Ae(2.12,.38),new Ae(1.1,.66)]),w=new Ss(j,{depth:.008,bevelEnabled:!1}).rotateY(Math.PI/2);u(w,l,-.004,0,0)}let fe,We;A([[-2.22,.08,.17,.33],[-2.42,.066,.19,.315],[-2.6,.052,.215,.3]],g),fe=new nn({color:"#2a0606",emissive:"#ff2020",emissiveIntensity:0}),u(new dn(.085,.045,.012),fe,0,.258,-2.605).castShadow=!1,We=new nn({color:"#2b2622",roughness:.35,metalness:.8,emissive:"#ff6a1a",emissiveIntensity:0}),We.side=ei,u(new Fn(.05,.056,.2,24,1,!0).rotateX(Math.PI/2),We,0,.375,-2.36),u(new Zi(.048,20),b,0,.375,-2.3).rotation.y=Math.PI;{const j=[[.12,1.38],[.5,1.36],[.74,1.18],[.86,.9],[.92,.6],[.92,-1.26],[.8,-1.36],[.58,-1.46],[.54,-2.05]],w=[...j,...[...j].reverse().map(([ie,Se])=>[-ie,Se])],le=new sr(w.map(([ie,Se])=>new Ae(ie,Se))),Le=new Ss(le,{depth:.025,bevelEnabled:!1,curveSegments:1}).rotateX(Math.PI/2),Te=Le.attributes.position;for(let ie=0;ie<Te.count;ie++){const Se=Te.getZ(ie);Se>.7&&Te.setY(ie,Te.getY(ie)+kn(.7,1.38,Se)*.085)}Le.computeVertexNormals();const $e=new ri({color:"#ffffff",map:d,roughness:.55,metalness:.1,clearcoat:.25,clearcoatRoughness:.5});$e.color.setScalar(.55),u(Le,$e,0,.06,0);for(const ie of[-1,1])u(new dn(.05,.005,1.7),$e,ie*.9,.08,-.33).rotation.z=ie*.45,u(new dn(.005,.03,1.86),$e,ie*.922,.05,-.33);u(new dn(1,.012,.56),g,0,.15,-1.86).rotation.x=-.42;for(const ie of[-.42,-.21,0,.21,.42])u(new dn(.006,.2,.5),g,ie,.14,-1.86).rotation.x=-.42}const rt=(()=>{const[j,w]=i(512,112);return fr(w,256,58,80,"#ffffff",t),e(j,{repeat:!1})})(),lt=new nn({map:rt,transparent:!0,roughness:.5,depthWrite:!1}),Ve=(j,w,le,Le,Te)=>{const $e=u(new zt(Te,Te*.21875),lt,j*w,le,Le);return $e.rotation.y=j*Math.PI/2,$e.castShadow=!1,$e},ct=[[1,.003],[.75,.024],[.5,.044],[.27,.058],[.11,.052],[.035,.034],[0,.008],[.02,-.014],[.1,-.024],[.3,-.028],[.6,-.02],[1,-.003]],At=(j,w)=>{const le=ct.length,Le=[],Te=[],$e=[],ie=new gt,Se=[];for(let Ce=0;Ce<=j;Ce++){const ze=w(Ce/j),xe=Math.cos(ze.pitch),W=Math.sin(ze.pitch),$=Math.cos(ze.roll||0),we=Math.sin(ze.roll||0),E=xe*$,v=W*$;ie.set(ze.color);let V=0,k=0,pe=0;for(const[Fe,J]of ct){const he=ze.x+we*J*ze.chord,me=ze.y+W*Fe*ze.chord+E*J*ze.chord,ke=ze.z-xe*Fe*ze.chord+v*J*ze.chord;Le.push(he,me,ke),Te.push(ie.r,ie.g,ie.b),V+=he,k+=me,pe+=ke}(Ce===0||Ce===j)&&Se.push([Ce,V/le,k/le,pe/le,ie.r,ie.g,ie.b])}for(let Ce=0;Ce<j;Ce++)for(let ze=0;ze<le;ze++){const xe=Ce*le+ze,W=Ce*le+(ze+1)%le,$=xe+le,Ne=W+le;$e.push(xe,$,W,W,$,Ne)}for(const[Ce,ze,xe,W,$,Ne,we]of Se){const E=Le.length/3;Le.push(ze,xe,W),Te.push($,Ne,we);for(let v=0;v<le;v++)$e.push(E,Ce*le+v,Ce*le+(v+1)%le)}const N=new En;return N.setAttribute("position",new Ot(Le,3)),N.setAttribute("color",new Ot(Te,3)),N.setIndex($e),N.computeVertexNormals(),u(N,mt)},mt=new ri({color:"#ffffff",vertexColors:!0,roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06,side:ei}),Mt=r.children.length;{const j=Le=>({z:2.99-.05*(Le/.985)**2,y:.07+.014*kn(.3,.985,Le),chord:.3-.04*(Le/.985),pitch:.06+.1*kn(.25,.985,Le)});At(n?32:56,Le=>{const Te=-.985+1.97*Le;return{x:Te,...j(Math.abs(Te)),color:vs}});const w=[.16,.13,.11],le=[.22,.38,.52];for(const Le of[-1,1]){for(let ie=0;ie<3;ie++)At(n?20:36,Se=>{const N=.085+.89*Se;let Ce=j(N);for(let W=0;W<=ie;W++){const $=le[W]+.08*kn(.5,.97,N);Ce={z:Ce.z-Ce.chord*Math.cos(Ce.pitch)*.86,y:Ce.y+Ce.chord*Math.sin(Ce.pitch)*.86+.016,chord:w[W]*(1-.12*kn(.6,.97,N)),pitch:$}}const ze=kn(.45,.97,N)**1.5*(.02+.012*ie),xe=ie===0||N>.9?vs:Gi;return{x:Le*N,...Ce,y:Ce.y+ze,color:xe}});const Te=new sr;Te.moveTo(-2.98,.05),Te.lineTo(-2.42,.05),Te.quadraticCurveTo(-2.38,.2,-2.46,.3),Te.quadraticCurveTo(-2.72,.34,-2.88,.27),Te.quadraticCurveTo(-3,.2,-2.98,.05);const $e=new Ss(Te,{depth:.008,bevelEnabled:!1,curveSegments:12}).rotateY(Math.PI/2);u($e,l,Le*.985-.004,0,0),Ve(Le,.985+.006,.17,2.7,.3)}}const Tt=r.children.slice(Mt);{const j=(ie,Se,N,Ce,ze)=>{const xe=Math.abs(ie),W=Math.sign(ie)||1;if(xe<=.8){const Ne=ie/.8*Se;return{x:Ne,y:Ce+ze*(Ne/Se)**2,roll:0}}const $=(xe-.8)/.2*(Math.PI/2);return{x:W*(Se+N*Math.sin($)),y:Ce+ze-N*(1-Math.cos($)),roll:W*$}};At(n?32:56,ie=>{const Se=-1+2*ie;return{...j(Se,.43,.09,.8,.035),z:-2.24,chord:.3,pitch:.22,color:Math.abs(Se)>.82?vs:rl}}),At(n?32:56,ie=>{const Se=-1+2*ie;return{...j(Se,.45,.07,.875,.03),z:-2.5,chord:.2,pitch:.78,color:Math.abs(Se)>.86?vs:rl}});const w=new sr;w.moveTo(2.26,.4),w.lineTo(2.25,.75),w.quadraticCurveTo(2.45,.78,2.68,.82),w.lineTo(2.68,.6),w.quadraticCurveTo(2.62,.44,2.44,.38);const le=new Ss(w,{depth:.008,bevelEnabled:!1,curveSegments:10}).rotateY(Math.PI/2),Le=new sr;Le.moveTo(2.25,.69),Le.lineTo(2.25,.75),Le.quadraticCurveTo(2.45,.78,2.68,.82),Le.lineTo(2.68,.76),Le.quadraticCurveTo(2.45,.72,2.25,.69);const Te=new Ss(Le,{depth:.01,bevelEnabled:!1,curveSegments:10}).rotateY(Math.PI/2),$e=o(Gi,.5);for(const ie of[-1,1])u(le,l,ie*.52-.004,0,0),u(Te,$e,ie*.52-.005,0,0),Ve(ie,.52+.007,.57,-2.47,.36);u(new dn(.014,.4,.16),g,0,.62,-2.4),u(new dn(.05,.06,.1),b,0,.93,-2.47)}{const j=new ea([[.3,.665,-.31],[.31,.8,-.19],[.25,.868,.04],[0,.885,.22],[-.25,.868,.04],[-.31,.8,-.19],[-.3,.665,-.31]].map(le=>new U(...le)));u(new gr(j,64,.03,12),c);const w=new ea([[0,.885,.22],[0,.79,.38],[0,.66,.56]].map(le=>new U(...le)));u(new gr(w,16,.03,12),c)}let K,Ye;{const j=new nn({color:"#15171c",roughness:.9});u(new dn(.34,.05,.5),j,0,.39,-.08),u(new dn(.34,.3,.05),j,0,.52,-.3).rotation.x=-.25;for(const w of[-.2,.2])u(new dn(.07,.1,.26),j,w,.66,-.2);K=new tn,K.position.set(0,.6,.38),K.rotation.x=-.35,r.add(K),u(new dn(.27,.12,.03),g,0,0,0,K);for(const w of[-.145,.145])u(new Fn(.026,.026,.12,10),j,w,0,0,K);Ye=new nn({color:"#050608",emissive:"#4cc2ff",emissiveIntensity:.25}),u(new zt(.075,.042),Ye,0,.015,.017,K).castShadow=!1;for(const w of[-.08,.08])u(new Fn(.008,.008,.01,10).rotateX(Math.PI/2),o(w>0?Gi:nr),w,-.035,.018,K)}{const j=new nn({color:"#8f989f",roughness:.05,metalness:1});for(const w of[-1,1]){const le=w*.56;A([[.63,.015,.695,.712],[.61,.072,.668,.738],[.565,.078,.662,.742],[.54,.074,.664,.738]],l,{x:le,segs:20}),u(new zt(.135,.066),j,le,.702,.537).rotation.y=Math.PI,u(new dn(.01,.09,.05),g,le,.62,.575)}}{const j=ie=>{const Se=ie/2;return[[.2286,-Se+.03],[.236,-Se+.008],[.262,-Se-.002],[.287,-Se-.006],[.302,-Se-.006],[.33,-Se-.002],[.349,-Se+.012],[.358,-Se+.03],[.36,-Se+.06],[.36,Se-.06],[.358,Se-.03],[.349,Se-.012],[.33,Se+.002],[.302,Se+.006],[.287,Se+.006],[.262,Se+.002],[.236,Se-.008],[.2286,Se-.03]].map(([N,Ce])=>new Ae(N,Ce))},w=(()=>{const[N,Ce]=i(1024,136);Ce.fillStyle="#17181b",Ce.fillRect(0,0,1024,136);let ze=4077;const xe=()=>((ze=ze*16807%2147483647)-1)/2147483646,W=Ce.getImageData(0,0,1024,136);for(let Ne=0;Ne<136;Ne++){const we=Ne>=64&&Ne<72;let E=0;for(let v=0;v<1024;v++){we&&v%6===0&&(E=xe());const V=we?27+E*10+xe()*3:21+xe()*5,k=(Ne*1024+v)*4;W.data[k]=V,W.data[k+1]=V+1,W.data[k+2]=V+3}}Ce.putImageData(W,0,0);for(let Ne=0;Ne<90;Ne++){Ce.fillStyle=`rgba(8,8,9,${.5+xe()*.4})`;const we=136-9*8+(xe()<.5?xe()*1.5:6.5+xe()*1.5);Ce.fillRect(xe()*1024,we,2+xe()*5,1)}Ce.font=`700 7px ${t}`,Ce.textBaseline="middle",Ce.fillStyle="#2b2d32";for(const Ne of[92,44])for(const we of[.08,.42,.58,.92])Ce.save(),Ce.translate(we*1024,Ne),Ne<68&&Ce.rotate(Math.PI),Ce.scale(1.8,1),Ce.textAlign="center",Ce.fillText('18" · RACING · RADIAL',0,0),Ce.restore();for(const Ne of[3,13]){const we=136-(Ne+1)*8;Ce.fillStyle=nr;for(const[E,v]of[[.02,.14],[.32,.64],[.82,.98]])Ce.fillRect(E*1024,we+1,(v-E)*1024,6)}Ce.font=`800 17px ${t}`,Ce.textAlign="center",Ce.textBaseline="middle",Ce.fillStyle=nr;for(const Ne of[.23,.73])for(const[we,E]of[[118,0],[18,Math.PI]])Ce.save(),Ce.translate(Ne*1024,we),Ce.rotate(E),Ce.scale(1.6,1),Ce.fillText("MEDIUM",0,1),Ce.restore();const $=e(N,{repeat:!1});return new nn({color:"#ffffff",map:$,roughness:.82})})(),le=new ri({color:"#111317",roughness:.35,metalness:.3,clearcoat:.7,clearcoatRoughness:.25}),Le=new nn({color:"#30333a",roughness:.35,metalness:.85}),Te=o(Gi,.35),$e=(ie,Se,N,Ce)=>{const ze=Math.sign(ie),xe=new tn;xe.position.set(ie,.36,Se);const W=new tn;return u(new ra(j(N),n?40:72).rotateZ(Math.PI/2),w,0,0,0,W),u(new Zi(.226,48),le,ze*(N/2-.022),0,0,W).rotation.y=ze*Math.PI/2,u(new Es(.226,.009,8,48),Le,ze*(N/2-.024),0,0,W).rotation.y=Math.PI/2,u(new Fn(.03,.03,.04,6).rotateZ(Math.PI/2),Te,ze*(N/2-.008),0,0,W),u(new Zi(.226,32),b,-ze*(N/2-.03),0,0,W).rotation.y=-ze*Math.PI/2,u(new Fn(.2,.2,.1,24).rotateZ(Math.PI/2),g,-ze*(N/2-.02),0,0,xe),xe.add(W),s.add(xe),a.push(W),xe};for(const ie of[-1,1])$e(ie*.76,jn,.28),$e(ie*.736,-jn,.375),M([ie*.64,.5,1.8],[ie*.12,.38,2.05]),M([ie*.64,.5,1.8],[ie*.17,.44,1.55]),M([ie*.65,.2,1.8],[ie*.12,.17,2.1]),M([ie*.65,.2,1.8],[ie*.15,.16,1.5]),M([ie*.62,.46,1.84],[ie*.14,.2,1.62],.016,.016),M([ie*.63,.34,1.7],[ie*.14,.31,1.66],.014,.01),M([ie*.56,.55,-1.8],[ie*.12,.42,-1.55]),M([ie*.56,.55,-1.8],[ie*.12,.4,-2.05]),M([ie*.56,.17,-1.8],[ie*.12,.13,-1.5]),M([ie*.56,.17,-1.8],[ie*.1,.13,-2]),M([ie*.56,.2,-1.75],[ie*.1,.45,-1.65],.016,.016),M([ie*.56,.3,-2],[ie*.1,.3,-2.05],.014,.01)}return r.scale.set(Mf,1,Sf),m.scale.set(Mf,1,Sf),{car:s,body:r,wheels:a,rainLight:fe,exhaust:We,wheel:K,wheelScreen:Ye,repaint:Ze,frontWing:Tt}}const Af=new U(0,1,0),ol="#3d7bff",_i="#1c2646",Vi="#d22a33",ir="#f2c230",Ht='"Pretendard Variable", Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif',Wx=new U(-.16,.72,.68).normalize(),Rf="#0b0f17",He=7.5,Bt=16,It=5.2,_t=-6.5,Cf=i=>`/hope77.io/garage/${i}`,Hn=Ts.clamp,Wi=Ts.smoothstep,Ms=Ts.damp,Ja=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function si(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Qt(i,e,t){const n=document.createElement("canvas");return n.width=i,n.height=e,[n,n.getContext("2d",t)]}function Pf(i,e,t,n=2){const s=String(e).split(/\s+/),r=[];let a="";for(const o of s){const l=a?`${a} ${o}`:o;i.measureText(l).width<=t||!a?a=l:(r.push(a),a=o)}if(a&&r.push(a),r.length>n){r.length=n;let o=r[n-1];for(;o.length>1&&i.measureText(`${o}…`).width>t;)o=o.slice(0,-1);r[n-1]=`${o}…`}return r}const Lu=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,Xx={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new Ae(1,1)}},vertexShader:Lu,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 d = vUv - 0.5;
      vec2 off = d * dot(d, d) * 0.007;
      vec3 col = vec3(texture2D(tDiffuse, vUv - off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + off).b);
      col = max(col - 0.02, 0.0) / 0.98;
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.45);
      col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.12);
      col *= 1.0 - 0.3 * smoothstep(0.35, 0.9, length(d * vec2(1.0, 0.8)));
      // sensor noise at a night shoot's ISO: plainest in the shadows, nearly gone in the highlights
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float n = hash(vUv * uRes + fract(uTime * 7.31) * 113.0) - 0.5;
      col += n * mix(0.034, 0.01, smoothstep(0.05, 0.7, lum));
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`},Yx={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uRes:{value:new Ae(1,1)},uNear:{value:.05},uFar:{value:2e3},uFocus:{value:10},uK:{value:0},uMax:{value:10}},vertexShader:Lu,fragmentShader:`
    #include <packing>
    uniform sampler2D tDiffuse; uniform sampler2D tDepth;
    uniform vec2 uRes; uniform float uNear; uniform float uFar; uniform float uFocus; uniform float uK; uniform float uMax;
    varying vec2 vUv;
    float dist(vec2 uv) { return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
    float coc(float z) { return min(uMax, uK * abs(z - uFocus) / (z * uFocus)); }
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      float zc = dist(vUv);
      float rc = coc(zc);
      vec3 col = base.rgb;
      float tot = 1.0;
      float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
      for (int i = 0; i < 28; i++) {
        float fi = float(i) + 0.5;
        float r = uMax * sqrt(fi / 28.0);
        float a = fi * 2.39996323 + spin;
        vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes;
        float sz = dist(uv);
        float sr = coc(sz);
        if (sz > zc) sr = min(sr, rc * 2.0);
        float m = smoothstep(r - 0.5, r + 0.5, sr);
        col += mix(col / tot, texture2D(tDiffuse, uv).rgb, m);
        tot += 1.0;
      }
      gl_FragColor = vec4(col / tot, base.a);
    }`},qx=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }`,Zx=`
  uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; uniform float uTime;
  varying vec3 vDir;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) { float a = 0.5; float s = 0.0; for (int k = 0; k < 5; k++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.4));
    // the floodlights and the city around the circuit light the haze low over the horizon
    col += uGlow * exp(-max(h, 0.0) * 9.0);
    if (h > 0.0) {
      vec2 p = d.xz / (h + 0.08) * 0.85 + vec2(uTime * 0.004, uTime * 0.0016);
      float n = fbm(p);
      float cov = smoothstep(0.5, 0.78, n) * smoothstep(0.0, 0.2, h);
      vec3 cloud = uHorizon * 1.3 + uGlow * (0.35 + 0.9 * exp(-h * 4.0)) * (0.7 + 0.6 * n);
      col = mix(col, cloud, cov * 0.75);
    }
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,$x=`
  varying float vT;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vT = -position.y;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`,Kx=`
  uniform vec3 uColor; uniform float uLevel;
  varying float vT;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float face = pow(abs(dot(normalize(vN), normalize(vV))), 1.5);
    float along = smoothstep(0.0, 0.08, vT) * pow(1.0 - clamp(vT, 0.0, 1.0), 1.7);
    gl_FragColor = vec4(uColor * (face * along * uLevel), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Qx({container:i,projects:e=[],career:t=[],certs:n=[],reducedMotion:s=!1,intro:r=!0,lang:a="ko",callbacks:o={}}){var _a,nh,ih;const l=si(77),h=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<600,f=[];let p=a;const d=!h,g=new lx({antialias:!d&&window.devicePixelRatio<2,powerPreference:"high-performance"});g.setPixelRatio(Math.min(window.devicePixelRatio,d?1.5:1.75)),g.outputColorSpace=qn,g.toneMapping=uo,g.toneMappingExposure=.92,g.shadowMap.enabled=!0,g.shadowMap.type=kr,g.setClearColor(Rf,1),g.domElement.className="cw-gl",i.appendChild(g.domElement);const b=Math.min(8,g.capabilities.getMaxAnisotropy()),u=new ip;u.fog=new _c(Rf,.012);const m=new ai(38,1,.05,2e3);let M=null,A=null,y=null,P=null,R=null;const _=.5;if(d){const x=new Cn(1,1,{type:mn,samples:4});M=new Rx(g,x),M.addPass(new Cx(u,m)),P=new Ai(u,m,1,1),P.updateGtaoMaterial({radius:1,distanceExponent:1.4,thickness:4,scale:2,distanceFallOff:.3,samples:16}),P.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:8,rings:2,samples:16}),P.blendIntensity=.9;const L=P.setSize.bind(P);P.setSize=(z,Z)=>L(Math.max(1,Math.round(z/2)),Math.max(1,Math.round(Z/2))),P._overrideVisibility=function(){u.traverse(z=>{const Z=z.isMesh&&!Array.isArray(z.material)&&z.material.depthWrite===!1;(z.isPoints||z.isLine||z.isLine2||Z)&&z.visible&&(z.visible=!1,this._visibilityCache.push(z))})},M.addPass(P),R=new jl(Yx),R.uniforms.tDepth.value=P.depthTexture,R.uniforms.uNear.value=m.near,R.uniforms.uFar.value=m.far,M.addPass(R),y=new vr(new Ae(256,256),.25,0,2.5),y.compositeMaterial.uniforms.bloomFactors.value=[1,.55,.2,.05,0],M.addPass(y),M.addPass(new Lx),A=new jl(Xx),M.addPass(A)}const S=()=>M?M.render():g.render(u,m),D=(x,{srgb:L=!0,repeat:z=!0}={})=>{const Z=new mp(x);return L&&(Z.colorSpace=qn),z&&(Z.wrapS=Z.wrapT=Ji),Z.anisotropy=b,f.push(Z),Z},C={makeCanvas:Qt,toTexture:D,font:Ht},O={uZenith:{value:new gt("#020409")},uHorizon:{value:new gt("#0d121c")},uGlow:{value:new gt("#2e2c2b")},uTime:{value:0}},H=new On(new ys(900,32,16),new pn({uniforms:O,vertexShader:qx,fragmentShader:Zx,side:Wn,depthWrite:!1,fog:!1}));H.renderOrder=-1,H.frustumCulled=!1,u.add(H);const X=new c0("#dde6ff",1.2);X.castShadow=!0,X.shadow.mapSize.set(h?1024:2048,h?1024:2048),X.shadow.bias=-5e-4,X.shadow.normalBias=.03,X.shadow.radius=3;{const x=X.shadow.camera;x.left=-24,x.right=24,x.top=24,x.bottom=-24,x.near=1,x.far=120}X.position.copy(Wx).multiplyScalar(60).add(new U(0,0,4)),X.target.position.set(0,0,4),u.add(X,X.target);const I=h?.55:.3;let Y=I;const q=new a0("#dfe6f2","#3c414a",I);u.add(q);const ne=[-5.2,-2.3,2.3,5.2],Ie=[-2.8,-6.3,-9.8,-13.3],ee=[];(h?[[-3.8,-5],[3.8,-5]]:[[-3.8,-3.2],[3.8,-3.2],[-3.8,-8],[3.8,-8],[-2.6,-12.6],[2.6,-12.6]]).forEach(([x,L])=>{const z=new Ga("#f4f7ff",0,0,1.25,1,2);z.position.set(x,It-.15,L),z.target.position.set(x,0,L),u.add(z,z.target),ee.push(z)});const Ee=h?21:12,Ge=3.4,Ze=new Ga("#fff8f0",0,0,1.05,1,2);Ze.position.set(0,2.84,_t+.3),Ze.target.position.set(0,0,_t),Ze.castShadow=!0,Ze.shadow.mapSize.set(h?1024:2048,h?1024:2048),Ze.shadow.bias=-2e-4,Ze.shadow.normalBias=.02,Ze.shadow.radius=6,Ze.shadow.camera.near=.5,Ze.shadow.camera.far=12,u.add(Ze,Ze.target);const fe=11,We=new Ga("#f2f5ff",0,0,1,1,2);We.position.set(0,It-.3,-.4),We.target.position.set(0,0,5),u.add(We,We.target);const rt=h?200:140;let lt=null;const Ve=[],ct=.1;{const x=new ws(g);new Fx().load(Cf("autoshop_01_1k.hdr"),L=>{if(mt){L.dispose(),x.dispose();return}L.mapping=Qa,lt=x.fromEquirectangular(L).texture,f.push(lt),u.environment=lt,u.environmentIntensity=.4,u.environmentRotation.set(0,1.2,0),Ve.forEach(z=>{z.envMap=lt,z.envMapIntensity=ct,z.envMapRotation.set(0,1.2,0),z.needsUpdate=!0}),L.dispose(),x.dispose(),At=!0},void 0,()=>{x.dispose(),At=!0})}let At=!1,mt=!1;const Mt=(()=>{const[L,z]=Qt(256,256),Z=z.createImageData(256,256);for(let Me=0;Me<256*256;Me++){const Re=200+l()*55;Z.data[Me*4]=Re,Z.data[Me*4+1]=Re,Z.data[Me*4+2]=Re,Z.data[Me*4+3]=255}z.putImageData(Z,0,0);const ue=D(L);return ue.repeat.set(30,30),ue})(),Tt=(x,L,{base:z="#e7e9ec",band:Z=!0}={})=>{const Me=Math.round(x*64),Re=Math.round(L*64),[Pe,se]=Qt(Me,Re);se.fillStyle=z,se.fillRect(0,0,Me,Re);const oe=ye=>Re-ye*64,De=se.createLinearGradient(0,0,0,Re);De.addColorStop(0,"rgba(255,255,255,0.06)"),De.addColorStop(1,"rgba(0,0,0,0.06)"),se.fillStyle=De,se.fillRect(0,0,Me,Re),Z&&(se.fillStyle=_i,se.fillRect(0,oe(1.15),Me,1.15*64),se.fillStyle=Vi,se.fillRect(0,oe(1.2),Me,.035*64),se.fillStyle=_i,se.fillRect(0,oe(4.55),Me,.06*64)),se.fillStyle="#1b1f27",se.fillRect(0,oe(.16),Me,.16*64);for(let ye=0;ye<Me;ye+=1.2*64)se.fillStyle="rgba(0,0,0,0.22)",se.fillRect(Math.round(ye),0,2,Re),se.fillStyle="rgba(255,255,255,0.25)",se.fillRect(Math.round(ye)+2,0,1,Re);return se.fillStyle="rgba(0,0,0,0.16)",se.fillRect(0,oe(2.4),Me,2),D(Pe,{repeat:!1})},K=(x,L=.6,z=0,Z={})=>new nn({color:x,roughness:L,metalness:z,...Z}),Ye=`
    varying vec3 vWearPos;
    uniform float uWear;
    float wearHash(vec3 p) {
      p = fract(p * 0.3183099 + 0.1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float wearNoise(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(wearHash(i), wearHash(i + vec3(1, 0, 0)), f.x), mix(wearHash(i + vec3(0, 1, 0)), wearHash(i + vec3(1, 1, 0)), f.x), f.y),
        mix(mix(wearHash(i + vec3(0, 0, 1)), wearHash(i + vec3(1, 0, 1)), f.x), mix(wearHash(i + vec3(0, 1, 1)), wearHash(i + vec3(1, 1, 1)), f.x), f.y),
        f.z);
    }`,j=(x,L)=>(x.onBeforeCompile=z=>{z.uniforms.uWear={value:L},z.vertexShader=`varying vec3 vWearPos;
${z.vertexShader}`.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wearP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wearP = instanceMatrix * wearP;
        #endif
        vWearPos = (modelMatrix * wearP).xyz;`),z.fragmentShader=`${Ye}
${z.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>
          float wearBig = wearNoise(vWearPos * 0.8);
          float wearFine = wearNoise(vWearPos * 7.0);
          float kick = 1.0 - smoothstep(0.02, 0.5, vWearPos.y);
          diffuseColor.rgb *= 1.0 - uWear * (0.07 * wearBig + 0.03 * wearFine + 0.2 * kick * (0.6 + 0.4 * wearBig));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor = clamp(roughnessFactor + uWear * ((wearBig - 0.5) * 0.22 + (wearFine - 0.5) * 0.08), 0.05, 1.0);`)},x.customProgramCacheKey=()=>"wear",x),w={ceiling:K("#ffffff",.88),steel:K("#8d949c",.42,.75),darkSteel:K("#33383f",.45,.6),alu:K("#c2c7cc",.3,.85),black:K("#0c0d0f",.6),rubber:K("#141518",.9),cabinet:K("#2a2e35",.38,.35),worktop:K("#b8bdc2",.28,.8),red:K("#c3242c",.4,.1),navy:K(_i,.45,.15),yellow:K(ir,.5),white:K("#eef0f3",.45),facade:K("#c8cdd2",.65,.05),asphalt:K("#45484c",.92,0,{map:Mt}),concrete:K("#bfc2c5",.85,0,{map:Mt}),line:K("#e8e8e4",.75),grass:K("#5d7045",.95,0,{map:Mt}),hose:K("#1b1d21",.55),chair:K("#22252b",.7),fabric:K("#2b2f37",.95)};for(const[x,L]of[["ceiling",.5],["steel",.7],["darkSteel",1],["alu",.6],["black",1],["cabinet",1],["worktop",.8],["red",1],["navy",1],["white",1],["chair",.8]])j(w[x],L);Ve.push(w.facade,w.asphalt,w.concrete,w.line,w.grass);const le=new ri({color:"#dfe8ee",roughness:.04,metalness:0,transparent:!0,opacity:.16,depthWrite:!1}),Le=new nn({color:"#ffffff",emissive:"#f4f7ff",emissiveIntensity:0}),Te=new nn({color:"#ffffff",emissive:"#f4f7ff",emissiveIntensity:1.6}),$e=K("#000",.3,0,{emissive:"#4cd964",emissiveIntensity:1.4}),ie=[],Se=new Map;let N=null;const Ce=new Vt,ze=new yi,xe=new Qi,W=new U(1,1,1),$=(x,L,z=0,Z=0,ue=0,{rx:Me=0,ry:Re=0,rz:Pe=0,cast:se=!0,receive:oe=!0}={})=>{let De=x.index?x.toNonIndexed():x.clone();Ce.compose(Ne.set(z,Z,ue),ze.setFromEuler(xe.set(Me,Re,Pe)),W),N&&Ce.premultiply(N),De.applyMatrix4(Ce);for(const tt of Object.keys(De.attributes))["position","normal","uv"].includes(tt)||De.deleteAttribute(tt);De.attributes.normal||De.computeVertexNormals(),De.attributes.uv||De.setAttribute("uv",new Ot(new Float32Array(De.attributes.position.count*2),2)),De.morphAttributes={},De.clearGroups();const ye=`${L.uuid}|${se}|${oe}`;Se.has(ye)||Se.set(ye,{mat:L,cast:se,receive:oe,geos:[]}),Se.get(ye).geos.push(De),x.dispose()},Ne=new U,we=(x,L,z,Z,ue)=>{const Me=N;N=new Vt().compose(new U(x,L,z),new yi().setFromAxisAngle(Af,Z),W),Me&&N.premultiply(Me),ue(),N=Me},E=(x,L,z)=>{const Z=Math.min(.01,Math.min(x,L,z)*.3);return Z<.002?new dn(x,L,z):new ho(x,L,z,h?1:2,Z)},v=(x,L,z,Z)=>new ho(x,L,z,h?1:2,Math.min(Z,Math.min(x,L,z)*.49)),V=(x,L,z,Z=16)=>new Fn(x,L,z,Z),k=(x,L,z,Z,ue,Me,Re,Pe)=>$(E(x,L,z),Z,ue,Me+L/2,Re,Pe),pe=(x=.55)=>{$(v(.48,.08,.46,.035),w.chair,0,.5,0),$(v(.44,x,.07,.03),w.chair,0,.58+x/2,-.23,{rx:-.12}),$(E(.06,.14,.05),w.black,0,.6,-.2);for(const L of[-1,1])$(E(.03,.18,.03),w.black,L*.25,.6,-.02),$(v(.06,.03,.24,.012),w.black,L*.25,.7,0);$(V(.03,.03,.2,10),w.black,0,.36,0),$(V(.022,.022,.12,10),w.steel,0,.21,0);for(let L=0;L<5;L++){const z=L/5*Math.PI*2+.3;$(v(.3,.035,.045,.012),w.black,Math.cos(z)*.15,.09,Math.sin(z)*.15,{ry:-z}),$(V(.025,.025,.03,10),w.black,Math.cos(z)*.29,.025,Math.sin(z)*.29,{rx:Math.PI/2,ry:-z})}},Fe=(x,L,z,Z=32,ue)=>$(new gr(new ea(x.map(Me=>new U(...Me))),Z,L,8),z,0,0,0,ue),J=(x,L,{cast:z=!0,receive:Z=!0}={})=>{const ue=new On(x,L);return ue.castShadow=z,ue.receiveShadow=Z,ue},he=(x,L,z={})=>new ar({color:new gt(x).multiplyScalar(L),...z}),me=new Fn(.08,1,1,32,1,!0).translate(0,-.5,0);f.push(me);const ke=(x,L)=>new pn({uniforms:{uColor:{value:new gt(x)},uLevel:{value:L}},vertexShader:$x,fragmentShader:Kx,transparent:!0,depthWrite:!1,blending:so,side:ei,fog:!1}),B=new U(0,-1,0),_e=(x,L,z,Z)=>{const ue=new U(...L),Me=new U(...z).sub(ue),Re=new On(me,x);return Re.position.copy(ue),Re.quaternion.setFromUnitVectors(B,Me.clone().normalize()),Re.scale.set(Z,Me.length(),Z),Re.renderOrder=2,u.add(Re),Re},ge=new ar({visible:!1}),qe=[],Be=(x,L,z,Z,ue,Me,Re,Pe)=>{const se=new On(new dn(z,Z,ue),ge);return se.position.set(Me,Re,Pe),se.userData.id=L,x.add(se),qe.push(se),se},Ke=new gt(ol),pt=new WeakSet,Pt=(x,L)=>{pt.has(x)||!(x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)||(pt.add(x),x.onBeforeCompile=z=>{z.uniforms.uRim=L,z.uniforms.uRimColor={value:Ke},z.fragmentShader=`uniform float uRim;
uniform vec3 uRimColor;
${z.fragmentShader}`.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float rimF = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5);
        totalEmissiveRadiance += uRimColor * uRim * (0.06 + rimF * 1.4);`)},x.customProgramCacheKey=()=>"rim")},Xe=(x,L)=>{const z=new Map;x.traverse(Z=>{if(!Z.isMesh||Z.material===ge)return;let ue=Z.material;(pt.has(ue)||Object.values(w).includes(ue)||ue===le||ue===Le)&&(z.has(ue)||z.set(ue,ue.clone()),ue=z.get(ue),Z.material=ue),Pt(ue,L)})};let et=null;const Rt={value:d?1:0};{const x=new r0,L=(Me,Re)=>{const Pe=x.load(Cf(Me));return Pe.wrapS=Pe.wrapT=Ji,Pe.repeat.set(5,5),Pe.anisotropy=b,f.push(Pe),Pe},z=(()=>{const Re=Math.round(2048*Bt/(He*2)),[Pe,se]=Qt(2048,Re),oe=be=>(be+He)/(He*2)*2048,De=be=>(1+be/Bt)*Re,ye=2048/(He*2);se.fillStyle="#9da2a9",se.fillRect(0,0,2048,Re);const tt=si(7);for(let be=0;be<900;be++){se.fillStyle=`rgba(${tt()<.5?"0,0,0":"255,255,255"},${.006+tt()*.012})`;const de=10+tt()*90;se.beginPath(),se.arc(tt()*2048,tt()*Re,de,0,Math.PI*2),se.fill()}se.fillStyle=_i,se.fillRect(0,0,oe(-He+1),Re),se.fillRect(oe(He-1),0,2048-oe(He-1),Re),se.fillRect(0,0,2048,De(-Bt+2.7)),se.fillStyle=Vi,se.fillRect(oe(-He+1.04),De(-Bt+2.74),.035*ye,Re),se.fillRect(oe(He-1.075),De(-Bt+2.74),.035*ye,Re),se.fillRect(oe(-He+1.04),De(-Bt+2.74),oe(He-1.04)-oe(-He+1.04),.035*ye),se.strokeStyle="rgba(244, 246, 248, 0.92)",se.lineWidth=.05*ye,se.strokeRect(oe(-1.7),De(_t-3.3),oe(1.7)-oe(-1.7),De(_t+3.3)-De(_t-3.3)),se.fillStyle="rgba(244, 246, 248, 0.92)";for(const be of[-1,1])for(const de of[jn,-jn])se.fillRect(oe(be*1.2-.2),De(_t+de)-.025*ye,.4*ye,.05*ye);se.save(),se.translate(oe(0),De(_t+3)),se.font=`italic 800 ${.5*ye}px ${Ht}`,se.textAlign="center",se.textBaseline="alphabetic",se.fillStyle="rgba(24, 33, 61, 0.85)",se.fillText("77",0,0),se.restore();{const be=si(1977);se.save(),se.lineCap="round",se.strokeStyle="#1b1c20";for(const de of[-.75,.75])for(let Q=0;Q<6;Q++){const Oe=(be()-.5)*.12;se.globalAlpha=.02+be()*.03,se.lineWidth=(.12+be()*.12)*ye,se.beginPath(),se.moveTo(oe(de+Oe),De(_t-jn+be()*.6)),se.bezierCurveTo(oe(de+Oe*2),De(_t),oe(de+Oe*3+(be()-.5)*.3),De(-2),oe(de+Oe*4+(be()-.5)*.5),De(0)),se.stroke()}se.strokeStyle="#202227";for(let de=0;de<46;de++){const Q=oe((be()*2-1)*(He-1.3)),Oe=De(-.6-be()*(Bt-3.6)),F=(.3+be()*1.4)*ye,re=be()*Math.PI*2;se.globalAlpha=.035+be()*.05,se.lineWidth=(.012+be()*.025)*ye,se.beginPath(),se.arc(Q,Oe,F,re,re+.25+be()*.8),se.stroke()}for(let de=0;de<14;de++){const Q=oe((be()*2-1)*(He-1.3)),Oe=De(-.6-be()*(Bt-3.6)),F=(.3+be()*.7)*ye,re=se.createRadialGradient(Q,Oe,0,Q,Oe,F);re.addColorStop(0,"rgba(40, 42, 48, 0.07)"),re.addColorStop(1,"rgba(40, 42, 48, 0)"),se.globalAlpha=1,se.fillStyle=re,se.fillRect(Q-F,Oe-F,F*2,F*2)}se.restore()}for(let be=0;be<2048;be+=.3*ye)se.fillStyle=be/(.3*ye)%2<1?"#e8b923":"#16181c",se.fillRect(be,De(-.1),.3*ye,.1*ye);return D(Pe,{repeat:!1})})(),Z=new nn({color:"#ffffff",map:z,roughness:.16,roughnessMap:L("smooth_concrete_floor_rough_1k.jpg"),normalMap:L("smooth_concrete_floor_nor_gl_1k.jpg"),normalScale:new Ae(.14,.14),envMapIntensity:d?.12:.35}),ue=new zt(He*2,Bt);if(d){et=new vo(ue,{textureWidth:512,textureHeight:512,clipBias:.003,multisample:0});const Me=et.material.uniforms.textureMatrix.value;et.material.dispose();const Re=et.getRenderTarget().texture;Z.onBeforeCompile=Pe=>{Pe.uniforms.uReflTex={value:Re},Pe.uniforms.uReflMatrix={value:Me},Pe.uniforms.uReflOn=Rt,Pe.vertexShader=`uniform mat4 uReflMatrix;
varying vec4 vRefl;
${Pe.vertexShader}`.replace("#include <fog_vertex>",`#include <fog_vertex>
  vRefl = uReflMatrix * vec4(position, 1.0);`),Pe.fragmentShader=`uniform sampler2D uReflTex;
uniform float uReflOn;
varying vec4 vRefl;
${Pe.fragmentShader}`.replace("#include <opaque_fragment>",`{
            vec3 vdir = normalize(vViewPosition);
            float ndv = clamp(dot(nonPerturbedNormal, vdir), 0.0, 1.0);
            float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
            vec2 ruv = vRefl.xy / vRefl.w + (normal.xy - nonPerturbedNormal.xy) * 0.05;
            float rad = roughnessFactor * roughnessFactor * 0.05 + 0.001;
            vec3 acc = texture2D(uReflTex, ruv).rgb * 0.2;
            acc += texture2D(uReflTex, ruv + vec2(0.71, 0.18) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.42, 0.62) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.66, -0.35) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(0.25, -0.8) * rad).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(0.95, -0.3) * rad * 1.6).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.2, 1.0) * rad * 1.6).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(-0.9, 0.1) * rad * 1.6).rgb * 0.1;
            acc += texture2D(uReflTex, ruv + vec2(0.1, -1.0) * rad * 1.6).rgb * 0.1;
            outgoingLight = mix(outgoingLight, outgoingLight * 0.65 + acc, F * mix(1.0, 0.45, roughnessFactor) * uReflOn);
          }
          #include <opaque_fragment>`)},Z.customProgramCacheKey=()=>"garage-floor",et.material=Z,et.receiveShadow=!0,et.rotation.x=-Math.PI/2,et.position.set(0,0,-Bt/2),u.add(et)}else{const Me=J(ue,Z,{cast:!1});Me.rotation.x=-Math.PI/2,Me.position.set(0,0,-Bt/2),u.add(Me)}}let st=null;{const L=Bt-.45,z=Tt(L,It),Z=K("#ffffff",.42,0,{map:z});for(const se of[-1,1]){const oe=new On(E(.3,It,L),[Z,Z,w.white,w.white,w.white,w.white]);oe.position.set(se*(He+.15),It/2,-Bt+L/2),oe.castShadow=!0,oe.receiveShadow=!0,u.add(oe)}const ue=(()=>{const oe=He*2*64,De=It*64,[ye,tt]=Qt(oe,De);tt.fillStyle="#161d33",tt.fillRect(0,0,oe,De);for(let be=0;be<oe;be+=1.5*64)tt.fillStyle="rgba(0,0,0,0.35)",tt.fillRect(be,0,2,De),tt.fillStyle="rgba(255,255,255,0.05)",tt.fillRect(be+2,0,1,De);tt.fillStyle=Vi,tt.fillRect(0,De-1.25*64,oe,.05*64),tt.fillStyle="#23272e",tt.fillRect(0,De-.22*64,oe,.22*64),tt.font=`italic 800 ${2.6*64}px ${Ht}`,tt.textAlign="center",tt.textBaseline="middle",tt.fillStyle="rgba(255,255,255,0.045)",tt.fillText("77",oe*.13,De*.36),tt.fillText("77",oe*.87,De*.36);for(const be of[oe*.13,oe*.87])fr(tt,be,De*.45,.42*64,Vi,Ht,{sub:"RACING",subColor:"#e9ecf2"});return D(ye,{repeat:!1})})(),Me=J(E(He*2+.6,It,.3),K("#ffffff",.45,.05,{map:ue}));Me.position.set(0,It/2,-Bt-.15),u.add(Me);const Re=(()=>{const[se,oe]=Qt(256,256);oe.fillStyle="#e9ecef",oe.fillRect(0,0,256,256),oe.strokeStyle="#c3c8ce",oe.lineWidth=2;for(let ye=0;ye<=256;ye+=64)oe.beginPath(),oe.moveTo(ye,0),oe.lineTo(ye,256),oe.moveTo(0,ye),oe.lineTo(256,ye),oe.stroke();const De=D(se);return De.repeat.set(He*2/2.4,Bt/2.4),De})();w.ceiling.map=Re,$(E(He*2+.6,.3,L),w.ceiling,0,It+.15,-Bt+L/2,{cast:!0}),ne.forEach(se=>Ie.forEach(oe=>k(2.7,.05,1.1,w.alu,se,It-.05,oe,{cast:!1})));for(const se of[-1,1])k(.7,It+.6,.7,w.facade,se*(He+.35),0,.35-.45);k(He*2+1.4,.8,.7,w.facade,0,It,-.1),$(V(.26,.26,He*2,24),w.darkSteel,0,It-.22,-.55,{rz:Math.PI/2});for(const se of[-1,1])k(.06,.02,.06,w.yellow,se*(He-.1),0,-.2);k(He*2,.012,.18,w.alu,0,0,-.02,{cast:!1});{const oe=_t-2.7,De=_t+2.9;k(1.6,.36,De-oe,w.white,0,2.85,(oe+De)/2);for(const Q of[-1,1]){k(.012,.12,De-oe,w.navy,Q*.806,2.85+.12,(oe+De)/2,{cast:!1}),k(.012,.02,De-oe,w.red,Q*.806,2.85+.08,(oe+De)/2,{cast:!1});for(const Oe of[oe+.3,De-.3])$(V(.018,.018,It-2.85-.36,8),w.steel,Q*.6,(It+2.85+.36)/2,Oe)}const ye=(Q,Oe,F)=>{const[re,Je]=Qt(Math.round(Q*640),Math.round(Oe*640));F(Je,re.width,re.height);const Ue=D(re,{repeat:!1});return new nn({map:Ue,roughness:.55,transparent:!0,depthWrite:!1})},tt=ye(1.5,.1,(Q,Oe,F)=>fr(Q,Oe/2,F/2,F*.78,"#ffffff",Ht,{text:_f}));for(const Q of[-1,1])for(const Oe of[_t-1.2,_t+1.4]){const F=J(new zt(1.5,.1),tt,{cast:!1,receive:!1});F.position.set(Q*.814,2.85+.18,Oe),F.rotation.y=Q*Math.PI/2,u.add(F)}const be=ye(1.6,.36,(Q,Oe,F)=>{Q.fillStyle=_i,Q.fillRect(0,0,Oe,F),Q.fillStyle=Vi,Q.fillRect(0,F*.72,Oe,F*.045),fr(Q,Oe/2,F*.4,F*.34,"#ffffff",Ht,{text:_f})});be.transparent=!1,be.depthWrite=!0;const de=J(new zt(1.6,.36),be,{cast:!1,receive:!1});de.position.set(0,2.85+.18,De+.004),u.add(de);for(const[Q,Oe]of[[-.66,_t+jn],[.66,_t+jn],[-.66,_t-jn],[.66,_t-jn]]){const F=[];for(let Je=0;Je<=15*10;Je++){const Ue=Je/10*Math.PI*2;F.push([Q+Math.cos(Ue)*.045,2.85-.02-Je/(15*10)*.75,Oe+Math.sin(Ue)*.045])}Fe(F,.007,w.hose,15*14,{cast:!1}),$(V(.012,.012,.2,6),w.hose,Q,2.85-.88,Oe),k(.05,.06,.05,w.yellow,Q,2.85-1.04,Oe)}}st=(()=>{const[se,oe]=Qt(512,288);return oe.fillStyle="#05070b",oe.fillRect(0,0,512,288),oe.fillStyle="#9fb0c8",oe.font=`600 22px ${Ht}`,oe.fillText("LIVE TIMING · #77",22,40),oe.fillStyle="#2b3446",oe.fillRect(22,54,468,2),[["S1","24.812","#b04bff"],["S2","28.193","#4cd964"],["S3","40.336","#f2c230"],["LAP","1:33.341","#ffffff"]].forEach(([ye,tt,be],de)=>{oe.fillStyle="#6f7d93",oe.font=`600 30px ${Ht}`,oe.fillText(ye,22,104+de*52),oe.fillStyle=be,oe.font=`700 34px ${Ht}`,oe.textAlign="right",oe.fillText(tt,490,104+de*52),oe.textAlign="left"}),D(se,{repeat:!1})})();const Pe=new nn({color:"#000",emissive:"#ffffff",emissiveMap:st,emissiveIntensity:0,roughness:.2});ie.push({mat:Pe,level:.9});for(const se of[-.75,.75]){k(.86,.5,.06,w.black,se,It-1.65,-.9);const oe=J(new zt(.8,.45),Pe,{cast:!1});oe.position.set(se,It-1.4,-.865),u.add(oe),$(V(.012,.012,.5,6),w.steel,se,It-.9,-.9)}}const Lt=[0,1,2,3].map(()=>Le.clone());Lt.forEach(x=>f.push(x)),Ie.forEach((x,L)=>{const z=3-L;ne.forEach(Z=>{const ue=J(E(2.6,.02,1),Lt[z],{cast:!1,receive:!1});ue.position.set(Z,It-.085,x),u.add(ue)})});const $t=Le.clone();$t.emissive.multiplyScalar(.55),f.push($t);{const x=J(E(1.44,.02,5.4),$t,{cast:!1,receive:!1});x.position.set(0,2.845,_t+.1),u.add(x)}const ci=.008,us=ke("#eef3ff",0);f.push(us),Ie.forEach(x=>ne.forEach(L=>_e(us,[L,It-.1,x],[L,0,x],1.5)));{const x=(()=>{const de=h?24:48,Q=40,Oe=16,F=Q*de,re=Oe*de,[Je,Ue]=Qt(F,re),it=si(7707),St=Ue.createImageData(F,re);for(let yt=0;yt<F*re;yt++){const rn=214+it()*30;St.data[yt*4]=rn,St.data[yt*4+1]=rn,St.data[yt*4+2]=rn,St.data[yt*4+3]=255}Ue.putImageData(St,0,0);const Et=yt=>(yt+Q/2)*de,ot=yt=>(yt+1.5)*de,Dt=(yt,rn,fn,sh,Zu)=>{const Ao=Ue.createRadialGradient(yt,rn,0,yt,rn,fn);Ao.addColorStop(0,`rgba(${sh},${Zu})`),Ao.addColorStop(1,`rgba(${sh},0)`),Ue.fillStyle=Ao,Ue.fillRect(yt-fn,rn-fn,fn*2,fn*2)},hn=yt=>[-F,0,F].forEach(rn=>{Ue.save(),Ue.translate(rn,0),yt(),Ue.restore()}),bi=[];for(let yt=0;yt<260;yt++)bi.push([it()*F,it()*re,(.4+it()*2.6)*de,it()<.55?"20,20,22":"255,255,255",.03+it()*.06]);hn(()=>bi.forEach(yt=>Dt(...yt)));for(let yt=0;yt<6;yt++){const rn=Math.floor(it()*8)*5,fn=[-1.5,3.5,8.5][Math.floor(it()*3)];Ue.fillStyle=it()<.6?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.05)",Ue.fillRect(Et(rn-Q/2),ot(fn),5*de,5*de)}const Ni=Ue.createLinearGradient(0,ot(8.6),0,ot(13.2));Ni.addColorStop(0,"rgba(10,10,12,0)"),Ni.addColorStop(.3,"rgba(10,10,12,0.12)"),Ni.addColorStop(.7,"rgba(10,10,12,0.12)"),Ni.addColorStop(1,"rgba(10,10,12,0)"),Ue.fillStyle=Ni,Ue.fillRect(0,ot(8.6),F,ot(13.2)-ot(8.6)),Ue.lineCap="round";for(let yt=0;yt<70;yt++){const rn=9.3+it()*3.2,fn=(it()-.5)*.4;Ue.strokeStyle=`rgba(12,12,14,${.025+it()*.05})`,Ue.lineWidth=(.12+it()*.2)*de,Ue.beginPath(),Ue.moveTo(-de,ot(rn)),Ue.bezierCurveTo(F*.33,ot(rn+fn),F*.66,ot(rn-fn),F+de,ot(rn)),Ue.stroke()}hn(()=>{for(let yt=0;yt<9;yt++){const rn=(it()-.5)*.5;Ue.lineWidth=(.24+it()*.1)*de;for(const fn of[-.8,.8])Ue.strokeStyle=`rgba(12,12,14,${.03+it()*.04})`,Ue.beginPath(),Ue.moveTo(Et(-17),ot(10.8+rn+fn)),Ue.bezierCurveTo(Et(-8),ot(10.6+rn+fn),Et(-5),ot(4+fn),Et(-1.5),ot(4+fn*.95)),Ue.stroke(),Ue.beginPath(),Ue.moveTo(Et(1.5),ot(4+fn*.95)),Ue.bezierCurveTo(Et(5),ot(4+fn),Et(8),ot(10.6-rn+fn),Et(17),ot(10.8-rn+fn)),Ue.stroke()}});for(let yt=0;yt<16;yt++)Dt(Et((it()-.5)*3),ot(4+(it()-.5)*3),(.08+it()*.35)*de,"14,12,10",.12+it()*.18);hn(()=>{for(let yt=0;yt<22;yt++)Dt(it()*F,ot(1+it()*12),(.05+it()*.2)*de,"14,12,10",.08+it()*.15)}),Ue.strokeStyle="rgba(25,25,28,0.45)",Ue.lineWidth=Math.max(1,.012*de);for(let yt=0;yt<=Q;yt+=5)Ue.beginPath(),Ue.moveTo(yt*de+.5,0),Ue.lineTo(yt*de+.5,re),Ue.stroke();for(const yt of[3.5,8.5])Ue.beginPath(),Ue.moveTo(0,ot(yt)),Ue.lineTo(F,ot(yt)),Ue.stroke();const Ui=D(Je);return Ui.wrapT=oi,Ui.repeat.set(200/Q,1),Ui})(),L=K("#4b4e52",.9,0,{map:x});Ve.push(L),$(new zt(200,16).rotateX(-Math.PI/2),L,0,-.02,6.5,{cast:!1}),$(new zt(200,15).rotateX(-Math.PI/2),w.asphalt,0,-.03,22.5,{cast:!1}),$(new zt(200,40).rotateX(-Math.PI/2),w.grass,0,-.05,50,{cast:!1}),$(new zt(200,1.2).rotateX(-Math.PI/2),w.concrete,0,-.015,-.2,{cast:!1});const z=(de,Q,Oe,F)=>$(new zt(de,Q).rotateX(-Math.PI/2),w.line,Oe,-.008,F,{cast:!1});z(200,.15,0,.8),z(200,.15,0,7.2),z(200,.2,0,15.6),z(200,.2,0,29.2);const Z=(()=>{const[Q,Oe]=Qt(Math.round(268.79999999999995),Math.round(259.20000000000005)),F=si(5656);Oe.fillStyle="#ececec",Oe.fillRect(0,0,Q.width,Q.height);for(let re=0;re<1400;re++){const Je=F()*Q.width,Ue=F()*Q.height;Oe.fillStyle=`rgba(${F()<.5?"255,255,255":"40,40,44"},${.05+F()*.12})`,Oe.fillRect(Je,Ue,1+F()*3,1+F()*2)}for(const[re,Je]of[[.37,.13],[.63,.13],[.37,.8],[.63,.8]]){const Ue=Oe.createRadialGradient(re*Q.width,Je*Q.height,0,re*Q.width,Je*Q.height,24);Ue.addColorStop(0,"rgba(20,20,22,0.22)"),Ue.addColorStop(1,"rgba(20,20,22,0)"),Oe.fillStyle=Ue,Oe.fillRect(0,0,Q.width,Q.height)}return D(Q,{repeat:!1})})(),ue=K("#3e4559",.8,0,{map:Z});Ve.push(ue),$(new zt(5.6,5.4).rotateX(-Math.PI/2),ue,0,-.012,4,{cast:!1});for(const[de,Q]of[[-.8,5.8],[.8,5.8],[-.77,2.2],[.77,2.2]])z(.6,.08,de*1.35,Q),z(.08,.5,de*1.35,Q);z(.5,.08,0,7),z(.5,.08,0,1.2),k(200,1.1,.5,w.concrete,0,0,14);const Me=(()=>{const[de,Q]=Qt(64,64);Q.clearRect(0,0,64,64),Q.strokeStyle="rgba(70,74,80,0.9)",Q.lineWidth=2;for(let F=-64;F<128;F+=16)Q.beginPath(),Q.moveTo(F,0),Q.lineTo(F+64,64),Q.moveTo(F+64,0),Q.lineTo(F,64),Q.stroke();const Oe=D(de);return Oe.repeat.set(120,2),Oe})(),Re=new nn({map:Me,transparent:!0,alphaTest:.3,side:ei,roughness:.6,metalness:.5});Ve.push(Re);const Pe=J(new zt(200,3.2),Re,{cast:!0});Pe.position.set(0,2.7,14),u.add(Pe);for(let de=-100;de<=100;de+=3)k(.08,3.4,.08,w.steel,de,1.1,14,{cast:!1});const se=(()=>{const[de,Q]=Qt(1024,512);Q.fillStyle="#5b6069",Q.fillRect(0,0,1024,512);const Oe=si(19),F=["#c9ced6","#2f5fa8","#f2c230","#b23a3a","#e7e9ec"];for(let Je=0;Je<64;Je++){const Ue=Je*8;for(let it=0;it<1024;it+=96)Q.fillStyle=F[Math.floor((it/96*3+Math.floor(Je/16))%F.length)],Q.fillRect(it+2,Ue+2,92,4);Oe()<.25&&(Q.fillStyle="#3a3f47",Q.fillRect(Math.floor(Oe()*10)*96,Ue,4,8))}for(let Je=0;Je<1024;Je+=192)Q.fillStyle="#4a4f58",Q.fillRect(Je,0,6,512);const re=D(de);return re.repeat.set(3,1),re})(),oe=K("#6a6f77",.9,0,{map:se});Ve.push(oe);const De=J(new zt(240,40),oe,{cast:!1});De.position.set(0,14.5,52),De.rotation.x=-2.18,u.add(De),k(240,3.2,1.2,w.facade,0,0,36.6),k(240,1.2,26,w.facade,0,30,52),k(240,2.2,.6,K(_i,.5),0,28.8,39.2);for(let de=-110;de<=110;de+=22)k(.8,28.8,.8,w.facade,de,0,62);k(240,.2,.12,he("#e9efff",6),0,28.6,38.85,{cast:!1,receive:!1});const ye=(()=>{const[de,Q]=Qt(256,128);Q.fillStyle="#000",Q.fillRect(0,0,256,128);for(let Oe=0;Oe<3;Oe++)for(let F=0;F<6;F++){const re=Q.createRadialGradient(22+F*42,22+Oe*42,2,22+F*42,22+Oe*42,17);re.addColorStop(0,"#ffffff"),re.addColorStop(.7,"#dfe6f5"),re.addColorStop(1,"rgba(0,0,0,0)"),Q.fillStyle=re,Q.fillRect(F*42+2,Oe*42+2,40,40)}return D(de,{repeat:!1})})(),tt=he("#ffffff",9,{map:ye}),be=ke("#dfe7ff",.05);f.push(be);for(const de of[-75,-45,-15,15,45,75]){$(V(.2,.32,20.4,10),w.darkSteel,de,10.2,32.5);const Q=J(new zt(4.4,2.2),tt,{cast:!1,receive:!1});Q.position.set(de,21,32.3),Q.lookAt(de*.92,0,9),u.add(Q);const Oe=J(E(4.6,2.4,.3),w.darkSteel,{cast:!1,receive:!1});Oe.position.copy(Q.position),Oe.quaternion.copy(Q.quaternion),Oe.translateZ(-.17),u.add(Oe),_e(be,[de,21,32.3],[de*.92,0,9],7)}}{k(200,7.4,1,w.facade,0,It+.8,-.3);const x=(()=>{const[be,de]=Qt(1024,128),Q=si(31),Oe=1024/20;de.fillStyle="#000",de.fillRect(0,0,1024,128);for(let re=0;re<20;re++){if(Q()<.3)continue;const Je=re*Oe,Ue=Q()<.6?"255, 226, 186":"222, 232, 255",it=.45+Q()*.55,St=de.createLinearGradient(0,0,0,128);if(St.addColorStop(0,`rgba(${Ue}, ${.55*it})`),St.addColorStop(.5,`rgba(${Ue}, ${.22*it})`),St.addColorStop(1,`rgba(${Ue}, ${.1*it})`),de.fillStyle=St,de.fillRect(Je+2,0,Oe-4,128),de.fillStyle=`rgba(${Ue}, ${it})`,de.fillRect(Je+6,6,Oe-12,3),de.fillStyle="rgba(0, 0, 0, 0.7)",de.fillRect(Je+4+Q()*10,92,18+Q()*10,36),Q()<.5&&de.fillRect(Je+28+Q()*8,100,10,28),Q()<.35){de.fillStyle="rgba(0, 0, 0, 0.6)";const Et=30+Q()*50;for(let ot=0;ot<Et;ot+=5)de.fillRect(Je,ot,Oe,3)}}const F=D(be);return F.repeat.set(200/(20*3.2),1),F})(),L=K("#0f141b",.08,.6,{emissive:"#ffffff",emissiveMap:x,emissiveIntensity:1.1});Ve.push(L),$(E(200,2.6,.06),L,0,It+3.3,.22,{cast:!1});for(let tt=-100;tt<=100;tt+=3.2)k(.12,2.8,.14,w.alu,tt,It+2,.24,{cast:!1});k(200,.35,4.2,w.facade,0,It+1.35,1.9),k(200,.45,.12,K(_i,.5),0,It+1.25,4);const z=He*2+1.4,Z=K("#2c3038",.7,0,{emissive:"#b4bfd0",emissiveIntensity:.1}),ue=K("#3a3f47",.7,0,{emissive:"#b4bfd0",emissiveIntensity:.12}),Me=K("#4c5157",.35,0,{emissive:"#cdd5e0",emissiveIntensity:.2}),Re=(()=>{const[tt,be]=Qt(256,160);be.fillStyle="#000",be.fillRect(0,0,256,160),be.fillStyle="#fff";for(let de=0;de<4;de++)for(let Q=0;Q<3;Q++)be.fillRect(12+de*62,14+Q*50,46,24);return K("#d8dce0",.85,0,{emissive:"#f4f7ff",emissiveMap:D(tt,{repeat:!1}),emissiveIntensity:5})})(),Pe=he("#fff1de",7),se=ke("#fff0dc",.05);f.push(se);for(let tt=-3;tt<=3;tt++)for(const be of[-1,1]){const de=tt*z+be*3.6;k(1.1,.04,.32,Pe,de,It+1.31,2.6,{cast:!1,receive:!1}),_e(se,[de,It+1.3,2.6],[de+be*.4,0,3.6],1.7)}const oe=new Ga("#fff1de",70,0,1,.85,2);oe.position.set(0,It+1.25,2.6),oe.target.position.set(0,0,4.4),u.add(oe,oe.target);const De=(()=>{const[tt,be]=Qt(64,64);be.fillStyle="#9aa0a8",be.fillRect(0,0,64,64),be.fillStyle="rgba(0,0,0,0.25)";for(let Q=0;Q<64;Q+=8)be.fillRect(0,Q,64,2);const de=D(tt);return de.repeat.set(6,4),de})(),ye=K("#ffffff",.5,.4,{map:De});Ve.push(ye);for(const tt of[-3,-2,-1,1,2,3]){const be=tt*z,de=Math.abs(tt)===1?.7:1.4,Q=tt<0?1:-1;k(de,It+.6,.7,w.facade,be+Q*(He+.7)-Q*(1.4-de)/2,0,-.1),k(He*2,It,.3,Z,be,0,-9.5);for(const F of[-1,1])k(.3,It,9.5,ue,be+F*He,0,-4.75);$(new zt(He*2,9.5).rotateX(-Math.PI/2),Me,be,0,-4.75,{cast:!1}),k(He*2,.2,9.5,Re,be,It,-4.75);const Oe=1.8+(tt*7+30)%4*.5;$(E(He*2,It-Oe,.06),ye,be,Oe+(It-Oe)/2,-.45)}}{we(0,0,-2.2,0,()=>{k(.7,.08,.16,w.red,0,.05,0),$(V(.022,.022,1.6,10),w.alu,0,.16,.85,{rx:Math.PI/2-.1});for(const F of[-1,1])$(V(.07,.07,.05,14),w.rubber,F*.32,.07,.05,{rz:Math.PI/2})}),we(0,0,_t-3.6,Math.PI,()=>{k(.5,.1,.2,w.red,0,.05,0),$(V(.022,.022,1.2,10),w.alu,0,.2,.62,{rx:Math.PI/2-.25});for(const F of[-1,1])$(V(.06,.06,.05,14),w.rubber,F*.22,.06,.05,{rz:Math.PI/2})});for(let F=0;F<4;F++)we(-He+.36,0,-2.6-F*1.3,Math.PI/2,()=>{k(1.22,.92,.62,w.cabinet,0,.08,0),k(1.26,.04,.66,w.worktop,0,1,0);for(let re=0;re<5;re++)k(1.14,.012,.01,w.black,0,.22+re*.16,.315,{cast:!1}),k(.5,.025,.03,w.red,0,.27+re*.16,.33,{cast:!1}),k(.1,.035,.004,w.white,-.42,.265+re*.16,.317,{cast:!1});for(const re of[-1,1])for(const Je of[-1,1])$(V(.04,.04,.035,10),w.rubber,re*.5,.04,Je*.22,{rx:Math.PI/2})});k(.34,.015,.24,w.darkSteel,-He+.45,1.04,-3.4),k(.34,.22,.01,w.darkSteel,-He+.33,1.05,-3.4,{ry:Math.PI/2-.3}),k(.25,.18,.45,w.red,-He+.4,1.04,-6.75),k(.04,.1,.14,w.black,-He+.4,1.22,-6.75),k(.05,.03,.55,w.darkSteel,-He+.62,1.04,-6.2,{ry:.25}),k(.05,.05,.12,w.red,-He+.64,1.04,-5.95,{ry:.25}),k(.07,.16,.05,w.black,-He+.55,1.04,-4.15,{ry:.4}),$(V(.006,.006,.12,5),w.black,-He+.56,1.26,-4.16),$(new Es(.05,.022,8,20),K("#d9d4c6",.8),-He+.6,1.062,-2.25,{rx:Math.PI/2}),$(V(.04,.034,.1,16),w.white,-He+.66,1.09,-2.6),$(new Es(.025,.007,6,12),w.white,-He+.66,1.1,-2.555,{ry:Math.PI/2});const x=si(33),L=Ka(C,"#e8453c"),z=Ka(C,ir),Z=Ka(C,"#f2f2f2");[[-2.6,L],[-3.55,L],[-4.5,z],[-5.45,z],[-6.4,Z],[-8.6,z]].forEach(([F,re])=>{const Je=He-.6;k(.86,.06,.86,w.darkSteel,Je,.06,F);for(const it of[-1,1])for(const St of[-1,1])$(V(.035,.035,.03,10),w.rubber,Je+it*.36,.035,F+St*.36,{rx:Math.PI/2});let Ue=.12;for(let it=0;it<4;it++){const St=it<2?.4:.3,Et=St+.026,ot=Ue+Et/2;Ue+=Et+.004,$(yf(St,40),re,Je,ot,F,{rz:Math.PI/2,ry:x()*Math.PI}),$(new Zi(.24,28),w.black,Je,ot+Et/2-.004,F,{rx:-Math.PI/2})}}),k(.5,1.4,.4,w.cabinet,He-.35,0,-7.6);for(let F=0;F<6;F++)k(.02,.04,.12,$e,He-.6,.3+F*.18,-7.6,{cast:!1});const Me=F=>{const[re,Je]=Qt(512,288);Je.fillStyle="#05070b",Je.fillRect(0,0,512,288),F(Je);const Ue=new nn({color:"#000",emissive:"#ffffff",emissiveMap:D(re,{repeat:!1}),emissiveIntensity:0,roughness:.25});return ie.push({mat:Ue,level:.7}),Ue},Re=(F,re)=>{F.fillStyle="#9fb0c8",F.font=`600 20px ${Ht}`,F.fillText(re,18,32),F.fillStyle="#2b3446",F.fillRect(18,42,476,2)},Pe=new nn({color:"#000",emissive:"#ffffff",emissiveMap:st,emissiveIntensity:0,roughness:.25});ie.push({mat:Pe,level:.7});const se=Me(F=>{Re(F,"TELEMETRY · LAP 14 · #77");const re=si(1414),Je=120,Ue=[];let it=.5;const St=[.12,.27,.36,.55,.63,.8,.9];for(let ot=0;ot<Je;ot++){const Dt=ot/Je;let hn=.95;for(const bi of St)hn=Math.min(hn,.35+.6*Math.min(1,Math.abs(Dt-bi)*14));it+=(hn-it)*(hn<it?.55:.16)+(re()-.5)*.01,Ue.push(it)}const Et=(ot,Dt,hn,bi,Ni)=>{F.fillStyle="#121722",F.fillRect(18,ot,476,Dt),F.fillStyle="#56627a",F.font=`600 13px ${Ht}`,F.fillText(hn,24,ot+15),F.strokeStyle=bi,F.lineWidth=2,F.beginPath(),Ni.forEach((Ui,yt)=>{const rn=18+yt/(Je-1)*476,fn=ot+Dt-4-Ui*(Dt-10);yt?F.lineTo(rn,fn):F.moveTo(rn,fn)}),F.stroke()};Et(54,96,"SPEED","#e9eef6",Ue),Et(158,56,"THROTTLE","#4cd964",Ue.map((ot,Dt)=>Dt&&ot>=Ue[Dt-1]-.002?1:.08)),Et(222,56,"BRAKE","#ff4b4b",Ue.map((ot,Dt)=>Dt&&ot<Ue[Dt-1]-.01?.9:0)),F.fillStyle="rgba(242,194,48,0.8)",F.fillRect(18+.62*476,54,2,224)}),oe=Me(F=>{Re(F,"TRACK MAP · SECTORS");const re=si(2026),Je=[0,1,2,3].map(()=>[.08+re()*.14,re()*6.28]),Ue=St=>{let Et=1;return Je.forEach(([ot,Dt],hn)=>Et+=ot*Math.sin((hn+2)*St+Dt)),[256+Math.cos(St)*Et*150,168+Math.sin(St)*Et*92]},it=["#b04bff","#4cd964","#f2c230"];for(let St=0;St<3;St++){F.strokeStyle=it[St],F.lineWidth=6,F.lineJoin="round",F.beginPath();for(let Et=0;Et<=60;Et++){const[ot,Dt]=Ue((St+Et/60)/3*Math.PI*2);Et?F.lineTo(ot,Dt):F.moveTo(ot,Dt)}F.stroke()}for(const[St,Et]of[[1.1,"#ffffff"],[2.9,"#3671c6"],[4.4,"#ff8000"],[5.6,"#e8002d"]]){const[ot,Dt]=Ue(St);F.fillStyle=Et,F.beginPath(),F.arc(ot,Dt,7,0,Math.PI*2),F.fill()}}),De=Me(F=>{Re(F,"TYRES · MEDIUM · 9 LAPS"),[["FL",96,23.4],["FR",101,23.6],["RL",92,21.2],["RR",94,21.3]].forEach(([Je,Ue,it],St)=>{const Et=40+St%2*240,ot=60+Math.floor(St/2)*112,Dt=(Ue-85)/20;F.fillStyle=`rgb(${Math.round(60+180*Dt)},${Math.round(170-60*Dt)},${Math.round(90-40*Dt)})`,F.beginPath(),F.roundRect(Et,ot,70,96,14),F.fill(),F.fillStyle="#6f7d93",F.font=`600 18px ${Ht}`,F.fillText(Je,Et+88,ot+26),F.fillStyle="#ffffff",F.font=`700 30px ${Ht}`,F.fillText(`${Ue}°`,Et+88,ot+62),F.fillStyle="#9fb0c8",F.font=`600 18px ${Ht}`,F.fillText(`${it.toFixed(1)} psi`,Et+88,ot+88)})}),ye=(F,re,Je,Ue,it=.9,St=.52,Et=Pe)=>we(F,re,Je,Ue,()=>{k(it+.04,St+.04,.05,w.black,0,-(St+.04)/2,0),$(new zt(it,St),Et,0,0,.027,{cast:!1})});ye(-He+.04,1.85,-3.25,Math.PI/2,.9,.52,se),ye(-He+.04,1.85,-5.85,Math.PI/2),ye(He-.04,2.35,-3.1,-Math.PI/2,.9,.52,oe),ye(He-.04,2.35,-5,-Math.PI/2),ye(0,2.55,_t+2.86,Math.PI,.62,.36);const tt=[Pe,se,oe,De,se,Pe];$(V(.012,.012,.12,6),w.steel,0,2.79,_t+2.86),k(7.4,.04,.9,w.worktop,0,.74,-Bt+1.05);for(const F of[-3.6,-1.2,1.2,3.6])k(.06,.74,.8,w.darkSteel,F,0,-Bt+1.05);for(let F=0;F<6;F++){const re=-3+F*1.2;k(.56,.34,.03,w.black,re,.9,-Bt+.75,{rx:.08}),$(new zt(.52,.3),tt[F],re,1.07,-Bt+.768,{rx:.08,cast:!1}),k(.1,.16,.1,w.darkSteel,re,.76,-Bt+.72),k(.42,.015,.14,w.darkSteel,re,.76,-Bt+1.25),we(re+(F%3-1)*.08,0,-Bt+1.95+F%2*.12,Math.PI+(F%2?.12:-.1)+(F===4?.5:0),()=>pe())}k(5.6,.06,.1,w.black,0,1.72,-Bt+.08),k(5.6,.06,.1,w.black,0,3.86,-Bt+.08);for(const F of[-2.8,2.8])k(.08,2.2,.1,w.black,F,1.72,-Bt+.08);k(5.4,.02,.04,Te,0,1.69,-Bt+.14,{cast:!1}),$(V(.09,.09,.62,16),w.red,-He+.35,.31,-.75),$(V(.04,.05,.1,10),w.black,-He+.35,.67,-.75),k(.32,.16,.24,K("#5a1a1e",.5),-He+.35,.9,-.75),we(He-1.4,0,-1.2,.6,()=>{k(.18,.14,.32,w.darkSteel,0,.02,0),$(V(.05,.05,.14,12),w.yellow,0,.09,.22,{rx:Math.PI/2}),k(.04,.16,.05,w.black,0,.02,-.08)}),Fe([[He-1.45,.05,-1.45],[He-1.9,.02,-2],[He-1.5,.02,-2.8],[He-.9,.02,-2.7],[He-.4,.4,-2.3],[He-.32,1.6,-2.2]],.016,w.hose,28,{cast:!1}),k(.32,.03,4.6,w.black,-3.4,0,-9.8,{cast:!1}),k(5.2,.03,.3,w.black,-2.3,0,-12.2,{cast:!1});const be=(F,re)=>{for(const Je of[-1,1])for(const Ue of[-1,1])$(V(.035,.035,.03,10),w.rubber,Je*F,.035,Ue*re,{rx:Math.PI/2})};for(const[F,re]of[[-.66,_t+jn],[.66,_t+jn],[-.66,_t-jn],[.66,_t-jn]])we(F,0,re,F<0?-Math.PI/2:Math.PI/2,()=>{k(.1,.12,.3,w.darkSteel,0,1.66,0),$(V(.045,.045,.1,14),w.alu,0,1.72,.19,{rx:Math.PI/2}),k(.045,.16,.05,w.black,0,1.5,-.08),k(.05,.03,.08,w.yellow,0,1.78,-.1)});for(const[F,re,Je,Ue]of[[-1.55,_t+1.5,-.7,_t+.73],[2.05,_t-.55,.75,_t-.15]])we(F,0,re,Math.atan2(Je-F,Ue-re),()=>{k(.5,.04,.5,w.darkSteel,0,.04,0),be(.2,.2),$(V(.022,.022,.46,8),w.steel,0,.31,-.02),$(V(.22,.22,.14,28),w.darkSteel,0,.66,0,{rx:Math.PI/2}),$(new Zi(.205,28),w.black,0,.66,.072,{cast:!1});for(const it of[.07,.13,.19])$(new Es(it,.004,4,28),w.steel,0,.66,.075,{cast:!1});$(V(.035,.035,.02,12),w.steel,0,.66,.08,{rx:Math.PI/2,cast:!1})});we(3.1,0,_t-1.9,-.25,()=>{k(.82,.68,.6,w.cabinet,0,.1,0),be(.34,.24),k(.86,.03,.64,w.worktop,0,.78,0);for(let F=0;F<3;F++)k(.74,.01,.01,w.black,0,.3+F*.16,.302,{cast:!1});for(let F=0;F<4;F++)k(.02,.03,.06,$e,-.3+F*.05,.66,.31,{cast:!1});k(.46,.3,.03,w.black,.08,.86,-.12,{rx:-.35}),$(new zt(.42,.26),De,.08,1,-.1,{rx:-.35,cast:!1}),$(V(.016,.016,.7,8),w.steel,0,.98,.33,{rz:Math.PI/2});for(const F of[-1,1])$(V(.014,.014,.2,6),w.steel,F*.34,.88,.33)});for(const[F,re]of[[0,0],[.07,-.12]])Fe([[2.68,.5+F,_t-1.75+re],[2.3,.18,_t-1.6+re],[1.5,.04,_t-1.25+re],[.9,.14,_t-1.05+re],[.5,.36+F,_t-1+re]],.022,w.hose,32,{cast:!1});Fe([[3.2,.12,_t-2.25],[3.05,.012,_t-3],[2.6,.012,-11.4],[1.4,.012,-13.4],[.6,.012,-14.3],[.4,.5,-14.85]],.012,w.black,48,{cast:!1}),we(-2.7,0,_t+1.9,.2,()=>{k(.8,.7,.48,w.red,0,.1,0),be(.33,.18);for(let F=0;F<4;F++)k(.72,.008,.01,w.black,0,.25+F*.14,.242,{cast:!1}),k(.24,.018,.02,w.alu,0,.29+F*.14,.25,{cast:!1});k(.84,.04,.52,w.darkSteel,0,.8,0),$(V(.014,.014,.78,8),w.steel,0,.95,-.3,{rz:Math.PI/2});for(const F of[-1,1])$(V(.012,.012,.14,6),w.steel,F*.38,.88,-.3);for(let F=0;F<5;F++)k(.022,.008,.2+F*.025,w.alu,-.32+F*.05,.84,.02,{ry:.05*F});k(.05,.03,.5,w.black,.1,.84,0,{ry:-.3}),k(.2,.03,.14,w.red,.3,.84,-.1);for(let F=0;F<6;F++)$(V(.012,.012,.03,8),w.alu,.23+F%3*.07,.885,-.13+Math.floor(F/3)*.06)}),we(-2,0,_t+2.3,0,()=>{$(V(.17,.17,.06,20),w.chair,0,.5,0),$(V(.022,.022,.42,8),w.steel,0,.26,0);for(let F=0;F<5;F++){const re=F/5*Math.PI*2;$(E(.26,.025,.035),w.black,Math.cos(re)*.13,.05,Math.sin(re)*.13,{ry:-re})}});{const F=Ka(C,"#e8453c"),re=4.7;for(const Je of[-3.4,-4.45]){k(.92,.05,.5,w.darkSteel,re,.06,Je),we(re,0,Je,0,()=>be(.4,.2));for(const Ue of[-.21,.21]){$(yf(.36,40),F,re+Ue,.11+.381,Je);for(const St of[-1,1])$(new Zi(.235,28),w.black,re+Ue+St*(.36/2+.015),.11+.381,Je,{ry:St*Math.PI/2,cast:!1})}k(.03,.75,.03,w.steel,re,.11,Je-.22)}}we(-6.15,0,-9,0,()=>{k(.5,.05,2,w.darkSteel,0,.08,0),be(.2,.85);for(const F of[-.7,.7])k(.04,.8,.04,w.steel,-.2,.13,F),k(.04,.8,.04,w.steel,.2,.13,F),k(.44,.06,.1,w.black,0,.16,F)});{const F=-He+.3,re=-7.45,Je=-10.05,Ue=(re+Je)/2,it=re-Je;for(const Dt of[re-.03,Ue,Je+.03])for(const hn of[-.22,.22])k(.04,2,.04,w.steel,F+hn,0,Dt);const St=K("#5b6470",.7),Et=K("#24346b",.6),ot=si(55);for(const Dt of[.12,.66,1.2,1.74]){k(.5,.03,it,w.darkSteel,F,Dt,Ue);let hn=re-.08;for(;hn>Je+.35;){const bi=.3+ot()*.3,Ni=.16+ot()*.24,Ui=ot(),yt=Ui<.4?St:Ui<.7?Et:Ui<.85?w.black:w.white;k(.42,Math.min(Ni,Dt>1.5?.24:.48),bi,yt,F+(ot()-.5)*.04,Dt+.03,hn-bi/2),hn-=bi+.04+ot()*.1}}}const de=(F,re,Je,Ue,it=w.hose,St=24)=>{const Et=[];for(let ot=0;ot<=8;ot++){const Dt=ot/8;Et.push([F[0]+(re[0]-F[0])*Dt,F[1]+(re[1]-F[1])*Dt-Je*4*Dt*(1-Dt),F[2]+(re[2]-F[2])*Dt])}Fe(Et,Ue,it,St,{cast:!1})},Q=It-.32;for(const F of[-1.5,1.5]){k(.3,.008,14.6,w.steel,F,Q,-8.2,{cast:!1});for(const re of[-1,1])k(.006,.07,14.6,w.steel,F+re*.15,Q,-8.2,{cast:!1});for(let re=-1.4;re>-15.2;re-=1.8)$(V(.006,.006,It-Q,5),w.steel,F-.16,(It+Q)/2,re,{cast:!1}),$(V(.006,.006,It-Q,5),w.steel,F+.16,(It+Q)/2,re,{cast:!1});for(const re of[-.09,-.04,.02,.08])k(.035,.03,14.4,w.hose,F+re,Q+.008,-8.2,{cast:!1})}for(const[F,re,Je]of[[-1.5,_t-1.8,.35],[1.5,_t+1.4,.3],[1.5,_t-2.2,.42]])de([F,Q,re],[Math.sign(F)*.6,3.21,re+.2],Je,.014);Fe([[.55,2.86,_t-.9],[.8,2.1,_t-.85],[.9,1.35,_t-.6],[.72,.86,_t-.35],[.5,.7,_t-.28]],.026,w.hose,32,{cast:!1}),k(.09,.06,.12,w.darkSteel,.47,.64,_t-.28,{cast:!1}),k(.03,.02,.06,w.yellow,.47,.7,_t-.28,{cast:!1});for(const F of[-1,1]){const re=F*3.3;de([F*1.5,Q,-14.6],[re,2.6,-Bt+.3],.3,.012),Fe([[re,2.6,-Bt+.3],[re+F*.02,1.7,-Bt+.28],[re,.8,-Bt+.4]],.012,w.hose,12,{cast:!1})}for(const F of[-1,1]){const re=F*(He-.12);k(.2,.06,13.6,w.steel,re,3.05,-8.4,{cast:!1});for(let Je=-2;Je>-15;Je-=1.6)k(.2,.03,.03,w.darkSteel,re,3.02,Je,{cast:!1})}const Oe=(F,re,Je)=>we(F,0,re,Je,()=>{k(.32,.22,.1,w.white,0,1.28,.05);for(const[Ue,it]of[[-.09,w.navy],[0,w.navy],[.09,w.red]])$(V(.032,.032,.05,12),it,Ue,1.39,.12,{rx:Math.PI/2});$(V(.012,.012,3.05-1.5,6),w.steel,.12,(3.05+1.5)/2,.03)});Oe(-He+.02,-4.55,Math.PI/2),Oe(-He+.02,-6.75,Math.PI/2),Oe(He-.02,-7.2,-Math.PI/2),Fe([[-He+.15,1.3,-4.55],[-He+.5,1.07,-4.5],[-He+.72,1.03,-4.45],[-He+.75,.8,-4.42],[-He+.82,.3,-4.4],[-He+.95,.012,-4.4],[-4.2,.012,-4.5],[-3,.012,-4.6],[-2.85,.3,-4.62]],.01,w.hose,40,{cast:!1}),we(-He+2.1,0,-12.25,.18,()=>k(1.2,.012,2.5,K("#1c1e22",.95),0,0,0,{cast:!1})),we(-He+.42,0,-14,Math.PI/2,()=>{k(1.7,.04,.7,w.worktop,0,.72,0);for(const F of[-1,1])k(.05,.72,.62,w.darkSteel,F*.8,0,0);k(1.6,.3,.03,w.darkSteel,0,.3,-.3);for(const[F,re,Je]of[[-.36,.12,se],[.36,-.12,oe]])we(F,0,-.12,re,()=>{k(.62,.38,.035,w.black,0,.98,0),$(new zt(.58,.34),Je,0,1.17,.019,{cast:!1}),k(.05,.22,.05,w.darkSteel,0,.76,-.03),k(.22,.012,.16,w.darkSteel,0,.76,-.02)});k(.44,.018,.14,w.black,0,.76,.16),k(.06,.02,.1,w.black,.32,.76,.17)}),we(-He+1.25,0,-13.85,-Math.PI/2+.5,()=>pe(.5));{const[F,re]=Qt(420,594);re.fillStyle="#f4f4f1",re.fillRect(0,0,420,594),re.fillStyle="#1b2a4a",re.fillRect(0,0,420,70),re.fillStyle="#ffffff",re.font=`800 34px ${Ht}`,re.fillText("SIM SETUP",24,48),re.fillStyle="#20242b",re.font=`600 22px ${Ht}`,[["BRAKE BIAS","56.5 %"],["DIFF ENTRY","6"],["DIFF MID","4"],["DIFF EXIT","7"],["ENGINE BRAKE","3"],["FRONT WING","+2"],["TYRE PRESS F","23.5"],["TYRE PRESS R","21.0"],["FUEL LOAD","45 KG"]].forEach(([it,St],Et)=>{const ot=120+Et*48;re.fillText(it,24,ot),re.textAlign="right",re.fillText(St,396,ot),re.textAlign="left",re.fillStyle="rgba(0,0,0,0.12)",re.fillRect(24,ot+14,372,2),re.fillStyle="#20242b"}),re.strokeStyle="#c3242c",re.lineWidth=4,re.beginPath(),re.ellipse(340,115,56,24,-.08,0,Math.PI*2),re.stroke();const Ue=K("#ffffff",.8,0,{map:D(F,{repeat:!1})});$(new zt(.42,.594),Ue,-He+.012,1.55,-14.35,{ry:Math.PI/2,rz:.03,cast:!1}),k(.03,.03,.01,w.red,-He+.018,1.82,-14.35,{ry:Math.PI/2,cast:!1})}{const[F,re]=Qt(256,96);re.fillStyle="#0d8a3e",re.fillRect(0,0,256,96),re.fillStyle="#ffffff",re.font=`700 54px ${Ht}`,re.textAlign="center",re.textBaseline="middle",re.fillText("EXIT",160,50),re.beginPath(),re.moveTo(30,48),re.lineTo(66,22),re.lineTo(66,38),re.lineTo(96,38),re.lineTo(96,58),re.lineTo(66,58),re.lineTo(66,74),re.closePath(),re.fill();const Je=new ar({map:D(F,{repeat:!1}),color:new gt(1.6,1.6,1.6)});f.push(Je),k(.52,.22,.06,w.white,He-.9,3.4,-Bt+.04,{cast:!1}),$(new zt(.48,.18),Je,He-.9,3.51,-Bt+.071,{cast:!1});const[Ue,it]=Qt(96,96);it.fillStyle="#c3242c",it.fillRect(0,0,96,96),it.fillStyle="#ffffff",it.beginPath(),it.roundRect(38,34,22,50,7),it.fill(),it.fillRect(44,24,10,12),it.fillRect(40,20,26,5),it.strokeStyle="#ffffff",it.lineWidth=5,it.lineCap="round",it.beginPath(),it.moveTo(46,26),it.bezierCurveTo(24,30,22,52,28,70),it.stroke();const St=K("#ffffff",.5,0,{map:D(Ue,{repeat:!1})});$(new zt(.24,.24),St,-He+.012,1.4,-.75,{ry:Math.PI/2,cast:!1})}}const Ei=new Map,hi=(x,L,{anchor:z,pose:Z,update:ue=null})=>{const Me={value:0};Xe(L,Me);const Re={id:x,group:L,anchor:z,pose:Z,rim:Me,hover:!1,sel:!1,s:0,h:0,update:ue};return Ei.set(x,Re),Re},wn=(x,L,z,Z,ue,Me)=>({pos:new U(x,L,z),target:new U(Z,ue,Me)}),la=((nh=(_a=document.fonts)==null?void 0:_a.check)==null?void 0:nh.call(_a,`italic 800 40px ${Ht}`))??!0,{car:An,body:ji,rainLight:ca,exhaust:Sr,wheelScreen:Fs,repaint:ha,frontWing:fa}=Vx({...C,lite:h});An.position.set(0,0,_t),u.add(An);{const x=new tn;fa.forEach(ue=>x.add(ue.clone())),x.scale.copy(ji.scale);const L=new tn;L.add(x);const z=new Ls().setFromObject(x).getCenter(new U);x.position.sub(z),L.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ"),L.updateMatrixWorld(!0);const Z=new Ls().setFromObject(L).min.y;L.position.set(-6.15,.22-Z,-9),u.add(L)}{const[x,L]=Qt(64,128),z=L.createRadialGradient(32,64,4,32,64,64);z.addColorStop(0,"rgba(0,0,0,0.55)"),z.addColorStop(.6,"rgba(0,0,0,0.25)"),z.addColorStop(1,"rgba(0,0,0,0)"),L.fillStyle=z,L.fillRect(0,0,64,128);const Z=new ar({map:D(x,{repeat:!1}),transparent:!0,depthWrite:!1});Z.polygonOffset=!0,Z.polygonOffsetFactor=-4,Z.polygonOffsetUnits=-8;const ue=new On(new zt(2.7,6.3).rotateX(-Math.PI/2),Z);ue.position.set(0,.002,_t+.05),ue.renderOrder=1,u.add(ue)}Be(An,"car",2.1,1.1,5.8,0,.55,.2),hi("car",An,{anchor:new U(0,1.35,_t+.4),pose:wn(3.6,1.35,_t+3.2,0,.5,_t)});const fi=[],ds=1.62,es=.91,yr=h?[640,360]:[768,432],xo={willReadFrequently:!0},ui={z:-Bt+.12,cy:2.79,w:5.8,h:2.3},Er=x=>({lang:p,font:Ht,index:x.index,total:e.length});{const x=new tn;u.add(x),e.forEach((L,z)=>{const Z=z%3,ue=Math.floor(z/3),Me=(Z-1)*1.78,Re=3.3-ue*1.03,Pe=ui.z,se=new tn;se.position.set(Me,Re,Pe),x.add(se);const oe=K("#0b0c0e",.35,.3);se.add(J(E(ds+.04,es+.04,.05),oe));const[De,ye]=Qt(yr[0],yr[1],xo),tt=D(De,{repeat:!1}),be=new ri({color:"#050608",roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.08,emissive:"#ffffff",emissiveMap:tt,emissiveIntensity:0}),de=J(new zt(ds,es),be,{cast:!1});de.position.z=.027,se.add(de),Be(se,L.id,ds,es,.3,0,0,.1);const Q=hi(L.id,se,{anchor:new U(Me-ds/2+.12,Re+es/2+.02,Pe),pose:wn(Me+.75,Re-.62,Pe+3.5,Me,Re-.05,Pe)}),Oe={p:L,index:z+1,st:Q,screenMat:be,tex:tt,canvas:De,g2d:ye,clock:l()*.2,x:Me,y:Re,z:Pe+.027,sphere:new po(new U(Me,Re,Pe),1)};rh(ye,De.width,De.height,L,{...Er(Oe),t:3}),fi.push(Oe),ie.push({mat:be,level:1,project:Oe})}),hi("projects",new tn,{anchor:new U(-2.72,4.02,ui.z),pose:()=>en()})}let _n,T;{_n=new tn,_n.position.set(-He+.45,1.02,-5),_n.rotation.y=Math.PI/2-.35,u.add(_n);const[x,L]=Qt(1024,512);L.fillStyle="#f1f2f4",L.fillRect(0,0,1024,512),L.fillStyle=_i,L.fillRect(0,300,1024,212),L.fillStyle=Vi,L.beginPath(),L.moveTo(0,300),L.bezierCurveTo(300,220,700,380,1024,280),L.lineTo(1024,320),L.bezierCurveTo(700,420,300,260,0,340),L.fill(),L.fillStyle=ir,L.fillRect(0,120,1024,18),L.font=`italic 800 120px ${Ht}`,L.textAlign="center",L.fillStyle=_i,L.fillText("77",256,250),L.fillText("77",768,250);const z=new ri({map:D(x,{repeat:!1}),roughness:.22,clearcoat:1,clearcoatRoughness:.05}),Z=J(new ys(.15,40,28),z);Z.scale.set(.95,1,1.14),Z.position.y=.17,_n.add(Z);const ue=J(new ys(.13,32,16,0,Math.PI*2,Math.PI*.55,Math.PI*.35),z);ue.scale.set(1.05,1,1.2),ue.position.set(0,.13,.03),_n.add(ue),_n.add(J(new Fn(.1,.11,.03,24),w.black).translateY(.015)),T=new tn,T.position.set(0,.19,0),_n.add(T);const Me=new ri({color:"#0a0c12",roughness:.04,metalness:.6,clearcoat:1,iridescence:.6,iridescenceIOR:1.5}),Re=J(new ys(.153,40,16,Math.PI/2-.95,1.9,Math.PI*.4,Math.PI*.2),Me);Re.scale.set(.97,1.02,1.16),Re.position.set(0,-.02,0),T.add(Re),_n.add(J(E(.14,.02,.06),w.black).translateY(.31).translateZ(-.12)),Be(_n,"profile",.5,.5,.5,0,.18,0);let Pe=_n.rotation.y;hi("profile",_n,{anchor:new U(-He+.45,1.5,-5),pose:wn(-4.5,1.55,-3,-He+.45,1.18,-5),update:(se,oe)=>{let ye=Math.atan2(m.position.x-_n.position.x,m.position.z-_n.position.z)-Pe;ye=Math.atan2(Math.sin(ye),Math.cos(ye)),_n.rotation.y=Pe+ye*se.s,_n.position.y=1.02+.05*Math.sin(se.s*Math.PI)+.03*se.s,T.rotation.x=-1*Wi(se.s,.4,1)}})}let G,ce;{const x=new tn;x.position.set(He-2,0,-1.4),x.rotation.y=-.55,u.add(x);const L=J(E(.9,.04,.6),w.worktop);L.position.y=1.08,x.add(L);const z=J(E(.08,1.06,.08),w.darkSteel);z.position.y=.53,x.add(z);const Z=J(E(.6,.04,.5),w.darkSteel);Z.position.y=.02,x.add(Z);const ue=J(E(.34,.015,.24),w.darkSteel);ue.position.set(-.2,1.11,.02),x.add(ue);const[Me,Re]=Qt(256,160);Re.fillStyle="#0b1019",Re.fillRect(0,0,256,160),Re.strokeStyle="#4cd964",Re.lineWidth=3,Re.beginPath();for(let be=0;be<64;be++)Re.lineTo(be*4,80+Math.sin(be*.6)*30*Math.sin(be*.13));Re.stroke();const Pe=new nn({color:"#000",emissive:"#fff",emissiveMap:D(Me,{repeat:!1}),emissiveIntensity:0});ie.push({mat:Pe,level:.9});const se=J(new zt(.32,.2),Pe,{cast:!1});se.position.set(-.2,1.22,-.1),se.rotation.x=-.25,x.add(se);const oe=J(E(.34,.22,.01),w.darkSteel);oe.position.set(-.2,1.22,-.107),oe.rotation.x=-.25,x.add(oe),G=new tn,G.position.set(.2,1.1,.05),x.add(G);const De=J(new Es(.095,.012,10,32,Math.PI),w.black);De.position.y=.09,De.rotation.y=Math.PI/2,De.rotation.x=Math.PI/2,De.rotation.set(0,Math.PI/2,0),G.add(De);for(const be of[-1,1]){const de=J(new Fn(.05,.05,.045,24).rotateX(Math.PI/2),w.black);de.position.set(0,.06,be*.095),G.add(de);const Q=J(new Fn(.04,.04,.02,20).rotateX(Math.PI/2),w.fabric);Q.position.set(0,.06,be*.07),G.add(Q);const Oe=J(new Fn(.035,.035,.005,20).rotateX(Math.PI/2),w.red);Oe.position.set(0,.06,be*.12),G.add(Oe)}const ye=[[0,.06,.12],[.06,.04,.13],[.12,.02,.1]].map(be=>new U(...be));G.add(J(new gr(new ea(ye),12,.005,6),w.black)),ce=new nn({color:"#0a2010",emissive:"#4cd964",emissiveIntensity:0});const tt=J(new ys(.012,12,8),ce,{cast:!1});tt.position.set(.125,.02,.098),G.add(tt),Be(x,"principles",.9,.5,.7,0,1.25,0),hi("principles",x,{anchor:new U(He-2,1.55,-1.4),pose:wn(He-3.6,1.7,1.3,He-2,1.2,-1.4),update:(be,de,Q)=>{const Oe=be.s;G.position.y=1.1+.16*Wi(Oe,0,.7),G.rotation.z=.35*Oe,G.rotation.y=Oe*Math.sin(Q*1.6)*.25,ce.emissiveIntensity=Oe>.5?Math.sin(Q*9)>0?3:.4:0}})}let te,ae,Qe;const ht=(x,L,z)=>{x.fillStyle="#f6f7f8",x.fillRect(0,0,L,z),x.fillStyle="#1e2a52",x.font=`800 56px ${Ht}`,x.fillText("RUN PLAN · FP1",48,96),x.fillStyle=Vi,x.fillRect(48,116,420,6),[["1","INSTALL LAP","M"],["2","AERO RAKES ×3","M"],["3","BALANCE · BRAKE MAP","M"],["4","QUALI SIM","S"],["5","LONG RUN 12 LAPS","H"],["6","PIT STOP PRACTICE","—"]].forEach(([ue,Me,Re],Pe)=>{const se=190+Pe*62;x.fillStyle="#1e2a52",x.font=`700 38px ${Ht}`,x.fillText(ue,56,se),x.fillStyle="#2b2f36",x.font=`600 36px ${Ht}`,x.fillText(Me,110,se),x.fillStyle=Re==="S"?"#e8453c":Re==="H"?"#9aa0a8":Re==="M"?"#d7a91f":"#2b2f36",x.font=`800 36px ${Ht}`,x.fillText(Re,L-110,se)}),x.fillStyle="#6a7180",x.font=`500 26px ${Ht}`,x.fillText(p==="en"?"Flip the board: career →":"뒷면: 경력 →",48,z-40)},je=(x,L,z)=>{x.fillStyle="#f6f7f8",x.fillRect(0,0,L,z),x.fillStyle="#1e2a52",x.font=`800 56px ${Ht}`,x.fillText(p==="en"?"CAREER · RESEARCH":"경력 · 연구",48,96),x.fillStyle=Vi,x.fillRect(48,116,420,6),t.slice(0,6).forEach((ue,Me)=>{const Re=196+Me*70;x.fillStyle=Me===0?Vi:"#1e2a52",x.beginPath(),x.arc(64,Re-12,9,0,Math.PI*2),x.fill(),x.fillStyle="#20242b",x.font=`700 34px ${Ht}`;const Pe=p==="en"?ue.orgEn:ue.orgKo;x.fillText(Pf(x,Pe||"",L-520,1)[0],92,Re),x.fillStyle="#5b6372",x.font=`500 28px ${Ht}`,x.textAlign="right";const se=p==="en"?String(ue.period||"").replace("현재","present").replace(/개월/g," mo").replace(/년/g," yr"):ue.period;x.fillText(se||"",L-48,Re),x.textAlign="left"})},nt={};{const x=new tn;x.position.set(-He+2.3,0,-1.3),x.rotation.y=.55,u.add(x);for(const oe of[-1,1]){const De=J(E(.05,1.9,.05),w.alu);De.position.set(oe*.82,.99,0),x.add(De);const ye=J(E(.06,.05,.6),w.alu);ye.position.set(oe*.82,.08,0),x.add(ye);for(const tt of[-1,1]){const be=J(new Fn(.035,.035,.03,12).rotateZ(Math.PI/2),w.rubber);be.position.set(oe*.82,.035,tt*.26),x.add(be)}}te=new tn,te.position.set(0,1.3,0),x.add(te);const L=J(E(1.56,1.06,.03),w.alu);te.add(L);const z=1024,Z=700,[ue,Me]=Qt(z,Z),[Re,Pe]=Qt(z,Z);ht(Me,z,Z),je(Pe,z,Z),nt.front={cv:ue,g:Me,tex:D(ue,{repeat:!1})},nt.back={cv:Re,g:Pe,tex:D(Re,{repeat:!1})},ae=J(new zt(1.5,1),K("#ffffff",.25,0,{map:nt.front.tex}),{cast:!1}),ae.position.z=.017,te.add(ae),Qe=J(new zt(1.5,1).rotateX(Math.PI),K("#ffffff",.25,0,{map:nt.back.tex}),{cast:!1}),Qe.position.z=-.017,te.add(Qe);const se=J(E(1.4,.03,.08),w.alu);se.position.set(0,-.53,.04),te.add(se),Be(x,"career",1.7,1.9,.5,0,1,0),hi("career",x,{anchor:new U(-He+2.3,2,-1.3),pose:wn(-3,1.6,2.3,-He+2.3,1.25,-1.3),update:oe=>{te.rotation.x=Math.PI*Ja(oe.s)}})}let ft,bt=[],Nt;const ut=[],Ft=(x,L,z,Z)=>{x.fillStyle="#121418",x.fillRect(0,0,z,Z),x.strokeStyle="#c9a94a",x.lineWidth=4,x.strokeRect(4,4,z-8,Z-8),x.fillStyle="#e8d9a8",x.textAlign="center",x.font=`700 30px ${Ht}`,x.fillText(Pf(x,p==="en"?L.nameEn:L.nameKo,z-24,1)[0],z/2,52),x.fillStyle="#9f8f62",x.font=`500 24px ${Ht}`,x.fillText(L.date||"",z/2,88),x.textAlign="left"};{const x=new tn;x.position.set(He-.32,0,-12.6),x.rotation.y=-Math.PI/2,u.add(x);const L=1.7,z=2.05,Z=.5,ue=K("#16181d",.4,.3),Me=J(E(L,z,.03),ue);Me.position.set(0,z/2,-Z/2),x.add(Me);for(const de of[-1,1]){const Q=J(E(.04,z,Z),ue);Q.position.set(de*L/2,z/2,0),x.add(Q)}for(const de of[.04,z]){const Q=J(E(L,.08,Z),ue);Q.position.set(0,de,0),x.add(Q)}const Re=[.55,1.05,1.55];Re.forEach(de=>{const Q=J(E(L-.08,.015,Z-.06),le,{cast:!1});Q.position.set(0,de,0),x.add(Q)}),Nt=new nn({color:"#fff",emissive:"#fff3dc",emissiveIntensity:.6});const Pe=J(E(L-.1,.015,.03),Nt,{cast:!1,receive:!1});Pe.position.set(0,z-.06,Z/2-.08),x.add(Pe),ft=new tn,ft.position.set(-L/2,0,Z/2),x.add(ft);const se=J(E(L-.02,z-.1,.012),le,{cast:!1});se.position.set(L/2,z/2,0),ft.add(se);const oe=J(E(.02,.3,.03),w.alu);oe.position.set(L-.08,z/2,.025),ft.add(oe);const De=new ri({color:"#d9b24c",roughness:.18,metalness:1,clearcoat:.4}),ye=new ri({color:"#d7dbe0",roughness:.15,metalness:1}),tt=de=>{const Q=[[0,0],[.07,0],[.07,.03],[.025,.045],[.018,.12],[.03,.15],[.08,.19],[.095,.26],[.09,.27],[.075,.2],[0,.17]].map(([Oe,F])=>new Ae(Oe*de,F*de));return new ra(Q,32)};(n.length?n:[{nameKo:"",nameEn:"",date:""}]).slice(0,6).forEach((de,Q)=>{const Oe=Math.floor(Q/2),F=Q%2,re=Re[Math.min(Oe,2)]+.01,Je=(F?.42:-.42)+(Oe%2?.08:-.08),Ue=new tn;Ue.position.set(Je,re,-.02),x.add(Ue);const it=J(E(.16,.06,.16),w.black);it.position.y=.03,Ue.add(it);const St=J(tt(Q%3===0?1.4:1.15),Q%2?ye:De);St.position.y=.06,Ue.add(St),bt.push(Ue);const[Et,ot]=Qt(256,112);Ft(ot,de,256,112);const Dt=D(Et,{repeat:!1}),hn=J(new zt(.3,.13),K("#ffffff",.35,.2,{map:Dt}),{cast:!1});hn.position.set(Je,re+.07,.15),hn.rotation.x=-.25,x.add(hn),ut.push({c:de,cv:Et,g:ot,tex:Dt})}),Be(x,"certs",L,z,Z+.2,0,z/2,0),hi("certs",x,{anchor:new U(He-.32,z+.35,-12.6),pose:wn(3,1.8,-10.2,He-.4,1.1,-12.6),update:(de,Q)=>{ft.rotation.y=-1.75*Ja(de.s),bt.forEach((Oe,F)=>Oe.rotation.y+=Q*(.15+de.s*1.4)*(F%2?-1:1)),Nt.emissiveIntensity=.6+de.s*2.5}})}let jt,Kt,Xt;const vn=(x,L,z)=>{x.fillStyle="#070a10",x.fillRect(0,0,L,z);let Z=1/0,ue=-1/0,Me=1/0,Re=-1/0;va.forEach(([De,ye])=>{Z=Math.min(Z,De),ue=Math.max(ue,De),Me=Math.min(Me,ye),Re=Math.max(Re,ye)});const Pe=Math.min(L*.5/(ue-Z),z*.7/(Re-Me)),se=L*.68-(Z+ue)/2*Pe,oe=z*.5-(Me+Re)/2*Pe;x.strokeStyle="#2d3a55",x.lineWidth=16,x.lineJoin="round",x.beginPath(),va.forEach(([De,ye],tt)=>tt?x.lineTo(se+De*Pe,oe+ye*Pe):x.moveTo(se+De*Pe,oe+ye*Pe)),x.closePath(),x.stroke(),x.strokeStyle="#ffffff",x.lineWidth=4,x.stroke(),x.fillStyle=ol,x.beginPath(),x.arc(se+va[0][0]*Pe,oe+va[0][1]*Pe,10,0,Math.PI*2),x.fill(),x.fillStyle="#ffffff",x.font=`800 54px ${Ht}`,x.fillText(p==="en"?"PADDOCK LOUNGE":"패독 라운지",48,110),x.fillStyle="#8ea0bb",x.font=`600 30px ${Ht}`,x.fillText("SHANGHAI INTERNATIONAL CIRCUIT",48,160),x.fillStyle=ir,x.font=`800 36px ${Ht}`,x.fillText(p==="en"?"PRESS START ▶":"시작하려면 누르세요 ▶",48,z-70)};{const x=new tn;x.position.set(-He+2.1,0,-12.2),x.rotation.y=.18,u.add(x);for(const de of[-1,1]){const Q=J(E(.06,.06,1.5),w.alu);Q.position.set(de*.3,.05,0),x.add(Q)}for(const de of[-.7,.7]){const Q=J(E(.66,.06,.06),w.alu);Q.position.set(0,.05,de),x.add(Q)}const L=K("#15171b",.6),z=J(v(.48,.1,.5,.04),L);z.position.set(0,.32,.35),x.add(z);const Z=J(v(.48,.7,.1,.045),L);Z.position.set(0,.62,.62),Z.rotation.x=.3,x.add(Z);for(const de of[-1,1]){const Q=J(v(.08,.5,.36,.035),L);Q.position.set(de*.25,.58,.55),Q.rotation.x=.3,x.add(Q)}const ue=J(E(.3,.26,.4),w.alu);ue.position.set(0,.17,.4),x.add(ue);const Me=J(E(.12,.55,.12),w.alu);Me.position.set(0,.35,-.35),x.add(Me);const Re=J(E(.22,.14,.24),w.black);Re.position.set(0,.68,-.32),x.add(Re),jt=new tn,jt.position.set(0,.72,-.18),jt.rotation.x=-.2,x.add(jt),jt.add(J(E(.3,.14,.03),w.black));for(const de of[-1,1]){const Q=J(new Fn(.03,.03,.15,12),L);Q.position.x=de*.16,jt.add(Q)}const Pe=J(E(.3,.16,.06),w.darkSteel);Pe.position.set(0,.15,-.62),Pe.rotation.x=-.6,x.add(Pe);const[se,oe]=Qt(1024,576);vn(oe,1024,576),Xt={cv:se,g:oe,tex:D(se,{repeat:!1})},Kt=new ri({color:"#050608",roughness:.14,clearcoat:1,clearcoatRoughness:.08,emissive:"#ffffff",emissiveMap:Xt.tex,emissiveIntensity:.04});const De=J(E(1.25,.72,.05),w.black);De.position.set(0,1.12,-1.05),x.add(De);const ye=J(new zt(1.2,.675),Kt,{cast:!1});ye.position.set(0,1.12,-1.022),x.add(ye);const tt=J(E(.06,.8,.06),w.darkSteel);tt.position.set(0,.4,-1.1),x.add(tt);const be=J(E(.7,.04,.3),w.darkSteel);be.position.set(0,.02,-1.1),x.add(be),Be(x,"paddock",1.3,1.5,2,0,.75,-.2),hi("paddock",x,{anchor:new U(-He+2.1,1.75,-12.6),pose:wn(-2.6,1.9,-8.6,-He+2.1,.95,-12.3),update:(de,Q,Oe)=>{Kt.emissiveIntensity=.04+1.25*Wi(de.s,.05,.4)*(.94+.06*Math.sin(Oe*40)),jt.rotation.z=de.s*Math.sin(Oe*2.4)*.9}})}const dt=[];{const x=new tn;x.position.set(0,0,12.7),u.add(x);const L=J(E(6.6,.12,1.5),w.darkSteel);L.position.set(0,1,0),x.add(L);for(const oe of[-3.1,3.1])for(const De of[-.6,.6]){const ye=J(E(.1,1,.1),w.darkSteel);ye.position.set(oe,.5,De),x.add(ye)}for(let oe=0;oe<4;oe++){const De=J(E(.8,.05,.26),w.darkSteel);De.position.set(-3.6,.22+oe*.24,-.4+oe*.22),x.add(De)}for(let oe=0;oe<6;oe++)we(-2.5+oe+(oe%2?.05:-.04),1.06,12.7-.22+oe%3*.05,(oe%2?.12:-.08)+(oe===3?.35:0),()=>pe(.6));const z=he("#f4f7ff",2.2);f.push(z);for(let oe=0;oe<6;oe++)k(.5,.02,.08,z,-2.5+oe,3.38,12.7+.35,{cast:!1,receive:!1});const Z=J(E(6.4,.06,.5),w.worktop);Z.position.set(0,1.85,.45),x.add(Z);const ue=J(E(6.4,.85,.04),K(_i,.5));ue.position.set(0,1.45,.7),x.add(ue);const Me=oe=>{const[De,ye]=Qt(512,288);ye.fillStyle="#060910",ye.fillRect(0,0,512,288),ye.fillStyle="#9fb0c8",ye.font=`600 22px ${Ht}`;const tt=si(300+oe);if(oe===0){ye.fillText("PIT WALL · #77 · GAPS",20,34);for(let be=0;be<3;be++){ye.strokeStyle=[ol,"#4cd964",ir][be],ye.lineWidth=3,ye.beginPath();let de=90+be*62;for(let Q=0;Q<40;Q++)de+=(tt()-.5)*9-(be===1?.5:-.3),Q?ye.lineTo(20+Q*12,de):ye.moveTo(20,de);ye.stroke()}}else if(oe===1)ye.fillText("TIMING · LAP 23 / 56",20,34),[77,4,16,81,1,63,44].forEach((de,Q)=>{const Oe=66+Q*31;ye.fillStyle=de===77?"rgba(54,113,198,0.45)":Q%2?"#0c1119":"#080c13",ye.fillRect(16,Oe-22,480,29),ye.fillStyle="#6f7d93",ye.font=`700 20px ${Ht}`,ye.fillText(String(Q+1),26,Oe),ye.fillStyle="#ffffff",ye.fillText(`#${de}`,70,Oe),ye.textAlign="right",ye.fillStyle=Q?"#c9d3e2":ir,ye.fillText(Q?`+${(Q*1.7+tt()*1.2).toFixed(3)}`:"LEADER",486,Oe),ye.textAlign="left"});else{ye.fillText("WEATHER · TRACK 31°C",20,34),ye.fillStyle="#0d1a14",ye.fillRect(20,50,472,220);for(let be=0;be<7;be++){const de=80+tt()*360,Q=80+tt()*170,Oe=20+tt()*50,F=ye.createRadialGradient(de,Q,0,de,Q,Oe);F.addColorStop(0,"rgba(76,217,100,0.55)"),F.addColorStop(1,"rgba(76,217,100,0)"),ye.fillStyle=F,ye.fillRect(de-Oe,Q-Oe,Oe*2,Oe*2)}ye.strokeStyle="rgba(255,255,255,0.5)",ye.lineWidth=2,ye.strokeRect(220,140,70,40)}return D(De,{repeat:!1})},Re=[Me(0),Me(1),Me(2)];for(let oe=0;oe<6;oe++){const De=new nn({color:"#000",emissive:"#fff",emissiveMap:Re[[1,0,2,1,0,2][oe]],emissiveIntensity:0,roughness:.55});dt.push(De);const ye=-2.5+oe,tt=J(E(.62,.38,.04),w.black);tt.position.set(ye,2.15,.48),tt.rotation.x=.12,x.add(tt);const be=J(new zt(.58,.33),De,{cast:!1});be.position.set(ye,2.15,.457),be.rotation.set(.12,Math.PI,0),x.add(be)}const Pe=J(E(7,.1,2.2),K(_i,.5));Pe.position.set(0,3.45,.1),x.add(Pe);const se=J(E(7,.28,.06),w.red);se.position.set(0,3.36,-1),x.add(se);for(const oe of[-3.3,3.3]){const De=J(E(.08,2.4,.08),w.darkSteel);De.position.set(oe,2.25,.9),x.add(De)}Be(x,"pitwall",7,3.6,2.2,0,1.8,0),hi("pitwall",x,{anchor:new U(0,4,12.7),pose:wn(2.4,2.4,6.2,0,1.9,12.7),update:(oe,De)=>{dt.forEach(ye=>ye.emissiveIntensity=Ms(ye.emissiveIntensity,(zs?.8:0)+oe.s*.9,6,De))}})}Se.forEach(({mat:x,cast:L,receive:z,geos:Z})=>{const ue=Ex(Z,!1);if(Z.forEach(Re=>Re.dispose()),!ue)return;const Me=J(ue,x,{cast:L,receive:z});Me.matrixAutoUpdate=!1,u.add(Me)}),Se.clear();const Pn=wn(4.6,2.4,9.8,-.9,.85,-5.6),Wt=wn(3.2,2,5.6,-.4,.8,-6.6),In={get pitlane(){return m.aspect<.8?Wt:Pn},inside:wn(-3.9,2.3,-14.6,1.2,.9,-2.5),top:wn(6.4,4.6,-.9,-.6,.2,-8.2)};let an="pitlane";const Yt=new hx(m,g.domElement);Yt.enableDamping=!0,Yt.dampingFactor=.08,Yt.rotateSpeed=.5,Yt.zoomSpeed=.8,Yt.panSpeed=.7,Yt.screenSpacePanning=!0,Yt.minDistance=.6,Yt.maxDistance=20,Yt.maxPolarAngle=Math.PI*.56;const $n=wn(9.5,2.6,15.5,-.4,1.4,-6.5),di=r&&!s?$n:In.pitlane;m.position.copy(di.pos),Yt.target.copy(di.target),Yt.update();let vt=null;const qt=(x,L=1100,z=null)=>{if(x){if(L<=0||s){vt=null,m.position.copy(x.pos),Yt.target.copy(x.target),Yt.update(),z==null||z();return}vt={from:m.position.clone(),fromT:Yt.target.clone(),pose:x,start:performance.now(),ms:L,then:z}}},Xn=_t-2.7,en=()=>{const x=Math.tan(Ts.degToRad(m.fov/2)),L=m.aspect,z=L<1?.42:.68,Z=Hn(Math.max(ui.w/2/(.92*x*L),ui.h/2/(z*x)),3,Xn-.35-ui.z);return wn(0,ui.cy,ui.z+Z,0,ui.cy,ui.z)},on=x=>{const L=Math.tan(Ts.degToRad(m.fov/2)),z=Math.max(es/2/L,ds/2/(L*m.aspect));return wn(x.x,x.y,x.z+z,x.x,x.y,x.z)};let un=null;const ua=()=>{const x=m.position,L=Yt.target;x.z<-.25?(x.x=Hn(x.x,-He+.25,He-.25),x.y=Hn(x.y,.25,It-.3),x.z=Math.max(x.z,-Bt+.4)):(x.x=Hn(x.x,-22,22),x.y=Hn(x.y,.3,10),x.z=Math.min(x.z,13.4)),L.x=Hn(L.x,-He,He),L.y=Hn(L.y,0,It-.2),L.z=Hn(L.z,-Bt+.2,13.4)};let Os=0,da=0,Bs=0,ts={w:1,h:1};const Pc=()=>{Math.abs(Os)<.5&&Math.abs(Bs)<.5?m.clearViewOffset():m.setViewOffset(ts.w,ts.h,Os/2,Bs,ts.w,ts.h)},Lc=()=>{const x=Math.max(1,i.clientWidth),L=Math.max(1,i.clientHeight);if(ts={w:x,h:L},g.setSize(x,L,!1),M==null||M.setSize(x,L),y==null||y.setSize(x/2,L/2),m.aspect=x/L,m.fov=x/L<.8?58:x/L<1.2?48:38,m.updateProjectionMatrix(),Pc(),A&&A.uniforms.uRes.value.set(x,L),R){const z=g.getPixelRatio(),Z=Math.tan(Ts.degToRad(m.fov/2));R.uniforms.uRes.value.set(x*z,L*z),R.uniforms.uK.value=.5*(.024/(4*Z*Z*_))*L*z,R.uniforms.uMax.value=10*z}if(et){const z=g.getPixelRatio();et.getRenderTarget().setSize(Math.round(x*z*.5),Math.round(L*z*.5))}};Lc(),di!==$n&&qt(In.pitlane,0);const Du=()=>{if(!vt)if(un){const x=fi.find(L=>L.p.id===un);x&&qt(on(x),0)}else Kn==="projects"?qt(en(),0):!Kn&&an==="pitlane"&&cn>50&&qt(In.pitlane,0)},Dc=new ResizeObserver(()=>{Lc(),Du()});Dc.observe(i);const br=new Map;let Bn=null;const Ic=new d0,Nc=new Ae;let Mo=!1,Uc=null,ti=null,ns=performance.now();const zn=g.domElement,Fc=x=>{const L=zn.getBoundingClientRect();Nc.set((x.clientX-L.left)/L.width*2-1,-((x.clientY-L.top)/L.height)*2+1)},Oc=()=>{Ic.setFromCamera(Nc,m);const x=Ic.intersectObjects(qe,!1)[0];return x?x.object.userData.id:null},Bc=x=>{var L;x!==Uc&&(Uc=x,zn.style.cursor=x?"pointer":"",(L=o.onHover)==null||L.call(o,x))},zc=x=>{x.pointerType==="mouse"&&(Fc(x),Mo=!0)},kc=()=>Bc(null),Hc=x=>{ti={x:x.clientX,y:x.clientY,t:performance.now(),button:x.button},vt=null,ns=performance.now()},Gc=x=>{var ue;if(!ti)return;const L=Math.hypot(x.clientX-ti.x,x.clientY-ti.y),z=performance.now()-ti.t<700,Z=ti.button===0;ti=null,!(L>6||!z||!Z)&&(Fc(x),(ue=o.onSelect)==null||ue.call(o,Oc()))},Vc=x=>{var L;!ti||Math.hypot(x.clientX-ti.x,x.clientY-ti.y)<=6||(ns=performance.now(),an&&(an=null,(L=o.onViewChange)==null||L.call(o,null)))},Wc=()=>{var x;ns=performance.now(),vt=null,an&&(an=null,(x=o.onViewChange)==null||x.call(o,null))};zn.addEventListener("pointermove",zc),zn.addEventListener("pointermove",Vc),zn.addEventListener("pointerleave",kc),zn.addEventListener("pointerdown",Hc),zn.addEventListener("pointerup",Gc),zn.addEventListener("wheel",Wc,{passive:!0});const So=6.2;let Ln=-1;const Iu=x=>{if(x<0||x>So)return 0;if(x<.5)return 220+180*Math.sin(x*70)**2;const L=Wi(x,.5,.85)*(1-Wi(x,5.4,6)),z=(Z,ue,Me)=>Me*Math.exp(-(((x-Z)/ue)**2));return L*(4100+120*Math.sin(x*23)+z(.78,.12,2400)+z(1.95,.2,7600)+z(3.25,.24,8700))},Nu=()=>{Ln>=0&&Ln<So-.8||(Ln=0)},yo=new U;let pa=performance.now(),Eo=!1,Xc=!1,Ii=0,bo=0,cn=r&&!s?0:99,zs=cn>50,Kn=null,ks=null,Tr=null;const To=performance.now(),ma=[80.4,79.8,81.2,80.6],Uu=x=>{if(cn>50||!At&&cn<.01&&performance.now()-To<2500)return;cn+=x,Lt.forEach((Z,ue)=>{const Me=.35+(3-ue)*.22,Re=cn-Me;Z.emissiveIntensity=Re<0?0:Re<.14?Math.sin(Re*160)>0?Ge:.2:Ge}),$t.emissiveIntensity=Lt[2].emissiveIntensity;const L=Wi(cn,.4,1.4);ee.forEach(Z=>Z.intensity=Ee*L),We.intensity=rt*L,us.uniforms.uLevel.value=ci*L,Ze.intensity=fe*Wi(cn,.9,1.6),q.intensity=Y*(.4+.6*L),cn>1.7&&!zs&&(zs=!0);const z=Ja(Hn(cn/3.4,0,1));Yc||(m.position.lerpVectors($n.pos,In.pitlane.pos,z),Yt.target.lerpVectors($n.target,In.pitlane.target,z)),cn>3.6&&(cn=99)};let Yc=!1;const wr=()=>{cn=99,zs=!0,Lt.forEach(x=>x.emissiveIntensity=Ge),$t.emissiveIntensity=Ge,ee.forEach(x=>x.intensity=Ee),We.intensity=rt,us.uniforms.uLevel.value=ci,Ze.intensity=fe,q.intensity=Y};cn>50&&wr();const qc=new pr,Zc=new Vt,Fu=[],Ou=x=>{var Re;const L=(Re=Ei.get("projects"))==null?void 0:Re.hover;if(ie.forEach((Pe,se)=>{let oe=0;if(zs)if(Pe.project){const ye=Pe.project.st;oe=Pe.project.p.id===un?1:ye.hover||L?1.22:1}else oe=Pe.level;const De=cn<50?Hn((cn-1.6-se*.07)/.25,0,1):1;Pe.mat.emissiveIntensity=Ms(Pe.mat.emissiveIntensity,oe*De,8,x)}),s||!zs)return;const z=Kn==="projects";Zc.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),qc.setFromProjectionMatrix(Zc);const Z=Fu;if(Z.length=0,fi.forEach(Pe=>{Pe.clock+=x;const se=Pe.p.id===un?30:z?h?12:20:h?5:8;if(Pe.late=Pe.clock*se,!(Pe.late<1)){if(!qc.intersectsSphere(Pe.sphere)){Pe.clock=0;return}Z.push(Pe)}}),!Z.length)return;Z.sort((Pe,se)=>(se.p.id===un)-(Pe.p.id===un)||se.late-Pe.late);const ue=performance.now()/1e3,Me=Math.min(Z.length,z&&!h?2:1);for(let Pe=0;Pe<Me;Pe++){const se=Z[Pe];se.clock=0,$u(se.g2d,se.canvas.width,se.canvas.height,se.p,ue,Er(se)),se.tex.needsUpdate=!0}},Bu=x=>{Ei.forEach(L=>{var z;L.s=Ms(L.s,L.sel?1:0,5,x),L.h=Ms(L.h,L.hover&&!L.sel?1:0,10,x),L.rim.value=L.h*.55+(L.sel?.08:0),(z=L.update)==null||z.call(L,L,x,Ii)})},zu=x=>{Ln>=0&&(Ln+=x),Ln>So&&(Ln=-1);const L=Iu(Ln),z=L/12800,Z=Ln>=0&&L>600;ji.position.y=Z?.0025*Math.sin(Ii*97)*(.4+z):0,ji.rotation.z=Z?.004*Math.sin(Ii*53)*(.3+z):0,ji.rotation.x=Ln>=0&&Ln<.9?-.006*Wi(Ln,.45,.6)*(1-Wi(Ln,.6,.9)):0,ca.emissiveIntensity=Z?Ii*4%1<.5?7:.4:0,Sr.emissiveIntensity=Z?.3+z*z*4:Ms(Sr.emissiveIntensity,0,2,x),Fs.emissiveIntensity=Z?1.6:.25;const ue=Hn(1-m.position.distanceTo(An.position)/9,0,1),Me=Z?(.0015+z*.006)*ue:0;return yo.set(Math.sin(Ii*71)*Me,Math.sin(Ii*89+1)*Me,0),L},ku=(x,L)=>{if(cn<50&&(ti||vt)&&(Yc=!0),vt){const ue=Hn((L-vt.start)/vt.ms,0,1),Me=Ja(ue);if(m.position.lerpVectors(vt.from,vt.pose.pos,Me),Yt.target.lerpVectors(vt.fromT,vt.pose.target,Me),ue>=1){const Re=vt.then;vt=null,Re==null||Re()}}if(cn>50&&!s&&!Kn&&!vt&&!ti&&L-ns>7e3){Tr===null&&(Tr={base:Yt.getAzimuthalAngle(),t0:L});const ue=Tr.base+.12*Math.sin((L-Tr.t0)/1e3*.1),Me=m.position.clone().sub(Yt.target).applyAxisAngle(Af,ue-Yt.getAzimuthalAngle());m.position.copy(Yt.target).add(Me)}else Tr=null;Yt.update(x),ua(),Os=Ms(Os,da,6,x),Math.abs(Os-da)<.5&&(Os=da);const Z=Kn==="projects"&&!un?ts.h*(m.aspect<1?.2:.07):0;Bs=Ms(Bs,Z,5,x),Math.abs(Bs-Z)<.5&&(Bs=Z),Pc()},Hs=new U,$c=new Map;let Ar=1/0;const Hu=x=>{const L=ts.w,z=ts.h;Ar+=x,Ar>.5&&(Ar=0,br.forEach(({el:Me},Re)=>{const Pe=Me.firstElementChild;Pe&&Pe.offsetWidth&&$c.set(Re,[Pe.offsetWidth,Pe.offsetHeight])}));const Z=[];br.forEach((Me,Re)=>{const{el:Pe,pos:se}=Me;if(Hs.copy(se).project(m),!(Hs.z<1&&Math.abs(Hs.x)<1.1&&Math.abs(Hs.y)<1.1)){Pe.dataset.off!=="1"&&(Pe.dataset.off="1",Pe.style.visibility="hidden");return}Pe.dataset.off!=="0"&&(Pe.dataset.off="0",Pe.style.visibility="visible");const De=(Hs.x*.5+.5)*L,ye=(-Hs.y*.5+.5)*z,tt=m.position.distanceTo(se);Pe.style.transform=`translate3d(${De.toFixed(1)}px, ${ye.toFixed(1)}px, 0)`,Pe.style.zIndex=String(9e3-Math.round(tt*10)),Pe.style.setProperty("--fade",Hn(1.3-tt/26,.6,1).toFixed(2)),Z.push({id:Re,entry:Me,x:De,y:ye})}),Z.sort((Me,Re)=>Re.y-Me.y);const ue=[];Z.forEach(({id:Me,entry:Re,x:Pe,y:se})=>{const[oe,De]=$c.get(Me)||[120,28],ye=Pe-oe/2,tt=Pe+oe/2;let be=0;for(let Oe=0;Oe<8;Oe++){const F=se-10-be-De,re=se-10-be,Je=ue.find(Ue=>ye<Ue.right+4&&tt>Ue.left-4&&F<Ue.bottom+3&&re>Ue.top-3);if(!Je)break;be=se-10-(Je.top-3)}be=Math.min(be,140),ue.push({left:ye,right:tt,top:se-10-be-De,bottom:se-10-be});const de=Re.lift??be,Q=Math.abs(be-de)<.5?be:de+(be-de)*Math.min(1,x*14);(Re.lift===void 0||Math.abs(Q-Re.lift)>.05)&&(Re.lift=Q,Re.el.style.setProperty("--lift",`${Q.toFixed(1)}px`))})},Kc=x=>String(Math.max(0,Math.floor(x))).padStart(2,"0"),Gu=(x,L)=>{if(bo+=x,!Bn||bo<.08)return;bo=0;const z=Hn(L/13e3,0,1);if(Bn.rpm&&(Bn.rpm.textContent=String(Math.round(L/10)*10).replace(/\B(?=(\d{3})+(?!\d))/g,",")),Bn.rpmBar&&(Bn.rpmBar.style.transform=`scaleX(${z.toFixed(3)})`),Bn.engine){const Z=Ln<0?"OFF":Ln<.6?"CRANK":L>7e3?"BLIP":Ln>5.3?"CUT":"IDLE";Bn.engine.textContent!==Z&&(Bn.engine.textContent=Z),Bn.engine.dataset.on=Ln>=0?"1":"0"}if(["tFL","tFR","tRL","tRR"].forEach((Z,ue)=>{ma[ue]=Hn(ma[ue]+(l()-.5)*.18+(80.5-ma[ue])*.02,78,83),Bn[Z]&&(Bn[Z].textContent=`${ma[ue].toFixed(1)}°`)}),Bn.clock){const Z=Math.max(0,3600-(performance.now()-To)/1e3);Bn.clock.textContent=`${Kc(Z/60)}:${Kc(Z%60)}`}};let Rr=null;const Vu=.45,Wu=8,Xu=(x=Wu)=>{const L=new ws(g),z={leds:Lt.map(ue=>ue.emissiveIntensity),box:$t.emissiveIntensity,rects:ee.map(ue=>ue.intensity),spot:Ze.intensity,hemi:q.intensity};Lt.forEach(ue=>ue.emissiveIntensity=Ge*x),$t.emissiveIntensity=Ge*x,ee.forEach(ue=>ue.intensity=Ee),Ze.intensity=fe,q.intensity=I,An.visible=!1;const Z=et==null?void 0:et.onBeforeRender;et&&(et.onBeforeRender=()=>{}),Rr=L.fromScene(u,0,.05,60,{size:256,position:new U(0,.75,_t)}),et&&(et.onBeforeRender=Z),An.visible=!0,Lt.forEach((ue,Me)=>ue.emissiveIntensity=z.leds[Me]),$t.emissiveIntensity=z.box,ee.forEach((ue,Me)=>ue.intensity=z.rects[Me]),Ze.intensity=z.spot,q.intensity=z.hemi,L.dispose(),f.push(Rr),An.traverse(ue=>{if(ue.isMesh)for(const Me of Array.isArray(ue.material)?ue.material:[ue.material])Me!=null&&Me.isMeshStandardMaterial&&(Me.envMap=Rr.texture,Me.envMapIntensity=Vu)})};let Gs=null;const Yu=h?.9:1,Jc=()=>{const x=new ws(g),L={leds:Lt.map(Z=>Z.emissiveIntensity),box:$t.emissiveIntensity,rects:ee.map(Z=>Z.intensity),spot:Ze.intensity,hemi:q.intensity,env:u.environmentIntensity};Lt.forEach(Z=>Z.emissiveIntensity=Ge),$t.emissiveIntensity=Ge,ee.forEach(Z=>Z.intensity=Ee),Ze.intensity=fe,q.intensity=I*.5,u.environmentIntensity=0,An.visible=!1;const z=et==null?void 0:et.onBeforeRender;et&&(et.onBeforeRender=()=>{}),Gs=x.fromScene(u,0,.05,60,{size:256,position:new U(0,1.7,-7.5)}),et&&(et.onBeforeRender=z),An.visible=!0,Lt.forEach((Z,ue)=>Z.emissiveIntensity=L.leds[ue]),$t.emissiveIntensity=L.box,ee.forEach((Z,ue)=>Z.intensity=L.rects[ue]),Ze.intensity=L.spot,x.dispose(),f.push(Gs),u.environment=Gs.texture,u.environmentIntensity=Yu,u.environmentRotation.set(0,0,0),Y=I*.35,q.intensity=L.hemi*.35},Qc=(x,L)=>{if(Ii+=L,O.uTime.value=Ii,A&&(A.uniforms.uTime.value=Ii),R){const Z=m.position.distanceTo(Yt.target),ue=R.uniforms.uFocus;ue.value+=(Z-ue.value)*Math.min(1,L*5)}!Rr&&(At||performance.now()-To>2500)?Xu():Rr&&!Gs&&Jc(),Uu(L),Bu(L),Ou(L);const z=zu(L);ku(L,x),Mo&&(Mo=!1,Bc(Oc())),m.position.add(yo),m.updateMatrixWorld(),Hu(L),S(),m.position.sub(yo),Gu(L,z)};let wo=0;const jc=()=>{wo=requestAnimationFrame(jc);const x=performance.now(),L=Math.min(.05,(x-pa)/1e3);pa=x,Qc(x,L)},qu=()=>{Eo||(Eo=!0,pa=performance.now(),wo=requestAnimationFrame(jc))},eh=()=>{Eo=!1,cancelAnimationFrame(wo)},ga=()=>{document.hidden||Xc?eh():qu()};document.addEventListener("visibilitychange",ga),ga();const th=()=>{fi.forEach(x=>{rh(x.g2d,x.canvas.width,x.canvas.height,x.p,{...Er(x),t:s?3:performance.now()/1e3}),x.tex.needsUpdate=!0}),ht(nt.front.g,1024,700),nt.front.tex.needsUpdate=!0,je(nt.back.g,1024,700),nt.back.tex.needsUpdate=!0,ut.forEach(x=>{Ft(x.g,x.c,256,112),x.tex.needsUpdate=!0}),vn(Xt.g,1024,576),Xt.tex.needsUpdate=!0};return(ih=document.fonts)==null||ih.ready.then(()=>{mt||(th(),la||ha())}),{bindLabel(x,L){if(!L){br.delete(x);return}const z=Ei.get(x);z&&br.set(x,{el:L,pos:z.anchor}),Ar=1/0},bindHud(x){Bn=x},setHighlight({hover:x=null,selected:L=null}={}){Ei.forEach(z=>{z.hover=z.id===x,z.sel=z.id===L})},setLanguage(x){x!==p&&(p=x,Ar=1/0,th())},setView(x){In[x]&&(an=x,Kn=null,ks=null,un=null,ns=performance.now(),cn<50&&wr(),qt(In[x],1300))},focus(x,{instant:L=!1}={}){if(cn<50&&wr(),ns=performance.now(),un=null,!x){Kn&&ks&&qt(ks,L?0:1e3),Kn=null,ks=null;return}const z=Ei.get(x);z&&(Kn||(ks={pos:m.position.clone(),target:Yt.target.clone()}),Kn=x,qt(typeof z.pose=="function"?z.pose():z.pose,L?0:1100))},enterScreen(x,{onArrive:L=null,instant:z=!1}={}){const Z=fi.find(ue=>ue.p.id===x);Z&&(cn<50&&wr(),ns=performance.now(),Kn||(ks={pos:m.position.clone(),target:Yt.target.clone()}),Kn="projects",un=x,z?qt(on(Z),0,L):m.position.z>Xn+.5?qt(en(),1e3,()=>qt(on(Z),850,L)):qt(on(Z),950,L))},leaveScreen({instant:x=!1}={}){un=null,Kn="projects",ns=performance.now(),qt(en(),x?0:900)},fireUp:Nu,setInset(x){da=Math.max(0,x||0)},setPaused(x){Xc=x,ga()},look(x,L,z,Z,ue,Me){},get dbg(){},recaptureRoomEnv(){Gs&&Gs.dispose(),Y=I,q.intensity=I,Jc()},recaptureCarEnv(x){},advance(x=1){let L=performance.now();for(let z=0;z<Math.round(x*60);z++)L+=1e3/60,Qc(L,1/60);pa=performance.now()},skipIntro(){cn>50||(wr(),qt(In.pitlane,0))},dispose(){mt=!0,eh(),document.removeEventListener("visibilitychange",ga),Dc.disconnect(),zn.removeEventListener("pointermove",zc),zn.removeEventListener("pointermove",Vc),zn.removeEventListener("pointerleave",kc),zn.removeEventListener("pointerdown",Hc),zn.removeEventListener("pointerup",Gc),zn.removeEventListener("wheel",Wc),Yt.dispose(),u.traverse(x=>{x.geometry&&x.geometry.dispose(),(Array.isArray(x.material)?x.material:x.material?[x.material]:[]).forEach(z=>{z.map&&z.map.dispose(),z.dispose()})}),et==null||et.dispose(),f.forEach(x=>x.dispose()),ge.dispose(),P==null||P.dispose(),M==null||M.dispose(),g.dispose(),g.forceContextLoss(),zn.remove(),br.clear(),Bn=null}}}export{Qx as createGarageEngine};
