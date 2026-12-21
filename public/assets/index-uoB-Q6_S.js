(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lc="180",sp=0,oh=1,op=2,Ku=1,ju=2,Jn=3,si=0,Ye=1,qe=2,ni=0,Fi=1,ie=2,ah=3,lh=4,ap=5,Li=100,lp=101,cp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,$a=204,Za=205,gp=206,vp=207,_p=208,xp=209,Mp=210,yp=211,Sp=212,wp=213,bp=214,Ja=0,Ka=1,ja=2,Ar=3,Qa=4,tl=5,el=6,nl=7,Qu=0,Ep=1,Tp=2,_i=0,tf=1,ef=2,nf=3,cc=4,rf=5,sf=6,of=7,af=300,Cr=301,Rr=302,To=303,il=304,Bo=306,Qn=1e3,Ni=1001,rl=1002,An=1003,Ap=1004,zs=1005,on=1006,na=1007,Dn=1008,zn=1009,lf=1010,cf=1011,gs=1012,hc=1013,zi=1014,ti=1015,Nn=1016,uc=1017,fc=1018,vs=1020,hf=35902,uf=35899,ff=1021,df=1022,Tn=1023,_s=1026,xs=1027,pf=1028,dc=1029,mf=1030,pc=1031,mc=1033,Mo=33776,yo=33777,So=33778,wo=33779,sl=35840,ol=35841,al=35842,ll=35843,cl=36196,hl=37492,ul=37496,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,vl=37813,_l=37814,xl=37815,Ml=37816,yl=37817,Sl=37818,wl=37819,bl=37820,El=37821,Tl=36492,Al=36494,Cl=36495,Rl=36283,Pl=36284,Ll=36285,Il=36286,Cp=3200,Rp=3201,gf=0,Pp=1,gi="",Pe="srgb",Pr="srgb-linear",Ao="linear",ce="srgb",Xi=7680,ch=519,Lp=512,Ip=513,Dp=514,vf=515,Up=516,Np=517,Fp=518,Op=519,Dl=35044,hh="300 es",Un=2e3,Co=2001;class zr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uh=1234567;const hs=Math.PI/180,Ms=180/Math.PI;function Fn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function gc(n,t){return(n%t+t)%t}function Bp(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function zp(n,t,e){return n!==t?(e-n)/(t-n):0}function us(n,t,e){return(1-e)*n+e*t}function kp(n,t,e,i){return us(n,t,1-Math.exp(-e*i))}function Hp(n,t=1){return t-Math.abs(gc(n,t*2)-t)}function Gp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Vp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Wp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Xp(n,t){return n+Math.random()*(t-n)}function qp(n){return n*(.5-Math.random())}function Yp(n){n!==void 0&&(uh=n);let t=uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(n){return n*hs}function Zp(n){return n*Ms}function Jp(n){return(n&n-1)===0&&n!==0}function Kp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qp(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function En(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const vc={DEG2RAD:hs,RAD2DEG:Ms,generateUUID:Fn,clamp:te,euclideanModulo:gc,mapLinear:Bp,inverseLerp:zp,lerp:us,damp:kp,pingpong:Hp,smoothstep:Gp,smootherstep:Vp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:$p,radToDeg:Zp,isPowerOfTwo:Jp,ceilPowerOfTwo:Kp,floorPowerOfTwo:jp,setQuaternionFromProperEuler:Qp,normalize:he,denormalize:En};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*v,T=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const P=Math.sqrt(S),R=Math.atan2(P,p*T);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}const x=a*T;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new D,fh=new kr;class Kt{constructor(t,e,i,r,s,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],T=r[1],S=r[4],x=r[7],P=r[2],R=r[5],L=r[8];return s[0]=o*v+a*T+l*P,s[3]=o*m+a*S+l*R,s[6]=o*p+a*x+l*L,s[1]=c*v+h*T+u*P,s[4]=c*m+h*S+u*R,s[7]=c*p+h*x+u*L,s[2]=f*v+d*T+g*P,s[5]=f*m+d*S+g*R,s[8]=f*p+d*x+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(a*i-r*o)*v,t[3]=f*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new Kt;function _f(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){const n=ys("canvas");return n.style.display="block",n}const dh={};function Ss(n){n in dh||(dh[n]=!0,console.warn(n))}function em(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const ph=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){const n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ce&&(r.r=ii(r.r),r.g=ii(r.g),r.b=ii(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(r.r=yr(r.r),r.g=yr(r.g),r.b=yr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?Ao:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),n}const re=nm();function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qi;class im{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qi===void 0&&(qi=ys("canvas")),qi.width=t.width,qi.height=t.height;const r=qi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=qi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ys("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ii(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rm=0;class _c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sa(r[o].image)):s.push(sa(r[o]))}else s=sa(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?im.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sm=0;const oa=new D;class He extends zr{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,i=Ni,r=Ni,s=on,o=Dn,a=Tn,l=zn,c=He.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Fn(),this.name="",this.source=new _c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=af;He.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,r=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(d+1)/2,P=(p+1)/2,R=(h+f)/4,L=(u+v)/4,I=(g+m)/4;return S>x&&S>P?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=R/i,s=L/i):x>P?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=R/r,s=I/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=L/s,r=I/s),this.set(i,r,s,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class om extends zr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new He(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new _c(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends om{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class xf extends He{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class am extends He{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Is{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ks.copy(i.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),Hs.subVectors(this.max,qr),Yi.subVectors(t.a,qr),$i.subVectors(t.b,qr),Zi.subVectors(t.c,qr),ai.subVectors($i,Yi),li.subVectors(Zi,$i),wi.subVectors(Yi,Zi);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-wi.z,wi.y,ai.z,0,-ai.x,li.z,0,-li.x,wi.z,0,-wi.x,-ai.y,ai.x,0,-li.y,li.x,0,-wi.y,wi.x,0];return!aa(e,Yi,$i,Zi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,Yi,$i,Zi,Hs))?!1:(Gs.crossVectors(ai,li),e=[Gs.x,Gs.y,Gs.z],aa(e,Yi,$i,Zi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new D,new D,new D,new D,new D,new D,new D,new D],Mn=new D,ks=new Is,Yi=new D,$i=new D,Zi=new D,ai=new D,li=new D,wi=new D,qr=new D,Hs=new D,Gs=new D,bi=new D;function aa(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){bi.fromArray(n,s);const a=r.x*Math.abs(bi.x)+r.y*Math.abs(bi.y)+r.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),h=i.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const lm=new Is,Yr=new D,la=new D;class zo{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):lm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);const e=Yr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Yr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(la)),this.expandByPoint(Yr.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Xn=new D,ca=new D,Vs=new D,ci=new D,ha=new D,Ws=new D,ua=new D;class xc{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ca.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(ca);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Vs),a=ci.dot(this.direction),l=-ci.dot(Vs),c=ci.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ca).addScaledVector(Vs,f),d}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const i=Xn.dot(this.direction),r=Xn.dot(Xn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,i,r,s){ha.subVectors(e,t),Ws.subVectors(i,t),ua.crossVectors(ha,Ws);let o=this.direction.dot(ua),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const l=a*this.direction.dot(Ws.crossVectors(ci,Ws));if(l<0)return null;const c=a*this.direction.dot(ha.cross(ci));if(c<0||l+c>o)return null;const h=-a*ci.dot(ua);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,i){const r=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),hi.crossVectors(i,tn),hi.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),hi.crossVectors(i,tn)),hi.normalize(),Xs.crossVectors(tn,hi),r[0]=hi.x,r[4]=Xs.x,r[8]=tn.x,r[1]=hi.y,r[5]=Xs.y,r[9]=tn.y,r[2]=hi.z,r[6]=Xs.z,r[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],T=i[3],S=i[7],x=i[11],P=i[15],R=r[0],L=r[4],I=r[8],E=r[12],y=r[1],U=r[5],B=r[9],k=r[13],q=r[2],G=r[6],X=r[10],Q=r[14],V=r[3],it=r[7],gt=r[11],vt=r[15];return s[0]=o*R+a*y+l*q+c*V,s[4]=o*L+a*U+l*G+c*it,s[8]=o*I+a*B+l*X+c*gt,s[12]=o*E+a*k+l*Q+c*vt,s[1]=h*R+u*y+f*q+d*V,s[5]=h*L+u*U+f*G+d*it,s[9]=h*I+u*B+f*X+d*gt,s[13]=h*E+u*k+f*Q+d*vt,s[2]=g*R+v*y+m*q+p*V,s[6]=g*L+v*U+m*G+p*it,s[10]=g*I+v*B+m*X+p*gt,s[14]=g*E+v*k+m*Q+p*vt,s[3]=T*R+S*y+x*q+P*V,s[7]=T*L+S*U+x*G+P*it,s[11]=T*I+S*B+x*X+P*gt,s[15]=T*E+S*k+x*Q+P*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+v*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],T=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,S=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,P=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,R=e*T+i*S+r*x+s*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return t[0]=T*L,t[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*L,t[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*L,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*L,t[4]=S*L,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*L,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*L,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*L,t[8]=x*L,t[9]=(g*u*s-h*v*s-g*i*d+e*v*d+h*i*p-e*u*p)*L,t[10]=(o*v*s-g*a*s+g*i*c-e*v*c-o*i*p+e*a*p)*L,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*d-e*a*d)*L,t[12]=P*L,t[13]=(h*v*r-g*u*r+g*i*f-e*v*f-h*i*m+e*u*m)*L,t[14]=(g*a*r-o*v*r-g*i*l+e*v*l+o*i*m-e*a*m)*L,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*L,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,T=l*c,S=l*h,x=l*u,P=i.x,R=i.y,L=i.z;return r[0]=(1-(v+p))*P,r[1]=(d+x)*P,r[2]=(g-S)*P,r[3]=0,r[4]=(d-x)*R,r[5]=(1-(f+p))*R,r[6]=(m+T)*R,r[7]=0,r[8]=(g+S)*L,r[9]=(m-T)*L,r[10]=(1-(f+v))*L,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Ji.set(r[0],r[1],r[2]).length();const o=Ji.set(r[4],r[5],r[6]).length(),a=Ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],yn.copy(this);const c=1/s,h=1/o,u=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Un,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===Un)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Co)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Un,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===Un)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Co)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ji=new D,yn=new me,cm=new D(0,0,0),hm=new D(1,1,1),hi=new D,Xs=new D,tn=new D,gh=new me,vh=new kr;class kn{constructor(t=0,e=0,i=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let um=0;const _h=new D,Ki=new kr,qn=new me,qs=new D,$r=new D,fm=new D,dm=new kr,xh=new D(1,0,0),Mh=new D(0,1,0),yh=new D(0,0,1),Sh={type:"added"},pm={type:"removed"},ji={type:"childadded",child:null},fa={type:"childremoved",child:null};class Ie extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new D,e=new kn,i=new kr,r=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new Kt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(Mh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return _h.copy(t).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(Mh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qs.copy(t):qs.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt($r,qs,this.up):qn.lookAt(qs,$r,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(qn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sh),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ie.DEFAULT_UP=new D(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new D,Yn=new D,da=new D,$n=new D,Qi=new D,tr=new D,wh=new D,pa=new D,ma=new D,ga=new D,va=new de,_a=new de,xa=new de;class gn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Sn.subVectors(t,e),r.cross(Sn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Sn.subVectors(r,e),Yn.subVectors(i,e),da.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(Yn),l=Sn.dot(da),c=Yn.dot(Yn),h=Yn.dot(da),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return va.setScalar(0),_a.setScalar(0),xa.setScalar(0),va.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,i),xa.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(va,s.x),o.addScaledVector(_a,s.y),o.addScaledVector(xa,s.z),o}static isFrontFacing(t,e,i,r){return Sn.subVectors(i,e),Yn.subVectors(t,e),Sn.cross(Yn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return gn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Qi.subVectors(r,i),tr.subVectors(s,i),pa.subVectors(t,i);const l=Qi.dot(pa),c=tr.dot(pa);if(l<=0&&c<=0)return e.copy(i);ma.subVectors(t,r);const h=Qi.dot(ma),u=tr.dot(ma);if(h>=0&&u<=h)return e.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Qi,o);ga.subVectors(t,s);const d=Qi.dot(ga),g=tr.dot(ga);if(g>=0&&d<=g)return e.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(tr,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return wh.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(wh,a);const p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Qi,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Ma(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=re.workingColorSpace){if(t=gc(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ma(o,s,t+1/3),this.g=Ma(o,s,t),this.b=Ma(o,s,t-1/3)}return re.colorSpaceToWorking(this,r),this}setStyle(t,e=Pe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=Mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return re.workingToColorSpace(Oe.copy(this),t),Math.round(te(Oe.r*255,0,255))*65536+Math.round(te(Oe.g*255,0,255))*256+Math.round(te(Oe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Oe.copy(this),e);const i=Oe.r,r=Oe.g,s=Oe.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Pe){re.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,i=Oe.g,r=Oe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Ys);const i=us(ui.h,Ys.h,e),r=us(ui.s,Ys.s,e),s=us(ui.l,Ys.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new zt;zt.NAMES=Mf;let mm=0;class Gi extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Fi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Za,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$a&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $e extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new D,$s=new ot;let gm=0;class ue{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=En(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),r=he(r,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class yf extends ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Sf extends ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends ue{constructor(t,e,i){super(new Float32Array(t),e,i)}}let vm=0;const dn=new me,ya=new Ie,er=new D,en=new Is,Zr=new Is,Ne=new D;class be extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?Sf:yf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,i){return dn.makeTranslation(t,e,i),this.applyMatrix4(dn),this}scale(t,e,i){return dn.makeScale(t,e,i),this.applyMatrix4(dn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];en.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(en.min,Zr.min),en.expandByPoint(Ne),Ne.addVectors(en.max,Zr.max),en.expandByPoint(Ne)):(en.expandByPoint(Zr.min),en.expandByPoint(Zr.max))}en.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ne.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ne));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),Ne.add(er)),r=Math.max(r,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new D,l[I]=new D;const c=new D,h=new D,u=new D,f=new ot,d=new ot,g=new ot,v=new D,m=new D;function p(I,E,y){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,E),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(U),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(U),a[I].add(v),a[E].add(v),a[y].add(v),l[I].add(m),l[E].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,E=T.length;I<E;++I){const y=T[I],U=y.start,B=y.count;for(let k=U,q=U+B;k<q;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const S=new D,x=new D,P=new D,R=new D;function L(I){P.fromBufferAttribute(r,I),R.copy(P);const E=a[I];S.copy(E),S.sub(P.multiplyScalar(P.dot(E))).normalize(),x.crossVectors(R,E);const U=x.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,U)}for(let I=0,E=T.length;I<E;++I){const y=T[I],U=y.start,B=y.count;for(let k=U,q=U+B;k<q;k+=3)L(t.getX(k+0)),L(t.getX(k+1)),L(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ue(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bh=new me,Ei=new xc,Zs=new zo,Eh=new D,Js=new D,Ks=new D,js=new D,Sa=new D,Qs=new D,Th=new D,to=new D;class jt extends Ie{constructor(t=new be,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Qs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Sa.fromBufferAttribute(u,t),o?Qs.addScaledVector(Sa,h):Qs.addScaledVector(Sa.sub(e),h))}e.add(Qs)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(s),Ei.copy(t.ray).recast(t.near),!(Zs.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Zs,Eh)===null||Ei.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(bh.copy(s).invert(),Ei.copy(t.ray).applyMatrix4(bh),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=T,P=S;x<P;x+=3){const R=a.getX(x),L=a.getX(x+1),I=a.getX(x+2);r=eo(this,p,t,i,c,h,u,R,L,I),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const T=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);r=eo(this,o,t,i,c,h,u,T,S,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=T,P=S;x<P;x+=3){const R=x,L=x+1,I=x+2;r=eo(this,p,t,i,c,h,u,R,L,I),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const T=m,S=m+1,x=m+2;r=eo(this,o,t,i,c,h,u,T,S,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function _m(n,t,e,i,r,s,o,a){let l;if(t.side===Ye?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===si,a),l===null)return null;to.copy(a),to.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:n}}function eo(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Js),n.getVertexPosition(l,Ks),n.getVertexPosition(c,js);const h=_m(n,t,e,i,Js,Ks,js,Th);if(h){const u=new D;gn.getBarycoord(Th,Js,Ks,js,u),r&&(h.uv=gn.getInterpolatedAttribute(r,a,l,c,u,new ot)),s&&(h.uv1=gn.getInterpolatedAttribute(s,a,l,c,u,new ot)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};gn.getNormal(Js,Ks,js,f.normal),h.face=f,h.barycoord=u}return h}class Hr extends be{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(v,m,p,T,S,x,P,R,L,I,E){const y=x/L,U=P/I,B=x/2,k=P/2,q=R/2,G=L+1,X=I+1;let Q=0,V=0;const it=new D;for(let gt=0;gt<X;gt++){const vt=gt*U-k;for(let At=0;At<G;At++){const Pt=At*y-B;it[v]=Pt*T,it[m]=vt*S,it[p]=q,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[p]=R>0?1:-1,h.push(it.x,it.y,it.z),u.push(At/L),u.push(1-gt/I),Q+=1}}for(let gt=0;gt<I;gt++)for(let vt=0;vt<L;vt++){const At=f+vt+G*gt,Pt=f+vt+G*(gt+1),kt=f+(vt+1)+G*(gt+1),Ct=f+(vt+1)+G*gt;l.push(At,Pt,Ct),l.push(Pt,kt,Ct),V+=6}a.addGroup(d,V,E),d+=V,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Xe(n){const t={};for(let e=0;e<n.length;e++){const i=Lr(n[e]);for(const r in i)t[r]=i[r]}return t}function xm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const ws={clone:Lr,merge:Xe};var Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class bf extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new D,Ah=new ot,Ch=new ot;class rn extends bf{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Ch),e.subVectors(Ch,Ah)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hs*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const nr=-90,ir=1;class Sm extends Ie{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new rn(nr,ir,t,e);r.layers=this.layers,this.add(r);const s=new rn(nr,ir,t,e);s.layers=this.layers,this.add(s);const o=new rn(nr,ir,t,e);o.layers=this.layers,this.add(o);const a=new rn(nr,ir,t,e);a.layers=this.layers,this.add(a);const l=new rn(nr,ir,t,e);l.layers=this.layers,this.add(l);const c=new rn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ef extends He{constructor(t=[],e=Cr,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wm extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ef(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hr(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:ni});s.uniforms.tEquirect.value=e;const o=new jt(r,s),a=e.minFilter;return e.minFilter===Dn&&(e.minFilter=on),new Sm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class Le extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bm={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class yc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new yc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Em extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new D;class Ro{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=En(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),r=he(r,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ro(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Je extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rr;const Jr=new D,sr=new D,or=new D,ar=new ot,Kr=new ot,Tf=new me,no=new D,jr=new D,io=new D,Rh=new ot,ba=new ot,Ph=new ot;class sn extends Ie{constructor(t=new Je){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tm(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Ro(i,3,0,!1)),rr.setAttribute("uv",new Ro(i,2,3,!1))}this.geometry=rr,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-or.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ro(no.set(-.5,-.5,0),or,o,sr,r,s),ro(jr.set(.5,-.5,0),or,o,sr,r,s),ro(io.set(.5,.5,0),or,o,sr,r,s),Rh.set(0,0),ba.set(1,0),Ph.set(1,1);let a=t.ray.intersectTriangle(no,jr,io,!1,Jr);if(a===null&&(ro(jr.set(-.5,.5,0),or,o,sr,r,s),ba.set(0,1),a=t.ray.intersectTriangle(no,io,jr,!1,Jr),a===null))return;const l=t.ray.origin.distanceTo(Jr);l<t.near||l>t.far||e.push({distance:l,point:Jr.clone(),uv:gn.getInterpolation(Jr,no,jr,io,Rh,ba,Ph,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ro(n,t,e,i,r,s){ar.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Kr.x=s*ar.x-r*ar.y,Kr.y=r*ar.x+s*ar.y):Kr.copy(ar),n.copy(t),n.x+=Kr.x,n.y+=Kr.y,n.applyMatrix4(Tf)}const Ea=new D,Am=new D,Cm=new Kt;class Ri{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ea.subVectors(i,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ea),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cm.getNormalMatrix(t),r=this.coplanarPoint(Ea).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new zo,Rm=new ot(.5,.5),so=new D;class Sc{constructor(t=new Ri,e=new Ri,i=new Ri,r=new Ri,s=new Ri,o=new Ri){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],T=s[12],S=s[13],x=s[14],P=s[15];if(r[0].setComponents(c-o,d-h,p-g,P-T).normalize(),r[1].setComponents(c+o,d+h,p+g,P+T).normalize(),r[2].setComponents(c+a,d+u,p+v,P+S).normalize(),r[3].setComponents(c-a,d-u,p-v,P-S).normalize(),i)r[4].setComponents(l,f,m,x).normalize(),r[5].setComponents(c-l,d-f,p-m,P-x).normalize();else if(r[4].setComponents(c-l,d-f,p-m,P-x).normalize(),e===Un)r[5].setComponents(c+l,d+f,p+m,P+x).normalize();else if(e===Co)r[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);const e=Rm.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(so.x=r.normal.x>0?t.max.x:t.min.x,so.y=r.normal.y>0?t.max.y:t.min.y,so.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wc extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lh=new me,Ul=new xc,oo=new zo,ao=new D;class nn extends Ie{constructor(t=new be,e=new wc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(r),oo.radius+=s,t.ray.intersectsSphere(oo)===!1)return;Lh.copy(r).invert(),Ul.copy(t.ray).applyMatrix4(Lh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);ao.fromBufferAttribute(u,m),Ih(ao,m,l,r,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)ao.fromBufferAttribute(u,g),Ih(ao,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ih(n,t,e,i,r,s,o){const a=Ul.distanceSqToPoint(n);if(a<e){const l=new D;Ul.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ko extends He{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Af extends He{constructor(t,e,i=zi,r,s,o,a=An,l=An,c,h=_s,u=1){if(h!==_s&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _c(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Cf extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ho extends be{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new D,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new ot:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new me;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(te(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(te(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class bc extends Gn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pm extends bc{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ec(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const lo=new D,Ta=new Ec,Aa=new Ec,Ca=new Ec;class Rf extends Gn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new D){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(lo.subVectors(r[0],r[1]).add(r[0]),c=lo);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(lo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=lo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ta.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Aa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Ca.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ta.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Aa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ca.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ta.calc(l),Aa.calc(l),Ca.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dh(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function Lm(n,t){const e=1-n;return e*e*t}function Im(n,t){return 2*(1-n)*n*t}function Dm(n,t){return n*n*t}function fs(n,t,e,i){return Lm(n,t)+Im(n,e)+Dm(n,i)}function Um(n,t){const e=1-n;return e*e*e*t}function Nm(n,t){const e=1-n;return 3*e*e*n*t}function Fm(n,t){return 3*(1-n)*n*n*t}function Om(n,t){return n*n*n*t}function ds(n,t,e,i,r){return Um(n,t)+Nm(n,e)+Fm(n,i)+Om(n,r)}class Pf extends Gn{constructor(t=new ot,e=new ot,i=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ot){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ds(t,r.x,s.x,o.x,a.x),ds(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bm extends Gn{constructor(t=new D,e=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ds(t,r.x,s.x,o.x,a.x),ds(t,r.y,s.y,o.y,a.y),ds(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lf extends Gn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zm extends Gn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends Gn{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(fs(t,r.x,s.x,o.x),fs(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Df extends Gn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(fs(t,r.x,s.x,o.x),fs(t,r.y,s.y,o.y),fs(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uf extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Dh(a,l.x,c.x,h.x,u.x),Dh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new ot().fromArray(r))}return this}}var Po=Object.freeze({__proto__:null,ArcCurve:Pm,CatmullRomCurve3:Rf,CubicBezierCurve:Pf,CubicBezierCurve3:Bm,EllipseCurve:bc,LineCurve:Lf,LineCurve3:zm,QuadraticBezierCurve:If,QuadraticBezierCurve3:Df,SplineCurve:Uf});class km extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new Po[r.type]().fromJSON(r))}return this}}class Uh extends km{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Lf(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new If(this.currentPoint.clone(),new ot(t,e),new ot(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new Pf(this.currentPoint.clone(),new ot(t,e),new ot(i,r),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Uf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){const c=new bc(t,e,i,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Go extends Uh{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Uh().fromJSON(r))}return this}}function Hm(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Nf(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=qm(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){const d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return bs(s,o,e,a,l,c,0),o}function Nf(n,t,e,i,r){let s;if(r===i0(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Nh(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Nh(o/i|0,n[o],n[o+1],s);return s&&Ir(s,s.next)&&(Ts(s),s=s.next),s}function ki(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ir(e,e.next)||we(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function bs(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Km(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Vm(n,i,r,s):Gm(n)){t.push(l.i,n.i,c.i),Ts(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Wm(ki(n),t),bs(n,t,e,i,r,s,2)):o===2&&Xm(n,t,e,i,r,s):bs(ki(n),t,e,i,r,s,1);break}}}function Gm(n){const t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ls(r,a,s,l,o,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vm(n,t,e,i){const r=n.prev,s=n,o=n.next;if(we(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=Nl(d,g,t,e,i),T=Nl(v,m,t,e,i);let S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=T;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&ls(a,h,l,u,c,f,S.x,S.y)&&we(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&ls(a,h,l,u,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&ls(a,h,l,u,c,f,S.x,S.y)&&we(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=T;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&ls(a,h,l,u,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wm(n,t){let e=n;do{const i=e.prev,r=e.next.next;!Ir(i,r)&&Of(i,e,e.next,r)&&Es(i,r)&&Es(r,i)&&(t.push(i.i,e.i,r.i),Ts(e),Ts(e.next),e=n=r),e=e.next}while(e!==n);return ki(e)}function Xm(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t0(o,a)){let l=Bf(o,a);o=ki(o,o.next),l=ki(l,l.next),bs(o,t,e,i,r,s,0),bs(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function qm(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Nf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Qm(c))}r.sort(Ym);for(let s=0;s<r.length;s++)e=$m(r[s],e);return e}function Ym(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function $m(n,t){const e=Zm(n,t);if(!e)return t;const i=Bf(e,n);return ki(i,i.next),ki(e,e.next)}function Zm(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(Ir(n,e))return e;do{if(Ir(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ff(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){const u=Math.abs(r-e.y)/(i-e.x);Es(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Jm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Jm(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function Km(n,t,e,i){let r=n;do r.z===0&&(r.z=Nl(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,jm(r)}function jm(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Nl(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Qm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ff(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function ls(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Ff(n,t,e,i,r,s,o,a)}function t0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!e0(n,t)&&(Es(n,t)&&Es(t,n)&&n0(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||Ir(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ir(n,t){return n.x===t.x&&n.y===t.y}function Of(n,t,e,i){const r=ho(we(n,t,e)),s=ho(we(n,t,i)),o=ho(we(e,i,n)),a=ho(we(e,i,t));return!!(r!==s&&o!==a||r===0&&co(n,e,t)||s===0&&co(n,i,t)||o===0&&co(e,n,i)||a===0&&co(e,t,i))}function co(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ho(n){return n>0?1:n<0?-1:0}function e0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Es(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function n0(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bf(n,t){const e=Fl(n.i,n.x,n.y),i=Fl(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Nh(n,t,e,i){const r=Fl(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ts(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i0(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class r0{static triangulate(t,e,i=2){return Hm(t,e,i)}}class gr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return gr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Fh(t),Oh(i,t);let o=t.length;e.forEach(Fh);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Oh(i,e[l]);const a=r0.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Fh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Oh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Dr extends be{constructor(t=new Go([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ne(r,3)),this.setAttribute("uv",new ne(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:s0;let S,x=!1,P,R,L,I;p&&(S=p.getSpacedPoints(h),x=!0,f=!1,P=p.computeFrenetFrames(h,!1),R=new D,L=new D,I=new D),f||(m=0,d=0,g=0,v=0);const E=a.extractPoints(c);let y=E.shape;const U=E.holes;if(!gr.isClockWise(y)){y=y.reverse();for(let H=0,W=U.length;H<W;H++){const tt=U[H];gr.isClockWise(tt)&&(U[H]=tt.reverse())}}function k(H){const tt=10000000000000001e-36;let et=H[0];for(let dt=1;dt<=H.length;dt++){const at=dt%H.length,_t=H[at],$t=_t.x-et.x,Tt=_t.y-et.y,w=$t*$t+Tt*Tt,_=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(et.x),Math.abs(et.y)),z=tt*_*_;if(w<=z){H.splice(at,1),dt--;continue}et=_t}}k(y),U.forEach(k);const q=U.length,G=y;for(let H=0;H<q;H++){const W=U[H];y=y.concat(W)}function X(H,W,tt){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(W,tt)}const Q=y.length;function V(H,W,tt){let et,dt,at;const _t=H.x-W.x,$t=H.y-W.y,Tt=tt.x-H.x,w=tt.y-H.y,_=_t*_t+$t*$t,z=_t*w-$t*Tt;if(Math.abs(z)>Number.EPSILON){const Z=Math.sqrt(_),st=Math.sqrt(Tt*Tt+w*w),j=W.x-$t/Z,Dt=W.y+_t/Z,mt=tt.x-w/st,Ut=tt.y+Tt/st,Nt=((mt-j)*w-(Ut-Dt)*Tt)/(_t*w-$t*Tt);et=j+_t*Nt-H.x,dt=Dt+$t*Nt-H.y;const lt=et*et+dt*dt;if(lt<=2)return new ot(et,dt);at=Math.sqrt(lt/2)}else{let Z=!1;_t>Number.EPSILON?Tt>Number.EPSILON&&(Z=!0):_t<-Number.EPSILON?Tt<-Number.EPSILON&&(Z=!0):Math.sign($t)===Math.sign(w)&&(Z=!0),Z?(et=-$t,dt=_t,at=Math.sqrt(_)):(et=_t,dt=$t,at=Math.sqrt(_/2))}return new ot(et/at,dt/at)}const it=[];for(let H=0,W=G.length,tt=W-1,et=H+1;H<W;H++,tt++,et++)tt===W&&(tt=0),et===W&&(et=0),it[H]=V(G[H],G[tt],G[et]);const gt=[];let vt,At=it.concat();for(let H=0,W=q;H<W;H++){const tt=U[H];vt=[];for(let et=0,dt=tt.length,at=dt-1,_t=et+1;et<dt;et++,at++,_t++)at===dt&&(at=0),_t===dt&&(_t=0),vt[et]=V(tt[et],tt[at],tt[_t]);gt.push(vt),At=At.concat(vt)}let Pt;if(m===0)Pt=gr.triangulateShape(G,U);else{const H=[],W=[];for(let tt=0;tt<m;tt++){const et=tt/m,dt=d*Math.cos(et*Math.PI/2),at=g*Math.sin(et*Math.PI/2)+v;for(let _t=0,$t=G.length;_t<$t;_t++){const Tt=X(G[_t],it[_t],at);Rt(Tt.x,Tt.y,-dt),et===0&&H.push(Tt)}for(let _t=0,$t=q;_t<$t;_t++){const Tt=U[_t];vt=gt[_t];const w=[];for(let _=0,z=Tt.length;_<z;_++){const Z=X(Tt[_],vt[_],at);Rt(Z.x,Z.y,-dt),et===0&&w.push(Z)}et===0&&W.push(w)}}Pt=gr.triangulateShape(H,W)}const kt=Pt.length,Ct=g+v;for(let H=0;H<Q;H++){const W=f?X(y[H],At[H],Ct):y[H];x?(L.copy(P.normals[0]).multiplyScalar(W.x),R.copy(P.binormals[0]).multiplyScalar(W.y),I.copy(S[0]).add(L).add(R),Rt(I.x,I.y,I.z)):Rt(W.x,W.y,0)}for(let H=1;H<=h;H++)for(let W=0;W<Q;W++){const tt=f?X(y[W],At[W],Ct):y[W];x?(L.copy(P.normals[H]).multiplyScalar(tt.x),R.copy(P.binormals[H]).multiplyScalar(tt.y),I.copy(S[H]).add(L).add(R),Rt(I.x,I.y,I.z)):Rt(tt.x,tt.y,u/h*H)}for(let H=m-1;H>=0;H--){const W=H/m,tt=d*Math.cos(W*Math.PI/2),et=g*Math.sin(W*Math.PI/2)+v;for(let dt=0,at=G.length;dt<at;dt++){const _t=X(G[dt],it[dt],et);Rt(_t.x,_t.y,u+tt)}for(let dt=0,at=U.length;dt<at;dt++){const _t=U[dt];vt=gt[dt];for(let $t=0,Tt=_t.length;$t<Tt;$t++){const w=X(_t[$t],vt[$t],et);x?Rt(w.x,w.y+S[h-1].y,S[h-1].x+tt):Rt(w.x,w.y,u+tt)}}}J(),K();function J(){const H=r.length/3;if(f){let W=0,tt=Q*W;for(let et=0;et<kt;et++){const dt=Pt[et];St(dt[2]+tt,dt[1]+tt,dt[0]+tt)}W=h+m*2,tt=Q*W;for(let et=0;et<kt;et++){const dt=Pt[et];St(dt[0]+tt,dt[1]+tt,dt[2]+tt)}}else{for(let W=0;W<kt;W++){const tt=Pt[W];St(tt[2],tt[1],tt[0])}for(let W=0;W<kt;W++){const tt=Pt[W];St(tt[0]+Q*h,tt[1]+Q*h,tt[2]+Q*h)}}i.addGroup(H,r.length/3-H,0)}function K(){const H=r.length/3;let W=0;ft(G,W),W+=G.length;for(let tt=0,et=U.length;tt<et;tt++){const dt=U[tt];ft(dt,W),W+=dt.length}i.addGroup(H,r.length/3-H,1)}function ft(H,W){let tt=H.length;for(;--tt>=0;){const et=tt;let dt=tt-1;dt<0&&(dt=H.length-1);for(let at=0,_t=h+m*2;at<_t;at++){const $t=Q*at,Tt=Q*(at+1),w=W+et+$t,_=W+dt+$t,z=W+dt+Tt,Z=W+et+Tt;nt(w,_,z,Z)}}}function Rt(H,W,tt){l.push(H),l.push(W),l.push(tt)}function St(H,W,tt){Mt(H),Mt(W),Mt(tt);const et=r.length/3,dt=T.generateTopUV(i,r,et-3,et-2,et-1);C(dt[0]),C(dt[1]),C(dt[2])}function nt(H,W,tt,et){Mt(H),Mt(W),Mt(et),Mt(W),Mt(tt),Mt(et);const dt=r.length/3,at=T.generateSideWallUV(i,r,dt-6,dt-3,dt-2,dt-1);C(at[0]),C(at[1]),C(at[3]),C(at[1]),C(at[2]),C(at[3])}function Mt(H){r.push(l[H*3+0]),r.push(l[H*3+1]),r.push(l[H*3+2])}function C(H){s.push(H.x),s.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return o0(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Po[r.type]().fromJSON(r)),new Dr(i,t.options)}}const s0={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new ot(s,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(f,1-g),new ot(v,1-p)]:[new ot(a,1-l),new ot(h,1-u),new ot(d,1-g),new ot(m,1-p)]}};function o0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Tc extends be{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=te(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,f=new ot,d=new D,g=new D,v=new D;let m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let T=0;T<=e;T++){const S=i+T*h*r,x=Math.sin(S),P=Math.cos(S);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*x,u.y=t[R].y,u.z=t[R].x*P,o.push(u.x,u.y,u.z),f.x=T/e,f.y=R/(t.length-1),a.push(f.x,f.y);const L=l[3*R+0]*x,I=l[3*R+1],E=l[3*R+0]*P;c.push(L,I,E)}}for(let T=0;T<e;T++)for(let S=0;S<t.length-1;S++){const x=S+T*t.length,P=x,R=x+t.length,L=x+t.length+1,I=x+1;s.push(P,R,I),s.push(L,I,R)}this.setIndex(s),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.points,t.segments,t.phiStart,t.phiLength)}}class ke extends be{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const T=p*f-o;for(let S=0;S<c;S++){const x=S*u-s;g.push(x,-T,0),v.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const S=T+c*p,x=T+c*(p+1),P=T+1+c*(p+1),R=T+1+c*p;d.push(S,x,R),d.push(x,P,R)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gr extends be{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const T=[],S=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const R=P/e;u.x=-t*Math.cos(r+R*s)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(r+R*s)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+x,1-S),T.push(c++)}h.push(T)}for(let p=0;p<i;p++)for(let T=0;T<e;T++){const S=h[p][T+1],x=h[p][T],P=h[p+1][T],R=h[p+1][T+1];(p!==0||o>0)&&d.push(S,x,R),(p!==i-1||l<Math.PI)&&d.push(x,P,R)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ac extends be{constructor(t=new Df(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new ot;let h=new D;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function v(){for(let S=0;S<e;S++)m(S);m(s===!1?e:0),T(),p()}function m(S){h=t.getPointAt(S/e,h);const x=o.normals[S],P=o.binormals[S];for(let R=0;R<=r;R++){const L=R/r*Math.PI*2,I=Math.sin(L),E=-Math.cos(L);l.x=E*x.x+I*P.x,l.y=E*x.y+I*P.y,l.z=E*x.z+I*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let x=1;x<=r;x++){const P=(r+1)*(S-1)+(x-1),R=(r+1)*S+(x-1),L=(r+1)*S+x,I=(r+1)*(S-1)+x;g.push(P,R,I),g.push(R,L,I)}}function T(){for(let S=0;S<=e;S++)for(let x=0;x<=r;x++)c.x=S/e,c.y=x/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ac(new Po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class a0 extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ur extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ol extends Ur{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class l0 extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class c0 extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ra={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class h0{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const u0=new h0;class Cc{constructor(t){this.manager=t!==void 0?t:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";const lr=new WeakMap;class f0 extends Cc{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Ra.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:e,onError:r})}return o}const a=ys("img");function l(){h(),e&&e(this);const u=lr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}lr.delete(this),s.manager.itemEnd(t)}function c(u){h(),r&&r(u),Ra.remove(`image:${t}`);const f=lr.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}lr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class d0 extends Cc{constructor(t){super(t)}load(t,e,i,r){const s=new He,o=new f0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class Rc extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class p0 extends Rc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pa=new me,Bh=new D,zh=new D;class zf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const kh=new me,Qr=new D,La=new D;class m0 extends zf{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Qr),La.copy(i.position),La.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(La),i.updateMatrixWorld(),r.makeTranslation(-Qr.x,-Qr.y,-Qr.z),kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,i.coordinateSystem,i.reversedDepth)}}class cr extends Rc{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new m0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pc extends bf{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class g0 extends zf{constructor(){super(new Pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class v0 extends Rc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new g0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _0 extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class x0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Hh=new me;class M0{constructor(t,e,i=0,r=1/0){this.ray=new xc(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(t,e=!0,i=[]){return Bl(t,this,i,e),i.sort(Gh),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Bl(t[r],this,i,e);return i.sort(Gh),i}}function Gh(n,t){return n.distance-t.distance}function Bl(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Bl(s[o],t,e,!0)}}function Vh(n,t,e,i){const r=y0(i);switch(e){case ff:return n*t;case pf:return n*t/r.components*r.byteLength;case dc:return n*t/r.components*r.byteLength;case mf:return n*t*2/r.components*r.byteLength;case pc:return n*t*2/r.components*r.byteLength;case df:return n*t*3/r.components*r.byteLength;case Tn:return n*t*4/r.components*r.byteLength;case mc:return n*t*4/r.components*r.byteLength;case Mo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ol:case ll:return Math.max(n,16)*Math.max(t,8)/4;case sl:case al:return Math.max(n,8)*Math.max(t,8)/2;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rl:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ll:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(n){switch(n){case zn:case lf:return{byteLength:1,components:1};case gs:case cf:case Nn:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case zi:case hc:case ti:return{byteLength:4,components:1};case hf:case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kf(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function S0(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,q0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,yg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,av=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Pv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#define LAMBERT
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
}`,zv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kv=`#define MATCAP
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
}`,Hv=`#define MATCAP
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
}`,Gv=`#define NORMAL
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
}`,Vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wv=`#define PHONG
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
}`,Xv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,$v=`#define TOON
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
}`,Zv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,t_=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:w0,alphahash_pars_fragment:b0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:C0,aomap_fragment:R0,aomap_pars_fragment:P0,batching_pars_vertex:L0,batching_vertex:I0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Z0,displacementmap_vertex:J0,emissivemap_fragment:K0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:rg,envmap_physical_pars_fragment:mg,envmap_vertex:sg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:vg,lights_phong_fragment:_g,lights_phong_pars_fragment:xg,lights_physical_fragment:Mg,lights_physical_pars_fragment:yg,lights_fragment_begin:Sg,lights_fragment_maps:wg,lights_fragment_end:bg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Cg,map_fragment:Rg,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:zg,normal_fragment_begin:kg,normal_fragment_maps:Hg,normal_pars_fragment:Gg,normal_pars_vertex:Vg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:tv,dithering_pars_fragment:ev,roughnessmap_fragment:nv,roughnessmap_pars_fragment:iv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:sv,shadowmap_vertex:ov,shadowmask_pars_fragment:av,skinbase_vertex:lv,skinning_pars_vertex:cv,skinning_vertex:hv,skinnormal_vertex:uv,specularmap_fragment:fv,specularmap_pars_fragment:dv,tonemapping_fragment:pv,tonemapping_pars_fragment:mv,transmission_fragment:gv,transmission_pars_fragment:vv,uv_pars_fragment:_v,uv_pars_vertex:xv,uv_vertex:Mv,worldpos_vertex:yv,background_vert:Sv,background_frag:wv,backgroundCube_vert:bv,backgroundCube_frag:Ev,cube_vert:Tv,cube_frag:Av,depth_vert:Cv,depth_frag:Rv,distanceRGBA_vert:Pv,distanceRGBA_frag:Lv,equirect_vert:Iv,equirect_frag:Dv,linedashed_vert:Uv,linedashed_frag:Nv,meshbasic_vert:Fv,meshbasic_frag:Ov,meshlambert_vert:Bv,meshlambert_frag:zv,meshmatcap_vert:kv,meshmatcap_frag:Hv,meshnormal_vert:Gv,meshnormal_frag:Vv,meshphong_vert:Wv,meshphong_frag:Xv,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:$v,meshtoon_frag:Zv,points_vert:Jv,points_frag:Kv,shadow_vert:jv,shadow_frag:Qv,sprite_vert:t_,sprite_frag:e_},yt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Ln={basic:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xe([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xe([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xe([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Xe([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Xe([yt.lights,yt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ln.physical={uniforms:Xe([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const uo={r:0,b:0,g:0},Ai=new kn,n_=new me;function i_(n,t,e,i,r,s,o){const a=new zt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1;const P=g(S);P===null?p(a,l):P&&P.isColor&&(p(P,1),x=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===Bo)?(h===void 0&&(h=new jt(new Hr(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Lr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ai.copy(x.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Ai)),h.material.toneMapped=re.getTransfer(P.colorSpace)!==ce,(u!==P||f!==P.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new jt(new ke(2,2),new ve({name:"BackgroundMaterial",uniforms:Lr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=re.getTransfer(P.colorSpace)!==ce,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=P,f=P.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(uo,wf(n)),i.buffers.color.setClear(uo.r,uo.g,uo.b,x,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:v,addToRenderList:m,dispose:T}}function r_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(y,U,B,k,q){let G=!1;const X=u(k,B,U);s!==X&&(s=X,c(s.object)),G=d(y,k,B,q),G&&g(y,k,B,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(y,U,B,k),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,U,B){const k=B.wireframe===!0;let q=i[y.id];q===void 0&&(q={},i[y.id]=q);let G=q[U.id];G===void 0&&(G={},q[U.id]=G);let X=G[k];return X===void 0&&(X=f(l()),G[k]=X),X}function f(y){const U=[],B=[],k=[];for(let q=0;q<e;q++)U[q]=0,B[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:k,object:y,attributes:{},index:null}}function d(y,U,B,k){const q=s.attributes,G=U.attributes;let X=0;const Q=B.getAttributes();for(const V in Q)if(Q[V].location>=0){const gt=q[V];let vt=G[V];if(vt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),gt===void 0||gt.attribute!==vt||vt&&gt.data!==vt.data)return!0;X++}return s.attributesNum!==X||s.index!==k}function g(y,U,B,k){const q={},G=U.attributes;let X=0;const Q=B.getAttributes();for(const V in Q)if(Q[V].location>=0){let gt=G[V];gt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor));const vt={};vt.attribute=gt,gt&&gt.data&&(vt.data=gt.data),q[V]=vt,X++}s.attributes=q,s.attributesNum=X,s.index=k}function v(){const y=s.newAttributes;for(let U=0,B=y.length;U<B;U++)y[U]=0}function m(y){p(y,0)}function p(y,U){const B=s.newAttributes,k=s.enabledAttributes,q=s.attributeDivisors;B[y]=1,k[y]===0&&(n.enableVertexAttribArray(y),k[y]=1),q[y]!==U&&(n.vertexAttribDivisor(y,U),q[y]=U)}function T(){const y=s.newAttributes,U=s.enabledAttributes;for(let B=0,k=U.length;B<k;B++)U[B]!==y[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function S(y,U,B,k,q,G,X){X===!0?n.vertexAttribIPointer(y,U,B,q,G):n.vertexAttribPointer(y,U,B,k,q,G)}function x(y,U,B,k){v();const q=k.attributes,G=B.getAttributes(),X=U.defaultAttributeValues;for(const Q in G){const V=G[Q];if(V.location>=0){let it=q[Q];if(it===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){const gt=it.normalized,vt=it.itemSize,At=t.get(it);if(At===void 0)continue;const Pt=At.buffer,kt=At.type,Ct=At.bytesPerElement,J=kt===n.INT||kt===n.UNSIGNED_INT||it.gpuType===hc;if(it.isInterleavedBufferAttribute){const K=it.data,ft=K.stride,Rt=it.offset;if(K.isInstancedInterleavedBuffer){for(let St=0;St<V.locationSize;St++)p(V.location+St,K.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let St=0;St<V.locationSize;St++)m(V.location+St);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let St=0;St<V.locationSize;St++)S(V.location+St,vt/V.locationSize,kt,gt,ft*Ct,(Rt+vt/V.locationSize*St)*Ct,J)}else{if(it.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)p(V.location+K,it.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let K=0;K<V.locationSize;K++)S(V.location+K,vt/V.locationSize,kt,gt,vt*Ct,vt/V.locationSize*K*Ct,J)}}else if(X!==void 0){const gt=X[Q];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(V.location,gt);break;case 3:n.vertexAttrib3fv(V.location,gt);break;case 4:n.vertexAttrib4fv(V.location,gt);break;default:n.vertexAttrib1fv(V.location,gt)}}}}T()}function P(){I();for(const y in i){const U=i[y];for(const B in U){const k=U[B];for(const q in k)h(k[q].object),delete k[q];delete U[B]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;const U=i[y.id];for(const B in U){const k=U[B];for(const q in k)h(k[q].object),delete k[q];delete U[B]}delete i[y.id]}function L(y){for(const U in i){const B=i[U];if(B[y.id]===void 0)continue;const k=B[y.id];for(const q in k)h(k[q].object),delete k[q];delete B[y.id]}}function I(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function s_(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function o_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Tn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const I=L===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==zn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ti&&!I)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:P,maxSamples:R}}function a_(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Ri,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const T=s?0:i,S=T*4;let x=p.clippingState||null;l.value=x,x=h(g,f,S,d);for(let P=0;P!==S;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==v;++S,x+=4)o.copy(u[S]).applyMatrix4(T,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function l_(n){let t=new WeakMap;function e(o,a){return a===To?o.mapping=Cr:a===il&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===To||a===il)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new wm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const vr=4,Wh=[.125,.215,.35,.446,.526,.582],Ii=20,Ia=new Pc,Xh=new zt;let Da=null,Ua=0,Na=0,Fa=!1;const Pi=(1+Math.sqrt(5))/2,hr=1/Pi,qh=[new D(-Pi,hr,0),new D(Pi,hr,0),new D(-hr,0,Pi),new D(hr,0,Pi),new D(0,Pi,-hr),new D(0,Pi,hr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],c_=new D;class zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=c_}=s;Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Na),this._renderer.xr.enabled=Fa,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:Nn,format:Tn,colorSpace:Pr,depthBuffer:!1},r=Yh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h_(s)),this._blurMaterial=u_(s,t,e)}return r}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,i,r,s){const l=new rn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xh),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new $e({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new jt(new Hr,v);let p=!1;const T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,p=!0):(v.color.copy(Xh),p=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));const P=this._cubeSize;fo(r,x*P,S>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=T}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Cr||t.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;fo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ia)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qh[(r-s-1)%qh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new jt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ii-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Ii;m>Ii&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);const p=[];let T=0;for(let L=0;L<Ii;++L){const I=L/v,E=Math.exp(-I*I/2);p.push(E),L===0?T+=E:L<m&&(T+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const x=this._sizeLods[r],P=3*x*(r>S-vr?r-S+vr:0),R=4*(this._cubeSize-x);fo(e,P,R,3*x,2*x),l.setRenderTarget(e),l.render(u,Ia)}}function h_(n){const t=[],e=[],i=[];let r=n;const s=n-vr+1+Wh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>n-vr?l=Wh[o-n+vr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,T=new Float32Array(v*g*d),S=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let R=0;R<d;R++){const L=R%3*2/3-1,I=R>2?0:-1,E=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];T.set(E,v*g*R),S.set(f,m*g*R);const y=[R,R,R,R,R,R];x.set(y,p*g*R)}const P=new be;P.setAttribute("position",new ue(T,v)),P.setAttribute("uv",new ue(S,m)),P.setAttribute("faceIndex",new ue(x,p)),t.push(P),r>vr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yh(n,t,e){const i=new _n(n,t,e);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fo(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function u_(n,t,e){const i=new Float32Array(Ii),r=new D(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function $h(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Zh(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Lc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function f_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===To||l===il,h=l===Cr||l===Rr;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new zl(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new zl(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function d_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Ss("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function p_(n,t,e,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const T=d.array;v=d.version;for(let S=0,x=T.length;S<x;S+=3){const P=T[S+0],R=T[S+1],L=T[S+2];f.push(P,R,R,L,L,P)}}else if(g!==void 0){const T=g.array;v=g.version;for(let S=0,x=T.length/3-1;S<x;S+=3){const P=S+0,R=S+1,L=S+2;f.push(P,R,R,L,L,P)}}else return;const m=new(_f(f)?Sf:yf)(f,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function m_(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let T=0;T<g;T++)p+=d[T]*v[T];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function v_(n,t,e){const i=new WeakMap,r=new de;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let E=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=a.attributes.position.count*S,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const R=new Float32Array(x*P*4*u),L=new xf(R,x,P,u);L.type=ti,L.needsUpdate=!0;const I=S*4;for(let y=0;y<u;y++){const U=m[y],B=p[y],k=T[y],q=x*P*4*y;for(let G=0;G<U.count;G++){const X=G*I;d===!0&&(r.fromBufferAttribute(U,G),R[q+X+0]=r.x,R[q+X+1]=r.y,R[q+X+2]=r.z,R[q+X+3]=0),g===!0&&(r.fromBufferAttribute(B,G),R[q+X+4]=r.x,R[q+X+5]=r.y,R[q+X+6]=r.z,R[q+X+7]=0),v===!0&&(r.fromBufferAttribute(k,G),R[q+X+8]=r.x,R[q+X+9]=r.y,R[q+X+10]=r.z,R[q+X+11]=k.itemSize===4?r.w:1)}}f={count:u,texture:L,size:new ot(x,P)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function __(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Hf=new He,Jh=new Af(1,1),Gf=new xf,Vf=new am,Wf=new Ef,Kh=[],jh=[],Qh=new Float32Array(16),tu=new Float32Array(9),eu=new Float32Array(4);function Vr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Kh[r];if(s===void 0&&(s=new Float32Array(r),Kh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vo(n,t){let e=jh[t];e===void 0&&(e=new Int32Array(t),jh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function x_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function M_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function y_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function S_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function w_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;eu.set(i),n.uniformMatrix2fv(this.addr,!1,eu),Ue(e,i)}}function b_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;tu.set(i),n.uniformMatrix3fv(this.addr,!1,tu),Ue(e,i)}}function E_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Qh.set(i),n.uniformMatrix4fv(this.addr,!1,Qh),Ue(e,i)}}function T_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function A_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function C_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function R_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function P_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function L_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function I_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function D_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function U_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Jh.compareFunction=vf,s=Jh):s=Hf,e.setTexture2D(t||s,r)}function N_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Vf,r)}function F_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Wf,r)}function O_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Gf,r)}function B_(n){switch(n){case 5126:return x_;case 35664:return M_;case 35665:return y_;case 35666:return S_;case 35674:return w_;case 35675:return b_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return L_;case 36295:return I_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(n,t){n.uniform1fv(this.addr,t)}function k_(n,t){const e=Vr(t,this.size,2);n.uniform2fv(this.addr,e)}function H_(n,t){const e=Vr(t,this.size,3);n.uniform3fv(this.addr,e)}function G_(n,t){const e=Vr(t,this.size,4);n.uniform4fv(this.addr,e)}function V_(n,t){const e=Vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function W_(n,t){const e=Vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function X_(n,t){const e=Vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function q_(n,t){n.uniform1iv(this.addr,t)}function Y_(n,t){n.uniform2iv(this.addr,t)}function $_(n,t){n.uniform3iv(this.addr,t)}function Z_(n,t){n.uniform4iv(this.addr,t)}function J_(n,t){n.uniform1uiv(this.addr,t)}function K_(n,t){n.uniform2uiv(this.addr,t)}function j_(n,t){n.uniform3uiv(this.addr,t)}function Q_(n,t){n.uniform4uiv(this.addr,t)}function tx(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Hf,s[o])}function ex(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Vf,s[o])}function nx(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Wf,s[o])}function ix(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Gf,s[o])}function rx(n){switch(n){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return K_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class sx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}}class ox{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}}class ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function nu(n,t){n.seq.push(t),n.map[t.id]=t}function lx(n,t,e){const i=n.name,r=i.length;for(Oa.lastIndex=0;;){const s=Oa.exec(i),o=Oa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){nu(e,c===void 0?new sx(a,n,t):new ox(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ax(a),nu(e,u)),e=u}}}class bo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);lx(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function iu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const cx=37297;let hx=0;function ux(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ru=new Kt;function fx(n){re._getMatrix(ru,re.workingColorSpace,n);const t=`mat3( ${ru.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function su(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+ux(n.getShaderSource(t),a)}else return s}function dx(n,t){const e=fx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(n,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="Cineon";break;case cc:e="ACESFilmic";break;case sf:e="AgX";break;case of:e="Neutral";break;case rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const po=new D;function mx(){re.getLuminanceCoefficients(po);const n=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function vx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _x(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function cs(n){return n!==""}function ou(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function au(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(n){return n.replace(xx,yx)}const Mx=new Map;function yx(n,t){let e=Qt[t];if(e===void 0){const i=Mx.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kl(e)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(n){return n.replace(Sx,wx)}function wx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function bx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ku?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Rr:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ax(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qu:t="ENVMAP_BLENDING_MULTIPLY";break;case Ep:t="ENVMAP_BLENDING_MIX";break;case Tp:t="ENVMAP_BLENDING_ADD";break}return t}function Cx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Rx(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=bx(e),c=Ex(e),h=Tx(e),u=Ax(e),f=Cx(e),d=gx(e),g=vx(s),v=r.createProgram();let m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cs).join(`
`),p.length>0&&(p+=`
`)):(m=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),p=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Qt.tonemapping_pars_fragment:"",e.toneMapping!==_i?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),o=kl(o),o=ou(o,e),o=au(o,e),a=kl(a),a=ou(a,e),a=au(a,e),o=lu(o),a=lu(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=T+m+o,x=T+p+a,P=iu(r,r.VERTEX_SHADER,S),R=iu(r,r.FRAGMENT_SHADER,x);r.attachShader(v,P),r.attachShader(v,R),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function L(U){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(v)||"",k=r.getShaderInfoLog(P)||"",q=r.getShaderInfoLog(R)||"",G=B.trim(),X=k.trim(),Q=q.trim();let V=!0,it=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,P,R);else{const gt=su(r,P,"vertex"),vt=su(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+gt+`
`+vt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(X===""||Q==="")&&(it=!1);it&&(U.diagnostics={runnable:V,programLog:G,vertexShader:{log:X,prefix:m},fragmentShader:{log:Q,prefix:p}})}r.deleteShader(P),r.deleteShader(R),I=new bo(r,v),E=_x(r,v)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,cx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}let Px=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ix(t),e.set(t,i)),i}}class Ix{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}}function Dx(n,t,e,i,r,s,o){const a=new Mc,l=new Lx,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,y,U,B,k){const q=B.fog,G=k.geometry,X=E.isMeshStandardMaterial?B.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||X),V=Q&&Q.mapping===Bo?Q.image.height:null,it=g[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=gt!==void 0?gt.length:0;let At=0;G.morphAttributes.position!==void 0&&(At=1),G.morphAttributes.normal!==void 0&&(At=2),G.morphAttributes.color!==void 0&&(At=3);let Pt,kt,Ct,J;if(it){const le=Ln[it];Pt=le.vertexShader,kt=le.fragmentShader}else Pt=E.vertexShader,kt=E.fragmentShader,l.update(E),Ct=l.getVertexShaderID(E),J=l.getFragmentShaderID(E);const K=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Rt=k.isInstancedMesh===!0,St=k.isBatchedMesh===!0,nt=!!E.map,Mt=!!E.matcap,C=!!Q,H=!!E.aoMap,W=!!E.lightMap,tt=!!E.bumpMap,et=!!E.normalMap,dt=!!E.displacementMap,at=!!E.emissiveMap,_t=!!E.metalnessMap,$t=!!E.roughnessMap,Tt=E.anisotropy>0,w=E.clearcoat>0,_=E.dispersion>0,z=E.iridescence>0,Z=E.sheen>0,st=E.transmission>0,j=Tt&&!!E.anisotropyMap,Dt=w&&!!E.clearcoatMap,mt=w&&!!E.clearcoatNormalMap,Ut=w&&!!E.clearcoatRoughnessMap,Nt=z&&!!E.iridescenceMap,lt=z&&!!E.iridescenceThicknessMap,Et=Z&&!!E.sheenColorMap,qt=Z&&!!E.sheenRoughnessMap,Bt=!!E.specularMap,wt=!!E.specularColorMap,Jt=!!E.specularIntensityMap,N=st&&!!E.transmissionMap,ut=st&&!!E.thicknessMap,xt=!!E.gradientMap,It=!!E.alphaMap,ct=E.alphaTest>0,rt=!!E.alphaHash,Ot=!!E.extensions;let Zt=_i;E.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Zt=n.toneMapping);const ge={shaderID:it,shaderType:E.type,shaderName:E.name,vertexShader:Pt,fragmentShader:kt,defines:E.defines,customVertexShaderID:Ct,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:St,batchingColor:St&&k._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&k.instanceColor!==null,instancingMorph:Rt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Pr,alphaToCoverage:!!E.alphaToCoverage,map:nt,matcap:Mt,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:V,aoMap:H,lightMap:W,bumpMap:tt,normalMap:et,displacementMap:f&&dt,emissiveMap:at,normalMapObjectSpace:et&&E.normalMapType===Pp,normalMapTangentSpace:et&&E.normalMapType===gf,metalnessMap:_t,roughnessMap:$t,anisotropy:Tt,anisotropyMap:j,clearcoat:w,clearcoatMap:Dt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ut,dispersion:_,iridescence:z,iridescenceMap:Nt,iridescenceThicknessMap:lt,sheen:Z,sheenColorMap:Et,sheenRoughnessMap:qt,specularMap:Bt,specularColorMap:wt,specularIntensityMap:Jt,transmission:st,transmissionMap:N,thicknessMap:ut,gradientMap:xt,opaque:E.transparent===!1&&E.blending===Fi&&E.alphaToCoverage===!1,alphaMap:It,alphaTest:ct,alphaHash:rt,combine:E.combine,mapUv:nt&&v(E.map.channel),aoMapUv:H&&v(E.aoMap.channel),lightMapUv:W&&v(E.lightMap.channel),bumpMapUv:tt&&v(E.bumpMap.channel),normalMapUv:et&&v(E.normalMap.channel),displacementMapUv:dt&&v(E.displacementMap.channel),emissiveMapUv:at&&v(E.emissiveMap.channel),metalnessMapUv:_t&&v(E.metalnessMap.channel),roughnessMapUv:$t&&v(E.roughnessMap.channel),anisotropyMapUv:j&&v(E.anisotropyMap.channel),clearcoatMapUv:Dt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:qt&&v(E.sheenRoughnessMap.channel),specularMapUv:Bt&&v(E.specularMap.channel),specularColorMapUv:wt&&v(E.specularColorMap.channel),specularIntensityMapUv:Jt&&v(E.specularIntensityMap.channel),transmissionMapUv:N&&v(E.transmissionMap.channel),thicknessMapUv:ut&&v(E.thicknessMap.channel),alphaMapUv:It&&v(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(et||Tt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(nt||It),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:nt&&E.map.isVideoTexture===!0&&re.getTransfer(E.map.colorSpace)===ce,decodeVideoTextureEmissive:at&&E.emissiveMap.isVideoTexture===!0&&re.getTransfer(E.emissiveMap.colorSpace)===ce,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===qe,flipSided:E.side===Ye,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ot&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&E.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const U in E.defines)y.push(U),y.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(T(y,E),S(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function T(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function S(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const y=g[E.type];let U;if(y){const B=Ln[y];U=ws.clone(B.uniforms)}else U=E.uniforms;return U}function P(E,y){let U;for(let B=0,k=h.length;B<k;B++){const q=h[B];if(q.cacheKey===y){U=q,++U.usedTimes;break}}return U===void 0&&(U=new Rx(n,y,E,s),h.push(U)),U}function R(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function L(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:I}}function Ux(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Nx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function hu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function uu(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Nx),i.length>1&&i.sort(f||hu),r.length>1&&r.sort(f||hu)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Fx(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new uu,n.set(i,[o])):r>=s.length?(o=new uu,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ox(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Bx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let zx=0;function kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hx(n){const t=new Ox,e=Bx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new me,o=new me;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,T=0,S=0,x=0,P=0,R=0,L=0;c.sort(kx);for(let E=0,y=c.length;E<y;E++){const U=c[E],B=U.color,k=U.intensity,q=U.distance,G=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=B.r*k,u+=B.g*k,f+=B.b*k;else if(U.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(U.sh.coefficients[X],k);L++}else if(U.isDirectionalLight){const X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Q=U.shadow,V=e.get(U);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=U.shadow.matrix,T++}i.directional[d]=X,d++}else if(U.isSpotLight){const X=t.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(B).multiplyScalar(k),X.distance=q,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,i.spot[v]=X;const Q=U.shadow;if(U.map&&(i.spotLightMap[P]=U.map,P++,Q.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[v]=Q.matrix,U.castShadow){const V=e.get(U);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=G,x++}v++}else if(U.isRectAreaLight){const X=t.get(U);X.color.copy(B).multiplyScalar(k),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=X,m++}else if(U.isPointLight){const X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){const Q=U.shadow,V=e.get(U);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=U.shadow.matrix,S++}i.point[g]=X,g++}else if(U.isHemisphereLight){const X=t.get(U);X.skyColor.copy(U.color).multiplyScalar(k),X.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==P||I.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+P-R,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,I.directionalLength=d,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=P,I.numLightProbes=L,i.version=zx++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const S=c[p];if(S.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(S.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function fu(n){const t=new Hx(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Gx(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new fu(n),t.set(r,[a])):s>=o.length?(a=new fu(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xx(n,t,e){let i=new Sc;const r=new ot,s=new ot,o=new de,a=new l0({depthPacking:Rp}),l=new c0,c={},h=e.maxTextureSize,u={[si]:Ye,[Ye]:si,[qe]:qe},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let p=this.type;this.render=function(R,L,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const E=n.getRenderTarget(),y=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ni),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==Jn&&this.type===Jn,q=p===Jn&&this.type!==Jn;for(let G=0,X=R.length;G<X;G++){const Q=R[G],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const it=V.getFrameExtents();if(r.multiply(it),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/it.x),r.x=s.x*it.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/it.y),r.y=s.y*it.y,V.mapSize.y=s.y)),V.map===null||k===!0||q===!0){const vt=this.type!==Jn?{minFilter:An,magFilter:An}:{};V.map!==null&&V.map.dispose(),V.map=new _n(r.x,r.y,vt),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const gt=V.getViewportCount();for(let vt=0;vt<gt;vt++){const At=V.getViewport(vt);o.set(s.x*At.x,s.y*At.y,s.x*At.z,s.y*At.w),B.viewport(o),V.updateMatrices(Q,vt),i=V.getFrustum(),x(L,I,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===Jn&&T(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,y,U)};function T(R,L){const I=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new _n(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,I,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,I,d,v,null)}function S(R,L,I,E){let y=null;const U=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)y=U;else if(y=I.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const B=y.uuid,k=L.uuid;let q=c[B];q===void 0&&(q={},c[B]=q);let G=q[k];G===void 0&&(G=y.clone(),q[k]=G,L.addEventListener("dispose",P)),y=G}if(y.visible=L.visible,y.wireframe=L.wireframe,E===Jn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=n.properties.get(y);B.light=I}return y}function x(R,L,I,E,y){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Jn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const k=t.update(R),q=R.material;if(Array.isArray(q)){const G=k.groups;for(let X=0,Q=G.length;X<Q;X++){const V=G[X],it=q[V.materialIndex];if(it&&it.visible){const gt=S(R,it,E,y);R.onBeforeShadow(n,R,L,I,k,gt,V),n.renderBufferDirect(I,null,k,gt,R,V),R.onAfterShadow(n,R,L,I,k,gt,V)}}}else if(q.visible){const G=S(R,q,E,y);R.onBeforeShadow(n,R,L,I,k,G,null),n.renderBufferDirect(I,null,k,G,R,null),R.onAfterShadow(n,R,L,I,k,G,null)}}const B=R.children;for(let k=0,q=B.length;k<q;k++)x(B[k],L,I,E,y)}function P(R){R.target.removeEventListener("dispose",P);for(const I in c){const E=c[I],y=R.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const qx={[Ja]:Ka,[ja]:el,[Qa]:nl,[Ar]:tl,[Ka]:Ja,[el]:ja,[nl]:Qa,[tl]:Ar};function Yx(n,t){function e(){let N=!1;const ut=new de;let xt=null;const It=new de(0,0,0,0);return{setMask:function(ct){xt!==ct&&!N&&(n.colorMask(ct,ct,ct,ct),xt=ct)},setLocked:function(ct){N=ct},setClear:function(ct,rt,Ot,Zt,ge){ge===!0&&(ct*=Zt,rt*=Zt,Ot*=Zt),ut.set(ct,rt,Ot,Zt),It.equals(ut)===!1&&(n.clearColor(ct,rt,Ot,Zt),It.copy(ut))},reset:function(){N=!1,xt=null,It.set(-1,0,0,0)}}}function i(){let N=!1,ut=!1,xt=null,It=null,ct=null;return{setReversed:function(rt){if(ut!==rt){const Ot=t.get("EXT_clip_control");rt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),ut=rt;const Zt=ct;ct=null,this.setClear(Zt)}},getReversed:function(){return ut},setTest:function(rt){rt?K(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(rt){xt!==rt&&!N&&(n.depthMask(rt),xt=rt)},setFunc:function(rt){if(ut&&(rt=qx[rt]),It!==rt){switch(rt){case Ja:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=rt}},setLocked:function(rt){N=rt},setClear:function(rt){ct!==rt&&(ut&&(rt=1-rt),n.clearDepth(rt),ct=rt)},reset:function(){N=!1,xt=null,It=null,ct=null,ut=!1}}}function r(){let N=!1,ut=null,xt=null,It=null,ct=null,rt=null,Ot=null,Zt=null,ge=null;return{setTest:function(le){N||(le?K(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(le){ut!==le&&!N&&(n.stencilMask(le),ut=le)},setFunc:function(le,Vn,Cn){(xt!==le||It!==Vn||ct!==Cn)&&(n.stencilFunc(le,Vn,Cn),xt=le,It=Vn,ct=Cn)},setOp:function(le,Vn,Cn){(rt!==le||Ot!==Vn||Zt!==Cn)&&(n.stencilOp(le,Vn,Cn),rt=le,Ot=Vn,Zt=Cn)},setLocked:function(le){N=le},setClear:function(le){ge!==le&&(n.clearStencil(le),ge=le)},reset:function(){N=!1,ut=null,xt=null,It=null,ct=null,rt=null,Ot=null,Zt=null,ge=null}}}const s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,T=null,S=null,x=null,P=null,R=null,L=new zt(0,0,0),I=0,E=!1,y=null,U=null,B=null,k=null,q=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=Q>=2);let it=null,gt={};const vt=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),Pt=new de().fromArray(vt),kt=new de().fromArray(At);function Ct(N,ut,xt,It){const ct=new Uint8Array(4),rt=n.createTexture();n.bindTexture(N,rt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<xt;Ot++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ut+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return rt}const J={};J[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Ar),tt(!1),et(oh),K(n.CULL_FACE),H(ni);function K(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function ft(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Rt(N,ut){return u[N]!==ut?(n.bindFramebuffer(N,ut),u[N]=ut,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function St(N,ut){let xt=d,It=!1;if(N){xt=f.get(ut),xt===void 0&&(xt=[],f.set(ut,xt));const ct=N.textures;if(xt.length!==ct.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Ot=ct.length;rt<Ot;rt++)xt[rt]=n.COLOR_ATTACHMENT0+rt;xt.length=ct.length,It=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,It=!0);It&&n.drawBuffers(xt)}function nt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const Mt={[Li]:n.FUNC_ADD,[lp]:n.FUNC_SUBTRACT,[cp]:n.FUNC_REVERSE_SUBTRACT};Mt[hp]=n.MIN,Mt[up]=n.MAX;const C={[fp]:n.ZERO,[dp]:n.ONE,[pp]:n.SRC_COLOR,[$a]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[gp]:n.DST_ALPHA,[mp]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[xp]:n.ONE_MINUS_DST_COLOR,[vp]:n.ONE_MINUS_DST_ALPHA,[yp]:n.CONSTANT_COLOR,[Sp]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[bp]:n.ONE_MINUS_CONSTANT_ALPHA};function H(N,ut,xt,It,ct,rt,Ot,Zt,ge,le){if(N===ni){v===!0&&(ft(n.BLEND),v=!1);return}if(v===!1&&(K(n.BLEND),v=!0),N!==ap){if(N!==m||le!==E){if((p!==Li||x!==Li)&&(n.blendEquation(n.FUNC_ADD),p=Li,x=Li),le)switch(N){case Fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ie:n.blendFunc(n.ONE,n.ONE);break;case ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ie:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,S=null,P=null,R=null,L.set(0,0,0),I=0,m=N,E=le}return}ct=ct||ut,rt=rt||xt,Ot=Ot||It,(ut!==p||ct!==x)&&(n.blendEquationSeparate(Mt[ut],Mt[ct]),p=ut,x=ct),(xt!==T||It!==S||rt!==P||Ot!==R)&&(n.blendFuncSeparate(C[xt],C[It],C[rt],C[Ot]),T=xt,S=It,P=rt,R=Ot),(Zt.equals(L)===!1||ge!==I)&&(n.blendColor(Zt.r,Zt.g,Zt.b,ge),L.copy(Zt),I=ge),m=N,E=!1}function W(N,ut){N.side===qe?ft(n.CULL_FACE):K(n.CULL_FACE);let xt=N.side===Ye;ut&&(xt=!xt),tt(xt),N.blending===Fi&&N.transparent===!1?H(ni):H(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const It=N.stencilWrite;a.setTest(It),It&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function et(N){N!==sp?(K(n.CULL_FACE),N!==U&&(N===oh?n.cullFace(n.BACK):N===op?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),U=N}function dt(N){N!==B&&(X&&n.lineWidth(N),B=N)}function at(N,ut,xt){N?(K(n.POLYGON_OFFSET_FILL),(k!==ut||q!==xt)&&(n.polygonOffset(ut,xt),k=ut,q=xt)):ft(n.POLYGON_OFFSET_FILL)}function _t(N){N?K(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function $t(N){N===void 0&&(N=n.TEXTURE0+G-1),it!==N&&(n.activeTexture(N),it=N)}function Tt(N,ut,xt){xt===void 0&&(it===null?xt=n.TEXTURE0+G-1:xt=it);let It=gt[xt];It===void 0&&(It={type:void 0,texture:void 0},gt[xt]=It),(It.type!==N||It.texture!==ut)&&(it!==xt&&(n.activeTexture(xt),it=xt),n.bindTexture(N,ut||J[N]),It.type=N,It.texture=ut)}function w(){const N=gt[it];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(N){Pt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Pt.copy(N))}function qt(N){kt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),kt.copy(N))}function Bt(N,ut){let xt=c.get(ut);xt===void 0&&(xt=new WeakMap,c.set(ut,xt));let It=xt.get(N);It===void 0&&(It=n.getUniformBlockIndex(ut,N.name),xt.set(N,It))}function wt(N,ut){const It=c.get(ut).get(N);l.get(ut)!==It&&(n.uniformBlockBinding(ut,It,N.__bindingPointIndex),l.set(ut,It))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,gt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,T=null,S=null,x=null,P=null,R=null,L=new zt(0,0,0),I=0,E=!1,y=null,U=null,B=null,k=null,q=null,Pt.set(0,0,n.canvas.width,n.canvas.height),kt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:Rt,drawBuffers:St,useProgram:nt,setBlending:H,setMaterial:W,setFlipSided:tt,setCullFace:et,setLineWidth:dt,setPolygonOffset:at,setScissorTest:_t,activeTexture:$t,bindTexture:Tt,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Nt,texImage3D:lt,updateUBOMapping:Bt,uniformBlockBinding:wt,texStorage2D:mt,texStorage3D:Ut,texSubImage2D:Z,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:Dt,scissor:Et,viewport:qt,reset:Jt}}function $x(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return d?new OffscreenCanvas(w,_):ys("canvas")}function v(w,_,z){let Z=1;const st=Tt(w);if((st.width>z||st.height>z)&&(Z=z/Math.max(st.width,st.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const j=Math.floor(Z*st.width),Dt=Math.floor(Z*st.height);u===void 0&&(u=g(j,Dt));const mt=_?g(j,Dt):u;return mt.width=j,mt.height=Dt,mt.getContext("2d").drawImage(w,0,0,j,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+Dt+")."),mt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,_,z,Z,st=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=_;if(_===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8)),_===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),_===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8)),_===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),_===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),_===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),_===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),_===n.RGBA){const Dt=st?Ao:re.getTransfer(Z);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=Dt===ce?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(w,_){let z;return w?_===null||_===zi||_===vs?z=n.DEPTH24_STENCIL8:_===ti?z=n.DEPTH32F_STENCIL8:_===gs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===zi||_===vs?z=n.DEPTH_COMPONENT24:_===ti?z=n.DEPTH_COMPONENT32F:_===gs&&(z=n.DEPTH_COMPONENT16),z}function P(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==An&&w.minFilter!==on?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function R(w){const _=w.target;_.removeEventListener("dispose",R),I(_),_.isVideoTexture&&h.delete(_)}function L(w){const _=w.target;_.removeEventListener("dispose",L),y(_)}function I(w){const _=i.get(w);if(_.__webglInit===void 0)return;const z=w.source,Z=f.get(z);if(Z){const st=Z[_.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(w),Object.keys(Z).length===0&&f.delete(z)}i.remove(w)}function E(w){const _=i.get(w);n.deleteTexture(_.__webglTexture);const z=w.source,Z=f.get(z);delete Z[_.__cacheKey],o.memory.textures--}function y(w){const _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let st=0;st<_.__webglFramebuffer[Z].length;st++)n.deleteFramebuffer(_.__webglFramebuffer[Z][st]);else n.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[Z]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const z=w.textures;for(let Z=0,st=z.length;Z<st;Z++){const j=i.get(z[Z]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(z[Z])}i.remove(w)}let U=0;function B(){U=0}function k(){const w=U;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),U+=1,w}function q(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function G(w,_){const z=i.get(w);if(w.isVideoTexture&&_t(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){const Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,w,_);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+_)}function X(w,_){const z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){J(z,w,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+_)}function Q(w,_){const z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){J(z,w,_);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+_)}function V(w,_){const z=i.get(w);if(w.version>0&&z.__version!==w.version){K(z,w,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+_)}const it={[Qn]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},gt={[An]:n.NEAREST,[Ap]:n.NEAREST_MIPMAP_NEAREST,[zs]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[na]:n.LINEAR_MIPMAP_NEAREST,[Dn]:n.LINEAR_MIPMAP_LINEAR},vt={[Lp]:n.NEVER,[Op]:n.ALWAYS,[Ip]:n.LESS,[vf]:n.LEQUAL,[Dp]:n.EQUAL,[Fp]:n.GEQUAL,[Up]:n.GREATER,[Np]:n.NOTEQUAL};function At(w,_){if(_.type===ti&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===on||_.magFilter===na||_.magFilter===zs||_.magFilter===Dn||_.minFilter===on||_.minFilter===na||_.minFilter===zs||_.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,it[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,it[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,it[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,gt[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,gt[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===An||_.minFilter!==zs&&_.minFilter!==Dn||_.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Pt(w,_){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R));const Z=_.source;let st=f.get(Z);st===void 0&&(st={},f.set(Z,st));const j=q(_);if(j!==w.__cacheKey){st[j]===void 0&&(st[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),st[j].usedTimes++;const Dt=st[w.__cacheKey];Dt!==void 0&&(st[w.__cacheKey].usedTimes--,Dt.usedTimes===0&&E(_)),w.__cacheKey=j,w.__webglTexture=st[j].texture}return z}function kt(w,_,z){return Math.floor(Math.floor(w/z)/_)}function Ct(w,_,z,Z){const j=w.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,z,Z,_.data);else{j.sort((lt,Et)=>lt.start-Et.start);let Dt=0;for(let lt=1;lt<j.length;lt++){const Et=j[Dt],qt=j[lt],Bt=Et.start+Et.count,wt=kt(qt.start,_.width,4),Jt=kt(Et.start,_.width,4);qt.start<=Bt+1&&wt===Jt&&kt(qt.start+qt.count-1,_.width,4)===wt?Et.count=Math.max(Et.count,qt.start+qt.count-Et.start):(++Dt,j[Dt]=qt)}j.length=Dt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),Ut=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let lt=0,Et=j.length;lt<Et;lt++){const qt=j[lt],Bt=Math.floor(qt.start/4),wt=Math.ceil(qt.count/4),Jt=Bt%_.width,N=Math.floor(Bt/_.width),ut=wt,xt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Jt,N,ut,xt,z,Z,_.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function J(w,_,z){let Z=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=n.TEXTURE_3D);const st=Pt(w,_),j=_.source;e.bindTexture(Z,w.__webglTexture,n.TEXTURE0+z);const Dt=i.get(j);if(j.version!==Dt.__version||st===!0){e.activeTexture(n.TEXTURE0+z);const mt=re.getPrimaries(re.workingColorSpace),Ut=_.colorSpace===gi?null:re.getPrimaries(_.colorSpace),Nt=_.colorSpace===gi||mt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let lt=v(_.image,!1,r.maxTextureSize);lt=$t(_,lt);const Et=s.convert(_.format,_.colorSpace),qt=s.convert(_.type);let Bt=S(_.internalFormat,Et,qt,_.colorSpace,_.isVideoTexture);At(Z,_);let wt;const Jt=_.mipmaps,N=_.isVideoTexture!==!0,ut=Dt.__version===void 0||st===!0,xt=j.dataReady,It=P(_,lt);if(_.isDepthTexture)Bt=x(_.format===xs,_.type),ut&&(N?e.texStorage2D(n.TEXTURE_2D,1,Bt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Et,qt,null));else if(_.isDataTexture)if(Jt.length>0){N&&ut&&e.texStorage2D(n.TEXTURE_2D,It,Bt,Jt[0].width,Jt[0].height);for(let ct=0,rt=Jt.length;ct<rt;ct++)wt=Jt[ct],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,wt.width,wt.height,Et,qt,wt.data):e.texImage2D(n.TEXTURE_2D,ct,Bt,wt.width,wt.height,0,Et,qt,wt.data);_.generateMipmaps=!1}else N?(ut&&e.texStorage2D(n.TEXTURE_2D,It,Bt,lt.width,lt.height),xt&&Ct(_,lt,Et,qt)):e.texImage2D(n.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Et,qt,lt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Bt,Jt[0].width,Jt[0].height,lt.depth);for(let ct=0,rt=Jt.length;ct<rt;ct++)if(wt=Jt[ct],_.format!==Tn)if(Et!==null)if(N){if(xt)if(_.layerUpdates.size>0){const Ot=Vh(wt.width,wt.height,_.format,_.type);for(const Zt of _.layerUpdates){const ge=wt.data.subarray(Zt*Ot/wt.data.BYTES_PER_ELEMENT,(Zt+1)*Ot/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Zt,wt.width,wt.height,1,Et,ge)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,wt.width,wt.height,lt.depth,Et,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Bt,wt.width,wt.height,lt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,wt.width,wt.height,lt.depth,Et,qt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Bt,wt.width,wt.height,lt.depth,0,Et,qt,wt.data)}else{N&&ut&&e.texStorage2D(n.TEXTURE_2D,It,Bt,Jt[0].width,Jt[0].height);for(let ct=0,rt=Jt.length;ct<rt;ct++)wt=Jt[ct],_.format!==Tn?Et!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Bt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?xt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,wt.width,wt.height,Et,qt,wt.data):e.texImage2D(n.TEXTURE_2D,ct,Bt,wt.width,wt.height,0,Et,qt,wt.data)}else if(_.isDataArrayTexture)if(N){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Bt,lt.width,lt.height,lt.depth),xt)if(_.layerUpdates.size>0){const ct=Vh(lt.width,lt.height,_.format,_.type);for(const rt of _.layerUpdates){const Ot=lt.data.subarray(rt*ct/lt.data.BYTES_PER_ELEMENT,(rt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,Et,qt,Ot)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,qt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,lt.width,lt.height,lt.depth,0,Et,qt,lt.data);else if(_.isData3DTexture)N?(ut&&e.texStorage3D(n.TEXTURE_3D,It,Bt,lt.width,lt.height,lt.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,qt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,lt.width,lt.height,lt.depth,0,Et,qt,lt.data);else if(_.isFramebufferTexture){if(ut)if(N)e.texStorage2D(n.TEXTURE_2D,It,Bt,lt.width,lt.height);else{let ct=lt.width,rt=lt.height;for(let Ot=0;Ot<It;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Bt,ct,rt,0,Et,qt,null),ct>>=1,rt>>=1}}else if(Jt.length>0){if(N&&ut){const ct=Tt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,It,Bt,ct.width,ct.height)}for(let ct=0,rt=Jt.length;ct<rt;ct++)wt=Jt[ct],N?xt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Et,qt,wt):e.texImage2D(n.TEXTURE_2D,ct,Bt,Et,qt,wt);_.generateMipmaps=!1}else if(N){if(ut){const ct=Tt(lt);e.texStorage2D(n.TEXTURE_2D,It,Bt,ct.width,ct.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,qt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Et,qt,lt);m(_)&&p(Z),Dt.__version=j.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function K(w,_,z){if(_.image.length!==6)return;const Z=Pt(w,_),st=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+z);const j=i.get(st);if(st.version!==j.__version||Z===!0){e.activeTexture(n.TEXTURE0+z);const Dt=re.getPrimaries(re.workingColorSpace),mt=_.colorSpace===gi?null:re.getPrimaries(_.colorSpace),Ut=_.colorSpace===gi||Dt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Nt=_.isCompressedTexture||_.image[0].isCompressedTexture,lt=_.image[0]&&_.image[0].isDataTexture,Et=[];for(let rt=0;rt<6;rt++)!Nt&&!lt?Et[rt]=v(_.image[rt],!0,r.maxCubemapSize):Et[rt]=lt?_.image[rt].image:_.image[rt],Et[rt]=$t(_,Et[rt]);const qt=Et[0],Bt=s.convert(_.format,_.colorSpace),wt=s.convert(_.type),Jt=S(_.internalFormat,Bt,wt,_.colorSpace),N=_.isVideoTexture!==!0,ut=j.__version===void 0||Z===!0,xt=st.dataReady;let It=P(_,qt);At(n.TEXTURE_CUBE_MAP,_);let ct;if(Nt){N&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Jt,qt.width,qt.height);for(let rt=0;rt<6;rt++){ct=Et[rt].mipmaps;for(let Ot=0;Ot<ct.length;Ot++){const Zt=ct[Ot];_.format!==Tn?Bt!==null?N?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,Zt.width,Zt.height,Bt,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,Jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,0,0,Zt.width,Zt.height,Bt,wt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot,Jt,Zt.width,Zt.height,0,Bt,wt,Zt.data)}}}else{if(ct=_.mipmaps,N&&ut){ct.length>0&&It++;const rt=Tt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Et[rt].width,Et[rt].height,Bt,wt,Et[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Et[rt].width,Et[rt].height,0,Bt,wt,Et[rt].data);for(let Ot=0;Ot<ct.length;Ot++){const ge=ct[Ot].image[rt].image;N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,ge.width,ge.height,Bt,wt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,Jt,ge.width,ge.height,0,Bt,wt,ge.data)}}else{N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Bt,wt,Et[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Bt,wt,Et[rt]);for(let Ot=0;Ot<ct.length;Ot++){const Zt=ct[Ot];N?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,0,0,Bt,wt,Zt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot+1,Jt,Bt,wt,Zt.image[rt])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),j.__version=st.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ft(w,_,z,Z,st,j){const Dt=s.convert(z.format,z.colorSpace),mt=s.convert(z.type),Ut=S(z.internalFormat,Dt,mt,z.colorSpace),Nt=i.get(_),lt=i.get(z);if(lt.__renderTarget=_,!Nt.__hasExternalTextures){const Et=Math.max(1,_.width>>j),qt=Math.max(1,_.height>>j);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,j,Ut,Et,qt,_.depth,0,Dt,mt,null):e.texImage2D(st,j,Ut,Et,qt,0,Dt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),at(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,st,lt.__webglTexture,0,dt(_)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,st,lt.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(w,_,z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){const Z=_.depthTexture,st=Z&&Z.isDepthTexture?Z.type:null,j=x(_.stencilBuffer,st),Dt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=dt(_);at(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,j,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,j,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,j,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,w)}else{const Z=_.textures;for(let st=0;st<Z.length;st++){const j=Z[st],Dt=s.convert(j.format,j.colorSpace),mt=s.convert(j.type),Ut=S(j.internalFormat,Dt,mt,j.colorSpace),Nt=dt(_);z&&at(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Ut,_.width,_.height):at(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Ut,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);const st=Z.__webglTexture,j=dt(_);if(_.depthTexture.format===_s)at(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(_.depthTexture.format===xs)at(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function nt(w){const _=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const Z=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){const st=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",st)};Z.addEventListener("dispose",st),_.__depthDisposeCallback=st}_.__boundDepthTexture=Z}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Z=w.texture.mipmaps;Z&&Z.length>0?St(_.__webglFramebuffer[0],w):St(_.__webglFramebuffer,w)}else if(z){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=n.createRenderbuffer(),Rt(_.__webglDepthbuffer[Z],w,!1);else{const st=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}else{const Z=w.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Rt(_.__webglDepthbuffer,w,!1);else{const st=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(w,_,z){const Z=i.get(w);_!==void 0&&ft(Z.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&nt(w)}function C(w){const _=w.texture,z=i.get(w),Z=i.get(_);w.addEventListener("dispose",L);const st=w.textures,j=w.isWebGLCubeRenderTarget===!0,Dt=st.length>1;if(Dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=_.version,o.memory.textures++),j){z.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[mt]=[];for(let Ut=0;Ut<_.mipmaps.length;Ut++)z.__webglFramebuffer[mt][Ut]=n.createFramebuffer()}else z.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let mt=0;mt<_.mipmaps.length;mt++)z.__webglFramebuffer[mt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let mt=0,Ut=st.length;mt<Ut;mt++){const Nt=i.get(st[mt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&at(w)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let mt=0;mt<st.length;mt++){const Ut=st[mt];z.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[mt]);const Nt=s.convert(Ut.format,Ut.colorSpace),lt=s.convert(Ut.type),Et=S(Ut.internalFormat,Nt,lt,Ut.colorSpace,w.isXRRenderTarget===!0),qt=dt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Et,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,z.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),At(n.TEXTURE_CUBE_MAP,_);for(let mt=0;mt<6;mt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ut=0;Ut<_.mipmaps.length;Ut++)ft(z.__webglFramebuffer[mt][Ut],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ut);else ft(z.__webglFramebuffer[mt],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(_)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let mt=0,Ut=st.length;mt<Ut;mt++){const Nt=st[mt],lt=i.get(Nt);let Et=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Et=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,lt.__webglTexture),At(Et,Nt),ft(z.__webglFramebuffer,w,Nt,n.COLOR_ATTACHMENT0+mt,Et,0),m(Nt)&&p(Et)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(mt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Z.__webglTexture),At(mt,_),_.mipmaps&&_.mipmaps.length>0)for(let Ut=0;Ut<_.mipmaps.length;Ut++)ft(z.__webglFramebuffer[Ut],w,_,n.COLOR_ATTACHMENT0,mt,Ut);else ft(z.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,mt,0);m(_)&&p(mt),e.unbindTexture()}w.depthBuffer&&nt(w)}function H(w){const _=w.textures;for(let z=0,Z=_.length;z<Z;z++){const st=_[z];if(m(st)){const j=T(w),Dt=i.get(st).__webglTexture;e.bindTexture(j,Dt),p(j),e.unbindTexture()}}}const W=[],tt=[];function et(w){if(w.samples>0){if(at(w)===!1){const _=w.textures,z=w.width,Z=w.height;let st=n.COLOR_BUFFER_BIT;const j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(w),mt=_.length>1;if(mt)for(let Nt=0;Nt<_.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Ut=w.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<_.length;Nt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const lt=i.get(_[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,st,n.NEAREST),l===!0&&(W.length=0,tt.length=0,W.push(n.COLOR_ATTACHMENT0+Nt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(W.push(j),tt.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Nt=0;Nt<_.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const lt=i.get(_[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function dt(w){return Math.min(r.maxSamples,w.samples)}function at(w){const _=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _t(w){const _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function $t(w,_){const z=w.colorSpace,Z=w.format,st=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Pr&&z!==gi&&(re.getTransfer(z)===ce?(Z!==Tn||st!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function Tt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Mt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=at}function Zx(n,t){function e(i,r=gi){let s;const o=re.getTransfer(r);if(i===zn)return n.UNSIGNED_BYTE;if(i===uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lf)return n.BYTE;if(i===cf)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===hc)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===ff)return n.ALPHA;if(i===df)return n.RGB;if(i===Tn)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===pf)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===mf)return n.RG;if(i===pc)return n.RG_INTEGER;if(i===mc)return n.RGBA_INTEGER;if(i===Mo||i===yo||i===So||i===wo)if(o===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===ol||i===al||i===ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===hl||i===ul)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cl||i===hl)return o===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ul)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fl||i===dl||i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===Ml||i===yl||i===Sl||i===wl||i===bl||i===El)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===Cl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Tl)return o===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rl||i===Pl||i===Ll||i===Il)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`;class jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Cf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ve({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qx extends zr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new jx,p={},T=e.getContextAttributes();let S=null,x=null;const P=[],R=[],L=new ot;let I=null;const E=new rn;E.viewport=new de;const y=new rn;y.viewport=new de;const U=[E,y],B=new _0;let k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let K=P[J];return K===void 0&&(K=new wa,P[J]=K),K.getTargetRaySpace()},this.getControllerGrip=function(J){let K=P[J];return K===void 0&&(K=new wa,P[J]=K),K.getGripSpace()},this.getHand=function(J){let K=P[J];return K===void 0&&(K=new wa,P[J]=K),K.getHandSpace()};function G(J){const K=R.indexOf(J.inputSource);if(K===-1)return;const ft=P[K];ft!==void 0&&(ft.update(J.inputSource,J.frame,c||o),ft.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",Q);for(let J=0;J<P.length;J++){const K=R[J];K!==null&&(R[J]=null,P[J].disconnect(K))}k=null,q=null,m.reset();for(const J in p)delete p[J];t.setRenderTarget(S),d=null,f=null,u=null,r=null,x=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",X),r.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Rt=null,St=null;T.depth&&(St=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=T.stencil?xs:_s,Rt=T.stencil?vs:zi);const nt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(nt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new _n(f.textureWidth,f.textureHeight,{format:Tn,type:zn,depthTexture:new Af(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ft={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new _n(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ct.setContext(r),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let K=0;K<J.removed.length;K++){const ft=J.removed[K],Rt=R.indexOf(ft);Rt>=0&&(R[Rt]=null,P[Rt].disconnect(ft))}for(let K=0;K<J.added.length;K++){const ft=J.added[K];let Rt=R.indexOf(ft);if(Rt===-1){for(let nt=0;nt<P.length;nt++)if(nt>=R.length){R.push(ft),Rt=nt;break}else if(R[nt]===null){R[nt]=ft,Rt=nt;break}if(Rt===-1)break}const St=P[Rt];St&&St.connect(ft)}}const V=new D,it=new D;function gt(J,K,ft){V.setFromMatrixPosition(K.matrixWorld),it.setFromMatrixPosition(ft.matrixWorld);const Rt=V.distanceTo(it),St=K.projectionMatrix.elements,nt=ft.projectionMatrix.elements,Mt=St[14]/(St[10]-1),C=St[14]/(St[10]+1),H=(St[9]+1)/St[5],W=(St[9]-1)/St[5],tt=(St[8]-1)/St[0],et=(nt[8]+1)/nt[0],dt=Mt*tt,at=Mt*et,_t=Rt/(-tt+et),$t=_t*-tt;if(K.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX($t),J.translateZ(_t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),St[10]===-1)J.projectionMatrix.copy(K.projectionMatrix),J.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Tt=Mt+_t,w=C+_t,_=dt-$t,z=at+(Rt-$t),Z=H*C/w*Tt,st=W*C/w*Tt;J.projectionMatrix.makePerspective(_,z,Z,st,Tt,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function vt(J,K){K===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(K.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let K=J.near,ft=J.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),B.near=y.near=E.near=K,B.far=y.far=E.far=ft,(k!==B.near||q!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),k=B.near,q=B.far),B.layers.mask=J.layers.mask|6,E.layers.mask=B.layers.mask&3,y.layers.mask=B.layers.mask&5;const Rt=J.parent,St=B.cameras;vt(B,Rt);for(let nt=0;nt<St.length;nt++)vt(St[nt],Rt);St.length===2?gt(B,E,y):B.projectionMatrix.copy(E.projectionMatrix),At(J,B,Rt)};function At(J,K,ft){ft===null?J.matrix.copy(K.matrixWorld):(J.matrix.copy(ft.matrixWorld),J.matrix.invert(),J.matrix.multiply(K.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(K.projectionMatrix),J.projectionMatrixInverse.copy(K.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ms*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(J){return p[J]};let Pt=null;function kt(J,K){if(h=K.getViewerPose(c||o),g=K,h!==null){const ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Rt=!1;ft.length!==B.cameras.length&&(B.cameras.length=0,Rt=!0);for(let C=0;C<ft.length;C++){const H=ft[C];let W=null;if(d!==null)W=d.getViewport(H);else{const et=u.getViewSubImage(f,H);W=et.viewport,C===0&&(t.setRenderTargetTextures(x,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(x))}let tt=U[C];tt===void 0&&(tt=new rn,tt.layers.enable(C),tt.viewport=new de,U[C]=tt),tt.matrix.fromArray(H.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(H.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(W.x,W.y,W.width,W.height),C===0&&(B.matrix.copy(tt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Rt===!0&&B.cameras.push(tt)}const St=r.enabledFeatures;if(St&&St.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const C=u.getDepthInformation(ft[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<ft.length;C++){const H=ft[C].camera;if(H){let W=p[H];W||(W=new Cf,p[H]=W);const tt=u.getCameraImage(H);W.sourceTexture=tt}}}}for(let ft=0;ft<P.length;ft++){const Rt=R[ft],St=P[ft];Rt!==null&&St!==void 0&&St.update(Rt,K,c||o)}Pt&&Pt(J,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const Ct=new kf;Ct.setAnimationLoop(kt),this.setAnimationLoop=function(J){Pt=J},this.dispose=function(){}}}const Ci=new kn,tM=new me;function eM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,wf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,T,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),S=T.envMap,x=T.envMapRotation;S&&(m.envMap.value=S,Ci.copy(x),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(Ci)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nM(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){const x=S.program;i.uniformBlockBinding(T,x)}function c(T,S){let x=r[T.id];x===void 0&&(g(T),x=h(T),r[T.id]=x,T.addEventListener("dispose",m));const P=S.program;i.updateUBOMapping(T,P);const R=t.render.frame;s[T.id]!==R&&(f(T),s[T.id]=R)}function h(T){const S=u();T.__bindingPointIndex=S;const x=n.createBuffer(),P=T.__size,R=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const S=r[T.id],x=T.uniforms,P=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,L=x.length;R<L;R++){const I=Array.isArray(x[R])?x[R]:[x[R]];for(let E=0,y=I.length;E<y;E++){const U=I[E];if(d(U,R,E,P)===!0){const B=U.__offset,k=Array.isArray(U.value)?U.value:[U.value];let q=0;for(let G=0;G<k.length;G++){const X=k[G],Q=v(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,B+q,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,S,x,P){const R=T.value,L=S+"_"+x;if(P[L]===void 0)return typeof R=="number"||typeof R=="boolean"?P[L]=R:P[L]=R.clone(),!0;{const I=P[L];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return P[L]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(T){const S=T.uniforms;let x=0;const P=16;for(let L=0,I=S.length;L<I;L++){const E=Array.isArray(S[L])?S[L]:[S[L]];for(let y=0,U=E.length;y<U;y++){const B=E[y],k=Array.isArray(B.value)?B.value:[B.value];for(let q=0,G=k.length;q<G;q++){const X=k[q],Q=v(X),V=x%P,it=V%Q.boundary,gt=V+it;x+=it,gt!==0&&P-gt<Q.storage&&(x+=P-gt),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=Q.storage}}}const R=x%P;return R>0&&(x+=P-R),T.__size=x,T.__cache={},this}function v(T){const S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){const S=T.target;S.removeEventListener("dispose",m);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const T in r)n.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class iM{constructor(t={}){const{canvas:e=tm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let P=!1;this._outputColorSpace=Pe;let R=0,L=0,I=null,E=-1,y=null;const U=new de,B=new de;let k=null;const q=new zt(0);let G=0,X=e.width,Q=e.height,V=1,it=null,gt=null;const vt=new de(0,0,X,Q),At=new de(0,0,X,Q);let Pt=!1;const kt=new Sc;let Ct=!1,J=!1;const K=new me,ft=new D,Rt=new de,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function Mt(){return I===null?V:1}let C=i;function H(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lc}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ct,!1),C===null){const F="webgl2";if(C=H(F,b),C===null)throw H(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let W,tt,et,dt,at,_t,$t,Tt,w,_,z,Z,st,j,Dt,mt,Ut,Nt,lt,Et,qt,Bt,wt,Jt;function N(){W=new d_(C),W.init(),Bt=new Zx(C,W),tt=new o_(C,W,t,Bt),et=new Yx(C,W),tt.reversedDepthBuffer&&f&&et.buffers.depth.setReversed(!0),dt=new g_(C),at=new Ux,_t=new $x(C,W,et,at,tt,Bt,dt),$t=new l_(x),Tt=new f_(x),w=new S0(C),wt=new r_(C,w),_=new p_(C,w,dt,wt),z=new __(C,_,w,dt),lt=new v_(C,tt,_t),mt=new a_(at),Z=new Dx(x,$t,Tt,W,tt,wt,mt),st=new eM(x,at),j=new Fx,Dt=new Gx(W),Nt=new i_(x,$t,Tt,et,z,d,l),Ut=new Xx(x,z,tt),Jt=new nM(C,dt,tt,et),Et=new s_(C,W,dt),qt=new m_(C,W,dt),dt.programs=Z.programs,x.capabilities=tt,x.extensions=W,x.properties=at,x.renderLists=j,x.shadowMap=Ut,x.state=et,x.info=dt}N();const ut=new Qx(x,C);this.xr=ut,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=W.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=W.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(X,Q,!1))},this.getSize=function(b){return b.set(X,Q)},this.setSize=function(b,F,Y=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,Q=F,e.width=Math.floor(b*V),e.height=Math.floor(F*V),Y===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(X*V,Q*V).floor()},this.setDrawingBufferSize=function(b,F,Y){X=b,Q=F,V=Y,e.width=Math.floor(b*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,F,Y,$){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,F,Y,$),et.viewport(U.copy(vt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(At)},this.setScissor=function(b,F,Y,$){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,F,Y,$),et.scissor(B.copy(At).multiplyScalar(V).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(b){et.setScissorTest(Pt=b)},this.setOpaqueSort=function(b){it=b},this.setTransparentSort=function(b){gt=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let $=0;if(b){let O=!1;if(I!==null){const ht=I.texture.format;O=ht===mc||ht===pc||ht===dc}if(O){const ht=I.texture.type,bt=ht===zn||ht===zi||ht===gs||ht===vs||ht===uc||ht===fc,Ft=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Xt=Ft.r,Yt=Ft.g,Ht=Ft.b;bt?(g[0]=Xt,g[1]=Yt,g[2]=Ht,g[3]=Lt,C.clearBufferuiv(C.COLOR,0,g)):(v[0]=Xt,v[1]=Yt,v[2]=Ht,v[3]=Lt,C.clearBufferiv(C.COLOR,0,v))}else $|=C.COLOR_BUFFER_BIT}F&&($|=C.DEPTH_BUFFER_BIT),Y&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Nt.dispose(),j.dispose(),Dt.dispose(),at.dispose(),$t.dispose(),Tt.dispose(),z.dispose(),wt.dispose(),Jt.dispose(),Z.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Cn),ut.removeEventListener("sessionend",th),yi.stop()};function xt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=dt.autoReset,F=Ut.enabled,Y=Ut.autoUpdate,$=Ut.needsUpdate,O=Ut.type;N(),dt.autoReset=b,Ut.enabled=F,Ut.autoUpdate=Y,Ut.needsUpdate=$,Ut.type=O}function ct(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){const F=b.target;F.removeEventListener("dispose",rt),Ot(F)}function Ot(b){Zt(b),at.remove(b)}function Zt(b){const F=at.get(b).programs;F!==void 0&&(F.forEach(function(Y){Z.releaseProgram(Y)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,$,O,ht){F===null&&(F=St);const bt=O.isMesh&&O.matrixWorld.determinant()<0,Ft=Qd(b,F,Y,$,O);et.setMaterial($,bt);let Lt=Y.index,Xt=1;if($.wireframe===!0){if(Lt=_.getWireframeAttribute(Y),Lt===void 0)return;Xt=2}const Yt=Y.drawRange,Ht=Y.attributes.position;let ee=Yt.start*Xt,fe=(Yt.start+Yt.count)*Xt;ht!==null&&(ee=Math.max(ee,ht.start*Xt),fe=Math.min(fe,(ht.start+ht.count)*Xt)),Lt!==null?(ee=Math.max(ee,0),fe=Math.min(fe,Lt.count)):Ht!=null&&(ee=Math.max(ee,0),fe=Math.min(fe,Ht.count));const Ee=fe-ee;if(Ee<0||Ee===1/0)return;wt.setup(O,$,Ft,Y,Lt);let _e,pe=Et;if(Lt!==null&&(_e=w.get(Lt),pe=qt,pe.setIndex(_e)),O.isMesh)$.wireframe===!0?(et.setLineWidth($.wireframeLinewidth*Mt()),pe.setMode(C.LINES)):pe.setMode(C.TRIANGLES);else if(O.isLine){let Wt=$.linewidth;Wt===void 0&&(Wt=1),et.setLineWidth(Wt*Mt()),O.isLineSegments?pe.setMode(C.LINES):O.isLineLoop?pe.setMode(C.LINE_LOOP):pe.setMode(C.LINE_STRIP)}else O.isPoints?pe.setMode(C.POINTS):O.isSprite&&pe.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))pe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Wt=O._multiDrawStarts,Me=O._multiDrawCounts,oe=O._multiDrawCount,je=Lt?w.get(Lt).bytesPerElement:1,Wi=at.get($).currentProgram.getUniforms();for(let Qe=0;Qe<oe;Qe++)Wi.setValue(C,"_gl_DrawID",Qe),pe.render(Wt[Qe]/je,Me[Qe])}else if(O.isInstancedMesh)pe.renderInstances(ee,Ee,O.count);else if(Y.isInstancedBufferGeometry){const Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Me=Math.min(Y.instanceCount,Wt);pe.renderInstances(ee,Ee,Me)}else pe.render(ee,Ee)};function ge(b,F,Y){b.transparent===!0&&b.side===qe&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,Bs(b,F,Y),b.side=si,b.needsUpdate=!0,Bs(b,F,Y),b.side=qe):Bs(b,F,Y)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),p=Dt.get(Y),p.init(F),S.push(p),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==Y&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const $=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){const Ft=ht[bt];ge(Ft,Y,O),$.add(Ft)}else ge(ht,Y,O),$.add(ht)}),p=S.pop(),$},this.compileAsync=function(b,F,Y=null){const $=this.compile(b,F,Y);return new Promise(O=>{function ht(){if($.forEach(function(bt){at.get(bt).currentProgram.isReady()&&$.delete(bt)}),$.size===0){O(b);return}setTimeout(ht,10)}W.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let le=null;function Vn(b){le&&le(b)}function Cn(){yi.stop()}function th(){yi.start()}const yi=new kf;yi.setAnimationLoop(Vn),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(b){le=b,ut.setAnimationLoop(b),b===null?yi.stop():yi.start()},ut.addEventListener("sessionstart",Cn),ut.addEventListener("sessionend",th),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(F),F=ut.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,F,I),p=Dt.get(b,S.length),p.init(F),S.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),kt.setFromProjectionMatrix(K,Un,F.reversedDepth),J=this.localClippingEnabled,Ct=mt.init(this.clippingPlanes,J),m=j.get(b,T.length),m.init(),T.push(m),ut.enabled===!0&&ut.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&ta(ht,F,-1/0,x.sortObjects)}ta(b,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(it,gt),nt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,nt&&Nt.addToRenderList(m,b),this.info.render.frame++,Ct===!0&&mt.beginShadows();const Y=p.state.shadowsArray;Ut.render(Y,b,F),Ct===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ht=F.cameras;if(O.length>0)for(let bt=0,Ft=ht.length;bt<Ft;bt++){const Lt=ht[bt];nh($,O,b,Lt)}nt&&Nt.render(b);for(let bt=0,Ft=ht.length;bt<Ft;bt++){const Lt=ht[bt];eh(m,b,Lt,Lt.viewport)}}else O.length>0&&nh($,O,b,F),nt&&Nt.render(b),eh(m,b,F);I!==null&&L===0&&(_t.updateMultisampleRenderTarget(I),_t.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,F),wt.resetDefaultState(),E=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Ct===!0&&mt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ta(b,F,Y,$){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||kt.intersectsSprite(b)){$&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(K);const bt=z.update(b),Ft=b.material;Ft.visible&&m.push(b,bt,Ft,Y,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||kt.intersectsObject(b))){const bt=z.update(b),Ft=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Rt.copy(bt.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(K)),Array.isArray(Ft)){const Lt=bt.groups;for(let Xt=0,Yt=Lt.length;Xt<Yt;Xt++){const Ht=Lt[Xt],ee=Ft[Ht.materialIndex];ee&&ee.visible&&m.push(b,bt,ee,Y,Rt.z,Ht)}}else Ft.visible&&m.push(b,bt,Ft,Y,Rt.z,null)}}const ht=b.children;for(let bt=0,Ft=ht.length;bt<Ft;bt++)ta(ht[bt],F,Y,$)}function eh(b,F,Y,$){const O=b.opaque,ht=b.transmissive,bt=b.transparent;p.setupLightsView(Y),Ct===!0&&mt.setGlobalState(x.clippingPlanes,Y),$&&et.viewport(U.copy($)),O.length>0&&Os(O,F,Y),ht.length>0&&Os(ht,F,Y),bt.length>0&&Os(bt,F,Y),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function nh(b,F,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new _n(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Nn:zn,minFilter:Dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const ht=p.state.transmissionRenderTarget[$.id],bt=$.viewport||U;ht.setSize(bt.z*x.transmissionResolutionScale,bt.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget(),Lt=x.getActiveCubeFace(),Xt=x.getActiveMipmapLevel();x.setRenderTarget(ht),x.getClearColor(q),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Nt.render(Y);const Yt=x.toneMapping;x.toneMapping=_i;const Ht=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ct===!0&&mt.setGlobalState(x.clippingPlanes,$),Os(b,Y,$),_t.updateMultisampleRenderTarget(ht),_t.updateRenderTargetMipmap(ht),W.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let fe=0,Ee=F.length;fe<Ee;fe++){const _e=F[fe],pe=_e.object,Wt=_e.geometry,Me=_e.material,oe=_e.group;if(Me.side===qe&&pe.layers.test($.layers)){const je=Me.side;Me.side=Ye,Me.needsUpdate=!0,ih(pe,Y,$,Wt,Me,oe),Me.side=je,Me.needsUpdate=!0,ee=!0}}ee===!0&&(_t.updateMultisampleRenderTarget(ht),_t.updateRenderTargetMipmap(ht))}x.setRenderTarget(Ft,Lt,Xt),x.setClearColor(q,G),Ht!==void 0&&($.viewport=Ht),x.toneMapping=Yt}function Os(b,F,Y){const $=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ht=b.length;O<ht;O++){const bt=b[O],Ft=bt.object,Lt=bt.geometry,Xt=bt.group;let Yt=bt.material;Yt.allowOverride===!0&&$!==null&&(Yt=$),Ft.layers.test(Y.layers)&&ih(Ft,F,Y,Lt,Yt,Xt)}}function ih(b,F,Y,$,O,ht){b.onBeforeRender(x,F,Y,$,O,ht),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(x,F,Y,$,b,ht),O.transparent===!0&&O.side===qe&&O.forceSinglePass===!1?(O.side=Ye,O.needsUpdate=!0,x.renderBufferDirect(Y,F,$,O,b,ht),O.side=si,O.needsUpdate=!0,x.renderBufferDirect(Y,F,$,O,b,ht),O.side=qe):x.renderBufferDirect(Y,F,$,O,b,ht),b.onAfterRender(x,F,Y,$,O,ht)}function Bs(b,F,Y){F.isScene!==!0&&(F=St);const $=at.get(b),O=p.state.lights,ht=p.state.shadowsArray,bt=O.state.version,Ft=Z.getParameters(b,O.state,ht,F,Y),Lt=Z.getProgramCacheKey(Ft);let Xt=$.programs;$.environment=b.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(b.isMeshStandardMaterial?Tt:$t).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Xt===void 0&&(b.addEventListener("dispose",rt),Xt=new Map,$.programs=Xt);let Yt=Xt.get(Lt);if(Yt!==void 0){if($.currentProgram===Yt&&$.lightsStateVersion===bt)return sh(b,Ft),Yt}else Ft.uniforms=Z.getUniforms(b),b.onBeforeCompile(Ft,x),Yt=Z.acquireProgram(Ft,Lt),Xt.set(Lt,Yt),$.uniforms=Ft.uniforms;const Ht=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ht.clippingPlanes=mt.uniform),sh(b,Ft),$.needsLights=ep(b),$.lightsStateVersion=bt,$.needsLights&&(Ht.ambientLightColor.value=O.state.ambient,Ht.lightProbe.value=O.state.probe,Ht.directionalLights.value=O.state.directional,Ht.directionalLightShadows.value=O.state.directionalShadow,Ht.spotLights.value=O.state.spot,Ht.spotLightShadows.value=O.state.spotShadow,Ht.rectAreaLights.value=O.state.rectArea,Ht.ltc_1.value=O.state.rectAreaLTC1,Ht.ltc_2.value=O.state.rectAreaLTC2,Ht.pointLights.value=O.state.point,Ht.pointLightShadows.value=O.state.pointShadow,Ht.hemisphereLights.value=O.state.hemi,Ht.directionalShadowMap.value=O.state.directionalShadowMap,Ht.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ht.spotShadowMap.value=O.state.spotShadowMap,Ht.spotLightMatrix.value=O.state.spotLightMatrix,Ht.spotLightMap.value=O.state.spotLightMap,Ht.pointShadowMap.value=O.state.pointShadowMap,Ht.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=Yt,$.uniformsList=null,Yt}function rh(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=bo.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function sh(b,F){const Y=at.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Qd(b,F,Y,$,O){F.isScene!==!0&&(F=St),_t.resetTextureUnits();const ht=F.fog,bt=$.isMeshStandardMaterial?F.environment:null,Ft=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Pr,Lt=($.isMeshStandardMaterial?Tt:$t).get($.envMap||bt),Xt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Yt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ht=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,fe=!!Y.morphAttributes.color;let Ee=_i;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ee=x.toneMapping);const _e=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pe=_e!==void 0?_e.length:0,Wt=at.get($),Me=p.state.lights;if(Ct===!0&&(J===!0||b!==y)){const Ge=b===y&&$.id===E;mt.setState($,b,Ge)}let oe=!1;$.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Me.state.version||Wt.outputColorSpace!==Ft||O.isBatchedMesh&&Wt.batching===!1||!O.isBatchedMesh&&Wt.batching===!0||O.isBatchedMesh&&Wt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Wt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Wt.instancing===!1||!O.isInstancedMesh&&Wt.instancing===!0||O.isSkinnedMesh&&Wt.skinning===!1||!O.isSkinnedMesh&&Wt.skinning===!0||O.isInstancedMesh&&Wt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Wt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Wt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Wt.instancingMorph===!1&&O.morphTexture!==null||Wt.envMap!==Lt||$.fog===!0&&Wt.fog!==ht||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==mt.numPlanes||Wt.numIntersection!==mt.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==Yt||Wt.morphTargets!==Ht||Wt.morphNormals!==ee||Wt.morphColors!==fe||Wt.toneMapping!==Ee||Wt.morphTargetsCount!==pe)&&(oe=!0):(oe=!0,Wt.__version=$.version);let je=Wt.currentProgram;oe===!0&&(je=Bs($,F,O));let Wi=!1,Qe=!1,Xr=!1;const ye=je.getUniforms(),un=Wt.uniforms;if(et.useProgram(je.program)&&(Wi=!0,Qe=!0,Xr=!0),$.id!==E&&(E=$.id,Qe=!0),Wi||y!==b){et.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ye.setValue(C,"projectionMatrix",b.projectionMatrix),ye.setValue(C,"viewMatrix",b.matrixWorldInverse);const Ze=ye.map.cameraPosition;Ze!==void 0&&Ze.setValue(C,ft.setFromMatrixPosition(b.matrixWorld)),tt.logarithmicDepthBuffer&&ye.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ye.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Qe=!0,Xr=!0)}if(O.isSkinnedMesh){ye.setOptional(C,O,"bindMatrix"),ye.setOptional(C,O,"bindMatrixInverse");const Ge=O.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ye.setValue(C,"boneTexture",Ge.boneTexture,_t))}O.isBatchedMesh&&(ye.setOptional(C,O,"batchingTexture"),ye.setValue(C,"batchingTexture",O._matricesTexture,_t),ye.setOptional(C,O,"batchingIdTexture"),ye.setValue(C,"batchingIdTexture",O._indirectTexture,_t),ye.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&ye.setValue(C,"batchingColorTexture",O._colorsTexture,_t));const fn=Y.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&lt.update(O,Y,je),(Qe||Wt.receiveShadow!==O.receiveShadow)&&(Wt.receiveShadow=O.receiveShadow,ye.setValue(C,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(un.envMap.value=Lt,un.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),Qe&&(ye.setValue(C,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&tp(un,Xr),ht&&$.fog===!0&&st.refreshFogUniforms(un,ht),st.refreshMaterialUniforms(un,$,V,Q,p.state.transmissionRenderTarget[b.id]),bo.upload(C,rh(Wt),un,_t)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(bo.upload(C,rh(Wt),un,_t),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ye.setValue(C,"center",O.center),ye.setValue(C,"modelViewMatrix",O.modelViewMatrix),ye.setValue(C,"normalMatrix",O.normalMatrix),ye.setValue(C,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ge=$.uniformsGroups;for(let Ze=0,ea=Ge.length;Ze<ea;Ze++){const Si=Ge[Ze];Jt.update(Si,je),Jt.bind(Si,je)}}return je}function tp(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function ep(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,F,Y){const $=at.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),at.get(b.texture).__webglTexture=F,at.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const Y=at.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0};const np=C.createFramebuffer();this.setRenderTarget=function(b,F=0,Y=0){I=b,R=F,L=Y;let $=!0,O=null,ht=!1,bt=!1;if(b){const Lt=at.get(b);if(Lt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(C.FRAMEBUFFER,null),$=!1;else if(Lt.__webglFramebuffer===void 0)_t.setupRenderTarget(b);else if(Lt.__hasExternalTextures)_t.rebindTextures(b,at.get(b.texture).__webglTexture,at.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ht=b.depthTexture;if(Lt.__boundDepthTexture!==Ht){if(Ht!==null&&at.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(b)}}const Xt=b.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const Yt=at.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?O=Yt[F][Y]:O=Yt[F],ht=!0):b.samples>0&&_t.useMultisampledRTT(b)===!1?O=at.get(b).__webglMultisampledFramebuffer:Array.isArray(Yt)?O=Yt[Y]:O=Yt,U.copy(b.viewport),B.copy(b.scissor),k=b.scissorTest}else U.copy(vt).multiplyScalar(V).floor(),B.copy(At).multiplyScalar(V).floor(),k=Pt;if(Y!==0&&(O=np),et.bindFramebuffer(C.FRAMEBUFFER,O)&&$&&et.drawBuffers(b,O),et.viewport(U),et.scissor(B),et.setScissorTest(k),ht){const Lt=at.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,Y)}else if(bt){const Lt=F;for(let Xt=0;Xt<b.textures.length;Xt++){const Yt=at.get(b.textures[Xt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,Y,Lt)}}else if(b!==null&&Y!==0){const Lt=at.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Lt.__webglTexture,Y)}E=-1},this.readRenderTargetPixels=function(b,F,Y,$,O,ht,bt,Ft=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){et.bindFramebuffer(C.FRAMEBUFFER,Lt);try{const Xt=b.textures[Ft],Yt=Xt.format,Ht=Xt.type;if(!tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-$&&Y>=0&&Y<=b.height-O&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ft),C.readPixels(F,Y,$,O,Bt.convert(Yt),Bt.convert(Ht),ht))}finally{const Xt=I!==null?at.get(I).__webglFramebuffer:null;et.bindFramebuffer(C.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,$,O,ht,bt,Ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt)if(F>=0&&F<=b.width-$&&Y>=0&&Y<=b.height-O){et.bindFramebuffer(C.FRAMEBUFFER,Lt);const Xt=b.textures[Ft],Yt=Xt.format,Ht=Xt.type;if(!tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ee),C.bufferData(C.PIXEL_PACK_BUFFER,ht.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ft),C.readPixels(F,Y,$,O,Bt.convert(Yt),Bt.convert(Ht),0);const fe=I!==null?at.get(I).__webglFramebuffer:null;et.bindFramebuffer(C.FRAMEBUFFER,fe);const Ee=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await em(C,Ee,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ee),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ht),C.deleteBuffer(ee),C.deleteSync(Ee),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){const $=Math.pow(2,-Y),O=Math.floor(b.image.width*$),ht=Math.floor(b.image.height*$),bt=F!==null?F.x:0,Ft=F!==null?F.y:0;_t.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,bt,Ft,O,ht),et.unbindTexture()};const ip=C.createFramebuffer(),rp=C.createFramebuffer();this.copyTextureToTexture=function(b,F,Y=null,$=null,O=0,ht=null){ht===null&&(O!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let bt,Ft,Lt,Xt,Yt,Ht,ee,fe,Ee;const _e=b.isCompressedTexture?b.mipmaps[ht]:b.image;if(Y!==null)bt=Y.max.x-Y.min.x,Ft=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Xt=Y.min.x,Yt=Y.min.y,Ht=Y.isBox3?Y.min.z:0;else{const fn=Math.pow(2,-O);bt=Math.floor(_e.width*fn),Ft=Math.floor(_e.height*fn),b.isDataArrayTexture?Lt=_e.depth:b.isData3DTexture?Lt=Math.floor(_e.depth*fn):Lt=1,Xt=0,Yt=0,Ht=0}$!==null?(ee=$.x,fe=$.y,Ee=$.z):(ee=0,fe=0,Ee=0);const pe=Bt.convert(F.format),Wt=Bt.convert(F.type);let Me;F.isData3DTexture?(_t.setTexture3D(F,0),Me=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(_t.setTexture2DArray(F,0),Me=C.TEXTURE_2D_ARRAY):(_t.setTexture2D(F,0),Me=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const oe=C.getParameter(C.UNPACK_ROW_LENGTH),je=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Wi=C.getParameter(C.UNPACK_SKIP_PIXELS),Qe=C.getParameter(C.UNPACK_SKIP_ROWS),Xr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,_e.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Xt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Yt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ht);const ye=b.isDataArrayTexture||b.isData3DTexture,un=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const fn=at.get(b),Ge=at.get(F),Ze=at.get(fn.__renderTarget),ea=at.get(Ge.__renderTarget);et.bindFramebuffer(C.READ_FRAMEBUFFER,Ze.__webglFramebuffer),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let Si=0;Si<Lt;Si++)ye&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,at.get(b).__webglTexture,O,Ht+Si),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,at.get(F).__webglTexture,ht,Ee+Si)),C.blitFramebuffer(Xt,Yt,bt,Ft,ee,fe,bt,Ft,C.DEPTH_BUFFER_BIT,C.NEAREST);et.bindFramebuffer(C.READ_FRAMEBUFFER,null),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||at.has(b)){const fn=at.get(b),Ge=at.get(F);et.bindFramebuffer(C.READ_FRAMEBUFFER,ip),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,rp);for(let Ze=0;Ze<Lt;Ze++)ye?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fn.__webglTexture,O,Ht+Ze):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fn.__webglTexture,O),un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ge.__webglTexture,ht,Ee+Ze):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ge.__webglTexture,ht),O!==0?C.blitFramebuffer(Xt,Yt,bt,Ft,ee,fe,bt,Ft,C.COLOR_BUFFER_BIT,C.NEAREST):un?C.copyTexSubImage3D(Me,ht,ee,fe,Ee+Ze,Xt,Yt,bt,Ft):C.copyTexSubImage2D(Me,ht,ee,fe,Xt,Yt,bt,Ft);et.bindFramebuffer(C.READ_FRAMEBUFFER,null),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else un?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Me,ht,ee,fe,Ee,bt,Ft,Lt,pe,Wt,_e.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Me,ht,ee,fe,Ee,bt,Ft,Lt,pe,_e.data):C.texSubImage3D(Me,ht,ee,fe,Ee,bt,Ft,Lt,pe,Wt,_e):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ht,ee,fe,bt,Ft,pe,Wt,_e.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ht,ee,fe,_e.width,_e.height,pe,_e.data):C.texSubImage2D(C.TEXTURE_2D,ht,ee,fe,bt,Ft,pe,Wt,_e);C.pixelStorei(C.UNPACK_ROW_LENGTH,oe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,je),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Wi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xr),ht===0&&F.generateMipmaps&&C.generateMipmap(Me),et.unbindTexture()},this.initRenderTarget=function(b){at.get(b).__webglFramebuffer===void 0&&_t.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?_t.setTextureCube(b,0):b.isData3DTexture?_t.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?_t.setTexture2DArray(b,0):_t.setTexture2D(b,0),et.unbindTexture()},this.resetState=function(){R=0,L=0,I=null,et.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const Eo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Wr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rM=new Pc(-1,1,1,-1,0,1);class sM extends be{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const oM=new sM;class Ic{constructor(t){this._mesh=new jt(oM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class aM extends Wr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ws.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ic(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class du extends Wr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class lM extends Wr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class cM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ot);this._width=i.width,this._height=i.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new aM(Eo),this.copyPass.material.blending=ni,this.clock=new x0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}du!==void 0&&(o instanceof du?i=!0:o instanceof lM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class hM extends Wr{constructor(t,e,i=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,i){const r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}}const uM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Nr extends Wr{constructor(t,e=1,i,r){super(),this.strength=e,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(s,o,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new _n(s,o,{type:Nn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new _n(s,o,{type:Nn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=uM;this.highPassUniforms=ws.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ot(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ws.clone(Eo.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,blending:ie,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new $e,this._fsQuad=new Ic(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ot(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Nr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Nr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Nr.BlurDirectionX=new ot(1,0);Nr.BlurDirectionY=new ot(0,1);const mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fM extends Wr{constructor(){super(),this.uniforms=ws.clone(mo.uniforms),this.material=new a0({name:mo.name,uniforms:this.uniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this._fsQuad=new Ic(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===of?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===rf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const As=[{baseY:1.35,height:2.05,radius:3.15,lobes:7,phase:.25,twist:.055},{baseY:2.3,height:1.95,radius:2.68,lobes:8,phase:1.15,twist:-.05},{baseY:3.25,height:1.85,radius:2.22,lobes:7,phase:2.05,twist:.06},{baseY:4.2,height:1.75,radius:1.78,lobes:6,phase:.62,twist:-.055},{baseY:5.1,height:1.65,radius:1.36,lobes:6,phase:1.75,twist:.06},{baseY:5.98,height:1.5,radius:.96,lobes:5,phase:2.6,twist:-.06},{baseY:6.8,height:1.3,radius:.58,lobes:5,phase:.95,twist:.07}].map(n=>({...n,topY:n.baseY+n.height})),bn=As[As.length-1].topY,dM=.92;function Xf(n,t){if(t<n.baseY||t>n.topY)return 0;const e=(n.topY-t)/n.height;return n.radius*Math.pow(Math.max(0,e),dM)}function Sr(n){let t=0;for(const e of As){const i=Xf(e,n);i>t&&(t=i)}return t}function pM(n,t){t<n&&([n,t]=[t,n]);let e=0;for(const i of As){if(t<i.baseY||n>i.topY)continue;const r=Math.max(n,i.baseY),s=Xf(i,r);s>e&&(e=s)}return e}const Gt=Math.PI*2;function Dc(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const ae=(n,t,e)=>Math.min(e,Math.max(t,n)),On=(n,t)=>(n%t+t)%t,mn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));function mM(n,t){let e=On(t-n+Math.PI,Gt)-Math.PI;return e===-Math.PI&&(e=Math.PI),e}function qf(n,t,e,i){return n+mM(n,t)*(1-Math.exp(-e*i))}function ln(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function cn(n,{srgb:t=!0}={}){const e=new ko(n);return t&&(e.colorSpace=Pe),e.minFilter=Dn,e.magFilter=on,e.generateMipmaps=!0,e}function ei(n,t,e=1){const i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453123;return i-Math.floor(i)}function Yf(n,t,e=1){const i=Math.floor(n),r=Math.floor(t),s=n-i,o=t-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=ei(i,r,e),h=ei(i+1,r,e),u=ei(i,r+1,e),f=ei(i+1,r+1,e);return(c+(h-c)*a)*(1-l)+(u+(f-u)*a)*l}function pu(n,t,e=1,i=4){let r=0,s=.5,o=0;for(let a=0;a<i;a+=1)r+=s*Yf(n,t,e+a*13.17),o+=s,n=n*2.07+11.3,t=t*2.07+7.9,s*=.5;return r/o}function Lo(n,t,e=1,i=6,r=4){let s=0,o=0;for(let a=0;a<i;a+=1){const l=1+Math.floor(ei(a,1,e)*r),c=1+Math.floor(ei(a,2,e)*r),h=ei(a,3,e)*Math.PI*2,u=1/(1+a*.24);s+=Math.sin((n*l+t*c)*Math.PI*2+h)*u,o+=u}return s/o}function Di(n=256){const t=ln(n,n),e=t.getContext("2d"),i=n/2,r=e.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,0.95)"),r.addColorStop(.28,"rgba(255,255,255,0.58)"),r.addColorStop(.55,"rgba(255,255,255,0.16)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,n),cn(t)}function gM(n=256){const t=ln(n,n),e=t.getContext("2d"),i=n/2,r=e.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.08,"rgba(255,255,255,0.8)"),r.addColorStop(.22,"rgba(190,215,255,0.18)"),r.addColorStop(1,"rgba(160,190,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,n),e.globalCompositeOperation="lighter";function s(o,a,l,c){e.save(),e.translate(i,i),e.rotate(o);const h=e.createLinearGradient(-a,0,a,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath(),e.moveTo(-a,0),e.quadraticCurveTo(0,-l,a,0),e.quadraticCurveTo(0,l,-a,0),e.fill(),e.restore()}return s(0,i*.98,i*.07,.95),s(Math.PI/2,i*.98,i*.07,.95),s(Math.PI/4,i*.42,i*.035,.5),s(-Math.PI/4,i*.42,i*.035,.5),cn(t)}function $f(n=256){const t=ln(n,n),e=t.getContext("2d"),i=n/2,r=n*.415;e.save(),e.translate(i,i),e.lineCap="round",e.strokeStyle="rgba(255,255,255,0.96)",e.shadowColor="rgba(255,224,170,0.95)",e.shadowBlur=n*.035,e.lineWidth=n*.013;for(let s=0;s<4;s+=1){const o=s*(Math.PI/2)+.22;e.beginPath(),e.arc(0,0,r,o,o+Math.PI/2-.44),e.stroke()}e.fillStyle="rgba(255,255,255,0.98)";for(let s=0;s<4;s+=1){const o=s*(Math.PI/2),a=Math.cos(o)*r,l=Math.sin(o)*r;e.save(),e.translate(a,l),e.rotate(o),e.beginPath(),e.moveTo(n*.022,0),e.lineTo(0,n*.011),e.lineTo(-n*.022,0),e.lineTo(0,-n*.011),e.closePath(),e.fill(),e.restore()}return e.restore(),cn(t)}function vM(n=512){const t=ln(n,n),e=t.getContext("2d"),i=n/2;e.globalCompositeOperation="lighter";const r=e.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,232,170,0.95)"),r.addColorStop(.12,"rgba(255,214,125,0.45)"),r.addColorStop(.36,"rgba(255,196,96,0.1)"),r.addColorStop(1,"rgba(255,180,70,0)"),e.fillStyle=r,e.fillRect(0,0,n,n);for(let s=0;s<16;s+=1){const o=s/16*Math.PI*2,a=s%2===0,l=a?i*.96:i*.58,c=a?i*.045:i*.03;e.save(),e.translate(i,i),e.rotate(o);const h=e.createLinearGradient(0,0,l,0);h.addColorStop(0,"rgba(255,240,200,0.7)"),h.addColorStop(.35,"rgba(255,216,140,0.28)"),h.addColorStop(1,"rgba(255,200,100,0)"),e.fillStyle=h,e.beginPath(),e.moveTo(0,-c),e.quadraticCurveTo(l*.5,-c*.2,l,0),e.quadraticCurveTo(l*.5,c*.2,0,c),e.closePath(),e.fill(),e.restore()}return cn(t)}function _M(n=128){const t=ln(n,n),e=t.getContext("2d"),i=n/2;e.translate(i,i),e.lineCap="round",e.shadowColor="rgba(210,230,255,0.95)",e.shadowBlur=n*.055;const r=n*.36;for(let o=0;o<6;o+=1){e.save(),e.rotate(o/6*Math.PI*2),e.strokeStyle="rgba(250,253,255,0.97)",e.lineWidth=Math.max(1.4,n*.034),e.beginPath(),e.moveTo(0,0),e.lineTo(r,0),e.stroke(),e.lineWidth=Math.max(1,n*.023);for(const[a,l,c]of[[.42,.24,.92],[.66,.2,.86],[.84,.12,.78]])for(const h of[-1,1])e.beginPath(),e.moveTo(r*a,0),e.lineTo(r*(a+Math.cos(c)*l),h*r*Math.sin(c)*l),e.stroke();e.restore()}const s=e.createRadialGradient(0,0,0,0,0,n*.13);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.36,"rgba(240,248,255,0.85)"),s.addColorStop(1,"rgba(220,236,255,0)"),e.fillStyle=s,e.beginPath(),e.arc(0,0,n*.13,0,Math.PI*2),e.fill(),e.shadowBlur=0,cn(t)}function xM(n=512){const t=ln(n,n),e=t.getContext("2d"),i=e.createImageData(n,n),r=i.data,s=Math.PI*2,o=73;for(let l=0;l<n;l+=1){const c=l/n;for(let h=0;h<n;h+=1){const u=h/n,f=Math.sin(u*s*3+Math.sin(c*s*2)*.8)*.5+Math.sin(c*s*4+Math.sin(u*s*3)*.6)*.34,d=Lo(u,c,o,6,4)*.55,g=Lo(u,c,o+9,6,17)*.5,v=ei(h,l,o+37);let m=171+f*3+d*30+g*18;v>.9965&&(m+=(v-.9965)*9e3);const p=(l*n+h)*4;r[p]=Math.max(0,Math.min(255,m*.87)),r[p+1]=Math.max(0,Math.min(255,m*.95)),r[p+2]=Math.max(0,Math.min(255,m*1.1)),r[p+3]=255}}e.putImageData(i,0,0);const a=Dc(98629031);for(let l=0;l<1100;l+=1){const c=a()*n,h=a()*n,u=.35+Math.pow(a(),3)*1.6;e.fillStyle=`rgba(238,247,255,${.3+a()*.58})`,e.beginPath(),e.arc(c,h,u,0,Math.PI*2),e.fill()}return cn(t)}function MM(n=512){const t=ln(n,n),e=t.getContext("2d"),i=new Float32Array(n*n),r=Math.PI*2,s=61,o=(h,u)=>{const f=Math.sin(h*r*2+Math.sin(u*r*1.5)*.9)*.2+Math.sin(u*r*1.3+Math.sin(h*r*2)*.7)*.12,d=Lo(h,u,s,6,4)*.78,g=Lo(h,u,s+3,4,13)*.18;return f+d+g};for(let h=0;h<n;h+=1)for(let u=0;u<n;u+=1)i[h*n+u]=o(u/n,h/n);const a=e.createImageData(n,n),l=a.data,c=24;for(let h=0;h<n;h+=1){const u=(h-1+n)%n,f=(h+1)%n;for(let d=0;d<n;d+=1){const g=(d-1+n)%n,v=(d+1)%n,m=(i[h*n+v]-i[h*n+g])*c,p=(i[f*n+d]-i[u*n+d])*c;let T=-m,S=p,x=1;const P=Math.hypot(T,S,x);T/=P,S/=P,x/=P;const R=(h*n+d)*4;l[R]=Math.round((T*.5+.5)*255),l[R+1]=Math.round((S*.5+.5)*255),l[R+2]=Math.round((x*.5+.5)*255),l[R+3]=255}}return e.putImageData(a,0,0),cn(t,{srgb:!1})}function yM(n=256){const t=ln(n,n),e=t.getContext("2d"),i=e.createImageData(n,n),r=i.data;for(let o=0;o<n;o+=1)for(let a=0;a<n;a+=1){const l=(ei(a,o,19)-.5)*62,c=Math.sin(a*.55+Math.sin(o*.08)*2.2)*9+Math.sin(o*.31+a*.09)*7,h=(Yf(a*.045,o*.045,23)-.5)*44,u=Math.max(0,Math.min(255,128+l+c+h)),f=(o*n+a)*4;r[f]=u,r[f+1]=u,r[f+2]=u,r[f+3]=255}e.putImageData(i,0,0);const s=cn(t,{srgb:!1});return s.wrapS=Qn,s.wrapT=Qn,s}function Zf(n=512,t=64){const e=ln(n,t),i=e.getContext("2d"),r=i.createLinearGradient(0,0,n,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.35,"rgba(180,215,255,0.22)"),r.addColorStop(.78,"rgba(240,247,255,0.85)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.ellipse(n/2,t/2,n/2,t*.22,0,0,Math.PI*2),i.fill();const s=i.createRadialGradient(n*.93,t/2,0,n*.93,t/2,t*.8);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.45,"rgba(200,225,255,0.2)"),s.addColorStop(1,"rgba(180,210,255,0)"),i.fillStyle=s,i.fillRect(0,0,n,t),cn(e)}function SM(n=512){const t=ln(n,n),e=t.getContext("2d");e.clearRect(0,0,n,n),e.globalCompositeOperation="lighter";const i=[{x:.5,y:.48,r:.46,color:"rgba(86, 72, 214, 0.5)"},{x:.32,y:.5,r:.34,color:"rgba(34, 158, 178, 0.36)"},{x:.68,y:.46,r:.33,color:"rgba(190, 82, 178, 0.31)"},{x:.56,y:.33,r:.29,color:"rgba(52, 104, 250, 0.32)"},{x:.43,y:.64,r:.36,color:"rgba(132, 72, 218, 0.24)"},{x:.5,y:.5,r:.2,color:"rgba(255, 188, 114, 0.12)"}];for(const r of i){const s=n*r.x,o=n*r.y,a=n*r.r,l=e.createRadialGradient(s,o,0,s,o,a);l.addColorStop(0,r.color),l.addColorStop(.45,r.color.replace(/[\d.]+\)$/,"0.18)")),l.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=l,e.fillRect(0,0,n,n)}for(let r=0;r<260;r+=1){const s=r*2.399963%(Math.PI*2),o=n*(.08+r*37%100/100*.38),a=n*.5+Math.cos(s)*o,l=n*.5+Math.sin(s)*o*.72,c=.5+r*7%5*.32;e.fillStyle=`rgba(255, 248, 232, ${.18+r*11%5*.06})`,e.beginPath(),e.arc(a,l,c,0,Math.PI*2),e.fill()}return e.globalCompositeOperation="source-over",cn(t)}function mu(n=512){const t=ln(n,n),e=t.getContext("2d"),i=n/2,r=e.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,0.75)"),r.addColorStop(.22,"rgba(255,244,220,0.4)"),r.addColorStop(.55,"rgba(255,225,180,0.1)"),r.addColorStop(1,"rgba(255,210,150,0)"),e.fillStyle=r,e.fillRect(0,0,n,n),cn(t)}function wM(n=1024,t=512){const e=ln(n,t),i=e.getContext("2d"),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#070c1d"),r.addColorStop(.28,"#152752"),r.addColorStop(.46,"#493b76"),r.addColorStop(.53,"#885e88"),r.addColorStop(.63,"#3f5c8e"),r.addColorStop(.8,"#8ba7ce"),r.addColorStop(1,"#52709b"),i.fillStyle=r,i.fillRect(0,0,n,t),i.globalCompositeOperation="lighter";const s=[[.13,.33,.09,"rgba(255,224,168,0.78)"],[.31,.45,.12,"rgba(255,126,110,0.4)"],[.47,.25,.11,"rgba(138,188,255,0.42)"],[.62,.42,.13,"rgba(255,196,98,0.42)"],[.74,.36,.09,"rgba(126,226,255,0.4)"],[.86,.48,.14,"rgba(184,130,255,0.36)"],[.58,.16,.06,"rgba(230,238,255,0.72)"]];for(const[a,l,c,h]of s){const u=a*n,f=l*t,d=c*t,g=i.createRadialGradient(u,f,0,u,f,d);g.addColorStop(0,h),g.addColorStop(.45,h.replace(/[\d.]+\)$/,"0.18)")),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-d,f-d,d*2,d*2)}i.globalCompositeOperation="source-over";const o=cn(e);return o.mapping=To,o}function bM(n=512,t=128){const e=ln(n,t),i=e.getContext("2d"),r=i.createImageData(n,t),s=r.data;for(let o=0;o<t;o+=1){const a=o/(t-1),l=Math.pow(Math.sin(Math.PI*Math.min(1,a*1.04)),1.4)*(1-.36*Math.max(0,a-.68)/.32);for(let c=0;c<n;c+=1){const h=c/(n-1),u=pu(h*5.2+.8,a*2.6+1.4,83,4),f=pu(h*13+4.1,a*6.2+.7,89,2),d=Math.pow(Math.max(0,Math.min(1,(u-.25)*1.6)),1.3)*(.58+f*.6),g=Math.min(1,h/.12)*Math.min(1,(1-h)/.12),v=Math.max(0,Math.min(1,g*l*d*.92)),m=(o*n+c)*4;s[m]=188,s[m+1]=207,s[m+2]=237,s[m+3]=Math.round(v*255)}}return i.putImageData(r,0,0),cn(e)}const ts=new D;function pn(n,t,e,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ts.copy(t),ts[i]=0,ts.normalize();const c=.5*o/(o+a),h=1-ts.angleTo(n)/l;return Math.sign(ts[e])===1?h*c:a/(o+a)+c+c*(1-h)}class mi extends Hr{constructor(t=1,e=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,h=new D(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new D,m=.5/o;for(let p=0,T=0;p<u.length;p+=3,T+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[T+0]=pn(v,c,"z","y",s,i),d[T+1]=1-pn(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),d[T+0]=1-pn(v,c,"z","y",s,i),d[T+1]=1-pn(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),d[T+0]=1-pn(v,c,"x","z",s,t),d[T+1]=pn(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[T+0]=1-pn(v,c,"x","z",s,t),d[T+1]=1-pn(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[T+0]=1-pn(v,c,"x","y",s,t),d[T+1]=1-pn(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),d[T+0]=pn(v,c,"x","y",s,t),d[T+1]=1-pn(v,c,"y","x",s,e);break}}static fromJSON(t){return new mi(t.width,t.height,t.depth,t.segments,t.radius)}}let Ba=null,es=null,ns=null;function EM(){if(es)return es;const n=new Go;return n.moveTo(.012,0),n.bezierCurveTo(-.005,.1,.045,.165,.125,.15),n.bezierCurveTo(.195,.135,.245,.06,.235,.005),n.bezierCurveTo(.225,-.06,.16,-.125,.09,-.11),n.bezierCurveTo(.045,-.1,.015,-.055,.012,0),es=new Dr(n,{depth:.026,bevelEnabled:!0,bevelSegments:2,bevelSize:.006,bevelThickness:.005,curveSegments:16}),es.translate(0,0,-.013),es}function TM(){if(ns)return ns;const n=new Go;return n.moveTo(-.042,0),n.lineTo(.042,0),n.lineTo(.058,-.285),n.lineTo(0,-.24),n.lineTo(-.058,-.285),n.closePath(),ns=new Dr(n,{depth:.013,bevelEnabled:!0,bevelSegments:1,bevelSize:.004,bevelThickness:.004,curveSegments:2}),ns.translate(0,0,-.0065),ns}function AM({width:n,height:t,depth:e,color:i,ribbonColor:r,position:s,rotation:o=0}){const a=new Le;a.position.set(s[0],s[1],s[2]),a.rotation.y=o,Ba||(Ba=yM(256));const l=Ba,c=new Ol({color:i,roughness:.62,metalness:.02,clearcoat:.12,clearcoatRoughness:.55,sheen:.32,sheenRoughness:.6,sheenColor:new zt("#f0dfc6"),bumpMap:l,bumpScale:.024}),h=new Ol({color:r,roughness:.28,metalness:.3,clearcoat:.55,clearcoatRoughness:.2,sheen:.35,sheenRoughness:.45,sheenColor:new zt("#fff0d4"),side:qe}),u=Math.min(n,t,e)*.05,f=new jt(new mi(n,t,e,4,u),c);f.position.y=t/2,f.castShadow=!0,f.receiveShadow=!0,a.add(f);const d=new jt(new mi(n*.975,.018,e*.975,3,.0072),new Ur({color:"#cbdbf0",roughness:.9,metalness:0}));d.position.y=t+.001,d.receiveShadow=!0,d.castShadow=!1,a.add(d);const g=Math.min(n,e)*.105,m=t+.016,p=new jt(new mi(g,.02,e+.03,2,.007),h);p.position.y=m,a.add(p);const T=new jt(new mi(n+.03,.02,g,2,.007),h);T.position.y=m,a.add(T);const S=new jt(new mi(g,t+.015,.018,2,.006),h);S.position.set(0,t/2,e/2+.006),a.add(S);const x=S.clone();x.position.z=-e/2-.006,a.add(x);const P=new jt(new mi(.018,t+.015,g,2,.006),h);P.position.set(n/2+.006,t/2,0),a.add(P);const R=P.clone();R.position.x=-n/2-.006,a.add(R);const L=new Le;L.position.y=m+.023;const I=Math.min(n,e)*.94,E=EM();for(const B of[-1,1])for(let k=0;k<2;k+=1){const q=new jt(E,h),G=k===0?1:.78;q.scale.set(B*I*G,I*G*(k===0?.98:.82),k===0?1:.86),q.position.set(B*I*.012,I*(.014+k*.035),k===0?0:-.015),q.rotation.set(k===0?-.07:.1,B*(k===0?.28:.58),B*(k===0?.1:-.23)),L.add(q)}const y=new jt(new Gr(I*.055,12,9),h);y.scale.set(1,.78,.78),y.position.y=I*.028,L.add(y),a.add(L);const U=TM();for(const B of[-1,1]){const k=new jt(U,h);k.scale.set(I*1.08,I,1),k.position.set(B*I*.04,m+.022,.015),k.rotation.set(-Math.PI/2+.09,0,B*.2),a.add(k)}return a}const go=9.8,We={growStart:.9,growEnd:6.8,starEnd:2.6,ornamentStart:6,ornamentSpan:1.85,topStart:6.15,lakeStart:5.85},CM=`
  attribute float aSize;
  attribute float aPhase;
  attribute float aDelay;
  attribute vec3 aStart;
  uniform float uTime;
  uniform float uViewScale;
  uniform float uShow;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float local = clamp((uShow - aDelay) / 0.22, 0.0, 1.0);
    if (local <= 0.0001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float ease = local * local * (3.0 - 2.0 * local);
    float swirl = sin(local * 3.14159265);
    vec3 pos = mix(aStart, position, ease);
    pos += vec3(
      sin(aPhase * 6.283 + uTime * 1.35 + local * 4.0),
      cos(aPhase * 4.7 + uTime * 0.9 + local * 3.0) * 0.55,
      cos(aPhase * 5.3 + uTime * 1.15 + local * 3.4)
    ) * 0.15 * swirl * (1.0 - ease * 0.5);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    float speed = 0.55 + fract(aPhase * 9.17) * 1.6;
    float twinkle = 0.5 + 0.5 * sin(uTime * speed + aPhase * 6.2831853);
    vColor = color;
    vAlpha = (0.46 + 0.54 * twinkle) * (0.52 + 0.48 * ease);
    float size = aSize * uViewScale / max(1.0, -mv.z)
      * (0.78 + 0.34 * twinkle) * (0.62 + 0.5 * ease) * 1.18;
    gl_PointSize = clamp(size, 1.4, 24.0);
    gl_Position = projectionMatrix * mv;
  }
`,RM=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(q);
    float halo = 1.0 - smoothstep(0.0, 1.0, d);
    float core = 1.0 - smoothstep(0.0, 0.32, d);
    float az = atan(q.y, q.x);
    float ray = pow(max(0.0, 0.5 + 0.5 * cos(az * 4.0 + 0.2)), 12.0)
      * (1.0 - smoothstep(0.08, 1.0, d)) * smoothstep(0.02, 0.32, d);
    float alpha = clamp(pow(halo, 2.1) * 0.48 + pow(core, 2.0) * 0.95 + ray * 0.22, 0.0, 1.0) * vAlpha;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`,PM=`
  attribute float aSize;
  attribute float aParam;
  attribute float aPhase;
  attribute float aSeed;
  uniform float uTime;
  uniform float uViewScale;
  uniform float uHead;
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTwinkle;

  void main() {
    if (aParam > uHead || uHead <= 0.0001 || uFade <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float behind = max(0.0, uHead - aParam);
    float spread = (0.055 + aParam * 0.42) * smoothstep(0.0, 0.32, behind);
    vec3 pos = position + vec3(
      sin(aSeed * 19.7 + uTime * 0.9),
      cos(aSeed * 13.1 + uTime * 0.65) * 0.62,
      sin(aSeed * 23.3 + uTime * 0.75)
    ) * spread;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * (1.1 + aSeed * 2.0) + aPhase * 6.283);
    vColor = color;
    vTwinkle = twinkle;
    vAlpha = (0.28 + 0.72 * aParam) * (0.48 + 0.52 * twinkle) * uFade;
    float headBoost = exp(-behind * 14.0) * 0.7;
    float size = aSize * (0.42 + 0.95 * aParam) * (1.0 + headBoost)
      * uViewScale / max(1.0, -mv.z) * (0.72 + 0.4 * twinkle);
    gl_PointSize = clamp(size, 1.4, 25.0);
    gl_Position = projectionMatrix * mv;
  }
`,LM=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTwinkle;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(q);
    float halo = 1.0 - smoothstep(0.0, 1.0, d);
    float core = 1.0 - smoothstep(0.0, 0.3, d);
    float az = atan(q.y, q.x);
    float ray = pow(max(0.0, 0.5 + 0.5 * cos(az * 4.0 + 0.2)), 10.0)
      * (1.0 - smoothstep(0.05, 1.0, d)) * smoothstep(0.03, 0.3, d);
    float alpha = clamp(pow(halo, 2.0) * 0.58 + pow(core, 2.0) * 0.96 + ray * 0.24, 0.0, 1.0) * vAlpha;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`,gu=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,vu=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uCore;
  varying vec2 vUv;
  void main() {
    if (vUv.x > uReveal) discard;
    float wave = 0.72 + 0.28 * sin(vUv.x * 76.0 - uTime * 3.4);
    float soft = 0.55 + 0.45 * sin(vUv.y * 3.14159265);
    float tip = smoothstep(0.0, 0.02, vUv.x) * (1.0 - smoothstep(0.975, 1.0, vUv.x));
    vec3 col = mix(vec3(0.70, 0.85, 1.0), vec3(1.0), wave);
    float a = uOpacity * (0.45 + 0.55 * wave) * soft * tip;
    gl_FragColor = vec4(col * (0.85 + 0.35 * wave) * (uCore + 0.4), a);
  }
`,IM=`
  uniform float uTime;
  uniform float uReveal;
  varying vec2 vUv;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float edge = 1.0 - smoothstep(0.74, 1.0, r);
    float w1 = sin((r * 22.0 - uTime * 1.35) * 3.14159265) * 0.5 + 0.5;
    float w2 = sin((r * 14.0 - uTime * 0.86) * 3.14159265 + 1.0) * 0.5 + 0.5;
    w1 = pow(w1, 16.0);
    w2 = pow(w2, 24.0);
    float fill = exp(-r * r * 5.0) * 0.10;
    float intensity = (w1 * 0.95 + w2 * 0.58 + fill) * edge * uReveal;
    gl_FragColor = vec4(vec3(0.58, 0.80, 1.0) * intensity, intensity);
  }
`,DM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,UM={white:"#f7fbff",silver:"#dbe9ff",ice:"#bcdcff",cool:"#9fc6ff",gold:"#ffe3ae",mint:"#d7fff4"};function di(n,t,e){const i=ae((e-n)/Math.max(1e-6,t-n),0,1);return i*i*(3-2*i)}function _u(n){const i=ae(n,0,1)-1;return 1+2.70158*i*i*i+1.70158*i*i}function xu(n,t,e){const i=new Go;for(let r=0;r<n*2;r+=1){const s=r%2===0?t:e,o=-Math.PI/2+r*Math.PI/n,a=Math.cos(o)*s,l=Math.sin(o)*s;r===0?i.moveTo(a,l):i.lineTo(a,l)}return i.closePath(),i}function NM(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256),e.translate(256/2,256/2),e.lineCap="round",e.lineJoin="round",e.shadowColor="rgba(165, 215, 255, 0.95)",e.shadowBlur=10;for(let r=0;r<6;r+=1){e.save(),e.rotate(r*Math.PI/3),e.strokeStyle="rgba(248, 252, 255, 0.98)",e.lineWidth=6,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-256*.4),e.stroke(),e.lineWidth=4.2;for(const[s,o]of[[.17,.105],[.28,.08]]){const a=-256*s;e.beginPath(),e.moveTo(0,a),e.lineTo(256*o,a+256*o*.65),e.moveTo(0,a),e.lineTo(-256*o,a+256*o*.65),e.stroke()}e.beginPath(),e.moveTo(0,-256*.4),e.lineTo(256*.035,-256*.44),e.lineTo(0,-256*.43),e.lineTo(-256*.035,-256*.44),e.closePath(),e.fillStyle="rgba(250, 253, 255, 0.98)",e.fill(),e.restore()}e.beginPath(),e.arc(0,0,8,0,Math.PI*2),e.fillStyle="rgba(250, 253, 255, 0.95)",e.fill();const i=new ko(t);return i.colorSpace=Pe,i.minFilter=Dn,i.magFilter=on,i}function vo(n,t,e){const i=Math.cos(n.lobes*e+n.phase*1.65),r=Math.cos((n.lobes*2+1)*e+n.phase*.7),s=1+.115*i*Math.pow(t,1.8)+.032*r*Math.pow(t,1.15),o=e+n.twist*t,a=n.radius*Math.pow(t,.92)*s,l=n.baseY+n.height*(1-t)-.16*Math.pow(t,3)*(.55+.45*i);return{x:Math.cos(o)*a,y:l,z:Math.sin(o)*a}}function Io(n){const t=ae((bn-n)/(bn-1.35),0,1);return 3.18*Math.pow(t,.86)}function za(n){const t=ae(n,0,1),e=1.1+t*(bn-.34-1.1),i=Math.max(.012,Io(e)*Math.pow(t,.35)),r=-.55+t*Gt*2.8;return new D(Math.cos(r)*i,e,Math.sin(r)*i)}function Mu(n,t,e,i,r,s,o=380){const a=[];for(let f=0;f<=160;f+=1){const d=f/160,g=t+(e-t)*d,v=.35+d*Gt*i,m=Io(g)+.055;a.push(new D(Math.cos(v)*m,g,Math.sin(v)*m))}const c=new Rf(a,!1,"centripetal"),h=new Ac(c,o,r,6,!1),u=new jt(h,s);return u.frustumCulled=!1,u.renderOrder=8,n.add(u),u}class FM{constructor({quality:t="high"}={}){this.quality=t,this.root=new Le,this.root.name="neon-starlight-tree",this.root.position.y=.04,this.rotationGroup=new Le,this.rotationGroup.name="rotating-neon-tree",this.root.add(this.rotationGroup),this.showTime=-.75,this.introActive=!0,this.showComplete=!1,this._neonMaterials=[],this._ornaments=[],this._lights=[],this._starMotes=null;const e=Dc(1592639710),i=nt=>new zt(UM[nt]),r=[],s=[],o=[],a=[],l=[],c=[],h=nt=>{const Mt=e();let C=0;for(const[H,W]of nt)if(C+=W,Mt<=C)return i(H);return i(nt[nt.length-1][0])},u=(nt,Mt,C,H,W)=>{const tt=ae((Mt-1.25)/(bn-1.25),0,1),et=ae(.03+tt*.66+(e()-.5)*.045,.025,.78),dt=za(et);r.push(nt,Mt,C),s.push(H.r,H.g,H.b),o.push(W),a.push(e()),l.push(et),c.push(dt.x,dt.y,dt.z)},f=[["white",.5],["silver",.26],["ice",.17],["gold",.07]],d=[["silver",.34],["white",.29],["ice",.23],["cool",.1],["gold",.04]],g=[["silver",.35],["white",.27],["ice",.22],["cool",.1],["gold",.06]],v=[["silver",.33],["white",.24],["ice",.22],["cool",.14],["gold",.07]],m=[["white",.52],["silver",.3],["gold",.18]];for(const nt of As){for(let C=0;C<180;C+=1){const H=C/180*Gt+(e()-.5)*.035,W=vo(nt,.975+e()*.02,H),tt=e()>.9;u(W.x,W.y+(e()-.5)*.04,W.z,h(f),(tt?.085:.038)+e()*(tt?.048:.036))}for(let C=0;C<150;C+=1){const H=vo(nt,.73+e()*.08,e()*Gt);u(H.x,H.y,H.z,h(d),.026+e()*.039+(e()>.92?.028:0))}for(let C=0;C<110;C+=1){const H=vo(nt,.46+e()*.1,e()*Gt);u(H.x,H.y,H.z,h(g),.02+e()*.031)}for(let C=0;C<360;C+=1){const H=vo(nt,.1+Math.pow(e(),.78)*.9,e()*Gt),W=.96+e()*.08;u(H.x*W,H.y+(e()-.5)*.1,H.z*W,h(g),.014+Math.pow(e(),1.8)*.036)}}for(let nt=0;nt<2e3;nt+=1){const Mt=1.35+e()*6.72,C=Sr(Mt)*(.06+.92*Math.sqrt(e())),H=e()*Gt;u(Math.cos(H)*C,Mt,Math.sin(H)*C,h(v),.012+Math.pow(e(),1.8)*.032)}for(let nt=0;nt<150;nt+=1){const Mt=.35+e()*1.25,C=.05+Math.pow(e(),1.6)*.25,H=e()*Gt;u(Math.cos(H)*C,Mt,Math.sin(H)*C,h(m),.018+Math.pow(e(),1.5)*.039)}const p=[["white",.5],["silver",.3],["ice",.18],["gold",.02]];for(let nt=0;nt<1650;nt+=1){const Mt=1.48+e()*6.34,C=e()*Gt,H=Io(Mt)*(.82+e()*.2);u(Math.cos(C)*H,Mt+(e()-.5)*.14,Math.sin(C)*H,h(p),.032+Math.pow(e(),1.5)*.05)}for(let nt=0;nt<680;nt+=1){const Mt=1.55+Math.pow(e(),.88)*(bn-1.9),C=e()*Gt,H=Io(Mt)*(.9+e()*.12);u(Math.cos(C)*H,Mt,Math.sin(C)*H,h(nt%7===0?[["gold",.8],["white",.2]]:[["white",.6],["silver",.28],["ice",.12]]),.07+e()*.06)}const T=r.length/3,S=Array.from({length:T},(nt,Mt)=>Mt);for(let nt=S.length-1;nt>0;nt-=1){const Mt=Math.floor(e()*(nt+1));[S[nt],S[Mt]]=[S[Mt],S[nt]]}const x=(nt,Mt)=>{const C=new Array(nt.length);for(let H=0;H<T;H+=1)for(let W=0;W<Mt;W+=1)C[H*Mt+W]=nt[S[H]*Mt+W];return C};this.dustCount=T;const P=new be;P.setAttribute("position",new ne(x(r,3),3)),P.setAttribute("color",new ne(x(s,3),3)),P.setAttribute("aSize",new ne(x(o,1),1)),P.setAttribute("aPhase",new ne(x(a,1),1)),P.setAttribute("aDelay",new ne(x(l,1),1)),P.setAttribute("aStart",new ne(x(c,3),3)),this.dustGeometry=P,this.dustUniforms={uTime:{value:0},uViewScale:{value:1200},uShow:{value:0}};const R=new ve({vertexShader:CM,fragmentShader:RM,uniforms:this.dustUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1});this.dust=new nn(P,R),this.dust.name="silver-particle-tree",this.dust.frustumCulled=!1,this.dust.renderOrder=5,this.rotationGroup.add(this.dust);const L=2600,I=[],E=[],y=[],U=[],B=[],k=[],q=[["white",.52],["silver",.28],["ice",.2]];for(let nt=0;nt<L;nt+=1){const Mt=Math.pow(e(),.9),C=za(Mt);I.push(C.x,C.y,C.z);const H=h(q);E.push(H.r,H.g,H.b),y.push(Mt),U.push(.022+Math.pow(e(),1.4)*.045),B.push(e()),k.push(e())}const G=new be;G.setAttribute("position",new ne(I,3)),G.setAttribute("color",new ne(E,3)),G.setAttribute("aParam",new ne(y,1)),G.setAttribute("aSize",new ne(U,1)),G.setAttribute("aPhase",new ne(B,1)),G.setAttribute("aSeed",new ne(k,1)),this.trailCount=L,this.trailGeometry=G,this.trailUniforms={uTime:{value:0},uViewScale:{value:1200},uHead:{value:0},uFade:{value:1}};const X=new ve({vertexShader:PM,fragmentShader:LM,uniforms:this.trailUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1});this.trail=new nn(G,X),this.trail.name="silver-spiral-ribbon",this.trail.frustumCulled=!1,this.trail.renderOrder=7,this.root.add(this.trail),this.trailHead=new sn(new Je({map:Di(256),color:"#f4faff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1})),this.trailHead.scale.setScalar(.6),this.trailHead.renderOrder=10,this.root.add(this.trailHead),this.headLight=new cr("#d5eaff",0,9,2),this.root.add(this.headLight),this.neonUniforms={core:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:.88},uCore:{value:1}},halo:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:.17},uCore:{value:.25}}},this.neonCore=Mu(this.rotationGroup,1.45,bn-.32,3.35,.018,new ve({vertexShader:gu,fragmentShader:vu,uniforms:this.neonUniforms.core,transparent:!0,depthWrite:!1,blending:ie,fog:!1}),440),this.neonHalo=Mu(this.rotationGroup,1.45,bn-.32,3.35,.055,new ve({vertexShader:gu,fragmentShader:vu,uniforms:this.neonUniforms.halo,transparent:!0,depthWrite:!1,blending:ie,fog:!1}),360),this.ornamentGroup=new Le,this.ornamentGroup.name="baubles-and-snowflakes",this.rotationGroup.add(this.ornamentGroup);const Q=new Gr(1,20,14),V=NM(),it=[],gt=e()*Gt,vt=[{name:"red",color:"#a81126",emissive:"#ff203b"},{name:"green",color:"#07593d",emissive:"#17f2a4"},{name:"gold",color:"#bd8225",emissive:"#ffc04d"}],At=[18,17,17];for(let nt=0;nt<3;nt+=1)for(let Mt=0;Mt<At[nt];Mt+=1){const C=1.9+Math.pow(e(),.82)*(bn-2.25),H=gt+e()*Gt,W=Sr(C)*1.04+.045;it.push({kind:"ball",colorSpec:vt[nt],x:Math.cos(H)*W,y:C,z:Math.sin(H)*W,size:(nt===2?.06:.066)+e()*.043,phase:e()*Gt})}for(let nt=0;nt<24;nt+=1){const Mt=1.85+Math.pow(e(),.86)*(bn-2.2),C=gt+e()*Gt,H=Sr(Mt)*1.07+.06;it.push({kind:"snowflake",x:Math.cos(C)*H,y:Mt,z:Math.sin(C)*H,size:.22+e()*.14,phase:e()*Gt,spin:(e()-.5)*.55})}it.sort((nt,Mt)=>nt.y-Mt.y+(e()-.5)*.45),it.forEach((nt,Mt)=>{const C=We.ornamentStart+Mt/Math.max(1,it.length-1)*We.ornamentSpan;if(nt.kind==="ball"){const H=new Ol({color:nt.colorSpec.color,emissive:nt.colorSpec.emissive,emissiveIntensity:0,roughness:.18,metalness:.58,clearcoat:.8,clearcoatRoughness:.16}),W=new jt(Q,H);W.position.set(nt.x,nt.y,nt.z),W.scale.setScalar(1e-4),W.rotation.set(e()*.6,e()*Gt,e()*.4),W.visible=!1,W.renderOrder=6,this.ornamentGroup.add(W),this._ornaments.push({kind:"ball",mesh:W,material:H,baseSize:nt.size,delay:C,phase:nt.phase,twinkle:1+e()*1.6,spin:(e()-.5)*.35,emissive:1.15})}else{const H=new Je({map:V,color:OM(e,"#f7fbff","#bfe0ff"),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),W=new sn(H);W.position.set(nt.x,nt.y,nt.z),W.scale.setScalar(1e-4),W.renderOrder=7,W.visible=!1,this.ornamentGroup.add(W),this._ornaments.push({kind:"snowflake",mesh:W,material:H,baseSize:nt.size,delay:C,phase:nt.phase,twinkle:.9+e()*1.5,spin:nt.spin,rotation:(e()-.5)*.25})}});const Pt=new Le;Pt.name="top-star";const kt=new Dr(xu(5,.6,.26),{depth:.15,bevelEnabled:!0,bevelSegments:2,bevelSize:.03,bevelThickness:.03,curveSegments:2});kt.center(),this.topMaterial=new Ur({color:"#d3e5ff",emissive:"#7ebeff",emissiveIntensity:.45,metalness:.36,roughness:.28}),this.topStarMesh=new jt(kt,this.topMaterial),Pt.add(this.topStarMesh),this.topRaysMaterial=new $e({map:vM(512),color:"#e5f3ff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1,side:qe}),this.topRays=new jt(new ke(2.65,2.65),this.topRaysMaterial),this.topRays.position.z=-.3,this.topRays.renderOrder=9,Pt.add(this.topRays),this.topHaloMaterial=new Je({map:Di(256),color:"#cfe8ff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),this.topHalo=new sn(this.topHaloMaterial),this.topHalo.scale.setScalar(1.65),this.topHalo.position.z=.1,this.topHalo.renderOrder=8,Pt.add(this.topHalo),this.topCoreMaterial=new Je({map:Di(256),color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),this.topCore=new sn(this.topCoreMaterial),this.topCore.scale.setScalar(.72),this.topCore.position.z=.25,this.topCore.renderOrder=10,Pt.add(this.topCore),this.starPivot=new Le,this.starPivot.position.set(0,bn+.5,0),this.starPivot.add(Pt),this.starPivot.visible=!1,this.root.add(this.starPivot),this.starGroup=Pt,this.star=this.topStarMesh,this.starRays=this.topRays,this.starHalo=this.topHalo,this.starCore=this.topCore,this.starLight=new cr("#d7edff",0,16,2),this.starLight.position.set(0,bn+.45,1.1),this.root.add(this.starLight),this.lakeReveal=0;const Ct=new Ho(8.7,96);this.lakeIce=new jt(Ct,new $e({color:"#04152c",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,fog:!1})),this.lakeIce.rotation.x=-Math.PI/2,this.lakeIce.position.y=.008,this.lakeIce.renderOrder=1,this.root.add(this.lakeIce),this.ringUniforms={uTime:{value:0},uReveal:{value:0}},this.lakeRings=new jt(Ct,new ve({vertexShader:DM,fragmentShader:IM,uniforms:this.ringUniforms,transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1})),this.lakeRings.rotation.x=-Math.PI/2,this.lakeRings.position.y=.018,this.lakeRings.renderOrder=2,this.root.add(this.lakeRings),this.baseStarGroup=new Le,this.baseStarGroup.name="silver-six-point-star",this.baseStarGroup.position.set(0,1.28,1.5);const J=new Dr(xu(6,.64,.265),{depth:.075,bevelEnabled:!0,bevelSegments:2,bevelSize:.024,bevelThickness:.024,curveSegments:2});J.center(),this.baseStarMaterial=new Ur({color:"#dfeeff",emissive:"#76b4ff",emissiveIntensity:1,metalness:.62,roughness:.24}),this.baseStarMesh=new jt(J,this.baseStarMaterial),this.baseStarGroup.add(this.baseStarMesh),this.baseHaloMaterial=new Je({map:Di(256),color:"#cce7ff",transparent:!0,opacity:.3,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),this.baseHalo=new sn(this.baseHaloMaterial),this.baseHalo.scale.setScalar(2.5),this.baseStarGroup.add(this.baseHalo),this.baseCoreMaterial=new Je({map:Di(256),color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),this.baseCore=new sn(this.baseCoreMaterial),this.baseCore.scale.setScalar(.8),this.baseStarGroup.add(this.baseCore),this.root.add(this.baseStarGroup),this.baseStarLight=new cr("#d2eaff",4.2,8,2),this.baseStarLight.position.set(0,1.25,2),this.root.add(this.baseStarLight);const K=82,ft=[];for(let nt=0;nt<K;nt+=1){const Mt=e()*Gt,C=.55+Math.pow(e(),.8)*1.8;ft.push(Math.cos(Mt)*C,(e()-.5)*1.55,Math.sin(Mt)*C*.55+.25)}const Rt=new be;Rt.setAttribute("position",new ne(ft,3)),this.starMoteMaterial=new wc({color:"#e4f3ff",size:.055,sizeAttenuation:!0,transparent:!0,opacity:.65,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),this._starMotes=new nn(Rt,this.starMoteMaterial),this._starMotes.position.set(0,1.3,1.5),this._starMotes.renderOrder=6,this.root.add(this._starMotes),this.giftGroup=new Le,this.giftGroup.name="gift-boxes";const St=[{width:.9,height:.62,depth:.82,color:"#8f2435",ribbonColor:"#e3c182",position:[-2.35,.1,2.2],rotation:.25},{width:.7,height:.48,depth:.7,color:"#145244",ribbonColor:"#d4b578",position:[2.15,.08,1.9],rotation:-.32},{width:.8,height:.55,depth:.64,color:"#243866",ribbonColor:"#d6d2cb",position:[-3,.04,.35],rotation:.72},{width:.66,height:.44,depth:.68,color:"#9c7135",ribbonColor:"#7c1f2c",position:[2.8,.06,.1],rotation:-.58},{width:.56,height:.36,depth:.54,color:"#7d2130",ribbonColor:"#dcc7a0",position:[.6,.04,2.65],rotation:.18},{width:.54,height:.34,depth:.5,color:"#1f4e68",ribbonColor:"#e6cf9f",position:[-4.05,.02,1.55],rotation:.5},{width:.62,height:.4,depth:.56,color:"#b48a51",ribbonColor:"#7e2332",position:[4,.04,.95],rotation:-.35},{width:.44,height:.3,depth:.42,color:"#e1d3b4",ribbonColor:"#7f2130",position:[3.48,.02,2.35],rotation:.22}];for(const nt of St)this.giftGroup.add(AM(nt));this.giftGroup.visible=!1,this.root.add(this.giftGroup),this.partyLights=[new cr("#ff586b",0,17,2),new cr("#3effb3",0,17,2),new cr("#ffd178",0,17,2)],this.partyLights[0].position.set(-4.1,4.2,4.2),this.partyLights[1].position.set(4.3,5.2,3.4),this.partyLights[2].position.set(.6,2.5,5.2),this.partyLights.forEach(nt=>this.root.add(nt))}setViewport(t,e,i){const r=t/(2*Math.tan(vc.degToRad(e)/2))*i;this.dustUniforms&&(this.dustUniforms.uViewScale.value=r),this.trailUniforms&&(this.trailUniforms.uViewScale.value=r)}setQuality(t){this.quality=ae(Math.round(t),0,3);const e=[1,.84,.58,.34];if(this.dustGeometry&&this.dustGeometry.setDrawRange(0,Math.max(1,Math.floor(this.dustCount*e[this.quality]))),this.trailGeometry&&this.trailGeometry.setDrawRange(0,Math.max(1,Math.floor(this.trailCount*Math.min(1,e[this.quality]+.22)))),this.ornamentGroup){let i=0;for(const r of this._ornaments)r.kind==="snowflake"&&(r.cull=this.quality>=3&&i%2===1,i+=1,r.cull&&(r.mesh.visible=!1))}}startShow(){this.showTime=0,this.introActive=!0,this.showComplete=!1,this._applyShowState()}finishShow(){this.showTime=go,this.introActive=!1,this.showComplete=!0,this._applyShowState()}getShowProgress(){return ae(this.showTime/go,0,1)}_applyShowState(){const t=this.showTime,e=ae((t-We.growStart)/(We.growEnd-We.growStart),0,1);this.dustUniforms.uShow.value=e,this.trailUniforms.uHead.value=ae(e*1.02,0,1),this.trailUniforms.uFade.value=1-.66*di(6.8,8.6,t);const i=Math.pow(e,1.55);this.neonUniforms.core.uReveal.value=i,this.neonUniforms.halo.uReveal.value=i,this.giftGroup.visible=t>=6.1,this.starPivot.visible=t>=We.topStart}update(t,e,i){const r=ae(t,0,.05);this.introActive&&(this.showTime+=r,this.showTime>=go&&(this.showTime=go,this.introActive=!1,this.showComplete=!0));const s=this.showTime,o=We.growEnd-We.growStart,a=ae((s-We.growStart)/o,0,1),l=di(We.topStart,We.topStart+.85,s),c=di(We.lakeStart,We.lakeStart+1.25,s);this.dustUniforms.uTime.value=e,this.dustUniforms.uShow.value=a,this.trailUniforms.uTime.value=e,this.trailUniforms.uHead.value=ae(a*1.02,0,1),this.trailUniforms.uFade.value=1-.66*di(6.8,8.6,s);const h=Math.pow(a,1.55);this.neonUniforms.core.uTime.value=e,this.neonUniforms.halo.uTime.value=e,this.neonUniforms.core.uReveal.value=h,this.neonUniforms.halo.uReveal.value=h,this.giftGroup.visible=s>=6.1,this.starPivot.visible=s>=We.topStart;const u=ae(a*1.02,0,1);if(a>.005&&a<1.01){const m=za(Math.min(1,u)),p=1-di(.94,1.005,u);this.trailHead.position.copy(m),this.trailHead.scale.setScalar(.5+u*1.15),this.trailHead.material.opacity=p*(.7+.3*Math.sin(e*7)),this.headLight.position.set(m.x,m.y,m.z+.2),this.headLight.intensity=p*(4.5+u*8.5)}else this.trailHead.material.opacity=0,this.headLight.intensity=0;const f=1-di(.06,.44,a),d=Math.sin(e*1.55)*.1;this.baseStarGroup.position.y=1.28+d+(1-f)*.3,this.baseStarGroup.scale.setScalar(Math.max(1e-4,f*(.96+Math.sin(e*1.9)*.045))),this.baseStarGroup.visible=s<We.starEnd&&f>.005,this.baseStarMesh.rotation.z=Math.sin(e*.65)*.11,this.baseStarMesh.rotation.y=Math.sin(e*.45)*.12,this.baseStarMaterial.emissiveIntensity=(.64+Math.sin(e*1.95)*.24)*Math.max(.05,f),this.baseHaloMaterial.opacity=(.1+Math.sin(e*1.55)*.03)*f,this.baseHalo.scale.setScalar(1.82+Math.sin(e*1.35)*.24),this.baseCoreMaterial.opacity=(.17+Math.sin(e*2.6)*.05)*f,this.baseCore.scale.setScalar(.52+Math.sin(e*2.2)*.07),this.baseStarLight.intensity=f*(2.2+Math.sin(e*1.9)*.75),this.baseStarLight.position.y=1.25+d,this._starMotes&&(this._starMotes.rotation.y=e*.18,this._starMotes.rotation.z=Math.sin(e*.22)*.12,this._starMotes.position.y=1.32+Math.sin(e*.7)*.08,this.starMoteMaterial.opacity=(.48+Math.sin(e*1.1)*.15)*f,this._starMotes.visible=f>.01),this.lakeReveal=c;const g=di(-.75,.45,s);if(this.lakeIce.material.opacity=.3*g,this.lakeIce.visible=g>.002,this.lakeRings.visible=c>.002,this.ringUniforms.uTime.value=e,this.ringUniforms.uReveal.value=c,this.starPivot.visible){this.starPivot.quaternion.copy(i.quaternion);const m=1+Math.sin(e*1.35)*.035,p=l*(.94+.06*_u(l))*.92;this.starGroup.scale.setScalar(Math.max(1e-4,p*m)),this.starGroup.rotation.z=Math.sin(e*.6)*.06,this.topRays.rotation.z=e*.07,this.topMaterial.emissiveIntensity=(.38+Math.sin(e*1.5)*.1)*l,this.topRaysMaterial.opacity=(.055+Math.sin(e*2.2)*.025+Math.sin(e*5.7)*.01)*l,this.topHaloMaterial.opacity=(.045+Math.sin(e*1.75)*.018)*l,this.topHalo.scale.setScalar(1.48+Math.sin(e*1.35)*.12),this.topCoreMaterial.opacity=(.09+Math.sin(e*2.6)*.035)*l,this.topCore.scale.setScalar(.5+Math.sin(e*2.15)*.08),this.starLight.intensity=l*(3.2+Math.sin(e*1.8)*1.1)}else this.starLight.intensity=0;for(const m of this._ornaments){const p=ae((s-m.delay)/.48,0,1);if(p<=0||m.cull){m.mesh.visible=!1;continue}m.mesh.visible=!0;const T=_u(p),S=.76+.2*Math.sin(e*m.twinkle+m.phase)+.04*Math.sin(e*m.twinkle*2.7+m.phase*2);m.kind==="ball"?(m.mesh.scale.setScalar(Math.max(1e-4,m.baseSize*T*(.9+.12*S))),m.mesh.rotation.y+=r*m.spin,m.material.emissiveIntensity=(.16+.43*p)*S*m.emissive):(m.mesh.scale.setScalar(Math.max(1e-4,m.baseSize*T*(.88+.14*S))),m.material.opacity=p*(.56+.44*S),m.material.rotation=m.rotation+Math.sin(e*.42+m.phase)*.12)}const v=di(5.8,7.4,s);this.partyLights[0].intensity=v*(8.5+Math.sin(e*1.3)*3),this.partyLights[1].intensity=v*(7.2+Math.sin(e*1.05+1.6)*2.5),this.partyLights[2].intensity=v*(7+Math.sin(e*1.5+4.2)*2.4)}}function OM(n,t,e){return new zt(t).lerp(new zt(e),n())}const Hl=14,BM=30*1024*1024,zM=120*1024*1024,xn={worldSize:.36,canvasSize:640,outerRadius:296,innerRadius:154},kM=/\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i,HM=/\.(mp4|m4v|webm|mov|ogv)$/i;function Uc(n){return n?typeof n.type=="string"&&n.type.startsWith("image/")?!0:kM.test(n.name||""):!1}function Nc(n){return n?typeof n.type=="string"&&n.type.startsWith("video/")?!0:HM.test(n.name||""):!1}function GM(n){return Uc(n)||Nc(n)}function Jf(n="photo"){return globalThis.crypto?.randomUUID?`${n}-${globalThis.crypto.randomUUID()}`:`${n}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function Wo(n){return new Promise((t,e)=>{const i=new Image;i.decoding="async",i.onload=()=>t(i),i.onerror=()=>e(new Error("图片无法读取")),i.src=n})}function Xo(n){let t=String(n||"").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();return!t||/^(img|dsc|dcim|pxl|screenshot|wx camera|mmexport|mvimg)[\s-]*\d+/i.test(t)?"藏在星星里的回忆":(t.length>Hl&&(t=`${t.slice(0,Hl-1)}…`),t)}async function VM(n,{maxSize:t=1200}={}){if(!n)throw new Error("没有选择文件");if(!Uc(n))throw new Error("这不是一张图片");if(n.size>BM)throw new Error("图片有点大（超过 30 MB）");const e=URL.createObjectURL(n);try{const i=await Wo(e),r=i.naturalWidth||i.width,s=i.naturalHeight||i.height,o=Math.min(r,s),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.drawImage(i,(r-o)/2,(s-o)/2,o,o,0,0,a,a),{kind:"photo",src:l.toDataURL("image/jpeg",.88),caption:Xo(n.name),createdAt:Date.now()}}finally{URL.revokeObjectURL(e)}}function ka(n,t,e){return new Promise((i,r)=>{let s=0;const o=()=>{n.removeEventListener(t,a),n.removeEventListener("error",l),window.clearTimeout(s)},a=()=>{o(),i()},l=()=>{o(),r(new Error("视频无法读取"))};n.addEventListener(t,a,{once:!0}),n.addEventListener("error",l,{once:!0}),s=window.setTimeout(()=>{o(),r(new Error("视频读取超时"))},e)})}function WM(n,t,e,i,r){const s=Math.min(e,i);n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(t,(e-s)/2,(i-s)/2,s,s,0,0,r,r)}async function XM(n,{maxSize:t=1200}={}){if(!n)throw new Error("没有选择文件");if(!Nc(n))throw new Error("这不是一段视频");if(n.size>zM)throw new Error("视频有点大（超过 120 MB）");const e=URL.createObjectURL(n),i=document.createElement("video");i.preload="auto",i.muted=!0,i.playsInline=!0,i.src=e;try{i.readyState<2&&await ka(i,"loadeddata",18e3),i.readyState<2&&await ka(i,"loadeddata",8e3);const r=Number.isFinite(i.duration)&&i.duration>.2?i.duration:0,s=r>0?Math.min(1.5,Math.max(.05,r*.12)):0;if(i.readyState>=1&&s>0)try{const h=ka(i,"seeked",2500).catch(()=>{});i.currentTime=s,await h}catch{}if(!i.videoWidth||!i.videoHeight)throw new Error("视频画面无法读取");const o=Math.min(i.videoWidth,i.videoHeight),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return WM(c,i,i.videoWidth,i.videoHeight,a),{kind:"video",src:l.toDataURL("image/jpeg",.88),caption:Xo(n.name),createdAt:Date.now(),videoBlob:n}}finally{i.pause(),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(e)}}async function qM(n){if(Nc(n))return XM(n);if(Uc(n))return VM(n);throw new Error("这不是图片或视频")}function ur(n,t,e,i,r,s=5,o=-Math.PI/2){n.beginPath();for(let a=0;a<s*2;a+=1){const l=a%2===0?i:r,c=o+a*Math.PI/s,h=t+Math.cos(c)*l,u=e+Math.sin(c)*l;a===0?n.moveTo(h,u):n.lineTo(h,u)}n.closePath()}function fr(n,t,e,i,r="rgba(255,247,224,0.95)"){n.save(),n.translate(t,e),n.fillStyle=r;for(let s=0;s<4;s+=1)n.rotate(Math.PI/4),n.beginPath(),n.ellipse(0,-i*.58,i*.1,i*.58,0,0,Math.PI*2),n.fill();n.beginPath(),n.arc(0,0,i*.2,0,Math.PI*2),n.fill(),n.restore()}function YM(n,t){const e=xn.canvasSize,i=e/2,r=e/2,s=xn.outerRadius,o=xn.innerRadius;n.save(),n.shadowColor="rgba(255, 206, 128, 0.75)",n.shadowBlur=32,ur(n,i,r,s+4,o+2),n.fillStyle="rgba(255, 225, 172, 0.55)",n.fill(),n.restore();const a=n.createLinearGradient(80,40,580,610);a.addColorStop(0,"#fff9ec"),a.addColorStop(.42,"#ffe5ae"),a.addColorStop(.74,"#e7b468"),a.addColorStop(1,"#fff2d2"),n.save(),n.shadowColor="rgba(255, 192, 104, 0.55)",n.shadowBlur=18,ur(n,i,r,s,o),n.fillStyle=a,n.fill(),n.restore();const l=s-24,c=o-12,h=t.naturalWidth||t.width,u=t.naturalHeight||t.height,f=Math.min(h,u);n.save(),ur(n,i,r,l,c),n.clip(),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(t,(h-f)/2,(u-f)/2,f,f,0,0,e,e);const d=n.createLinearGradient(0,40,0,610);d.addColorStop(0,"rgba(255, 236, 196, 0.16)"),d.addColorStop(.45,"rgba(255, 255, 255, 0)"),d.addColorStop(1,"rgba(34, 34, 92, 0.16)"),n.fillStyle=d,n.fillRect(0,0,e,e),n.restore(),n.save(),n.lineJoin="round",n.strokeStyle="rgba(255, 246, 224, 0.95)",n.lineWidth=7,ur(n,i,r,l,c),n.stroke(),n.strokeStyle="rgba(130, 84, 35, 0.5)",n.lineWidth=2,ur(n,i,r,l+5,c+3),n.stroke(),n.restore(),n.save(),n.strokeStyle="rgba(255, 250, 235, 0.75)",n.lineWidth=2.5,ur(n,i,r,s-5,o-2),n.stroke(),n.restore(),fr(n,320,22,17,"rgba(255, 249, 230, 0.95)"),fr(n,88,214,12,"rgba(255, 231, 175, 0.85)"),fr(n,558,238,13,"rgba(210, 234, 255, 0.9)"),fr(n,610,430,9,"rgba(255, 238, 200, 0.8)"),fr(n,152,552,10,"rgba(255, 219, 170, 0.8)"),fr(n,452,604,8,"rgba(206, 230, 255, 0.8)")}function $M(n){n.save();const i=n.createRadialGradient(308,302,4,320,320,54);i.addColorStop(0,"rgba(255, 246, 224, 0.38)"),i.addColorStop(1,"rgba(6, 10, 24, 0.78)"),n.fillStyle=i,n.beginPath(),n.arc(320,320,50,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255, 238, 196, 0.9)",n.lineWidth=3.5,n.stroke(),n.fillStyle="rgba(255, 250, 237, 0.97)",n.beginPath(),n.moveTo(308,297),n.lineTo(347,320),n.lineTo(308,343),n.closePath(),n.fill(),n.restore()}function yu(n,{video:t=!1}={}){const{canvasSize:e}=xn,i=document.createElement("canvas");i.width=e,i.height=e;const r=i.getContext("2d");return r.clearRect(0,0,e,e),YM(r,n),t&&$M(r),i}const ZM=new zt(1,1,1),JM=new zt(.88,.9,.96),KM=Math.PI*(3-Math.sqrt(5)),Ha=[5.6,3.4,6.9,2.4,4.6,7.65,4,6.2,2.9,5.2,7.15,3.75],Su=xn.worldSize*1.9,is=xn.worldSize/.48;function jM(n){const t=n%Ha.length,e=Math.floor(n/Ha.length),i=Ha[t],r=xn.worldSize/2,s=On(.55+n*KM+e*.19,Gt),o=pM(i-r-.12,i+r+.12)+r+.24;return{angle:s,y:i,radius:o}}function wu(n,t){const e=Math.abs(Math.atan2(Math.sin(n.angle-t.angle),Math.cos(n.angle-t.angle))),r=2*((n.radius+t.radius)/2)*Math.sin(Math.min(Math.PI,e)/2);return Math.hypot(r,n.y-t.y)}function QM(n,t){const e=new Map,i=[],r=[];for(const c of n)if(c.placement&&Number.isFinite(c.placement.angle)&&Number.isFinite(c.placement.y)){const h=On(c.placement.angle,Gt),u=ae(c.placement.y,1.55,7.75),f=Sr(u)+xn.worldSize/2+.24,d={angle:h,y:u,radius:f,station:On(Math.round(h/(Gt/t)),t),scale:1};e.set(c.id,d),i.push(d),c.station=d.station}else r.push(c);const o=r.length<=6?1:.78;let a=0;const l=[];for(const c of r){let h=null;for(let f=0;f<480;f+=1){const d=jM(a);if(a+=1,i.every(g=>wu(d,g)>=Su)&&l.every(g=>wu(d,g)>=Su)){h=d;break}}if(!h)continue;const u={...h,station:On(Math.round(h.angle/(Gt/t)),t),scale:o};e.set(c.id,u),l.push(h),c.station=u.station}return e}class ty{constructor({parent:t,renderer:e}){this.parent=t,this.renderer=e,this.group=new Le,this.group.name="photo-ornaments",this.parent.add(this.group),this.cards=new Map,this.leaving=[],this.heldIds=new Set,this.activeStation=0,this.stationCount=8,this.glowTexture=Di(256),this.selectionTexture=$f(),this.selectedId=null,this.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),this.planeGeometry=new ke(xn.worldSize,xn.worldSize),this._targetColor=new zt}makeCard(t,e){const i=yu(t.image,{video:t.kind==="video"}),r=new ko(i);r.colorSpace=Pe,r.anisotropy=this.anisotropy,r.minFilter=Dn,r.magFilter=on;const s=new $e({map:r,side:si,alphaTest:.45,toneMapped:!0}),o=new jt(this.planeGeometry,s);o.userData.photoId=t.id,o.castShadow=!1;const a=new Je({map:this.glowTexture,color:"#ffc878",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),l=new sn(a);l.scale.set(.82*is,.92*is,1),l.position.set(0,0,-.06),l.renderOrder=2;const c=new Je({map:this.selectionTexture,color:"#ffe2a6",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),h=new sn(c);h.scale.set(.78*is,.78*is,1),h.position.set(0,0,-.02),h.renderOrder=3;const u=new Le;return u.rotation.order="YXZ",u.add(l),u.add(o),u.add(h),this.group.add(u),{photoId:t.id,group:u,mesh:o,glow:l,ring:h,material:s,glowMaterial:a,ringMaterial:c,texture:r,canvas:i,image:t.image,caption:t.caption,kind:t.kind||"photo",station:e.station,phase:Math.random()*Gt,reveal:0,targetReveal:1,activeAmount:0,hold:!1,flash:0,current:{angle:e.angle,y:e.y-.34,radius:e.radius},target:{...e},color:new zt(.7,.76,.88)}}redrawCard(t,e){t.canvas=yu(e.image,{video:e.kind==="video"}),t.texture.image=t.canvas,t.texture.needsUpdate=!0,t.caption=e.caption,t.image=e.image,t.kind=e.kind||"photo"}setPhotos(t,e){this.stationCount=e;const i=QM(t,e),r=new Set(t.map(s=>s.id));for(const[s,o]of[...this.cards.entries()])r.has(s)||(this.cards.delete(s),this.heldIds.delete(s),o.hold=!1,o.targetReveal=0,this.leaving.push(o));for(const s of t){const o=i.get(s.id);if(!o)continue;let a=this.cards.get(s.id);if(!a){a=this.makeCard(s,o),this.cards.set(s.id,a),a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1;continue}(s.caption!==a.caption||s.image!==a.image||(s.kind||"photo")!==(a.kind||"photo"))&&this.redrawCard(a,s),a.target={...o},a.station=o.station,a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1}}hold(t){this.heldIds.add(t);const e=this.cards.get(t);e&&(e.hold=!0,e.targetReveal=0,e.reveal=0,e.flash=0,e.group.visible=!1)}release(t){this.heldIds.delete(t);const e=this.cards.get(t);e&&(e.hold=!1,e.targetReveal=1,e.flash=1)}setCardPlacement(t,e){if(!t||!t.placement)return;const i=this.cards.get(t.id);if(!i||!Number.isFinite(t.placement.angle)||!Number.isFinite(t.placement.y))return;this.stationCount=e;const r=ae(t.placement.y,1.55,7.4),s=Sr(r)+xn.worldSize/2+.24;i.target={angle:On(t.placement.angle,Gt),y:r,radius:s,station:t.station,scale:1},i.station=t.station}setActiveStation(t){this.activeStation=t}setSelectedPhoto(t){this.selectedId=t&&this.cards.has(t)?t:null}getCardForPhoto(t){return this.cards.get(t)||null}getInteractiveMeshes(){const t=[];for(const e of this.cards.values())!e.hold&&e.group.visible&&t.push(e.mesh);return t}update(t,e){const i=1-Math.exp(-4.5*t);for(const r of this.cards.values()){r.current.angle=qf(r.current.angle,r.target.angle,5.5,t),r.current.y=mn(r.current.y,r.target.y,5.5,t),r.current.radius=mn(r.current.radius,r.target.radius,5.5,t),r.reveal=mn(r.reveal,r.hold?0:1,6.5,t),r.flash=mn(r.flash,0,4.5,t),r.layoutScale=mn(r.layoutScale??1,r.target.scale??1,6,t);const s=r.station===this.activeStation,o=r.photoId===this.selectedId&&!r.hold&&r.reveal>.6;r.activeAmount=mn(r.activeAmount,s?1:0,5,t);const{angle:a,y:l,radius:c}=r.current,h=Math.sin(e*(s?1.15:.7)+r.phase)*(.02+r.activeAmount*.014),u=1+Math.sin(e*1.55+r.phase)*(.012+r.activeAmount*.014),f=Math.max(1e-4,r.reveal*r.layoutScale*(.955+r.activeAmount*.05+r.flash*.3+(o?.035:0))*u);r.group.position.set(Math.sin(a)*c,l+h,Math.cos(a)*c),r.group.rotation.y=a,r.group.rotation.x=Math.sin(e*.55+r.phase)*.022,r.group.rotation.z=Math.sin(e*.32+r.phase*1.6)*.075,r.group.scale.setScalar(f),r.group.visible=r.reveal>.004||r.flash>.02;const d=s||o;this._targetColor.copy(d?ZM:JM),r.color.lerp(this._targetColor,i),r.material.color.copy(r.color);const g=d?.1+r.flash*.35+(o?.07:0)+Math.sin(e*1.3+r.phase)*.018:.05+Math.sin(e*1.05+r.phase)*.014;r.glowMaterial.opacity=mn(r.glowMaterial.opacity,g,4,t);const v=o?.79+Math.sin(e*4.1+r.phase)*.11:0;r.ringMaterial.opacity=mn(r.ringMaterial.opacity,v,7,t),r.ring.scale.setScalar((.76+(o?Math.sin(e*3.2+r.phase)*.018:0))*is)}for(let r=this.leaving.length-1;r>=0;r-=1){const s=this.leaving[r];s.reveal=mn(s.reveal,0,8,t),s.group.scale.setScalar(Math.max(1e-4,s.reveal)),s.glowMaterial.opacity=mn(s.glowMaterial.opacity,0,8,t),s.reveal<.025&&(this.disposeCard(s),this.leaving.splice(r,1))}}disposeCard(t){t.group.removeFromParent(),t.material.dispose(),t.texture.dispose(),t.glowMaterial.dispose(),t.ringMaterial.dispose()}}const ey=["#ffe6b0","#ffbf7a","#ffe19a","#ffa86d","#ffffff"],ny=["#ffe0ec","#ff9cc4","#ffc9ae","#ffe6b8","#ffffff"],iy=["#eefdff","#b4efff","#8dceff","#ffffff","#d2e5ff"],ry=["#b8ffe0","#8ee6ff","#c2b2ff","#ffffff","#86ffc0"],sy=["#ffe3b8","#ffa257","#ff6c48","#ffd078","#ffffff"],oy=["#ffa7dc","#ffe59c","#9ceaFF","#b6ffd6","#ddc8ff","#ffffff"],ay=["#ffffff","#edf4ff","#ced9ff","#fff4df"],ly=["#efe2ff","#c2adff","#9b9cff","#8fdcff","#ffffff"],cy=["#fff4c2","#ffe08c","#ffd0a6","#b2f7d5","#a5dcff","#ffa9d6","#ffffff"],dr={headTexture:"glow",headOpacity:.95,heads:[{offset:0,color:"#fff5df",size:.95}],trails:[{offset:0,color:"#fff2d2",opacity:.88,width:.19,length:2.45}],trailLengthSpread:.9,trailWidthSpread:.07,duration:{base:1.05,spread:.35},start:{distance:6.2,distanceSpread:2.6,height:5.4,heightSpread:2.8,depth:.8,depthSpread:1.6},path:{lift:.55,liftSpread:.2,sway:.35,swaySpread:.15,wiggle:0,wiggleSpread:.2,waves:1},flash:{color:"#ffe6b4",scale:.45,life:.6},burst:{count:28,colors:ey,size:.16,life:.95,lifeSpread:.2,gravity:2.2,speedMin:.9,speedMax:2.2,spread:.25,upBias:.5},ring:null,sparks:null};function Rn(n){return{...dr,...n,duration:{...dr.duration,...n.duration||{}},start:{...dr.start,...n.start||{}},path:{...dr.path,...n.path||{}},flash:{...dr.flash,...n.flash||{}},burst:{...dr.burst,...n.burst||{}}}}const _r=Object.freeze([Rn({id:"gilded",label:"金辉"}),Rn({id:"rose",label:"玫瑰双尾",headTexture:"glow",heads:[{offset:0,color:"#ffe9f1",size:.9}],trails:[{offset:-.14,color:"#ff9cc4",opacity:.8,width:.13,length:2.25},{offset:.14,color:"#ffd0ae",opacity:.8,width:.13,length:2.25}],path:{sway:.42},burst:{count:34,colors:ny,life:1.05},flash:{color:"#ffc3d7"}}),Rn({id:"ice",label:"冰晶长尾",headTexture:"star",heads:[{offset:0,color:"#f2fdff",size:1}],trails:[{offset:0,color:"#a9e8ff",opacity:.75,width:.12,length:3.55},{offset:.06,color:"#ffffff",opacity:.5,width:.05,length:3.95}],duration:{base:1.25,spread:.3},start:{distance:7,height:6.8},path:{lift:.8,liftSpread:.25,sway:.22},burst:{count:36,colors:iy,life:1.25,gravity:1.2,size:.13},flash:{color:"#c9f4ff"},sparks:{count:4,colors:["#ffffff","#b4efff","#8dceff"],sizeMin:.035,sizeMax:.075,backMin:.5,backMax:1.4,lateral:.14,opacity:.5}}),Rn({id:"twins",label:"双生星",heads:[{offset:-.2,color:"#ffe3a6",size:.8},{offset:.2,color:"#b9ecff",size:.8}],trails:[{offset:-.2,color:"#ffdca0",opacity:.85,width:.13,length:2.35},{offset:.2,color:"#9bdcff",opacity:.85,width:.13,length:2.35}],path:{lift:.65,sway:.3},burst:{count:34,colors:["#ffe3a6","#b9ecff","#ffffff","#ffd3a1"],life:1},flash:{color:"#fff0d0"}}),Rn({id:"aurora",label:"极光螺旋",heads:[{offset:0,color:"#effff8",size:.9}],trails:[{offset:-.16,color:"#7dffc8",opacity:.8,width:.1,length:2.85},{offset:0,color:"#7fdcff",opacity:.8,width:.1,length:2.85},{offset:.16,color:"#b7a4ff",opacity:.8,width:.1,length:2.85}],path:{lift:.7,sway:.5,wiggle:.4,waves:2},duration:{base:1.1,spread:.25},burst:{count:38,colors:ry,life:1.05},flash:{color:"#b7ffe3"}}),Rn({id:"ember",label:"红宝余烬",heads:[{offset:0,color:"#ffe3c2",size:1}],trails:[{offset:0,color:"#ff8150",opacity:.9,width:.22,length:2}],path:{lift:.45,sway:.3},burst:{count:40,colors:sy,gravity:3,speedMin:1.15,speedMax:2.6,life:1},flash:{color:"#ffb07a"},sparks:{count:6,colors:["#ffd58c","#ff9a54","#ff6c48","#ffe0b0"],sizeMin:.05,sizeMax:.13,backMin:.3,backMax:1.5,lateral:.12,opacity:.6}}),Rn({id:"prism",label:"幻彩棱镜",heads:[{offset:0,color:"#ffffff",size:.85}],trails:[{offset:-.14,color:"#ff9ed6",opacity:.72,width:.08,length:2.55},{offset:0,color:"#ffe18e",opacity:.72,width:.08,length:2.55},{offset:.14,color:"#8fe6ff",opacity:.72,width:.08,length:2.55}],path:{lift:.6,sway:.4,wiggle:.2,waves:2},duration:{base:.9,spread:.25},burst:{count:36,colors:oy,life:1},flash:{color:"#fff5d6"}}),Rn({id:"silver",label:"银丝月环",headTexture:"star",heads:[{offset:0,color:"#ffffff",size:.92}],trails:[{offset:0,color:"#dfe9ff",opacity:.8,width:.15,length:2.9}],path:{lift:.7,sway:.25},duration:{base:1.15,spread:.3},burst:{count:32,colors:ay,life:1.05,gravity:1.8},flash:{color:"#eef5ff"},ring:{color:"#e8f2ff",scale:.78,opacity:.7,spin:1.6}}),Rn({id:"violet",label:"紫罗兰旋涡",heads:[{offset:0,color:"#f0e2ff",size:.92}],trails:[{offset:-.16,color:"#c8a6ff",opacity:.8,width:.14,length:2.9},{offset:.16,color:"#8ea0ff",opacity:.8,width:.14,length:2.9}],path:{lift:.75,sway:.45,wiggle:.35,waves:2},duration:{base:1.2,spread:.25},burst:{count:36,colors:ly,life:1.1,gravity:1.5},flash:{color:"#e5d4ff"}}),Rn({id:"stardust",label:"星屑花火",headTexture:"star",heads:[{offset:0,color:"#fff4c8",size:.9}],trails:[{offset:0,color:"#ffd79a",opacity:.8,width:.14,length:2.4}],path:{lift:.55,sway:.35},burst:{count:52,colors:cy,size:.13,life:1.1,gravity:1.8,speedMin:1,speedMax:2.8,spread:.27},flash:{color:"#fff2c4",scale:.6,life:.7},sparks:{count:8,colors:["#fff1b8","#b2f7d5","#a5dcff","#ffa9d6"],sizeMin:.04,sizeMax:.115,backMin:.45,backMax:1.9,lateral:.24,opacity:.72}})]);_r.length;function hy(n=Math.random){let t=[],e=-1;function i(){t=Array.from({length:_r.length},(r,s)=>s);for(let r=t.length-1;r>0;r-=1){const s=Math.floor(n()*(r+1));[t[r],t[s]]=[t[s],t[r]]}if(t.length>1&&t[t.length-1]===e){const r=Math.floor(n()*(t.length-1));[t[t.length-1],t[r]]=[t[r],t[t.length-1]]}}return{next(){return t.length===0&&i(),e=t.pop(),e},reset(){t=[],e=-1}}}function Ga(n,t,e){return n+(t-n)*e}function bu(n){return n[Math.floor(Math.random()*n.length)]}class uy{constructor({scene:t,camera:e,getTarget:i,onImpact:r}){this.scene=t,this.camera=e,this.getTarget=i,this.onImpact=r||(()=>{}),this.group=new Le,this.group.name="photo-meteors",this.scene.add(this.group),this.queued=[],this.meteors=[],this.bursts=[],this.styles=_r,this.styleBag=hy(),this.glowTexture=Di(128),this.streakTexture=Zf(),this.starTexture=gM(),this.ringTexture=$f(),this.streakGeometry=new ke(1,1),this._target=new D,this._head=new D,this._previous=new D,this._direction=new D,this._flightDir=new D,this._flightUp=new D,this._toCamera=new D,this._right=new D,this._up=new D,this._normal=new D,this._basis=new me,this._trailCenter=new D}launch({photoId:t,delay:e=0,side:i=1,styleIndex:r}){const s=_r.length,o=Number.isInteger(r)?(r%s+s)%s:this.styleBag.next();this.queued.push({photoId:t,delay:Math.max(0,e),side:i>=0?1:-1,styleIndex:o})}_targetFor(t){const e=this.getTarget(t);return e?(this._target.copy(e),this._target):null}_spawn(t){const e=this._targetFor(t.photoId);if(!e){this.onImpact(t.photoId);return}const i=_r[t.styleIndex]||_r[0],r=t.side,s=new D(e.x+r*(i.start.distance+Math.random()*i.start.distanceSpread),e.y+i.start.height+Math.random()*i.start.heightSpread,e.z+i.start.depth+Math.random()*i.start.depthSpread),o=i.heads.map(h=>{const u=(h.texture||i.headTexture)==="star",f=new Je({map:u?this.starTexture:this.glowTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),d=new sn(f);return d.scale.setScalar(h.size),d.renderOrder=20,d.position.copy(s),this.group.add(d),{sprite:d,material:f,offset:h.offset||0,scale:h.size}}),a=i.trails.map(h=>{const u=h.length+Math.random()*i.trailLengthSpread,f=Math.max(.02,h.width+Math.random()*i.trailWidthSpread),d=new $e({map:this.streakTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1,side:qe}),g=new jt(this.streakGeometry,d);return g.renderOrder=19,this.group.add(g),{mesh:g,material:d,offset:h.offset||0,length:u,width:f,opacity:h.opacity}});let l=null;if(i.ring){const h=new Je({map:this.ringTexture,color:i.ring.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),u=new sn(h);u.scale.setScalar(i.ring.scale),u.renderOrder=18,u.position.copy(s),this.group.add(u),l={sprite:u,material:h,spec:i.ring}}const c=[];if(i.sparks)for(let h=0;h<i.sparks.count;h+=1){const u=new Je({map:this.glowTexture,color:bu(i.sparks.colors),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),f=new sn(u),d=Ga(i.sparks.sizeMin,i.sparks.sizeMax,Math.random());f.scale.setScalar(d),f.renderOrder=18,f.position.copy(s),this.group.add(f),c.push({sprite:f,material:u,size:d,phase:Math.random()*Math.PI*2,lateral:(Math.random()*2-1)*i.sparks.lateral,back:Ga(i.sparks.backMin,i.sparks.backMax,Math.random())})}this.meteors.push({photoId:t.photoId,style:i,styleId:i.id,side:r,start:s,base:s.clone(),heads:o,trails:a,ring:l,sparks:c,age:0,duration:Math.max(.4,i.duration.base+Math.random()*i.duration.spread),lift:i.path.lift+Math.random()*i.path.liftSpread,sway:i.path.sway+Math.random()*i.path.swaySpread,wiggle:i.path.wiggle+Math.random()*i.path.wiggleSpread,waves:i.path.waves||1,heading:new D(e.x-s.x,e.y-s.y,e.z-s.z)})}_alignTrails(t,e,i,r){const s=this._right.copy(i);if(s.lengthSq()<1e-8&&s.copy(t.heading),s.lengthSq()<1e-8)return;s.normalize();const o=this._toCamera.copy(this.camera.position).sub(e);o.lengthSq()<1e-8&&o.set(0,0,1),o.normalize();const a=this._up.crossVectors(o,s);a.lengthSq()<1e-8&&a.set(0,1,0),a.normalize();const l=this._normal.crossVectors(s,a).normalize();this._basis.makeBasis(s,a,l),this._flightDir.copy(s),this._flightUp.copy(a);for(const c of t.trails)this._trailCenter.copy(e).addScaledVector(a,c.offset*r).addScaledVector(s,-c.length*.43),c.mesh.position.copy(this._trailCenter),c.mesh.quaternion.setFromRotationMatrix(this._basis),c.mesh.scale.set(c.length,c.width,1)}_burst(t,e){const i=e.flash,r=e.burst,s=new Je({map:this.glowTexture,color:i.color,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),o=new sn(s);o.position.copy(t),o.scale.setScalar(i.scale),o.renderOrder=22,this.group.add(o);const a=r.count,l=new Float32Array(a*3),c=new Float32Array(a*3),h=[];for(let g=0;g<a;g+=1){l[g*3]=t.x+(Math.random()-.5)*r.spread,l[g*3+1]=t.y+(Math.random()-.5)*r.spread,l[g*3+2]=t.z+(Math.random()-.5)*r.spread;const v=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),p=Ga(r.speedMin,r.speedMax,Math.random());h.push(new D(Math.sin(m)*Math.cos(v)*p,Math.cos(m)*p*.9+r.upBias,Math.sin(m)*Math.sin(v)*p));const T=new zt(bu(r.colors));c[g*3]=T.r,c[g*3+1]=T.g,c[g*3+2]=T.b}const u=new be;u.setAttribute("position",new ue(l,3)),u.setAttribute("color",new ue(c,3));const f=new wc({size:r.size,map:this.glowTexture,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,depthTest:!0,blending:ie,sizeAttenuation:!0,fog:!1}),d=new nn(u,f);d.renderOrder=21,d.frustumCulled=!1,this.group.add(d),this.bursts.push({flash:o,flashAge:0,flashLife:i.life,flashScale:i.scale,points:d,velocities:h,age:0,life:r.life+Math.random()*r.lifeSpread,gravity:r.gravity})}_disposeMeteor(t){for(const e of t.heads)e.sprite.removeFromParent(),e.material.dispose();for(const e of t.trails)e.mesh.removeFromParent(),e.material.dispose();t.ring&&(t.ring.sprite.removeFromParent(),t.ring.material.dispose());for(const e of t.sparks)e.sprite.removeFromParent(),e.material.dispose()}_disposeBurst(t){t.flash.removeFromParent(),t.points.removeFromParent(),t.flash.material.dispose(),t.points.geometry&&t.points.geometry.dispose(),t.points.material.dispose()}update(t){for(let e=this.queued.length-1;e>=0;e-=1){const i=this.queued[e];i.delay-=t,i.delay<=0&&(this.queued.splice(e,1),this._spawn(i))}for(let e=this.meteors.length-1;e>=0;e-=1){const i=this.meteors[e];i.age+=t;const r=ae(i.age/i.duration,0,1),s=i.style,o=this._targetFor(i.photoId);if(!o){this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(e,1);continue}const a=1-Math.pow(1-r,2.15);this._previous.copy(i.base),this._head.lerpVectors(i.start,o,a);const l=Math.sin(Math.PI*r),c=l*Math.sin(Math.PI*r*i.waves)*i.wiggle;this._head.y+=l*i.lift+c*.18,this._head.x+=l*i.sway*i.side+c*.55*i.side,i.base.copy(this._head),r>.04?(this._direction.copy(this._head).sub(this._previous),this._direction.lengthSq()<1e-7&&this._direction.copy(i.heading)):this._direction.copy(i.heading);const h=Math.pow(1-r,.85);this._alignTrails(i,this._head,this._direction,h);for(const g of i.heads)g.sprite.position.copy(this._head).addScaledVector(this._flightUp,g.offset*h);if(i.ring&&(i.ring.sprite.position.copy(this._head),i.ring.material.rotation+=i.ring.spec.spin*t),i.sparks.length>0)for(const g of i.sparks)g.sprite.position.copy(this._head).addScaledVector(this._flightDir,-g.back*h).addScaledVector(this._flightUp,g.lateral*h);const u=r>.94?1-(r-.94)/.06:1,d=ae(r/.14,0,1)*u;for(const g of i.heads)g.material.opacity=d*s.headOpacity,g.sprite.scale.setScalar(g.scale*(.8+(1-a)*.35));for(const g of i.trails)g.material.opacity=d*g.opacity;i.ring&&(i.ring.material.opacity=d*i.ring.spec.opacity,i.ring.sprite.scale.setScalar(i.ring.spec.scale*(.94+.08*Math.sin(i.age*5.2))));for(const g of i.sparks){const v=.62+.38*Math.sin(i.age*12+g.phase);g.material.opacity=d*s.sparks.opacity*v,g.sprite.scale.setScalar(g.size*(.8+.25*v))}r>=1&&(this._burst(o,s),this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(e,1))}for(let e=this.bursts.length-1;e>=0;e-=1){const i=this.bursts[e];i.age+=t,i.flashAge+=t;const r=i.points.geometry.attributes.position,s=r.array;for(let l=0;l<i.velocities.length;l+=1){const c=i.velocities[l];c.y-=i.gravity*t,s[l*3]+=c.x*t,s[l*3+1]+=c.y*t,s[l*3+2]+=c.z*t}r.needsUpdate=!0;const o=ae(i.age/i.life,0,1);i.points.material.opacity=.95*Math.pow(1-o,1.5);const a=ae(i.flashAge/i.flashLife,0,1);i.flash.scale.setScalar(i.flashScale*(1+4.8*(1-Math.pow(1-a,2)))),i.flash.material.opacity=.95*Math.pow(1-a,1.8),o>=1&&a>=1&&(this._disposeBurst(i),this.bursts.splice(e,1))}}}const fy=`
  varying vec3 vDir;
  void main() {
    // World-space direction so the whole sky dome (including the Milky Way
    // band painted in the fragment shader) drifts with the slow celestial turn.
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vDir = normalize(worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,dy=`
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uGlow;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p *= 2.03;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);

    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.36, h));
    col = mix(col, uTop, smoothstep(0.25, 0.92, h));

    // Faint violet airglow just above the snow line.
    float low = exp(-h * 7.0);
    col += uGlow * low * 0.22;

    // Slow, thin high clouds.
    float angle = atan(d.z, d.x);
    vec2 uv = vec2(angle / 6.2831853, d.y);
    float cloud = fbm(vec2(uv.x * 4.4 + uTime * 0.004, uv.y * 6.0 + uv.x * 2.2 + uTime * 0.0013));
    float wisps = smoothstep(0.5, 0.88, cloud);
    col += mix(vec3(0.05, 0.075, 0.14), vec3(0.10, 0.105, 0.18), smoothstep(0.1, 0.6, h))
      * wisps * smoothstep(0.12, 0.7, h) * 0.5;

    // The Milky Way: a soft galactic band with star clouds and dark dust rifts.
    float lat = dot(d, normalize(vec3(0.52, 0.62, 0.58)));
    float band = exp(-lat * lat / 0.024);
    float core = exp(-lat * lat / 0.005);
    vec2 muv = vec2(angle / 6.2831853 * 2.0, h * 2.2);
    float mCloud = fbm(muv * vec2(2.4, 3.1) + vec2(1.7, 4.1));
    float mDetail = fbm(muv * 7.0 + vec2(5.2, 1.3));
    float mDust = fbm(muv * vec2(4.8, 6.0) + vec2(8.0, 2.2));
    float lane = smoothstep(0.46, 0.7, mDust);
    vec3 milkColor = mix(
      vec3(0.08, 0.12, 0.22),
      vec3(0.30, 0.29, 0.39),
      clamp(mCloud * 0.7 + mDetail * 0.3, 0.0, 1.0)
    );
    col += milkColor * band * (0.55 + 0.45 * core) * (0.28 + 0.55 * mCloud)
      * (1.0 - 0.42 * lane) * smoothstep(0.02, 0.3, h);
    col *= 1.0 - 0.25 * exp(-lat * lat / 0.012) * lane * smoothstep(0.02, 0.28, h);

    // Slightly darker below the horizon so the snow reads as the foreground.
    col *= mix(0.55, 1.0, smoothstep(-0.22, 0.015, d.y));

    gl_FragColor = vec4(col, 1.0);
  }
`,Eu=`
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 color;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float speed = 0.6 + fract(aPhase * 7.31) * 2.4;
    float twinkle = 0.58 + 0.42 * sin(uTime * speed + aPhase * 6.2831853);
    gl_PointSize = aSize * uPixelRatio * (76.0 / max(24.0, -mv.z)) * (0.82 + 0.3 * twinkle);
    gl_Position = projectionMatrix * mv;
    vColor = color;
    vAlpha = 0.45 + 0.55 * twinkle;
  }
`,py=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    float core = smoothstep(1.0, 0.0, d);
    float alpha = pow(core, 2.6) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`,my=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(p) * 2.0;
    float core = smoothstep(0.56, 0.0, d);
    float glow = smoothstep(1.0, 0.0, d) * 0.2;
    float cross = smoothstep(0.12, 0.0, q.x) * smoothstep(1.0, 0.08, q.y)
                + smoothstep(0.12, 0.0, q.y) * smoothstep(1.0, 0.08, q.x);
    float alpha = clamp(pow(core, 2.2) + cross * 0.58 + glow, 0.0, 1.0) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`,gy=`
  uniform float uTime;
  uniform float uSeed;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float wave = sin(p.x * 0.115 + uTime * 0.17 + uSeed * 1.3) * 1.5
               + sin(p.x * 0.047 - uTime * 0.11 + uSeed * 2.1) * 1.25;
    p.y += wave * (0.35 + uv.y * 0.65);
    p.z += sin(p.x * 0.08 + uTime * 0.13 + uSeed) * 1.4;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,vy=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSeed;
  uniform float uOpacity;
  void main() {
    float v = vUv.y;
    float edgeFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float curtain = smoothstep(0.0, 0.2, v) * smoothstep(1.0, 0.42, v);
    float rayA = 0.5 + 0.5 * sin(vUv.x * 118.0 + sin(v * 8.0 + uTime * 0.26 + uSeed) * 2.4);
    float rayB = 0.5 + 0.5 * sin(vUv.x * 43.0 - uTime * 0.12 + uSeed * 3.0);
    float rays = mix(rayA, rayB, 0.45);
    vec3 col = mix(vec3(0.08, 0.88, 0.6), vec3(0.2, 0.52, 1.0), smoothstep(0.08, 0.58, v));
    col = mix(col, vec3(0.64, 0.28, 0.95), smoothstep(0.52, 1.0, v));
    float alpha = edgeFade * curtain * (0.35 + 0.65 * rays) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`,_y=`
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y = mod(position.y - uTime * aSpeed, 19.0) + 0.15;
    p.x += sin(uTime * 0.32 + aPhase * 6.2831853) * 0.65;
    p.z += cos(uTime * 0.24 + aPhase * 4.1) * 0.35;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float size = aSize * uViewScale * (1.0 + aPhase * 0.35) / max(1.0, -mv.z);
    gl_PointSize = clamp(size, 1.2, 18.0 * uViewScale / 1100.0);
    gl_Position = projectionMatrix * mv;
    vAlpha = 0.55 + 0.45 * sin(uTime * 0.6 + aPhase * 8.0);
  }
`,xy=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * uOpacity * (0.65 + 0.35 * vAlpha);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), alpha);
  }
`,My=`
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y = mod(position.y + uTime * aSpeed, 8.5) + 0.8;
    p.x += sin(uTime * 0.38 + aPhase * 6.2831853) * 1.0;
    p.z += cos(uTime * 0.3 + aPhase * 5.3) * 0.75;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.6 + aPhase * 9.0);
    vAlpha = 0.18 + 0.7 * twinkle;
    gl_PointSize = aSize * uViewScale * (0.8 + twinkle * 0.6) / max(1.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,yy=`
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = pow(smoothstep(1.0, 0.0, d), 2.4) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42), alpha);
  }
`;function Va(n,t,{radiusMin:e,radiusMax:i,milkyWay:r=!1,bright:s=!1}={}){const o=new Float32Array(n*3),a=new Float32Array(n*3),l=new Float32Array(n),c=new Float32Array(n),h=[[.78,.87,1],[1,.97,.9],[1,.86,.68],[.72,.82,1],[1,.78,.86],[.66,.95,.94]],u=new D(.52,.62,.58).normalize(),f=new D(1,0,0).projectOnPlane(u).normalize(),d=new D().crossVectors(u,f).normalize();for(let v=0;v<n;v+=1){let m,p,T;if(r){const L=t()*Gt,I=(t()+t()+t()-1.5)*.16,E=new D().addScaledVector(f,Math.cos(L)).addScaledVector(d,Math.sin(L)).addScaledVector(u,I).normalize();E.y<.03&&(E.y=Math.abs(E.y)+.03),E.normalize(),m=E.x,p=E.y,T=E.z}else{const L=t()*Gt,I=t()*1.05-.05,E=Math.asin(Math.max(-1,Math.min(1,I))),y=Math.cos(E);m=Math.cos(L)*y,p=Math.sin(E),T=Math.sin(L)*y}const S=e+t()*(i-e);o[v*3]=m*S,o[v*3+1]=p*S,o[v*3+2]=T*S;const x=h[Math.floor(t()*h.length)],P=t();a[v*3]=x[0]*(.8+P*.2),a[v*3+1]=x[1],a[v*3+2]=x[2];const R=t();s?l[v]=5.5+t()*6.5:r?l[v]=.7+R*1.1:l[v]=.8+Math.pow(R,2.8)*2.4,c[v]=t()}const g=new be;return g.setAttribute("position",new ue(o,3)),g.setAttribute("color",new ue(a,3)),g.setAttribute("aSize",new ue(l,1)),g.setAttribute("aPhase",new ue(c,1)),g}function _o(n,t,e){const i=new Float32Array(n*3),r=new Float32Array(n*3),s=new Float32Array(n),o=new Float32Array(n),a=[[.8,.88,1],[1,.96,.86],[1,.84,.62],[.68,.82,1],[.95,.75,.88],[.66,.95,.9],[.82,.72,1]];for(let c=0;c<n;c+=1){let h,u,f,d;if(e==="ground")h=(t()*2-1)*13,f=-8+t()*19,u=.055+t()*.08,d=.5+Math.pow(t(),2.2)*1.2;else if(e==="swirl-a"){const m=t()*Gt,p=4.8+t()*4.8;h=Math.cos(m)*p,f=Math.sin(m)*p,u=5.7+(t()*2-1)*1+Math.sin(m*3+.8)*.5,d=.45+Math.pow(t(),2)*1.25}else if(e==="swirl-b"){const m=t()*Gt,p=5.4+t()*5.2;h=Math.cos(m)*p,f=Math.sin(m)*p*1.05,u=7+(t()*2-1)*1.2+Math.sin(m*2+2.1)*.65,d=.4+Math.pow(t(),2.2)*1.15}else h=(t()*2-1)*13,u=.8+t()*11.8,f=-11+t()*20,d=.55+Math.pow(t(),2.4)*1.6;i[c*3]=h,i[c*3+1]=u,i[c*3+2]=f;const g=a[Math.floor(t()*a.length)],v=e==="ground"?.86:1;r[c*3]=g[0]*v,r[c*3+1]=g[1]*v,r[c*3+2]=g[2]*v,s[c]=d,o[c]=t()}const l=new be;return l.setAttribute("position",new ue(i,3)),l.setAttribute("color",new ue(r,3)),l.setAttribute("aSize",new ue(s,1)),l.setAttribute("aPhase",new ue(o,1)),l}function Tu(n,t,e=0){const i=new ke(70,14,96,12),r=new ve({vertexShader:gy,fragmentShader:vy,uniforms:{uTime:{value:0},uSeed:{value:n},uOpacity:{value:t}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,side:qe,fog:!1}),s=new jt(i,r);return s.renderOrder=-700+e,s.frustumCulled=!1,s}function Sy(n){const t=new $e({map:n,color:16777215,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1,toneMapped:!0}),e=new ke(11,.62),i=new jt(e,t);return i.renderOrder=-650,i.frustumCulled=!1,i}function wy(n){const t=new Le;t.name="environment",n.add(t);const e=Dc(1592639710),i=new Le;i.name="celestial-drift",t.add(i);const r=new Gr(120,48,32),s=new ve({vertexShader:fy,fragmentShader:dy,uniforms:{uTime:{value:0},uTop:{value:new zt("#02040f")},uMid:{value:new zt("#07142c")},uHorizon:{value:new zt("#1d2f4c")},uGlow:{value:new zt("#594878")}},side:Ye,depthWrite:!1,fog:!1}),o=new jt(r,s);o.renderOrder=-1e3,o.frustumCulled=!1,i.add(o);const a=new ve({vertexShader:Eu,fragmentShader:py,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),l=new ve({vertexShader:Eu,fragmentShader:my,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),c=Va(3600,e,{radiusMin:62,radiusMax:82}),h=new nn(c,a);h.renderOrder=-900,h.frustumCulled=!1,i.add(h);const u=Va(2200,e,{radiusMin:66,radiusMax:84,milkyWay:!0}),f=new nn(u,a);f.renderOrder=-895,f.frustumCulled=!1,i.add(f);const d=Va(64,e,{radiusMin:60,radiusMax:78,bright:!0}),g=new nn(d,l);g.renderOrder=-890,g.frustumCulled=!1,i.add(g);const v=new nn(_o(780,e,"near"),a);v.renderOrder=-880,v.frustumCulled=!1,t.add(v);const m=new nn(_o(560,e,"ground"),a);m.renderOrder=25,m.frustumCulled=!1,t.add(m);const p=new Le;p.name="galaxy-swirl";const T=new nn(_o(420,e,"swirl-a"),a);T.rotation.set(.36,0,.14),T.frustumCulled=!1;const S=new nn(_o(380,e,"swirl-b"),a);S.rotation.set(-.26,.4,-.18),S.frustumCulled=!1,p.add(T,S),t.add(p);const x=SM(512),P=new Je({map:x,color:16777215,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),R=new sn(P);R.position.set(.5,6.3,-19),R.scale.set(30,21,1),R.renderOrder=-985,i.add(R);const L=Tu(1.7,.13,0);L.position.set(-5,18,-52),t.add(L);const I=Tu(4.2,.075,6);I.position.set(11,22,-66),I.scale.set(1.25,1.2,1),I.rotation.z=-.06,t.add(I);const E=new d0,y=E.load("./textures/milkyway-eso.jpg",void 0,void 0,()=>{});y.colorSpace=Pe,y.anisotropy=4;const U=new jt(new ke(148,74),new $e({map:y,color:"#a9beff",transparent:!0,opacity:.42,depthWrite:!1,depthTest:!0,blending:ie,fog:!1,toneMapped:!1}));U.position.set(0,19,-88),U.renderOrder=-996,U.frustumCulled=!1,t.add(U);const B=E.load("./textures/aurora-fjord.png",void 0,void 0,()=>{});B.colorSpace=Pe,B.anisotropy=4;const k=new jt(new ke(120,33),new $e({map:B,color:"#b4caff",transparent:!0,opacity:.48,depthWrite:!1,depthTest:!0,blending:ie,fog:!1,toneMapped:!1}));k.position.set(0,8.6,-70),k.renderOrder=-984,k.frustumCulled=!1,t.add(k);const q=bM(512,128),G=new $e({map:q,color:"#b4c8e9",transparent:!0,opacity:.19,depthWrite:!1,depthTest:!0,fog:!1,blending:Fi}),X=G.clone();X.color.set("#a8c0e6"),X.opacity=.13;const Q=new jt(new ke(96,10),G);Q.position.set(0,2.1,-35),Q.renderOrder=-812,t.add(Q);const V=new jt(new ke(64,5.6),X);V.position.set(0,1,-24),V.renderOrder=-806,t.add(V);const it=Zf(),gt=[0,1].map(Tt=>{const w=Sy(it);return w.visible=!1,t.add(w),{mesh:w,startAt:2.5+Tt*6+e()*3,duration:1+e()*.45,nextDelay:6+e()*7,active:!1,origin:new D,direction:new D}}),vt=_M(),At=1500,Pt=new Float32Array(At*3),kt=new Float32Array(At),Ct=new Float32Array(At),J=new Float32Array(At);for(let Tt=0;Tt<At;Tt+=1)Pt[Tt*3]=(e()*2-1)*20,Pt[Tt*3+1]=e()*19,Pt[Tt*3+2]=-14+e()*25,kt[Tt]=.024+Math.pow(e(),1.7)*.055,Ct[Tt]=.6+e()*1.25,J[Tt]=e();const K=new be;K.setAttribute("position",new ue(Pt,3)),K.setAttribute("aSize",new ue(kt,1)),K.setAttribute("aSpeed",new ue(Ct,1)),K.setAttribute("aPhase",new ue(J,1));const ft=new ve({vertexShader:_y,fragmentShader:xy,uniforms:{uTime:{value:0},uViewScale:{value:1200},uOpacity:{value:.88},uMap:{value:vt}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),Rt=new nn(K,ft);Rt.renderOrder=30,Rt.frustumCulled=!1,t.add(Rt);const St=170,nt=new Float32Array(St*3),Mt=new Float32Array(St),C=new Float32Array(St),H=new Float32Array(St);for(let Tt=0;Tt<St;Tt+=1){const w=e()*Gt,_=.8+e()*4.6;nt[Tt*3]=Math.cos(w)*_,nt[Tt*3+1]=e()*8.5,nt[Tt*3+2]=Math.sin(w)*_,Mt[Tt]=.025+e()*.045,C[Tt]=.07+e()*.2,H[Tt]=e()}const W=new be;W.setAttribute("position",new ue(nt,3)),W.setAttribute("aSize",new ue(Mt,1)),W.setAttribute("aSpeed",new ue(C,1)),W.setAttribute("aPhase",new ue(H,1));const tt=new ve({vertexShader:My,fragmentShader:yy,uniforms:{uTime:{value:0},uViewScale:{value:1200}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,fog:!1}),et=new nn(W,tt);et.renderOrder=20,et.frustumCulled=!1,t.add(et);const dt=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1;function at(Tt,w){s.uniforms.uTime.value=w,a.uniforms.uTime.value=w,l.uniforms.uTime.value=w,L.material.uniforms.uTime.value=w,I.material.uniforms.uTime.value=w,ft.uniforms.uTime.value=w,tt.uniforms.uTime.value=w,L.position.x=-5+Math.sin(w*.035)*2.2,I.position.x=11+Math.sin(w*.027+1.8)*2.4,L.material.uniforms.uOpacity.value=.125+Math.sin(w*.11+.4)*.018,I.material.uniforms.uOpacity.value=.07+Math.sin(w*.09+1.7)*.012,i.rotation.y=w*(dt?3e-4:.0022),v.rotation.y=-w*(dt?15e-5:.001),v.position.x=Math.sin(w*.033)*.55,R.position.x=.5+Math.sin(w*.024)*1.5,P.rotation=Math.sin(w*.02)*.1,p.rotation.y=w*.022,P.opacity=.34+Math.sin(w*.21)*.04,Q.position.x=Math.sin(w*.021)*1.8,V.position.x=Math.sin(w*.028+1.4)*1.3,G.opacity=.19+Math.sin(w*.13)*.018,X.opacity=.13+Math.sin(w*.17+1.1)*.014;for(const _ of gt){if(!_.active){if(w>=_.startAt){_.active=!0,_.startedAt=w,_.mesh.visible=!0;const Dt=e()>.3,mt=Dt?-15-e()*5:17+e()*5,Ut=10+e()*9;_.origin.set(mt,Ut,-46-e()*8);const Nt=Dt?1:-1;_.direction.set(Nt,-(.34+e()*.35),0).normalize(),_.mesh.rotation.z=Math.atan2(_.direction.y,_.direction.x)}continue}const Z=(w-_.startedAt)/_.duration;if(Z>=1){_.active=!1,_.mesh.visible=!1,_.startAt=w+_.nextDelay+e()*6;continue}const st=17+(_.duration-1)*16;_.mesh.position.copy(_.origin).addScaledVector(_.direction,st*Z);const j=Math.sin(Math.PI*Math.min(1,Math.max(0,Z)));_.mesh.material.opacity=Math.pow(j,1.2)*.95}}function _t(Tt,w,_){const z=Tt/(2*Math.tan(vc.degToRad(w)/2));ft.uniforms.uViewScale.value=z*_,tt.uniforms.uViewScale.value=z*_,a.uniforms.uPixelRatio.value=_,l.uniforms.uPixelRatio.value=_}function $t(Tt){const w=Math.max(0,Math.min(3,Math.round(Tt)));K.setDrawRange(0,w>=3?220:w===2?520:w===1?1e3:At),W.setDrawRange(0,w>=3?40:w===2?80:w===1?130:St),v.visible=w<2,m.visible=w<2,p.visible=w<2,I.visible=w<2,U.material.opacity=w===0?.42:w===1?.36:.3,k.material.opacity=w===0?.48:w===1?.44:.4}return{root:t,update:at,setViewport:_t,setQuality:$t}}function by(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=Math.PI*2,i=t.createRadialGradient(258,466,10,258,466,195);i.addColorStop(0,"rgba(2, 5, 15, 0.52)"),i.addColorStop(.55,"rgba(2, 5, 15, 0.22)"),i.addColorStop(1,"rgba(2, 5, 15, 0)"),t.fillStyle=i,t.beginPath(),t.ellipse(258,466,198,30,0,0,e),t.fill();const r=t.createLinearGradient(80,150,390,470);r.addColorStop(0,"#73543b"),r.addColorStop(.35,"#39261f"),r.addColorStop(.75,"#20161b"),r.addColorStop(1,"#11121b"),t.fillStyle=r,t.strokeStyle=r,t.lineCap="round",t.lineJoin="round";const s=t.createLinearGradient(280,185,415,330);s.addColorStop(0,"#d6b98f"),s.addColorStop(.45,"#9e6d45"),s.addColorStop(1,"rgba(44, 28, 24, 0)");const o=(l,c,h,u,f)=>{t.strokeStyle=r,t.lineWidth=f,t.beginPath(),t.moveTo(l,c),t.quadraticCurveTo((l+h)/2-5,(c+u)/2,h,u),t.stroke(),t.fillStyle="#1b1419",t.beginPath(),t.ellipse(h+3,u+2,f*.62,f*.38,.12,0,e),t.fill()};o(172,340,148,452,17),o(205,350,204,458,15),o(286,345,297,457,16),o(260,350,266,460,14),t.fillStyle=r,t.strokeStyle=r,t.beginPath(),t.ellipse(226,312,109,55,-.08,0,e),t.fill(),t.beginPath(),t.ellipse(130,300,17,12,-.45,0,e),t.fill(),t.beginPath(),t.moveTo(292,285),t.quadraticCurveTo(318,230,352,205),t.quadraticCurveTo(374,187,395,208),t.quadraticCurveTo(408,238,390,276),t.quadraticCurveTo(370,308,334,343),t.quadraticCurveTo(306,352,279,341),t.closePath(),t.fill(),t.save(),t.globalAlpha=.38,t.strokeStyle=s,t.lineWidth=4,t.beginPath(),t.moveTo(294,284),t.quadraticCurveTo(318,230,352,205),t.stroke(),t.restore(),t.fillStyle=r,t.strokeStyle=r,t.beginPath(),t.ellipse(384,219,44,29,.34,0,e),t.fill(),t.beginPath(),t.ellipse(419,242,29,18,.3,0,e),t.fill(),t.beginPath(),t.moveTo(349,204),t.quadraticCurveTo(332,172,324,160),t.quadraticCurveTo(348,170,371,195),t.closePath(),t.fill(),t.fillStyle="rgba(255, 225, 170, 0.92)",t.beginPath(),t.ellipse(386,213,3.2,2.7,.3,0,e),t.fill(),t.fillStyle="#140e12",t.beginPath(),t.ellipse(443,245,5.2,4.1,.2,0,e),t.fill(),t.strokeStyle="#cbb28b",t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(255, 210, 140, 0.25)",t.shadowBlur=7;const a=(l,c)=>{t.lineWidth=c[0],t.beginPath(),t.moveTo(l[0][0],l[0][1]);for(let h=1;h<l.length;h+=1){const[u,f]=l[h-1],[d,g]=l[h];t.quadraticCurveTo(u+(d-u)*.45-4,f+(g-f)*.45,d,g),c[h]&&h<l.length-1&&(t.lineWidth=c[h],t.stroke(),t.beginPath(),t.moveTo(d,g))}t.stroke()};return a([[365,197],[340,158],[322,118],[310,82]],[9,8,6,4]),a([[345,166],[326,158],[303,148],[289,137]],[7,6,4,2]),a([[333,146],[348,122],[354,103]],[6,4,2]),a([[321,120],[300,106],[289,92]],[5,4,2]),t.strokeStyle="#b59b7d",a([[389,196],[397,156],[412,116],[430,83]],[8,7,5,3]),a([[397,161],[418,146],[438,131]],[6,4,2]),a([[410,122],[396,101],[389,82]],[5,4,2]),a([[423,106],[444,100],[457,88]],[4,3,1.8]),t.shadowBlur=0,t.strokeStyle="#8f2835",t.lineWidth=8,t.beginPath(),t.moveTo(326,253),t.quadraticCurveTo(354,279,381,283),t.stroke(),t.fillStyle="#f4cc7a",t.beginPath(),t.arc(354,274,9.5,0,e),t.fill(),t.fillStyle="#9a6b2e",t.beginPath(),t.arc(354,274,2.2,0,e),t.fill(),n}function Au({x:n=0,y:t=0,z:e=0,scale:i=1,flip:r=!1}){const s=by(),o=new ko(s);o.colorSpace=Pe,o.anisotropy=4;const a=new $e({map:o,transparent:!0,alphaTest:.12,depthWrite:!1,fog:!1,toneMapped:!0,side:qe}),l=new jt(new ke(3.05,3.05),a);return l.position.set(n,t+1.42*i,e),l.scale.set(i*(r?-1:1),i,1),l.rotation.y=r?.12:-.1,l.renderOrder=4,l.name="reindeer",l}function Ey(n){const t=Au({x:-4.95,y:0,z:-1.45,scale:.88,flip:!1}),e=Au({x:5.05,y:0,z:-.65,scale:.92,flip:!0});return n.add(t,e),{group:n,reindeer:[t,e]}}const Do=4,Fc=6,Kf=10,wr=Kf*Fc;function Ds(n,t){const e=new Array(t).fill(0);for(const i of n)Number.isInteger(i.station)&&i.station>=0&&i.station<t&&(e[i.station]+=1);return e}function jf(n,t){if(n.length>=wr)return null;const e=Ds(n,t);let i=-1,r=1/0;for(let s=0;s<t;s+=1)e[s]<Fc&&e[s]<r&&(i=s,r=e[s]);return i!==-1?{station:i,stationCount:t}:t<Kf?{station:t,stationCount:t+1}:null}function Ty(n){return!!n&&Number.isFinite(n.angle)&&Number.isFinite(n.y)}function Qf(n,t){if(!Number.isFinite(n)||!Number.isInteger(t)||t<=0)return 0;const e=Gt/t;return(Math.round(n/e)%t+t)%t}function td(n,t,e){if(Ty(n.placement))return{photo:{...n,station:Qf(n.placement.angle,e),placement:{angle:n.placement.angle,y:n.placement.y}},stationCount:e};const i=Ds(t,e),r=n.station;if(Number.isInteger(r)&&r>=0&&r<e&&i[r]<Fc)return{photo:{...n,station:r},stationCount:e};const s=jf(t,e);return s?{photo:{...n,station:s.station},stationCount:s.stationCount}:null}function ed(n,t){let e=t;for(;e>Do&&!n.some(r=>r.station===e-1);)e-=1;return e}function nd(n,t,e){if(n.length===0)return-1;const i=Ds(n,t),r=Number.isInteger(e)?e:0;for(let s=0;s<t;s+=1){const o=((r+s)%t+t)%t;if(i[o]>0)return o}return-1}function Ay(n,t,e){if(!Number.isFinite(n)||!Array.isArray(t)||t.length===0||!e)return n;const i=1e-5;let r=null;for(const s of t){if(!Number.isFinite(s))continue;const a=((-s-n)%Gt+Gt)%Gt;if(a<=i)continue;const l=e>0?a-Gt:a;(r===null||(e>0?l>r:l<r))&&(r=l)}return r===null?n:n+r}function Cy(n,t){if(!Number.isFinite(n)||!Array.isArray(t))return n;let e=n,i=1/0;for(const r of t){if(!Number.isFinite(r))continue;let o=((-r-n)%Gt+Gt)%Gt;o>Math.PI&&(o-=Gt),Math.abs(o)<i&&(i=Math.abs(o),e=n+o)}return e}function Ry(n,t,e){const i=[];if(Array.isArray(n))for(const s of n)Number.isFinite(s)&&i.push(s);const r=t instanceof Set?t:new Set(t||[]);if(Number.isInteger(e)&&e>0)for(let s=0;s<e;s+=1)r.has(s)||i.push(s/e*Gt);return i}const Py=.72,Ly=4,Cu=2.2,Iy=.6;function Ru(n,t){return Math.hypot(n.x-t.x,n.y-t.y)}class Dy{constructor(t,{onStationChange:e,onPhotoClick:i,onPhotoMove:r,onZoomChange:s}={}){this.container=t,this.onStationChange=e||(()=>{}),this.onPhotoClick=i||(()=>{}),this.onPhotoMove=r||(()=>{}),this.onZoomChange=s||(()=>{}),this.stationCount=8,this.stationIndex=0,this.targetRotation=0,this.currentRotation=0,this.receivingUntil=0,this.receivingPhotoId=null,this.targetScale=1,this.currentScale=1,this.panTargetY=0,this.currentPanY=0,this.baseWorldHeight=11.6,this.rotationDirty=!1,this.lastRotationInput=0,this.inputEnabled=!1,this.width=1,this.height=1,this.pixelRatio=1,this.quality=0,this.treeShowActive=!1,this._lastDrawAt=0,this.time=0,this.reducedMotion=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1,this.pointers=new Map,this.drag=null,this.pinch=null,this.raycaster=new M0,this.pointerNdc=new ot,this._pickPosition=new D,this._pickNormal=new D,this._pickToCamera=new D,this._pickProjected=new D,this._pickQuaternion=new kr,this.renderer=new iM({antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor("#030613",1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ju,this.renderer.toneMapping=cc,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Pe,this.renderer.domElement.id="scene-canvas",this.renderer.domElement.setAttribute("aria-label","星夜圣诞树三维场景"),this.renderer.domElement.setAttribute("role","img"),this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new Em,this.scene.fog=new yc("#030816",.012),this.camera=new rn(40,1,.1,300),this.cameraTarget=new D(0,4.55,0),this.baseCameraPosition=new D(0,5.35,15),this.baseCameraTargetY=4.55,this.camera.position.copy(this.baseCameraPosition),this.camera.lookAt(this.cameraTarget),this.hemisphereLight=new p0("#93b9ff","#1a1630",.5),this.scene.add(this.hemisphereLight);const o=new v0("#b9d1ff",1.32);this.keyLight=o,o.position.set(-8,17,11),o.target.position.set(0,3.2,0),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-9,o.shadow.camera.right=9,o.shadow.camera.top=11,o.shadow.camera.bottom=-4,o.shadow.camera.near=1,o.shadow.camera.far=45,o.shadow.bias=-5e-4,o.shadow.normalBias=.025,this.scene.add(o),this.scene.add(o.target),this.environment=wy(this.scene);const a=wM(1024,512),l=new zl(this.renderer);this.scene.environment=l.fromEquirectangular(a).texture,this.scene.environmentIntensity=.72,l.dispose(),a.dispose();const c=xM(512);c.wrapS=Qn,c.wrapT=Qn,c.repeat.set(9,9),c.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const h=MM(512);h.wrapS=Qn,h.wrapT=Qn,h.repeat.set(9,9),h.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const u=new Ur({color:"#eef4ff",map:c,normalMap:h,normalScale:new ot(.22,.22),roughness:.86,metalness:0}),f=new jt(new Ho(95,72),u);f.rotation.x=-Math.PI/2,f.position.y=0,f.receiveShadow=!0,this.scene.add(f);const d=h.clone();d.needsUpdate=!0,d.repeat.set(2,1);const g=new Ur({color:"#d3e0f5",normalMap:d,normalScale:new ot(.18,.18),roughness:.86,metalness:0}),v=new Gr(1,24,14),m=[{position:[-5.2,-.02,.4],scale:[1.9,.26,1],rotation:.3},{position:[5.3,-.02,-.2],scale:[1.7,.22,1.05],rotation:-.2},{position:[-4.5,-.02,3.14],scale:[1.05,.16,.7],rotation:.6},{position:[4.4,-.02,2.9],scale:[1.15,.18,.68],rotation:-.4},{position:[.3,-.02,-3.7],scale:[2.4,.32,1],rotation:.1}];this.snowDrifts=[];for(const L of m){const I=new jt(v,g);I.position.set(...L.position),I.scale.set(...L.scale),I.rotation.y=L.rotation,I.receiveShadow=!0,I.castShadow=!1,this.scene.add(I),this.snowDrifts.push(I)}const p=new $e({map:mu(512),color:"#ffd29a",transparent:!0,opacity:.15,blending:ie,depthWrite:!1,depthTest:!0,fog:!1}),T=new jt(new ke(18,18),p);T.rotation.x=-Math.PI/2,T.position.y=.025,T.renderOrder=1,this.scene.add(T);const S=new $e({map:mu(512),color:"#97b9ff",transparent:!0,opacity:.085,blending:ie,depthWrite:!1,depthTest:!0,fog:!1}),x=new jt(new ke(17,12),S);x.rotation.x=-Math.PI/2,x.position.set(4.4,.027,-.6),x.renderOrder=1,this.scene.add(x),this.tree=new FM,this.scene.add(this.tree.root),this.holidayLife=Ey(this.scene),this.ornaments=new ty({parent:this.tree.rotationGroup,renderer:this.renderer}),this.meteorFX=new uy({scene:this.scene,camera:this.camera,getTarget:L=>this.getPhotoStarWorldPosition(L),onImpact:L=>this.ornaments.release(L)}),this.placementSurface=this._buildPlacementSurface();const P=new _n(1,1,{type:Nn,samples:4});this.composer=new cM(this.renderer,P),this.composer.addPass(new hM(this.scene,this.camera)),this.bloomPass=new Nr(new ot(1,1),.5,.64,.82),this.composer.addPass(this.bloomPass),this.composer.addPass(new fM),this._onPointerDown=this.handlePointerDown.bind(this),this._onPointerMove=this.handlePointerMove.bind(this),this._onPointerUp=this.handlePointerUp.bind(this),this._onPointerCancel=this.handlePointerCancel.bind(this),this._onWheel=this.handleWheel.bind(this),this._onResize=this.resize.bind(this);const R=this.renderer.domElement;R.addEventListener("pointerdown",this._onPointerDown),R.addEventListener("pointermove",this._onPointerMove),R.addEventListener("pointerup",this._onPointerUp),R.addEventListener("pointercancel",this._onPointerCancel),R.addEventListener("contextmenu",L=>L.preventDefault()),R.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("resize",this._onResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.resize(),this._syncStation(!0)}applyPhotos(t,e){this.stationCount=Math.max(1,e),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex),this._syncStation(!0)}movePhotoCard(t){this.ornaments.setCardPlacement(t,this.stationCount)}syncPhotoCards(t,e){this.stationCount=Math.max(1,e),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex)}getStationIndex(){const t=Gt/this.stationCount;return On(Math.round(-this.targetRotation/t),this.stationCount)}_syncStation(t=!1){const e=this.getStationIndex();(t||e!==this.stationIndex)&&(this.stationIndex=e,this.ornaments.setActiveStation(e),this.onStationChange(e,this.stationCount))}goToStation(t,{immediate:e=!1}={}){this._cancelReceiving();const i=On(Math.round(t),this.stationCount),r=Gt/this.stationCount,s=-i*r,o=s+Gt*Math.round((this.currentRotation-s)/Gt);this.targetRotation=o,e&&(this.currentRotation=o),this.rotationDirty=!1,this._syncStation(!0)}stepStation(t){this.goToStation(this.getStationIndex()+t)}getPhotoAngles(){const t=[];for(const e of this.ornaments.cards.values()){if(e.hold||e.targetReveal<=.5)continue;const i=e.target?.angle;Number.isFinite(i)&&t.push(i)}return t}getRotationStops(){const t=new Set;for(const e of this.ornaments.cards.values())Number.isInteger(e.station)&&t.add(e.station);return Ry(this.getPhotoAngles(),t,this.stationCount)}_photoAtRotation(t){let e=null,i=1e-5;for(const r of this.ornaments.cards.values()){if(r.hold||r.targetReveal<=.5)continue;const s=r.target?.angle;if(!Number.isFinite(s))continue;let o=((-s-t)%Gt+Gt)%Gt;o>Math.PI&&(o-=Gt),Math.abs(o)<i&&(i=Math.abs(o),e=r)}return e}_activatePhotoAtRotation(t){const e=this._photoAtRotation(t);if(!e){this._syncStation(!0);return}this.stationIndex=e.station,this.ornaments.setActiveStation(e.station),this.onStationChange(e.station,this.stationCount)}stepPhoto(t){this._cancelReceiving();const e=this.getRotationStops();if(e.length===0)return!1;const i=Ay(this.targetRotation,e,t);return!Number.isFinite(i)||Math.abs(i-this.targetRotation)<1e-7?!1:(this.targetRotation=i,this.rotationDirty=!1,this.lastRotationInput=performance.now(),this._activatePhotoAtRotation(i),!0)}snapToNearestStop(){this._cancelReceiving();const t=this.getRotationStops();if(t.length===0){this.goToStation(this.getStationIndex());return}this.targetRotation=Cy(this.targetRotation,t),this.rotationDirty=!1,this._activatePhotoAtRotation(this.targetRotation)}rotateBy(t){!Number.isFinite(t)||t===0||(this._cancelReceiving(),this.targetRotation+=t,this.rotationDirty=!1,this._syncStation())}beginReceiveRotation(t,{duration:e=1.9}={}){const r=this.ornaments.getCardForPhoto(t)?.target?.angle;if(!Number.isFinite(r))return!1;const s=-r,o=s+Gt*Math.round((this.currentRotation-s)/Gt);return this.targetRotation=o,this.rotationDirty=!1,this.receivingPhotoId=t,this.receivingUntil=performance.now()+e*1e3,this.reducedMotion&&(this.currentRotation=o,this.receivingUntil=0),this._activatePhotoAtRotation(o),!0}_cancelReceiving(){this.receivingUntil=0,this.receivingPhotoId=null}getPhotoStarWorldPosition(t){const e=this.ornaments.getCardForPhoto(t);return e?(this._photoTarget||(this._photoTarget=new D),e.mesh.getWorldPosition(this._photoTarget),this._photoTarget):null}_buildPlacementSurface(){const t=xn.worldSize/2+.24,e=[];for(let o=1.55;o<=7.401;o+=.1){const a=Math.max(.16,Sr(o)+t);e.push(new ot(a,o))}const i=new Tc(e,72),r=new $e({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1,side:qe}),s=new jt(i,r);return s.name="photo-placement-surface",s.position.y=this.tree.root.position.y,s.renderOrder=-1,this.scene.add(s),s}placementAt(t,e){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((e-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.raycaster.intersectObject(this.placementSurface,!1);if(r.length===0)return null;const s=r[0].point,o=this.tree.root;let a=Math.atan2(s.x-o.position.x,s.z-o.position.z)-this.currentRotation;a=On(a,Gt);const l=s.y-o.position.y;return{angle:a,y:l}}pickCenteredPhoto({currentId:t=null,hysteresis:e=.75,facingMin:i=.3}={}){const r=[];for(const o of this.ornaments.cards.values())o.hold||!o.group.visible||o.reveal<.35||(o.mesh.updateWorldMatrix(!0,!1),o.mesh.getWorldPosition(this._pickPosition),o.mesh.getWorldQuaternion(this._pickQuaternion),this._pickNormal.set(0,0,1).applyQuaternion(this._pickQuaternion),this._pickToCamera.copy(this.camera.position).sub(this._pickPosition).normalize(),!(this._pickNormal.dot(this._pickToCamera)<i)&&(this._pickProjected.copy(this._pickPosition).project(this.camera),!(this._pickProjected.z<-1||this._pickProjected.z>1)&&(Math.abs(this._pickProjected.x)>.92||Math.abs(this._pickProjected.y)>.9||r.push({id:o.photoId,distanceSq:this._pickProjected.x**2+this._pickProjected.y**2}))));if(r.length===0)return null;r.sort((o,a)=>o.distanceSq-a.distanceSq);const s=r[0];if(t&&s.id!==t){const o=r.find(a=>a.id===t);if(o&&s.distanceSq>o.distanceSq*e)return t}return s.id}setSelectedPhoto(t){this.ornaments.setSelectedPhoto(t)}launchPhotoMeteors(t,{startDelay:e=.35,stagger:i=.22,side:r=-1}={}){if(typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const s=[...new Set(t)].filter(o=>this.ornaments.getCardForPhoto(o));s.forEach(o=>this.ornaments.hold(o)),s.forEach((o,a)=>{this.meteorFX.launch({photoId:o,delay:e+a*i,side:r>=0?1:-1})})}setScaleTarget(t){const e=ae(t,Py,Ly);Math.abs(e-this.targetScale)<5e-4||(this.targetScale=e,this.onZoomChange(this.targetScale))}zoomBy(t){!Number.isFinite(t)||t<=0||this.setScaleTarget(this.targetScale*t)}resetZoom(){this.setScaleTarget(1),this.panTargetY=0}_visibleWorldHeight(){return this.baseWorldHeight/Math.max(.5,this.currentScale)}panByWorld(t){Number.isFinite(t)&&(this.panTargetY=ae(this.panTargetY+t,-Cu,Cu))}panByNormalized(t,e=Iy){Number.isFinite(t)&&this.panByWorld(t*this._visibleWorldHeight()*e)}panByPixels(t){!Number.isFinite(t)||this.height<=0||this.panByWorld(t/this.height*this._visibleWorldHeight())}_applyZoomCamera(){const t=Math.max(.01,this.currentScale),e=this.cameraTarget,i=this.baseCameraPosition;this.camera.position.set(e.x+(i.x-e.x)/t,e.y+(i.y-e.y)/t,e.z+(i.z-e.z)/t),this.camera.lookAt(e)}_applyAmbientCamera(t){if(this.reducedMotion||this.treeShowActive)return;const e=this.cameraTarget,i=Math.sin(t*.042)*.026,r=this.camera.position.x-e.x,s=this.camera.position.z-e.z,o=Math.cos(i),a=Math.sin(i);this.camera.position.x=e.x+r*o-s*a,this.camera.position.z=e.z+r*a+s*o,this.camera.position.y+=Math.sin(t*.034+.8)*.06,this.camera.lookAt(e)}_activePhotoFocusY(){let t=1/0,e=-1/0;for(const i of this.ornaments.cards.values()){if(i.station!==this.stationIndex)continue;const r=i.target?.y??i.current.y;r<t&&(t=r),r>e&&(e=r)}return Number.isFinite(t)?(t+e)/2:this.baseCameraTargetY}setInputEnabled(t){this.inputEnabled=!!t,this.inputEnabled||(this.pointers.clear(),this.drag=null,this.pinch=null),this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"}pickPhotoAt(t,e){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((e-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.ornaments.getInteractiveMeshes();if(r.length===0)return null;const s=this.raycaster.intersectObjects(r,!1);return s.length>0?s[0].object.userData.photoId:null}handlePointerDown(t){if(this.inputEnabled&&!(t.pointerType==="mouse"&&t.button!==0)){if(this.renderer.domElement.setPointerCapture?.(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1){const e=this.pickPhotoAt(t.clientX,t.clientY);this.drag={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,distance:0,rotated:!1,axis:null,photoId:e,photoMoved:!1,photoPlacement:null},this.pinch=null,this.renderer.domElement.style.cursor="grabbing"}else if(this.pointers.size===2){this._finishPhotoDrag(this.drag),this.drag=null;const[e,i]=[...this.pointers.values()];this.pinch={startDistance:Ru(e,i),startScale:this.targetScale}}else this.drag=null,this.pinch=null;t.preventDefault()}}handlePointerMove(t){const e=this.pointers.get(t.pointerId);if(!e){if(!this.inputEnabled)return;if(t.pointerType==="mouse"){const i=this.pickPhotoAt(t.clientX,t.clientY);this.renderer.domElement.style.cursor=i?"pointer":"grab"}return}if(e.x=t.clientX,e.y=t.clientY,this.pointers.size===2&&this.pinch){const[i,r]=[...this.pointers.values()],s=Ru(i,r);this.pinch.startDistance>0&&this.setScaleTarget(this.pinch.startScale*(s/this.pinch.startDistance));return}if(this.pointers.size===1&&this.drag&&this.drag.pointerId===t.pointerId){const i=t.clientX-this.drag.lastX,r=t.clientY-this.drag.lastY;this.drag.lastX=t.clientX,this.drag.lastY=t.clientY;const s=t.clientX-this.drag.startX,o=t.clientY-this.drag.startY;if(this.drag.distance=Math.hypot(s,o),this.drag.photoId){if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis="photo",this.drag.rotated=!0,this.drag.photoMoved=!0}const a=this.placementAt(t.clientX,t.clientY);a&&(this.drag.photoPlacement=a,this.onPhotoMove(this.drag.photoId,a,!1));return}if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis=Math.abs(s)>=Math.abs(o)?"rotate":"pan",this.drag.rotated=!0}this.drag.axis==="rotate"?this.rotateBy(i*.0068):this.panByPixels(r)}}_finishPhotoDrag(t){t&&t.photoId&&t.photoMoved&&t.photoPlacement&&this.onPhotoMove(t.photoId,t.photoPlacement,!0)}handlePointerUp(t){if(!this.pointers.has(t.pointerId))return;const e=this.drag;if(this.pointers.delete(t.pointerId),this.renderer.domElement.releasePointerCapture?.(t.pointerId),this.pointers.size===0){this._finishPhotoDrag(e),this.drag=null,this.pinch=null;const i=this.renderer.domElement;if(e&&e.pointerId===t.pointerId&&!e.rotated&&e.distance<6&&this.inputEnabled){const r=this.pickPhotoAt(t.clientX,t.clientY);r&&this.onPhotoClick(r)}i.style.cursor=this.inputEnabled?"grab":"default"}else this.drag=null,this.pinch=null}handlePointerCancel(t){this.pointers.has(t.pointerId)&&(this._finishPhotoDrag(this.drag),this.pointers.delete(t.pointerId),this.drag=null,this.pinch=null,this.pointers.size===0&&(this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"))}handleWheel(t){this.inputEnabled&&(t.preventDefault(),this.zoomBy(Math.exp(-t.deltaY*9e-4)))}update(t,e,i){const r=ae(t,0,.05);this.time=e;const s=i<this.receivingUntil;this.currentRotation=qf(this.currentRotation,this.targetRotation,s?2.9:28,r),this.tree.rotationGroup.rotation.y=this.currentRotation,this.currentScale=mn(this.currentScale,this.targetScale,14,r),this.currentPanY=mn(this.currentPanY,this.panTargetY,12,r),this.cameraTarget.set(0,this.baseCameraTargetY+this.currentPanY,0),this._applyZoomCamera(),this._applyAmbientCamera(e),this.tree.update(r,e,this.camera),this.treeShowActive&&this.tree.showComplete&&this.setTreeShowActive(!1),this.ornaments.update(r,e),this.meteorFX.update(r),this.environment.update(r,e)}_targetPixelRatio(){const e=this.width/Math.max(1,this.height)<.9?[1.25,1,.8,.65]:[1.5,1,.8,.65];return Math.max(.5,Math.min(window.devicePixelRatio||1,e[this.quality]??1.5))}_applyRenderSize(){this.pixelRatio=this._targetPixelRatio(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.environment.setViewport(this.height,this.camera.fov,this.pixelRatio),this.tree.setViewport(this.height,this.camera.fov,this.pixelRatio)}setQuality(t){const e=ae(Math.round(t),0,3);if(e===this.quality)return this.quality;this.quality=e;const i=e===0;return this.renderer.shadowMap.enabled=i,this.keyLight&&(this.keyLight.castShadow=i),this.environment.setQuality?.(e),this.tree.setQuality?.(e),this.width>0&&this.height>0&&this._applyRenderSize(),this.quality}setTreeShowActive(t){this.treeShowActive=!!t,this.ornaments.group.visible=!this.treeShowActive;for(const e of this.holidayLife?.reindeer||[])e.visible=!this.treeShowActive;for(const e of this.snowDrifts||[])e.visible=!this.treeShowActive;this.tree.setShowActive?.(this.treeShowActive)}startTreeShow(){this.tree.startShow?.(),this.setTreeShowActive(!0)}finishTreeShow(){this.tree.finishShow?.(),this.setTreeShowActive(!1)}getTreeShowProgress(){return this.tree.getShowProgress?.()??1}render(t=performance.now()){this.quality>=3&&t-this._lastDrawAt<30||(this._lastDrawAt=t,this.quality>=2?(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)):this.composer.render())}resize(){const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&e===this.height&&this.pixelRatio===this._targetPixelRatio())return;this.width=t,this.height=e;const i=t/e,r=i<.9?46:40,s=Math.tan(vc.degToRad(r)/2),o=i<.9?11.8:11.6,a=i<.9?9.2:9.8,l=o/(2*s),c=a/(2*s*Math.max(.3,i)),h=Math.max(l,c);this.baseWorldHeight=2*h*s,this.camera.fov=r,this.camera.aspect=i,this.baseCameraPosition.set(0,i<.9?5.9:5.35,h),this.baseCameraTargetY=i<.9?4.6:4.55,this.cameraTarget.set(0,this.baseCameraTargetY,0),this._applyZoomCamera(),this.camera.updateProjectionMatrix(),this._applyRenderSize()}}const id=Object.freeze({rotateSensitivity:6,zoomRate:1.3,deadZoneX:.001,deadZoneY:.001,cursorSmoothing:.93,pointerJumpThreshold:.24,homeBand:.012,resetTravel:.02,resetRearm:.12,gestureRest:.16,poseDwell:.12,horizontalTiltEnter:.4,horizontalTiltExit:.55,fingerOpen:1.15,fingerFold:.95,okPinchEnter:.22,okIndexMax:1.2,okOtherFingerEnter:1.15,okHold:.15,waveAmplitude:.035,waveReversals:1,waveWindow:1.4,motionWindow:.14,motionTravelX:.018,motionTravelY:.018}),Uy=[[6,8],[10,12],[14,16],[18,20]];function jn(n,t){return Math.hypot(n.x-t.x,n.y-t.y)}function br(n){return n&&Number.isFinite(n.x)&&Number.isFinite(n.y)}function Pu(n){return{hasHand:!1,mode:"idle",rotate:0,pan:0,zoom:1,openness:0,pointerActive:!1,resetting:!1,paused:!1,oneFinger:!1,twoFinger:!1,ok:!1,okTriggered:!1,okHeld:0,waveTriggered:!1,hadHand:n}}function Ny(n){if(!Array.isArray(n)||n.length<21)return null;const t=n[0];if(!br(t))return null;let e=0,i=0;for(const[r,s]of Uy){const o=n[r],a=n[s];if(!br(o)||!br(a))return null;const l=jn(t,o);l<1e-4||(e+=jn(t,a)/l,i+=1)}return i===0?null:e/i}function Fy(n){if(!Array.isArray(n)||n.length<21)return null;const t=n[0],e=n[6],i=n[8];if(!br(t)||!br(e)||!br(i))return null;const r=jn(t,e);return r<1e-4?null:jn(t,i)/r}class Oy{constructor(t={}){this.options={...id,...t},this.reset()}reset(){this.tracking=!1,this.cursorX=0,this.cursorY=0,this.lastX=0,this.lastY=0,this.okHoldSeconds=0,this.okLatched=!1,this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1,this.handHorizontal=!1,this.stillSeconds=0,this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,this.motionClock=0,this.motionHistory=[],this.intentX=!1,this.intentY=!1,this.zoomStillSeconds=0,this.zoomPoseType=0,this.sourceType=0}update(t,e=1/30){if(!Array.isArray(t)||t.length<21){const K=this.tracking;return this.reset(),Pu(K)}const i=Ny(t),r=Fy(t);if(i===null||r===null){const K=this.tracking;return this.reset(),Pu(K)}const s=Math.max(1/240,Math.min(.12,e));this.motionClock+=s;const o=t[0],a=jn(o,t[9]),l=a>1e-4?jn(t[4],t[8])/a:1/0,c=[[10,12],[14,16],[18,20]].map(([K,ft])=>jn(o,t[K])>1e-4?jn(o,t[ft])/jn(o,t[K]):0),h=c.filter(K=>K>this.options.okOtherFingerEnter).length,u=l<this.options.okPinchEnter&&r<this.options.okIndexMax&&h>=2;this.okHoldSeconds=u?this.okHoldSeconds+s:0,u||(this.okLatched=!1);const f=u&&this.okHoldSeconds>=this.options.okHold&&!this.okLatched;f&&(this.okLatched=!0);const d=r>this.options.fingerOpen,g=c[0]>this.options.fingerOpen,v=c[0]<this.options.fingerFold,m=c[1]<this.options.fingerFold,p=c[2]<this.options.fingerFold,T=d&&v&&m&&p,S=d&&g&&m&&p,x=r<this.options.fingerFold&&v&&m&&p,P=T?1:x?2:0;this.handHorizontal=!1;const R=t[8],L=1-(R.x+t[12].x)/2,I=[o,t[5],t[9],t[13],t[17]],E=I.reduce((K,ft)=>K+ft.y,0)/I.length,y=1-R.x,U=E,B=this._updateWave(L,S&&!u,s);if(!this.tracking)return this.tracking=!0,this.cursorX=y,this.cursorY=U,this.lastX=y,this.lastY=U,this.motionHistory=[{t:this.motionClock,x:y,y:U}],this.zoomPoseType=P,this._result({mode:u?"ok":"idle",openness:i,okNow:u,okTriggered:f,oneFinger:T,twoFinger:S,waveTriggered:B});const k=this.options.cursorSmoothing;this.cursorX+=(y-this.cursorX)*k,this.cursorY+=(U-this.cursorY)*k;const q=this.cursorX-this.lastX,G=this.cursorY-this.lastY,X=Math.abs(q)>this.options.deadZoneX,Q=Math.abs(G)>this.options.deadZoneY,V=X||Q,it=Math.abs(q)>this.options.pointerJumpThreshold||Math.abs(G)>this.options.pointerJumpThreshold;this.motionHistory.push({t:this.motionClock,x:this.cursorX,y:this.cursorY});const gt=this.motionClock-this.options.motionWindow;for(;this.motionHistory.length>1&&this.motionHistory[0].t<gt;)this.motionHistory.shift();const vt=this.motionHistory[0];this.intentX=Math.abs(this.cursorX-vt.x)>=this.options.motionTravelX,this.intentY=Math.abs(this.cursorY-vt.y)>=this.options.motionTravelY;let At="idle",Pt=0,kt=0,Ct=1;const J=this.intentX||this.intentY||this.xEngaged||this.yEngaged;if(u)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(it)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(V){this.stillSeconds=0;const K=X&&(this.xEngaged||this.intentX),ft=Q&&(this.yEngaged||this.intentY);this.xEngaged=K,this.yEngaged=ft,K&&(Pt=q*this.options.rotateSensitivity),ft&&(kt=G-Math.sign(G)*this.options.deadZoneY),K&&ft?At="navigate":K?At="rotate":ft&&(At="pan")}else this.stillSeconds+=s,this.rotateReturning&&this.stillSeconds>=this.options.resetRearm&&this._clearRotationSegment(),this.stillSeconds>=this.options.gestureRest&&(this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1);return P===0||P!==this.zoomPoseType||this.handHorizontal||u||it||J?this.zoomStillSeconds=0:(this.zoomStillSeconds+=s,this.zoomStillSeconds>=this.options.poseDwell&&(P===1?(Ct=Math.exp(this.options.zoomRate*s),At="zoom-in"):(Ct=Math.exp(-this.options.zoomRate*s),At="zoom-out"))),this.zoomPoseType=P,this.lastX=this.cursorX,this.lastY=this.cursorY,u&&(At="ok",Pt=0,kt=0,Ct=1,this._resetMotion(),this.stillSeconds=0,this.zoomStillSeconds=0),this._result({mode:At,rotate:Pt,pan:kt,zoom:Ct,openness:i,okNow:u,okTriggered:f,oneFinger:T,twoFinger:S,waveTriggered:B})}_updateWave(t,e,i){if(!e)return this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,!1;this.waveDirection!==0&&(this.waveElapsed+=i,this.waveElapsed>this.options.waveWindow&&(this.waveDirection=0,this.waveExtreme=t,this.waveReversals=0,this.waveElapsed=0)),this.waveExtreme===null&&(this.waveExtreme=t),this.waveDirection===0?(this.waveElapsed=0,t-this.waveExtreme>=this.options.waveAmplitude?(this.waveDirection=1,this.waveExtreme=t):this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t)):this.waveDirection===1?t>this.waveExtreme?this.waveExtreme=t:this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t,this.waveReversals+=1):t<this.waveExtreme?this.waveExtreme=t:t-this.waveExtreme>=this.options.waveAmplitude&&(this.waveDirection=1,this.waveExtreme=t,this.waveReversals+=1);const r=this.waveReversals>=this.options.waveReversals&&!this.waveLatched;return r&&(this.waveLatched=!0),this.waveTriggered=r,r}_rotateFromHorizontal(){if(this.rotateReturning)return this.lastSwipeOffset=this.swipeHomeX===null?0:this.cursorX-this.swipeHomeX,0;this.swipeHomeX===null&&(this.swipeHomeX=this.lastX,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0);const t=this.cursorX-this.swipeHomeX;let e=0;if(this.swipeDirection===0)Math.abs(t)>this.options.homeBand&&(this.swipeDirection=Math.sign(t),this.swipeExtreme=Math.abs(t),e=t*this.options.rotateSensitivity);else{const i=t*this.swipeDirection;i>this.swipeExtreme?(e=(i-this.swipeExtreme)*this.options.rotateSensitivity*this.swipeDirection,this.swipeExtreme=i):(this.swipeExtreme-i>=this.options.resetTravel||Math.abs(t)<=this.options.homeBand)&&(this.rotateReturning=!0)}return this.lastSwipeOffset=t,e}_clearRotationSegment(){this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1}_resetMotion(){this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this._clearRotationSegment()}_result({mode:t,rotate:e=0,pan:i=0,zoom:r=1,openness:s,okNow:o,okTriggered:a,oneFinger:l,twoFinger:c,waveTriggered:h=!1}){return{hasHand:!0,mode:t,rotate:e,pan:i,zoom:r,openness:s,pointerActive:!0,resetting:this.rotateReturning,paused:this.handHorizontal&&t==="idle",oneFinger:!!l,twoFinger:!!c,ok:o,okTriggered:a,okHeld:this.okHoldSeconds,waveTriggered:!!h,hadHand:!1}}}const xo=30,rs=55,By=15e3,Lu=24e3,Iu=320,Du=240,zy=90,ky=6,Hy=2500;function Pn(n,t){const e=new Error(n);return e.code=t,e}function Gy(n,t,e,i){let r;const s=new Promise((o,a)=>{r=window.setTimeout(()=>a(Pn(e,i)),t)});return Promise.race([n,s]).finally(()=>window.clearTimeout(r))}function rd(n){if(!n)return"摄像头暂时无法使用，请稍后再试。";if(n.code==="gesture-model")return"手势模型没有加载成功。请确认网络能访问本站，刷新页面后再试，或先用下方按钮和拖动操作。";if(n.code==="gesture-model-timeout")return"手势模型加载超时了。第一次打开要下载约 18 MB 的模型和识别引擎；请检查网络，刷新或再点一次「开启手势」，也可以先用按钮和拖动。";if(n.code==="camera-unsupported")return"这个浏览器不支持调用摄像头，请换用较新的 Edge、Chrome、Firefox 或 Safari。";if(n.code==="camera-play-timeout")return"摄像头已经授权，但画面没有开始播放。请关掉其他占用摄像头的程序后再试一次。";switch(n.name){case"NotAllowedError":case"PermissionDeniedError":case"SecurityError":return"摄像头权限没有开启。请点击浏览器地址栏左侧的摄像头/锁图标，把摄像头设为「允许」，然后刷新页面再试。";case"NotFoundError":case"DevicesNotFoundError":return"没有找到可用的摄像头。请确认摄像头已连接，或在系统设置中启用它。";case"NotReadableError":case"TrackStartError":return"摄像头正被其他程序占用，关掉它后再试一次。";case"OverconstrainedError":return"摄像头不支持当前分辨率，换一个摄像头试试。";case"NotSupportedError":return"当前浏览器或打开方式不支持摄像头接口。请用 HTTPS 地址在较新的 Edge、Chrome 或 Safari 中打开。";case"AbortError":return"摄像头启动被中断了，再试一次。";default:return"摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。"}}class Vy{constructor({video:t,canvas:e,onFrame:i,onPhase:r,onVideoSize:s,onError:o}){this.video=t,this.canvas=e,this.onFrame=i||(()=>{}),this.onPhase=r||(()=>{}),this.onVideoSize=s||(()=>{}),this.onError=o||(()=>{}),this.onStatus=null,this.mapper=new Oy,this.running=!1,this.starting=!1,this.phase="idle",this.stream=null,this.worker=null,this.workerReady=!1,this.workerDelegate=null,this.workerInitPromise=null,this.workerStatus="",this.recovering=!1,this.startPromise=null,this.session=0,this.frameSeq=0,this.inFlight=null,this.lastDetectAt=0,this.lastInferenceMs=0,this.detectIntervalMs=xo,this.lastVideoTime=-1,this.lastMapAt=0,this.slowGpuFrames=0,this.lastRecoveryAt=0,this.delegate=null,this.previewEnabled=!0,this.videoWidth=0,this.videoHeight=0,this.captureCanvas=document.createElement("canvas"),this.captureCanvas.width=Iu,this.captureCanvas.height=Du,this.captureCtx=this.captureCanvas.getContext("2d"),this._onVideoMetadata=this.handleVideoMetadata.bind(this),this.video.addEventListener("loadedmetadata",this._onVideoMetadata)}get active(){return this.running}handleVideoMetadata(){const t=this.video.videoWidth||640,e=this.video.videoHeight||480;t===this.videoWidth&&e===this.videoHeight||(this.videoWidth=t,this.videoHeight=e,this.canvas.width=t,this.canvas.height=e,this.onVideoSize(t,e))}_disposeWorker(){if(this.worker){this.worker.onmessage=null,this.worker.onerror=null;try{this.worker.terminate()}catch{}}this.worker=null,this.workerReady=!1,this.workerDelegate=null,this.delegate=null,this.workerStatus="",this.inFlight=null}_spawnWorker(t,e){this._disposeWorker();let i;try{i=new Worker(new URL(""+new URL("gesture-worker-DlPZqmRz.js",import.meta.url).href,import.meta.url))}catch(r){return Promise.reject(Pn(r?.message||"gesture worker failed","gesture-model"))}return this.worker=i,new Promise((r,s)=>{let o=!1;const a=window.setTimeout(()=>{o||this.worker!==i||(o=!0,s(Pn("gesture model startup timeout","gesture-model-timeout")))},e),l=c=>{o||this.worker!==i||(o=!0,window.clearTimeout(a),c?s(c):r())};i.onmessage=c=>{if(this.worker!==i)return;const h=c.data||{};h.type==="ready"?(this.workerReady=!0,this.workerDelegate=h.delegate,this.delegate=h.delegate,this.workerStatus="",l()):h.type==="init-error"?l(Pn(h.error||"gesture model init failed","gesture-model")):h.type==="status"?(this.workerStatus=h.message||"",this.onStatus?.(this.workerStatus,h.stage)):h.type==="result"?this._handleResult(h):h.type==="frame-error"&&this._handleFrameError(h)},i.onerror=c=>{l(Pn(c?.message||"gesture worker script failed","gesture-model"))},i.onmessageerror=()=>{l(Pn("gesture worker message failed","gesture-model"))},i.postMessage({type:"init",baseUri:new URL("./",document.baseURI).href,forceCpu:!!t})})}ensureWorker({forceCpu:t=!1}={}){if(this.worker&&this.workerReady&&(!t||this.workerDelegate==="CPU"))return Promise.resolve();if(this.workerInitPromise&&!t)return this.workerInitPromise;const e=(async()=>{try{await this._spawnWorker(t,t?Lu:By)}catch(r){if(this._disposeWorker(),t)throw r;this.onStatus?.("正在切换兼容模式（CPU）…","cpu"),await this._spawnWorker(!0,Lu)}})();this.workerInitPromise=e;const i=()=>{this.workerInitPromise===e&&(this.workerInitPromise=null)};return e.then(i,i),e}prewarm(){if(this.running||this.starting||this.workerReady)return;const t=navigator.connection;t&&(t.saveData||/(^|-)2g$/.test(t.effectiveType||""))||this.ensureWorker().catch(()=>{})}_handleResult(t){const e=this.inFlight;if(!e||e.seq!==t.seq||(this.inFlight=null,!this.running))return;const i=Number.isFinite(t.inferenceMs)?t.inferenceMs:0;this.lastInferenceMs=i;const r=this.workerDelegate==="CPU",s=r?rs:xo,o=Math.max(s,i*(r?1.7:1.25));this.detectIntervalMs=Math.min(180,Math.max(s,o)),!r&&i>zy?(this.slowGpuFrames+=1,this.slowGpuFrames>=ky&&(this.slowGpuFrames=0,this._switchToCpu("gpu-slow"))):r||(this.slowGpuFrames=0);const a=performance.now(),l=this.lastMapAt?Math.min(.12,(a-this.lastMapAt)/1e3):1/30;this.lastMapAt=a;const c=this.mapper.update(t.landmarks||null,l);this.onFrame(c,{worker:!0,delegate:this.workerDelegate,inferenceMs:i})}_handleFrameError(t){const e=this.inFlight;!e||e.seq!==t.seq||(this.inFlight=null,this.running&&(this.workerDelegate==="GPU"?this._switchToCpu("gpu-frame-error"):this._recoverCpuWorker("frame-error")))}_switchToCpu(t){this.recovering||(this.recovering=!0,this.inFlight=null,this.mapper.reset(),this.lastDetectAt=0,this.slowGpuFrames=0,this.ensureWorker({forceCpu:!0}).then(()=>{this.running&&(this.detectIntervalMs=rs,this.lastMapAt=0)}).catch(e=>{this.onError(Pn(`${e?.message||"CPU worker failed"} (${t})`,"gesture-model"))}).finally(()=>{this.recovering=!1}))}_recoverCpuWorker(t){this.recovering||performance.now()-this.lastRecoveryAt<5e3||(this.lastRecoveryAt=performance.now(),this.recovering=!0,this.inFlight=null,this.mapper.reset(),this.lastDetectAt=0,this._disposeWorker(),this.ensureWorker({forceCpu:!0}).then(()=>{this.running&&(this.detectIntervalMs=rs,this.lastMapAt=0)}).catch(e=>{this.onError(Pn(`${e?.message||"CPU worker failed"} (${t})`,"gesture-model"))}).finally(()=>{this.recovering=!1}))}async requestCameraStream(){const t={audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}};try{return await navigator.mediaDevices.getUserMedia(t)}catch(e){if(e?.name==="OverconstrainedError"||e?.name==="ConstraintNotSatisfiedError"||e?.name==="TypeError")return await navigator.mediaDevices.getUserMedia({audio:!1,video:!0});throw e}}async start(){if(this.running)return;if(this.starting&&this.startPromise)return this.startPromise;this.session+=1;const t=this.session;return this.starting=!0,this.phase="requesting",this.onPhase("requesting"),this.startPromise=(async()=>{let e=null,i=null,r=null;try{if(!navigator.mediaDevices?.getUserMedia)throw Pn("getUserMedia unavailable","camera-unsupported");if(i=this.ensureWorker(),i.then(()=>{t!==this.session||!this.running||(this.mapper.reset(),this.lastDetectAt=0,this.lastMapAt=0,this.inFlight=null,this.slowGpuFrames=0,this.detectIntervalMs=this.workerDelegate==="CPU"?rs:xo,this.onFrame(this.mapper.update(null,1/30),{worker:!0,delegate:this.workerDelegate,modelReady:!0}))},s=>{r=s,!(t!==this.session||!this.running)&&(this.stop(),this.onError(Pn(s?.message||"gesture model failed",s?.code==="gesture-model-timeout"?"gesture-model-timeout":"gesture-model")))}),e=await this.requestCameraStream(),t!==this.session){e.getTracks().forEach(s=>s.stop());return}if(this.stream=e,this.video.srcObject=e,this.video.muted=!0,this.video.playsInline=!0,this.phase="loading",this.onPhase("loading"),await Gy(Promise.resolve(this.video.play()),6e3,"camera picture did not start","camera-play-timeout"),t!==this.session||t!==this.session)return;if(r)throw r;this.mapper.reset(),this.lastDetectAt=0,this.lastMapAt=0,this.lastVideoTime=-1,this.lastInferenceMs=0,this.inFlight=null,this.slowGpuFrames=0,this.frameSeq=0,this.detectIntervalMs=this.workerDelegate==="CPU"?rs:xo,this.running=!0,this.starting=!1,this.phase="active",this.onPhase("active")}catch(s){if(e?.getTracks?.().forEach(o=>o.stop()),this.stream===e&&(this.stream=null),this.video.srcObject===e&&(this.video.srcObject=null),t===this.session)throw this.starting=!1,this.phase="error",this.onPhase("error",s),s}finally{t===this.session&&(this.startPromise=null)}})(),this.startPromise}stop(){this.session+=1,this.running=!1,this.starting=!1,this.startPromise=null,this.phase="stopped",this.mapper.reset(),this.stream?.getTracks?.().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.inFlight=null,this.clearOverlay(),this.onPhase("stopped")}clearOverlay(){!this.canvas||!this.canvas.getContext||!this.canvas.width||!this.canvas.height||this.canvas.getContext("2d")?.clearRect(0,0,this.canvas.width,this.canvas.height)}setPreviewEnabled(t){this.previewEnabled=!!t,this.previewEnabled||this.clearOverlay()}update(t){if(!this.running||this.recovering||!this.worker||!this.workerReady)return;const e=this.video;if(e.readyState<2||e.videoWidth===0)return;if(this.inFlight){t-this.inFlight.startedAt>Hy&&performance.now()-this.lastRecoveryAt>5e3&&(this.lastRecoveryAt=performance.now(),this.workerDelegate==="GPU"?this._switchToCpu("frame-stall"):this._recoverCpuWorker("frame-stall"));return}if(t-this.lastDetectAt<this.detectIntervalMs||e.currentTime===this.lastVideoTime)return;this.lastDetectAt=t,this.lastVideoTime=e.currentTime;const i=++this.frameSeq,r=t;this.inFlight={seq:i,startedAt:t},(async()=>{let o;try{this.captureCtx.drawImage(e,0,0,Iu,Du),o=await createImageBitmap(this.captureCanvas)}catch{this.inFlight?.seq===i&&(this.inFlight=null);return}if(!this.running||!this.inFlight||this.inFlight.seq!==i||!this.worker){o?.close?.();return}try{this.worker.postMessage({type:"frame",seq:i,timestamp:r,bitmap:o},[o])}catch{o?.close?.(),this.inFlight?.seq===i&&(this.inFlight=null)}})()}}const Wy="starry-christmas-tree",Xy=2,Fr="photos",Or="videos";let pr=null;function Oc(){return pr||(typeof indexedDB>"u"?Promise.reject(new Error("IndexedDB is not available")):(pr=new Promise((n,t)=>{const e=indexedDB.open(Wy,Xy);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(Fr)||i.createObjectStore(Fr,{keyPath:"id"}).createIndex("createdAt","createdAt"),i.objectStoreNames.contains(Or)||i.createObjectStore(Or,{keyPath:"id"})},e.onsuccess=()=>{const i=e.result;i.onversionchange=()=>{i.close(),pr=null},n(i)},e.onerror=()=>t(e.error||new Error("Unable to open photo store")),e.onblocked=()=>t(new Error("Photo store is blocked"))}).catch(n=>{throw pr=null,n}),pr))}function sd(n,t,e){return Oc().then(i=>new Promise((r,s)=>{const o=i.transaction(t,n);let a;try{a=e(t.map(l=>o.objectStore(l)))}catch(l){s(l);return}o.oncomplete=()=>r(a),o.onerror=()=>s(o.error||new Error("Photo store error")),o.onabort=()=>s(o.error||new Error("Photo store aborted"))}))}async function qy(){let n=[];try{const t=await Oc();n=await new Promise((e,i)=>{const r=t.transaction(Fr,"readonly"),s=r.objectStore(Fr).getAll();s.onsuccess=()=>e(s.result||[]),s.onerror=()=>i(s.error||new Error("Unable to read photos")),r.onerror=()=>i(r.error||new Error("Photo store error"))})}catch{n=[]}return n.filter(t=>t&&typeof t.src=="string").sort((t,e)=>(t.createdAt||0)-(e.createdAt||0))}async function Bc(n){try{const t=await Oc(),e=await new Promise((i,r)=>{const s=t.transaction(Or,"readonly"),o=s.objectStore(Or).get(n);o.onsuccess=()=>i(o.result||null),o.onerror=()=>r(o.error||new Error("Unable to read video")),s.onerror=()=>r(s.error||new Error("Video store error"))});return e&&e.blob instanceof Blob?e.blob:null}catch{return null}}function Yy(n){const t={id:n.id,caption:n.caption,src:n.src,station:n.station,createdAt:n.createdAt||Date.now(),kind:n.kind==="video"?"video":"photo"};return n.placement&&Number.isFinite(n.placement.angle)&&Number.isFinite(n.placement.y)&&(t.placement={angle:n.placement.angle,y:n.placement.y}),sd("readwrite",[Fr,Or],([e,i])=>(e.put(t),t.kind==="video"?n.videoBlob instanceof Blob&&i.put({id:t.id,type:n.videoBlob.type||"video/mp4",blob:n.videoBlob}):i.delete(t.id),t))}function zc(n){return sd("readwrite",[Fr,Or],([t,e])=>(t.delete(n),e.delete(n),!0))}var Te=Uint8Array,an=Uint16Array,kc=Int32Array,qo=new Te([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yo=new Te([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Gl=new Te([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),od=function(n,t){for(var e=new an(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new kc(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},ad=od(qo,2),ld=ad.b,Vl=ad.r;ld[28]=258,Vl[258]=28;var cd=od(Yo,0),$y=cd.b,Uu=cd.r,Wl=new an(32768);for(var xe=0;xe<32768;++xe){var pi=(xe&43690)>>1|(xe&21845)<<1;pi=(pi&52428)>>2|(pi&13107)<<2,pi=(pi&61680)>>4|(pi&3855)<<4,Wl[xe]=((pi&65280)>>8|(pi&255)<<8)>>1}var Bn=(function(n,t,e){for(var i=n.length,r=0,s=new an(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new an(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new an(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=t-n[r],u=o[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Wl[u]>>l]=c}else for(a=new an(i),r=0;r<i;++r)n[r]&&(a[r]=Wl[o[n[r]-1]++]>>15-n[r]);return a}),xi=new Te(288);for(var xe=0;xe<144;++xe)xi[xe]=8;for(var xe=144;xe<256;++xe)xi[xe]=9;for(var xe=256;xe<280;++xe)xi[xe]=7;for(var xe=280;xe<288;++xe)xi[xe]=8;var Cs=new Te(32);for(var xe=0;xe<32;++xe)Cs[xe]=5;var Zy=Bn(xi,9,0),Jy=Bn(xi,9,1),Ky=Bn(Cs,5,0),jy=Bn(Cs,5,1),Wa=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},wn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Xa=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Hc=function(n){return(n+7)/8|0},Us=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Te(n.subarray(t,e))},Qy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Re=function(n,t,e){var i=new Error(t||Qy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Re),!e)throw i;return i},hd=function(n,t,e,i){var r=n.length,s=i?i.length:0,o=r*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!r||h&&!d)return a?new Te(0):e.subarray(0,t.b||0);a&&(e=new Te(r*3));var p=function(nt){var Mt=e.length;if(nt>Mt){var C=new Te(Math.max(Mt*2,nt));C.set(e),e=C}};do{if(!d){h=wn(n,u,1);var T=wn(n,u+1,3);if(u+=3,T)if(T==1)d=Jy,g=jy,v=9,m=5;else if(T==2){var R=wn(n,u,31)+257,L=wn(n,u+10,15)+4,I=R+wn(n,u+5,31)+1;u+=14;for(var E=new Te(I),y=new Te(19),U=0;U<L;++U)y[Gl[U]]=wn(n,u+U*3,7);u+=L*3;for(var B=Wa(y),k=(1<<B)-1,q=Bn(y,B,1),U=0;U<I;){var G=q[wn(n,u,k)];u+=G&15;var S=G>>4;if(S<16)E[U++]=S;else{var X=0,Q=0;for(S==16?(Q=3+wn(n,u,3),u+=2,X=E[U-1]):S==17?(Q=3+wn(n,u,7),u+=3):S==18&&(Q=11+wn(n,u,127),u+=7);Q--;)E[U++]=X}}var V=E.subarray(0,R),it=E.subarray(R);v=Wa(V),m=Wa(it),d=Bn(V,v,1),g=Bn(it,m,1)}else Re(1);else{var S=Hc(u)+4,x=n[S-4]|n[S-3]<<8,P=S+x;if(P>r){l&&Re(0);break}c&&p(f+x),e.set(n.subarray(S,Math.min(P,S+e.length-f)),f),t.b=f+=x,t.p=u=P*8,t.f=h;continue}if(u>o){l&&Re(0);break}}c&&p(f+131072);for(var gt=(1<<v)-1,vt=(1<<m)-1,At=u;;At=u){var X=d[Xa(n,u)&gt],Pt=X>>4;if(u+=X&15,u>o){l&&Re(0);break}if(X||Re(2),Pt<256)e[f++]=Pt;else if(Pt==256){At=u,d=null;break}else{var kt=Pt-254;if(Pt>264){var U=Pt-257,Ct=qo[U];kt=wn(n,u,(1<<Ct)-1)+ld[U],u+=Ct}var J=g[Xa(n,u)&vt],K=J>>4;J||Re(3),u+=J&15;var it=$y[K];if(K>3){var Ct=Yo[K];it+=Xa(n,u)&(1<<Ct)-1,u+=Ct}if(u>o){l&&Re(0);break}c&&p(f+131072);var ft=f+kt;if(f<it){var Rt=s-it,St=Math.min(it,ft);for(Rt+f<0&&Re(3);f<St;++f)e[f]=i[Rt+f]}for(;f<ft;++f)e[f]=e[f-it]}}t.l=d,t.p=At,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&a?Us(e,0,f):e.subarray(0,f)},Zn=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},ss=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},qa=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var r=e.length,s=e.slice();if(r<=1){var o=r&&e[0].s,a=new Te(o+1);return a[o]=1,{t:a,l:1}}e.sort(function(R,L){return R.f-L.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=r-1;)l=e[e[h].f<e[f].f?h++:f++],c=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var g=new an(d+1),v=Xl(e[u-1],g,0);if(v>t){var i=0,m=0,p=v-t,T=1<<p;for(s.sort(function(L,I){return g[I.s]-g[L.s]||L.f-I.f});i<r;++i){var S=s[i].s;if(g[S]>t)m+=T-(1<<v-g[S]),g[S]=t;else break}for(m>>=p;m>0;){var x=s[i].s;g[x]<t?m-=1<<t-g[x]++-1:++i}for(;i>=0&&m;--i){var P=s[i].s;g[P]==t&&(--g[P],++m)}v=t}return{t:new Te(g),l:v}},Xl=function(n,t,e){return n.s==-1?Math.max(Xl(n.l,t,e+1),Xl(n.r,t,e+1)):t[n.s]=e},Nu=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new an(++t),i=0,r=n[0],s=1,o=function(l){e[i++]=l},a=1;a<=t;++a)if(n[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:e.subarray(0,i),n:t}},os=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},ud=function(n,t,e){var i=e.length,r=Hc(t+2);n[r]=i,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=e[s];return(r+4+i)*8},Fu=function(n,t,e,i,r,s,o,a,l,c,h){Zn(t,h++,e),++r[256];for(var u=qa(r,15),f=u.t,d=u.l,g=qa(s,15),v=g.t,m=g.l,p=Nu(f),T=p.c,S=p.n,x=Nu(v),P=x.c,R=x.n,L=new an(19),I=0;I<T.length;++I)++L[T[I]&31];for(var I=0;I<P.length;++I)++L[P[I]&31];for(var E=qa(L,7),y=E.t,U=E.l,B=19;B>4&&!y[Gl[B-1]];--B);var k=c+5<<3,q=os(r,xi)+os(s,Cs)+o,G=os(r,f)+os(s,v)+o+14+3*B+os(L,y)+2*L[16]+3*L[17]+7*L[18];if(l>=0&&k<=q&&k<=G)return ud(t,h,n.subarray(l,l+c));var X,Q,V,it;if(Zn(t,h,1+(G<q)),h+=2,G<q){X=Bn(f,d,0),Q=f,V=Bn(v,m,0),it=v;var gt=Bn(y,U,0);Zn(t,h,S-257),Zn(t,h+5,R-1),Zn(t,h+10,B-4),h+=14;for(var I=0;I<B;++I)Zn(t,h+3*I,y[Gl[I]]);h+=3*B;for(var vt=[T,P],At=0;At<2;++At)for(var Pt=vt[At],I=0;I<Pt.length;++I){var kt=Pt[I]&31;Zn(t,h,gt[kt]),h+=y[kt],kt>15&&(Zn(t,h,Pt[I]>>5&127),h+=Pt[I]>>12)}}else X=Zy,Q=xi,V=Ky,it=Cs;for(var I=0;I<a;++I){var Ct=i[I];if(Ct>255){var kt=Ct>>18&31;ss(t,h,X[kt+257]),h+=Q[kt+257],kt>7&&(Zn(t,h,Ct>>23&31),h+=qo[kt]);var J=Ct&31;ss(t,h,V[J]),h+=it[J],J>3&&(ss(t,h,Ct>>5&8191),h+=Yo[J])}else ss(t,h,X[Ct]),h+=Q[Ct]}return ss(t,h,X[256]),h+Q[256]},tS=new kc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),eS=new Te(0),nS=function(n,t,e,i,r,s){var o=s.z==null?n.length:s.z,a=new Te(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,h=(s.r||0)&7,u=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var f=tS[t-1],d=f>>13,g=f&8191,v=(1<<e)-1,m=s.p||new an(32768),p=s.h||new an(v+1),T=Math.ceil(e/3),S=2*T,x=function(W){return(n[W]^n[W+1]<<T^n[W+2]<<S)&v},P=new kc(25e3),R=new an(288),L=new an(32),I=0,E=0,y=s.i||0,U=0,B=u;y+2<o;++y){var k=x(y),q=y&32767,G=p[k];if(m[q]=G,p[k]=q,u<=y){var X=o-y;if((I>7e3||U>24576)&&(X>423||!c)){h=Fu(n,l,0,P,R,L,E,U,B,y-B,h),U=I=E=0,B=y;for(var Q=0;Q<286;++Q)R[Q]=0;for(var Q=0;Q<30;++Q)L[Q]=0}var V=2,it=0,gt=g,vt=q-G&32767;if(X>2&&k==x(y-vt))for(var At=Math.min(d,X)-1,Pt=Math.min(32767,y),kt=Math.min(258,X);vt<=Pt&&--gt&&q!=G;){if(n[y+V]==n[y+V-vt]){for(var Ct=0;Ct<kt&&n[y+Ct]==n[y+Ct-vt];++Ct);if(Ct>V){if(V=Ct,it=vt,Ct>At)break;for(var J=Math.min(vt,Ct-2),K=0,Q=0;Q<J;++Q){var ft=y-vt+Q&32767,Rt=m[ft],St=ft-Rt&32767;St>K&&(K=St,G=ft)}}}q=G,G=m[q],vt+=q-G&32767}if(it){P[U++]=268435456|Vl[V]<<18|Uu[it];var nt=Vl[V]&31,Mt=Uu[it]&31;E+=qo[nt]+Yo[Mt],++R[257+nt],++L[Mt],u=y+V,++I}else P[U++]=n[y],++R[n[y]]}}for(y=Math.max(y,u);y<o;++y)P[U++]=n[y],++R[n[y]];h=Fu(n,l,c,P,R,L,E,U,B,y-B,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=p,s.p=m,s.i=y)}else{for(var C=Math.max(o,u+c),y=u;y<C;y+=65535){var H=y+65535;H>=o&&(l[h/8|0]=c,H=o),h=ud(l,h+1,n.subarray(y,H))}s.i=o}return Us(a,0,i+Hc(h)+r)},iS=(function(){for(var n=new Int32Array(256),t=0;t<256;++t){for(var e=t,i=9;--i;)e=(e&1&&-306674912)^e>>>1;n[t]=e}return n})(),rS=function(){var n=-1;return{p:function(t){for(var e=n,i=0;i<t.length;++i)e=iS[e&255^t[i]]^e>>>8;n=e},d:function(){return~n}}},fd=function(){var n=1,t=0;return{p:function(e){for(var i=n,r=t,s=e.length|0,o=0;o!=s;){for(var a=Math.min(o+2655,s);o<a;++o)r+=i+=e[o];i=(i&65535)+15*(i>>16),r=(r&65535)+15*(r>>16)}n=i,t=r},d:function(){return n%=65521,t%=65521,(n&255)<<24|(n&65280)<<8|(t&255)<<8|t>>8}}},dd=function(n,t,e,i,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Te(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return nS(n,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,r)},Gc=function(n,t){var e={};for(var i in n)e[i]=n[i];for(var i in t)e[i]=t[i];return e},In=function(n,t){return n[t]|n[t+1]<<8},vn=function(n,t){return(n[t]|n[t+1]<<8|n[t+2]<<16|n[t+3]<<24)>>>0},ps=function(n,t){return vn(n,t)+vn(n,t+4)*4294967296},Ae=function(n,t,e){for(;e;++t)n[t]=e,e>>>=8},vi=function(n,t,e){for(;e;++t)e-=n[t]=e%256,e/=256},sS=function(n,t){var e=t.level,i=e==0?0:e<6?1:e==9?3:2;if(n[0]=120,n[1]=i<<6|(t.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,t.dictionary){var r=fd();r.p(t.dictionary),Ae(n,2,r.d())}},oS=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Re(6,"invalid zlib data"),(n[1]>>5&1)==1&&Re(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function aS(n,t){return dd(n,t||{},0,0)}function lS(n,t){return hd(n,{i:2},t&&t.out,t&&t.dictionary)}function cS(n,t){t||(t={});var e=fd();e.p(n);var i=dd(n,t,t.dictionary?6:2,4);return sS(i,t),Ae(i,i.length-4,e.d()),i}function hS(n,t){return hd(n.subarray(oS(n),-4),{i:2},t,t)}var pd=function(n,t,e,i){for(var r in n){var s=n[r],o=t+r,a=i;Array.isArray(s)&&(a=Gc(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?e[o]=[s,a]:(e[o+="/"]=[new Te(0),a],pd(s,o,e,i))}},Ou=typeof TextEncoder<"u"&&new TextEncoder,ql=typeof TextDecoder<"u"&&new TextDecoder,uS=0;try{ql.decode(eS,{stream:!0}),uS=1}catch{}var fS=function(n){for(var t="",e=0;;){var i=n[e++],r=(i>127)+(i>223)+(i>239);if(e+r>n.length)return{s:t,r:Us(n,e-1)};r?r==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function Rs(n,t){var e;if(Ou)return Ou.encode(n);for(var i=n.length,r=new Te(n.length+(n.length>>1)),s=0,o=function(c){r[s++]=c},e=0;e<i;++e){if(s+5>r.length){var a=new Te(s+8+(i-e<<1));a.set(r),r=a}var l=n.charCodeAt(e);l<128||t?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|n.charCodeAt(++e)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return Us(r,0,s)}function Uo(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(ql)return ql.decode(n);var r=fS(n),s=r.s,e=r.r;return e.length&&Re(8),s}}var dS=function(n,t){return t+30+In(n,t+26)+In(n,t+28)},pS=function(n,t,e){return t?Uo(n):e?e(n):Uo(n,!0)},mS=function(n){return new Date((n>>25)+1980,(n>>21&15)-1,n>>16&31,n>>11&31,n>>5&63,(n&31)<<1)},gS=function(n,t,e){var i=In(n,t+28),r=In(n,t+30),s=pS(n.subarray(t+46,t+46+i),In(n,t+8)&2048,e),o=t+46+i,a=vS(n,o,r,vn(n,t+20),vn(n,t+24),vn(n,t+42)),l=a[0],c=a[1],h=a[2];return[In(n,t+10),mS(vn(n,t+12)),l,c,s,o+r+In(n,t+32),vn(n,t+38),h]},vS=function(n,t,e,i,r,s){var o=i==4294967295,a=r==4294967295,l=s==4294967295,c=t+e,h=o+a+l;if(h){for(;t+4<c;t+=4+In(n,t+2))if(In(n,t)==1)return[o?ps(n,t+4+8*a):i,a?ps(n,t+4):r,l?ps(n,t+4+8*(a+o)):s,1]}return[i,r,s,0]},md=function(n){var t=0;if(n)for(var e in n){var i=n[e].length;t+=i+4}return t>65535&&Re(9),t},Yl=function(n,t,e){return Math.max(n,t,e)>4294967295?e<0?20:28:0},Bu=function(n,t,e,i,r,s,o,a){var l=i.length,c=a&&a.length,h=e.extra,u=e.size;h&&h[1]&&Re(9),Ae(n,t,o>=0?33639248:67324752),t+=4,o>=0&&(n[t++]=20,n[t++]=e.os),n[t]=20,t+=2,n[t++]=e.flag<<1|(s<0&&8),n[t++]=r&&8,n[t++]=e.compression,n[t++]=e.compression>>8;var f=new Date(e.mtime==null?Date.now():e.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Re(10),Ae(n,t,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,s>=0){var g=Yl(u,s,o);if(g){var v=new Te(g-4);h=Gc(h||{},{1:v}),vi(v,0,u),vi(v,8,s),o>=0&&(vi(v,16,o),o=4294967295),u=s=4294967295}Ae(n,t,e.crc),Ae(n,t+4,s),Ae(n,t+8,u)}Ae(n,t+12,l),Ae(n,t+14,md(h)),t+=16,o>=0&&(Ae(n,t,c),Ae(n,t+6,e.attrs),Ae(n,t+10,o),t+=14),n.set(i,t),t+=l;for(var m in h){var p=h[m],T=p.length;Ae(n,t,+m),Ae(n,t+2,T),n.set(p,t+4),t+=4+T}return c&&(n.set(a,t),t+=c),t},_S=function(n,t){return n>65535||t>4294967295?98:22},xS=function(n,t,e,i,r,s){(i>65535||s>4294967295)&&(Ae(n,t,101075792),n[t+4]=44,n[t+12]=n[t+14]=45,vi(n,t+24,i),vi(n,t+32,i),vi(n,t+40,r),vi(n,t+48,s),Ae(n,t+56,117853008),vi(n,t+64,t+e),n[t+72]=1,i=65535,r=s=4294967295,t+=76),Ae(n,t,101010256),Ae(n,t+8,i),Ae(n,t+10,i),Ae(n,t+12,r),Ae(n,t+16,s)};function MS(n,t){t||(t={});var e=Object.create(null),i=[];pd(n,"",e,t);var r=0,s=0;for(var o in e){var a=e[o],l=a[0],c=a[1],h=c.level==0?0:8,u=Rs(o),f=u.length,d=c.comment,g=d&&Rs(d),v=g?g.length:0,m=md(c.extra);f>65535&&Re(11),v>65535&&Re(15);var p=h?aS(l,c):l,T=p.length,S=rS();S.p(l),i.push(Gc(c,{size:l.length,crc:S.d(),c:p,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:r,compression:h}));var x=30+f+m+Yl(l.length,T,-1)+T;s+=x+46+f+m+Yl(l.length,T,r)+v,r+=x}for(var P=new Te(s+_S(i.length,r)),R=r,L=s-r,I=0;I<i.length;++I){var u=i[I];P.set(u.c,Bu(P,u.o,u,u.f,u.u,u.c.length,-1)),r=Bu(P,r,u,u.f,u.u,u.c.length,u.o,u.m)}return xS(P,r,0,i.length,L,R),P}function yS(n,t){for(var e=Object.create(null),i=n.length,r=i-22;vn(n,r)!=101010256;--r)(r<0||i-r>65558)&&Re(13);var s=In(n,r+8),o=vn(n,r+16);if(vn(n,r-20)==117853008){var a=ps(n,r-12);vn(n,a)==101075792&&(s=vn(n,a+32),o=ps(n,a+48))}if(!s)return e;for(var l=t&&t.filter,c=t&&t.filenameDecoder,h=0;h<s;++h){var u=gS(n,o,c),f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=u[5],T=u[6],S=u[7],x=dS(n,S);o=p,(o>i||x+g>i||f==8&&v>g*1032)&&Re(13),(!l||l({name:m,compression:f,mtime:d,attrs:T,size:g,originalSize:v}))&&(f?f==8?e[m]=lS(n.subarray(x,x+g),{out:new Te(v)}):Re(14,"unknown compression type "+f):e[m]=Us(n,x,x+g))}return e}const gd="starry-christmas-gift",vd=1,SS=".xmasgift",_d=60,$l=180*1024*1024,xd=200*1024*1024;function xr(n,t){return typeof n=="string"?n.trim().slice(0,t):""}function Md(n={}){return{title:xr(n.title,40),from:xr(n.from,24),to:xr(n.to,24),message:xr(n.message,180)}}function wS(n){if(typeof n!="string")throw new Error("照片数据不完整");const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(n);if(!t)throw new Error("照片不是可打包的数据");const e=t[1]||"image/jpeg";if(!t[2])return{bytes:Rs(decodeURIComponent(t[3])),mime:e};let i;try{i=atob(t[3])}catch{throw new Error("照片数据损坏")}const r=new Uint8Array(i.length);for(let s=0;s<i.length;s+=1)r[s]=i.charCodeAt(s);return{bytes:r,mime:e}}function bS(n,t="image/jpeg"){let e="";for(let r=0;r<n.length;r+=32768)e+=String.fromCharCode.apply(null,n.subarray(r,r+32768));return`data:${t};base64,${btoa(e)}`}function yd(n,t){return(typeof n=="string"?n.trim().slice(0,100):"")||`gift-photo-${t+1}`}function ES({photos:n,stationCount:t,meta:e={},videoBytes:i=new Map,maxPhotos:r=_d}){if(!Array.isArray(n))throw new Error("没有可打包的回忆");if(n.length>r)throw new Error(`一棵树最多打包 ${r} 段回忆`);const s={},o=[];let a=0;if(n.forEach((c,h)=>{if(!c||typeof c.src!="string")throw new Error("有一段回忆缺少图片数据");const u=wS(c.src),f=`media/${h}.cover`;s[f]=u.bytes,a+=u.bytes.byteLength;const d={id:yd(c.id,h),caption:xr(c.caption,40),kind:c.kind==="video"?"video":"photo",station:Number.isInteger(c.station)?c.station:0,createdAt:Number.isFinite(c.createdAt)?c.createdAt:Date.now(),cover:f,coverType:u.mime};if(c.placement&&Number.isFinite(c.placement.angle)&&Number.isFinite(c.placement.y)&&(d.placement={angle:c.placement.angle,y:c.placement.y}),d.kind==="video"){const g=i.get(c.id)||i.get(String(c.id));if(!g||!g.bytes||g.bytes.byteLength===0)throw new Error(`视频「${d.caption||"未命名"}」没有找到原文件`);const v=`media/${h}.video`;s[v]=g.bytes,d.video=v,d.videoType=typeof g.type=="string"&&g.type?g.type:"video/mp4",a+=g.bytes.byteLength}o.push(d)}),a>$l){const c=Math.round($l/1024/1024);throw new Error(`礼物媒体超过 ${c} MB，请减少视频数量或换小一点的视频`)}const l={format:gd,version:vd,exportedAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:Md(e),photos:o};return s["gift.json"]=Rs(JSON.stringify(l)),MS(s,{level:0})}function TS(n,{maxPhotos:t=_d}={}){if(!(n instanceof Uint8Array)||n.byteLength===0)throw new Error("礼物文件是空的");if(n.byteLength>xd)throw new Error("礼物文件太大，无法在这台设备上打开");let e;try{e=yS(n,{filter:l=>l.name==="gift.json"||/^media\/\d+\.(cover|video)$/.test(l.name)})}catch{throw new Error("这不是一份有效的星夜礼物文件")}const i=e["gift.json"];if(!i)throw new Error("礼物文件里没有树的信息");let r;try{r=JSON.parse(Uo(i))}catch{throw new Error("礼物文件的信息损坏了")}if(!r||r.format!==gd)throw new Error("这不是星夜的礼物文件");if(r.version!==vd)throw new Error("这份礼物来自更新或更旧的版本，暂时打不开");if(!Array.isArray(r.photos))throw new Error("礼物里的回忆列表损坏了");if(r.photos.length>t)throw new Error(`礼物里超过了 ${t} 段回忆`);const s=Number.isInteger(r.stationCount)?Math.max(1,Math.min(10,r.stationCount)):4,o=[];let a=0;if(r.photos.forEach((l,c)=>{if(!l||typeof l!="object")throw new Error("礼物里的回忆不完整");const h=l.kind==="video"?"video":"photo",u=`media/${c}.cover`,f=e[u];if(!f||f.byteLength===0)throw new Error(`第 ${c+1} 段回忆缺少图片`);a+=f.byteLength;const d=bS(f,typeof l.coverType=="string"&&l.coverType.startsWith("image/")?l.coverType:"image/jpeg"),g={id:yd(l.id,c),caption:xr(l.caption,40),kind:h,station:Number.isInteger(l.station)&&l.station>=0?l.station:0,createdAt:Number.isFinite(l.createdAt)?l.createdAt:Date.now(),src:d};if(l.placement&&Number.isFinite(l.placement.angle)&&Number.isFinite(l.placement.y)&&(g.placement={angle:l.placement.angle,y:Math.max(1.55,Math.min(7.4,l.placement.y))}),h==="video"){const v=e[`media/${c}.video`];if(!v||v.byteLength===0)throw new Error(`第 ${c+1} 段视频缺少文件`);a+=v.byteLength,g.videoBlob=new Blob([v],{type:typeof l.videoType=="string"&&l.videoType.startsWith("video/")?l.videoType:"video/mp4"})}o.push(g)}),a>$l)throw new Error("礼物里的媒体太大，无法打开");return{meta:Md(r.gift),stationCount:s,photos:o}}function AS(n={}){const t=s=>typeof s=="string"?s.replace(/[<>:"/\\|?*\u0000-\u001f]/g,"").trim():"",e=t(n.to).slice(0,16),i=t(n.title).slice(0,20)||"星夜礼物",r=new Date().toISOString().slice(0,10);return`${e?`给${e}-`:""}${i}-${r}${SS}`}const Sd="starry-christmas-link-gift",wd=1,CS="https://yukiapi.site/upload",bd="https://yukiapi.site/file/",Zl=60,zu=256*1024*1024,Ed=12e4;class Se extends Error{constructor(t,e=0){super(t),this.name="LinkGiftError",this.status=e}}function RS(n){const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(n||"");if(!t||!t[2])throw new Se("这张封面没有可上传的数据");return{mime:t[1]||"image/jpeg",base64:t[3]}}function Td(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i+=1)e[i]=t.charCodeAt(i);return e}function Ad(n){let t="";for(let i=0;i<n.length;i+=32768)t+=String.fromCharCode.apply(null,n.subarray(i,i+32768));return btoa(t)}function PS(n,t){return`data:${t||"image/jpeg"};base64,${Ad(n)}`}function LS(n){return n==="image/png"?"png":n==="image/webp"?"webp":n==="image/gif"?"gif":"jpg"}function IS(n,t){const e=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(n||"");let i=0;if(e)if(e[2]){const r=e[3].endsWith("==")?2:e[3].endsWith("=")?1:0;i=Math.max(0,Math.floor(e[3].length*3/4)-r)}else i=e[3].length;return i+(t instanceof Blob?t.size:0)}async function ku(n,t,e=18e4){const i=new FormData;i.append("file",n,t);let r;try{r=await fetch(CS,{method:"POST",body:i,signal:AbortSignal.timeout(e)})}catch(a){throw a?.name==="TimeoutError"||a?.name==="AbortError"?new Se("上传媒体超时了，请换个小一点的照片/视频或稍后重试"):new Se("连不上媒体托管服务，请检查网络后再试")}const s=await r.text();let o=null;try{o=s?JSON.parse(s):null}catch{o=null}if(!r.ok||!o||o.success!==!0||!o.uid){if(r.status===429)throw new Se("媒体上传太快被暂时限流，请等一分钟再试");const a=o&&o.message;throw new Se(typeof a=="string"&&a?`媒体托管服务：${a}`:`媒体托管服务返回 ${r.status}`,r.status)}return`${bd}${encodeURIComponent(o.uid)}`}async function DS({src:n,kind:t,videoBlob:e,id:i="media",onProgress:r}){const s=RS(n);r&&r("cover");const o=await ku(new Blob([Td(s.base64)],{type:s.mime}),`starry-${i}.${LS(s.mime)}`);let a=null;if(t==="video"){if(!(e instanceof Blob)||e.size===0)throw new Se("视频原文件不在内存里，无法上传");r&&r("video"),a=await ku(e,`starry-${i}.${e.type?.includes("webm")?"webm":"mp4"}`)}return{coverUrl:o,videoUrl:a,videoType:a?e?.type||"video/mp4":null}}function US({photos:n,stationCount:t,meta:e={}}){if(!Array.isArray(n))throw new Se("没有可分享的回忆");if(n.length>Zl)throw new Se(`一棵树最多分享 ${Zl} 段回忆`);return{format:Sd,version:wd,createdAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:{title:typeof e.title=="string"?e.title.trim().slice(0,40):"",from:typeof e.from=="string"?e.from.trim().slice(0,24):"",to:typeof e.to=="string"?e.to.trim().slice(0,24):"",message:typeof e.message=="string"?e.message.trim().slice(0,180):""},photos:n.map(i=>{if(!i.linkMedia||!i.linkMedia.coverUrl)throw new Se("有一段回忆还没有上传到媒体托管服务");const r={id:typeof i.id=="string"?i.id.slice(0,100):"",caption:typeof i.caption=="string"?i.caption.trim().slice(0,40):"",kind:i.kind==="video"?"video":"photo",station:Number.isInteger(i.station)&&i.station>=0?i.station:0,createdAt:Number.isFinite(i.createdAt)?i.createdAt:Date.now(),coverUrl:i.linkMedia.coverUrl,videoUrl:i.kind==="video"?i.linkMedia.videoUrl:null,videoType:i.kind==="video"?i.linkMedia.videoType||"video/mp4":null};if(i.placement&&Number.isFinite(i.placement.angle)&&Number.isFinite(i.placement.y)&&(r.placement={angle:i.placement.angle,y:i.placement.y}),r.kind==="video"&&!r.videoUrl)throw new Se("有一段视频缺少原文件地址");return r})}}function NS(n){return Ad(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function FS(n){const t=n.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-n.length%4)%4);return Td(t)}function OS(n){const t=JSON.stringify(n);if(t.length>1e5)throw new Se("这棵树的信息太长，无法装进一条链接");const e=cS(Rs(t),{level:9}),i=NS(e);if(i.length>Ed)throw new Se("这棵树的信息太长，无法装进一条链接");return i}function BS(n){if(typeof n!="string"||!n||n.length>Ed||!/^[A-Za-z0-9_-]+$/.test(n))throw new Se("这条礼物链接的格式不正确");let t;try{const e=Uo(hS(FS(n)));t=JSON.parse(e)}catch{throw new Se("这条礼物链接已经损坏，请向发送者重新要一条")}if(!t||t.format!==Sd)throw new Se("这条网址不是星夜礼物的链接");if(t.version!==wd)throw new Se("这份礼物的版本和当前页面不一致");if(!Array.isArray(t.photos))throw new Se("礼物里的回忆列表损坏了");if(t.photos.length>Zl)throw new Se("礼物里的回忆数量超出了限制");return t}function zS(n){if(typeof n!="string"||!n.startsWith(bd))throw new Se("礼物里的媒体地址不受支持");return n}async function Hu(n){let t;try{t=await fetch(zS(n),{signal:AbortSignal.timeout(18e4)})}catch(e){throw e instanceof Se?e:new Se("下载礼物媒体失败，请检查网络后再试")}if(!t.ok)throw new Se(`礼物媒体下载失败（${t.status}）`);return{bytes:new Uint8Array(await t.arrayBuffer()),type:t.headers.get("content-type")||"application/octet-stream"}}async function kS(n,{onProgress:t}={}){const e=BS(n),i=[],r=e.photos.length;for(let s=0;s<r;s+=1){const o=e.photos[s];if(!o||typeof o!="object")throw new Se("礼物里的回忆不完整");t&&t(s,r);const a=await Hu(o.coverUrl),l=o.coverUrl.match(/\.(png|webp|gif)(?:\?|$)/i)?.[1]==="png"?"image/png":a.type.startsWith("image/")?a.type:"image/jpeg",c=PS(a.bytes,l),h=o.kind==="video"?"video":"photo";let u=null;if(h==="video"){const d=await Hu(o.videoUrl),g=o.videoType||d.type||"video/mp4";u=new Blob([d.bytes],{type:g.startsWith("video/")?g:"video/mp4"})}const f={id:typeof o.id=="string"&&o.id?o.id.slice(0,100):`link-photo-${s+1}`,caption:typeof o.caption=="string"?o.caption.slice(0,40):"",kind:h,station:Number.isInteger(o.station)&&o.station>=0?o.station:0,createdAt:Number.isFinite(o.createdAt)?o.createdAt:Date.now(),src:c,videoBlob:u,linkMedia:{coverUrl:o.coverUrl,videoUrl:h==="video"?o.videoUrl:null,videoType:h==="video"?o.videoType||"video/mp4":null}};o.placement&&Number.isFinite(o.placement.angle)&&Number.isFinite(o.placement.y)&&(f.placement={angle:o.placement.angle,y:Math.max(1.55,Math.min(7.4,o.placement.y))}),i.push(f)}return t&&t(r,r),{meta:e.gift||{},stationCount:Number.isInteger(e.stationCount)?e.stationCount:4,photos:i,manifest:e}}function Cd(n,t=window.location.origin,e=window.location.pathname){return`${t}${e}#t=${n}`}function Rd(n=window.location.hash){try{return new URLSearchParams(String(n||"").replace(/^#/,"")).get("t")||""}catch{return""}}const pt=n=>document.querySelector(n),A={stage:pt("#stage"),boot:pt("#boot"),skipTreeShow:pt("#skip-tree-show"),merryChristmas:pt("#merry-christmas"),entrance:pt("#entrance"),entranceError:pt("#entrance-error"),enterCamera:pt("#enter-camera"),enterBrowse:pt("#enter-browse"),enterGift:pt("#enter-gift"),btnUpload:pt("#btn-upload"),btnGift:pt("#btn-gift"),btnMusic:pt("#btn-music"),btnCamera:pt("#btn-camera"),bgMusic:pt("#bg-music"),btnManage:pt("#btn-manage"),btnFullscreen:pt("#btn-fullscreen"),fileInput:pt("#file-input"),photoCount:pt("#photo-count"),stageHint:pt("#stage-hint"),prevStation:pt("#prev-station"),nextStation:pt("#next-station"),zoomOut:pt("#zoom-out"),zoomIn:pt("#zoom-in"),zoomReadout:pt("#zoom-readout"),cameraPanel:pt("#camera-panel"),cameraIdle:pt("#camera-idle"),cameraLoading:pt("#camera-loading"),cameraLoadingTitle:pt("#camera-loading-title"),cameraLoadingText:pt("#camera-loading-text"),cameraLive:pt("#camera-live"),camStatus:pt("#cam-status"),camMedia:pt("#cam-media"),camVideo:pt("#cam-video"),camCanvas:pt("#cam-canvas"),cameraError:pt("#camera-error"),cameraErrorText:pt("#camera-error-text"),startCamera:pt("#start-camera"),stopCamera:pt("#stop-camera"),retryCamera:pt("#retry-camera"),dismissCameraError:pt("#dismiss-camera-error"),gestureSelection:pt("#gesture-selection"),gestureThumb:pt("#gesture-thumb"),gestureSelectionLabel:pt("#gesture-selection-label"),gestureSelectionHint:pt("#gesture-selection-hint"),gestureSelectionStop:pt("#gesture-selection-stop"),lightbox:pt("#lightbox"),lightboxViewport:pt(".lb-media-viewport"),lightboxStage:pt(".lb-photo-stage"),lightboxImg:pt("#lightbox-img"),lightboxVideo:pt("#lightbox-video"),lightboxCaption:pt("#lightbox-caption"),lightboxCount:pt("#lightbox-count"),lightboxStation:pt("#lightbox-station"),lightboxClose:pt("#lightbox-close"),lightboxPrev:pt("#lightbox-prev"),lightboxNext:pt("#lightbox-next"),lightboxDelete:pt("#lightbox-delete"),manageModal:pt("#manage-modal"),manageList:pt("#manage-list"),manageSummary:pt("#manage-summary"),manageClose:pt("#manage-close"),manageCancel:pt("#manage-cancel"),manageSelectAll:pt("#manage-select-all"),manageDelete:pt("#manage-delete"),giftModal:pt("#gift-modal"),giftClose:pt("#gift-close"),giftCancel:pt("#gift-cancel"),giftSummary:pt("#gift-summary"),giftExport:pt("#gift-export"),giftExportStatus:pt("#gift-export-status"),giftImport:pt("#gift-import"),giftFileInput:pt("#gift-file-input"),giftName:pt("#gift-name"),giftTo:pt("#gift-to"),giftFrom:pt("#gift-from"),giftMessage:pt("#gift-message"),giftNote:pt("#gift-note"),giftCloudCreate:pt("#gift-cloud-create"),giftCloudNew:pt("#gift-cloud-new"),giftCloudResult:pt("#gift-cloud-result"),giftCloudStatus:pt("#gift-cloud-status"),giftLink:pt("#gift-link"),giftCopy:pt("#gift-copy"),dropOverlay:pt("#drop-overlay"),toast:pt("#toast"),fatal:pt("#fatal"),fatalText:pt("#fatal-text")},M={photos:[],stationCount:4,activeStation:0,uiStationCount:0,entranceOpen:!0,treeShowActive:!1,cameraPhase:"idle",cameraError:null,lightboxPhotoId:null,lightboxReturnFocus:null,lightboxVideoToken:0,lightboxZoom:1,lightboxPanX:0,lightboxPanY:0,lightboxDrag:null,gestureRotationAccum:0,gestureRotationSign:0,gestureCooldownUntil:0,manageSelection:new Set,manageOpen:!1,giftOpen:!1,giftBusy:!1,giftMeta:null,cloud:null,cloudBusy:!1,cloudPending:!1,treeReplacing:!1,uploadBusy:!1,persistFailed:!1,musicEnabled:!0,hintDismissed:!1,gestureLabel:"",selectedPhotoId:null,debug:new URLSearchParams(window.location.search).has("debug")};let Vt=null,Ke=null,Gu=null,Jl=null,Mi=null,Er=null,Oi=null,ms=0,Vu=!1;const Pd=4,Wu=24,HS=450,No=Gt/16,Kl="starry-night-gift-meta-v1";function hn(n){return M.photos.find(t=>t.id===n)||null}function se(n,t=3400){A.toast&&(window.clearTimeout(Gu),A.toast.textContent=n,A.toast.classList.add("is-visible"),Gu=window.setTimeout(()=>{A.toast.classList.remove("is-visible")},t))}function Be(){M.hintDismissed||(M.hintDismissed=!0,A.stageHint.classList.add("is-hidden"),window.clearTimeout(Jl))}function GS(){window.clearTimeout(Jl),!M.hintDismissed&&(Jl=window.setTimeout(()=>Be(),12e3))}function Ld(){const n=M.photos.length;A.photoCount.textContent=`${n} 颗回忆星`,Xc()}function Id(n){const t=Math.round(n*100);A.zoomReadout.textContent=`${t}%`,A.zoomReadout.classList.toggle("is-custom",t!==100),A.zoomReadout.setAttribute("aria-label",`当前视图放大 ${t}%，点击恢复 100%`)}const Ya=.2,Dd="starry-night-music-v1";let jl=0;function VS(){try{return window.localStorage.getItem(Dd)!=="off"}catch{return!0}}function Ud(){try{window.localStorage.setItem(Dd,M.musicEnabled?"on":"off")}catch{}}function Vc(){if(!A.btnMusic)return;const n=M.musicEnabled;A.btnMusic.classList.toggle("is-on",n),A.btnMusic.classList.toggle("is-off",!n),A.btnMusic.setAttribute("aria-pressed",String(n)),A.btnMusic.setAttribute("aria-label",`背景音乐：${n?"开":"关"}`),A.btnMusic.title=n?"关闭背景音乐":"开启背景音乐"}function Ql(n,t=900,e=null){const i=A.bgMusic;if(!i)return;const r=++jl,s=i.volume,o=performance.now(),a=l=>{if(r!==jl)return;const c=t<=0?1:Math.min(1,(l-o)/t),h=c*c*(3-2*c);i.volume=ae(s+(n-s)*h,0,1),c<1?window.requestAnimationFrame(a):e&&e()};window.requestAnimationFrame(a)}async function $o({force:n=!1}={}){const t=A.bgMusic;if(!t||!M.musicEnabled||M.entranceOpen&&!n)return!1;if(!t.paused)return t.volume<Ya-.02&&Ql(Ya,500),!0;jl+=1,t.volume=0;try{await t.play()}catch{return!1}return!M.musicEnabled||M.entranceOpen&&!n?(t.pause(),!1):(Ql(Ya,1400),!0)}function WS(){const n=A.bgMusic;if(n){if(n.paused){n.volume=0;return}Ql(0,650,()=>{M.musicEnabled||n.pause()})}}async function Nd(){M.musicEnabled=!M.musicEnabled,Ud(),Vc(),M.musicEnabled?await $o({force:!0})?se("背景音乐已开启",2200):se("浏览器暂时不允许播放，点一下页面任意位置就会继续。",3200):(WS(),se("背景音乐已关闭",2200))}function XS(){A.bgMusic&&(M.musicEnabled=!1,Ud(),Vc(),se("背景音乐没有加载成功，已切换为静音。",3800))}function Xu(){M.musicEnabled&&$o({force:!0}).catch(()=>{})}function Fd(n,t){Ld(),M.lightboxPhotoId&&Zd()}function qS(n,t){M.activeStation=n,M.stationCount=t,Fd()}function YS(n){Id(n)}function $S(n){jc(n)}function qu(n,t,e){if(!Vt||!t)return;const i=hn(n);if(!i||!Number.isFinite(t.angle)||!Number.isFinite(t.y))return;const r=On(t.angle,Gt),s=ae(t.y,1.55,7.4);i.placement={angle:r,y:s},i.station=Qf(r,M.stationCount),Vt.movePhotoCard(i),e&&!i.sample&&Ko(i).then(o=>{o||(M.persistFailed=!0,se("新位置没保存成功，刷新后这段回忆会回到原处"))})}function oi(){Vt&&Vt.setInputEnabled(!M.entranceOpen&&!M.lightboxPhotoId&&!M.manageOpen&&!M.giftOpen)}function tc(){const n=M.photos.length,t=M.manageSelection.size;A.manageSummary.textContent=n===0?"现在还没有回忆星，回到树上添加照片或视频吧。":t>0?`已选 ${t} / ${n} 段回忆`:`共 ${n} 段回忆，勾选后可以一起取下`,A.manageDelete.disabled=t===0,A.manageDelete.textContent=t>0?`取下所选 (${t})`:"取下所选",A.manageSelectAll.disabled=n===0,A.manageSelectAll.textContent=n>0&&t===n?"取消全选":"全选"}function Od(){for(const t of[...M.manageSelection])hn(t)||M.manageSelection.delete(t);if(A.manageList.replaceChildren(),M.photos.length===0){const t=document.createElement("p");t.className="manage-empty",t.textContent="树上的回忆星都被取下来了，重新添加一段回忆吧。",A.manageList.append(t),tc();return}const n=document.createDocumentFragment();for(const t of M.photos){const e=document.createElement("label");e.className="manage-item",e.dataset.photoId=t.id;const i=document.createElement("input");i.type="checkbox",i.className="manage-check",i.checked=M.manageSelection.has(t.id),i.setAttribute("aria-label",`选择：${t.caption||"我们的回忆"}`);const r=document.createElement("span");r.className="manage-thumb";const s=document.createElement("img");s.src=t.src,s.alt="",s.loading="lazy",s.decoding="async",r.append(s);const o=document.createElement("span");o.className="manage-badge",o.textContent=t.kind==="video"?"视频":"照片",r.append(o);const a=document.createElement("span");a.className="manage-copy";const l=document.createElement("strong");l.textContent=t.caption||"我们的回忆";const c=document.createElement("small");c.textContent=t.kind==="video"?"视频回忆":"照片回忆",a.append(l,c),e.append(i,r,a),e.classList.toggle("is-selected",i.checked),n.append(e)}A.manageList.append(n),tc()}function Bd(){M.entranceOpen||(M.lightboxPhotoId&&Hn({restoreFocus:!1}),M.manageOpen=!0,M.manageSelection.clear(),Od(),A.manageModal.classList.add("is-open"),A.manageModal.setAttribute("aria-hidden","false"),oi(),Kn(),window.requestAnimationFrame(()=>{A.manageClose.focus({preventScroll:!0})}))}function ri({restoreFocus:n=!0}={}){M.manageOpen&&(M.manageOpen=!1,M.manageSelection.clear(),A.manageModal.classList.remove("is-open"),A.manageModal.setAttribute("aria-hidden","true"),oi(),n&&A.btnManage&&document.contains(A.btnManage)&&A.btnManage.focus({preventScroll:!0}))}function ZS(){try{const n=window.localStorage.getItem(Kl);if(!n)return null;const t=JSON.parse(n);if(!t||typeof t!="object")return null;const e={title:typeof t.title=="string"?t.title.trim().slice(0,40):"",from:typeof t.from=="string"?t.from.trim().slice(0,24):"",to:typeof t.to=="string"?t.to.trim().slice(0,24):"",message:typeof t.message=="string"?t.message.trim().slice(0,180):""};return e.title||e.from||e.to||e.message?e:null}catch{return null}}function Wc(n){try{n?window.localStorage.setItem(Kl,JSON.stringify(n)):window.localStorage.removeItem(Kl)}catch{}}function zd(){M.giftMeta=null,Wc(null),Xc()}function Xc(){if(!A.giftNote)return;const n=M.giftMeta;if(!n||M.photos.length===0||!n.title&&!n.from&&!n.to&&!n.message){A.giftNote.replaceChildren(),A.giftNote.classList.add("is-hidden");return}const t=n.from||n.to?`${n.from||"一位朋友"} 送给 ${n.to||"你"}`:n.title||"星夜礼物",e=n.message||(n.from||n.to?n.title:"");A.giftNote.replaceChildren();const i=document.createElement("strong");if(i.textContent=t,A.giftNote.append(i),e){const r=document.createElement("span");r.textContent=e,A.giftNote.append(r)}A.giftNote.classList.remove("is-hidden")}function JS(){const n=M.giftMeta||{};A.giftName.value=n.title||"",A.giftTo.value=n.to||"",A.giftFrom.value=n.from||"",A.giftMessage.value=n.message||"";const t=M.photos.length;A.giftSummary.textContent=t===0?"这棵树现在还没有回忆。先挂上照片或视频，再回来把它包成礼物吧。":`当前有 ${t} 段回忆：照片、视频原文件、位置和标题都会装进礼物文件。`,A.giftExport.textContent=t>0?`保存礼物文件 (${t} 段回忆)`:"保存礼物文件",A.giftExportStatus.textContent="",ze()}function Bi(n,t=null){M.giftBusy=n,A.giftExport.disabled=n,A.giftImport.disabled=n,t!==null&&(A.giftExportStatus.textContent=t),ze()}function ec(){M.entranceOpen||(M.lightboxPhotoId&&Hn({restoreFocus:!1}),M.manageOpen&&ri({restoreFocus:!1}),M.giftOpen=!0,M.cloudMessage="",JS(),A.giftModal.classList.add("is-open"),A.giftModal.setAttribute("aria-hidden","false"),oi(),Kn(),window.requestAnimationFrame(()=>{A.giftClose.focus({preventScroll:!0})}))}function Tr({restoreFocus:n=!0}={}){M.giftOpen&&(M.giftBusy||(M.giftOpen=!1,A.giftModal.classList.remove("is-open"),A.giftModal.setAttribute("aria-hidden","true"),oi(),n&&A.btnGift&&document.contains(A.btnGift)&&A.btnGift.focus({preventScroll:!0})))}function kd(){return{title:A.giftName.value.trim().slice(0,40),from:A.giftFrom.value.trim().slice(0,24),to:A.giftTo.value.trim().slice(0,24),message:A.giftMessage.value.trim().slice(0,180)}}async function Hd(){if(M.giftBusy)return;if(M.photos.length===0){A.giftExportStatus.textContent="这棵树还是空的，先挂几张照片或视频再送出去吧。";return}const n=M.giftOpen?kd():M.giftMeta||{title:"星夜礼物"};Bi(!0,"正在把照片、视频和祝福装进礼物…");try{const t=new Map;for(const a of M.photos){if(a.kind!=="video")continue;let l=a.videoBlob;if(l instanceof Blob||(l=await Bc(a.id)),!(l instanceof Blob))throw new Error(`视频「${a.caption||"未命名"}」没有找到原文件`);t.set(a.id,{bytes:new Uint8Array(await l.arrayBuffer()),type:l.type||"video/mp4"})}const e=ES({photos:M.photos,stationCount:M.stationCount,meta:n,videoBytes:t}),i=AS(n),r=new Blob([e],{type:"application/zip"}),s=URL.createObjectURL(r),o=document.createElement("a");o.href=s,o.download=i,o.style.display="none",document.body.append(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),6e4),M.giftMeta=n,Wc(n),Xc(),A.giftExportStatus.textContent=`已保存礼物文件（${M.photos.length} 段回忆）。把它发给${n.to||"对方"}吧。`,se(`礼物文件已保存 · ${M.photos.length} 段回忆`,4200)}catch(t){const e=t?.message||"礼物打包失败";A.giftExportStatus.textContent=e,se(e,4600)}finally{Bi(!1)}}function Gd(){M.giftBusy||(A.giftFileInput.value="",A.giftFileInput.click())}async function qc(n){const t=[];let e=0;for(const r of n.photos){if(t.length>=wr){e+=1;continue}try{const s=await Wo(r.src),o={...r,image:s,sample:!1,kind:r.kind==="video"?"video":"photo",caption:Xo(r.caption||"")||"我们的回忆"};o.kind==="video"&&r.videoBlob instanceof Blob&&(o.videoBlob=r.videoBlob),t.push(o)}catch{e+=1}}if(t.length===0&&n.photos.length>0)throw new Error("礼物里的图片都读不出来，当前这棵树没有改变");M.treeReplacing=!0,M.lightboxPhotoId&&Hn({restoreFocus:!1}),M.manageOpen&&ri({restoreFocus:!1});for(const r of M.photos)r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null),r.sample||await zc(r.id).catch(()=>{});M.photos=[],M.selectedPhotoId=null,Vt?.setSelectedPhoto(null),Ps(),M.stationCount=Math.max(Do,Math.min(10,Number.isInteger(n.stationCount)?n.stationCount:Do));const i=new Set;for(const r of t){(!r.id||i.has(r.id))&&(r.id=Jf("gift")),i.add(r.id);const s=td(r,M.photos,M.stationCount);if(!s){e+=1;continue}M.photos.push(s.photo),M.stationCount=s.stationCount,await Ko(s.photo)||(M.persistFailed=!0)}return M.giftMeta=n.meta&&(n.meta.title||n.meta.from||n.meta.to||n.meta.message)?{...n.meta}:null,Wc(M.giftMeta),Fs({focusStation:0,animated:!1}),M.treeReplacing=!1,{added:M.photos.length,failed:e}}async function Vd(){const n=A.giftFileInput.files?.[0];if(!(!n||M.giftBusy)){Bi(!0,"正在读取礼物文件…");try{if(n.size>xd)throw new Error("礼物文件太大，无法在这台设备上打开");const t=new Uint8Array(await n.arrayBuffer()),e=TS(t);if(M.photos.length>0&&!window.confirm(`收下这份礼物会替换树上现有的 ${M.photos.length} 段回忆。

如果现有的树也要留着，请先取消并保存一份自己的礼物文件。

继续收下吗？`)){A.giftExportStatus.textContent="已取消，当前这棵树没有改变。";return}Ns({updateUrl:!0}),A.giftExportStatus.textContent=`正在把 ${e.photos.length} 段回忆挂上树…`;const i=await qc(e);Bi(!1),Tr({restoreFocus:!1});const r=e.meta.message||e.meta.title;se(i.failed>0?`礼物收下了，但有 ${i.failed} 段回忆没能读取`:r?`收到礼物：${r}`:"礼物收下了，星星都挂好了",5200)}catch(t){const e=t?.message||"礼物文件打不开";A.giftExportStatus.textContent=e,Bi(!1),se(e,4600)}finally{M.giftBusy=!1,A.giftExport.disabled=!1,A.giftImport.disabled=!1,A.giftFileInput.value=""}}}function Yc(n){try{const t=new URL(window.location.href);t.searchParams.delete("tree"),t.hash=n?`t=${n}`:"",window.history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function Ns({updateUrl:n=!1}={}){M.cloud=null,M.cloudPending=!1,M.cloudMessage="",n&&Yc(""),ze()}function ze(){if(!A.giftCloudCreate)return;const n=!!(M.cloud&&M.cloud.code);A.giftCloudResult.classList.toggle("is-hidden",!n),A.giftCloudNew.classList.add("is-hidden"),A.giftCloudCreate.textContent=n?"重新生成并复制礼物链接":"生成并复制礼物链接";const t=!!(M.giftBusy||M.cloudBusy);A.giftCloudCreate.disabled=t,A.giftCloudNew.disabled=!0,A.giftCopy.disabled=!n||t,n&&(A.giftLink.value=Cd(M.cloud.code)),M.cloudBusy?A.giftCloudStatus.textContent=M.cloudMessage||"正在把照片和视频上传到礼物链接…":M.cloudMessage?A.giftCloudStatus.textContent=M.cloudMessage:n?A.giftCloudStatus.textContent="这是一条礼物快照链接：对方打开即可观看；对方添加照片或视频后，可以再生成一条新链接发回来。":A.giftCloudStatus.textContent=""}async function Wd(){if(!M.cloud||!M.cloud.code)return!1;const n=Cd(M.cloud.code);let t=!1;try{navigator.clipboard&&navigator.clipboard.writeText&&(await Promise.race([navigator.clipboard.writeText(n),new Promise((e,i)=>window.setTimeout(()=>i(new Error("clipboard timeout")),1200))]),t=!0)}catch{t=!1}if(!t)try{A.giftLink.focus({preventScroll:!0}),A.giftLink.select(),t=document.execCommand("copy")}catch{t=!1}return t}async function Yu(n){if(n.videoBlob instanceof Blob)return n.videoBlob;const t=await Bc(n.id);return t instanceof Blob&&(n.videoBlob=t),t instanceof Blob?t:null}function $c(){!M.cloud||!M.cloud.code||(M.cloudMessage="这棵树有新改动。再点「重新生成并复制礼物链接」，对方才能打开看到更新后的树。",M.giftOpen&&ze())}async function nc(){if(M.giftBusy||M.cloudBusy)return;if(M.photos.length===0){M.cloudMessage="树上还没有回忆，先挂上照片或视频再生成链接。",ze();return}const n=M.giftOpen?kd():M.giftMeta||{title:"星夜礼物"};Bi(!0),M.cloudBusy=!0,M.cloudMessage="正在准备礼物链接…",ze();try{let t=0;for(const s of M.photos){const o=s.kind==="video"?await Yu(s):null;if(s.kind==="video"&&!o)throw new Error(`视频「${s.caption||"未命名"}」没有找到原文件`);t+=IS(s.src,o)}if(t>zu){const s=Math.round(zu/1024/1024);throw new Error(`一条礼物链接最多装 ${s} MB 的照片和视频（这棵树约 ${(t/1024/1024).toFixed(1)} MB）。更大的视频请用「保存礼物文件」。`)}for(let s=0;s<M.photos.length;s+=1){const o=M.photos[s];if(o.linkMedia&&o.linkMedia.coverUrl&&(o.kind!=="video"||o.linkMedia.videoUrl))continue;M.cloudMessage=`正在上传 ${s+1} / ${M.photos.length} 段回忆…`,ze();const l=o.kind==="video"?await Yu(o):null;o.linkMedia=await DS({src:o.src,kind:o.kind,videoBlob:l,id:`${o.id||"memory"}-${s}`,onProgress:c=>{M.cloudMessage=`正在上传 ${s+1} / ${M.photos.length} 段回忆 · ${c==="video"?"视频原文件":"封面"}…`,ze()}})}const e=US({photos:M.photos.map(s=>({...s,linkMedia:s.linkMedia})),stationCount:M.stationCount,meta:n}),i=OS(e);M.cloud={code:i},Yc(i),M.cloudMessage="正在生成并复制链接…",ze();const r=await Wd();M.cloudMessage=`${r?"礼物链接已复制。":"请点上面的输入框或「复制链接」手动复制。"}对方打开就能看到这棵树；对方可以继续添加照片或视频，再重新生成一条新链接发回来。链接里的媒体由第三方匿名文件托管保存，请只发给信任的人。`,se(r?"在线礼物链接已复制":"在线礼物链接已生成",4200)}catch(t){M.cloudMessage=t?.message||"生成礼物链接失败",se(M.cloudMessage,5400)}finally{M.cloudBusy=!1,Bi(!1),ze()}}async function $u(){const n=Rd();if(!n)return!1;se("正在打开礼物链接…",1e4);try{const t=await kS(n);return M.photos.length>0&&!window.confirm(`打开这条礼物链接会替换当前浏览器里的 ${M.photos.length} 段回忆。

如果原来的树也要留着，请先取消并保存一份自己的礼物文件。

继续打开吗？`)?(M.cloudMessage="已取消，当前这棵树没有改变。",ze(),!1):(Ns({updateUrl:!1}),await qc(t),M.cloud={code:n},Yc(n),M.cloudMessage="礼物链接已打开。想继续添加就点「添加回忆」；加完后点礼物图标，再「重新生成并复制礼物链接」发出去。",ze(),M.entranceOpen&&Br(),se("礼物链接已打开，可以继续添加照片或视频",4400),!0)}catch(t){return M.cloudMessage=t?.message||"这份礼物链接打不开",ze(),se(`礼物链接打不开：${M.cloudMessage}`,5600),!1}}function Xd(){const n=new Set(M.manageSelection);if(n.size===0)return;M.lightboxPhotoId&&Hn({restoreFocus:!1});for(const i of n){const r=hn(i);r&&(r.sample||zc(i).catch(()=>{}),r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null))}M.photos=M.photos.filter(i=>!n.has(i.id)),M.stationCount=ed(M.photos,M.stationCount),M.photos.length===0?(zd(),Ns({updateUrl:!0})):$c(),M.manageSelection.clear(),M.selectedPhotoId&&n.has(M.selectedPhotoId)&&(M.selectedPhotoId=null,Vt.setSelectedPhoto(null),Ps());let t=ae(M.activeStation,0,M.stationCount-1);if(Ds(M.photos,M.stationCount)[t]===0){const i=nd(M.photos,M.stationCount,t);t=i>=0?i:0}Fs({focusStation:t,animated:!0}),ri({restoreFocus:!0}),se(`已取下 ${n.size} 段回忆`)}function qd(n){A.entranceError.textContent=n,A.entranceError.classList.remove("is-hidden")}function Fo(){A.entranceError.classList.add("is-hidden"),A.entranceError.textContent=""}function Ui(n){const t=A.enterCamera.querySelector("span");A.enterCamera.disabled=n,A.enterBrowse.disabled=n,A.enterCamera.classList.toggle("is-busy",n),A.enterCamera.setAttribute("aria-busy",n?"true":"false"),t&&(t.textContent=n?"正在打开摄像头…":"开启手势 · 进入星海")}function Br(){M.entranceOpen&&(M.treeShowActive&&Zo(),M.entranceOpen=!1,A.entrance.classList.add("is-closed"),A.entrance.setAttribute("aria-hidden","true"),document.body.classList.remove("entrance-open"),document.body.classList.add("ui-reveal"),window.setTimeout(()=>{A.entrance.hidden=!0},900),oi(),GS(),$o().catch(()=>{}))}function Zo(){const n=M.treeShowActive;M.treeShowActive=!1,Vt?.finishTreeShow(),document.body.classList.remove("tree-show-active"),A.skipTreeShow?.setAttribute("aria-hidden","true"),A.skipTreeShow?.blur?.(),A.merryChristmas?.classList.add("is-visible"),n&&A.entrance?.setAttribute("aria-hidden","false")}function Jo(){return M.cameraPhase==="requesting"||M.cameraPhase==="loading"}async function KS(){if(M.lastCameraStart="entrance",M.cameraPhase==="active"){Br();return}if(!(Jo()||!Ke)){Fo(),Ui(!0);try{await Ke.start()}catch(n){M.entranceOpen&&qd(rd(n)),Ui(!1)}}}async function ic(){if(M.lastCameraStart="panel",!(Jo()||M.cameraPhase==="active"||!Ke))try{await Ke.start()}catch(n){M.cameraPhase!=="error"&&rc("error",n)}}const jS=new Set(["requesting","loading","active"]);function Zc(n=M.cameraPhase){return jS.has(n)}function Jc(n=M.cameraPhase){if(!A.btnCamera)return;const t=Zc(n),e=n==="requesting"||n==="loading";A.btnCamera.classList.toggle("is-on",t),A.btnCamera.classList.toggle("is-off",!t),A.btnCamera.setAttribute("aria-pressed",String(t)),A.btnCamera.setAttribute("aria-label",t?e?"摄像头正在打开，点击可取消":"摄像头：开":"摄像头：关"),A.btnCamera.title=t?e?"取消打开摄像头":"关闭摄像头":"开启摄像头"}function Oo(){if(!Ke)return;const n=Jo();Ke.stop(),se(n?"已取消打开摄像头":"摄像头已关闭，手势也一起停止",2400)}function Yd(){if(!M.entranceOpen){if(Zc()){Oo();return}ic()}}const QS={idle:A.cameraIdle,loading:A.cameraLoading,live:A.cameraLive,error:A.cameraError};function mr(n,t={}){A.cameraPanel.dataset.state=n;for(const[e,i]of Object.entries(QS))i.classList.toggle("is-hidden",e!==n);n==="loading"&&(t.title&&(A.cameraLoadingTitle.textContent=t.title),t.text&&(A.cameraLoadingText.textContent=t.text))}function Ps(){if(!(M.cameraPhase==="active"&&!M.entranceOpen&&!M.lightboxPhotoId)){A.gestureSelection.classList.add("is-hidden");return}A.gestureSelection.classList.remove("is-hidden");const t=M.selectedPhotoId?hn(M.selectedPhotoId):null,e=M.photos.length===0;if(t){A.gestureThumb.hidden=!1,A.gestureThumb.getAttribute("src")!==t.src&&(A.gestureThumb.src=t.src),A.gestureThumb.alt="";const r=`已标记 · ${t.kind==="video"?"视频 · ":""}${t.caption||"我们的回忆"}`;A.gestureSelectionLabel.textContent!==r&&(A.gestureSelectionLabel.textContent=r);const s=t.kind==="video"?"比个 OK 播放这段视频":"比个 OK 打开这张照片";A.gestureSelectionHint.textContent!==s&&(A.gestureSelectionHint.textContent=s)}else{A.gestureThumb.hidden=!0,A.gestureSelectionLabel.textContent!=="手势后台运行中"&&(A.gestureSelectionLabel.textContent="手势后台运行中");const r=e?"先点右上角「添加回忆」，再用手势打开":"把想看的回忆星移到画面中央";A.gestureSelectionHint.textContent!==r&&(A.gestureSelectionHint.textContent=r)}}function t1(){if(!Vt)return;if(!(M.cameraPhase==="active"&&!M.entranceOpen&&!M.lightboxPhotoId)){M.selectedPhotoId!==null&&(M.selectedPhotoId=null,Vt.setSelectedPhoto(null)),Ps();return}const t=Vt.pickCenteredPhoto({currentId:M.selectedPhotoId});t!==M.selectedPhotoId&&(M.selectedPhotoId=t,Vt.setSelectedPhoto(t)),Ps()}function as(n){const t=!!n;A.cameraPanel.classList.toggle("is-background",t),A.cameraPanel.setAttribute("aria-hidden","false"),A.cameraPanel.setAttribute("aria-label",t?"摄像头预览，手势在后台识别":"摄像头手势控制"),document.body.classList.toggle("gesture-background",t),t||(M.selectedPhotoId!==null&&(M.selectedPhotoId=null,Vt&&Vt.setSelectedPhoto(null)),Ps())}function e1(){if(M.cameraPhase!=="active"||M.entranceOpen||M.lightboxPhotoId)return;const n=hn(M.selectedPhotoId);if(!n){se(M.photos.length===0?"先点右上角「添加回忆」，把第一颗回忆星挂上去":"先把想看的回忆星移到画面中央，再比 OK");return}jc(n.id,{fromGesture:!0})}function Mr(n){let t="idle",e="伸出手掌，开始互动";n.hasHand?n.mode==="ok"?(t="ok",e="OK · 正在打开标记的回忆"):n.mode==="zoom-in"?(t="zoom-in",e="一根手指 · 正在放大"):n.mode==="zoom-out"?(t="zoom-out",e="握拳 · 正在缩小"):n.mode==="navigate"?(t="navigate",e=M.lightboxPhotoId?"观看中 · 同时移动照片":"斜着移动 · 同时转动和上下移动"):n.mode==="rotate"?(t="rotate",e=M.lightboxPhotoId?n.twoFinger?"观看中 · 双指左右挥动退出":"观看中 · 左右移动照片":"左右移动 · 转动星夜"):n.mode==="pan"?(t="pan",e=M.lightboxPhotoId?"观看中 · 上下移动照片":"上下移动 · 移动画面"):n.pointerActive?e=M.lightboxPhotoId?"观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出":"左右移动转动 · 上下移动画面":e="左右移动转动 · 握拳缩小":n.hadHand&&(e="把手放回画面里"),A.cameraLive.dataset.gesture=t,e!==M.gestureLabel&&(M.gestureLabel=e,A.camStatus.textContent=e)}function rc(n,t){if(M.cameraPhase=n,Jc(n),n==="requesting"){as(!1),mr("loading",{title:"正在唤醒摄像头…",text:"请在浏览器弹窗中允许使用摄像头"}),M.entranceOpen&&(Fo(),Ui(!0));return}if(n==="loading"){as(!1),mr("loading",{title:"正在准备手势识别…",text:"第一次打开会下载约 18 MB 的手势模型并预热，之后会使用浏览器缓存；显卡不兼容时会自动切换兼容模式"}),M.entranceOpen&&Ui(!0);return}if(n==="active"){M.cameraError=null,mr("live"),as(!0),Ui(!1),Mr({hasHand:!1,hadHand:!1,mode:"idle"}),M.entranceOpen&&(Fo(),Br()),Ke&&!Ke.workerReady?se("摄像头已打开 · 手势模型还在后台加载，先用触摸或鼠标也可以",5200):se(M.photos.length===0?"手势已在后台运行 · 先点右上角「添加回忆」":"手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开");return}if(n==="error"){const e=rd(t);M.cameraError=e,A.cameraErrorText.textContent=e,as(!1),mr("error"),Ui(!1),M.entranceOpen?qd(e):se(e,4600);return}n==="stopped"&&(as(!1),mr("idle"),Ui(!1),Mr({hasHand:!1,hadHand:!1,mode:"idle"}))}function Kn(){M.gestureRotationAccum=0,M.gestureRotationSign=0}function Zu(n){if(M.manageOpen||M.giftOpen){Kn(),Mr(n);return}if(M.lightboxPhotoId){const t=M.lightboxZoom>1.0001;n.hasHand&&n.waveTriggered?(M.gestureCooldownUntil=performance.now()+HS,Hn()):n.hasHand&&(n.mode==="zoom-in"||n.mode==="zoom-out")?$d(n.zoom):n.hasHand&&t&&(!n.twoFinger&&n.rotate!==0&&sc(-n.rotate/id.rotateSensitivity,0),n.pan!==0&&sc(0,n.pan)),Kn(),Mr(n);return}if((!n.hasHand||n.resetting||n.paused||performance.now()<M.gestureCooldownUntil)&&Kn(),!n.hasHand||performance.now()<M.gestureCooldownUntil){Mr(n);return}if(!M.entranceOpen&&n.hasHand)if(n.okTriggered)Kn(),e1();else{const t=n.rotate!==0,e=n.pan!==0;t&&(Kn(),Vt.rotateBy(n.rotate)),e&&(Kn(),Vt.panByNormalized(n.pan,1)),!t&&!e&&n.zoom!==1&&(n.mode==="zoom-in"||n.mode==="zoom-out")&&Vt.zoomBy(n.zoom)}else(!n.hasHand||M.entranceOpen)&&Kn();Mr(n)}async function n1(){M.photos=[],M.stationCount=Do;const n=await qy();for(const t of n){if(M.photos.length>=wr)break;if(!t||!t.src||M.photos.some(o=>o.id===t.id))continue;let e;try{e=await Wo(t.src)}catch{continue}const i=t.kind==="video"?"video":"photo",r={id:t.id,src:t.src,caption:Xo(t.caption||"")||"我们的回忆",sample:!1,kind:i,station:t.station,placement:t.placement,createdAt:t.createdAt||Date.now(),image:e};i==="video"&&t.videoBlob instanceof Blob&&(r.videoBlob=t.videoBlob);const s=td(r,M.photos,M.stationCount);s&&(M.photos.push(s.photo),M.stationCount=s.stationCount)}}function Fs({focusStation:n=null,animated:t=!0}={}){Vt.applyPhotos(M.photos,M.stationCount,{focusStation:n,immediate:!t,preserveStation:!0}),Ld()}async function Ko(n){if(!n||n.sample)return!0;try{return await Yy({id:n.id,caption:n.caption,src:n.src,kind:n.kind==="video"?"video":"photo",station:n.station,placement:n.placement,videoBlob:n.kind==="video"?n.videoBlob:null,createdAt:n.createdAt}),M.cloud&&M.cloud.code&&!M.treeReplacing&&$c(),!0}catch{return!1}}async function Kc(n){const t=Array.from(n||[]);if(t.length===0)return;if(M.uploadBusy){se("正在把回忆藏进星星，稍等一下…");return}const e=t.filter(f=>GM(f));if(e.length===0){se("这些文件不是图片或视频，换 JPG / PNG / WebP / MP4 / WebM 试试。");return}const i=Math.max(0,wr-M.photos.length);if(i===0){se(`星海里已经藏满 ${wr} 段回忆啦，点开一颗星星可以把它取下来。`,4600);return}M.uploadBusy=!0,M.persistFailed=!1,A.btnUpload.disabled=!0;let r=e,s=0;r.length>i&&(s=r.length-i,r=r.slice(0,i));const o=[];let a=0,l="";for(const f of r){if(M.photos.length>=wr){s+=1;continue}try{const d=await qM(f),g=await Wo(d.src);let v=jf(M.photos,M.stationCount);if(!v){s+=1;continue}M.photos.length===0&&v.station===Vt.getStationIndex()&&M.stationCount>1&&(v={station:(v.station+1)%M.stationCount,stationCount:v.stationCount});const m={id:Jf("memory"),src:d.src,caption:d.caption,sample:!1,kind:d.kind==="video"?"video":"photo",station:v.station,createdAt:d.createdAt,image:g};m.kind==="video"&&(m.videoBlob=d.videoBlob),M.photos.push(m),M.stationCount=v.stationCount,o.push(m),await Ko(m)||(M.persistFailed=!0)}catch(d){a+=1,!l&&d?.message&&(l=d.message)}}if(M.uploadBusy=!1,A.btnUpload.disabled=!1,o.length===0){l?se(`${l}。试试 JPG / PNG / WebP / MP4 / WebM 格式。`,4600):se("这些回忆没有添加成功，再试一次吧。");return}M.lightboxPhotoId&&Hn(),M.entranceOpen&&(Fo(),Br()),Fs({focusStation:o[0].station,animated:!0}),Vt.beginReceiveRotation(o[0].id,{duration:1.9});const c=o.map(f=>f.id);Vt.launchPhotoMeteors(c,{startDelay:.3,stagger:c.length>8?.14:.22});const h=[];a>0&&h.push(`${a} 项读取失败${l?`（${l}）`:""}`),s>0&&h.push(`${s} 项超出容量未添加`),M.persistFailed&&h.push("浏览器没有保存成功，刷新后需要重新添加");let u=o.length===1?"流星划过 · 回忆正落进星星里":`流星划过 · ${o.length} 段回忆正落进星星里`;h.length>0&&(u+=`（${h.join("，")}）`),se(u,4600)}function Vi(){if(window.clearTimeout(Mi),Mi=null,!Er)return;const n=hn(Er);if(Er=null,!n)return;const t=(A.lightboxCaption.value.trim()||"我们的回忆").slice(0,Hl);n.caption=t,M.lightboxPhotoId===n.id&&(A.lightboxCaption.value=t,A.lightboxImg.alt=t,n.kind==="video"&&A.lightboxVideo.setAttribute("aria-label",t||"视频")),Vt&&Vt.syncPhotoCards(M.photos,M.stationCount),n.sample||Ko(n).then(e=>{e||se("标题改好了，但浏览器没有保存成功。",3e3)})}function i1(){const n=A.lightboxViewport;if(!n)return{width:320,height:320};const t=Math.max(80,n.clientWidth-Wu),e=Math.max(80,n.clientHeight-Wu);let i=1;A.lightboxVideo&&!A.lightboxVideo.hidden&&A.lightboxVideo.videoWidth>0&&A.lightboxVideo.videoHeight>0?i=A.lightboxVideo.videoWidth/A.lightboxVideo.videoHeight:A.lightboxImg&&!A.lightboxImg.hidden&&A.lightboxImg.naturalWidth>0&&A.lightboxImg.naturalHeight>0&&(i=A.lightboxImg.naturalWidth/A.lightboxImg.naturalHeight),i=ae(i,.25,4);let r,s;return i>=1?(r=Math.min(t,e*i),s=r/i):(s=Math.min(e,t/i),r=s*i),{width:Math.max(1,r),height:Math.max(1,s)}}function Hi(n=null){if(!A.lightboxViewport||!A.lightboxImg)return;const t=ae(M.lightboxZoom,1,Pd);M.lightboxZoom=t;const e=A.lightboxViewport,i=i1(),r=i.width*t,s=i.height*t;for(const a of[A.lightboxImg,A.lightboxVideo])a&&(a.style.width=`${r.toFixed(2)}px`,a.style.height=`${s.toFixed(2)}px`,a.style.transform="");const o=t>1.0001;e.classList.toggle("is-zoomed",o),n&&o?(e.scrollLeft=n.x*e.scrollWidth-e.clientWidth/2,e.scrollTop=n.y*e.scrollHeight-e.clientHeight/2):o||(e.scrollLeft=0,e.scrollTop=0)}function jo(){M.lightboxZoom=1,M.lightboxPanX=0,M.lightboxPanY=0,M.lightboxDrag=null,A.lightboxViewport?.classList.remove("is-panning"),Hi()}function $d(n){if(!M.lightboxPhotoId||!Number.isFinite(n)||n<=0)return;const t=A.lightboxViewport;let e={x:.5,y:.5};t&&M.lightboxZoom>1.0001&&t.scrollWidth>0&&t.scrollHeight>0&&(e={x:(t.scrollLeft+t.clientWidth/2)/t.scrollWidth,y:(t.scrollTop+t.clientHeight/2)/t.scrollHeight});const i=ae(M.lightboxZoom*n,1,Pd);Math.abs(i-M.lightboxZoom)<1e-5||(M.lightboxZoom=i,Hi(e))}function sc(n,t){if(!M.lightboxPhotoId||M.lightboxZoom<=1.0001||!Number.isFinite(n)||!Number.isFinite(t))return;const e=A.lightboxViewport;e&&(e.scrollLeft-=n*e.clientWidth,e.scrollTop-=t*e.clientHeight)}function r1(n){if(!M.lightboxPhotoId||M.lightboxZoom<=1.0001)return;const t=A.lightboxViewport;if(t&&!(n.pointerType==="mouse"&&n.button!==0)){M.lightboxDrag={pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,scrollLeft:t.scrollLeft,scrollTop:t.scrollTop},t.classList.add("is-panning");try{A.lightboxImg.setPointerCapture(n.pointerId)}catch{}n.preventDefault()}}function s1(n){const t=M.lightboxDrag;if(!t||t.pointerId!==n.pointerId)return;const e=A.lightboxViewport;e&&(e.scrollLeft=t.scrollLeft-(n.clientX-t.startX),e.scrollTop=t.scrollTop-(n.clientY-t.startY),n.preventDefault())}function Ju(n){const t=M.lightboxDrag;if(!(!t||t.pointerId!==n.pointerId)){M.lightboxDrag=null,A.lightboxViewport?.classList.remove("is-panning");try{A.lightboxImg.releasePointerCapture(n.pointerId)}catch{}}}function Zd(){if(!M.lightboxPhotoId)return;const n=hn(M.lightboxPhotoId);if(!n)return;const t=M.photos.findIndex(i=>i.id===n.id);A.lightboxCount.textContent=`${t+1} / ${M.photos.length}`,A.lightboxStation.textContent=n.kind==="video"?"视频回忆":"照片回忆";const e=M.photos.length<=1;A.lightboxPrev.disabled=e,A.lightboxNext.disabled=e}function Qo({clearSource:n=!1}={}){const t=A.lightboxVideo;t&&(t.pause(),n&&(t.getAttribute("src")&&(t.removeAttribute("src"),t.removeAttribute("poster"),t.load()),t.dataset.photoId="",t.hidden=!0))}function oc(n){A.lightboxVideo.hidden=!0,A.lightboxImg.hidden=!1,A.lightboxImg.src!==n.src&&(A.lightboxImg.src=n.src),A.lightboxImg.alt=n.caption||"视频封面",Hi()}async function o1(n){const t=++M.lightboxVideoToken;Qo({clearSource:!0}),A.lightboxImg.hidden=!0,A.lightboxVideo.hidden=!1,A.lightboxVideo.dataset.photoId=n.id,A.lightboxVideo.poster=n.src;try{let e=n.videoBlob;if(e instanceof Blob||(e=await Bc(n.id),e instanceof Blob&&(n.videoBlob=e)),t!==M.lightboxVideoToken||M.lightboxPhotoId!==n.id)return;if(!(e instanceof Blob)){oc(n),se("这段视频的文件没有找到，只能先看封面。",3600);return}n.videoUrl||(n.videoUrl=URL.createObjectURL(e)),A.lightboxVideo.src=n.videoUrl,A.lightboxVideo.load();const i=A.lightboxVideo.play?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{t===M.lightboxVideoToken&&M.lightboxPhotoId===n.id&&(oc(n),se("这段视频暂时无法播放，只能看到封面。",3600))}}function Jd(){if(!M.lightboxPhotoId)return;const n=hn(M.lightboxPhotoId);n&&(n.kind==="video"?(A.lightbox.setAttribute("aria-label","查看视频"),A.lightboxVideo.setAttribute("aria-label",n.caption||"视频"),o1(n)):(M.lightboxVideoToken+=1,Qo({clearSource:!0}),A.lightbox.setAttribute("aria-label","查看照片"),A.lightboxVideo.setAttribute("aria-label","视频"),A.lightboxImg.hidden=!1,A.lightboxImg.src!==n.src&&(A.lightboxImg.src=n.src),A.lightboxImg.alt=n.caption||"照片"),A.lightboxCaption.value=n.caption||"我们的回忆",A.lightboxCaption.title="点击可以修改回忆标题",Zd(),Hi())}function jc(n,{fromGesture:t=!1}={}){!hn(n)||M.entranceOpen||(M.manageOpen&&ri({restoreFocus:!1}),Vi(),M.lightboxPhotoId=n,jo(),M.lightboxReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,Jd(),window.clearTimeout(Oi),A.lightbox.classList.toggle("from-gesture",t),A.lightbox.classList.add("is-open"),t&&(Oi=window.setTimeout(()=>{A.lightbox.classList.remove("from-gesture"),Oi=null},700)),A.lightbox.setAttribute("aria-hidden","false"),oi(),Be(),window.requestAnimationFrame(()=>{A.lightboxClose.focus({preventScroll:!0}),M.lightboxPhotoId&&Hi()}))}function Hn({restoreFocus:n=!0,skipCaption:t=!1}={}){if(M.lightboxPhotoId){if(t||Vi(),window.clearTimeout(Mi),Mi=null,Er=null,M.lightboxPhotoId=null,M.lightboxVideoToken+=1,jo(),Qo({clearSource:!0}),A.lightboxImg.hidden=!1,window.clearTimeout(Oi),Oi=null,A.lightbox.classList.remove("is-open","from-gesture"),A.lightbox.setAttribute("aria-hidden","true"),document.activeElement===A.lightboxCaption&&A.lightboxCaption.blur(),oi(),n&&M.lightboxReturnFocus&&document.contains(M.lightboxReturnFocus)){const e=M.lightboxReturnFocus;typeof e.focus=="function"&&e.focus({preventScroll:!0})}M.lightboxReturnFocus=null}}function Ls(n){if(!M.lightboxPhotoId)return;Vi();const t=M.photos.findIndex(i=>i.id===M.lightboxPhotoId);if(t<0||M.photos.length===0)return;const e=(t+n+M.photos.length)%M.photos.length;M.lightboxPhotoId=M.photos[e].id,jo(),Jd(),A.lightboxCaption.blur(),hn(M.lightboxPhotoId)?.kind==="video"&&A.lightboxClose.focus({preventScroll:!0})}function Kd(){const n=M.lightboxPhotoId;if(!n)return;const t=hn(n);if(!t)return;window.clearTimeout(Mi),Mi=null,Er=null,M.photos=M.photos.filter(r=>r.id!==n),t.sample||zc(n).catch(()=>{}),M.stationCount=ed(M.photos,M.stationCount),M.lightboxPhotoId=null,M.lightboxVideoToken+=1,jo(),Qo({clearSource:!0}),t.videoUrl&&(URL.revokeObjectURL(t.videoUrl),t.videoUrl=null),window.clearTimeout(Oi),Oi=null,A.lightbox.classList.remove("is-open","from-gesture"),A.lightbox.setAttribute("aria-hidden","true"),document.activeElement===A.lightboxCaption&&A.lightboxCaption.blur(),oi();let e=ae(M.activeStation,0,M.stationCount-1);if(Ds(M.photos,M.stationCount)[e]===0){const r=nd(M.photos,M.stationCount,e);e=r>=0?r:0}M.photos.length===0&&(zd(),Ns({updateUrl:!0})),Fs({focusStation:e,animated:!0}),M.photos.length>0&&$c(),se(M.photos.length===0?"回忆已取下，可以随时添上新的回忆星":"这段回忆已从星星里取回")}function a1(){const n=hn(M.lightboxPhotoId);n&&(Er=n.id,window.clearTimeout(Mi),Mi=window.setTimeout(()=>Vi(),420))}function l1(n){n.key==="Enter"&&(n.preventDefault(),A.lightboxCaption.blur(),Vi())}function c1(){A.prevStation.addEventListener("click",()=>{Vt.rotateBy(No),Be()}),A.nextStation.addEventListener("click",()=>{Vt.rotateBy(-No),Be()}),A.zoomOut.addEventListener("click",()=>{Vt.zoomBy(1/1.16),Be()}),A.zoomIn.addEventListener("click",()=>{Vt.zoomBy(1.16),Be()}),A.zoomReadout.addEventListener("click",()=>{Vt.resetZoom(),Be()}),A.btnUpload.addEventListener("click",()=>{A.fileInput.click()}),A.fileInput.addEventListener("change",()=>{const n=A.fileInput.files;n&&n.length>0&&Kc(n),A.fileInput.value=""}),A.enterCamera.addEventListener("click",KS),A.enterBrowse.addEventListener("click",()=>{Jo()||Br()}),A.startCamera.addEventListener("click",ic),A.retryCamera.addEventListener("click",ic),A.stopCamera.addEventListener("click",Oo),A.gestureSelectionStop.addEventListener("click",Oo),A.btnCamera.addEventListener("click",Yd),A.dismissCameraError.addEventListener("click",()=>{M.cameraPhase="idle",M.cameraError=null,mr("idle"),Jc("idle")}),A.btnManage.addEventListener("click",Bd),A.manageClose.addEventListener("click",()=>ri()),A.manageCancel.addEventListener("click",()=>ri()),A.manageDelete.addEventListener("click",Xd),A.manageSelectAll.addEventListener("click",()=>{const n=M.photos.length>0&&M.manageSelection.size===M.photos.length;M.manageSelection=n?new Set:new Set(M.photos.map(t=>t.id)),Od()}),A.manageList.addEventListener("change",n=>{const t=n.target instanceof HTMLElement?n.target.closest(".manage-check"):null;if(!t)return;const e=t.closest(".manage-item"),i=e?.dataset.photoId;i&&(t.checked?M.manageSelection.add(i):M.manageSelection.delete(i),e.classList.toggle("is-selected",t.checked),tc())}),A.manageModal.addEventListener("click",n=>{n.target===A.manageModal&&ri()}),A.btnGift.addEventListener("click",ec),A.enterGift.addEventListener("click",()=>{M.entranceOpen&&Br(),ec()}),A.giftClose.addEventListener("click",()=>Tr()),A.giftCancel.addEventListener("click",()=>Tr()),A.giftModal.addEventListener("click",n=>{n.target===A.giftModal&&Tr()}),A.giftExport.addEventListener("click",Hd),A.giftImport.addEventListener("click",Gd),A.giftFileInput.addEventListener("change",Vd),A.giftCloudCreate.addEventListener("click",()=>nc()),A.giftCloudNew.addEventListener("click",()=>nc()),A.giftCopy.addEventListener("click",async()=>{const n=await Wd();M.cloud&&(M.cloudMessage=n?"链接已复制。这是当前树的快照；对方添加后需要再生成一条新链接发回来。":"浏览器没有允许自动复制，请点上面的输入框手动复制。",ze())}),A.btnMusic.addEventListener("click",Nd),A.bgMusic?.addEventListener("error",XS),document.addEventListener("pointerdown",Xu,{passive:!0}),document.addEventListener("keydown",Xu),A.btnFullscreen.addEventListener("click",jd),document.addEventListener("fullscreenchange",()=>{const n=!!document.fullscreenElement;A.btnFullscreen.title=n?"退出全屏":"全屏",A.btnFullscreen.setAttribute("aria-label",n?"退出全屏":"切换全屏")}),A.lightboxClose.addEventListener("click",()=>Hn()),A.lightboxPrev.addEventListener("click",()=>Ls(-1)),A.lightboxNext.addEventListener("click",()=>Ls(1)),A.lightboxDelete.addEventListener("click",Kd),A.lightboxCaption.addEventListener("input",a1),A.lightboxCaption.addEventListener("keydown",l1),A.lightboxCaption.addEventListener("blur",Vi),A.lightboxImg.addEventListener("pointerdown",r1),A.lightboxImg.addEventListener("pointermove",s1),A.lightboxImg.addEventListener("pointerup",Ju),A.lightboxImg.addEventListener("pointercancel",Ju),A.lightboxVideo.addEventListener("loadedmetadata",()=>{M.lightboxPhotoId&&!A.lightboxVideo.hidden&&Hi()}),window.addEventListener("resize",()=>{M.lightboxPhotoId&&Hi()}),A.lightboxVideo.addEventListener("error",()=>{if(!A.lightboxVideo.getAttribute("src")||A.lightboxVideo.hidden)return;const n=hn(M.lightboxPhotoId);!n||n.kind!=="video"||(M.lightboxVideoToken+=1,oc(n),se("这段视频在当前浏览器里播放不了，只能看到封面。",3600))}),A.lightbox.addEventListener("click",n=>{n.target===A.lightbox&&Hn()}),A.stage.addEventListener("pointerdown",Be,!0),A.stage.addEventListener("wheel",Be,{capture:!0,passive:!0}),A.skipTreeShow.addEventListener("click",Zo),window.addEventListener("keydown",h1),window.addEventListener("dragenter",f1),window.addEventListener("dragover",d1),window.addEventListener("dragleave",p1),window.addEventListener("drop",m1),window.addEventListener("beforeunload",()=>Ke?.stop())}function h1(n){if(M.treeShowActive){(n.key==="Escape"||n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Zo());return}const t=n.target,e=t instanceof HTMLElement&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable||t===A.lightboxVideo);if(M.giftOpen){n.key==="Escape"&&(n.preventDefault(),Tr());return}if(M.manageOpen){n.key==="Escape"&&(n.preventDefault(),ri());return}if(M.lightboxPhotoId){if(n.key==="Escape"){n.preventDefault(),Hn();return}if(e)return;if(n.key==="c"||n.key==="C"){if(n.repeat)return;Zc()&&Oo();return}n.key==="ArrowLeft"?(n.preventDefault(),Ls(-1)):n.key==="ArrowRight"&&(n.preventDefault(),Ls(1));return}if(!(M.entranceOpen||e)&&!(n.ctrlKey||n.metaKey||n.altKey))if(n.key==="ArrowLeft")n.preventDefault(),Vt.rotateBy(No),Be();else if(n.key==="ArrowRight")n.preventDefault(),Vt.rotateBy(-No),Be();else if(n.key==="+"||n.key==="="){if(n.repeat)return;n.preventDefault(),Vt.zoomBy(1.16),Be()}else if(n.key==="-"||n.key==="_"){if(n.repeat)return;n.preventDefault(),Vt.zoomBy(1/1.16),Be()}else if(n.key==="ArrowUp")n.preventDefault(),Vt.panByWorld(-.38),Be();else if(n.key==="ArrowDown")n.preventDefault(),Vt.panByWorld(.38),Be();else if(n.key==="0")u1();else if(n.key==="u"||n.key==="U")n.repeat||A.fileInput.click();else if(n.key==="c"||n.key==="C"){if(n.repeat)return;Yd()}else(n.key==="f"||n.key==="F")&&(n.repeat||jd())}function u1(){Vt.resetZoom(),Be()}async function jd(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{se("当前浏览器没有允许进入全屏。")}}function Qc(n){const t=n.dataTransfer?.types;return!!t&&Array.from(t).includes("Files")}function f1(n){Qc(n)&&(n.preventDefault(),ms+=1,document.body.classList.add("is-dragging"))}function d1(n){Qc(n)&&(n.preventDefault(),n.dataTransfer&&(n.dataTransfer.dropEffect="copy"))}function p1(n){Qc(n)&&(ms=Math.max(0,ms-1),ms===0&&document.body.classList.remove("is-dragging"))}function m1(n){n.dataTransfer&&(n.preventDefault(),ms=0,document.body.classList.remove("is-dragging"),!(M.giftOpen||M.manageOpen)&&n.dataTransfer.files&&n.dataTransfer.files.length>0&&Kc(n.dataTransfer.files))}function g1(n){console.error(n),A.boot&&(A.boot.classList.add("is-done"),A.boot.hidden=!0),A.fatal.classList.remove("is-hidden"),n&&/webgl|context/i.test(String(n.message))&&(A.fatalText.textContent="这个浏览器无法启动 3D 场景。请换用较新的 Edge、Chrome 或 Safari，并确认已开启硬件加速。")}const v1=["","已自动关闭实时阴影，保留泛光与圣诞树细节","已切换到流畅画面：关闭泛光并降低内部渲染分辨率","已启用最低负载模式：保留树、照片和真实背景，30 帧绘制"];function _1(){try{const n=Vt.renderer.getContext(),t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):"");if(/swiftshader|llvmpipe|software|basic render/i.test(e))return 3;if(window.matchMedia?.("(max-width: 720px)")?.matches)return 1;const r=navigator.hardwareConcurrency||8,s=navigator.deviceMemory||8,o=window.devicePixelRatio||1;return(r<=4||s<=4)&&o>=1.5?1:r<=2||s<=2?2:0}catch{return 0}}function ac(n,{auto:t=!1}={}){if(!Vt)return 0;const e=Vt.quality,i=Vt.setQuality(n);return t&&i!==e&&se(v1[i]||"已调整画面质量",3200),i}function x1(){if(Vu)return;Vu=!0;let n=performance.now(),t=performance.now(),e=0,i=0,r=0,s=t+1800,o=0;const a=l=>{window.requestAnimationFrame(a);const c=Math.max(0,l-n),h=Math.min(.05,c/1e3);if(n=l,Ke?.update(l),Vt.update(h,l/1e3,l),M.treeShowActive&&(Vt.getTreeShowProgress()>=.77&&A.merryChristmas?.classList.add("is-visible"),Vt.treeShowActive||Zo()),Vt.render(l),t1(),e+=1,c>32&&c<1e3&&(i+=1),document.hidden){e=0,i=0,t=l;return}const u=l-t;if(u<1200)return;const f=e*1e3/u,d=e>0?i/e:0;if(e=0,i=0,t=l,!(u>3e3||l<s||l-o<2200)){if(Vt.quality>=3){r=0;return}f<44||d>.18?r+=1:r=Math.max(0,r-1),r>=2&&(r=0,o=l,s=l+1200,ac(Vt.quality+1,{auto:!0}))}};window.requestAnimationFrame(a)}async function M1(){M.musicEnabled=VS(),Vc(),await n1();const n=Rd();M.giftMeta=ZS(),M.cloud=null;const t=M.stationCount;Vt=new Dy(A.stage,{onStationChange:qS,onPhotoClick:$S,onPhotoMove:qu,onZoomChange:YS});const e=_1();e>0&&ac(e),!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?(Vt.finishTreeShow(),A.merryChristmas?.classList.add("is-visible")):(M.treeShowActive=!0,document.body.classList.add("tree-show-active"),Vt.setTreeShowActive(!0),A.skipTreeShow?.setAttribute("aria-hidden","false")),Ke=new Vy({video:A.camVideo,canvas:A.camCanvas,onFrame:Zu,onPhase:rc,onVideoSize:(r,s)=>{A.camMedia.style.aspectRatio=`${r} / ${s}`},onError:r=>{rc("error",r)}}),Ke.setPreviewEnabled(!1),Jc("idle"),c1(),M.stationCount=t,Vt.applyPhotos(M.photos,t,{focusStation:0,immediate:!0,preserveStation:!1}),M.activeStation=Vt.stationIndex,M.stationCount=Vt.stationCount,M.uiStationCount=0,Fd(M.stationCount,M.activeStation),Id(Vt.targetScale),oi(),x1(),window.setTimeout(()=>Ke?.prewarm(),900),ze(),window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{A.boot.classList.add("is-done"),window.setTimeout(()=>{A.boot.hidden=!0},900)})}),M.debug&&(window.__xmas={stage:Vt,camera:Ke,state:M,dom:A,refreshPhotos:Fs,handleFiles:Kc,openLightbox:jc,closeLightbox:Hn,navigateLightbox:Ls,removeCurrentPhoto:Kd,finalizeCaption:Vi,openManageModal:Bd,closeManageModal:ri,deleteSelectedPhotos:Xd,openGiftModal:ec,closeGiftModal:Tr,exportGift:Hd,pickGiftFile:Gd,handleGiftFileInput:Vd,replaceTreeWithGift:qc,handleCloudCreate:nc,hydrateCloudFromUrl:$u,clearCloudState:Ns,updateCloudUi:ze,toggleMusic:Nd,startMusicIfEnabled:$o,setRenderQuality:ac,zoomLightboxBy:$d,panLightboxByNormalized:sc,handleGestureFrame:Zu,handlePhotoMove:qu}),n&&window.setTimeout(()=>{$u().catch(()=>{})},80)}M1().catch(g1);
