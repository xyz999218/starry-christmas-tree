(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="180",Zp=0,Ih=1,Jp=2,Pf=1,Lf=2,ni=3,ci=0,je=1,Xe=2,oi=0,Gi=1,ne=2,Dh=3,Uh=4,Kp=5,Oi=100,jp=101,Qp=102,tm=103,em=104,nm=200,im=201,rm=202,sm=203,Ml=204,yl=205,om=206,am=207,lm=208,cm=209,hm=210,um=211,fm=212,dm=213,pm=214,Sl=0,wl=1,bl=2,Fr=3,El=4,Tl=5,Al=6,Cl=7,If=0,mm=1,gm=2,yi=0,Df=1,Uf=2,Ff=3,Nc=4,Nf=5,Of=6,Bf=7,zf=300,Nr=301,Or=302,qo=303,Rl=304,la=306,ri=1e3,ki=1001,Pl=1002,hn=1003,vm=1004,to=1005,ln=1006,Aa=1007,On=1008,Xn=1009,kf=1010,Gf=1011,Ts=1012,Oc=1013,Xi=1014,Bn=1015,kn=1016,Bc=1017,zc=1018,As=1020,Hf=35902,Vf=35899,Wf=1021,Xf=1022,Rn=1023,Cs=1026,Rs=1027,kc=1028,Gc=1029,qf=1030,Hc=1031,Vc=1033,zo=33776,ko=33777,Go=33778,Ho=33779,Ll=35840,Il=35841,Dl=35842,Ul=35843,Fl=36196,Nl=37492,Ol=37496,Bl=37808,zl=37809,kl=37810,Gl=37811,Hl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,$l=37818,Zl=37819,Jl=37820,Kl=37821,jl=36492,Ql=36494,tc=36495,ec=36283,nc=36284,ic=36285,rc=36286,_m=3200,xm=3201,Yf=0,Mm=1,_i="",Ie="srgb",Br="srgb-linear",Yo="linear",ue="srgb",tr=7680,Fh=519,ym=512,Sm=513,wm=514,$f=515,bm=516,Em=517,Tm=518,Am=519,sc=35044,Nh="300 es",zn=2e3,$o=2001;class Xr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oh=1234567;const Ms=Math.PI/180,Ps=180/Math.PI;function Gn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Wc(n,t){return(n%t+t)%t}function Cm(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Rm(n,t,e){return n!==t?(e-n)/(t-n):0}function ys(n,t,e){return(1-e)*n+e*t}function Pm(n,t,e,i){return ys(n,t,1-Math.exp(-e*i))}function Lm(n,t=1){return t-Math.abs(Wc(n,t*2)-t)}function Im(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Dm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Um(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Fm(n,t){return n+Math.random()*(t-n)}function Nm(n){return n*(.5-Math.random())}function Om(n){n!==void 0&&(Oh=n);let t=Oh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bm(n){return n*Ms}function zm(n){return n*Ps}function km(n){return(n&n-1)===0&&n!==0}function Gm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vm(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ca={DEG2RAD:Ms,RAD2DEG:Ps,generateUUID:Gn,clamp:ee,euclideanModulo:Wc,mapLinear:Cm,inverseLerp:Rm,lerp:ys,damp:Pm,pingpong:Lm,smoothstep:Im,smootherstep:Dm,randInt:Um,randFloat:Fm,randFloatSpread:Nm,seededRandom:Om,degToRad:Bm,radToDeg:zm,isPowerOfTwo:km,ceilPowerOfTwo:Gm,floorPowerOfTwo:Hm,setQuaternionFromProperEuler:Vm,normalize:fe,denormalize:Cn};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*v,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const P=Math.sqrt(w),C=Math.atan2(P,p*b);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}const M=a*b;if(l=l*m+f*M,c=c*m+d*M,h=h*m+g*M,u=u*m+v*M,m===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new U,Bh=new qr;class Qt{constructor(t,e,i,r,s,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],b=r[1],w=r[4],M=r[7],P=r[2],C=r[5],I=r[8];return s[0]=o*v+a*b+l*P,s[3]=o*m+a*w+l*C,s[6]=o*p+a*M+l*I,s[1]=c*v+h*b+u*P,s[4]=c*m+h*w+u*C,s[7]=c*p+h*M+u*I,s[2]=f*v+d*b+g*P,s[5]=f*m+d*w+g*C,s[8]=f*p+d*M+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(a*i-r*o)*v,t[3]=f*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ra=new Qt;function Zf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ls(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wm(){const n=Ls("canvas");return n.style.display="block",n}const zh={};function Is(n){n in zh||(zh[n]=!0,console.warn(n))}function Xm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const kh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){const n={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_i?Yo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Br]:{primaries:t,whitePoint:i,transfer:Yo,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),n}const oe=qm();function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let er;class Ym{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=Ls("canvas")),er.width=t.width,er.height=t.height;const r=er.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ls("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ai(e[i]/255)*255):e[i]=ai(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $m=0;class Xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pa(r[o].image)):s.push(Pa(r[o]))}else s=Pa(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ym.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zm=0;const La=new U;class ze extends Xr{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=ki,r=ki,s=ln,o=On,a=Rn,l=Xn,c=ze.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Gn(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=zf;ze.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,i=0,r=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(d+1)/2,P=(p+1)/2,C=(h+f)/4,I=(u+v)/4,L=(g+m)/4;return w>M&&w>P?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=C/i,s=I/i):M>P?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=C/r,s=L/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=I/s,r=L/s),this.set(i,r,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jm extends Xr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new ze(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Xc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends Jm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Jf extends ze{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Km extends ze{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(s,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),no.subVectors(this.max,jr),nr.subVectors(t.a,jr),ir.subVectors(t.b,jr),rr.subVectors(t.c,jr),hi.subVectors(ir,nr),ui.subVectors(rr,ir),Ci.subVectors(nr,rr);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ci.z,Ci.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ci.z,0,-Ci.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ci.y,Ci.x,0];return!Ia(e,nr,ir,rr,no)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,nr,ir,rr,no))?!1:(io.crossVectors(hi,ui),e=[io.x,io.y,io.z],Ia(e,nr,ir,rr,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,eo=new Ji,nr=new U,ir=new U,rr=new U,hi=new U,ui=new U,Ci=new U,jr=new U,no=new U,io=new U,Ri=new U;function Ia(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ri.fromArray(n,s);const a=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=i.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jm=new Ji,Qr=new U,Da=new U;class Ki{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):jm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);const e=Qr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Qr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Da)),this.expandByPoint(Qr.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new U,Ua=new U,ro=new U,fi=new U,Fa=new U,so=new U,Na=new U;class ha{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ua.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Ua);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=fi.dot(this.direction),l=-fi.dot(ro),c=fi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ua).addScaledVector(ro,f),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const i=Kn.dot(this.direction),r=Kn.dot(Kn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,r,s){Fa.subVectors(e,t),so.subVectors(i,t),Na.crossVectors(Fa,so);let o=this.direction.dot(Na),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const l=a*this.direction.dot(so.crossVectors(fi,so));if(l<0)return null;const c=a*this.direction.dot(Fa.cross(fi));if(c<0||l+c>o)return null;const h=-a*fi.dot(Na);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/sr.setFromMatrixColumn(t,0).length(),s=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qm,t,t0)}lookAt(t,e,i){const r=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),di.crossVectors(i,sn),di.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),di.crossVectors(i,sn)),di.normalize(),oo.crossVectors(sn,di),r[0]=di.x,r[4]=oo.x,r[8]=sn.x,r[1]=di.y,r[5]=oo.y,r[9]=sn.y,r[2]=di.z,r[6]=oo.z,r[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],w=i[7],M=i[11],P=i[15],C=r[0],I=r[4],L=r[8],E=r[12],x=r[1],D=r[5],F=r[9],B=r[13],H=r[2],O=r[6],W=r[10],Y=r[14],k=r[3],et=r[7],st=r[11],ct=r[15];return s[0]=o*C+a*x+l*H+c*k,s[4]=o*I+a*D+l*O+c*et,s[8]=o*L+a*F+l*W+c*st,s[12]=o*E+a*B+l*Y+c*ct,s[1]=h*C+u*x+f*H+d*k,s[5]=h*I+u*D+f*O+d*et,s[9]=h*L+u*F+f*W+d*st,s[13]=h*E+u*B+f*Y+d*ct,s[2]=g*C+v*x+m*H+p*k,s[6]=g*I+v*D+m*O+p*et,s[10]=g*L+v*F+m*W+p*st,s[14]=g*E+v*B+m*Y+p*ct,s[3]=b*C+w*x+M*H+P*k,s[7]=b*I+w*D+M*O+P*et,s[11]=b*L+w*F+M*W+P*st,s[15]=b*E+w*B+M*Y+P*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+v*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,w=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,M=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,P=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,C=e*b+i*w+r*M+s*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/C;return t[0]=b*I,t[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*I,t[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*I,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*I,t[4]=w*I,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*I,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*I,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*I,t[8]=M*I,t[9]=(g*u*s-h*v*s-g*i*d+e*v*d+h*i*p-e*u*p)*I,t[10]=(o*v*s-g*a*s+g*i*c-e*v*c-o*i*p+e*a*p)*I,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*d-e*a*d)*I,t[12]=P*I,t[13]=(h*v*r-g*u*r+g*i*f-e*v*f-h*i*m+e*u*m)*I,t[14]=(g*a*r-o*v*r-g*i*l+e*v*l+o*i*m-e*a*m)*I,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*I,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,b=l*c,w=l*h,M=l*u,P=i.x,C=i.y,I=i.z;return r[0]=(1-(v+p))*P,r[1]=(d+M)*P,r[2]=(g-w)*P,r[3]=0,r[4]=(d-M)*C,r[5]=(1-(f+p))*C,r[6]=(m+b)*C,r[7]=0,r[8]=(g+w)*I,r[9]=(m-b)*I,r[10]=(1-(f+v))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=sr.set(r[0],r[1],r[2]).length();const o=sr.set(r[4],r[5],r[6]).length(),a=sr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],bn.copy(this);const c=1/s,h=1/o,u=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=zn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===zn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===$o)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=zn,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===zn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===$o)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const sr=new U,bn=new le,Qm=new U(0,0,0),t0=new U(1,1,1),di=new U,oo=new U,sn=new U,Hh=new le,Vh=new qr;class qn{constructor(t=0,e=0,i=0,r=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let e0=0;const Wh=new U,or=new qr,jn=new le,ao=new U,ts=new U,n0=new U,i0=new qr,Xh=new U(1,0,0),qh=new U(0,1,0),Yh=new U(0,0,1),$h={type:"added"},r0={type:"removed"},ar={type:"childadded",child:null},Oa={type:"childremoved",child:null};class Re extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new U,e=new qn,i=new qr,r=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new le},normalMatrix:{value:new Qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ao.copy(t):ao.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ts,ao,this.up):jn.lookAt(ao,ts,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),or.setFromRotationMatrix(jn),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,n0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Re.DEFAULT_UP=new U(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new U,Qn=new U,Ba=new U,ti=new U,lr=new U,cr=new U,Zh=new U,za=new U,ka=new U,Ga=new U,Ha=new pe,Va=new pe,Wa=new pe;class xn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),En.subVectors(t,e),r.cross(En);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){En.subVectors(r,e),Qn.subVectors(i,e),Ba.subVectors(t,e);const o=En.dot(En),a=En.dot(Qn),l=En.dot(Ba),c=Qn.dot(Qn),h=Qn.dot(Ba),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return Ha.setScalar(0),Va.setScalar(0),Wa.setScalar(0),Ha.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,i),Wa.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ha,s.x),o.addScaledVector(Va,s.y),o.addScaledVector(Wa,s.z),o}static isFrontFacing(t,e,i,r){return En.subVectors(i,e),Qn.subVectors(t,e),En.cross(Qn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),En.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return xn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;lr.subVectors(r,i),cr.subVectors(s,i),za.subVectors(t,i);const l=lr.dot(za),c=cr.dot(za);if(l<=0&&c<=0)return e.copy(i);ka.subVectors(t,r);const h=lr.dot(ka),u=cr.dot(ka);if(h>=0&&u<=h)return e.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(lr,o);Ga.subVectors(t,s);const d=lr.dot(Ga),g=cr.dot(Ga);if(g>=0&&d<=g)return e.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(cr,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Zh.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(Zh,a);const p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Xa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=oe.workingColorSpace){if(t=Wc(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Xa(o,s,t+1/3),this.g=Xa(o,s,t),this.b=Xa(o,s,t-1/3)}return oe.colorSpaceToWorking(this,r),this}setStyle(t,e=Ie){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const i=Kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return oe.workingToColorSpace(Ge.copy(this),t),Math.round(ee(Ge.r*255,0,255))*65536+Math.round(ee(Ge.g*255,0,255))*256+Math.round(ee(Ge.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ge.copy(this),e);const i=Ge.r,r=Ge.g,s=Ge.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ie){oe.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,i=Ge.g,r=Ge.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(lo);const i=ys(pi.h,lo.h,e),r=ys(pi.s,lo.s,e),s=ys(pi.l,lo.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Gt;Gt.NAMES=Kf;let s0=0;class Ei extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=Gi,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=yl,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ml&&(i.blendSrc=this.blendSrc),this.blendDst!==yl&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qe extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new U,co=new ot;let o0=0;class he{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}}class jf extends he{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Qf extends he{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Yt extends he{constructor(t,e,i){super(new Float32Array(t),e,i)}}let a0=0;const gn=new le,qa=new Re,hr=new U,on=new Ji,es=new Ji,Fe=new U;class me extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?Qf:jf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];es.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(on.min,es.min),on.expandByPoint(Fe),Fe.addVectors(on.max,es.max),on.expandByPoint(Fe)):(on.expandByPoint(es.min),on.expandByPoint(es.max))}on.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Fe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Fe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(t,c),Fe.add(hr)),r=Math.max(r,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new U,l[L]=new U;const c=new U,h=new U,u=new U,f=new ot,d=new ot,g=new ot,v=new U,m=new U;function p(L,E,x){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,x),f.fromBufferAttribute(s,L),d.fromBufferAttribute(s,E),g.fromBufferAttribute(s,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[L].add(v),a[E].add(v),a[x].add(v),l[L].add(m),l[E].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,E=b.length;L<E;++L){const x=b[L],D=x.start,F=x.count;for(let B=D,H=D+F;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const w=new U,M=new U,P=new U,C=new U;function I(L){P.fromBufferAttribute(r,L),C.copy(P);const E=a[L];w.copy(E),w.sub(P.multiplyScalar(P.dot(E))).normalize(),M.crossVectors(C,E);const D=M.dot(l[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,D)}for(let L=0,E=b.length;L<E;++L){const x=b[L],D=x.start,F=x.count;for(let B=D,H=D+F;B<H;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new he(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jh=new le,Pi=new ha,ho=new Ki,Kh=new U,uo=new U,fo=new U,po=new U,Ya=new U,mo=new U,jh=new U,go=new U;class Jt extends Re{constructor(t=new me,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){mo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Ya.fromBufferAttribute(u,t),o?mo.addScaledVector(Ya,h):mo.addScaledVector(Ya.sub(e),h))}e.add(mo)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(s),Pi.copy(t.ray).recast(t.near),!(ho.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(ho,Kh)===null||Pi.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Jh.copy(s).invert(),Pi.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,P=w;M<P;M+=3){const C=a.getX(M),I=a.getX(M+1),L=a.getX(M+2);r=vo(this,p,t,i,c,h,u,C,I,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const b=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);r=vo(this,o,t,i,c,h,u,b,w,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,P=w;M<P;M+=3){const C=M,I=M+1,L=M+2;r=vo(this,p,t,i,c,h,u,C,I,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const b=m,w=m+1,M=m+2;r=vo(this,o,t,i,c,h,u,b,w,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function l0(n,t,e,i,r,s,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===ci,a),l===null)return null;go.copy(a),go.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:n}}function vo(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,uo),n.getVertexPosition(l,fo),n.getVertexPosition(c,po);const h=l0(n,t,e,i,uo,fo,po,jh);if(h){const u=new U;xn.getBarycoord(jh,uo,fo,po,u),r&&(h.uv=xn.getInterpolatedAttribute(r,a,l,c,u,new ot)),s&&(h.uv1=xn.getInterpolatedAttribute(s,a,l,c,u,new ot)),o&&(h.normal=xn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};xn.getNormal(uo,fo,po,f.normal),h.face=f,h.barycoord=u}return h}class Yr extends me{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(v,m,p,b,w,M,P,C,I,L,E){const x=M/I,D=P/L,F=M/2,B=P/2,H=C/2,O=I+1,W=L+1;let Y=0,k=0;const et=new U;for(let st=0;st<W;st++){const ct=st*D-B;for(let xt=0;xt<O;xt++){const mt=xt*x-F;et[v]=mt*b,et[m]=ct*w,et[p]=H,c.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=C>0?1:-1,h.push(et.x,et.y,et.z),u.push(xt/I),u.push(1-st/L),Y+=1}}for(let st=0;st<L;st++)for(let ct=0;ct<I;ct++){const xt=f+ct+O*st,mt=f+ct+O*(st+1),Ft=f+(ct+1)+O*(st+1),Rt=f+(ct+1)+O*st;l.push(xt,mt,Rt),l.push(mt,Ft,Rt),k+=6}a.addGroup(d,k,E),d+=k,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Ze(n){const t={};for(let e=0;e<n.length;e++){const i=zr(n[e]);for(const r in i)t[r]=i[r]}return t}function c0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function td(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Ds={clone:zr,merge:Ze};var h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ed extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new U,Qh=new ot,tu=new ot;class an extends ed{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ms*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ur=-90,fr=1;class f0 extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new an(ur,fr,t,e);r.layers=this.layers,this.add(r);const s=new an(ur,fr,t,e);s.layers=this.layers,this.add(s);const o=new an(ur,fr,t,e);o.layers=this.layers,this.add(o);const a=new an(ur,fr,t,e);a.layers=this.layers,this.add(a);const l=new an(ur,fr,t,e);l.layers=this.layers,this.add(l);const c=new an(ur,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class nd extends ze{constructor(t=[],e=Nr,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class d0 extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new nd(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yr(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:oi});s.uniforms.tEquirect.value=e;const o=new Jt(r,s),a=e.minFilter;return e.minFilter===On&&(e.minFilter=ln),new f0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class ye extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class $a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Yc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Yc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class m0 extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class g0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new U;class Zo{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),r=fe(r,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class We extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let dr;const ns=new U,pr=new U,mr=new U,gr=new ot,is=new ot,id=new le,_o=new U,rs=new U,xo=new U,eu=new ot,Za=new ot,nu=new ot;class Ke extends Re{constructor(t=new We){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new g0(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Zo(i,3,0,!1)),dr.setAttribute("uv",new Zo(i,2,3,!1))}this.geometry=dr,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Mo(_o.set(-.5,-.5,0),mr,o,pr,r,s),Mo(rs.set(.5,-.5,0),mr,o,pr,r,s),Mo(xo.set(.5,.5,0),mr,o,pr,r,s),eu.set(0,0),Za.set(1,0),nu.set(1,1);let a=t.ray.intersectTriangle(_o,rs,xo,!1,ns);if(a===null&&(Mo(rs.set(-.5,.5,0),mr,o,pr,r,s),Za.set(0,1),a=t.ray.intersectTriangle(_o,xo,rs,!1,ns),a===null))return;const l=t.ray.origin.distanceTo(ns);l<t.near||l>t.far||e.push({distance:l,point:ns.clone(),uv:xn.getInterpolation(ns,_o,rs,xo,eu,Za,nu,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Mo(n,t,e,i,r,s){gr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(is.x=s*gr.x-r*gr.y,is.y=r*gr.x+s*gr.y):is.copy(gr),n.copy(t),n.x+=is.x,n.y+=is.y,n.applyMatrix4(id)}class v0 extends ze{constructor(t=null,e=1,i=1,r,s,o,a,l,c=hn,h=hn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class iu extends he{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vr=new le,ru=new le,yo=[],su=new Ji,_0=new le,ss=new Jt,os=new Ki;class as extends Jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new iu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),su.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(su)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),os.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(i),t.ray.intersectsSphere(os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,vr),ru.multiplyMatrices(i,vr),ss.matrixWorld=ru,ss.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){const l=yo[o];l.instanceId=s,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new iu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new v0(new Float32Array(r*this.count),r,this.count,kc,Bn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ja=new U,x0=new U,M0=new Qt;class Fi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ja.subVectors(i,e).cross(x0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ja),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||M0.getNormalMatrix(t),r=this.coplanarPoint(Ja).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Ki,y0=new ot(.5,.5),So=new U;class $c{constructor(t=new Fi,e=new Fi,i=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],b=s[12],w=s[13],M=s[14],P=s[15];if(r[0].setComponents(c-o,d-h,p-g,P-b).normalize(),r[1].setComponents(c+o,d+h,p+g,P+b).normalize(),r[2].setComponents(c+a,d+u,p+v,P+w).normalize(),r[3].setComponents(c-a,d-u,p-v,P-w).normalize(),i)r[4].setComponents(l,f,m,M).normalize(),r[5].setComponents(c-l,d-f,p-m,P-M).normalize();else if(r[4].setComponents(c-l,d-f,p-m,P-M).normalize(),e===zn)r[5].setComponents(c+l,d+f,p+m,P+M).normalize();else if(e===$o)r[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);const e=y0.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(So.x=r.normal.x>0?t.max.x:t.min.x,So.y=r.normal.y>0?t.max.y:t.min.y,So.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rd extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Jo=new U,Ko=new U,ou=new le,ls=new ha,wo=new Ki,Ka=new U,au=new U;class S0 extends Re{constructor(t=new me,e=new rd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Jo.fromBufferAttribute(e,r-1),Ko.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Jo.distanceTo(Ko);t.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(r),wo.radius+=s,t.ray.intersectsSphere(wo)===!1)return;ou.copy(r).invert(),ls.copy(t.ray).applyMatrix4(ou);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),b=h.getX(v+1),w=bo(this,t,ls,l,p,b,v);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=bo(this,t,ls,l,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=bo(this,t,ls,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=bo(this,t,ls,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bo(n,t,e,i,r,s,o){const a=n.geometry.attributes.position;if(Jo.fromBufferAttribute(a,r),Ko.fromBufferAttribute(a,s),e.distanceSqToSegment(Jo,Ko,Ka,au)>i)return;Ka.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ka);if(!(c<t.near||c>t.far))return{distance:c,point:au.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Zc extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const lu=new le,oc=new ha,Eo=new Ki,To=new U;class Je extends Re{constructor(t=new me,e=new Zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Eo.radius+=s,t.ray.intersectsSphere(Eo)===!1)return;lu.copy(r).invert(),oc.copy(t.ray).applyMatrix4(lu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);To.fromBufferAttribute(u,m),cu(To,m,l,r,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)To.fromBufferAttribute(u,g),cu(To,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function cu(n,t,e,i,r,s,o){const a=oc.distanceSqToPoint(n);if(a<e){const l=new U;oc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ua extends ze{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sd extends ze{constructor(t,e,i=Xi,r,s,o,a=hn,l=hn,c,h=Cs,u=1){if(h!==Cs&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class od extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fa extends me{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new U,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Jc extends me{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const w=new U,M=new U,P=new U;for(let C=0;C<e.length;C+=3)d(e[C+0],w),d(e[C+1],M),d(e[C+2],P),l(w,M,P,b)}function l(b,w,M,P){const C=P+1,I=[];for(let L=0;L<=C;L++){I[L]=[];const E=b.clone().lerp(M,L/C),x=w.clone().lerp(M,L/C),D=C-L;for(let F=0;F<=D;F++)F===0&&L===C?I[L][F]=E:I[L][F]=E.clone().lerp(x,F/D)}for(let L=0;L<C;L++)for(let E=0;E<2*(C-L)-1;E++){const x=Math.floor(E/2);E%2===0?(f(I[L][x+1]),f(I[L+1][x]),f(I[L][x])):(f(I[L][x+1]),f(I[L+1][x+1]),f(I[L+1][x]))}}function c(b){const w=new U;for(let M=0;M<s.length;M+=3)w.x=s[M+0],w.y=s[M+1],w.z=s[M+2],w.normalize().multiplyScalar(b),s[M+0]=w.x,s[M+1]=w.y,s[M+2]=w.z}function h(){const b=new U;for(let w=0;w<s.length;w+=3){b.x=s[w+0],b.y=s[w+1],b.z=s[w+2];const M=m(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(M,1-P)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const w=o[b+0],M=o[b+2],P=o[b+4],C=Math.max(w,M,P),I=Math.min(w,M,P);C>.9&&I<.1&&(w<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,w){const M=b*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){const b=new U,w=new U,M=new U,P=new U,C=new ot,I=new ot,L=new ot;for(let E=0,x=0;E<s.length;E+=9,x+=6){b.set(s[E+0],s[E+1],s[E+2]),w.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),C.set(o[x+0],o[x+1]),I.set(o[x+2],o[x+3]),L.set(o[x+4],o[x+5]),P.copy(b).add(w).add(M).divideScalar(3);const D=m(P);v(C,x+0,b,D),v(I,x+2,w,D),v(L,x+4,M,D)}}function v(b,w,M,P){P<0&&b.x===1&&(o[w]=b.x-1),M.x===0&&M.z===0&&(o[w]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.vertices,t.indices,t.radius,t.details)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new ot:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new le;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ee(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(ee(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kc extends $n{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class w0 extends Kc{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const Ao=new U,ja=new jc,Qa=new jc,tl=new jc;class ad extends $n{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new U){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Ao.subVectors(r[0],r[1]).add(r[0]),c=Ao);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Ao.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Qa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),tl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),tl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(ja.calc(l),Qa.calc(l),tl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new U().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hu(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function b0(n,t){const e=1-n;return e*e*t}function E0(n,t){return 2*(1-n)*n*t}function T0(n,t){return n*n*t}function Ss(n,t,e,i){return b0(n,t)+E0(n,e)+T0(n,i)}function A0(n,t){const e=1-n;return e*e*e*t}function C0(n,t){const e=1-n;return 3*e*e*n*t}function R0(n,t){return 3*(1-n)*n*n*t}function P0(n,t){return n*n*n*t}function ws(n,t,e,i,r){return A0(n,t)+C0(n,e)+R0(n,i)+P0(n,r)}class ld extends $n{constructor(t=new ot,e=new ot,i=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ot){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ws(t,r.x,s.x,o.x,a.x),ws(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class L0 extends $n{constructor(t=new U,e=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new U){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ws(t,r.x,s.x,o.x,a.x),ws(t,r.y,s.y,o.y,a.y),ws(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cd extends $n{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class I0 extends $n{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends $n{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ss(t,r.x,s.x,o.x),Ss(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends $n{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ss(t,r.x,s.x,o.x),Ss(t,r.y,s.y,o.y),Ss(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(hu(a,l.x,c.x,h.x,u.x),hu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new ot().fromArray(r))}return this}}var jo=Object.freeze({__proto__:null,ArcCurve:w0,CatmullRomCurve3:ad,CubicBezierCurve:ld,CubicBezierCurve3:L0,EllipseCurve:Kc,LineCurve:cd,LineCurve3:I0,QuadraticBezierCurve:hd,QuadraticBezierCurve3:ud,SplineCurve:fd});class D0 extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new jo[r.type]().fromJSON(r))}return this}}class uu extends D0{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new cd(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new hd(this.currentPoint.clone(),new ot(t,e),new ot(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new ld(this.currentPoint.clone(),new ot(t,e),new ot(i,r),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new fd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){const c=new Kc(t,e,i,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ws extends uu{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new uu().fromJSON(r))}return this}}function U0(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=dd(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=z0(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){const d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Us(s,o,e,a,l,c,0),o}function dd(n,t,e,i,r){let s;if(r===J0(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=fu(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=fu(o/i|0,n[o],n[o+1],s);return s&&kr(s,s.next)&&(Ns(s),s=s.next),s}function qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(kr(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Us(n,t,e,i,r,s,o){if(!n)return;!o&&s&&W0(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?N0(n,i,r,s):F0(n)){t.push(l.i,n.i,c.i),Ns(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=O0(qi(n),t),Us(n,t,e,i,r,s,2)):o===2&&B0(n,t,e,i,r,s):Us(qi(n),t,e,i,r,s,1);break}}}function F0(n){const t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&_s(r,a,s,l,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function N0(n,t,e,i){const r=n.prev,s=n,o=n.next;if(Ee(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=ac(d,g,t,e,i),b=ac(v,m,t,e,i);let w=n.prevZ,M=n.nextZ;for(;w&&w.z>=p&&M&&M.z<=b;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&_s(a,h,l,u,c,f,w.x,w.y)&&Ee(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&_s(a,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&_s(a,h,l,u,c,f,w.x,w.y)&&Ee(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&_s(a,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function O0(n,t){let e=n;do{const i=e.prev,r=e.next.next;!kr(i,r)&&md(i,e,e.next,r)&&Fs(i,r)&&Fs(r,i)&&(t.push(i.i,e.i,r.i),Ns(e),Ns(e.next),e=n=r),e=e.next}while(e!==n);return qi(e)}function B0(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y0(o,a)){let l=gd(o,a);o=qi(o,o.next),l=qi(l,l.next),Us(o,t,e,i,r,s,0),Us(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function z0(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=dd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(q0(c))}r.sort(k0);for(let s=0;s<r.length;s++)e=G0(r[s],e);return e}function k0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function G0(n,t){const e=H0(n,t);if(!e)return t;const i=gd(e,n);return qi(i,i.next),qi(e,e.next)}function H0(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(kr(n,e))return e;do{if(kr(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&pd(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){const u=Math.abs(r-e.y)/(i-e.x);Fs(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&V0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function V0(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function W0(n,t,e,i){let r=n;do r.z===0&&(r.z=ac(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,X0(r)}function X0(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function ac(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function q0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function pd(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function _s(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&pd(n,t,e,i,r,s,o,a)}function Y0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!$0(n,t)&&(Fs(n,t)&&Fs(t,n)&&Z0(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||kr(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function kr(n,t){return n.x===t.x&&n.y===t.y}function md(n,t,e,i){const r=Ro(Ee(n,t,e)),s=Ro(Ee(n,t,i)),o=Ro(Ee(e,i,n)),a=Ro(Ee(e,i,t));return!!(r!==s&&o!==a||r===0&&Co(n,e,t)||s===0&&Co(n,i,t)||o===0&&Co(e,n,i)||a===0&&Co(e,t,i))}function Co(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ro(n){return n>0?1:n<0?-1:0}function $0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Fs(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function Z0(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gd(n,t){const e=lc(n.i,n.x,n.y),i=lc(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function fu(n,t,e,i){const r=lc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ns(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J0(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class K0{static triangulate(t,e,i=2){return U0(t,e,i)}}class Er{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Er.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];du(t),pu(i,t);let o=t.length;e.forEach(du);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,pu(i,e[l]);const a=K0.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function du(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Yi extends me{constructor(t=new Ws([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:j0;let w,M=!1,P,C,I,L;p&&(w=p.getSpacedPoints(h),M=!0,f=!1,P=p.computeFrenetFrames(h,!1),C=new U,I=new U,L=new U),f||(m=0,d=0,g=0,v=0);const E=a.extractPoints(c);let x=E.shape;const D=E.holes;if(!Er.isClockWise(x)){x=x.reverse();for(let X=0,q=D.length;X<q;X++){const tt=D[X];Er.isClockWise(tt)&&(D[X]=tt.reverse())}}function B(X){const tt=10000000000000001e-36;let nt=X[0];for(let vt=1;vt<=X.length;vt++){const ht=vt%X.length,Mt=X[ht],Zt=Mt.x-nt.x,Pt=Mt.y-nt.y,T=Zt*Zt+Pt*Pt,S=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(nt.x),Math.abs(nt.y)),V=tt*S*S;if(T<=V){X.splice(ht,1),vt--;continue}nt=Mt}}B(x),D.forEach(B);const H=D.length,O=x;for(let X=0;X<H;X++){const q=D[X];x=x.concat(q)}function W(X,q,tt){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(q,tt)}const Y=x.length;function k(X,q,tt){let nt,vt,ht;const Mt=X.x-q.x,Zt=X.y-q.y,Pt=tt.x-X.x,T=tt.y-X.y,S=Mt*Mt+Zt*Zt,V=Mt*T-Zt*Pt;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(S),lt=Math.sqrt(Pt*Pt+T*T),Q=q.x-Zt/J,Nt=q.y+Mt/J,_t=tt.x-T/lt,Ot=tt.y+Pt/lt,Bt=((_t-Q)*T-(Ot-Nt)*Pt)/(Mt*T-Zt*Pt);nt=Q+Mt*Bt-X.x,vt=Nt+Zt*Bt-X.y;const ut=nt*nt+vt*vt;if(ut<=2)return new ot(nt,vt);ht=Math.sqrt(ut/2)}else{let J=!1;Mt>Number.EPSILON?Pt>Number.EPSILON&&(J=!0):Mt<-Number.EPSILON?Pt<-Number.EPSILON&&(J=!0):Math.sign(Zt)===Math.sign(T)&&(J=!0),J?(nt=-Zt,vt=Mt,ht=Math.sqrt(S)):(nt=Mt,vt=Zt,ht=Math.sqrt(S/2))}return new ot(nt/ht,vt/ht)}const et=[];for(let X=0,q=O.length,tt=q-1,nt=X+1;X<q;X++,tt++,nt++)tt===q&&(tt=0),nt===q&&(nt=0),et[X]=k(O[X],O[tt],O[nt]);const st=[];let ct,xt=et.concat();for(let X=0,q=H;X<q;X++){const tt=D[X];ct=[];for(let nt=0,vt=tt.length,ht=vt-1,Mt=nt+1;nt<vt;nt++,ht++,Mt++)ht===vt&&(ht=0),Mt===vt&&(Mt=0),ct[nt]=k(tt[nt],tt[ht],tt[Mt]);st.push(ct),xt=xt.concat(ct)}let mt;if(m===0)mt=Er.triangulateShape(O,D);else{const X=[],q=[];for(let tt=0;tt<m;tt++){const nt=tt/m,vt=d*Math.cos(nt*Math.PI/2),ht=g*Math.sin(nt*Math.PI/2)+v;for(let Mt=0,Zt=O.length;Mt<Zt;Mt++){const Pt=W(O[Mt],et[Mt],ht);Lt(Pt.x,Pt.y,-vt),nt===0&&X.push(Pt)}for(let Mt=0,Zt=H;Mt<Zt;Mt++){const Pt=D[Mt];ct=st[Mt];const T=[];for(let S=0,V=Pt.length;S<V;S++){const J=W(Pt[S],ct[S],ht);Lt(J.x,J.y,-vt),nt===0&&T.push(J)}nt===0&&q.push(T)}}mt=Er.triangulateShape(X,q)}const Ft=mt.length,Rt=g+v;for(let X=0;X<Y;X++){const q=f?W(x[X],xt[X],Rt):x[X];M?(I.copy(P.normals[0]).multiplyScalar(q.x),C.copy(P.binormals[0]).multiplyScalar(q.y),L.copy(w[0]).add(I).add(C),Lt(L.x,L.y,L.z)):Lt(q.x,q.y,0)}for(let X=1;X<=h;X++)for(let q=0;q<Y;q++){const tt=f?W(x[q],xt[q],Rt):x[q];M?(I.copy(P.normals[X]).multiplyScalar(tt.x),C.copy(P.binormals[X]).multiplyScalar(tt.y),L.copy(w[X]).add(I).add(C),Lt(L.x,L.y,L.z)):Lt(tt.x,tt.y,u/h*X)}for(let X=m-1;X>=0;X--){const q=X/m,tt=d*Math.cos(q*Math.PI/2),nt=g*Math.sin(q*Math.PI/2)+v;for(let vt=0,ht=O.length;vt<ht;vt++){const Mt=W(O[vt],et[vt],nt);Lt(Mt.x,Mt.y,u+tt)}for(let vt=0,ht=D.length;vt<ht;vt++){const Mt=D[vt];ct=st[vt];for(let Zt=0,Pt=Mt.length;Zt<Pt;Zt++){const T=W(Mt[Zt],ct[Zt],nt);M?Lt(T.x,T.y+w[h-1].y,w[h-1].x+tt):Lt(T.x,T.y,u+tt)}}}K(),j();function K(){const X=r.length/3;if(f){let q=0,tt=Y*q;for(let nt=0;nt<Ft;nt++){const vt=mt[nt];bt(vt[2]+tt,vt[1]+tt,vt[0]+tt)}q=h+m*2,tt=Y*q;for(let nt=0;nt<Ft;nt++){const vt=mt[nt];bt(vt[0]+tt,vt[1]+tt,vt[2]+tt)}}else{for(let q=0;q<Ft;q++){const tt=mt[q];bt(tt[2],tt[1],tt[0])}for(let q=0;q<Ft;q++){const tt=mt[q];bt(tt[0]+Y*h,tt[1]+Y*h,tt[2]+Y*h)}}i.addGroup(X,r.length/3-X,0)}function j(){const X=r.length/3;let q=0;gt(O,q),q+=O.length;for(let tt=0,nt=D.length;tt<nt;tt++){const vt=D[tt];gt(vt,q),q+=vt.length}i.addGroup(X,r.length/3-X,1)}function gt(X,q){let tt=X.length;for(;--tt>=0;){const nt=tt;let vt=tt-1;vt<0&&(vt=X.length-1);for(let ht=0,Mt=h+m*2;ht<Mt;ht++){const Zt=Y*ht,Pt=Y*(ht+1),T=q+nt+Zt,S=q+vt+Zt,V=q+vt+Pt,J=q+nt+Pt;it(T,S,V,J)}}}function Lt(X,q,tt){l.push(X),l.push(q),l.push(tt)}function bt(X,q,tt){St(X),St(q),St(tt);const nt=r.length/3,vt=b.generateTopUV(i,r,nt-3,nt-2,nt-1);R(vt[0]),R(vt[1]),R(vt[2])}function it(X,q,tt,nt){St(X),St(q),St(nt),St(q),St(tt),St(nt);const vt=r.length/3,ht=b.generateSideWallUV(i,r,vt-6,vt-3,vt-2,vt-1);R(ht[0]),R(ht[1]),R(ht[3]),R(ht[1]),R(ht[2]),R(ht[3])}function St(X){r.push(l[X*3+0]),r.push(l[X*3+1]),r.push(l[X*3+2])}function R(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Q0(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new jo[r.type]().fromJSON(r)),new Yi(i,t.options)}}const j0={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new ot(s,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(f,1-g),new ot(v,1-p)]:[new ot(a,1-l),new ot(h,1-u),new ot(d,1-g),new ot(m,1-p)]}};function Q0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Qc extends me{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=ee(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,f=new ot,d=new U,g=new U,v=new U;let m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=e;b++){const w=i+b*h*r,M=Math.sin(w),P=Math.cos(w);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*M,u.y=t[C].y,u.z=t[C].x*P,o.push(u.x,u.y,u.z),f.x=b/e,f.y=C/(t.length-1),a.push(f.x,f.y);const I=l[3*C+0]*M,L=l[3*C+1],E=l[3*C+0]*P;c.push(I,L,E)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){const M=w+b*t.length,P=M,C=M+t.length,I=M+t.length+1,L=M+1;s.push(P,C,L),s.push(I,L,C)}this.setIndex(s),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.points,t.segments,t.phiStart,t.phiLength)}}class th extends Jc{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new th(t.radius,t.detail)}}class Be extends me{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*f-o;for(let w=0;w<c;w++){const M=w*u-s;g.push(M,-b,0),v.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const w=b+c*p,M=b+c*(p+1),P=b+1+c*(p+1),C=b+1+c*p;d.push(w,M,C),d.push(M,P,C)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.widthSegments,t.heightSegments)}}class Si extends me{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,f=new U,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const b=[],w=p/i;let M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){const C=P/e;u.x=-t*Math.cos(r+C*s)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(r+C*s)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(C+M,1-w),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const w=h[p][b+1],M=h[p][b],P=h[p+1][b],C=h[p+1][b+1];(p!==0||o>0)&&d.push(w,M,C),(p!==i-1||l<Math.PI)&&d.push(M,P,C)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class eh extends me{constructor(t=new ud(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new ot;let h=new U;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function v(){for(let w=0;w<e;w++)m(w);m(s===!1?e:0),b(),p()}function m(w){h=t.getPointAt(w/e,h);const M=o.normals[w],P=o.binormals[w];for(let C=0;C<=r;C++){const I=C/r*Math.PI*2,L=Math.sin(I),E=-Math.cos(I);l.x=E*M.x+L*P.x,l.y=E*M.y+L*P.y,l.z=E*M.z+L*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=e;w++)for(let M=1;M<=r;M++){const P=(r+1)*(w-1)+(M-1),C=(r+1)*w+(M-1),I=(r+1)*w+M,L=(r+1)*(w-1)+M;g.push(P,C,L),g.push(C,I,L)}}function b(){for(let w=0;w<=e;w++)for(let M=0;M<=r;M++)c.x=w/e,c.y=M/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new eh(new jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class tg extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hn extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qo extends Hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class eg extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ng extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const el={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class ig{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const rg=new ig;class nh{constructor(t){this.manager=t!==void 0?t:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}nh.DEFAULT_MATERIAL_NAME="__DEFAULT";const _r=new WeakMap;class sg extends nh{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=el.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=_r.get(o);u===void 0&&(u=[],_r.set(o,u)),u.push({onLoad:e,onError:r})}return o}const a=Ls("img");function l(){h(),e&&e(this);const u=_r.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}_r.delete(this),s.manager.itemEnd(t)}function c(u){h(),r&&r(u),el.remove(`image:${t}`);const f=_r.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}_r.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),el.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class og extends nh{constructor(t){super(t)}load(t,e,i,r){const s=new ze,o=new sg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class ih extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ag extends ih{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const nl=new le,mu=new U,gu=new U;class vd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $c,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const vu=new le,cs=new U,il=new U;class lg extends vd{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),cs.setFromMatrixPosition(t.matrixWorld),i.position.copy(cs),il.copy(i.position),il.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(il),i.updateMatrixWorld(),r.makeTranslation(-cs.x,-cs.y,-cs.z),vu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu,i.coordinateSystem,i.reversedDepth)}}class An extends ih{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new lg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class rh extends ed{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cg extends vd{constructor(){super(new rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hg extends ih{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new cg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ug extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class fg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const _u=new le;class dg{constructor(t,e,i=0,r=1/0){this.ray=new ha(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new qc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_u),this}intersectObject(t,e=!0,i=[]){return cc(t,this,i,e),i.sort(xu),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)cc(t[r],this,i,e);return i.sort(xu),i}}function xu(n,t){return n.distance-t.distance}function cc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)cc(s[o],t,e,!0)}}function Mu(n,t,e,i){const r=pg(i);switch(e){case Wf:return n*t;case kc:return n*t/r.components*r.byteLength;case Gc:return n*t/r.components*r.byteLength;case qf:return n*t*2/r.components*r.byteLength;case Hc:return n*t*2/r.components*r.byteLength;case Xf:return n*t*3/r.components*r.byteLength;case Rn:return n*t*4/r.components*r.byteLength;case Vc:return n*t*4/r.components*r.byteLength;case zo:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Go:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Ll:case Dl:return Math.max(n,8)*Math.max(t,8)/2;case Fl:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jl:case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ic:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(n){switch(n){case Xn:case kf:return{byteLength:1,components:1};case Ts:case Gf:case kn:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case Xi:case Oc:case Bn:return{byteLength:4,components:1};case Hf:case Vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _d(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function mg(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zg=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,av=`uniform bool receiveShadow;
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
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dv=`PhysicalMaterial material;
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
#endif`,pv=`struct PhysicalMaterial {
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
}`,mv=`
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Av=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bv=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,e_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g_=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,D_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,H_=`#define TOON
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
}`,V_=`uniform float size;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:gg,alphahash_pars_fragment:vg,alphamap_fragment:_g,alphamap_pars_fragment:xg,alphatest_fragment:Mg,alphatest_pars_fragment:yg,aomap_fragment:Sg,aomap_pars_fragment:wg,batching_pars_vertex:bg,batching_vertex:Eg,begin_vertex:Tg,beginnormal_vertex:Ag,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:Ng,color_pars_vertex:Og,color_vertex:Bg,common:zg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Vg,emissivemap_fragment:Wg,emissivemap_pars_fragment:Xg,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:$g,envmap_common_pars_fragment:Zg,envmap_pars_fragment:Jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:lv,envmap_vertex:jg,fog_vertex:Qg,fog_pars_vertex:tv,fog_fragment:ev,fog_pars_fragment:nv,gradientmap_pars_fragment:iv,lightmap_pars_fragment:rv,lights_lambert_fragment:sv,lights_lambert_pars_fragment:ov,lights_pars_begin:av,lights_toon_fragment:cv,lights_toon_pars_fragment:hv,lights_phong_fragment:uv,lights_phong_pars_fragment:fv,lights_physical_fragment:dv,lights_physical_pars_fragment:pv,lights_fragment_begin:mv,lights_fragment_maps:gv,lights_fragment_end:vv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:xv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:yv,map_fragment:Sv,map_pars_fragment:wv,map_particle_fragment:bv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Tv,metalnessmap_pars_fragment:Av,morphinstance_vertex:Cv,morphcolor_vertex:Rv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Iv,normal_fragment_begin:Dv,normal_fragment_maps:Uv,normal_pars_fragment:Fv,normal_pars_vertex:Nv,normal_vertex:Ov,normalmap_pars_fragment:Bv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:kv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Hv,opaque_fragment:Vv,packing:Wv,premultiplied_alpha_fragment:Xv,project_vertex:qv,dithering_fragment:Yv,dithering_pars_fragment:$v,roughnessmap_fragment:Zv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:Kv,shadowmap_pars_vertex:jv,shadowmap_vertex:Qv,shadowmask_pars_fragment:t_,skinbase_vertex:e_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:r_,specularmap_fragment:s_,specularmap_pars_fragment:o_,tonemapping_fragment:a_,tonemapping_pars_fragment:l_,transmission_fragment:c_,transmission_pars_fragment:h_,uv_pars_fragment:u_,uv_pars_vertex:f_,uv_vertex:d_,worldpos_vertex:p_,background_vert:m_,background_frag:g_,backgroundCube_vert:v_,backgroundCube_frag:__,cube_vert:x_,cube_frag:M_,depth_vert:y_,depth_frag:S_,distanceRGBA_vert:w_,distanceRGBA_frag:b_,equirect_vert:E_,equirect_frag:T_,linedashed_vert:A_,linedashed_frag:C_,meshbasic_vert:R_,meshbasic_frag:P_,meshlambert_vert:L_,meshlambert_frag:I_,meshmatcap_vert:D_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:N_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:z_,meshphysical_frag:k_,meshtoon_vert:G_,meshtoon_frag:H_,points_vert:V_,points_frag:W_,shadow_vert:X_,shadow_frag:q_,sprite_vert:Y_,sprite_frag:$_},wt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ze([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ze([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ze([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ze([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ze([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ze([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ze([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ze([wt.lights,wt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Fn.physical={uniforms:Ze([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Po={r:0,b:0,g:0},Ii=new qn,Z_=new le;function J_(n,t,e,i,r,s,o){const a=new Gt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function v(w){let M=!1;const P=g(w);P===null?p(a,l):P&&P.isColor&&(p(P,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){const P=g(M);P&&(P.isCubeTexture||P.mapping===la)?(h===void 0&&(h=new Jt(new Yr(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:zr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ii.copy(M.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Ii)),h.material.toneMapped=oe.getTransfer(P.colorSpace)!==ue,(u!==P||f!==P.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Jt(new Be(2,2),new ve({name:"BackgroundMaterial",uniforms:zr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(P.colorSpace)!==ue,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=P,f=P.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(Po,td(n)),i.buffers.color.setClear(Po.r,Po.g,Po.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:v,addToRenderList:m,dispose:b}}function K_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(x,D,F,B,H){let O=!1;const W=u(B,F,D);s!==W&&(s=W,c(s.object)),O=d(x,B,F,H),O&&g(x,B,F,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(x,D,F,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,D,F){const B=F.wireframe===!0;let H=i[x.id];H===void 0&&(H={},i[x.id]=H);let O=H[D.id];O===void 0&&(O={},H[D.id]=O);let W=O[B];return W===void 0&&(W=f(l()),O[B]=W),W}function f(x){const D=[],F=[],B=[];for(let H=0;H<e;H++)D[H]=0,F[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:B,object:x,attributes:{},index:null}}function d(x,D,F,B){const H=s.attributes,O=D.attributes;let W=0;const Y=F.getAttributes();for(const k in Y)if(Y[k].location>=0){const st=H[k];let ct=O[k];if(ct===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor)),st===void 0||st.attribute!==ct||ct&&st.data!==ct.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function g(x,D,F,B){const H={},O=D.attributes;let W=0;const Y=F.getAttributes();for(const k in Y)if(Y[k].location>=0){let st=O[k];st===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(st=x.instanceColor));const ct={};ct.attribute=st,st&&st.data&&(ct.data=st.data),H[k]=ct,W++}s.attributes=H,s.attributesNum=W,s.index=B}function v(){const x=s.newAttributes;for(let D=0,F=x.length;D<F;D++)x[D]=0}function m(x){p(x,0)}function p(x,D){const F=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;F[x]=1,B[x]===0&&(n.enableVertexAttribArray(x),B[x]=1),H[x]!==D&&(n.vertexAttribDivisor(x,D),H[x]=D)}function b(){const x=s.newAttributes,D=s.enabledAttributes;for(let F=0,B=D.length;F<B;F++)D[F]!==x[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function w(x,D,F,B,H,O,W){W===!0?n.vertexAttribIPointer(x,D,F,H,O):n.vertexAttribPointer(x,D,F,B,H,O)}function M(x,D,F,B){v();const H=B.attributes,O=F.getAttributes(),W=D.defaultAttributeValues;for(const Y in O){const k=O[Y];if(k.location>=0){let et=H[Y];if(et===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),et!==void 0){const st=et.normalized,ct=et.itemSize,xt=t.get(et);if(xt===void 0)continue;const mt=xt.buffer,Ft=xt.type,Rt=xt.bytesPerElement,K=Ft===n.INT||Ft===n.UNSIGNED_INT||et.gpuType===Oc;if(et.isInterleavedBufferAttribute){const j=et.data,gt=j.stride,Lt=et.offset;if(j.isInstancedInterleavedBuffer){for(let bt=0;bt<k.locationSize;bt++)p(k.location+bt,j.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let bt=0;bt<k.locationSize;bt++)m(k.location+bt);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let bt=0;bt<k.locationSize;bt++)w(k.location+bt,ct/k.locationSize,Ft,st,gt*Rt,(Lt+ct/k.locationSize*bt)*Rt,K)}else{if(et.isInstancedBufferAttribute){for(let j=0;j<k.locationSize;j++)p(k.location+j,et.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let j=0;j<k.locationSize;j++)m(k.location+j);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let j=0;j<k.locationSize;j++)w(k.location+j,ct/k.locationSize,Ft,st,ct*Rt,ct/k.locationSize*j*Rt,K)}}else if(W!==void 0){const st=W[Y];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(k.location,st);break;case 3:n.vertexAttrib3fv(k.location,st);break;case 4:n.vertexAttrib4fv(k.location,st);break;default:n.vertexAttrib1fv(k.location,st)}}}}b()}function P(){L();for(const x in i){const D=i[x];for(const F in D){const B=D[F];for(const H in B)h(B[H].object),delete B[H];delete D[F]}delete i[x]}}function C(x){if(i[x.id]===void 0)return;const D=i[x.id];for(const F in D){const B=D[F];for(const H in B)h(B[H].object),delete B[H];delete D[F]}delete i[x.id]}function I(x){for(const D in i){const F=i[D];if(F[x.id]===void 0)continue;const B=F[x.id];for(const H in B)h(B[H].object),delete B[H];delete F[x.id]}}function L(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function j_(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==Rn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const L=I===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Xn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Bn&&!L)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:P,maxSamples:C}}function tx(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Fi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const b=s?0:i,w=b*4;let M=p.clippingState||null;l.value=M,M=h(g,f,w,d);for(let P=0;P!==w;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=d;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ex(n){let t=new WeakMap;function e(o,a){return a===qo?o.mapping=Nr:a===Rl&&(o.mapping=Or),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===qo||a===Rl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new d0(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Tr=4,yu=[.125,.215,.35,.446,.526,.582],Bi=20,rl=new rh,Su=new Gt;let sl=null,ol=0,al=0,ll=!1;const Ni=(1+Math.sqrt(5))/2,xr=1/Ni,wu=[new U(-Ni,xr,0),new U(Ni,xr,0),new U(-xr,0,Ni),new U(xr,0,Ni),new U(0,Ni,-xr),new U(0,Ni,xr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],nx=new U;class hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=nx}=s;sl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sl,ol,al),this._renderer.xr.enabled=ll,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:kn,format:Rn,colorSpace:Br,depthBuffer:!1},r=bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ix(s)),this._blurMaterial=rx(s,t,e)}return r}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,rl)}_sceneToCubeUV(t,e,i,r,s){const l=new an(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Su),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new qe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Jt(new Yr,v);let p=!1;const b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(Su),p=!0);for(let w=0;w<6;w++){const M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[w],s.y,s.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[w]));const P=this._cubeSize;Lo(r,M*P,w>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Nr||t.mapping===Or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Lo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,rl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wu[(r-s-1)%wu.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Jt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Bi;m>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const p=[];let b=0;for(let I=0;I<Bi;++I){const L=I/v,E=Math.exp(-L*L/2);p.push(E),I===0?b+=E:I<m&&(b+=2*E)}for(let I=0;I<p.length;I++)p[I]=p[I]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-i;const M=this._sizeLods[r],P=3*M*(r>w-Tr?r-w+Tr:0),C=4*(this._cubeSize-M);Lo(e,P,C,3*M,2*M),l.setRenderTarget(e),l.render(u,rl)}}function ix(n){const t=[],e=[],i=[];let r=n;const s=n-Tr+1+yu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Tr?l=yu[o-n+Tr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),w=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let C=0;C<d;C++){const I=C%3*2/3-1,L=C>2?0:-1,E=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];b.set(E,v*g*C),w.set(f,m*g*C);const x=[C,C,C,C,C,C];M.set(x,p*g*C)}const P=new me;P.setAttribute("position",new he(b,v)),P.setAttribute("uv",new he(w,m)),P.setAttribute("faceIndex",new he(M,p)),t.push(P),r>Tr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bu(n,t,e){const i=new yn(n,t,e);return i.texture.mapping=la,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lo(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function rx(n,t,e){const i=new Float32Array(Bi),r=new U(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Eu(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Tu(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function sx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===qo||l===Rl,h=l===Nr||l===Or;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new hc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new hc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ox(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Is("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ax(n,t,e,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let w=0,M=b.length;w<M;w+=3){const P=b[w+0],C=b[w+1],I=b[w+2];f.push(P,C,C,I,I,P)}}else if(g!==void 0){const b=g.array;v=g.version;for(let w=0,M=b.length/3-1;w<M;w+=3){const P=w+0,C=w+1,I=w+2;f.push(P,C,C,I,I,P)}}else return;const m=new(Zf(f)?Qf:jf)(f,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lx(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function hx(n,t,e){const i=new WeakMap,r=new pe;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let E=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const C=new Float32Array(M*P*4*u),I=new Jf(C,M,P,u);I.type=Bn,I.needsUpdate=!0;const L=w*4;for(let x=0;x<u;x++){const D=m[x],F=p[x],B=b[x],H=M*P*4*x;for(let O=0;O<D.count;O++){const W=O*L;d===!0&&(r.fromBufferAttribute(D,O),C[H+W+0]=r.x,C[H+W+1]=r.y,C[H+W+2]=r.z,C[H+W+3]=0),g===!0&&(r.fromBufferAttribute(F,O),C[H+W+4]=r.x,C[H+W+5]=r.y,C[H+W+6]=r.z,C[H+W+7]=0),v===!0&&(r.fromBufferAttribute(B,O),C[H+W+8]=r.x,C[H+W+9]=r.y,C[H+W+10]=r.z,C[H+W+11]=B.itemSize===4?r.w:1)}}f={count:u,texture:I,size:new ot(M,P)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function ux(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const xd=new ze,Au=new sd(1,1),Md=new Jf,yd=new Km,Sd=new nd,Cu=[],Ru=[],Pu=new Float32Array(16),Lu=new Float32Array(9),Iu=new Float32Array(4);function $r(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Cu[r];if(s===void 0&&(s=new Float32Array(r),Cu[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function da(n,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function gx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),Ue(e,i)}}function vx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Lu.set(i),n.uniformMatrix3fv(this.addr,!1,Lu),Ue(e,i)}}function _x(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Pu.set(i),n.uniformMatrix4fv(this.addr,!1,Pu),Ue(e,i)}}function xx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function Sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function wx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function Ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function Tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function Ax(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Au.compareFunction=$f,s=Au):s=xd,e.setTexture2D(t||s,r)}function Cx(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||yd,r)}function Rx(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Sd,r)}function Px(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Md,r)}function Lx(n){switch(n){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return xx;case 35667:case 35671:return Mx;case 35668:case 35672:return yx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return bx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Px}}function Ix(n,t){n.uniform1fv(this.addr,t)}function Dx(n,t){const e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function Ux(n,t){const e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function Fx(n,t){const e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function Nx(n,t){const e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ox(n,t){const e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bx(n,t){const e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zx(n,t){n.uniform1iv(this.addr,t)}function kx(n,t){n.uniform2iv(this.addr,t)}function Gx(n,t){n.uniform3iv(this.addr,t)}function Hx(n,t){n.uniform4iv(this.addr,t)}function Vx(n,t){n.uniform1uiv(this.addr,t)}function Wx(n,t){n.uniform2uiv(this.addr,t)}function Xx(n,t){n.uniform3uiv(this.addr,t)}function qx(n,t){n.uniform4uiv(this.addr,t)}function Yx(n,t,e){const i=this.cache,r=t.length,s=da(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||xd,s[o])}function $x(n,t,e){const i=this.cache,r=t.length,s=da(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||yd,s[o])}function Zx(n,t,e){const i=this.cache,r=t.length,s=da(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Sd,s[o])}function Jx(n,t,e){const i=this.cache,r=t.length,s=da(e,r);De(i,s)||(n.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Md,s[o])}function Kx(n){switch(n){case 5126:return Ix;case 35664:return Dx;case 35665:return Ux;case 35666:return Fx;case 35674:return Nx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}class jx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}}class Qx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kx(e.type)}}class tM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function Du(n,t){n.seq.push(t),n.map[t.id]=t}function eM(n,t,e){const i=n.name,r=i.length;for(cl.lastIndex=0;;){const s=cl.exec(i),o=cl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Du(e,c===void 0?new jx(a,n,t):new Qx(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new tM(a),Du(e,u)),e=u}}}class Vo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);eM(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function Uu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const nM=37297;let iM=0;function rM(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Fu=new Qt;function sM(n){oe._getMatrix(Fu,oe.workingColorSpace,n);const t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Yo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+rM(n.getShaderSource(t),a)}else return s}function oM(n,t){const e=sM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function aM(n,t){let e;switch(t){case Df:e="Linear";break;case Uf:e="Reinhard";break;case Ff:e="Cineon";break;case Nc:e="ACESFilmic";break;case Of:e="AgX";break;case Bf:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Io=new U;function lM(){oe.getLuminanceCoefficients(Io);const n=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function hM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function uM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xs(n){return n!==""}function Ou(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fM=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(n){return n.replace(fM,pM)}const dM=new Map;function pM(n,t){let e=te[t];if(e===void 0){const i=dM.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}const mM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(n){return n.replace(mM,gM)}function gM(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ku(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function vM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function _M(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Or:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Or:t="ENVMAP_MODE_REFRACTION";break}return t}function MM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case If:t="ENVMAP_BLENDING_MULTIPLY";break;case mm:t="ENVMAP_BLENDING_MIX";break;case gm:t="ENVMAP_BLENDING_ADD";break}return t}function yM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function SM(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=vM(e),c=_M(e),h=xM(e),u=MM(e),f=yM(e),d=cM(e),g=hM(s),v=r.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?te.tonemapping_pars_fragment:"",e.toneMapping!==yi?aM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,oM("linearToOutputTexel",e.outputColorSpace),lM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),o=uc(o),o=Ou(o,e),o=Bu(o,e),a=uc(a),a=Ou(a,e),a=Bu(a,e),o=zu(o),a=zu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=b+m+o,M=b+p+a,P=Uu(r,r.VERTEX_SHADER,w),C=Uu(r,r.FRAGMENT_SHADER,M);r.attachShader(v,P),r.attachShader(v,C),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function I(D){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(P)||"",H=r.getShaderInfoLog(C)||"",O=F.trim(),W=B.trim(),Y=H.trim();let k=!0,et=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,P,C);else{const st=Nu(r,P,"vertex"),ct=Nu(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+st+`
`+ct)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(W===""||Y==="")&&(et=!1);et&&(D.diagnostics={runnable:k,programLog:O,vertexShader:{log:W,prefix:m},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(P),r.deleteShader(C),L=new Vo(r,v),E=uM(r,v)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,nM)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=C,this}let wM=0;class bM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new EM(t),e.set(t,i)),i}}class EM{constructor(t){this.id=wM++,this.code=t,this.usedTimes=0}}function TM(n,t,e,i,r,s,o){const a=new qc,l=new bM,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,x,D,F,B){const H=F.fog,O=B.geometry,W=E.isMeshStandardMaterial?F.environment:null,Y=(E.isMeshStandardMaterial?e:t).get(E.envMap||W),k=Y&&Y.mapping===la?Y.image.height:null,et=g[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const st=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=st!==void 0?st.length:0;let xt=0;O.morphAttributes.position!==void 0&&(xt=1),O.morphAttributes.normal!==void 0&&(xt=2),O.morphAttributes.color!==void 0&&(xt=3);let mt,Ft,Rt,K;if(et){const ce=Fn[et];mt=ce.vertexShader,Ft=ce.fragmentShader}else mt=E.vertexShader,Ft=E.fragmentShader,l.update(E),Rt=l.getVertexShaderID(E),K=l.getFragmentShaderID(E);const j=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,bt=B.isBatchedMesh===!0,it=!!E.map,St=!!E.matcap,R=!!Y,X=!!E.aoMap,q=!!E.lightMap,tt=!!E.bumpMap,nt=!!E.normalMap,vt=!!E.displacementMap,ht=!!E.emissiveMap,Mt=!!E.metalnessMap,Zt=!!E.roughnessMap,Pt=E.anisotropy>0,T=E.clearcoat>0,S=E.dispersion>0,V=E.iridescence>0,J=E.sheen>0,lt=E.transmission>0,Q=Pt&&!!E.anisotropyMap,Nt=T&&!!E.clearcoatMap,_t=T&&!!E.clearcoatNormalMap,Ot=T&&!!E.clearcoatRoughnessMap,Bt=V&&!!E.iridescenceMap,ut=V&&!!E.iridescenceThicknessMap,Ct=J&&!!E.sheenColorMap,qt=J&&!!E.sheenRoughnessMap,Ht=!!E.specularMap,Et=!!E.specularColorMap,jt=!!E.specularIntensityMap,N=lt&&!!E.transmissionMap,pt=lt&&!!E.thicknessMap,yt=!!E.gradientMap,Ut=!!E.alphaMap,ft=E.alphaTest>0,rt=!!E.alphaHash,kt=!!E.extensions;let Kt=yi;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Kt=n.toneMapping);const _e={shaderID:et,shaderType:E.type,shaderName:E.name,vertexShader:mt,fragmentShader:Ft,defines:E.defines,customVertexShaderID:Rt,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:bt,batchingColor:bt&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Br,alphaToCoverage:!!E.alphaToCoverage,map:it,matcap:St,envMap:R,envMapMode:R&&Y.mapping,envMapCubeUVHeight:k,aoMap:X,lightMap:q,bumpMap:tt,normalMap:nt,displacementMap:f&&vt,emissiveMap:ht,normalMapObjectSpace:nt&&E.normalMapType===Mm,normalMapTangentSpace:nt&&E.normalMapType===Yf,metalnessMap:Mt,roughnessMap:Zt,anisotropy:Pt,anisotropyMap:Q,clearcoat:T,clearcoatMap:Nt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Ot,dispersion:S,iridescence:V,iridescenceMap:Bt,iridescenceThicknessMap:ut,sheen:J,sheenColorMap:Ct,sheenRoughnessMap:qt,specularMap:Ht,specularColorMap:Et,specularIntensityMap:jt,transmission:lt,transmissionMap:N,thicknessMap:pt,gradientMap:yt,opaque:E.transparent===!1&&E.blending===Gi&&E.alphaToCoverage===!1,alphaMap:Ut,alphaTest:ft,alphaHash:rt,combine:E.combine,mapUv:it&&v(E.map.channel),aoMapUv:X&&v(E.aoMap.channel),lightMapUv:q&&v(E.lightMap.channel),bumpMapUv:tt&&v(E.bumpMap.channel),normalMapUv:nt&&v(E.normalMap.channel),displacementMapUv:vt&&v(E.displacementMap.channel),emissiveMapUv:ht&&v(E.emissiveMap.channel),metalnessMapUv:Mt&&v(E.metalnessMap.channel),roughnessMapUv:Zt&&v(E.roughnessMap.channel),anisotropyMapUv:Q&&v(E.anisotropyMap.channel),clearcoatMapUv:Nt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:_t&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:qt&&v(E.sheenRoughnessMap.channel),specularMapUv:Ht&&v(E.specularMap.channel),specularColorMapUv:Et&&v(E.specularColorMap.channel),specularIntensityMapUv:jt&&v(E.specularIntensityMap.channel),transmissionMapUv:N&&v(E.transmissionMap.channel),thicknessMapUv:pt&&v(E.thicknessMap.channel),alphaMapUv:Ut&&v(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(nt||Pt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(it||Ut),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:xt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:it&&E.map.isVideoTexture===!0&&oe.getTransfer(E.map.colorSpace)===ue,decodeVideoTextureEmissive:ht&&E.emissiveMap.isVideoTexture===!0&&oe.getTransfer(E.emissiveMap.colorSpace)===ue,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Xe,flipSided:E.side===je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:kt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&E.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)x.push(D),x.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(b(x,E),w(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function b(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function w(E,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const x=g[E.type];let D;if(x){const F=Fn[x];D=Ds.clone(F.uniforms)}else D=E.uniforms;return D}function P(E,x){let D;for(let F=0,B=h.length;F<B;F++){const H=h[F];if(H.cacheKey===x){D=H,++D.usedTimes;break}}return D===void 0&&(D=new SM(n,x,E,s),h.push(D)),D}function C(E){if(--E.usedTimes===0){const x=h.indexOf(E);h[x]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:L}}function AM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function CM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hu(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||CM),i.length>1&&i.sort(f||Gu),r.length>1&&r.sort(f||Gu)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function RM(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Hu,n.set(i,[o])):r>=s.length?(o=new Hu,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function PM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function LM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let IM=0;function DM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function UM(n){const t=new PM,e=LM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new le,o=new le;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,w=0,M=0,P=0,C=0,I=0;c.sort(DM);for(let E=0,x=c.length;E<x;E++){const D=c[E],F=D.color,B=D.intensity,H=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(D.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(D.sh.coefficients[W],B);I++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,k=e.get(D);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=D.shadow.matrix,b++}i.directional[d]=W,d++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(F).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[v]=W;const Y=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,Y.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=Y.matrix,D.castShadow){const k=e.get(D);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=O,M++}v++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(F).multiplyScalar(B),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=W,m++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const Y=D.shadow,k=e.get(D);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=W,g++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(B),W.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==M||L.numSpotMaps!==P||L.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=M,L.numSpotMaps=P,L.numLightProbes=I,i.version=IM++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const w=c[p];if(w.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(w.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(w.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Vu(n){const t=new UM(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function FM(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Vu(n),t.set(r,[a])):s>=o.length?(a=new Vu(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const NM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OM=`uniform sampler2D shadow_pass;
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
}`;function BM(n,t,e){let i=new $c;const r=new ot,s=new ot,o=new pe,a=new eg({depthPacking:xm}),l=new ng,c={},h=e.maxTextureSize,u={[ci]:je,[je]:ci,[Xe]:Xe},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:NM,fragmentShader:OM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new me;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pf;let p=this.type;this.render=function(C,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const E=n.getRenderTarget(),x=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(oi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=p!==ni&&this.type===ni,H=p===ni&&this.type!==ni;for(let O=0,W=C.length;O<W;O++){const Y=C[O],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const et=k.getFrameExtents();if(r.multiply(et),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/et.x),r.x=s.x*et.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/et.y),r.y=s.y*et.y,k.mapSize.y=s.y)),k.map===null||B===!0||H===!0){const ct=this.type!==ni?{minFilter:hn,magFilter:hn}:{};k.map!==null&&k.map.dispose(),k.map=new yn(r.x,r.y,ct),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const st=k.getViewportCount();for(let ct=0;ct<st;ct++){const xt=k.getViewport(ct);o.set(s.x*xt.x,s.y*xt.y,s.x*xt.z,s.y*xt.w),F.viewport(o),k.updateMatrices(Y,ct),i=k.getFrustum(),M(I,L,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===ni&&b(k,L),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,x,D)};function b(C,I){const L=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new yn(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,L,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,L,d,v,null)}function w(C,I,L,E){let x=null;const D=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)x=D;else if(x=L.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const F=x.uuid,B=I.uuid;let H=c[F];H===void 0&&(H={},c[F]=H);let O=H[B];O===void 0&&(O=x.clone(),H[B]=O,I.addEventListener("dispose",P)),x=O}if(x.visible=I.visible,x.wireframe=I.wireframe,E===ni?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=n.properties.get(x);F.light=L}return x}function M(C,I,L,E,x){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===ni)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const B=t.update(C),H=C.material;if(Array.isArray(H)){const O=B.groups;for(let W=0,Y=O.length;W<Y;W++){const k=O[W],et=H[k.materialIndex];if(et&&et.visible){const st=w(C,et,E,x);C.onBeforeShadow(n,C,I,L,B,st,k),n.renderBufferDirect(L,null,B,st,C,k),C.onAfterShadow(n,C,I,L,B,st,k)}}}else if(H.visible){const O=w(C,H,E,x);C.onBeforeShadow(n,C,I,L,B,O,null),n.renderBufferDirect(L,null,B,O,C,null),C.onAfterShadow(n,C,I,L,B,O,null)}}const F=C.children;for(let B=0,H=F.length;B<H;B++)M(F[B],I,L,E,x)}function P(C){C.target.removeEventListener("dispose",P);for(const L in c){const E=c[L],x=C.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const zM={[Sl]:wl,[bl]:Al,[El]:Cl,[Fr]:Tl,[wl]:Sl,[Al]:bl,[Cl]:El,[Tl]:Fr};function kM(n,t){function e(){let N=!1;const pt=new pe;let yt=null;const Ut=new pe(0,0,0,0);return{setMask:function(ft){yt!==ft&&!N&&(n.colorMask(ft,ft,ft,ft),yt=ft)},setLocked:function(ft){N=ft},setClear:function(ft,rt,kt,Kt,_e){_e===!0&&(ft*=Kt,rt*=Kt,kt*=Kt),pt.set(ft,rt,kt,Kt),Ut.equals(pt)===!1&&(n.clearColor(ft,rt,kt,Kt),Ut.copy(pt))},reset:function(){N=!1,yt=null,Ut.set(-1,0,0,0)}}}function i(){let N=!1,pt=!1,yt=null,Ut=null,ft=null;return{setReversed:function(rt){if(pt!==rt){const kt=t.get("EXT_clip_control");rt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),pt=rt;const Kt=ft;ft=null,this.setClear(Kt)}},getReversed:function(){return pt},setTest:function(rt){rt?j(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(rt){yt!==rt&&!N&&(n.depthMask(rt),yt=rt)},setFunc:function(rt){if(pt&&(rt=zM[rt]),Ut!==rt){switch(rt){case Sl:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case El:n.depthFunc(n.EQUAL);break;case Tl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=rt}},setLocked:function(rt){N=rt},setClear:function(rt){ft!==rt&&(pt&&(rt=1-rt),n.clearDepth(rt),ft=rt)},reset:function(){N=!1,yt=null,Ut=null,ft=null,pt=!1}}}function r(){let N=!1,pt=null,yt=null,Ut=null,ft=null,rt=null,kt=null,Kt=null,_e=null;return{setTest:function(ce){N||(ce?j(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(ce){pt!==ce&&!N&&(n.stencilMask(ce),pt=ce)},setFunc:function(ce,Zn,Ln){(yt!==ce||Ut!==Zn||ft!==Ln)&&(n.stencilFunc(ce,Zn,Ln),yt=ce,Ut=Zn,ft=Ln)},setOp:function(ce,Zn,Ln){(rt!==ce||kt!==Zn||Kt!==Ln)&&(n.stencilOp(ce,Zn,Ln),rt=ce,kt=Zn,Kt=Ln)},setLocked:function(ce){N=ce},setClear:function(ce){_e!==ce&&(n.clearStencil(ce),_e=ce)},reset:function(){N=!1,pt=null,yt=null,Ut=null,ft=null,rt=null,kt=null,Kt=null,_e=null}}}const s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,w=null,M=null,P=null,C=null,I=new Gt(0,0,0),L=0,E=!1,x=null,D=null,F=null,B=null,H=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=Y>=2);let et=null,st={};const ct=n.getParameter(n.SCISSOR_BOX),xt=n.getParameter(n.VIEWPORT),mt=new pe().fromArray(ct),Ft=new pe().fromArray(xt);function Rt(N,pt,yt,Ut){const ft=new Uint8Array(4),rt=n.createTexture();n.bindTexture(N,rt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<yt;kt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(pt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return rt}const K={};K[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Fr),tt(!1),nt(Ih),j(n.CULL_FACE),X(oi);function j(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function gt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Lt(N,pt){return u[N]!==pt?(n.bindFramebuffer(N,pt),u[N]=pt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function bt(N,pt){let yt=d,Ut=!1;if(N){yt=f.get(pt),yt===void 0&&(yt=[],f.set(pt,yt));const ft=N.textures;if(yt.length!==ft.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,kt=ft.length;rt<kt;rt++)yt[rt]=n.COLOR_ATTACHMENT0+rt;yt.length=ft.length,Ut=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(yt)}function it(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const St={[Oi]:n.FUNC_ADD,[jp]:n.FUNC_SUBTRACT,[Qp]:n.FUNC_REVERSE_SUBTRACT};St[tm]=n.MIN,St[em]=n.MAX;const R={[nm]:n.ZERO,[im]:n.ONE,[rm]:n.SRC_COLOR,[Ml]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[om]:n.DST_ALPHA,[sm]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[am]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[fm]:n.ONE_MINUS_CONSTANT_COLOR,[dm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function X(N,pt,yt,Ut,ft,rt,kt,Kt,_e,ce){if(N===oi){v===!0&&(gt(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),N!==Kp){if(N!==m||ce!==E){if((p!==Oi||M!==Oi)&&(n.blendEquation(n.FUNC_ADD),p=Oi,M=Oi),ce)switch(N){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ne:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ne:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,w=null,P=null,C=null,I.set(0,0,0),L=0,m=N,E=ce}return}ft=ft||pt,rt=rt||yt,kt=kt||Ut,(pt!==p||ft!==M)&&(n.blendEquationSeparate(St[pt],St[ft]),p=pt,M=ft),(yt!==b||Ut!==w||rt!==P||kt!==C)&&(n.blendFuncSeparate(R[yt],R[Ut],R[rt],R[kt]),b=yt,w=Ut,P=rt,C=kt),(Kt.equals(I)===!1||_e!==L)&&(n.blendColor(Kt.r,Kt.g,Kt.b,_e),I.copy(Kt),L=_e),m=N,E=!1}function q(N,pt){N.side===Xe?gt(n.CULL_FACE):j(n.CULL_FACE);let yt=N.side===je;pt&&(yt=!yt),tt(yt),N.blending===Gi&&N.transparent===!1?X(oi):X(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ut=N.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ht(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){x!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),x=N)}function nt(N){N!==Zp?(j(n.CULL_FACE),N!==D&&(N===Ih?n.cullFace(n.BACK):N===Jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),D=N}function vt(N){N!==F&&(W&&n.lineWidth(N),F=N)}function ht(N,pt,yt){N?(j(n.POLYGON_OFFSET_FILL),(B!==pt||H!==yt)&&(n.polygonOffset(pt,yt),B=pt,H=yt)):gt(n.POLYGON_OFFSET_FILL)}function Mt(N){N?j(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Zt(N){N===void 0&&(N=n.TEXTURE0+O-1),et!==N&&(n.activeTexture(N),et=N)}function Pt(N,pt,yt){yt===void 0&&(et===null?yt=n.TEXTURE0+O-1:yt=et);let Ut=st[yt];Ut===void 0&&(Ut={type:void 0,texture:void 0},st[yt]=Ut),(Ut.type!==N||Ut.texture!==pt)&&(et!==yt&&(n.activeTexture(yt),et=yt),n.bindTexture(N,pt||K[N]),Ut.type=N,Ut.texture=pt)}function T(){const N=st[et];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(N){mt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),mt.copy(N))}function qt(N){Ft.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Ft.copy(N))}function Ht(N,pt){let yt=c.get(pt);yt===void 0&&(yt=new WeakMap,c.set(pt,yt));let Ut=yt.get(N);Ut===void 0&&(Ut=n.getUniformBlockIndex(pt,N.name),yt.set(N,Ut))}function Et(N,pt){const Ut=c.get(pt).get(N);l.get(pt)!==Ut&&(n.uniformBlockBinding(pt,Ut,N.__bindingPointIndex),l.set(pt,Ut))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,st={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,w=null,M=null,P=null,C=null,I=new Gt(0,0,0),L=0,E=!1,x=null,D=null,F=null,B=null,H=null,mt.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:gt,bindFramebuffer:Lt,drawBuffers:bt,useProgram:it,setBlending:X,setMaterial:q,setFlipSided:tt,setCullFace:nt,setLineWidth:vt,setPolygonOffset:ht,setScissorTest:Mt,activeTexture:Zt,bindTexture:Pt,unbindTexture:T,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:Bt,texImage3D:ut,updateUBOMapping:Ht,uniformBlockBinding:Et,texStorage2D:_t,texStorage3D:Ot,texSubImage2D:J,texSubImage3D:lt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Nt,scissor:Ct,viewport:qt,reset:jt}}function GM(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return d?new OffscreenCanvas(T,S):Ls("canvas")}function v(T,S,V){let J=1;const lt=Pt(T);if((lt.width>V||lt.height>V)&&(J=V/Math.max(lt.width,lt.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Q=Math.floor(J*lt.width),Nt=Math.floor(J*lt.height);u===void 0&&(u=g(Q,Nt));const _t=S?g(Q,Nt):u;return _t.width=Q,_t.height=Nt,_t.getContext("2d").drawImage(T,0,0,Q,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Q+"x"+Nt+")."),_t}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(T,S,V,J,lt=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=S;if(S===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),S===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){const Nt=lt?Yo:oe.getTransfer(J);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Nt===ue?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(T,S){let V;return T?S===null||S===Xi||S===As?V=n.DEPTH24_STENCIL8:S===Bn?V=n.DEPTH32F_STENCIL8:S===Ts&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===As?V=n.DEPTH_COMPONENT24:S===Bn?V=n.DEPTH_COMPONENT32F:S===Ts&&(V=n.DEPTH_COMPONENT16),V}function P(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==hn&&T.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){const S=T.target;S.removeEventListener("dispose",C),L(S),S.isVideoTexture&&h.delete(S)}function I(T){const S=T.target;S.removeEventListener("dispose",I),x(S)}function L(T){const S=i.get(T);if(S.__webglInit===void 0)return;const V=T.source,J=f.get(V);if(J){const lt=J[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&E(T),Object.keys(J).length===0&&f.delete(V)}i.remove(T)}function E(T){const S=i.get(T);n.deleteTexture(S.__webglTexture);const V=T.source,J=f.get(V);delete J[S.__cacheKey],o.memory.textures--}function x(T){const S=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let lt=0;lt<S.__webglFramebuffer[J].length;lt++)n.deleteFramebuffer(S.__webglFramebuffer[J][lt]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=T.textures;for(let J=0,lt=V.length;J<lt;J++){const Q=i.get(V[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(T)}let D=0;function F(){D=0}function B(){const T=D;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),D+=1,T}function H(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function O(T,S){const V=i.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,T,S);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function W(T,S){const V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){K(V,T,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function Y(T,S){const V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){K(V,T,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function k(T,S){const V=i.get(T);if(T.version>0&&V.__version!==T.version){j(V,T,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}const et={[ri]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},st={[hn]:n.NEAREST,[vm]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[On]:n.LINEAR_MIPMAP_LINEAR},ct={[ym]:n.NEVER,[Am]:n.ALWAYS,[Sm]:n.LESS,[$f]:n.LEQUAL,[wm]:n.EQUAL,[Tm]:n.GEQUAL,[bm]:n.GREATER,[Em]:n.NOTEQUAL};function xt(T,S){if(S.type===Bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ln||S.magFilter===Aa||S.magFilter===to||S.magFilter===On||S.minFilter===ln||S.minFilter===Aa||S.minFilter===to||S.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,et[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,et[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,et[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,st[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,st[S.minFilter]),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==to&&S.minFilter!==On||S.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function mt(T,S){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",C));const J=S.source;let lt=f.get(J);lt===void 0&&(lt={},f.set(J,lt));const Q=H(S);if(Q!==T.__cacheKey){lt[Q]===void 0&&(lt[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),lt[Q].usedTimes++;const Nt=lt[T.__cacheKey];Nt!==void 0&&(lt[T.__cacheKey].usedTimes--,Nt.usedTimes===0&&E(S)),T.__cacheKey=Q,T.__webglTexture=lt[Q].texture}return V}function Ft(T,S,V){return Math.floor(Math.floor(T/V)/S)}function Rt(T,S,V,J){const Q=T.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,J,S.data);else{Q.sort((ut,Ct)=>ut.start-Ct.start);let Nt=0;for(let ut=1;ut<Q.length;ut++){const Ct=Q[Nt],qt=Q[ut],Ht=Ct.start+Ct.count,Et=Ft(qt.start,S.width,4),jt=Ft(Ct.start,S.width,4);qt.start<=Ht+1&&Et===jt&&Ft(qt.start+qt.count-1,S.width,4)===Et?Ct.count=Math.max(Ct.count,qt.start+qt.count-Ct.start):(++Nt,Q[Nt]=qt)}Q.length=Nt+1;const _t=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),Bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ut=0,Ct=Q.length;ut<Ct;ut++){const qt=Q[ut],Ht=Math.floor(qt.start/4),Et=Math.ceil(qt.count/4),jt=Ht%S.width,N=Math.floor(Ht/S.width),pt=Et,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,jt,N,pt,yt,V,J,S.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function K(T,S,V){let J=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=n.TEXTURE_3D);const lt=mt(T,S),Q=S.source;e.bindTexture(J,T.__webglTexture,n.TEXTURE0+V);const Nt=i.get(Q);if(Q.version!==Nt.__version||lt===!0){e.activeTexture(n.TEXTURE0+V);const _t=oe.getPrimaries(oe.workingColorSpace),Ot=S.colorSpace===_i?null:oe.getPrimaries(S.colorSpace),Bt=S.colorSpace===_i||_t===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ut=v(S.image,!1,r.maxTextureSize);ut=Zt(S,ut);const Ct=s.convert(S.format,S.colorSpace),qt=s.convert(S.type);let Ht=w(S.internalFormat,Ct,qt,S.colorSpace,S.isVideoTexture);xt(J,S);let Et;const jt=S.mipmaps,N=S.isVideoTexture!==!0,pt=Nt.__version===void 0||lt===!0,yt=Q.dataReady,Ut=P(S,ut);if(S.isDepthTexture)Ht=M(S.format===Rs,S.type),pt&&(N?e.texStorage2D(n.TEXTURE_2D,1,Ht,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ut.width,ut.height,0,Ct,qt,null));else if(S.isDataTexture)if(jt.length>0){N&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,Ht,jt[0].width,jt[0].height);for(let ft=0,rt=jt.length;ft<rt;ft++)Et=jt[ft],N?yt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,Ct,qt,Et.data):e.texImage2D(n.TEXTURE_2D,ft,Ht,Et.width,Et.height,0,Ct,qt,Et.data);S.generateMipmaps=!1}else N?(pt&&e.texStorage2D(n.TEXTURE_2D,Ut,Ht,ut.width,ut.height),yt&&Rt(S,ut,Ct,qt)):e.texImage2D(n.TEXTURE_2D,0,Ht,ut.width,ut.height,0,Ct,qt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Ht,jt[0].width,jt[0].height,ut.depth);for(let ft=0,rt=jt.length;ft<rt;ft++)if(Et=jt[ft],S.format!==Rn)if(Ct!==null)if(N){if(yt)if(S.layerUpdates.size>0){const kt=Mu(Et.width,Et.height,S.format,S.type);for(const Kt of S.layerUpdates){const _e=Et.data.subarray(Kt*kt/Et.data.BYTES_PER_ELEMENT,(Kt+1)*kt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Kt,Et.width,Et.height,1,Ct,_e)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,ut.depth,Ct,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Ht,Et.width,Et.height,ut.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,ut.depth,Ct,qt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Ht,Et.width,Et.height,ut.depth,0,Ct,qt,Et.data)}else{N&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,Ht,jt[0].width,jt[0].height);for(let ft=0,rt=jt.length;ft<rt;ft++)Et=jt[ft],S.format!==Rn?Ct!==null?N?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,Ct,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?yt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,Ct,qt,Et.data):e.texImage2D(n.TEXTURE_2D,ft,Ht,Et.width,Et.height,0,Ct,qt,Et.data)}else if(S.isDataArrayTexture)if(N){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Ht,ut.width,ut.height,ut.depth),yt)if(S.layerUpdates.size>0){const ft=Mu(ut.width,ut.height,S.format,S.type);for(const rt of S.layerUpdates){const kt=ut.data.subarray(rt*ft/ut.data.BYTES_PER_ELEMENT,(rt+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ut.width,ut.height,1,Ct,qt,kt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,qt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ut.width,ut.height,ut.depth,0,Ct,qt,ut.data);else if(S.isData3DTexture)N?(pt&&e.texStorage3D(n.TEXTURE_3D,Ut,Ht,ut.width,ut.height,ut.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,qt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ut.width,ut.height,ut.depth,0,Ct,qt,ut.data);else if(S.isFramebufferTexture){if(pt)if(N)e.texStorage2D(n.TEXTURE_2D,Ut,Ht,ut.width,ut.height);else{let ft=ut.width,rt=ut.height;for(let kt=0;kt<Ut;kt++)e.texImage2D(n.TEXTURE_2D,kt,Ht,ft,rt,0,Ct,qt,null),ft>>=1,rt>>=1}}else if(jt.length>0){if(N&&pt){const ft=Pt(jt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Ht,ft.width,ft.height)}for(let ft=0,rt=jt.length;ft<rt;ft++)Et=jt[ft],N?yt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct,qt,Et):e.texImage2D(n.TEXTURE_2D,ft,Ht,Ct,qt,Et);S.generateMipmaps=!1}else if(N){if(pt){const ft=Pt(ut);e.texStorage2D(n.TEXTURE_2D,Ut,Ht,ft.width,ft.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,qt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Ct,qt,ut);m(S)&&p(J),Nt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function j(T,S,V){if(S.image.length!==6)return;const J=mt(T,S),lt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);const Q=i.get(lt);if(lt.version!==Q.__version||J===!0){e.activeTexture(n.TEXTURE0+V);const Nt=oe.getPrimaries(oe.workingColorSpace),_t=S.colorSpace===_i?null:oe.getPrimaries(S.colorSpace),Ot=S.colorSpace===_i||Nt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const Bt=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let rt=0;rt<6;rt++)!Bt&&!ut?Ct[rt]=v(S.image[rt],!0,r.maxCubemapSize):Ct[rt]=ut?S.image[rt].image:S.image[rt],Ct[rt]=Zt(S,Ct[rt]);const qt=Ct[0],Ht=s.convert(S.format,S.colorSpace),Et=s.convert(S.type),jt=w(S.internalFormat,Ht,Et,S.colorSpace),N=S.isVideoTexture!==!0,pt=Q.__version===void 0||J===!0,yt=lt.dataReady;let Ut=P(S,qt);xt(n.TEXTURE_CUBE_MAP,S);let ft;if(Bt){N&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,jt,qt.width,qt.height);for(let rt=0;rt<6;rt++){ft=Ct[rt].mipmaps;for(let kt=0;kt<ft.length;kt++){const Kt=ft[kt];S.format!==Rn?Ht!==null?N?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,0,0,Kt.width,Kt.height,Ht,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,jt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,0,0,Kt.width,Kt.height,Ht,Et,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt,jt,Kt.width,Kt.height,0,Ht,Et,Kt.data)}}}else{if(ft=S.mipmaps,N&&pt){ft.length>0&&Ut++;const rt=Pt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ut){N?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct[rt].width,Ct[rt].height,Ht,Et,Ct[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,Ct[rt].width,Ct[rt].height,0,Ht,Et,Ct[rt].data);for(let kt=0;kt<ft.length;kt++){const _e=ft[kt].image[rt].image;N?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,0,0,_e.width,_e.height,Ht,Et,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,jt,_e.width,_e.height,0,Ht,Et,_e.data)}}else{N?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ht,Et,Ct[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,Ht,Et,Ct[rt]);for(let kt=0;kt<ft.length;kt++){const Kt=ft[kt];N?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,0,0,Ht,Et,Kt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,kt+1,jt,Ht,Et,Kt.image[rt])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Q.__version=lt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function gt(T,S,V,J,lt,Q){const Nt=s.convert(V.format,V.colorSpace),_t=s.convert(V.type),Ot=w(V.internalFormat,Nt,_t,V.colorSpace),Bt=i.get(S),ut=i.get(V);if(ut.__renderTarget=S,!Bt.__hasExternalTextures){const Ct=Math.max(1,S.width>>Q),qt=Math.max(1,S.height>>Q);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Q,Ot,Ct,qt,S.depth,0,Nt,_t,null):e.texImage2D(lt,Q,Ot,Ct,qt,0,Nt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,lt,ut.__webglTexture,0,vt(S)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,lt,ut.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(T,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer){const J=S.depthTexture,lt=J&&J.isDepthTexture?J.type:null,Q=M(S.stencilBuffer,lt),Nt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=vt(S);ht(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,Q,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,T)}else{const J=S.textures;for(let lt=0;lt<J.length;lt++){const Q=J[lt],Nt=s.convert(Q.format,Q.colorSpace),_t=s.convert(Q.type),Ot=w(Q.internalFormat,Nt,_t,Q.colorSpace),Bt=vt(S);V&&ht(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Ot,S.width,S.height):ht(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Ot,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);const lt=J.__webglTexture,Q=vt(S);if(S.depthTexture.format===Cs)ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(S.depthTexture.format===Rs)ht(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function it(T){const S=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",lt)};J.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=J}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const J=T.texture.mipmaps;J&&J.length>0?bt(S.__webglFramebuffer[0],T):bt(S.__webglFramebuffer,T)}else if(V){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=n.createRenderbuffer(),Lt(S.__webglDepthbuffer[J],T,!1);else{const lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Q)}}else{const J=T.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Lt(S.__webglDepthbuffer,T,!1);else{const lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(T,S,V){const J=i.get(T);S!==void 0&&gt(J.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&it(T)}function R(T){const S=T.texture,V=i.get(T),J=i.get(S);T.addEventListener("dispose",I);const lt=T.textures,Q=T.isWebGLCubeRenderTarget===!0,Nt=lt.length>1;if(Nt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=S.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[_t]=[];for(let Ot=0;Ot<S.mipmaps.length;Ot++)V.__webglFramebuffer[_t][Ot]=n.createFramebuffer()}else V.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let _t=0;_t<S.mipmaps.length;_t++)V.__webglFramebuffer[_t]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let _t=0,Ot=lt.length;_t<Ot;_t++){const Bt=i.get(lt[_t]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&ht(T)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _t=0;_t<lt.length;_t++){const Ot=lt[_t];V.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[_t]);const Bt=s.convert(Ot.format,Ot.colorSpace),ut=s.convert(Ot.type),Ct=w(Ot.internalFormat,Bt,ut,Ot.colorSpace,T.isXRRenderTarget===!0),qt=vt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Ct,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,V.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),xt(n.TEXTURE_CUBE_MAP,S);for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ot=0;Ot<S.mipmaps.length;Ot++)gt(V.__webglFramebuffer[_t][Ot],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot);else gt(V.__webglFramebuffer[_t],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let _t=0,Ot=lt.length;_t<Ot;_t++){const Bt=lt[_t],ut=i.get(Bt);let Ct=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ct=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ut.__webglTexture),xt(Ct,Bt),gt(V.__webglFramebuffer,T,Bt,n.COLOR_ATTACHMENT0+_t,Ct,0),m(Bt)&&p(Ct)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(_t=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,J.__webglTexture),xt(_t,S),S.mipmaps&&S.mipmaps.length>0)for(let Ot=0;Ot<S.mipmaps.length;Ot++)gt(V.__webglFramebuffer[Ot],T,S,n.COLOR_ATTACHMENT0,_t,Ot);else gt(V.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,_t,0);m(S)&&p(_t),e.unbindTexture()}T.depthBuffer&&it(T)}function X(T){const S=T.textures;for(let V=0,J=S.length;V<J;V++){const lt=S[V];if(m(lt)){const Q=b(T),Nt=i.get(lt).__webglTexture;e.bindTexture(Q,Nt),p(Q),e.unbindTexture()}}}const q=[],tt=[];function nt(T){if(T.samples>0){if(ht(T)===!1){const S=T.textures,V=T.width,J=T.height;let lt=n.COLOR_BUFFER_BIT;const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(T),_t=S.length>1;if(_t)for(let Bt=0;Bt<S.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Ot=T.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<S.length;Bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);const ut=i.get(S[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,lt,n.NEAREST),l===!0&&(q.length=0,tt.length=0,q.push(n.COLOR_ATTACHMENT0+Bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(q.push(Q),tt.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Bt=0;Bt<S.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);const ut=i.get(S[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function vt(T){return Math.min(r.maxSamples,T.samples)}function ht(T){const S=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(T){const S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function Zt(T,S){const V=T.colorSpace,J=T.format,lt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Br&&V!==_i&&(oe.getTransfer(V)===ue?(J!==Rn||lt!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=St,this.setupRenderTarget=R,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ht}function HM(n,t){function e(i,r=_i){let s;const o=oe.getTransfer(r);if(i===Xn)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kf)return n.BYTE;if(i===Gf)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===Oc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Wf)return n.ALPHA;if(i===Xf)return n.RGB;if(i===Rn)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===kc)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===qf)return n.RG;if(i===Hc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===zo||i===ko||i===Go||i===Ho)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Il||i===Dl||i===Ul)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Nl||i===Ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fl||i===Nl)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ol)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===zl||i===kl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===Zl||i===Jl||i===Kl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jl||i===Ql||i===tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===jl)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ec||i===nc||i===ic||i===rc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ec)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const VM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WM=`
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

}`;class XM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new od(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ve({vertexShader:VM,fragmentShader:WM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qM extends Xr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new XM,p={},b=e.getContextAttributes();let w=null,M=null;const P=[],C=[],I=new ot;let L=null;const E=new an;E.viewport=new pe;const x=new an;x.viewport=new pe;const D=[E,x],F=new ug;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=P[K];return j===void 0&&(j=new $a,P[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=P[K];return j===void 0&&(j=new $a,P[K]=j),j.getGripSpace()},this.getHand=function(K){let j=P[K];return j===void 0&&(j=new $a,P[K]=j),j.getHandSpace()};function O(K){const j=C.indexOf(K.inputSource);if(j===-1)return;const gt=P[j];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||o),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",Y);for(let K=0;K<P.length;K++){const j=C[K];j!==null&&(C[K]=null,P[K].disconnect(j))}B=null,H=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(w),d=null,f=null,u=null,r=null,M=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",W),r.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Lt=null,bt=null;b.depth&&(bt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=b.stencil?Rs:Cs,Lt=b.stencil?As:Xi);const it={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(it),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new yn(f.textureWidth,f.textureHeight,{format:Rn,type:Xn,depthTexture:new sd(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const gt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,gt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new yn(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Rt.setContext(r),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(K){for(let j=0;j<K.removed.length;j++){const gt=K.removed[j],Lt=C.indexOf(gt);Lt>=0&&(C[Lt]=null,P[Lt].disconnect(gt))}for(let j=0;j<K.added.length;j++){const gt=K.added[j];let Lt=C.indexOf(gt);if(Lt===-1){for(let it=0;it<P.length;it++)if(it>=C.length){C.push(gt),Lt=it;break}else if(C[it]===null){C[it]=gt,Lt=it;break}if(Lt===-1)break}const bt=P[Lt];bt&&bt.connect(gt)}}const k=new U,et=new U;function st(K,j,gt){k.setFromMatrixPosition(j.matrixWorld),et.setFromMatrixPosition(gt.matrixWorld);const Lt=k.distanceTo(et),bt=j.projectionMatrix.elements,it=gt.projectionMatrix.elements,St=bt[14]/(bt[10]-1),R=bt[14]/(bt[10]+1),X=(bt[9]+1)/bt[5],q=(bt[9]-1)/bt[5],tt=(bt[8]-1)/bt[0],nt=(it[8]+1)/it[0],vt=St*tt,ht=St*nt,Mt=Lt/(-tt+nt),Zt=Mt*-tt;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Zt),K.translateZ(Mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),bt[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Pt=St+Mt,T=R+Mt,S=vt-Zt,V=ht+(Lt-Zt),J=X*R/T*Pt,lt=q*R/T*Pt;K.projectionMatrix.makePerspective(S,V,J,lt,Pt,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ct(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let j=K.near,gt=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),F.near=x.near=E.near=j,F.far=x.far=E.far=gt,(B!==F.near||H!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,H=F.far),F.layers.mask=K.layers.mask|6,E.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;const Lt=K.parent,bt=F.cameras;ct(F,Lt);for(let it=0;it<bt.length;it++)ct(bt[it],Lt);bt.length===2?st(F,E,x):F.projectionMatrix.copy(E.projectionMatrix),xt(K,F,Lt)};function xt(K,j,gt){gt===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ps*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return p[K]};let mt=null;function Ft(K,j){if(h=j.getViewerPose(c||o),g=j,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Lt=!1;gt.length!==F.cameras.length&&(F.cameras.length=0,Lt=!0);for(let R=0;R<gt.length;R++){const X=gt[R];let q=null;if(d!==null)q=d.getViewport(X);else{const nt=u.getViewSubImage(f,X);q=nt.viewport,R===0&&(t.setRenderTargetTextures(M,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(M))}let tt=D[R];tt===void 0&&(tt=new an,tt.layers.enable(R),tt.viewport=new pe,D[R]=tt),tt.matrix.fromArray(X.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(X.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(q.x,q.y,q.width,q.height),R===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Lt===!0&&F.cameras.push(tt)}const bt=r.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const R=u.getDepthInformation(gt[0]);R&&R.isValid&&R.texture&&m.init(R,r.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let R=0;R<gt.length;R++){const X=gt[R].camera;if(X){let q=p[X];q||(q=new od,p[X]=q);const tt=u.getCameraImage(X);q.sourceTexture=tt}}}}for(let gt=0;gt<P.length;gt++){const Lt=C[gt],bt=P[gt];Lt!==null&&bt!==void 0&&bt.update(Lt,j,c||o)}mt&&mt(K,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const Rt=new _d;Rt.setAnimationLoop(Ft),this.setAnimationLoop=function(K){mt=K},this.dispose=function(){}}}const Di=new qn,YM=new le;function $M(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,td(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),w=b.envMap,M=b.envMapRotation;w&&(m.envMap.value=w,Di.copy(M),Di.x*=-1,Di.y*=-1,Di.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Di)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ZM(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){const M=w.program;i.uniformBlockBinding(b,M)}function c(b,w){let M=r[b.id];M===void 0&&(g(b),M=h(b),r[b.id]=M,b.addEventListener("dispose",m));const P=w.program;i.updateUBOMapping(b,P);const C=t.render.frame;s[b.id]!==C&&(f(b),s[b.id]=C)}function h(b){const w=u();b.__bindingPointIndex=w;const M=n.createBuffer(),P=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const w=r[b.id],M=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let C=0,I=M.length;C<I;C++){const L=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,x=L.length;E<x;E++){const D=L[E];if(d(D,C,E,P)===!0){const F=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let H=0;for(let O=0;O<B.length;O++){const W=B[O],Y=v(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+H,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,w,M,P){const C=b.value,I=w+"_"+M;if(P[I]===void 0)return typeof C=="number"||typeof C=="boolean"?P[I]=C:P[I]=C.clone(),!0;{const L=P[I];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return P[I]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(b){const w=b.uniforms;let M=0;const P=16;for(let I=0,L=w.length;I<L;I++){const E=Array.isArray(w[I])?w[I]:[w[I]];for(let x=0,D=E.length;x<D;x++){const F=E[x],B=Array.isArray(F.value)?F.value:[F.value];for(let H=0,O=B.length;H<O;H++){const W=B[H],Y=v(W),k=M%P,et=k%Y.boundary,st=k+et;M+=et,st!==0&&P-st<Y.storage&&(M+=P-st),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=Y.storage}}}const C=M%P;return C>0&&(M+=P-C),b.__size=M,b.__cache={},this}function v(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){const w=b.target;w.removeEventListener("dispose",m);const M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(const b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class JM{constructor(t={}){const{canvas:e=Wm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let P=!1;this._outputColorSpace=Ie;let C=0,I=0,L=null,E=-1,x=null;const D=new pe,F=new pe;let B=null;const H=new Gt(0);let O=0,W=e.width,Y=e.height,k=1,et=null,st=null;const ct=new pe(0,0,W,Y),xt=new pe(0,0,W,Y);let mt=!1;const Ft=new $c;let Rt=!1,K=!1;const j=new le,gt=new U,Lt=new pe,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function St(){return L===null?k:1}let R=i;function X(A,z){return e.getContext(A,z)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fc}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",ft,!1),R===null){const z="webgl2";if(R=X(z,A),R===null)throw X(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let q,tt,nt,vt,ht,Mt,Zt,Pt,T,S,V,J,lt,Q,Nt,_t,Ot,Bt,ut,Ct,qt,Ht,Et,jt;function N(){q=new ox(R),q.init(),Ht=new HM(R,q),tt=new Q_(R,q,t,Ht),nt=new kM(R,q),tt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),vt=new cx(R),ht=new AM,Mt=new GM(R,q,nt,ht,tt,Ht,vt),Zt=new ex(M),Pt=new sx(M),T=new mg(R),Et=new K_(R,T),S=new ax(R,T,vt,Et),V=new ux(R,S,T,vt),ut=new hx(R,tt,Mt),_t=new tx(ht),J=new TM(M,Zt,Pt,q,tt,Et,_t),lt=new $M(M,ht),Q=new RM,Nt=new FM(q),Bt=new J_(M,Zt,Pt,nt,V,d,l),Ot=new BM(M,V,tt),jt=new ZM(R,vt,tt,nt),Ct=new j_(R,q,vt),qt=new lx(R,q,vt),vt.programs=J.programs,M.capabilities=tt,M.extensions=q,M.properties=ht,M.renderLists=Q,M.shadowMap=Ot,M.state=nt,M.info=vt}N();const pt=new qM(M,R);this.xr=pt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(W,Y,!1))},this.getSize=function(A){return A.set(W,Y)},this.setSize=function(A,z,$=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,Y=z,e.width=Math.floor(A*k),e.height=Math.floor(z*k),$===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(W*k,Y*k).floor()},this.setDrawingBufferSize=function(A,z,$){W=A,Y=z,k=$,e.width=Math.floor(A*$),e.height=Math.floor(z*$),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ct)},this.setViewport=function(A,z,$,Z){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,z,$,Z),nt.viewport(D.copy(ct).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(xt)},this.setScissor=function(A,z,$,Z){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,z,$,Z),nt.scissor(F.copy(xt).multiplyScalar(k).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){nt.setScissorTest(mt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){st=A},this.getClearColor=function(A){return A.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,$=!0){let Z=0;if(A){let G=!1;if(L!==null){const dt=L.texture.format;G=dt===Vc||dt===Hc||dt===Gc}if(G){const dt=L.texture.type,At=dt===Xn||dt===Xi||dt===Ts||dt===As||dt===Bc||dt===zc,zt=Bt.getClearColor(),It=Bt.getClearAlpha(),Xt=zt.r,$t=zt.g,Vt=zt.b;At?(g[0]=Xt,g[1]=$t,g[2]=Vt,g[3]=It,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Xt,v[1]=$t,v[2]=Vt,v[3]=It,R.clearBufferiv(R.COLOR,0,v))}else Z|=R.COLOR_BUFFER_BIT}z&&(Z|=R.DEPTH_BUFFER_BIT),$&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Bt.dispose(),Q.dispose(),Nt.dispose(),ht.dispose(),Zt.dispose(),Pt.dispose(),V.dispose(),Et.dispose(),jt.dispose(),J.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Ln),pt.removeEventListener("sessionend",Th),Ti.stop()};function yt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const A=vt.autoReset,z=Ot.enabled,$=Ot.autoUpdate,Z=Ot.needsUpdate,G=Ot.type;N(),vt.autoReset=A,Ot.enabled=z,Ot.autoUpdate=$,Ot.needsUpdate=Z,Ot.type=G}function ft(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){const z=A.target;z.removeEventListener("dispose",rt),kt(z)}function kt(A){Kt(A),ht.remove(A)}function Kt(A){const z=ht.get(A).programs;z!==void 0&&(z.forEach(function($){J.releaseProgram($)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,$,Z,G,dt){z===null&&(z=bt);const At=G.isMesh&&G.matrixWorld.determinant()<0,zt=Vp(A,z,$,Z,G);nt.setMaterial(Z,At);let It=$.index,Xt=1;if(Z.wireframe===!0){if(It=S.getWireframeAttribute($),It===void 0)return;Xt=2}const $t=$.drawRange,Vt=$.attributes.position;let se=$t.start*Xt,de=($t.start+$t.count)*Xt;dt!==null&&(se=Math.max(se,dt.start*Xt),de=Math.min(de,(dt.start+dt.count)*Xt)),It!==null?(se=Math.max(se,0),de=Math.min(de,It.count)):Vt!=null&&(se=Math.max(se,0),de=Math.min(de,Vt.count));const Te=de-se;if(Te<0||Te===1/0)return;Et.setup(G,Z,zt,$,It);let xe,ge=Ct;if(It!==null&&(xe=T.get(It),ge=qt,ge.setIndex(xe)),G.isMesh)Z.wireframe===!0?(nt.setLineWidth(Z.wireframeLinewidth*St()),ge.setMode(R.LINES)):ge.setMode(R.TRIANGLES);else if(G.isLine){let Wt=Z.linewidth;Wt===void 0&&(Wt=1),nt.setLineWidth(Wt*St()),G.isLineSegments?ge.setMode(R.LINES):G.isLineLoop?ge.setMode(R.LINE_LOOP):ge.setMode(R.LINE_STRIP)}else G.isPoints?ge.setMode(R.POINTS):G.isSprite&&ge.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Wt=G._multiDrawStarts,Se=G._multiDrawCounts,ae=G._multiDrawCount,nn=It?T.get(It).bytesPerElement:1,Qi=ht.get(Z).currentProgram.getUniforms();for(let rn=0;rn<ae;rn++)Qi.setValue(R,"_gl_DrawID",rn),ge.render(Wt[rn]/nn,Se[rn])}else if(G.isInstancedMesh)ge.renderInstances(se,Te,G.count);else if($.isInstancedBufferGeometry){const Wt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,Wt);ge.renderInstances(se,Te,Se)}else ge.render(se,Te)};function _e(A,z,$){A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=je,A.needsUpdate=!0,Qs(A,z,$),A.side=ci,A.needsUpdate=!0,Qs(A,z,$),A.side=Xe):Qs(A,z,$)}this.compile=function(A,z,$=null){$===null&&($=A),p=Nt.get($),p.init(z),w.push(p),$.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==$&&A.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const Z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const dt=G.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){const zt=dt[At];_e(zt,$,G),Z.add(zt)}else _e(dt,$,G),Z.add(dt)}),p=w.pop(),Z},this.compileAsync=function(A,z,$=null){const Z=this.compile(A,z,$);return new Promise(G=>{function dt(){if(Z.forEach(function(At){ht.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){G(A);return}setTimeout(dt,10)}q.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ce=null;function Zn(A){ce&&ce(A)}function Ln(){Ti.stop()}function Th(){Ti.start()}const Ti=new _d;Ti.setAnimationLoop(Zn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(A){ce=A,pt.setAnimationLoop(A),A===null?Ti.stop():Ti.start()},pt.addEventListener("sessionstart",Ln),pt.addEventListener("sessionend",Th),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,z,L),p=Nt.get(A,w.length),p.init(z),w.push(p),j.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ft.setFromProjectionMatrix(j,zn,z.reversedDepth),K=this.localClippingEnabled,Rt=_t.init(this.clippingPlanes,K),m=Q.get(A,b.length),m.init(),b.push(m),pt.enabled===!0&&pt.isPresenting===!0){const dt=M.xr.getDepthSensingMesh();dt!==null&&Ea(dt,z,-1/0,M.sortObjects)}Ea(A,z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(et,st),it=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,it&&Bt.addToRenderList(m,A),this.info.render.frame++,Rt===!0&&_t.beginShadows();const $=p.state.shadowsArray;Ot.render($,A,z),Rt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,G=m.transmissive;if(p.setupLights(),z.isArrayCamera){const dt=z.cameras;if(G.length>0)for(let At=0,zt=dt.length;At<zt;At++){const It=dt[At];Ch(Z,G,A,It)}it&&Bt.render(A);for(let At=0,zt=dt.length;At<zt;At++){const It=dt[At];Ah(m,A,It,It.viewport)}}else G.length>0&&Ch(Z,G,A,z),it&&Bt.render(A),Ah(m,A,z);L!==null&&I===0&&(Mt.updateMultisampleRenderTarget(L),Mt.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(M,A,z),Et.resetDefaultState(),E=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],Rt===!0&&_t.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ea(A,z,$,Z){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ft.intersectsSprite(A)){Z&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);const At=V.update(A),zt=A.material;zt.visible&&m.push(A,At,zt,$,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ft.intersectsObject(A))){const At=V.update(A),zt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Lt.copy(At.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(zt)){const It=At.groups;for(let Xt=0,$t=It.length;Xt<$t;Xt++){const Vt=It[Xt],se=zt[Vt.materialIndex];se&&se.visible&&m.push(A,At,se,$,Lt.z,Vt)}}else zt.visible&&m.push(A,At,zt,$,Lt.z,null)}}const dt=A.children;for(let At=0,zt=dt.length;At<zt;At++)Ea(dt[At],z,$,Z)}function Ah(A,z,$,Z){const G=A.opaque,dt=A.transmissive,At=A.transparent;p.setupLightsView($),Rt===!0&&_t.setGlobalState(M.clippingPlanes,$),Z&&nt.viewport(D.copy(Z)),G.length>0&&js(G,z,$),dt.length>0&&js(dt,z,$),At.length>0&&js(At,z,$),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Ch(A,z,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new yn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?kn:Xn,minFilter:On,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const dt=p.state.transmissionRenderTarget[Z.id],At=Z.viewport||D;dt.setSize(At.z*M.transmissionResolutionScale,At.w*M.transmissionResolutionScale);const zt=M.getRenderTarget(),It=M.getActiveCubeFace(),Xt=M.getActiveMipmapLevel();M.setRenderTarget(dt),M.getClearColor(H),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),it&&Bt.render($);const $t=M.toneMapping;M.toneMapping=yi;const Vt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Rt===!0&&_t.setGlobalState(M.clippingPlanes,Z),js(A,$,Z),Mt.updateMultisampleRenderTarget(dt),Mt.updateRenderTargetMipmap(dt),q.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let de=0,Te=z.length;de<Te;de++){const xe=z[de],ge=xe.object,Wt=xe.geometry,Se=xe.material,ae=xe.group;if(Se.side===Xe&&ge.layers.test(Z.layers)){const nn=Se.side;Se.side=je,Se.needsUpdate=!0,Rh(ge,$,Z,Wt,Se,ae),Se.side=nn,Se.needsUpdate=!0,se=!0}}se===!0&&(Mt.updateMultisampleRenderTarget(dt),Mt.updateRenderTargetMipmap(dt))}M.setRenderTarget(zt,It,Xt),M.setClearColor(H,O),Vt!==void 0&&(Z.viewport=Vt),M.toneMapping=$t}function js(A,z,$){const Z=z.isScene===!0?z.overrideMaterial:null;for(let G=0,dt=A.length;G<dt;G++){const At=A[G],zt=At.object,It=At.geometry,Xt=At.group;let $t=At.material;$t.allowOverride===!0&&Z!==null&&($t=Z),zt.layers.test($.layers)&&Rh(zt,z,$,It,$t,Xt)}}function Rh(A,z,$,Z,G,dt){A.onBeforeRender(M,z,$,Z,G,dt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(M,z,$,Z,A,dt),G.transparent===!0&&G.side===Xe&&G.forceSinglePass===!1?(G.side=je,G.needsUpdate=!0,M.renderBufferDirect($,z,Z,G,A,dt),G.side=ci,G.needsUpdate=!0,M.renderBufferDirect($,z,Z,G,A,dt),G.side=Xe):M.renderBufferDirect($,z,Z,G,A,dt),A.onAfterRender(M,z,$,Z,G,dt)}function Qs(A,z,$){z.isScene!==!0&&(z=bt);const Z=ht.get(A),G=p.state.lights,dt=p.state.shadowsArray,At=G.state.version,zt=J.getParameters(A,G.state,dt,z,$),It=J.getProgramCacheKey(zt);let Xt=Z.programs;Z.environment=A.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(A.isMeshStandardMaterial?Pt:Zt).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",rt),Xt=new Map,Z.programs=Xt);let $t=Xt.get(It);if($t!==void 0){if(Z.currentProgram===$t&&Z.lightsStateVersion===At)return Lh(A,zt),$t}else zt.uniforms=J.getUniforms(A),A.onBeforeCompile(zt,M),$t=J.acquireProgram(zt,It),Xt.set(It,$t),Z.uniforms=zt.uniforms;const Vt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=_t.uniform),Lh(A,zt),Z.needsLights=Xp(A),Z.lightsStateVersion=At,Z.needsLights&&(Vt.ambientLightColor.value=G.state.ambient,Vt.lightProbe.value=G.state.probe,Vt.directionalLights.value=G.state.directional,Vt.directionalLightShadows.value=G.state.directionalShadow,Vt.spotLights.value=G.state.spot,Vt.spotLightShadows.value=G.state.spotShadow,Vt.rectAreaLights.value=G.state.rectArea,Vt.ltc_1.value=G.state.rectAreaLTC1,Vt.ltc_2.value=G.state.rectAreaLTC2,Vt.pointLights.value=G.state.point,Vt.pointLightShadows.value=G.state.pointShadow,Vt.hemisphereLights.value=G.state.hemi,Vt.directionalShadowMap.value=G.state.directionalShadowMap,Vt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Vt.spotShadowMap.value=G.state.spotShadowMap,Vt.spotLightMatrix.value=G.state.spotLightMatrix,Vt.spotLightMap.value=G.state.spotLightMap,Vt.pointShadowMap.value=G.state.pointShadowMap,Vt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=$t,Z.uniformsList=null,$t}function Ph(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=Vo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Lh(A,z){const $=ht.get(A);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Vp(A,z,$,Z,G){z.isScene!==!0&&(z=bt),Mt.resetTextureUnits();const dt=z.fog,At=Z.isMeshStandardMaterial?z.environment:null,zt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Br,It=(Z.isMeshStandardMaterial?Pt:Zt).get(Z.envMap||At),Xt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$t=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!$.morphAttributes.position,se=!!$.morphAttributes.normal,de=!!$.morphAttributes.color;let Te=yi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Te=M.toneMapping);const xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ge=xe!==void 0?xe.length:0,Wt=ht.get(Z),Se=p.state.lights;if(Rt===!0&&(K===!0||A!==x)){const Ye=A===x&&Z.id===E;_t.setState(Z,A,Ye)}let ae=!1;Z.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Se.state.version||Wt.outputColorSpace!==zt||G.isBatchedMesh&&Wt.batching===!1||!G.isBatchedMesh&&Wt.batching===!0||G.isBatchedMesh&&Wt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Wt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Wt.instancing===!1||!G.isInstancedMesh&&Wt.instancing===!0||G.isSkinnedMesh&&Wt.skinning===!1||!G.isSkinnedMesh&&Wt.skinning===!0||G.isInstancedMesh&&Wt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Wt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Wt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Wt.instancingMorph===!1&&G.morphTexture!==null||Wt.envMap!==It||Z.fog===!0&&Wt.fog!==dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==_t.numPlanes||Wt.numIntersection!==_t.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==$t||Wt.morphTargets!==Vt||Wt.morphNormals!==se||Wt.morphColors!==de||Wt.toneMapping!==Te||Wt.morphTargetsCount!==ge)&&(ae=!0):(ae=!0,Wt.__version=Z.version);let nn=Wt.currentProgram;ae===!0&&(nn=Qs(Z,z,G));let Qi=!1,rn=!1,Kr=!1;const we=nn.getUniforms(),pn=Wt.uniforms;if(nt.useProgram(nn.program)&&(Qi=!0,rn=!0,Kr=!0),Z.id!==E&&(E=Z.id,rn=!0),Qi||x!==A){nt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),we.setValue(R,"projectionMatrix",A.projectionMatrix),we.setValue(R,"viewMatrix",A.matrixWorldInverse);const Qe=we.map.cameraPosition;Qe!==void 0&&Qe.setValue(R,gt.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&we.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&we.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,rn=!0,Kr=!0)}if(G.isSkinnedMesh){we.setOptional(R,G,"bindMatrix"),we.setOptional(R,G,"bindMatrixInverse");const Ye=G.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),we.setValue(R,"boneTexture",Ye.boneTexture,Mt))}G.isBatchedMesh&&(we.setOptional(R,G,"batchingTexture"),we.setValue(R,"batchingTexture",G._matricesTexture,Mt),we.setOptional(R,G,"batchingIdTexture"),we.setValue(R,"batchingIdTexture",G._indirectTexture,Mt),we.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(R,"batchingColorTexture",G._colorsTexture,Mt));const mn=$.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ut.update(G,$,nn),(rn||Wt.receiveShadow!==G.receiveShadow)&&(Wt.receiveShadow=G.receiveShadow,we.setValue(R,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(pn.envMap.value=It,pn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),rn&&(we.setValue(R,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&Wp(pn,Kr),dt&&Z.fog===!0&&lt.refreshFogUniforms(pn,dt),lt.refreshMaterialUniforms(pn,Z,k,Y,p.state.transmissionRenderTarget[A.id]),Vo.upload(R,Ph(Wt),pn,Mt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Vo.upload(R,Ph(Wt),pn,Mt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&we.setValue(R,"center",G.center),we.setValue(R,"modelViewMatrix",G.modelViewMatrix),we.setValue(R,"normalMatrix",G.normalMatrix),we.setValue(R,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Ye=Z.uniformsGroups;for(let Qe=0,Ta=Ye.length;Qe<Ta;Qe++){const Ai=Ye[Qe];jt.update(Ai,nn),jt.bind(Ai,nn)}}return nn}function Wp(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Xp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,z,$){const Z=ht.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ht.get(A.texture).__webglTexture=z,ht.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const $=ht.get(A);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0};const qp=R.createFramebuffer();this.setRenderTarget=function(A,z=0,$=0){L=A,C=z,I=$;let Z=!0,G=null,dt=!1,At=!1;if(A){const It=ht.get(A);if(It.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(It.__webglFramebuffer===void 0)Mt.setupRenderTarget(A);else if(It.__hasExternalTextures)Mt.rebindTextures(A,ht.get(A.texture).__webglTexture,ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Vt=A.depthTexture;if(It.__boundDepthTexture!==Vt){if(Vt!==null&&ht.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(A)}}const Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(At=!0);const $t=ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[z])?G=$t[z][$]:G=$t[z],dt=!0):A.samples>0&&Mt.useMultisampledRTT(A)===!1?G=ht.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?G=$t[$]:G=$t,D.copy(A.viewport),F.copy(A.scissor),B=A.scissorTest}else D.copy(ct).multiplyScalar(k).floor(),F.copy(xt).multiplyScalar(k).floor(),B=mt;if($!==0&&(G=qp),nt.bindFramebuffer(R.FRAMEBUFFER,G)&&Z&&nt.drawBuffers(A,G),nt.viewport(D),nt.scissor(F),nt.setScissorTest(B),dt){const It=ht.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,It.__webglTexture,$)}else if(At){const It=z;for(let Xt=0;Xt<A.textures.length;Xt++){const $t=ht.get(A.textures[Xt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Xt,$t.__webglTexture,$,It)}}else if(A!==null&&$!==0){const It=ht.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,It.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(A,z,$,Z,G,dt,At,zt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){nt.bindFramebuffer(R.FRAMEBUFFER,It);try{const Xt=A.textures[zt],$t=Xt.format,Vt=Xt.type;if(!tt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Z&&$>=0&&$<=A.height-G&&(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+zt),R.readPixels(z,$,Z,G,Ht.convert($t),Ht.convert(Vt),dt))}finally{const Xt=L!==null?ht.get(L).__webglFramebuffer:null;nt.bindFramebuffer(R.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,z,$,Z,G,dt,At,zt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(z>=0&&z<=A.width-Z&&$>=0&&$<=A.height-G){nt.bindFramebuffer(R.FRAMEBUFFER,It);const Xt=A.textures[zt],$t=Xt.format,Vt=Xt.type;if(!tt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,se),R.bufferData(R.PIXEL_PACK_BUFFER,dt.byteLength,R.STREAM_READ),A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+zt),R.readPixels(z,$,Z,G,Ht.convert($t),Ht.convert(Vt),0);const de=L!==null?ht.get(L).__webglFramebuffer:null;nt.bindFramebuffer(R.FRAMEBUFFER,de);const Te=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Xm(R,Te,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,se),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,dt),R.deleteBuffer(se),R.deleteSync(Te),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,$=0){const Z=Math.pow(2,-$),G=Math.floor(A.image.width*Z),dt=Math.floor(A.image.height*Z),At=z!==null?z.x:0,zt=z!==null?z.y:0;Mt.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,At,zt,G,dt),nt.unbindTexture()};const Yp=R.createFramebuffer(),$p=R.createFramebuffer();this.copyTextureToTexture=function(A,z,$=null,Z=null,G=0,dt=null){dt===null&&(G!==0?(Is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=G,G=0):dt=0);let At,zt,It,Xt,$t,Vt,se,de,Te;const xe=A.isCompressedTexture?A.mipmaps[dt]:A.image;if($!==null)At=$.max.x-$.min.x,zt=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,Xt=$.min.x,$t=$.min.y,Vt=$.isBox3?$.min.z:0;else{const mn=Math.pow(2,-G);At=Math.floor(xe.width*mn),zt=Math.floor(xe.height*mn),A.isDataArrayTexture?It=xe.depth:A.isData3DTexture?It=Math.floor(xe.depth*mn):It=1,Xt=0,$t=0,Vt=0}Z!==null?(se=Z.x,de=Z.y,Te=Z.z):(se=0,de=0,Te=0);const ge=Ht.convert(z.format),Wt=Ht.convert(z.type);let Se;z.isData3DTexture?(Mt.setTexture3D(z,0),Se=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Mt.setTexture2DArray(z,0),Se=R.TEXTURE_2D_ARRAY):(Mt.setTexture2D(z,0),Se=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const ae=R.getParameter(R.UNPACK_ROW_LENGTH),nn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Qi=R.getParameter(R.UNPACK_SKIP_PIXELS),rn=R.getParameter(R.UNPACK_SKIP_ROWS),Kr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,xe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xt),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Vt);const we=A.isDataArrayTexture||A.isData3DTexture,pn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const mn=ht.get(A),Ye=ht.get(z),Qe=ht.get(mn.__renderTarget),Ta=ht.get(Ye.__renderTarget);nt.bindFramebuffer(R.READ_FRAMEBUFFER,Qe.__webglFramebuffer),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ta.__webglFramebuffer);for(let Ai=0;Ai<It;Ai++)we&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ht.get(A).__webglTexture,G,Vt+Ai),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ht.get(z).__webglTexture,dt,Te+Ai)),R.blitFramebuffer(Xt,$t,At,zt,se,de,At,zt,R.DEPTH_BUFFER_BIT,R.NEAREST);nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||ht.has(A)){const mn=ht.get(A),Ye=ht.get(z);nt.bindFramebuffer(R.READ_FRAMEBUFFER,Yp),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,$p);for(let Qe=0;Qe<It;Qe++)we?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mn.__webglTexture,G,Vt+Qe):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,mn.__webglTexture,G),pn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ye.__webglTexture,dt,Te+Qe):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ye.__webglTexture,dt),G!==0?R.blitFramebuffer(Xt,$t,At,zt,se,de,At,zt,R.COLOR_BUFFER_BIT,R.NEAREST):pn?R.copyTexSubImage3D(Se,dt,se,de,Te+Qe,Xt,$t,At,zt):R.copyTexSubImage2D(Se,dt,se,de,Xt,$t,At,zt);nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else pn?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Se,dt,se,de,Te,At,zt,It,ge,Wt,xe.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Se,dt,se,de,Te,At,zt,It,ge,xe.data):R.texSubImage3D(Se,dt,se,de,Te,At,zt,It,ge,Wt,xe):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,dt,se,de,At,zt,ge,Wt,xe.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,dt,se,de,xe.width,xe.height,ge,xe.data):R.texSubImage2D(R.TEXTURE_2D,dt,se,de,At,zt,ge,Wt,xe);R.pixelStorei(R.UNPACK_ROW_LENGTH,ae),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Qi),R.pixelStorei(R.UNPACK_SKIP_ROWS,rn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Kr),dt===0&&z.generateMipmaps&&R.generateMipmap(Se),nt.unbindTexture()},this.initRenderTarget=function(A){ht.get(A).__webglFramebuffer===void 0&&Mt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Mt.setTextureCube(A,0):A.isData3DTexture?Mt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Mt.setTexture2DArray(A,0):Mt.setTexture2D(A,0),nt.unbindTexture()},this.resetState=function(){C=0,I=0,L=null,nt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Wo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const KM=new rh(-1,1,1,-1,0,1);class jM extends me{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const QM=new jM;class oh{constructor(t){this._mesh=new Jt(QM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,KM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ty extends Zr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ds.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new oh(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wu extends Zr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class ey extends Zr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ny{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ot);this._width=i.width,this._height=i.height,e=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ty(Wo),this.copyPass.material.blending=oi,this.clock=new fg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wu!==void 0&&(o instanceof Wu?i=!0:o instanceof ey&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class iy extends Zr{constructor(t,e,i=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,e,i){const r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}}const ry={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Gr extends Zr{constructor(t,e=1,i,r){super(),this.strength=e,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(s,o,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new yn(s,o,{type:kn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new yn(s,o,{type:kn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=ry;this.highPassUniforms=Ds.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ot(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ds.clone(Wo.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,blending:ne,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new qe,this._fsQuad=new oh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ot(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Gr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Gr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Gr.BlurDirectionX=new ot(1,0);Gr.BlurDirectionY=new ot(0,1);const Do={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class sy extends Zr{constructor(){super(),this.uniforms=Ds.clone(Do.uniforms),this.material=new tg({name:Do.name,uniforms:this.uniforms,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader}),this._fsQuad=new oh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Df?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ff?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Of?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Hr=[{baseY:1.35,height:2.05,radius:3.15,lobes:7,phase:.25,twist:.055},{baseY:2.3,height:1.95,radius:2.68,lobes:8,phase:1.15,twist:-.05},{baseY:3.25,height:1.85,radius:2.22,lobes:7,phase:2.05,twist:.06},{baseY:4.2,height:1.75,radius:1.78,lobes:6,phase:.62,twist:-.055},{baseY:5.1,height:1.65,radius:1.36,lobes:6,phase:1.75,twist:.06},{baseY:5.98,height:1.5,radius:.96,lobes:5,phase:2.6,twist:-.06},{baseY:6.8,height:1.3,radius:.58,lobes:5,phase:.95,twist:.07}].map(n=>({...n,topY:n.baseY+n.height})),Ne=Hr[Hr.length-1].topY,oy=.92;function wd(n,t){if(t<n.baseY||t>n.topY)return 0;const e=(n.topY-t)/n.height;return n.radius*Math.pow(Math.max(0,e),oy)}function tn(n){let t=0;for(const e of Hr){const i=wd(e,n);i>t&&(t=i)}return t}function ay(n,t){t<n&&([n,t]=[t,n]);let e=0;for(const i of Hr){if(t<i.baseY||n>i.topY)continue;const r=Math.max(n,i.baseY),s=wd(i,r);s>e&&(e=s)}return e}const Tt=Math.PI*2;function pa(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const ie=(n,t,e)=>Math.min(e,Math.max(t,n)),Vn=(n,t)=>(n%t+t)%t,_n=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));function ly(n,t){let e=Vn(t-n+Math.PI,Tt)-Math.PI;return e===-Math.PI&&(e=Math.PI),e}function bd(n,t,e,i){return n+ly(n,t)*(1-Math.exp(-e*i))}function un(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function fn(n,{srgb:t=!0}={}){const e=new ua(n);return t&&(e.colorSpace=Ie),e.minFilter=On,e.magFilter=ln,e.generateMipmaps=!0,e}function si(n,t,e=1){const i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453123;return i-Math.floor(i)}function Ed(n,t,e=1){const i=Math.floor(n),r=Math.floor(t),s=n-i,o=t-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=si(i,r,e),h=si(i+1,r,e),u=si(i,r+1,e),f=si(i+1,r+1,e);return(c+(h-c)*a)*(1-l)+(u+(f-u)*a)*l}function Xu(n,t,e=1,i=4){let r=0,s=.5,o=0;for(let a=0;a<i;a+=1)r+=s*Ed(n,t,e+a*13.17),o+=s,n=n*2.07+11.3,t=t*2.07+7.9,s*=.5;return r/o}function ta(n,t,e=1,i=6,r=4){let s=0,o=0;for(let a=0;a<i;a+=1){const l=1+Math.floor(si(a,1,e)*r),c=1+Math.floor(si(a,2,e)*r),h=si(a,3,e)*Math.PI*2,u=1/(1+a*.24);s+=Math.sin((n*l+t*c)*Math.PI*2+h)*u,o+=u}return s/o}function xi(n=256){const t=un(n,n),e=t.getContext("2d"),i=n/2,r=e.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,0.95)"),r.addColorStop(.28,"rgba(255,255,255,0.58)"),r.addColorStop(.55,"rgba(255,255,255,0.16)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,n),fn(t)}function cy(n=256){const t=un(n,n),e=t.getContext("2d"),i=n/2,r=e.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.08,"rgba(255,255,255,0.8)"),r.addColorStop(.22,"rgba(190,215,255,0.18)"),r.addColorStop(1,"rgba(160,190,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,n),e.globalCompositeOperation="lighter";function s(o,a,l,c){e.save(),e.translate(i,i),e.rotate(o);const h=e.createLinearGradient(-a,0,a,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath(),e.moveTo(-a,0),e.quadraticCurveTo(0,-l,a,0),e.quadraticCurveTo(0,l,-a,0),e.fill(),e.restore()}return s(0,i*.98,i*.07,.95),s(Math.PI/2,i*.98,i*.07,.95),s(Math.PI/4,i*.42,i*.035,.5),s(-Math.PI/4,i*.42,i*.035,.5),fn(t)}function Td(n=256){const t=un(n,n),e=t.getContext("2d"),i=n/2,r=n*.415;e.save(),e.translate(i,i),e.lineCap="round",e.strokeStyle="rgba(255,255,255,0.96)",e.shadowColor="rgba(255,224,170,0.95)",e.shadowBlur=n*.035,e.lineWidth=n*.013;for(let s=0;s<4;s+=1){const o=s*(Math.PI/2)+.22;e.beginPath(),e.arc(0,0,r,o,o+Math.PI/2-.44),e.stroke()}e.fillStyle="rgba(255,255,255,0.98)";for(let s=0;s<4;s+=1){const o=s*(Math.PI/2),a=Math.cos(o)*r,l=Math.sin(o)*r;e.save(),e.translate(a,l),e.rotate(o),e.beginPath(),e.moveTo(n*.022,0),e.lineTo(0,n*.011),e.lineTo(-n*.022,0),e.lineTo(0,-n*.011),e.closePath(),e.fill(),e.restore()}return e.restore(),fn(t)}function Ad(n=512){const t=un(n,n),e=t.getContext("2d"),i=n/2;e.globalCompositeOperation="lighter";const r=e.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,232,170,0.95)"),r.addColorStop(.12,"rgba(255,214,125,0.45)"),r.addColorStop(.36,"rgba(255,196,96,0.1)"),r.addColorStop(1,"rgba(255,180,70,0)"),e.fillStyle=r,e.fillRect(0,0,n,n);for(let s=0;s<16;s+=1){const o=s/16*Math.PI*2,a=s%2===0,l=a?i*.96:i*.58,c=a?i*.045:i*.03;e.save(),e.translate(i,i),e.rotate(o);const h=e.createLinearGradient(0,0,l,0);h.addColorStop(0,"rgba(255,240,200,0.7)"),h.addColorStop(.35,"rgba(255,216,140,0.28)"),h.addColorStop(1,"rgba(255,200,100,0)"),e.fillStyle=h,e.beginPath(),e.moveTo(0,-c),e.quadraticCurveTo(l*.5,-c*.2,l,0),e.quadraticCurveTo(l*.5,c*.2,0,c),e.closePath(),e.fill(),e.restore()}return fn(t)}function hy(n=128){const t=un(n,n),e=t.getContext("2d"),i=n/2;e.translate(i,i),e.lineCap="round",e.shadowColor="rgba(210,230,255,0.95)",e.shadowBlur=n*.055;const r=n*.36;for(let o=0;o<6;o+=1){e.save(),e.rotate(o/6*Math.PI*2),e.strokeStyle="rgba(250,253,255,0.97)",e.lineWidth=Math.max(1.4,n*.034),e.beginPath(),e.moveTo(0,0),e.lineTo(r,0),e.stroke(),e.lineWidth=Math.max(1,n*.023);for(const[a,l,c]of[[.42,.24,.92],[.66,.2,.86],[.84,.12,.78]])for(const h of[-1,1])e.beginPath(),e.moveTo(r*a,0),e.lineTo(r*(a+Math.cos(c)*l),h*r*Math.sin(c)*l),e.stroke();e.restore()}const s=e.createRadialGradient(0,0,0,0,0,n*.13);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.36,"rgba(240,248,255,0.85)"),s.addColorStop(1,"rgba(220,236,255,0)"),e.fillStyle=s,e.beginPath(),e.arc(0,0,n*.13,0,Math.PI*2),e.fill(),e.shadowBlur=0,fn(t)}function uy(n=512){const t=un(n,n),e=t.getContext("2d"),i=e.createImageData(n,n),r=i.data,s=Math.PI*2,o=73;for(let l=0;l<n;l+=1){const c=l/n;for(let h=0;h<n;h+=1){const u=h/n,f=Math.sin(u*s*3+Math.sin(c*s*2)*.8)*.5+Math.sin(c*s*4+Math.sin(u*s*3)*.6)*.34,d=ta(u,c,o,6,4)*.55,g=ta(u,c,o+9,6,17)*.5,v=si(h,l,o+37);let m=171+f*3+d*30+g*18;v>.9965&&(m+=(v-.9965)*9e3);const p=(l*n+h)*4;r[p]=Math.max(0,Math.min(255,m*.87)),r[p+1]=Math.max(0,Math.min(255,m*.95)),r[p+2]=Math.max(0,Math.min(255,m*1.1)),r[p+3]=255}}e.putImageData(i,0,0);const a=pa(98629031);for(let l=0;l<1100;l+=1){const c=a()*n,h=a()*n,u=.35+Math.pow(a(),3)*1.6;e.fillStyle=`rgba(238,247,255,${.3+a()*.58})`,e.beginPath(),e.arc(c,h,u,0,Math.PI*2),e.fill()}return fn(t)}function fy(n=512){const t=un(n,n),e=t.getContext("2d"),i=new Float32Array(n*n),r=Math.PI*2,s=61,o=(h,u)=>{const f=Math.sin(h*r*2+Math.sin(u*r*1.5)*.9)*.2+Math.sin(u*r*1.3+Math.sin(h*r*2)*.7)*.12,d=ta(h,u,s,6,4)*.78,g=ta(h,u,s+3,4,13)*.18;return f+d+g};for(let h=0;h<n;h+=1)for(let u=0;u<n;u+=1)i[h*n+u]=o(u/n,h/n);const a=e.createImageData(n,n),l=a.data,c=24;for(let h=0;h<n;h+=1){const u=(h-1+n)%n,f=(h+1)%n;for(let d=0;d<n;d+=1){const g=(d-1+n)%n,v=(d+1)%n,m=(i[h*n+v]-i[h*n+g])*c,p=(i[f*n+d]-i[u*n+d])*c;let b=-m,w=p,M=1;const P=Math.hypot(b,w,M);b/=P,w/=P,M/=P;const C=(h*n+d)*4;l[C]=Math.round((b*.5+.5)*255),l[C+1]=Math.round((w*.5+.5)*255),l[C+2]=Math.round((M*.5+.5)*255),l[C+3]=255}}return e.putImageData(a,0,0),fn(t,{srgb:!1})}function dy(n=256){const t=un(n,n),e=t.getContext("2d"),i=e.createImageData(n,n),r=i.data;for(let o=0;o<n;o+=1)for(let a=0;a<n;a+=1){const l=(si(a,o,19)-.5)*62,c=Math.sin(a*.55+Math.sin(o*.08)*2.2)*9+Math.sin(o*.31+a*.09)*7,h=(Ed(a*.045,o*.045,23)-.5)*44,u=Math.max(0,Math.min(255,128+l+c+h)),f=(o*n+a)*4;r[f]=u,r[f+1]=u,r[f+2]=u,r[f+3]=255}e.putImageData(i,0,0);const s=fn(t,{srgb:!1});return s.wrapS=ri,s.wrapT=ri,s}function Cd(n=512,t=64){const e=un(n,t),i=e.getContext("2d"),r=i.createLinearGradient(0,0,n,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.35,"rgba(180,215,255,0.22)"),r.addColorStop(.78,"rgba(240,247,255,0.85)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.ellipse(n/2,t/2,n/2,t*.22,0,0,Math.PI*2),i.fill();const s=i.createRadialGradient(n*.93,t/2,0,n*.93,t/2,t*.8);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.45,"rgba(200,225,255,0.2)"),s.addColorStop(1,"rgba(180,210,255,0)"),i.fillStyle=s,i.fillRect(0,0,n,t),fn(e)}function py(n=512){const t=un(n,n),e=t.getContext("2d");e.clearRect(0,0,n,n),e.globalCompositeOperation="lighter";const i=[{x:.5,y:.48,r:.46,color:"rgba(86, 72, 214, 0.5)"},{x:.32,y:.5,r:.34,color:"rgba(34, 158, 178, 0.36)"},{x:.68,y:.46,r:.33,color:"rgba(190, 82, 178, 0.31)"},{x:.56,y:.33,r:.29,color:"rgba(52, 104, 250, 0.32)"},{x:.43,y:.64,r:.36,color:"rgba(132, 72, 218, 0.24)"},{x:.5,y:.5,r:.2,color:"rgba(255, 188, 114, 0.12)"}];for(const r of i){const s=n*r.x,o=n*r.y,a=n*r.r,l=e.createRadialGradient(s,o,0,s,o,a);l.addColorStop(0,r.color),l.addColorStop(.45,r.color.replace(/[\d.]+\)$/,"0.18)")),l.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=l,e.fillRect(0,0,n,n)}for(let r=0;r<260;r+=1){const s=r*2.399963%(Math.PI*2),o=n*(.08+r*37%100/100*.38),a=n*.5+Math.cos(s)*o,l=n*.5+Math.sin(s)*o*.72,c=.5+r*7%5*.32;e.fillStyle=`rgba(255, 248, 232, ${.18+r*11%5*.06})`,e.beginPath(),e.arc(a,l,c,0,Math.PI*2),e.fill()}return e.globalCompositeOperation="source-over",fn(t)}function qu(n=512){const t=un(n,n),e=t.getContext("2d"),i=n/2,r=e.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,0.75)"),r.addColorStop(.22,"rgba(255,244,220,0.4)"),r.addColorStop(.55,"rgba(255,225,180,0.1)"),r.addColorStop(1,"rgba(255,210,150,0)"),e.fillStyle=r,e.fillRect(0,0,n,n),fn(t)}function my(n=1024,t=512){const e=un(n,t),i=e.getContext("2d"),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#070c1d"),r.addColorStop(.28,"#152752"),r.addColorStop(.46,"#493b76"),r.addColorStop(.53,"#885e88"),r.addColorStop(.63,"#3f5c8e"),r.addColorStop(.8,"#8ba7ce"),r.addColorStop(1,"#52709b"),i.fillStyle=r,i.fillRect(0,0,n,t),i.globalCompositeOperation="lighter";const s=[[.13,.33,.09,"rgba(255,224,168,0.78)"],[.31,.45,.12,"rgba(255,126,110,0.4)"],[.47,.25,.11,"rgba(138,188,255,0.42)"],[.62,.42,.13,"rgba(255,196,98,0.42)"],[.74,.36,.09,"rgba(126,226,255,0.4)"],[.86,.48,.14,"rgba(184,130,255,0.36)"],[.58,.16,.06,"rgba(230,238,255,0.72)"]];for(const[a,l,c,h]of s){const u=a*n,f=l*t,d=c*t,g=i.createRadialGradient(u,f,0,u,f,d);g.addColorStop(0,h),g.addColorStop(.45,h.replace(/[\d.]+\)$/,"0.18)")),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-d,f-d,d*2,d*2)}i.globalCompositeOperation="source-over";const o=fn(e);return o.mapping=qo,o}function gy(n=512,t=128){const e=un(n,t),i=e.getContext("2d"),r=i.createImageData(n,t),s=r.data;for(let o=0;o<t;o+=1){const a=o/(t-1),l=Math.pow(Math.sin(Math.PI*Math.min(1,a*1.04)),1.4)*(1-.36*Math.max(0,a-.68)/.32);for(let c=0;c<n;c+=1){const h=c/(n-1),u=Xu(h*5.2+.8,a*2.6+1.4,83,4),f=Xu(h*13+4.1,a*6.2+.7,89,2),d=Math.pow(Math.max(0,Math.min(1,(u-.25)*1.6)),1.3)*(.58+f*.6),g=Math.min(1,h/.12)*Math.min(1,(1-h)/.12),v=Math.max(0,Math.min(1,g*l*d*.92)),m=(o*n+c)*4;s[m]=188,s[m+1]=207,s[m+2]=237,s[m+3]=Math.round(v*255)}}return i.putImageData(r,0,0),fn(e)}const hs=new U;function vn(n,t,e,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;hs.copy(t),hs[i]=0,hs.normalize();const c=.5*o/(o+a),h=1-hs.angleTo(n)/l;return Math.sign(hs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class vi extends Yr{constructor(t=1,e=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,h=new U(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new U,m=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[b+0]=vn(v,c,"z","y",s,i),d[b+1]=1-vn(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),d[b+0]=1-vn(v,c,"z","y",s,i),d[b+1]=1-vn(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),d[b+0]=1-vn(v,c,"x","z",s,t),d[b+1]=vn(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[b+0]=1-vn(v,c,"x","z",s,t),d[b+1]=1-vn(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[b+0]=1-vn(v,c,"x","y",s,t),d[b+1]=1-vn(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),d[b+0]=vn(v,c,"x","y",s,t),d[b+1]=1-vn(v,c,"y","x",s,e);break}}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.segments,t.radius)}}const vy=`
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float speed = 1.4 + fract(aPhase * 5.31) * 1.6;
    float twinkle = 0.55 + 0.45 * sin(uTime * speed + aPhase * 6.2831853);
    vColor = color;
    vTwinkle = twinkle;
    float size = aSize * uViewScale / max(1.0, -mv.z) * (0.76 + 0.32 * twinkle);
    gl_PointSize = clamp(size, 1.6, 22.0);
    gl_Position = projectionMatrix * mv;
  }
`,_y=`
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(q);
    float halo = smoothstep(1.0, 0.0, d);
    float core = smoothstep(0.4, 0.0, d);
    float spikes = smoothstep(0.16, 0.0, q.x) * smoothstep(1.0, 0.12, q.y)
                 + smoothstep(0.16, 0.0, q.y) * smoothstep(1.0, 0.12, q.x);
    float alpha = pow(halo, 2.2) * 0.74 + pow(core, 2.0) * 0.98 + spikes * 0.16;
    vec3 col = vColor * alpha * (0.78 + 0.42 * vTwinkle);
    gl_FragColor = vec4(col, 1.0);
  }
`,xy=`
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float speed = 0.55 + fract(aPhase * 9.17) * 1.8;
    float twinkle = 0.5 + 0.5 * sin(uTime * speed + aPhase * 6.2831853);
    vColor = color;
    vAlpha = 0.28 + 0.72 * twinkle;
    float size = aSize * uViewScale / max(1.0, -mv.z) * (0.74 + 0.34 * twinkle);
    gl_PointSize = clamp(size, 1.2, 17.0);
    gl_Position = projectionMatrix * mv;
  }
`,My=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(q);
    float halo = smoothstep(1.0, 0.0, d);
    float core = smoothstep(0.32, 0.0, d);
    float spikes = smoothstep(0.14, 0.0, q.x) * smoothstep(1.0, 0.12, q.y)
                 + smoothstep(0.14, 0.0, q.y) * smoothstep(1.0, 0.12, q.x);
    float alpha = clamp(pow(halo, 2.1) * 0.55 + pow(core, 2.0) * 0.95 + spikes * 0.14, 0.0, 1.0) * vAlpha;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`,yy=["#ffd38a","#fff0d2","#ffbb78","#e9a6a0","#b6bee8","#92d4e6","#a5d7bf","#f2a47e"],Sy={white:"#edf5ff",blue:"#bfe0ff",ice:"#9ad7ff",gold:"#ffe0a0",warm:"#ffefd2",violet:"#d1bfff",pink:"#ffbad8",mint:"#a8f2da"};function wy(n=.66,t=.29){const e=new Ws;for(let i=0;i<10;i+=1){const r=i%2===0?n:t,s=-Math.PI/2+i*Math.PI/5,o=Math.cos(s)*r,a=Math.sin(s)*r;i===0?e.moveTo(o,a):e.lineTo(o,a)}return e.closePath(),e}function by(){const n=new ye;n.name="star-topper";const t=new Yi(wy(),{depth:.16,bevelEnabled:!0,bevelSegments:2,bevelSize:.035,bevelThickness:.035,curveSegments:1});t.center();const e=new Hn({color:"#ffe4a3",emissive:"#ffae42",emissiveIntensity:.55,metalness:.25,roughness:.2}),i=new Jt(t,e);i.scale.setScalar(.95),i.castShadow=!1,n.add(i);const r=Ad(512),s=new qe({map:r,color:"#ffe4ad",transparent:!0,opacity:.06,depthWrite:!1,depthTest:!0,blending:ne,fog:!1,side:Xe}),o=new Jt(new Be(2.8,2.8),s);o.position.z=-.3,o.renderOrder=8,n.add(o);const a=xi(256),l=new We({map:a,color:"#ffd58a",transparent:!0,opacity:.055,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),c=new Ke(l);c.scale.setScalar(1.85),c.position.z=.12,c.renderOrder=7,n.add(c);const h=new We({map:a,color:"#fff8e6",transparent:!0,opacity:.1,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),u=new Ke(h);return u.scale.setScalar(.72),u.position.z=.25,u.renderOrder=9,n.add(u),{group:n,star:i,rays:o,halo:c,core:u}}let hl=null,us=null,fs=null;function Ey(){if(us)return us;const n=new Ws;return n.moveTo(.012,0),n.bezierCurveTo(-.005,.1,.045,.165,.125,.15),n.bezierCurveTo(.195,.135,.245,.06,.235,.005),n.bezierCurveTo(.225,-.06,.16,-.125,.09,-.11),n.bezierCurveTo(.045,-.1,.015,-.055,.012,0),us=new Yi(n,{depth:.026,bevelEnabled:!0,bevelSegments:2,bevelSize:.006,bevelThickness:.005,curveSegments:16}),us.translate(0,0,-.013),us}function Ty(){if(fs)return fs;const n=new Ws;return n.moveTo(-.042,0),n.lineTo(.042,0),n.lineTo(.058,-.285),n.lineTo(0,-.24),n.lineTo(-.058,-.285),n.closePath(),fs=new Yi(n,{depth:.013,bevelEnabled:!0,bevelSegments:1,bevelSize:.004,bevelThickness:.004,curveSegments:2}),fs.translate(0,0,-.0065),fs}function Rd({width:n,height:t,depth:e,color:i,ribbonColor:r,position:s,rotation:o=0}){const a=new ye;a.position.set(s[0],s[1],s[2]),a.rotation.y=o,hl||(hl=dy(256));const l=hl,c=new Qo({color:i,roughness:.62,metalness:.02,clearcoat:.12,clearcoatRoughness:.55,sheen:.32,sheenRoughness:.6,sheenColor:new Gt("#f0dfc6"),bumpMap:l,bumpScale:.024}),h=new Qo({color:r,roughness:.28,metalness:.3,clearcoat:.55,clearcoatRoughness:.2,sheen:.35,sheenRoughness:.45,sheenColor:new Gt("#fff0d4"),side:Xe}),u=Math.min(n,t,e)*.05,f=new Jt(new vi(n,t,e,4,u),c);f.position.y=t/2,f.castShadow=!0,f.receiveShadow=!0,a.add(f);const d=new Jt(new vi(n*.975,.018,e*.975,3,.0072),new Hn({color:"#cbdbf0",roughness:.9,metalness:0}));d.position.y=t+.001,d.receiveShadow=!0,d.castShadow=!1,a.add(d);const g=Math.min(n,e)*.105,m=t+.016,p=new Jt(new vi(g,.02,e+.03,2,.007),h);p.position.y=m,a.add(p);const b=new Jt(new vi(n+.03,.02,g,2,.007),h);b.position.y=m,a.add(b);const w=new Jt(new vi(g,t+.015,.018,2,.006),h);w.position.set(0,t/2,e/2+.006),a.add(w);const M=w.clone();M.position.z=-e/2-.006,a.add(M);const P=new Jt(new vi(.018,t+.015,g,2,.006),h);P.position.set(n/2+.006,t/2,0),a.add(P);const C=P.clone();C.position.x=-n/2-.006,a.add(C);const I=new ye;I.position.y=m+.023;const L=Math.min(n,e)*.94,E=Ey();for(const F of[-1,1])for(let B=0;B<2;B+=1){const H=new Jt(E,h),O=B===0?1:.78;H.scale.set(F*L*O,L*O*(B===0?.98:.82),B===0?1:.86),H.position.set(F*L*.012,L*(.014+B*.035),B===0?0:-.015),H.rotation.set(B===0?-.07:.1,F*(B===0?.28:.58),F*(B===0?.1:-.23)),I.add(H)}const x=new Jt(new Si(L*.055,12,9),h);x.scale.set(1,.78,.78),x.position.y=L*.028,I.add(x),a.add(I);const D=Ty();for(const F of[-1,1]){const B=new Jt(D,h);B.scale.set(L*1.08,L,1),B.position.set(F*L*.04,m+.022,.015),B.rotation.set(-Math.PI/2+.09,0,F*.2),a.add(B)}return a}function Uo(n,t,e){const i=Math.cos(n.lobes*e+n.phase*1.65),r=Math.cos((n.lobes*2+1)*e+n.phase*.7),s=1+.115*i*Math.pow(t,1.8)+.032*r*Math.pow(t,1.15),o=e+n.twist*t,a=n.radius*Math.pow(t,.92)*s,l=n.baseY+n.height*(1-t)-.16*Math.pow(t,3)*(.55+.45*i);return{x:Math.cos(o)*a,y:l,z:Math.sin(o)*a,lobe:i}}function Ay(n){const t=new ye;t.name="tree-decorations";const e=new Re,i=new Gt,r=new Si(1,20,14),s=new Qo({color:16777215,roughness:.11,metalness:.28,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:.94}),o=[["#d8bd8c",.17],["#c8cbd0",.14],["#9d7b47",.12],["#7e2638",.18],["#1d6050",.14],["#263f70",.15],["#713b63",.06],["#694793",.04]],a=()=>{let x=n();for(const[D,F]of o)if(x-=F,x<=0)return D;return o[0][0]},l=58,c=new as(r,s,l);c.name="glass-baubles";for(let x=0;x<l;x+=1){const D=1.65+Math.pow(n(),.86)*(Ne-2.15),F=n()*Tt,B=tn(D)*1.05+.055+n()*.055,H=.035+Math.pow(n(),1.8)*.055;e.position.set(Math.cos(F)*B,D,Math.sin(F)*B),e.rotation.set(n()*.5,n()*Tt,n()*.5),e.scale.set(H,H*(1+n()*.16),H),e.updateMatrix(),c.setMatrixAt(x,e.matrix),i.set(a()),c.setColorAt(x,i)}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.frustumCulled=!1,t.add(c);const h=18,u=new as(r,s,h);u.name="glass-drops";const f=["#d1b17a","#c6ccd4","#d8c4a0","#a88b62","#e6dcc4"];for(let x=0;x<h;x+=1){const D=1.95+n()*(Ne-2.45),F=n()*Tt,B=tn(D)*1.06+.06,H=.026+n()*.022;e.position.set(Math.cos(F)*B,D,Math.sin(F)*B),e.rotation.set(0,F,(n()-.5)*.25),e.scale.set(H,H*(1.9+n()*.8),H),e.updateMatrix(),u.setMatrixAt(x,e.matrix),i.set(f[Math.floor(n()*f.length)]),u.setColorAt(x,i)}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.frustumCulled=!1,t.add(u);const d=new th(1,0),g=new Hn({color:"#ffd891",metalness:.55,roughness:.17,emissive:"#ffb35a",emissiveIntensity:.46}),v=22,m=new as(d,g,v);m.name="gold-star-ornaments";for(let x=0;x<v;x+=1){const D=1.95+n()*(Ne-2.65),F=n()*Tt,B=tn(D)*1.075+.07,H=.036+n()*.035;e.position.set(Math.cos(F)*B,D,Math.sin(F)*B),e.rotation.set(n()*Tt,n()*Tt,n()*Tt),e.scale.set(H,H*1.35,H),e.updateMatrix(),m.setMatrixAt(x,e.matrix)}m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,t.add(m);const p=new Hn({color:"#c3e0ff",emissive:"#70a9e6",emissiveIntensity:.32,metalness:.2,roughness:.06,transparent:!0,opacity:.72,depthWrite:!1}),b=22,w=new as(d,p,b);w.name="crystal-sparks";for(let x=0;x<b;x+=1){const D=1.95+n()*(Ne-2.65),F=n()*Tt,B=tn(D)*1.075+.06,H=.024+n()*.02;e.position.set(Math.cos(F)*B,D,Math.sin(F)*B),e.rotation.set(n()*.6,n()*Tt,n()*.6),e.scale.set(H,H*(1.65+n()*.7),H),e.updateMatrix(),w.setMatrixAt(x,e.matrix)}w.instanceMatrix.needsUpdate=!0,w.frustumCulled=!1,t.add(w);const M=new Si(1,9,7),P=new Hn({color:"#d9b673",metalness:.68,roughness:.23,emissive:"#9b6724",emissiveIntensity:.24}),C=[78,62],I=C[0]+C[1],L=new as(M,P,I);L.name="gold-bead-garland";let E=0;for(let x=0;x<C.length;x+=1){const D=C[x],F=x===0?.55:3.35;for(let B=0;B<D;B+=1){const H=(B+.4)/D,O=1.72+H*(Ne-2.02),W=F+H*Tt*(2.25+x*.18)+Math.sin(H*Tt*1.2+F)*.09,Y=tn(O)*1.075+.032,k=.012+n()*.012;e.position.set(Math.cos(W)*Y,O,Math.sin(W)*Y),e.rotation.set(0,0,0),e.scale.setScalar(k),e.updateMatrix(),L.setMatrixAt(E,e.matrix),E+=1}}return L.instanceMatrix.needsUpdate=!0,L.frustumCulled=!1,t.add(L),t}let Cy=class{constructor({quality:t="high"}={}){this.quality=t,this.root=new ye,this.root.name="starlight-christmas-tree",this.root.position.y=.04,this.rotationGroup=new ye,this.rotationGroup.name="rotating-star-tree",this.root.add(this.rotationGroup),this.lightUniforms=null,this.dustUniforms=null;const e=pa(133061137),i=O=>new Gt(Sy[O]),r=[],s=[],o=[],a=[],l=(O,W,Y,k,et)=>{r.push(O,W,Y),s.push(k.r,k.g,k.b),o.push(et),a.push(e())},c=O=>{const W=e();let Y=0;for(const[k,et]of O)if(Y+=et,W<=Y)return i(k);return i(O[O.length-1][0])},h=[["white",.28],["gold",.27],["ice",.16],["violet",.15],["pink",.14]],u=[["white",.32],["ice",.22],["violet",.2],["gold",.26]],f=[["white",.37],["blue",.17],["violet",.17],["gold",.24],["warm",.05]],d=[["white",.38],["blue",.16],["violet",.14],["gold",.24],["warm",.08]],g=[["white",.38],["blue",.2],["ice",.16],["violet",.12],["gold",.14]],v=[["gold",.5],["warm",.32],["white",.18]];for(const O of Hr){for(let st=0;st<180;st+=1){const ct=st/180*Tt+(e()-.5)*.035,xt=.975+e()*.02,mt=Uo(O,xt,ct),Ft=e()>.9;l(mt.x,mt.y+(e()-.5)*.04,mt.z,c(h),(Ft?.06:.026)+e()*(Ft?.035:.028))}const Y=150;for(let st=0;st<Y;st+=1){const ct=e()*Tt,xt=.73+e()*.08,mt=Uo(O,xt,ct);l(mt.x,mt.y,mt.z,c(u),.018+e()*.03+(e()>.92?.022:0))}const k=110;for(let st=0;st<k;st+=1){const ct=e()*Tt,xt=.46+e()*.1,mt=Uo(O,xt,ct);l(mt.x,mt.y,mt.z,c(f),.014+e()*.024)}const et=420;for(let st=0;st<et;st+=1){const ct=e()*Tt,xt=.1+Math.pow(e(),.78)*.9,mt=Uo(O,xt,ct);l(mt.x*(.96+e()*.08),mt.y+(e()-.5)*.1,mt.z*(.96+e()*.08),c(d),.009+Math.pow(e(),1.8)*.028)}}for(let O=0;O<2600;O+=1){const W=1.4+e()*6.65,k=tn(W)*(.06+.9*Math.sqrt(e())),et=e()*Tt;l(Math.cos(et)*k,W,Math.sin(et)*k,c(g),.008+Math.pow(e(),1.8)*.026)}for(let O=0;O<260;O+=1){const W=.38+e()*1.4,Y=e()*Tt,k=.05+Math.pow(e(),1.6)*.3;l(Math.cos(Y)*k,W,Math.sin(Y)*k,c(v),.02+Math.pow(e(),1.5)*.045)}const m=new me;m.setAttribute("position",new Yt(r,3)),m.setAttribute("color",new Yt(s,3)),m.setAttribute("aSize",new Yt(o,1)),m.setAttribute("aPhase",new Yt(a,1)),this.dustUniforms={uTime:{value:0},uViewScale:{value:1200}};const p=new ve({vertexShader:xy,fragmentShader:My,uniforms:this.dustUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),b=new Je(m,p);b.name="tree-star-dust",b.renderOrder=4,b.frustumCulled=!1,this.rotationGroup.add(b);const w=[],M=[],P=[],C=[],I=yy.map(O=>new Gt(O)),L=4,E=118;for(let O=0;O<L;O+=1){for(let st=0;st<E;st+=1){const ct=(st+.35)/E,xt=1.48+ct*6.35,mt=O/L*Tt+ct*Tt*3.35+Math.sin(ct*8.5+O)*.1,Ft=tn(xt)*1.1+.05;w.push(Math.cos(mt)*Ft,xt,Math.sin(mt)*Ft);const Rt=I[(st*3+O*2+Math.floor(ct*5))%I.length];M.push(Rt.r,Rt.g,Rt.b),P.push(.062+e()*.058),C.push(e())}const W=[];for(let st=0;st<=130;st+=1){const ct=st/130,xt=1.48+ct*6.35,mt=O/L*Tt+ct*Tt*3.35+Math.sin(ct*8.5+O)*.1,Ft=tn(xt)*1.1+.045;W.push(new U(Math.cos(mt)*Ft,xt,Math.sin(mt)*Ft))}const Y=new me().setFromPoints(W),k=new rd({color:"#d6b777",transparent:!0,opacity:.075,depthWrite:!1,blending:ne,fog:!1}),et=new S0(Y,k);et.renderOrder=2,this.rotationGroup.add(et)}const x=new me;x.setAttribute("position",new Yt(w,3)),x.setAttribute("color",new Yt(M,3)),x.setAttribute("aSize",new Yt(P,1)),x.setAttribute("aPhase",new Yt(C,1)),this.lightUniforms={uTime:{value:0},uViewScale:{value:1200}};const D=new ve({vertexShader:vy,fragmentShader:_y,uniforms:this.lightUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),F=new Je(x,D);F.name="fairy-lights",F.renderOrder=6,F.frustumCulled=!1,this.rotationGroup.add(F),this.decorations=Ay(e),this.rotationGroup.add(this.decorations);const B=[{width:.9,height:.62,depth:.82,color:"#8f2435",ribbonColor:"#e3c182",position:[-2.35,.1,2.2],rotation:.25},{width:.7,height:.48,depth:.7,color:"#145244",ribbonColor:"#d4b578",position:[2.15,.08,1.9],rotation:-.32},{width:.8,height:.55,depth:.64,color:"#243866",ribbonColor:"#d6d2cb",position:[-3,.04,.35],rotation:.72},{width:.66,height:.44,depth:.68,color:"#9c7135",ribbonColor:"#7c1f2c",position:[2.8,.06,.1],rotation:-.58},{width:.56,height:.36,depth:.54,color:"#7d2130",ribbonColor:"#dcc7a0",position:[.6,.04,2.65],rotation:.18},{width:.54,height:.34,depth:.5,color:"#1f4e68",ribbonColor:"#e6cf9f",position:[-4.05,.02,1.55],rotation:.5},{width:.62,height:.4,depth:.56,color:"#b48a51",ribbonColor:"#7e2332",position:[4,.04,.95],rotation:-.35},{width:.44,height:.3,depth:.42,color:"#e1d3b4",ribbonColor:"#7f2130",position:[3.48,.02,2.35],rotation:.22}];for(const O of B)this.root.add(Rd(O));const H=by();this.starPivot=new ye,this.starPivot.position.set(0,Ne+.5,0),this.starPivot.add(H.group),this.root.add(this.starPivot),this.star=H.star,this.starRays=H.rays,this.starHalo=H.halo,this.starCore=H.core,this.starLight=new An("#ffbf66",9.5,16,2),this.starLight.position.set(0,Ne+.48,1.1),this.root.add(this.starLight),this.partyLights=[new An("#ff7760",20,18,2),new An("#66d8ff",17,18,2),new An("#b287ff",14,18,2),new An("#ffd27a",17,18,2)],this.partyLights[0].position.set(-4.4,4.3,4),this.partyLights[1].position.set(4.5,5.5,3.2),this.partyLights[2].position.set(-3.4,6.6,-.6),this.partyLights[3].position.set(.6,2.6,5),this.partyLights.forEach(O=>this.root.add(O))}setViewport(t,e,i){const r=t/(2*Math.tan(ca.degToRad(e)/2))*i;this.lightUniforms&&(this.lightUniforms.uViewScale.value=r),this.dustUniforms&&(this.dustUniforms.uViewScale.value=r)}update(t,e,i){this.lightUniforms&&(this.lightUniforms.uTime.value=e),this.dustUniforms&&(this.dustUniforms.uTime.value=e),i&&this.starPivot.quaternion.copy(i.quaternion);const r=1+Math.sin(e*1.35)*.035;this.star.scale.setScalar(.95*r),this.star.rotation.z=Math.sin(e*.6)*.075,this.starRays.rotation.z=e*.055;const s=this.starRays.material;s.opacity=.055+Math.sin(e*1.1)*.01,this.starHalo.material.opacity=.05+Math.sin(e*1.35+.4)*.01,this.starHalo.scale.setScalar(1.85+Math.sin(e*1.35)*.05),this.starCore.material.opacity=.1+Math.sin(e*2.1)*.02,this.starLight.intensity=9.5+Math.sin(e*1.6)*2.2,this.partyLights[0].intensity=19+Math.sin(e*1.3)*4.5,this.partyLights[1].intensity=16+Math.sin(e*1.05+1.6)*4,this.partyLights[2].intensity=13+Math.sin(e*.9+3.1)*3.2,this.partyLights[3].intensity=16+Math.sin(e*1.5+4.2)*4}};const Fo=9.8,He={growStart:.9,growEnd:6.8,starEnd:2.6,ornamentStart:6,ornamentSpan:1.85,topStart:6.15},Ry=`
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
`,Py=`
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
`,Ly=`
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
`,Iy=`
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
`,Yu=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,$u=`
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
`,Dy={white:"#f7fbff",silver:"#dbe9ff",ice:"#bcdcff",cool:"#9fc6ff",gold:"#ffe3ae",mint:"#d7fff4"};function Ui(n,t,e){const i=ie((e-n)/Math.max(1e-6,t-n),0,1);return i*i*(3-2*i)}function Zu(n){const i=ie(n,0,1)-1;return 1+2.70158*i*i*i+1.70158*i*i}function Ju(n,t,e){const i=new Ws;for(let r=0;r<n*2;r+=1){const s=r%2===0?t:e,o=-Math.PI/2+r*Math.PI/n,a=Math.cos(o)*s,l=Math.sin(o)*s;r===0?i.moveTo(a,l):i.lineTo(a,l)}return i.closePath(),i}function Uy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256),e.translate(256/2,256/2),e.lineCap="round",e.lineJoin="round",e.shadowColor="rgba(165, 215, 255, 0.95)",e.shadowBlur=10;for(let r=0;r<6;r+=1){e.save(),e.rotate(r*Math.PI/3),e.strokeStyle="rgba(248, 252, 255, 0.98)",e.lineWidth=6,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-256*.4),e.stroke(),e.lineWidth=4.2;for(const[s,o]of[[.17,.105],[.28,.08]]){const a=-256*s;e.beginPath(),e.moveTo(0,a),e.lineTo(256*o,a+256*o*.65),e.moveTo(0,a),e.lineTo(-256*o,a+256*o*.65),e.stroke()}e.beginPath(),e.moveTo(0,-256*.4),e.lineTo(256*.035,-256*.44),e.lineTo(0,-256*.43),e.lineTo(-256*.035,-256*.44),e.closePath(),e.fillStyle="rgba(250, 253, 255, 0.98)",e.fill(),e.restore()}e.beginPath(),e.arc(0,0,8,0,Math.PI*2),e.fillStyle="rgba(250, 253, 255, 0.95)",e.fill();const i=new ua(t);return i.colorSpace=Ie,i.minFilter=On,i.magFilter=ln,i}function No(n,t,e){const i=Math.cos(n.lobes*e+n.phase*1.65),r=Math.cos((n.lobes*2+1)*e+n.phase*.7),s=1+.115*i*Math.pow(t,1.8)+.032*r*Math.pow(t,1.15),o=e+n.twist*t,a=n.radius*Math.pow(t,.92)*s,l=n.baseY+n.height*(1-t)-.16*Math.pow(t,3)*(.55+.45*i);return{x:Math.cos(o)*a,y:l,z:Math.sin(o)*a}}function ea(n){const t=ie((Ne-n)/(Ne-1.35),0,1);return 3.18*Math.pow(t,.86)}function ul(n){const t=ie(n,0,1),e=1.1+t*(Ne-.34-1.1),i=Math.max(.012,ea(e)*Math.pow(t,.35)),r=-.55+t*Tt*2.8;return new U(Math.cos(r)*i,e,Math.sin(r)*i)}function Ku(n,t,e,i,r,s,o=380){const a=[];for(let f=0;f<=160;f+=1){const d=f/160,g=t+(e-t)*d,v=.35+d*Tt*i,m=ea(g)+.055;a.push(new U(Math.cos(v)*m,g,Math.sin(v)*m))}const c=new ad(a,!1,"centripetal"),h=new eh(c,o,r,6,!1),u=new Jt(h,s);return u.frustumCulled=!1,u.renderOrder=8,n.add(u),u}class Fy{constructor({quality:t="high"}={}){this.quality=t,this.root=new ye,this.root.name="neon-starlight-tree",this.root.position.y=.04,this.rotationGroup=new ye,this.rotationGroup.name="rotating-neon-tree",this.root.add(this.rotationGroup),this.showTime=-.75,this.introActive=!0,this.showComplete=!1,this._neonMaterials=[],this._ornaments=[],this._lights=[],this._starMotes=null;const e=pa(1592639710),i=it=>new Gt(Dy[it]),r=[],s=[],o=[],a=[],l=[],c=[],h=it=>{const St=e();let R=0;for(const[X,q]of it)if(R+=q,St<=R)return i(X);return i(it[it.length-1][0])},u=(it,St,R,X,q)=>{const tt=ie((St-1.25)/(Ne-1.25),0,1),nt=ie(.03+tt*.66+(e()-.5)*.045,.025,.78),vt=ul(nt);r.push(it,St,R),s.push(X.r,X.g,X.b),o.push(q),a.push(e()),l.push(nt),c.push(vt.x,vt.y,vt.z)},f=[["white",.5],["silver",.26],["ice",.17],["gold",.07]],d=[["silver",.34],["white",.29],["ice",.23],["cool",.1],["gold",.04]],g=[["silver",.35],["white",.27],["ice",.22],["cool",.1],["gold",.06]],v=[["silver",.33],["white",.24],["ice",.22],["cool",.14],["gold",.07]],m=[["white",.52],["silver",.3],["gold",.18]];for(const it of Hr){for(let R=0;R<180;R+=1){const X=R/180*Tt+(e()-.5)*.035,q=No(it,.975+e()*.02,X),tt=e()>.9;u(q.x,q.y+(e()-.5)*.04,q.z,h(f),(tt?.085:.038)+e()*(tt?.048:.036))}for(let R=0;R<150;R+=1){const X=No(it,.73+e()*.08,e()*Tt);u(X.x,X.y,X.z,h(d),.026+e()*.039+(e()>.92?.028:0))}for(let R=0;R<110;R+=1){const X=No(it,.46+e()*.1,e()*Tt);u(X.x,X.y,X.z,h(g),.02+e()*.031)}for(let R=0;R<360;R+=1){const X=No(it,.1+Math.pow(e(),.78)*.9,e()*Tt),q=.96+e()*.08;u(X.x*q,X.y+(e()-.5)*.1,X.z*q,h(g),.014+Math.pow(e(),1.8)*.036)}}for(let it=0;it<2e3;it+=1){const St=1.35+e()*6.72,R=tn(St)*(.06+.92*Math.sqrt(e())),X=e()*Tt;u(Math.cos(X)*R,St,Math.sin(X)*R,h(v),.012+Math.pow(e(),1.8)*.032)}for(let it=0;it<150;it+=1){const St=.35+e()*1.25,R=.05+Math.pow(e(),1.6)*.25,X=e()*Tt;u(Math.cos(X)*R,St,Math.sin(X)*R,h(m),.018+Math.pow(e(),1.5)*.039)}const p=[["white",.5],["silver",.3],["ice",.18],["gold",.02]];for(let it=0;it<1650;it+=1){const St=1.48+e()*6.34,R=e()*Tt,X=ea(St)*(.82+e()*.2);u(Math.cos(R)*X,St+(e()-.5)*.14,Math.sin(R)*X,h(p),.032+Math.pow(e(),1.5)*.05)}for(let it=0;it<680;it+=1){const St=1.55+Math.pow(e(),.88)*(Ne-1.9),R=e()*Tt,X=ea(St)*(.9+e()*.12);u(Math.cos(R)*X,St,Math.sin(R)*X,h(it%7===0?[["gold",.8],["white",.2]]:[["white",.6],["silver",.28],["ice",.12]]),.07+e()*.06)}const b=r.length/3,w=Array.from({length:b},(it,St)=>St);for(let it=w.length-1;it>0;it-=1){const St=Math.floor(e()*(it+1));[w[it],w[St]]=[w[St],w[it]]}const M=(it,St)=>{const R=new Array(it.length);for(let X=0;X<b;X+=1)for(let q=0;q<St;q+=1)R[X*St+q]=it[w[X]*St+q];return R};this.dustCount=b;const P=new me;P.setAttribute("position",new Yt(M(r,3),3)),P.setAttribute("color",new Yt(M(s,3),3)),P.setAttribute("aSize",new Yt(M(o,1),1)),P.setAttribute("aPhase",new Yt(M(a,1),1)),P.setAttribute("aDelay",new Yt(M(l,1),1)),P.setAttribute("aStart",new Yt(M(c,3),3)),this.dustGeometry=P,this.dustUniforms={uTime:{value:0},uViewScale:{value:1200},uShow:{value:0}};const C=new ve({vertexShader:Ry,fragmentShader:Py,uniforms:this.dustUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1});this.dust=new Je(P,C),this.dust.name="silver-particle-tree",this.dust.frustumCulled=!1,this.dust.renderOrder=5,this.rotationGroup.add(this.dust);const I=2600,L=[],E=[],x=[],D=[],F=[],B=[],H=[["white",.52],["silver",.28],["ice",.2]];for(let it=0;it<I;it+=1){const St=Math.pow(e(),.9),R=ul(St);L.push(R.x,R.y,R.z);const X=h(H);E.push(X.r,X.g,X.b),x.push(St),D.push(.022+Math.pow(e(),1.4)*.045),F.push(e()),B.push(e())}const O=new me;O.setAttribute("position",new Yt(L,3)),O.setAttribute("color",new Yt(E,3)),O.setAttribute("aParam",new Yt(x,1)),O.setAttribute("aSize",new Yt(D,1)),O.setAttribute("aPhase",new Yt(F,1)),O.setAttribute("aSeed",new Yt(B,1)),this.trailCount=I,this.trailGeometry=O,this.trailUniforms={uTime:{value:0},uViewScale:{value:1200},uHead:{value:0},uFade:{value:1}};const W=new ve({vertexShader:Ly,fragmentShader:Iy,uniforms:this.trailUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1});this.trail=new Je(O,W),this.trail.name="silver-spiral-ribbon",this.trail.frustumCulled=!1,this.trail.renderOrder=7,this.root.add(this.trail),this.trailHead=new Ke(new We({map:xi(256),color:"#f4faff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1})),this.trailHead.scale.setScalar(.6),this.trailHead.renderOrder=10,this.root.add(this.trailHead),this.headLight=new An("#d5eaff",0,9,2),this.root.add(this.headLight),this.neonUniforms={core:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:.88},uCore:{value:1}},halo:{uTime:{value:0},uReveal:{value:0},uOpacity:{value:.17},uCore:{value:.25}}},this.neonCore=Ku(this.rotationGroup,1.45,Ne-.32,3.35,.018,new ve({vertexShader:Yu,fragmentShader:$u,uniforms:this.neonUniforms.core,transparent:!0,depthWrite:!1,blending:ne,fog:!1}),440),this.neonHalo=Ku(this.rotationGroup,1.45,Ne-.32,3.35,.055,new ve({vertexShader:Yu,fragmentShader:$u,uniforms:this.neonUniforms.halo,transparent:!0,depthWrite:!1,blending:ne,fog:!1}),360),this.ornamentGroup=new ye,this.ornamentGroup.name="baubles-and-snowflakes",this.rotationGroup.add(this.ornamentGroup);const Y=new Si(1,20,14),k=Uy(),et=[],st=e()*Tt,ct=[{name:"red",color:"#8f1e2e",emissive:"#d34a5b"},{name:"green",color:"#0c5748",emissive:"#2fa987"},{name:"gold",color:"#a97b3e",emissive:"#dfa856"}],xt=[16,15,15];for(let it=0;it<3;it+=1)for(let St=0;St<xt[it];St+=1){const R=1.9+Math.pow(e(),.82)*(Ne-2.25),X=st+e()*Tt,q=tn(R)*1.04+.045;et.push({kind:"ball",colorSpec:ct[it],x:Math.cos(X)*q,y:R,z:Math.sin(X)*q,size:(it===2?.054:.059)+e()*.036,phase:e()*Tt})}for(let it=0;it<22;it+=1){const St=1.85+Math.pow(e(),.86)*(Ne-2.2),R=st+e()*Tt,X=tn(St)*1.07+.06;et.push({kind:"snowflake",x:Math.cos(R)*X,y:St,z:Math.sin(R)*X,size:.2+e()*.12,phase:e()*Tt,spin:(e()-.5)*.55})}et.sort((it,St)=>it.y-St.y+(e()-.5)*.45),et.forEach((it,St)=>{const R=He.ornamentStart+St/Math.max(1,et.length-1)*He.ornamentSpan;if(it.kind==="ball"){const X=new Qo({color:it.colorSpec.color,emissive:it.colorSpec.emissive,emissiveIntensity:0,roughness:.18,metalness:.58,clearcoat:.8,clearcoatRoughness:.16}),q=new Jt(Y,X);q.position.set(it.x,it.y,it.z),q.scale.setScalar(1e-4),q.rotation.set(e()*.6,e()*Tt,e()*.4),q.visible=!1,q.renderOrder=6,this.ornamentGroup.add(q),this._ornaments.push({kind:"ball",mesh:q,material:X,baseSize:it.size,delay:R,phase:it.phase,twinkle:1+e()*1.6,spin:(e()-.5)*.35,emissive:1.15})}else{const X=new We({map:k,color:Ny(e,"#f7fbff","#bfe0ff"),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),q=new Ke(X);q.position.set(it.x,it.y,it.z),q.scale.setScalar(1e-4),q.renderOrder=7,q.visible=!1,this.ornamentGroup.add(q),this._ornaments.push({kind:"snowflake",mesh:q,material:X,baseSize:it.size,delay:R,phase:it.phase,twinkle:.9+e()*1.5,spin:it.spin,rotation:(e()-.5)*.25})}});const mt=new ye;mt.name="top-star";const Ft=new Yi(Ju(5,.6,.26),{depth:.15,bevelEnabled:!0,bevelSegments:2,bevelSize:.03,bevelThickness:.03,curveSegments:2});Ft.center(),this.topMaterial=new Hn({color:"#d3e5ff",emissive:"#7ebeff",emissiveIntensity:.45,metalness:.36,roughness:.28}),this.topStarMesh=new Jt(Ft,this.topMaterial),mt.add(this.topStarMesh),this.topRaysMaterial=new qe({map:Ad(512),color:"#e5f3ff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1,side:Xe}),this.topRays=new Jt(new Be(2.65,2.65),this.topRaysMaterial),this.topRays.position.z=-.3,this.topRays.renderOrder=9,mt.add(this.topRays),this.topHaloMaterial=new We({map:xi(256),color:"#cfe8ff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),this.topHalo=new Ke(this.topHaloMaterial),this.topHalo.scale.setScalar(1.65),this.topHalo.position.z=.1,this.topHalo.renderOrder=8,mt.add(this.topHalo),this.topCoreMaterial=new We({map:xi(256),color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),this.topCore=new Ke(this.topCoreMaterial),this.topCore.scale.setScalar(.72),this.topCore.position.z=.25,this.topCore.renderOrder=10,mt.add(this.topCore),this.starPivot=new ye,this.starPivot.position.set(0,Ne+.5,0),this.starPivot.add(mt),this.starPivot.visible=!1,this.root.add(this.starPivot),this.starGroup=mt,this.star=this.topStarMesh,this.starRays=this.topRays,this.starHalo=this.topHalo,this.starCore=this.topCore,this.starLight=new An("#d7edff",0,16,2),this.starLight.position.set(0,Ne+.45,1.1),this.root.add(this.starLight);const Rt=new fa(8.7,96);this.lakeIce=new Jt(Rt,new qe({color:"#04152c",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,fog:!1})),this.lakeIce.rotation.x=-Math.PI/2,this.lakeIce.position.y=.008,this.lakeIce.renderOrder=1,this.root.add(this.lakeIce),this.baseStarGroup=new ye,this.baseStarGroup.name="silver-six-point-star",this.baseStarGroup.position.set(0,1.28,1.5);const K=new Yi(Ju(6,.64,.265),{depth:.075,bevelEnabled:!0,bevelSegments:2,bevelSize:.024,bevelThickness:.024,curveSegments:2});K.center(),this.baseStarMaterial=new Hn({color:"#dfeeff",emissive:"#76b4ff",emissiveIntensity:1,metalness:.62,roughness:.24}),this.baseStarMesh=new Jt(K,this.baseStarMaterial),this.baseStarGroup.add(this.baseStarMesh),this.baseHaloMaterial=new We({map:xi(256),color:"#cce7ff",transparent:!0,opacity:.3,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),this.baseHalo=new Ke(this.baseHaloMaterial),this.baseHalo.scale.setScalar(2.5),this.baseStarGroup.add(this.baseHalo),this.baseCoreMaterial=new We({map:xi(256),color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),this.baseCore=new Ke(this.baseCoreMaterial),this.baseCore.scale.setScalar(.8),this.baseStarGroup.add(this.baseCore),this.root.add(this.baseStarGroup),this.baseStarLight=new An("#d2eaff",4.2,8,2),this.baseStarLight.position.set(0,1.25,2),this.root.add(this.baseStarLight);const j=82,gt=[];for(let it=0;it<j;it+=1){const St=e()*Tt,R=.55+Math.pow(e(),.8)*1.8;gt.push(Math.cos(St)*R,(e()-.5)*1.55,Math.sin(St)*R*.55+.25)}const Lt=new me;Lt.setAttribute("position",new Yt(gt,3)),this.starMoteMaterial=new Zc({color:"#e4f3ff",size:.055,sizeAttenuation:!0,transparent:!0,opacity:.65,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),this._starMotes=new Je(Lt,this.starMoteMaterial),this._starMotes.position.set(0,1.3,1.5),this._starMotes.renderOrder=6,this.root.add(this._starMotes),this.giftGroup=new ye,this.giftGroup.name="gift-boxes";const bt=[{width:.9,height:.62,depth:.82,color:"#8f2435",ribbonColor:"#e3c182",position:[-2.35,.1,2.2],rotation:.25},{width:.7,height:.48,depth:.7,color:"#145244",ribbonColor:"#d4b578",position:[2.15,.08,1.9],rotation:-.32},{width:.8,height:.55,depth:.64,color:"#243866",ribbonColor:"#d6d2cb",position:[-3,.04,.35],rotation:.72},{width:.66,height:.44,depth:.68,color:"#9c7135",ribbonColor:"#7c1f2c",position:[2.8,.06,.1],rotation:-.58},{width:.56,height:.36,depth:.54,color:"#7d2130",ribbonColor:"#dcc7a0",position:[.6,.04,2.65],rotation:.18},{width:.54,height:.34,depth:.5,color:"#1f4e68",ribbonColor:"#e6cf9f",position:[-4.05,.02,1.55],rotation:.5},{width:.62,height:.4,depth:.56,color:"#b48a51",ribbonColor:"#7e2332",position:[4,.04,.95],rotation:-.35},{width:.44,height:.3,depth:.42,color:"#e1d3b4",ribbonColor:"#7f2130",position:[3.48,.02,2.35],rotation:.22}];for(const it of bt)this.giftGroup.add(Rd(it));this.giftGroup.visible=!1,this.root.add(this.giftGroup),this.partyLights=[new An("#ffc38d",0,17,2),new An("#ff9fa9",0,17,2),new An("#8fd8ff",0,17,2)],this.partyLights[0].position.set(-4.1,4.2,4.2),this.partyLights[1].position.set(4.3,5.2,3.4),this.partyLights[2].position.set(.6,2.5,5.2),this.partyLights.forEach(it=>this.root.add(it))}setViewport(t,e,i){const r=t/(2*Math.tan(ca.degToRad(e)/2))*i;this.dustUniforms&&(this.dustUniforms.uViewScale.value=r),this.trailUniforms&&(this.trailUniforms.uViewScale.value=r)}setQuality(t){this.quality=ie(Math.round(t),0,3);const e=[1,.84,.58,.34];if(this.dustGeometry&&this.dustGeometry.setDrawRange(0,Math.max(1,Math.floor(this.dustCount*e[this.quality]))),this.trailGeometry&&this.trailGeometry.setDrawRange(0,Math.max(1,Math.floor(this.trailCount*Math.min(1,e[this.quality]+.22)))),this.ornamentGroup){let i=0;for(const r of this._ornaments)r.kind==="snowflake"&&(r.cull=this.quality>=3&&i%2===1,i+=1,r.cull&&(r.mesh.visible=!1))}}startShow(){this.showTime=0,this.introActive=!0,this.showComplete=!1,this._applyShowState()}finishShow(){this.showTime=Fo,this.introActive=!1,this.showComplete=!0,this._applyShowState()}getShowProgress(){return ie(this.showTime/Fo,0,1)}getGrowProgress(){return ie((this.showTime-He.growStart)/(He.growEnd-He.growStart),0,1)}_applyShowState(){const t=this.showTime,e=ie((t-He.growStart)/(He.growEnd-He.growStart),0,1);this.dustUniforms.uShow.value=e,this.trailUniforms.uHead.value=ie(e*1.02,0,1),this.trailUniforms.uFade.value=1-.66*Ui(6.8,8.6,t);const i=Math.pow(e,1.55);this.neonUniforms.core.uReveal.value=i,this.neonUniforms.halo.uReveal.value=i,this.giftGroup.visible=t>=6.1,this.starPivot.visible=t>=He.topStart}update(t,e,i){const r=ie(t,0,.05);this.introActive&&(this.showTime+=r,this.showTime>=Fo&&(this.showTime=Fo,this.introActive=!1,this.showComplete=!0));const s=this.showTime,o=He.growEnd-He.growStart,a=ie((s-He.growStart)/o,0,1),l=Ui(He.topStart,He.topStart+.85,s);this.dustUniforms.uTime.value=e,this.dustUniforms.uShow.value=a,this.trailUniforms.uTime.value=e,this.trailUniforms.uHead.value=ie(a*1.02,0,1),this.trailUniforms.uFade.value=1-.66*Ui(6.8,8.6,s);const c=Math.pow(a,1.55);this.neonUniforms.core.uTime.value=e,this.neonUniforms.halo.uTime.value=e,this.neonUniforms.core.uReveal.value=c,this.neonUniforms.halo.uReveal.value=c,this.giftGroup.visible=s>=6.1,this.starPivot.visible=s>=He.topStart;const h=ie(a*1.02,0,1);if(a>.005&&a<1.01){const v=ul(Math.min(1,h)),m=1-Ui(.94,1.005,h);this.trailHead.position.copy(v),this.trailHead.scale.setScalar(.5+h*1.15),this.trailHead.material.opacity=m*(.7+.3*Math.sin(e*7)),this.headLight.position.set(v.x,v.y,v.z+.2),this.headLight.intensity=m*(4.5+h*8.5)}else this.trailHead.material.opacity=0,this.headLight.intensity=0;const u=1-Ui(.06,.44,a),f=Math.sin(e*1.55)*.1;this.baseStarGroup.position.y=1.28+f+(1-u)*.3,this.baseStarGroup.scale.setScalar(Math.max(1e-4,u*(.96+Math.sin(e*1.9)*.045))),this.baseStarGroup.visible=s<He.starEnd&&u>.005,this.baseStarMesh.rotation.z=Math.sin(e*.65)*.11,this.baseStarMesh.rotation.y=Math.sin(e*.45)*.12,this.baseStarMaterial.emissiveIntensity=(.64+Math.sin(e*1.95)*.24)*Math.max(.05,u),this.baseHaloMaterial.opacity=(.1+Math.sin(e*1.55)*.03)*u,this.baseHalo.scale.setScalar(1.82+Math.sin(e*1.35)*.24),this.baseCoreMaterial.opacity=(.17+Math.sin(e*2.6)*.05)*u,this.baseCore.scale.setScalar(.52+Math.sin(e*2.2)*.07),this.baseStarLight.intensity=u*(2.2+Math.sin(e*1.9)*.75),this.baseStarLight.position.y=1.25+f,this._starMotes&&(this._starMotes.rotation.y=e*.18,this._starMotes.rotation.z=Math.sin(e*.22)*.12,this._starMotes.position.y=1.32+Math.sin(e*.7)*.08,this.starMoteMaterial.opacity=(.48+Math.sin(e*1.1)*.15)*u,this._starMotes.visible=u>.01);const d=Ui(-.75,.45,s);if(this.lakeIce.material.opacity=.3*d,this.lakeIce.visible=d>.002,this.starPivot.visible){this.starPivot.quaternion.copy(i.quaternion);const v=1+Math.sin(e*1.35)*.035,m=l*(.94+.06*Zu(l))*.92;this.starGroup.scale.setScalar(Math.max(1e-4,m*v)),this.starGroup.rotation.z=Math.sin(e*.6)*.06,this.topRays.rotation.z=e*.07,this.topMaterial.emissiveIntensity=(.38+Math.sin(e*1.5)*.1)*l,this.topRaysMaterial.opacity=(.055+Math.sin(e*2.2)*.025+Math.sin(e*5.7)*.01)*l,this.topHaloMaterial.opacity=(.045+Math.sin(e*1.75)*.018)*l,this.topHalo.scale.setScalar(1.48+Math.sin(e*1.35)*.12),this.topCoreMaterial.opacity=(.09+Math.sin(e*2.6)*.035)*l,this.topCore.scale.setScalar(.5+Math.sin(e*2.15)*.08),this.starLight.intensity=l*(3.2+Math.sin(e*1.8)*1.1)}else this.starLight.intensity=0;for(const v of this._ornaments){const m=ie((s-v.delay)/.48,0,1);if(m<=0||v.cull){v.mesh.visible=!1;continue}v.mesh.visible=!0;const p=Zu(m),b=.76+.2*Math.sin(e*v.twinkle+v.phase)+.04*Math.sin(e*v.twinkle*2.7+v.phase*2);v.kind==="ball"?(v.mesh.scale.setScalar(Math.max(1e-4,v.baseSize*p*(.9+.12*b))),v.mesh.rotation.y+=r*v.spin,v.material.emissiveIntensity=(.1+.27*m)*b*v.emissive):(v.mesh.scale.setScalar(Math.max(1e-4,v.baseSize*p*(.88+.14*b))),v.material.opacity=m*(.56+.44*b),v.material.rotation=v.rotation+Math.sin(e*.42+v.phase)*.12)}const g=Ui(5.8,7.4,s);this.partyLights[0].intensity=g*(5.8+Math.sin(e*1.3)*1.9),this.partyLights[1].intensity=g*(4.2+Math.sin(e*1.05+1.6)*1.5),this.partyLights[2].intensity=g*(4.6+Math.sin(e*1.5+4.2)*1.6)}}function Ny(n,t,e){return new Gt(t).lerp(new Gt(e),n())}const fc=14,Oy=30*1024*1024,By=120*1024*1024,Sn={worldSize:.36,canvasSize:640,outerRadius:296,innerRadius:154},zy=/\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i,ky=/\.(mp4|m4v|webm|mov|ogv)$/i;function ah(n){return n?typeof n.type=="string"&&n.type.startsWith("image/")?!0:zy.test(n.name||""):!1}function lh(n){return n?typeof n.type=="string"&&n.type.startsWith("video/")?!0:ky.test(n.name||""):!1}function Gy(n){return ah(n)||lh(n)}function Pd(n="photo"){return globalThis.crypto?.randomUUID?`${n}-${globalThis.crypto.randomUUID()}`:`${n}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function ma(n){return new Promise((t,e)=>{const i=new Image;i.decoding="async",i.onload=()=>t(i),i.onerror=()=>e(new Error("图片无法读取")),i.src=n})}function ga(n){let t=String(n||"").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();return!t||/^(img|dsc|dcim|pxl|screenshot|wx camera|mmexport|mvimg)[\s-]*\d+/i.test(t)?"藏在星星里的回忆":(t.length>fc&&(t=`${t.slice(0,fc-1)}…`),t)}async function Hy(n,{maxSize:t=1200}={}){if(!n)throw new Error("没有选择文件");if(!ah(n))throw new Error("这不是一张图片");if(n.size>Oy)throw new Error("图片有点大（超过 30 MB）");const e=URL.createObjectURL(n);try{const i=await ma(e),r=i.naturalWidth||i.width,s=i.naturalHeight||i.height,o=Math.min(r,s),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.drawImage(i,(r-o)/2,(s-o)/2,o,o,0,0,a,a),{kind:"photo",src:l.toDataURL("image/jpeg",.88),caption:ga(n.name),createdAt:Date.now()}}finally{URL.revokeObjectURL(e)}}function fl(n,t,e){return new Promise((i,r)=>{let s=0;const o=()=>{n.removeEventListener(t,a),n.removeEventListener("error",l),window.clearTimeout(s)},a=()=>{o(),i()},l=()=>{o(),r(new Error("视频无法读取"))};n.addEventListener(t,a,{once:!0}),n.addEventListener("error",l,{once:!0}),s=window.setTimeout(()=>{o(),r(new Error("视频读取超时"))},e)})}function Vy(n,t,e,i,r){const s=Math.min(e,i);n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(t,(e-s)/2,(i-s)/2,s,s,0,0,r,r)}async function Wy(n,{maxSize:t=1200}={}){if(!n)throw new Error("没有选择文件");if(!lh(n))throw new Error("这不是一段视频");if(n.size>By)throw new Error("视频有点大（超过 120 MB）");const e=URL.createObjectURL(n),i=document.createElement("video");i.preload="auto",i.muted=!0,i.playsInline=!0,i.src=e;try{i.readyState<2&&await fl(i,"loadeddata",18e3),i.readyState<2&&await fl(i,"loadeddata",8e3);const r=Number.isFinite(i.duration)&&i.duration>.2?i.duration:0,s=r>0?Math.min(1.5,Math.max(.05,r*.12)):0;if(i.readyState>=1&&s>0)try{const h=fl(i,"seeked",2500).catch(()=>{});i.currentTime=s,await h}catch{}if(!i.videoWidth||!i.videoHeight)throw new Error("视频画面无法读取");const o=Math.min(i.videoWidth,i.videoHeight),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return Vy(c,i,i.videoWidth,i.videoHeight,a),{kind:"video",src:l.toDataURL("image/jpeg",.88),caption:ga(n.name),createdAt:Date.now(),videoBlob:n}}finally{i.pause(),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(e)}}async function Xy(n){if(lh(n))return Wy(n);if(ah(n))return Hy(n);throw new Error("这不是图片或视频")}function Mr(n,t,e,i,r,s=5,o=-Math.PI/2){n.beginPath();for(let a=0;a<s*2;a+=1){const l=a%2===0?i:r,c=o+a*Math.PI/s,h=t+Math.cos(c)*l,u=e+Math.sin(c)*l;a===0?n.moveTo(h,u):n.lineTo(h,u)}n.closePath()}function yr(n,t,e,i,r="rgba(255,247,224,0.95)"){n.save(),n.translate(t,e),n.fillStyle=r;for(let s=0;s<4;s+=1)n.rotate(Math.PI/4),n.beginPath(),n.ellipse(0,-i*.58,i*.1,i*.58,0,0,Math.PI*2),n.fill();n.beginPath(),n.arc(0,0,i*.2,0,Math.PI*2),n.fill(),n.restore()}function qy(n,t){const e=Sn.canvasSize,i=e/2,r=e/2,s=Sn.outerRadius,o=Sn.innerRadius;n.save(),n.shadowColor="rgba(255, 206, 128, 0.75)",n.shadowBlur=32,Mr(n,i,r,s+4,o+2),n.fillStyle="rgba(255, 225, 172, 0.55)",n.fill(),n.restore();const a=n.createLinearGradient(80,40,580,610);a.addColorStop(0,"#fff9ec"),a.addColorStop(.42,"#ffe5ae"),a.addColorStop(.74,"#e7b468"),a.addColorStop(1,"#fff2d2"),n.save(),n.shadowColor="rgba(255, 192, 104, 0.55)",n.shadowBlur=18,Mr(n,i,r,s,o),n.fillStyle=a,n.fill(),n.restore();const l=s-24,c=o-12,h=t.naturalWidth||t.width,u=t.naturalHeight||t.height,f=Math.min(h,u);n.save(),Mr(n,i,r,l,c),n.clip(),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(t,(h-f)/2,(u-f)/2,f,f,0,0,e,e);const d=n.createLinearGradient(0,40,0,610);d.addColorStop(0,"rgba(255, 236, 196, 0.16)"),d.addColorStop(.45,"rgba(255, 255, 255, 0)"),d.addColorStop(1,"rgba(34, 34, 92, 0.16)"),n.fillStyle=d,n.fillRect(0,0,e,e),n.restore(),n.save(),n.lineJoin="round",n.strokeStyle="rgba(255, 246, 224, 0.95)",n.lineWidth=7,Mr(n,i,r,l,c),n.stroke(),n.strokeStyle="rgba(130, 84, 35, 0.5)",n.lineWidth=2,Mr(n,i,r,l+5,c+3),n.stroke(),n.restore(),n.save(),n.strokeStyle="rgba(255, 250, 235, 0.75)",n.lineWidth=2.5,Mr(n,i,r,s-5,o-2),n.stroke(),n.restore(),yr(n,320,22,17,"rgba(255, 249, 230, 0.95)"),yr(n,88,214,12,"rgba(255, 231, 175, 0.85)"),yr(n,558,238,13,"rgba(210, 234, 255, 0.9)"),yr(n,610,430,9,"rgba(255, 238, 200, 0.8)"),yr(n,152,552,10,"rgba(255, 219, 170, 0.8)"),yr(n,452,604,8,"rgba(206, 230, 255, 0.8)")}function Yy(n){n.save();const i=n.createRadialGradient(308,302,4,320,320,54);i.addColorStop(0,"rgba(255, 246, 224, 0.38)"),i.addColorStop(1,"rgba(6, 10, 24, 0.78)"),n.fillStyle=i,n.beginPath(),n.arc(320,320,50,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255, 238, 196, 0.9)",n.lineWidth=3.5,n.stroke(),n.fillStyle="rgba(255, 250, 237, 0.97)",n.beginPath(),n.moveTo(308,297),n.lineTo(347,320),n.lineTo(308,343),n.closePath(),n.fill(),n.restore()}function ju(n,{video:t=!1}={}){const{canvasSize:e}=Sn,i=document.createElement("canvas");i.width=e,i.height=e;const r=i.getContext("2d");return r.clearRect(0,0,e,e),qy(r,n),t&&Yy(r),i}const $y=new Gt(1,1,1),Zy=new Gt(.88,.9,.96),Jy=Math.PI*(3-Math.sqrt(5)),dl=[5.6,3.4,6.9,2.4,4.6,7.65,4,6.2,2.9,5.2,7.15,3.75],Qu=Sn.worldSize*1.9,ds=Sn.worldSize/.48;function Ky(n){const t=n%dl.length,e=Math.floor(n/dl.length),i=dl[t],r=Sn.worldSize/2,s=Vn(.55+n*Jy+e*.19,Tt),o=ay(i-r-.12,i+r+.12)+r+.24;return{angle:s,y:i,radius:o}}function tf(n,t){const e=Math.abs(Math.atan2(Math.sin(n.angle-t.angle),Math.cos(n.angle-t.angle))),r=2*((n.radius+t.radius)/2)*Math.sin(Math.min(Math.PI,e)/2);return Math.hypot(r,n.y-t.y)}function jy(n,t){const e=new Map,i=[],r=[];for(const c of n)if(c.placement&&Number.isFinite(c.placement.angle)&&Number.isFinite(c.placement.y)){const h=Vn(c.placement.angle,Tt),u=ie(c.placement.y,1.55,7.75),f=tn(u)+Sn.worldSize/2+.24,d={angle:h,y:u,radius:f,station:Vn(Math.round(h/(Tt/t)),t),scale:1};e.set(c.id,d),i.push(d),c.station=d.station}else r.push(c);const o=r.length<=6?1:.78;let a=0;const l=[];for(const c of r){let h=null;for(let f=0;f<480;f+=1){const d=Ky(a);if(a+=1,i.every(g=>tf(d,g)>=Qu)&&l.every(g=>tf(d,g)>=Qu)){h=d;break}}if(!h)continue;const u={...h,station:Vn(Math.round(h.angle/(Tt/t)),t),scale:o};e.set(c.id,u),l.push(h),c.station=u.station}return e}class Qy{constructor({parent:t,renderer:e}){this.parent=t,this.renderer=e,this.group=new ye,this.group.name="photo-ornaments",this.parent.add(this.group),this.cards=new Map,this.leaving=[],this.heldIds=new Set,this.activeStation=0,this.stationCount=8,this.glowTexture=xi(256),this.selectionTexture=Td(),this.selectedId=null,this.showProgress=1,this.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),this.planeGeometry=new Be(Sn.worldSize,Sn.worldSize),this._targetColor=new Gt}makeCard(t,e){const i=ju(t.image,{video:t.kind==="video"}),r=new ua(i);r.colorSpace=Ie,r.anisotropy=this.anisotropy,r.minFilter=On,r.magFilter=ln;const s=new qe({map:r,side:ci,alphaTest:.45,toneMapped:!0}),o=new Jt(this.planeGeometry,s);o.userData.photoId=t.id,o.castShadow=!1;const a=new We({map:this.glowTexture,color:"#ffc878",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),l=new Ke(a);l.scale.set(.82*ds,.92*ds,1),l.position.set(0,0,-.06),l.renderOrder=2;const c=new We({map:this.selectionTexture,color:"#ffe2a6",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),h=new Ke(c);h.scale.set(.78*ds,.78*ds,1),h.position.set(0,0,-.02),h.renderOrder=3;const u=new ye;return u.rotation.order="YXZ",u.add(l),u.add(o),u.add(h),this.group.add(u),{photoId:t.id,group:u,mesh:o,glow:l,ring:h,material:s,glowMaterial:a,ringMaterial:c,texture:r,canvas:i,image:t.image,caption:t.caption,kind:t.kind||"photo",station:e.station,phase:Math.random()*Tt,reveal:0,targetReveal:1,activeAmount:0,hold:!1,flash:0,current:{angle:e.angle,y:e.y-.34,radius:e.radius},target:{...e},color:new Gt(.7,.76,.88)}}redrawCard(t,e){t.canvas=ju(e.image,{video:e.kind==="video"}),t.texture.image=t.canvas,t.texture.needsUpdate=!0,t.caption=e.caption,t.image=e.image,t.kind=e.kind||"photo"}setPhotos(t,e){this.stationCount=e;const i=jy(t,e),r=new Set(t.map(s=>s.id));for(const[s,o]of[...this.cards.entries()])r.has(s)||(this.cards.delete(s),this.heldIds.delete(s),o.hold=!1,o.targetReveal=0,this.leaving.push(o));for(const s of t){const o=i.get(s.id);if(!o)continue;let a=this.cards.get(s.id);if(!a){a=this.makeCard(s,o),this.cards.set(s.id,a),a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1;continue}(s.caption!==a.caption||s.image!==a.image||(s.kind||"photo")!==(a.kind||"photo"))&&this.redrawCard(a,s),a.target={...o},a.station=o.station,a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1}}hold(t){this.heldIds.add(t);const e=this.cards.get(t);e&&(e.hold=!0,e.targetReveal=0,e.reveal=0,e.flash=0,e.group.visible=!1)}release(t){this.heldIds.delete(t);const e=this.cards.get(t);e&&(e.hold=!1,e.targetReveal=1,e.flash=1)}setCardPlacement(t,e){if(!t||!t.placement)return;const i=this.cards.get(t.id);if(!i||!Number.isFinite(t.placement.angle)||!Number.isFinite(t.placement.y))return;this.stationCount=e;const r=ie(t.placement.y,1.55,7.4),s=tn(r)+Sn.worldSize/2+.24;i.target={angle:Vn(t.placement.angle,Tt),y:r,radius:s,station:t.station,scale:1},i.station=t.station}setActiveStation(t){this.activeStation=t}setSelectedPhoto(t){this.selectedId=t&&this.cards.has(t)?t:null}setTreeShowProgress(t){const e=Number.isFinite(t)?ie(t,0,1):1;this.showProgress=e}getCardForPhoto(t){return this.cards.get(t)||null}getInteractiveMeshes(){const t=[];for(const e of this.cards.values())!e.hold&&e.group.visible&&t.push(e.mesh);return t}update(t,e){const i=1-Math.exp(-4.5*t),r=this.showProgress<.999;let s=null;if(r){s=new Map;const o=[...this.cards.values()].sort((a,l)=>(a.target?.y??0)-(l.target?.y??0)||a.phase-l.phase);o.forEach((a,l)=>{s.set(a,o.length>1?l/(o.length-1):.35)})}for(const o of this.cards.values()){o.current.angle=bd(o.current.angle,o.target.angle,5.5,t),o.current.y=_n(o.current.y,o.target.y,5.5,t),o.current.radius=_n(o.current.radius,o.target.radius,5.5,t),o.reveal=_n(o.reveal,o.hold?0:1,6.5,t),o.flash=_n(o.flash,0,4.5,t),o.layoutScale=_n(o.layoutScale??1,o.target.scale??1,6,t);const a=o.station===this.activeStation,l=o.photoId===this.selectedId&&!o.hold&&o.reveal>.6;o.activeAmount=_n(o.activeAmount,a?1:0,5,t);const{angle:c,y:h,radius:u}=o.current,f=Math.sin(e*(a?1.15:.7)+o.phase)*(.02+o.activeAmount*.014),d=1+Math.sin(e*1.55+o.phase)*(.012+o.activeAmount*.014);let g=1,v=0,m=0;if(r){const C=.24+(s.get(o)??.35)*.5,I=ie((this.showProgress-C)/.18,0,1);g=1-Math.pow(1-I,3),v=(1-g)*.38,m=Math.sin(Math.PI*I)*.16}const p=Math.max(1e-4,o.reveal*o.layoutScale*(.955+o.activeAmount*.05+o.flash*.3+(l?.035:0))*d*(r?.16+.84*g:1));o.group.position.set(Math.sin(c)*u,h+f+v,Math.cos(c)*u),o.group.rotation.y=c,o.group.rotation.x=Math.sin(e*.55+o.phase)*.022,o.group.rotation.z=Math.sin(e*.32+o.phase*1.6)*.075+(r?(1-g)*Math.sin(e*.9+o.phase)*.22:0),o.group.scale.setScalar(p),o.group.visible=(o.reveal>.004||o.flash>.02)&&(!r||g>.002);const b=a||l;this._targetColor.copy(b?$y:Zy),o.color.lerp(this._targetColor,i),o.material.color.copy(o.color);const w=b?.1+o.flash*.35+(l?.07:0)+Math.sin(e*1.3+o.phase)*.018:.05+Math.sin(e*1.05+o.phase)*.014;o.glowMaterial.opacity=_n(o.glowMaterial.opacity,w+m,4,t);const M=l?.79+Math.sin(e*4.1+o.phase)*.11:0;o.ringMaterial.opacity=_n(o.ringMaterial.opacity,M,7,t),o.ring.scale.setScalar((.76+(l?Math.sin(e*3.2+o.phase)*.018:0))*ds)}for(let o=this.leaving.length-1;o>=0;o-=1){const a=this.leaving[o];a.reveal=_n(a.reveal,0,8,t),a.group.scale.setScalar(Math.max(1e-4,a.reveal)),a.glowMaterial.opacity=_n(a.glowMaterial.opacity,0,8,t),a.reveal<.025&&(this.disposeCard(a),this.leaving.splice(o,1))}}disposeCard(t){t.group.removeFromParent(),t.material.dispose(),t.texture.dispose(),t.glowMaterial.dispose(),t.ringMaterial.dispose()}}const tS=["#ffe6b0","#ffbf7a","#ffe19a","#ffa86d","#ffffff"],eS=["#ffe0ec","#ff9cc4","#ffc9ae","#ffe6b8","#ffffff"],nS=["#eefdff","#b4efff","#8dceff","#ffffff","#d2e5ff"],iS=["#b8ffe0","#8ee6ff","#c2b2ff","#ffffff","#86ffc0"],rS=["#ffe3b8","#ffa257","#ff6c48","#ffd078","#ffffff"],sS=["#ffa7dc","#ffe59c","#9ceaFF","#b6ffd6","#ddc8ff","#ffffff"],oS=["#ffffff","#edf4ff","#ced9ff","#fff4df"],aS=["#efe2ff","#c2adff","#9b9cff","#8fdcff","#ffffff"],lS=["#fff4c2","#ffe08c","#ffd0a6","#b2f7d5","#a5dcff","#ffa9d6","#ffffff"],Sr={headTexture:"glow",headOpacity:.95,heads:[{offset:0,color:"#fff5df",size:.95}],trails:[{offset:0,color:"#fff2d2",opacity:.88,width:.19,length:2.45}],trailLengthSpread:.9,trailWidthSpread:.07,duration:{base:1.05,spread:.35},start:{distance:6.2,distanceSpread:2.6,height:5.4,heightSpread:2.8,depth:.8,depthSpread:1.6},path:{lift:.55,liftSpread:.2,sway:.35,swaySpread:.15,wiggle:0,wiggleSpread:.2,waves:1},flash:{color:"#ffe6b4",scale:.45,life:.6},burst:{count:28,colors:tS,size:.16,life:.95,lifeSpread:.2,gravity:2.2,speedMin:.9,speedMax:2.2,spread:.25,upBias:.5},ring:null,sparks:null};function In(n){return{...Sr,...n,duration:{...Sr.duration,...n.duration||{}},start:{...Sr.start,...n.start||{}},path:{...Sr.path,...n.path||{}},flash:{...Sr.flash,...n.flash||{}},burst:{...Sr.burst,...n.burst||{}}}}const Ar=Object.freeze([In({id:"gilded",label:"金辉"}),In({id:"rose",label:"玫瑰双尾",headTexture:"glow",heads:[{offset:0,color:"#ffe9f1",size:.9}],trails:[{offset:-.14,color:"#ff9cc4",opacity:.8,width:.13,length:2.25},{offset:.14,color:"#ffd0ae",opacity:.8,width:.13,length:2.25}],path:{sway:.42},burst:{count:34,colors:eS,life:1.05},flash:{color:"#ffc3d7"}}),In({id:"ice",label:"冰晶长尾",headTexture:"star",heads:[{offset:0,color:"#f2fdff",size:1}],trails:[{offset:0,color:"#a9e8ff",opacity:.75,width:.12,length:3.55},{offset:.06,color:"#ffffff",opacity:.5,width:.05,length:3.95}],duration:{base:1.25,spread:.3},start:{distance:7,height:6.8},path:{lift:.8,liftSpread:.25,sway:.22},burst:{count:36,colors:nS,life:1.25,gravity:1.2,size:.13},flash:{color:"#c9f4ff"},sparks:{count:4,colors:["#ffffff","#b4efff","#8dceff"],sizeMin:.035,sizeMax:.075,backMin:.5,backMax:1.4,lateral:.14,opacity:.5}}),In({id:"twins",label:"双生星",heads:[{offset:-.2,color:"#ffe3a6",size:.8},{offset:.2,color:"#b9ecff",size:.8}],trails:[{offset:-.2,color:"#ffdca0",opacity:.85,width:.13,length:2.35},{offset:.2,color:"#9bdcff",opacity:.85,width:.13,length:2.35}],path:{lift:.65,sway:.3},burst:{count:34,colors:["#ffe3a6","#b9ecff","#ffffff","#ffd3a1"],life:1},flash:{color:"#fff0d0"}}),In({id:"aurora",label:"极光螺旋",heads:[{offset:0,color:"#effff8",size:.9}],trails:[{offset:-.16,color:"#7dffc8",opacity:.8,width:.1,length:2.85},{offset:0,color:"#7fdcff",opacity:.8,width:.1,length:2.85},{offset:.16,color:"#b7a4ff",opacity:.8,width:.1,length:2.85}],path:{lift:.7,sway:.5,wiggle:.4,waves:2},duration:{base:1.1,spread:.25},burst:{count:38,colors:iS,life:1.05},flash:{color:"#b7ffe3"}}),In({id:"ember",label:"红宝余烬",heads:[{offset:0,color:"#ffe3c2",size:1}],trails:[{offset:0,color:"#ff8150",opacity:.9,width:.22,length:2}],path:{lift:.45,sway:.3},burst:{count:40,colors:rS,gravity:3,speedMin:1.15,speedMax:2.6,life:1},flash:{color:"#ffb07a"},sparks:{count:6,colors:["#ffd58c","#ff9a54","#ff6c48","#ffe0b0"],sizeMin:.05,sizeMax:.13,backMin:.3,backMax:1.5,lateral:.12,opacity:.6}}),In({id:"prism",label:"幻彩棱镜",heads:[{offset:0,color:"#ffffff",size:.85}],trails:[{offset:-.14,color:"#ff9ed6",opacity:.72,width:.08,length:2.55},{offset:0,color:"#ffe18e",opacity:.72,width:.08,length:2.55},{offset:.14,color:"#8fe6ff",opacity:.72,width:.08,length:2.55}],path:{lift:.6,sway:.4,wiggle:.2,waves:2},duration:{base:.9,spread:.25},burst:{count:36,colors:sS,life:1},flash:{color:"#fff5d6"}}),In({id:"silver",label:"银丝月环",headTexture:"star",heads:[{offset:0,color:"#ffffff",size:.92}],trails:[{offset:0,color:"#dfe9ff",opacity:.8,width:.15,length:2.9}],path:{lift:.7,sway:.25},duration:{base:1.15,spread:.3},burst:{count:32,colors:oS,life:1.05,gravity:1.8},flash:{color:"#eef5ff"},ring:{color:"#e8f2ff",scale:.78,opacity:.7,spin:1.6}}),In({id:"violet",label:"紫罗兰旋涡",heads:[{offset:0,color:"#f0e2ff",size:.92}],trails:[{offset:-.16,color:"#c8a6ff",opacity:.8,width:.14,length:2.9},{offset:.16,color:"#8ea0ff",opacity:.8,width:.14,length:2.9}],path:{lift:.75,sway:.45,wiggle:.35,waves:2},duration:{base:1.2,spread:.25},burst:{count:36,colors:aS,life:1.1,gravity:1.5},flash:{color:"#e5d4ff"}}),In({id:"stardust",label:"星屑花火",headTexture:"star",heads:[{offset:0,color:"#fff4c8",size:.9}],trails:[{offset:0,color:"#ffd79a",opacity:.8,width:.14,length:2.4}],path:{lift:.55,sway:.35},burst:{count:52,colors:lS,size:.13,life:1.1,gravity:1.8,speedMin:1,speedMax:2.8,spread:.27},flash:{color:"#fff2c4",scale:.6,life:.7},sparks:{count:8,colors:["#fff1b8","#b2f7d5","#a5dcff","#ffa9d6"],sizeMin:.04,sizeMax:.115,backMin:.45,backMax:1.9,lateral:.24,opacity:.72}})]);Ar.length;function cS(n=Math.random){let t=[],e=-1;function i(){t=Array.from({length:Ar.length},(r,s)=>s);for(let r=t.length-1;r>0;r-=1){const s=Math.floor(n()*(r+1));[t[r],t[s]]=[t[s],t[r]]}if(t.length>1&&t[t.length-1]===e){const r=Math.floor(n()*(t.length-1));[t[t.length-1],t[r]]=[t[r],t[t.length-1]]}}return{next(){return t.length===0&&i(),e=t.pop(),e},reset(){t=[],e=-1}}}function pl(n,t,e){return n+(t-n)*e}function ef(n){return n[Math.floor(Math.random()*n.length)]}class hS{constructor({scene:t,camera:e,getTarget:i,onImpact:r}){this.scene=t,this.camera=e,this.getTarget=i,this.onImpact=r||(()=>{}),this.group=new ye,this.group.name="photo-meteors",this.scene.add(this.group),this.queued=[],this.meteors=[],this.bursts=[],this.styles=Ar,this.styleBag=cS(),this.glowTexture=xi(128),this.streakTexture=Cd(),this.starTexture=cy(),this.ringTexture=Td(),this.streakGeometry=new Be(1,1),this._target=new U,this._head=new U,this._previous=new U,this._direction=new U,this._flightDir=new U,this._flightUp=new U,this._toCamera=new U,this._right=new U,this._up=new U,this._normal=new U,this._basis=new le,this._trailCenter=new U}launch({photoId:t,delay:e=0,side:i=1,styleIndex:r}){const s=Ar.length,o=Number.isInteger(r)?(r%s+s)%s:this.styleBag.next();this.queued.push({photoId:t,delay:Math.max(0,e),side:i>=0?1:-1,styleIndex:o})}_targetFor(t){const e=this.getTarget(t);return e?(this._target.copy(e),this._target):null}_spawn(t){const e=this._targetFor(t.photoId);if(!e){this.onImpact(t.photoId);return}const i=Ar[t.styleIndex]||Ar[0],r=t.side,s=new U(e.x+r*(i.start.distance+Math.random()*i.start.distanceSpread),e.y+i.start.height+Math.random()*i.start.heightSpread,e.z+i.start.depth+Math.random()*i.start.depthSpread),o=i.heads.map(h=>{const u=(h.texture||i.headTexture)==="star",f=new We({map:u?this.starTexture:this.glowTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),d=new Ke(f);return d.scale.setScalar(h.size),d.renderOrder=20,d.position.copy(s),this.group.add(d),{sprite:d,material:f,offset:h.offset||0,scale:h.size}}),a=i.trails.map(h=>{const u=h.length+Math.random()*i.trailLengthSpread,f=Math.max(.02,h.width+Math.random()*i.trailWidthSpread),d=new qe({map:this.streakTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1,side:Xe}),g=new Jt(this.streakGeometry,d);return g.renderOrder=19,this.group.add(g),{mesh:g,material:d,offset:h.offset||0,length:u,width:f,opacity:h.opacity}});let l=null;if(i.ring){const h=new We({map:this.ringTexture,color:i.ring.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),u=new Ke(h);u.scale.setScalar(i.ring.scale),u.renderOrder=18,u.position.copy(s),this.group.add(u),l={sprite:u,material:h,spec:i.ring}}const c=[];if(i.sparks)for(let h=0;h<i.sparks.count;h+=1){const u=new We({map:this.glowTexture,color:ef(i.sparks.colors),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),f=new Ke(u),d=pl(i.sparks.sizeMin,i.sparks.sizeMax,Math.random());f.scale.setScalar(d),f.renderOrder=18,f.position.copy(s),this.group.add(f),c.push({sprite:f,material:u,size:d,phase:Math.random()*Math.PI*2,lateral:(Math.random()*2-1)*i.sparks.lateral,back:pl(i.sparks.backMin,i.sparks.backMax,Math.random())})}this.meteors.push({photoId:t.photoId,style:i,styleId:i.id,side:r,start:s,base:s.clone(),heads:o,trails:a,ring:l,sparks:c,age:0,duration:Math.max(.4,i.duration.base+Math.random()*i.duration.spread),lift:i.path.lift+Math.random()*i.path.liftSpread,sway:i.path.sway+Math.random()*i.path.swaySpread,wiggle:i.path.wiggle+Math.random()*i.path.wiggleSpread,waves:i.path.waves||1,heading:new U(e.x-s.x,e.y-s.y,e.z-s.z)})}_alignTrails(t,e,i,r){const s=this._right.copy(i);if(s.lengthSq()<1e-8&&s.copy(t.heading),s.lengthSq()<1e-8)return;s.normalize();const o=this._toCamera.copy(this.camera.position).sub(e);o.lengthSq()<1e-8&&o.set(0,0,1),o.normalize();const a=this._up.crossVectors(o,s);a.lengthSq()<1e-8&&a.set(0,1,0),a.normalize();const l=this._normal.crossVectors(s,a).normalize();this._basis.makeBasis(s,a,l),this._flightDir.copy(s),this._flightUp.copy(a);for(const c of t.trails)this._trailCenter.copy(e).addScaledVector(a,c.offset*r).addScaledVector(s,-c.length*.43),c.mesh.position.copy(this._trailCenter),c.mesh.quaternion.setFromRotationMatrix(this._basis),c.mesh.scale.set(c.length,c.width,1)}_burst(t,e){const i=e.flash,r=e.burst,s=new We({map:this.glowTexture,color:i.color,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),o=new Ke(s);o.position.copy(t),o.scale.setScalar(i.scale),o.renderOrder=22,this.group.add(o);const a=r.count,l=new Float32Array(a*3),c=new Float32Array(a*3),h=[];for(let g=0;g<a;g+=1){l[g*3]=t.x+(Math.random()-.5)*r.spread,l[g*3+1]=t.y+(Math.random()-.5)*r.spread,l[g*3+2]=t.z+(Math.random()-.5)*r.spread;const v=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),p=pl(r.speedMin,r.speedMax,Math.random());h.push(new U(Math.sin(m)*Math.cos(v)*p,Math.cos(m)*p*.9+r.upBias,Math.sin(m)*Math.sin(v)*p));const b=new Gt(ef(r.colors));c[g*3]=b.r,c[g*3+1]=b.g,c[g*3+2]=b.b}const u=new me;u.setAttribute("position",new he(l,3)),u.setAttribute("color",new he(c,3));const f=new Zc({size:r.size,map:this.glowTexture,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,depthTest:!0,blending:ne,sizeAttenuation:!0,fog:!1}),d=new Je(u,f);d.renderOrder=21,d.frustumCulled=!1,this.group.add(d),this.bursts.push({flash:o,flashAge:0,flashLife:i.life,flashScale:i.scale,points:d,velocities:h,age:0,life:r.life+Math.random()*r.lifeSpread,gravity:r.gravity})}_disposeMeteor(t){for(const e of t.heads)e.sprite.removeFromParent(),e.material.dispose();for(const e of t.trails)e.mesh.removeFromParent(),e.material.dispose();t.ring&&(t.ring.sprite.removeFromParent(),t.ring.material.dispose());for(const e of t.sparks)e.sprite.removeFromParent(),e.material.dispose()}_disposeBurst(t){t.flash.removeFromParent(),t.points.removeFromParent(),t.flash.material.dispose(),t.points.geometry&&t.points.geometry.dispose(),t.points.material.dispose()}update(t){for(let e=this.queued.length-1;e>=0;e-=1){const i=this.queued[e];i.delay-=t,i.delay<=0&&(this.queued.splice(e,1),this._spawn(i))}for(let e=this.meteors.length-1;e>=0;e-=1){const i=this.meteors[e];i.age+=t;const r=ie(i.age/i.duration,0,1),s=i.style,o=this._targetFor(i.photoId);if(!o){this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(e,1);continue}const a=1-Math.pow(1-r,2.15);this._previous.copy(i.base),this._head.lerpVectors(i.start,o,a);const l=Math.sin(Math.PI*r),c=l*Math.sin(Math.PI*r*i.waves)*i.wiggle;this._head.y+=l*i.lift+c*.18,this._head.x+=l*i.sway*i.side+c*.55*i.side,i.base.copy(this._head),r>.04?(this._direction.copy(this._head).sub(this._previous),this._direction.lengthSq()<1e-7&&this._direction.copy(i.heading)):this._direction.copy(i.heading);const h=Math.pow(1-r,.85);this._alignTrails(i,this._head,this._direction,h);for(const g of i.heads)g.sprite.position.copy(this._head).addScaledVector(this._flightUp,g.offset*h);if(i.ring&&(i.ring.sprite.position.copy(this._head),i.ring.material.rotation+=i.ring.spec.spin*t),i.sparks.length>0)for(const g of i.sparks)g.sprite.position.copy(this._head).addScaledVector(this._flightDir,-g.back*h).addScaledVector(this._flightUp,g.lateral*h);const u=r>.94?1-(r-.94)/.06:1,d=ie(r/.14,0,1)*u;for(const g of i.heads)g.material.opacity=d*s.headOpacity,g.sprite.scale.setScalar(g.scale*(.8+(1-a)*.35));for(const g of i.trails)g.material.opacity=d*g.opacity;i.ring&&(i.ring.material.opacity=d*i.ring.spec.opacity,i.ring.sprite.scale.setScalar(i.ring.spec.scale*(.94+.08*Math.sin(i.age*5.2))));for(const g of i.sparks){const v=.62+.38*Math.sin(i.age*12+g.phase);g.material.opacity=d*s.sparks.opacity*v,g.sprite.scale.setScalar(g.size*(.8+.25*v))}r>=1&&(this._burst(o,s),this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(e,1))}for(let e=this.bursts.length-1;e>=0;e-=1){const i=this.bursts[e];i.age+=t,i.flashAge+=t;const r=i.points.geometry.attributes.position,s=r.array;for(let l=0;l<i.velocities.length;l+=1){const c=i.velocities[l];c.y-=i.gravity*t,s[l*3]+=c.x*t,s[l*3+1]+=c.y*t,s[l*3+2]+=c.z*t}r.needsUpdate=!0;const o=ie(i.age/i.life,0,1);i.points.material.opacity=.95*Math.pow(1-o,1.5);const a=ie(i.flashAge/i.flashLife,0,1);i.flash.scale.setScalar(i.flashScale*(1+4.8*(1-Math.pow(1-a,2)))),i.flash.material.opacity=.95*Math.pow(1-a,1.8),o>=1&&a>=1&&(this._disposeBurst(i),this.bursts.splice(e,1))}}}const uS=`
  varying vec3 vDir;
  void main() {
    // World-space direction so the whole sky dome (including the Milky Way
    // band painted in the fragment shader) drifts with the slow celestial turn.
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vDir = normalize(worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,fS=`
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
`,nf=`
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
`,dS=`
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
`,pS=`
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
`,mS=`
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
`,gS=`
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
`,vS=`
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
`,_S=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * uOpacity * (0.65 + 0.35 * vAlpha);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), alpha);
  }
`,xS=`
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
`,MS=`
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = pow(smoothstep(1.0, 0.0, d), 2.4) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42), alpha);
  }
`;function ml(n,t,{radiusMin:e,radiusMax:i,milkyWay:r=!1,bright:s=!1}={}){const o=new Float32Array(n*3),a=new Float32Array(n*3),l=new Float32Array(n),c=new Float32Array(n),h=[[.78,.87,1],[1,.97,.9],[1,.86,.68],[.72,.82,1],[1,.78,.86],[.66,.95,.94]],u=new U(.52,.62,.58).normalize(),f=new U(1,0,0).projectOnPlane(u).normalize(),d=new U().crossVectors(u,f).normalize();for(let v=0;v<n;v+=1){let m,p,b;if(r){const I=t()*Tt,L=(t()+t()+t()-1.5)*.16,E=new U().addScaledVector(f,Math.cos(I)).addScaledVector(d,Math.sin(I)).addScaledVector(u,L).normalize();E.y<.03&&(E.y=Math.abs(E.y)+.03),E.normalize(),m=E.x,p=E.y,b=E.z}else{const I=t()*Tt,L=t()*1.05-.05,E=Math.asin(Math.max(-1,Math.min(1,L))),x=Math.cos(E);m=Math.cos(I)*x,p=Math.sin(E),b=Math.sin(I)*x}const w=e+t()*(i-e);o[v*3]=m*w,o[v*3+1]=p*w,o[v*3+2]=b*w;const M=h[Math.floor(t()*h.length)],P=t();a[v*3]=M[0]*(.8+P*.2),a[v*3+1]=M[1],a[v*3+2]=M[2];const C=t();s?l[v]=5.5+t()*6.5:r?l[v]=.7+C*1.1:l[v]=.8+Math.pow(C,2.8)*2.4,c[v]=t()}const g=new me;return g.setAttribute("position",new he(o,3)),g.setAttribute("color",new he(a,3)),g.setAttribute("aSize",new he(l,1)),g.setAttribute("aPhase",new he(c,1)),g}function Oo(n,t,e){const i=new Float32Array(n*3),r=new Float32Array(n*3),s=new Float32Array(n),o=new Float32Array(n),a=[[.8,.88,1],[1,.96,.86],[1,.84,.62],[.68,.82,1],[.95,.75,.88],[.66,.95,.9],[.82,.72,1]];for(let c=0;c<n;c+=1){let h,u,f,d;if(e==="ground")h=(t()*2-1)*13,f=-8+t()*19,u=.055+t()*.08,d=.5+Math.pow(t(),2.2)*1.2;else if(e==="swirl-a"){const m=t()*Tt,p=4.8+t()*4.8;h=Math.cos(m)*p,f=Math.sin(m)*p,u=5.7+(t()*2-1)*1+Math.sin(m*3+.8)*.5,d=.45+Math.pow(t(),2)*1.25}else if(e==="swirl-b"){const m=t()*Tt,p=5.4+t()*5.2;h=Math.cos(m)*p,f=Math.sin(m)*p*1.05,u=7+(t()*2-1)*1.2+Math.sin(m*2+2.1)*.65,d=.4+Math.pow(t(),2.2)*1.15}else h=(t()*2-1)*13,u=.8+t()*11.8,f=-11+t()*20,d=.55+Math.pow(t(),2.4)*1.6;i[c*3]=h,i[c*3+1]=u,i[c*3+2]=f;const g=a[Math.floor(t()*a.length)],v=e==="ground"?.86:1;r[c*3]=g[0]*v,r[c*3+1]=g[1]*v,r[c*3+2]=g[2]*v,s[c]=d,o[c]=t()}const l=new me;return l.setAttribute("position",new he(i,3)),l.setAttribute("color",new he(r,3)),l.setAttribute("aSize",new he(s,1)),l.setAttribute("aPhase",new he(o,1)),l}function rf(n,t,e=0){const i=new Be(70,14,96,12),r=new ve({vertexShader:mS,fragmentShader:gS,uniforms:{uTime:{value:0},uSeed:{value:n},uOpacity:{value:t}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,side:Xe,fog:!1}),s=new Jt(i,r);return s.renderOrder=-700+e,s.frustumCulled=!1,s}function yS(n){const t=new qe({map:n,color:16777215,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1,toneMapped:!0}),e=new Be(11,.62),i=new Jt(e,t);return i.renderOrder=-650,i.frustumCulled=!1,i}function SS(n){const t=new ye;t.name="environment",n.add(t);const e=pa(1592639710),i=new ye;i.name="celestial-drift",t.add(i);const r=new Si(120,48,32),s=new ve({vertexShader:uS,fragmentShader:fS,uniforms:{uTime:{value:0},uTop:{value:new Gt("#02040f")},uMid:{value:new Gt("#07142c")},uHorizon:{value:new Gt("#1d2f4c")},uGlow:{value:new Gt("#594878")}},side:je,depthWrite:!1,fog:!1}),o=new Jt(r,s);o.renderOrder=-1e3,o.frustumCulled=!1,i.add(o);const a=new ve({vertexShader:nf,fragmentShader:dS,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),l=new ve({vertexShader:nf,fragmentShader:pS,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),c=ml(3600,e,{radiusMin:62,radiusMax:82}),h=new Je(c,a);h.renderOrder=-900,h.frustumCulled=!1,i.add(h);const u=ml(2200,e,{radiusMin:66,radiusMax:84,milkyWay:!0}),f=new Je(u,a);f.renderOrder=-895,f.frustumCulled=!1,i.add(f);const d=ml(64,e,{radiusMin:60,radiusMax:78,bright:!0}),g=new Je(d,l);g.renderOrder=-890,g.frustumCulled=!1,i.add(g);const v=new Je(Oo(780,e,"near"),a);v.renderOrder=-880,v.frustumCulled=!1,t.add(v);const m=new Je(Oo(560,e,"ground"),a);m.renderOrder=25,m.frustumCulled=!1,t.add(m);const p=new ye;p.name="galaxy-swirl";const b=new Je(Oo(420,e,"swirl-a"),a);b.rotation.set(.36,0,.14),b.frustumCulled=!1;const w=new Je(Oo(380,e,"swirl-b"),a);w.rotation.set(-.26,.4,-.18),w.frustumCulled=!1,p.add(b,w),t.add(p);const M=py(512),P=new We({map:M,color:16777215,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),C=new Ke(P);C.position.set(.5,6.3,-19),C.scale.set(30,21,1),C.renderOrder=-985,i.add(C);const I=rf(1.7,.13,0);I.position.set(-5,18,-52),t.add(I);const L=rf(4.2,.075,6);L.position.set(11,22,-66),L.scale.set(1.25,1.2,1),L.rotation.z=-.06,t.add(L);const E=new og,x=E.load("./textures/milkyway-eso.jpg",void 0,void 0,()=>{});x.colorSpace=Ie,x.anisotropy=4;const D=new Jt(new Be(148,74),new qe({map:x,color:"#a9beff",transparent:!0,opacity:.42,depthWrite:!1,depthTest:!0,blending:ne,fog:!1,toneMapped:!1}));D.position.set(0,19,-88),D.renderOrder=-996,D.frustumCulled=!1,t.add(D);const F=E.load("./textures/aurora-fjord.png",void 0,void 0,()=>{});F.colorSpace=Ie,F.anisotropy=4;const B=new Jt(new Be(120,33),new qe({map:F,color:"#b4caff",transparent:!0,opacity:.48,depthWrite:!1,depthTest:!0,blending:ne,fog:!1,toneMapped:!1}));B.position.set(0,8.6,-70),B.renderOrder=-984,B.frustumCulled=!1,t.add(B);const H=gy(512,128),O=new qe({map:H,color:"#b4c8e9",transparent:!0,opacity:.19,depthWrite:!1,depthTest:!0,fog:!1,blending:Gi}),W=O.clone();W.color.set("#a8c0e6"),W.opacity=.13;const Y=new Jt(new Be(96,10),O);Y.position.set(0,2.1,-35),Y.renderOrder=-812,t.add(Y);const k=new Jt(new Be(64,5.6),W);k.position.set(0,1,-24),k.renderOrder=-806,t.add(k);const et=Cd(),st=[0,1].map(Pt=>{const T=yS(et);return T.visible=!1,t.add(T),{mesh:T,startAt:2.5+Pt*6+e()*3,duration:1+e()*.45,nextDelay:6+e()*7,active:!1,origin:new U,direction:new U}}),ct=hy(),xt=1500,mt=new Float32Array(xt*3),Ft=new Float32Array(xt),Rt=new Float32Array(xt),K=new Float32Array(xt);for(let Pt=0;Pt<xt;Pt+=1)mt[Pt*3]=(e()*2-1)*20,mt[Pt*3+1]=e()*19,mt[Pt*3+2]=-14+e()*25,Ft[Pt]=.024+Math.pow(e(),1.7)*.055,Rt[Pt]=.6+e()*1.25,K[Pt]=e();const j=new me;j.setAttribute("position",new he(mt,3)),j.setAttribute("aSize",new he(Ft,1)),j.setAttribute("aSpeed",new he(Rt,1)),j.setAttribute("aPhase",new he(K,1));const gt=new ve({vertexShader:vS,fragmentShader:_S,uniforms:{uTime:{value:0},uViewScale:{value:1200},uOpacity:{value:.88},uMap:{value:ct}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),Lt=new Je(j,gt);Lt.renderOrder=30,Lt.frustumCulled=!1,t.add(Lt);const bt=170,it=new Float32Array(bt*3),St=new Float32Array(bt),R=new Float32Array(bt),X=new Float32Array(bt);for(let Pt=0;Pt<bt;Pt+=1){const T=e()*Tt,S=.8+e()*4.6;it[Pt*3]=Math.cos(T)*S,it[Pt*3+1]=e()*8.5,it[Pt*3+2]=Math.sin(T)*S,St[Pt]=.025+e()*.045,R[Pt]=.07+e()*.2,X[Pt]=e()}const q=new me;q.setAttribute("position",new he(it,3)),q.setAttribute("aSize",new he(St,1)),q.setAttribute("aSpeed",new he(R,1)),q.setAttribute("aPhase",new he(X,1));const tt=new ve({vertexShader:xS,fragmentShader:MS,uniforms:{uTime:{value:0},uViewScale:{value:1200}},transparent:!0,depthWrite:!1,depthTest:!0,blending:ne,fog:!1}),nt=new Je(q,tt);nt.renderOrder=20,nt.frustumCulled=!1,t.add(nt);const vt=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1;function ht(Pt,T){s.uniforms.uTime.value=T,a.uniforms.uTime.value=T,l.uniforms.uTime.value=T,I.material.uniforms.uTime.value=T,L.material.uniforms.uTime.value=T,gt.uniforms.uTime.value=T,tt.uniforms.uTime.value=T,I.position.x=-5+Math.sin(T*.035)*2.2,L.position.x=11+Math.sin(T*.027+1.8)*2.4,I.material.uniforms.uOpacity.value=.125+Math.sin(T*.11+.4)*.018,L.material.uniforms.uOpacity.value=.07+Math.sin(T*.09+1.7)*.012,i.rotation.y=T*(vt?3e-4:.0022),v.rotation.y=-T*(vt?15e-5:.001),v.position.x=Math.sin(T*.033)*.55,C.position.x=.5+Math.sin(T*.024)*1.5,P.rotation=Math.sin(T*.02)*.1,p.rotation.y=T*.022,P.opacity=.34+Math.sin(T*.21)*.04,Y.position.x=Math.sin(T*.021)*1.8,k.position.x=Math.sin(T*.028+1.4)*1.3,O.opacity=.19+Math.sin(T*.13)*.018,W.opacity=.13+Math.sin(T*.17+1.1)*.014;for(const S of st){if(!S.active){if(T>=S.startAt){S.active=!0,S.startedAt=T,S.mesh.visible=!0;const Nt=e()>.3,_t=Nt?-15-e()*5:17+e()*5,Ot=10+e()*9;S.origin.set(_t,Ot,-46-e()*8);const Bt=Nt?1:-1;S.direction.set(Bt,-(.34+e()*.35),0).normalize(),S.mesh.rotation.z=Math.atan2(S.direction.y,S.direction.x)}continue}const J=(T-S.startedAt)/S.duration;if(J>=1){S.active=!1,S.mesh.visible=!1,S.startAt=T+S.nextDelay+e()*6;continue}const lt=17+(S.duration-1)*16;S.mesh.position.copy(S.origin).addScaledVector(S.direction,lt*J);const Q=Math.sin(Math.PI*Math.min(1,Math.max(0,J)));S.mesh.material.opacity=Math.pow(Q,1.2)*.95}}function Mt(Pt,T,S){const V=Pt/(2*Math.tan(ca.degToRad(T)/2));gt.uniforms.uViewScale.value=V*S,tt.uniforms.uViewScale.value=V*S,a.uniforms.uPixelRatio.value=S,l.uniforms.uPixelRatio.value=S}function Zt(Pt){const T=Math.max(0,Math.min(3,Math.round(Pt)));j.setDrawRange(0,T>=3?220:T===2?520:T===1?1e3:xt),q.setDrawRange(0,T>=3?40:T===2?80:T===1?130:bt),v.visible=T<2,m.visible=T<2,p.visible=T<2,L.visible=T<2,D.material.opacity=T===0?.42:T===1?.36:.3,B.material.opacity=T===0?.48:T===1?.44:.4}return{root:t,update:ht,setViewport:Mt,setQuality:Zt}}function wS(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=Math.PI*2,i=t.createRadialGradient(258,466,10,258,466,195);i.addColorStop(0,"rgba(2, 5, 15, 0.52)"),i.addColorStop(.55,"rgba(2, 5, 15, 0.22)"),i.addColorStop(1,"rgba(2, 5, 15, 0)"),t.fillStyle=i,t.beginPath(),t.ellipse(258,466,198,30,0,0,e),t.fill();const r=t.createLinearGradient(80,150,390,470);r.addColorStop(0,"#73543b"),r.addColorStop(.35,"#39261f"),r.addColorStop(.75,"#20161b"),r.addColorStop(1,"#11121b"),t.fillStyle=r,t.strokeStyle=r,t.lineCap="round",t.lineJoin="round";const s=t.createLinearGradient(280,185,415,330);s.addColorStop(0,"#d6b98f"),s.addColorStop(.45,"#9e6d45"),s.addColorStop(1,"rgba(44, 28, 24, 0)");const o=(l,c,h,u,f)=>{t.strokeStyle=r,t.lineWidth=f,t.beginPath(),t.moveTo(l,c),t.quadraticCurveTo((l+h)/2-5,(c+u)/2,h,u),t.stroke(),t.fillStyle="#1b1419",t.beginPath(),t.ellipse(h+3,u+2,f*.62,f*.38,.12,0,e),t.fill()};o(172,340,148,452,17),o(205,350,204,458,15),o(286,345,297,457,16),o(260,350,266,460,14),t.fillStyle=r,t.strokeStyle=r,t.beginPath(),t.ellipse(226,312,109,55,-.08,0,e),t.fill(),t.beginPath(),t.ellipse(130,300,17,12,-.45,0,e),t.fill(),t.beginPath(),t.moveTo(292,285),t.quadraticCurveTo(318,230,352,205),t.quadraticCurveTo(374,187,395,208),t.quadraticCurveTo(408,238,390,276),t.quadraticCurveTo(370,308,334,343),t.quadraticCurveTo(306,352,279,341),t.closePath(),t.fill(),t.save(),t.globalAlpha=.38,t.strokeStyle=s,t.lineWidth=4,t.beginPath(),t.moveTo(294,284),t.quadraticCurveTo(318,230,352,205),t.stroke(),t.restore(),t.fillStyle=r,t.strokeStyle=r,t.beginPath(),t.ellipse(384,219,44,29,.34,0,e),t.fill(),t.beginPath(),t.ellipse(419,242,29,18,.3,0,e),t.fill(),t.beginPath(),t.moveTo(349,204),t.quadraticCurveTo(332,172,324,160),t.quadraticCurveTo(348,170,371,195),t.closePath(),t.fill(),t.fillStyle="rgba(255, 225, 170, 0.92)",t.beginPath(),t.ellipse(386,213,3.2,2.7,.3,0,e),t.fill(),t.fillStyle="#140e12",t.beginPath(),t.ellipse(443,245,5.2,4.1,.2,0,e),t.fill(),t.strokeStyle="#cbb28b",t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(255, 210, 140, 0.25)",t.shadowBlur=7;const a=(l,c)=>{t.lineWidth=c[0],t.beginPath(),t.moveTo(l[0][0],l[0][1]);for(let h=1;h<l.length;h+=1){const[u,f]=l[h-1],[d,g]=l[h];t.quadraticCurveTo(u+(d-u)*.45-4,f+(g-f)*.45,d,g),c[h]&&h<l.length-1&&(t.lineWidth=c[h],t.stroke(),t.beginPath(),t.moveTo(d,g))}t.stroke()};return a([[365,197],[340,158],[322,118],[310,82]],[9,8,6,4]),a([[345,166],[326,158],[303,148],[289,137]],[7,6,4,2]),a([[333,146],[348,122],[354,103]],[6,4,2]),a([[321,120],[300,106],[289,92]],[5,4,2]),t.strokeStyle="#b59b7d",a([[389,196],[397,156],[412,116],[430,83]],[8,7,5,3]),a([[397,161],[418,146],[438,131]],[6,4,2]),a([[410,122],[396,101],[389,82]],[5,4,2]),a([[423,106],[444,100],[457,88]],[4,3,1.8]),t.shadowBlur=0,t.strokeStyle="#8f2835",t.lineWidth=8,t.beginPath(),t.moveTo(326,253),t.quadraticCurveTo(354,279,381,283),t.stroke(),t.fillStyle="#f4cc7a",t.beginPath(),t.arc(354,274,9.5,0,e),t.fill(),t.fillStyle="#9a6b2e",t.beginPath(),t.arc(354,274,2.2,0,e),t.fill(),n}function sf({x:n=0,y:t=0,z:e=0,scale:i=1,flip:r=!1}){const s=wS(),o=new ua(s);o.colorSpace=Ie,o.anisotropy=4;const a=new qe({map:o,transparent:!0,alphaTest:.12,depthWrite:!1,fog:!1,toneMapped:!0,side:Xe}),l=new Jt(new Be(3.05,3.05),a);return l.position.set(n,t+1.42*i,e),l.scale.set(i*(r?-1:1),i,1),l.rotation.y=r?.12:-.1,l.renderOrder=4,l.name="reindeer",l}function bS(n){const t=sf({x:-4.95,y:0,z:-1.45,scale:.88,flip:!1}),e=sf({x:5.05,y:0,z:-.65,scale:.92,flip:!0});return n.add(t,e),{group:n,reindeer:[t,e]}}const na=4,ch=6,Ld=10,Lr=Ld*ch;function Xs(n,t){const e=new Array(t).fill(0);for(const i of n)Number.isInteger(i.station)&&i.station>=0&&i.station<t&&(e[i.station]+=1);return e}function Id(n,t){if(n.length>=Lr)return null;const e=Xs(n,t);let i=-1,r=1/0;for(let s=0;s<t;s+=1)e[s]<ch&&e[s]<r&&(i=s,r=e[s]);return i!==-1?{station:i,stationCount:t}:t<Ld?{station:t,stationCount:t+1}:null}function ES(n){return!!n&&Number.isFinite(n.angle)&&Number.isFinite(n.y)}function Dd(n,t){if(!Number.isFinite(n)||!Number.isInteger(t)||t<=0)return 0;const e=Tt/t;return(Math.round(n/e)%t+t)%t}function Ud(n,t,e){if(ES(n.placement))return{photo:{...n,station:Dd(n.placement.angle,e),placement:{angle:n.placement.angle,y:n.placement.y}},stationCount:e};const i=Xs(t,e),r=n.station;if(Number.isInteger(r)&&r>=0&&r<e&&i[r]<ch)return{photo:{...n,station:r},stationCount:e};const s=Id(t,e);return s?{photo:{...n,station:s.station},stationCount:s.stationCount}:null}function Fd(n,t){let e=t;for(;e>na&&!n.some(r=>r.station===e-1);)e-=1;return e}function Nd(n,t,e){if(n.length===0)return-1;const i=Xs(n,t),r=Number.isInteger(e)?e:0;for(let s=0;s<t;s+=1){const o=((r+s)%t+t)%t;if(i[o]>0)return o}return-1}function TS(n,t,e){if(!Number.isFinite(n)||!Array.isArray(t)||t.length===0||!e)return n;const i=1e-5;let r=null;for(const s of t){if(!Number.isFinite(s))continue;const a=((-s-n)%Tt+Tt)%Tt;if(a<=i)continue;const l=e>0?a-Tt:a;(r===null||(e>0?l>r:l<r))&&(r=l)}return r===null?n:n+r}function AS(n,t){if(!Number.isFinite(n)||!Array.isArray(t))return n;let e=n,i=1/0;for(const r of t){if(!Number.isFinite(r))continue;let o=((-r-n)%Tt+Tt)%Tt;o>Math.PI&&(o-=Tt),Math.abs(o)<i&&(i=Math.abs(o),e=n+o)}return e}function CS(n,t,e){const i=[];if(Array.isArray(n))for(const s of n)Number.isFinite(s)&&i.push(s);const r=t instanceof Set?t:new Set(t||[]);if(Number.isInteger(e)&&e>0)for(let s=0;s<e;s+=1)r.has(s)||i.push(s/e*Tt);return i}const RS=.72,PS=4,of=2.2,LS=.6;function af(n,t){return Math.hypot(n.x-t.x,n.y-t.y)}class IS{constructor(t,{theme:e="silver",onStationChange:i,onPhotoClick:r,onPhotoMove:s,onZoomChange:o}={}){this.container=t,this.onStationChange=i||(()=>{}),this.onPhotoClick=r||(()=>{}),this.onPhotoMove=s||(()=>{}),this.onZoomChange=o||(()=>{}),this.stationCount=8,this.stationIndex=0,this.targetRotation=0,this.currentRotation=0,this.receivingUntil=0,this.receivingPhotoId=null,this.targetScale=1,this.currentScale=1,this.panTargetY=0,this.currentPanY=0,this.baseWorldHeight=11.6,this.rotationDirty=!1,this.lastRotationInput=0,this.inputEnabled=!1,this.width=1,this.height=1,this.pixelRatio=1,this.quality=0,this.treeShowActive=!1,this.treeTheme=e==="classic"?"classic":"silver",this._treeCache=new Map,this._lastDrawAt=0,this.time=0,this.reducedMotion=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1,this.pointers=new Map,this.drag=null,this.pinch=null,this.raycaster=new dg,this.pointerNdc=new ot,this._pickPosition=new U,this._pickNormal=new U,this._pickToCamera=new U,this._pickProjected=new U,this._pickQuaternion=new qr,this.renderer=new JM({antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor("#030613",1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Lf,this.renderer.toneMapping=Nc,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Ie,this.renderer.domElement.id="scene-canvas",this.renderer.domElement.setAttribute("aria-label","星夜圣诞树三维场景"),this.renderer.domElement.setAttribute("role","img"),this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new m0,this.scene.fog=new Yc("#030816",.012),this.camera=new an(40,1,.1,300),this.cameraTarget=new U(0,4.55,0),this.baseCameraPosition=new U(0,5.35,15),this.baseCameraTargetY=4.55,this.camera.position.copy(this.baseCameraPosition),this.camera.lookAt(this.cameraTarget),this.hemisphereLight=new ag("#93b9ff","#1a1630",.5),this.scene.add(this.hemisphereLight);const a=new hg("#b9d1ff",1.32);this.keyLight=a,a.position.set(-8,17,11),a.target.position.set(0,3.2,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.left=-9,a.shadow.camera.right=9,a.shadow.camera.top=11,a.shadow.camera.bottom=-4,a.shadow.camera.near=1,a.shadow.camera.far=45,a.shadow.bias=-5e-4,a.shadow.normalBias=.025,this.scene.add(a),this.scene.add(a.target),this.environment=SS(this.scene);const l=my(1024,512),c=new hc(this.renderer);this.scene.environment=c.fromEquirectangular(l).texture,this.scene.environmentIntensity=.72,c.dispose(),l.dispose();const h=uy(512);h.wrapS=ri,h.wrapT=ri,h.repeat.set(9,9),h.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const u=fy(512);u.wrapS=ri,u.wrapT=ri,u.repeat.set(9,9),u.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const f=new Hn({color:"#eef4ff",map:h,normalMap:u,normalScale:new ot(.22,.22),roughness:.86,metalness:0}),d=new Jt(new fa(95,72),f);d.rotation.x=-Math.PI/2,d.position.y=0,d.receiveShadow=!0,this.scene.add(d);const g=u.clone();g.needsUpdate=!0,g.repeat.set(2,1);const v=new Hn({color:"#d3e0f5",normalMap:g,normalScale:new ot(.18,.18),roughness:.86,metalness:0}),m=new Si(1,24,14),p=[{position:[-5.2,-.02,.4],scale:[1.9,.26,1],rotation:.3},{position:[5.3,-.02,-.2],scale:[1.7,.22,1.05],rotation:-.2},{position:[-4.5,-.02,3.14],scale:[1.05,.16,.7],rotation:.6},{position:[4.4,-.02,2.9],scale:[1.15,.18,.68],rotation:-.4},{position:[.3,-.02,-3.7],scale:[2.4,.32,1],rotation:.1}];this.snowDrifts=[];for(const L of p){const E=new Jt(m,v);E.position.set(...L.position),E.scale.set(...L.scale),E.rotation.y=L.rotation,E.receiveShadow=!0,E.castShadow=!1,this.scene.add(E),this.snowDrifts.push(E)}const b=new qe({map:qu(512),color:"#ffd29a",transparent:!0,opacity:.15,blending:ne,depthWrite:!1,depthTest:!0,fog:!1}),w=new Jt(new Be(18,18),b);w.rotation.x=-Math.PI/2,w.position.y=.025,w.renderOrder=1,this.scene.add(w);const M=new qe({map:qu(512),color:"#97b9ff",transparent:!0,opacity:.085,blending:ne,depthWrite:!1,depthTest:!0,fog:!1}),P=new Jt(new Be(17,12),M);P.rotation.x=-Math.PI/2,P.position.set(4.4,.027,-.6),P.renderOrder=1,this.scene.add(P),this.tree=this._createTree(this.treeTheme),this.scene.add(this.tree.root),this.holidayLife=bS(this.scene),this.ornaments=new Qy({parent:this.tree.rotationGroup,renderer:this.renderer}),this.meteorFX=new hS({scene:this.scene,camera:this.camera,getTarget:L=>this.getPhotoStarWorldPosition(L),onImpact:L=>this.ornaments.release(L)}),this.placementSurface=this._buildPlacementSurface();const C=new yn(1,1,{type:kn,samples:4});this.composer=new ny(this.renderer,C),this.composer.addPass(new iy(this.scene,this.camera)),this.bloomPass=new Gr(new ot(1,1),.5,.64,.82),this.composer.addPass(this.bloomPass),this.composer.addPass(new sy),this._onPointerDown=this.handlePointerDown.bind(this),this._onPointerMove=this.handlePointerMove.bind(this),this._onPointerUp=this.handlePointerUp.bind(this),this._onPointerCancel=this.handlePointerCancel.bind(this),this._onWheel=this.handleWheel.bind(this),this._onResize=this.resize.bind(this);const I=this.renderer.domElement;I.addEventListener("pointerdown",this._onPointerDown),I.addEventListener("pointermove",this._onPointerMove),I.addEventListener("pointerup",this._onPointerUp),I.addEventListener("pointercancel",this._onPointerCancel),I.addEventListener("contextmenu",L=>L.preventDefault()),I.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("resize",this._onResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.resize(),this._syncStation(!0)}applyPhotos(t,e){this.stationCount=Math.max(1,e),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex),this._syncStation(!0)}movePhotoCard(t){this.ornaments.setCardPlacement(t,this.stationCount)}syncPhotoCards(t,e){this.stationCount=Math.max(1,e),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex)}getStationIndex(){const t=Tt/this.stationCount;return Vn(Math.round(-this.targetRotation/t),this.stationCount)}_syncStation(t=!1){const e=this.getStationIndex();(t||e!==this.stationIndex)&&(this.stationIndex=e,this.ornaments.setActiveStation(e),this.onStationChange(e,this.stationCount))}goToStation(t,{immediate:e=!1}={}){this._cancelReceiving();const i=Vn(Math.round(t),this.stationCount),r=Tt/this.stationCount,s=-i*r,o=s+Tt*Math.round((this.currentRotation-s)/Tt);this.targetRotation=o,e&&(this.currentRotation=o),this.rotationDirty=!1,this._syncStation(!0)}stepStation(t){this.goToStation(this.getStationIndex()+t)}getPhotoAngles(){const t=[];for(const e of this.ornaments.cards.values()){if(e.hold||e.targetReveal<=.5)continue;const i=e.target?.angle;Number.isFinite(i)&&t.push(i)}return t}getRotationStops(){const t=new Set;for(const e of this.ornaments.cards.values())Number.isInteger(e.station)&&t.add(e.station);return CS(this.getPhotoAngles(),t,this.stationCount)}_photoAtRotation(t){let e=null,i=1e-5;for(const r of this.ornaments.cards.values()){if(r.hold||r.targetReveal<=.5)continue;const s=r.target?.angle;if(!Number.isFinite(s))continue;let o=((-s-t)%Tt+Tt)%Tt;o>Math.PI&&(o-=Tt),Math.abs(o)<i&&(i=Math.abs(o),e=r)}return e}_activatePhotoAtRotation(t){const e=this._photoAtRotation(t);if(!e){this._syncStation(!0);return}this.stationIndex=e.station,this.ornaments.setActiveStation(e.station),this.onStationChange(e.station,this.stationCount)}stepPhoto(t){this._cancelReceiving();const e=this.getRotationStops();if(e.length===0)return!1;const i=TS(this.targetRotation,e,t);return!Number.isFinite(i)||Math.abs(i-this.targetRotation)<1e-7?!1:(this.targetRotation=i,this.rotationDirty=!1,this.lastRotationInput=performance.now(),this._activatePhotoAtRotation(i),!0)}snapToNearestStop(){this._cancelReceiving();const t=this.getRotationStops();if(t.length===0){this.goToStation(this.getStationIndex());return}this.targetRotation=AS(this.targetRotation,t),this.rotationDirty=!1,this._activatePhotoAtRotation(this.targetRotation)}rotateBy(t){!Number.isFinite(t)||t===0||(this._cancelReceiving(),this.targetRotation+=t,this.rotationDirty=!1,this._syncStation())}beginReceiveRotation(t,{duration:e=1.9}={}){const r=this.ornaments.getCardForPhoto(t)?.target?.angle;if(!Number.isFinite(r))return!1;const s=-r,o=s+Tt*Math.round((this.currentRotation-s)/Tt);return this.targetRotation=o,this.rotationDirty=!1,this.receivingPhotoId=t,this.receivingUntil=performance.now()+e*1e3,this.reducedMotion&&(this.currentRotation=o,this.receivingUntil=0),this._activatePhotoAtRotation(o),!0}_cancelReceiving(){this.receivingUntil=0,this.receivingPhotoId=null}getPhotoStarWorldPosition(t){const e=this.ornaments.getCardForPhoto(t);return e?(this._photoTarget||(this._photoTarget=new U),e.mesh.getWorldPosition(this._photoTarget),this._photoTarget):null}_buildPlacementSurface(){const t=Sn.worldSize/2+.24,e=[];for(let o=1.55;o<=7.401;o+=.1){const a=Math.max(.16,tn(o)+t);e.push(new ot(a,o))}const i=new Qc(e,72),r=new qe({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1,side:Xe}),s=new Jt(i,r);return s.name="photo-placement-surface",s.position.y=this.tree.root.position.y,s.renderOrder=-1,this.scene.add(s),s}placementAt(t,e){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((e-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.raycaster.intersectObject(this.placementSurface,!1);if(r.length===0)return null;const s=r[0].point,o=this.tree.root;let a=Math.atan2(s.x-o.position.x,s.z-o.position.z)-this.currentRotation;a=Vn(a,Tt);const l=s.y-o.position.y;return{angle:a,y:l}}pickCenteredPhoto({currentId:t=null,hysteresis:e=.75,facingMin:i=.3}={}){const r=[];for(const o of this.ornaments.cards.values())o.hold||!o.group.visible||o.reveal<.35||(o.mesh.updateWorldMatrix(!0,!1),o.mesh.getWorldPosition(this._pickPosition),o.mesh.getWorldQuaternion(this._pickQuaternion),this._pickNormal.set(0,0,1).applyQuaternion(this._pickQuaternion),this._pickToCamera.copy(this.camera.position).sub(this._pickPosition).normalize(),!(this._pickNormal.dot(this._pickToCamera)<i)&&(this._pickProjected.copy(this._pickPosition).project(this.camera),!(this._pickProjected.z<-1||this._pickProjected.z>1)&&(Math.abs(this._pickProjected.x)>.92||Math.abs(this._pickProjected.y)>.9||r.push({id:o.photoId,distanceSq:this._pickProjected.x**2+this._pickProjected.y**2}))));if(r.length===0)return null;r.sort((o,a)=>o.distanceSq-a.distanceSq);const s=r[0];if(t&&s.id!==t){const o=r.find(a=>a.id===t);if(o&&s.distanceSq>o.distanceSq*e)return t}return s.id}setSelectedPhoto(t){this.ornaments.setSelectedPhoto(t)}launchPhotoMeteors(t,{startDelay:e=.35,stagger:i=.22,side:r=-1}={}){if(typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const s=[...new Set(t)].filter(o=>this.ornaments.getCardForPhoto(o));s.forEach(o=>this.ornaments.hold(o)),s.forEach((o,a)=>{this.meteorFX.launch({photoId:o,delay:e+a*i,side:r>=0?1:-1})})}setScaleTarget(t){const e=ie(t,RS,PS);Math.abs(e-this.targetScale)<5e-4||(this.targetScale=e,this.onZoomChange(this.targetScale))}zoomBy(t){!Number.isFinite(t)||t<=0||this.setScaleTarget(this.targetScale*t)}resetZoom(){this.setScaleTarget(1),this.panTargetY=0}_visibleWorldHeight(){return this.baseWorldHeight/Math.max(.5,this.currentScale)}panByWorld(t){Number.isFinite(t)&&(this.panTargetY=ie(this.panTargetY+t,-of,of))}panByNormalized(t,e=LS){Number.isFinite(t)&&this.panByWorld(t*this._visibleWorldHeight()*e)}panByPixels(t){!Number.isFinite(t)||this.height<=0||this.panByWorld(t/this.height*this._visibleWorldHeight())}_applyZoomCamera(){const t=Math.max(.01,this.currentScale),e=this.cameraTarget,i=this.baseCameraPosition;this.camera.position.set(e.x+(i.x-e.x)/t,e.y+(i.y-e.y)/t,e.z+(i.z-e.z)/t),this.camera.lookAt(e)}_applyAmbientCamera(t){if(this.reducedMotion||this.treeShowActive)return;const e=this.cameraTarget,i=Math.sin(t*.042)*.026,r=this.camera.position.x-e.x,s=this.camera.position.z-e.z,o=Math.cos(i),a=Math.sin(i);this.camera.position.x=e.x+r*o-s*a,this.camera.position.z=e.z+r*a+s*o,this.camera.position.y+=Math.sin(t*.034+.8)*.06,this.camera.lookAt(e)}_activePhotoFocusY(){let t=1/0,e=-1/0;for(const i of this.ornaments.cards.values()){if(i.station!==this.stationIndex)continue;const r=i.target?.y??i.current.y;r<t&&(t=r),r>e&&(e=r)}return Number.isFinite(t)?(t+e)/2:this.baseCameraTargetY}setInputEnabled(t){this.inputEnabled=!!t,this.inputEnabled||(this.pointers.clear(),this.drag=null,this.pinch=null),this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"}pickPhotoAt(t,e){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((e-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.ornaments.getInteractiveMeshes();if(r.length===0)return null;const s=this.raycaster.intersectObjects(r,!1);return s.length>0?s[0].object.userData.photoId:null}handlePointerDown(t){if(this.inputEnabled&&!(t.pointerType==="mouse"&&t.button!==0)){if(this.renderer.domElement.setPointerCapture?.(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1){const e=this.pickPhotoAt(t.clientX,t.clientY);this.drag={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,distance:0,rotated:!1,axis:null,photoId:e,photoMoved:!1,photoPlacement:null},this.pinch=null,this.renderer.domElement.style.cursor="grabbing"}else if(this.pointers.size===2){this._finishPhotoDrag(this.drag),this.drag=null;const[e,i]=[...this.pointers.values()];this.pinch={startDistance:af(e,i),startScale:this.targetScale}}else this.drag=null,this.pinch=null;t.preventDefault()}}handlePointerMove(t){const e=this.pointers.get(t.pointerId);if(!e){if(!this.inputEnabled)return;if(t.pointerType==="mouse"){const i=this.pickPhotoAt(t.clientX,t.clientY);this.renderer.domElement.style.cursor=i?"pointer":"grab"}return}if(e.x=t.clientX,e.y=t.clientY,this.pointers.size===2&&this.pinch){const[i,r]=[...this.pointers.values()],s=af(i,r);this.pinch.startDistance>0&&this.setScaleTarget(this.pinch.startScale*(s/this.pinch.startDistance));return}if(this.pointers.size===1&&this.drag&&this.drag.pointerId===t.pointerId){const i=t.clientX-this.drag.lastX,r=t.clientY-this.drag.lastY;this.drag.lastX=t.clientX,this.drag.lastY=t.clientY;const s=t.clientX-this.drag.startX,o=t.clientY-this.drag.startY;if(this.drag.distance=Math.hypot(s,o),this.drag.photoId){if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis="photo",this.drag.rotated=!0,this.drag.photoMoved=!0}const a=this.placementAt(t.clientX,t.clientY);a&&(this.drag.photoPlacement=a,this.onPhotoMove(this.drag.photoId,a,!1));return}if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis=Math.abs(s)>=Math.abs(o)?"rotate":"pan",this.drag.rotated=!0}this.drag.axis==="rotate"?this.rotateBy(i*.0068):this.panByPixels(r)}}_finishPhotoDrag(t){t&&t.photoId&&t.photoMoved&&t.photoPlacement&&this.onPhotoMove(t.photoId,t.photoPlacement,!0)}handlePointerUp(t){if(!this.pointers.has(t.pointerId))return;const e=this.drag;if(this.pointers.delete(t.pointerId),this.renderer.domElement.releasePointerCapture?.(t.pointerId),this.pointers.size===0){this._finishPhotoDrag(e),this.drag=null,this.pinch=null;const i=this.renderer.domElement;if(e&&e.pointerId===t.pointerId&&!e.rotated&&e.distance<6&&this.inputEnabled){const r=this.pickPhotoAt(t.clientX,t.clientY);r&&this.onPhotoClick(r)}i.style.cursor=this.inputEnabled?"grab":"default"}else this.drag=null,this.pinch=null}handlePointerCancel(t){this.pointers.has(t.pointerId)&&(this._finishPhotoDrag(this.drag),this.pointers.delete(t.pointerId),this.drag=null,this.pinch=null,this.pointers.size===0&&(this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"))}handleWheel(t){this.inputEnabled&&(t.preventDefault(),this.zoomBy(Math.exp(-t.deltaY*9e-4)))}update(t,e,i){const r=ie(t,0,.05);this.time=e;const s=i<this.receivingUntil;this.currentRotation=bd(this.currentRotation,this.targetRotation,s?2.9:28,r),this.tree.rotationGroup.rotation.y=this.currentRotation,this.currentScale=_n(this.currentScale,this.targetScale,14,r),this.currentPanY=_n(this.currentPanY,this.panTargetY,12,r),this.cameraTarget.set(0,this.baseCameraTargetY+this.currentPanY,0),this._applyZoomCamera(),this._applyAmbientCamera(e),this.tree.update(r,e,this.camera),this.treeShowActive&&this.tree.showComplete&&this.setTreeShowActive(!1),this.treeShowActive&&this.ornaments.setTreeShowProgress?.(this.tree.getGrowProgress?.()??1),this.ornaments.update(r,e),this.meteorFX.update(r),this.environment.update(r,e)}_targetPixelRatio(){const e=this.width/Math.max(1,this.height)<.9?[1.25,1,.8,.65]:[1.5,1,.8,.65];return Math.max(.5,Math.min(window.devicePixelRatio||1,e[this.quality]??1.5))}_applyRenderSize(){this.pixelRatio=this._targetPixelRatio(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.environment.setViewport(this.height,this.camera.fov,this.pixelRatio),this.tree.setViewport(this.height,this.camera.fov,this.pixelRatio)}setQuality(t){const e=ie(Math.round(t),0,3);if(e===this.quality)return this.quality;this.quality=e;const i=e===0;return this.renderer.shadowMap.enabled=i,this.keyLight&&(this.keyLight.castShadow=i),this.environment.setQuality?.(e),this.tree.setQuality?.(e),this.width>0&&this.height>0&&this._applyRenderSize(),this.quality}setTreeShowActive(t){this.treeShowActive=!!t,this.ornaments.group.visible=!0,this.ornaments.setTreeShowProgress?.(this.treeShowActive?this.tree.getGrowProgress?.()??0:1);for(const e of this.holidayLife?.reindeer||[])e.visible=!this.treeShowActive;for(const e of this.snowDrifts||[])e.visible=!this.treeShowActive;this.tree.setShowActive?.(this.treeShowActive)}startTreeShow(){this.tree.startShow?.(),this.setTreeShowActive(!0)}finishTreeShow(){this.tree.finishShow?.(),this.setTreeShowActive(!1)}getTreeShowProgress(){return this.tree.getShowProgress?.()??1}getTreeGrowProgress(){return this.tree.getGrowProgress?.()??1}_createTree(t){if(this._treeCache.has(t))return this._treeCache.get(t);const e=t==="classic"?new Cy:new Fy;return this._treeCache.set(t,e),e}setTreeTheme(t){const e=t==="classic"?"classic":"silver";if(e===this.treeTheme)return!1;const i=this.tree,r=this._createTree(e);return r.root.position.y=i.root.position.y,r.rotationGroup.rotation.y=this.currentRotation,this.ornaments?.group&&(this.ornaments.group.removeFromParent(),r.rotationGroup.add(this.ornaments.group)),this.scene.remove(i.root),this.scene.add(r.root),this.tree=r,this.treeTheme=e,r.finishShow?.(),this.setTreeShowActive(!1),r.setViewport?.(this.height,this.camera.fov,this.pixelRatio),r.setQuality?.(this.quality),!0}getTreeTheme(){return this.treeTheme}render(t=performance.now()){this.quality>=3&&t-this._lastDrawAt<30||(this._lastDrawAt=t,this.quality>=2?(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)):this.composer.render())}resize(){const t=Math.max(1,this.container.clientWidth||window.innerWidth),e=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&e===this.height&&this.pixelRatio===this._targetPixelRatio())return;this.width=t,this.height=e;const i=t/e,r=i<.9?46:40,s=Math.tan(ca.degToRad(r)/2),o=i<.9?11.8:11.6,a=i<.9?9.2:9.8,l=o/(2*s),c=a/(2*s*Math.max(.3,i)),h=Math.max(l,c);this.baseWorldHeight=2*h*s,this.camera.fov=r,this.camera.aspect=i,this.baseCameraPosition.set(0,i<.9?5.9:5.35,h),this.baseCameraTargetY=i<.9?4.6:4.55,this.cameraTarget.set(0,this.baseCameraTargetY,0),this._applyZoomCamera(),this.camera.updateProjectionMatrix(),this._applyRenderSize()}}const Od=Object.freeze({rotateSensitivity:6,zoomRate:1.3,deadZoneX:.001,deadZoneY:.001,cursorSmoothing:.93,pointerJumpThreshold:.24,homeBand:.012,resetTravel:.02,resetRearm:.12,gestureRest:.16,poseDwell:.12,horizontalTiltEnter:.4,horizontalTiltExit:.55,fingerOpen:1.15,fingerFold:.95,okPinchEnter:.22,okIndexMax:1.2,okOtherFingerEnter:1.15,okHold:.15,waveAmplitude:.035,waveReversals:1,waveWindow:1.4,motionWindow:.14,motionTravelX:.018,motionTravelY:.018}),DS=[[6,8],[10,12],[14,16],[18,20]];function ii(n,t){return Math.hypot(n.x-t.x,n.y-t.y)}function Ir(n){return n&&Number.isFinite(n.x)&&Number.isFinite(n.y)}function lf(n){return{hasHand:!1,mode:"idle",rotate:0,pan:0,zoom:1,openness:0,pointerActive:!1,resetting:!1,paused:!1,oneFinger:!1,twoFinger:!1,ok:!1,okTriggered:!1,okHeld:0,waveTriggered:!1,hadHand:n}}function US(n){if(!Array.isArray(n)||n.length<21)return null;const t=n[0];if(!Ir(t))return null;let e=0,i=0;for(const[r,s]of DS){const o=n[r],a=n[s];if(!Ir(o)||!Ir(a))return null;const l=ii(t,o);l<1e-4||(e+=ii(t,a)/l,i+=1)}return i===0?null:e/i}function FS(n){if(!Array.isArray(n)||n.length<21)return null;const t=n[0],e=n[6],i=n[8];if(!Ir(t)||!Ir(e)||!Ir(i))return null;const r=ii(t,e);return r<1e-4?null:ii(t,i)/r}class NS{constructor(t={}){this.options={...Od,...t},this.reset()}reset(){this.tracking=!1,this.cursorX=0,this.cursorY=0,this.lastX=0,this.lastY=0,this.okHoldSeconds=0,this.okLatched=!1,this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1,this.handHorizontal=!1,this.stillSeconds=0,this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,this.motionClock=0,this.motionHistory=[],this.intentX=!1,this.intentY=!1,this.zoomStillSeconds=0,this.zoomPoseType=0,this.sourceType=0}update(t,e=1/30){if(!Array.isArray(t)||t.length<21){const j=this.tracking;return this.reset(),lf(j)}const i=US(t),r=FS(t);if(i===null||r===null){const j=this.tracking;return this.reset(),lf(j)}const s=Math.max(1/240,Math.min(.12,e));this.motionClock+=s;const o=t[0],a=ii(o,t[9]),l=a>1e-4?ii(t[4],t[8])/a:1/0,c=[[10,12],[14,16],[18,20]].map(([j,gt])=>ii(o,t[j])>1e-4?ii(o,t[gt])/ii(o,t[j]):0),h=c.filter(j=>j>this.options.okOtherFingerEnter).length,u=l<this.options.okPinchEnter&&r<this.options.okIndexMax&&h>=2;this.okHoldSeconds=u?this.okHoldSeconds+s:0,u||(this.okLatched=!1);const f=u&&this.okHoldSeconds>=this.options.okHold&&!this.okLatched;f&&(this.okLatched=!0);const d=r>this.options.fingerOpen,g=c[0]>this.options.fingerOpen,v=c[0]<this.options.fingerFold,m=c[1]<this.options.fingerFold,p=c[2]<this.options.fingerFold,b=d&&v&&m&&p,w=d&&g&&m&&p,M=r<this.options.fingerFold&&v&&m&&p,P=b?1:M?2:0;this.handHorizontal=!1;const C=t[8],I=1-(C.x+t[12].x)/2,L=[o,t[5],t[9],t[13],t[17]],E=L.reduce((j,gt)=>j+gt.y,0)/L.length,x=1-C.x,D=E,F=this._updateWave(I,w&&!u,s);if(!this.tracking)return this.tracking=!0,this.cursorX=x,this.cursorY=D,this.lastX=x,this.lastY=D,this.motionHistory=[{t:this.motionClock,x,y:D}],this.zoomPoseType=P,this._result({mode:u?"ok":"idle",openness:i,okNow:u,okTriggered:f,oneFinger:b,twoFinger:w,waveTriggered:F});const B=this.options.cursorSmoothing;this.cursorX+=(x-this.cursorX)*B,this.cursorY+=(D-this.cursorY)*B;const H=this.cursorX-this.lastX,O=this.cursorY-this.lastY,W=Math.abs(H)>this.options.deadZoneX,Y=Math.abs(O)>this.options.deadZoneY,k=W||Y,et=Math.abs(H)>this.options.pointerJumpThreshold||Math.abs(O)>this.options.pointerJumpThreshold;this.motionHistory.push({t:this.motionClock,x:this.cursorX,y:this.cursorY});const st=this.motionClock-this.options.motionWindow;for(;this.motionHistory.length>1&&this.motionHistory[0].t<st;)this.motionHistory.shift();const ct=this.motionHistory[0];this.intentX=Math.abs(this.cursorX-ct.x)>=this.options.motionTravelX,this.intentY=Math.abs(this.cursorY-ct.y)>=this.options.motionTravelY;let xt="idle",mt=0,Ft=0,Rt=1;const K=this.intentX||this.intentY||this.xEngaged||this.yEngaged;if(u)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(et)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(k){this.stillSeconds=0;const j=W&&(this.xEngaged||this.intentX),gt=Y&&(this.yEngaged||this.intentY);this.xEngaged=j,this.yEngaged=gt,j&&(mt=H*this.options.rotateSensitivity),gt&&(Ft=O-Math.sign(O)*this.options.deadZoneY),j&&gt?xt="navigate":j?xt="rotate":gt&&(xt="pan")}else this.stillSeconds+=s,this.rotateReturning&&this.stillSeconds>=this.options.resetRearm&&this._clearRotationSegment(),this.stillSeconds>=this.options.gestureRest&&(this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1);return P===0||P!==this.zoomPoseType||this.handHorizontal||u||et||K?this.zoomStillSeconds=0:(this.zoomStillSeconds+=s,this.zoomStillSeconds>=this.options.poseDwell&&(P===1?(Rt=Math.exp(this.options.zoomRate*s),xt="zoom-in"):(Rt=Math.exp(-this.options.zoomRate*s),xt="zoom-out"))),this.zoomPoseType=P,this.lastX=this.cursorX,this.lastY=this.cursorY,u&&(xt="ok",mt=0,Ft=0,Rt=1,this._resetMotion(),this.stillSeconds=0,this.zoomStillSeconds=0),this._result({mode:xt,rotate:mt,pan:Ft,zoom:Rt,openness:i,okNow:u,okTriggered:f,oneFinger:b,twoFinger:w,waveTriggered:F})}_updateWave(t,e,i){if(!e)return this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,!1;this.waveDirection!==0&&(this.waveElapsed+=i,this.waveElapsed>this.options.waveWindow&&(this.waveDirection=0,this.waveExtreme=t,this.waveReversals=0,this.waveElapsed=0)),this.waveExtreme===null&&(this.waveExtreme=t),this.waveDirection===0?(this.waveElapsed=0,t-this.waveExtreme>=this.options.waveAmplitude?(this.waveDirection=1,this.waveExtreme=t):this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t)):this.waveDirection===1?t>this.waveExtreme?this.waveExtreme=t:this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t,this.waveReversals+=1):t<this.waveExtreme?this.waveExtreme=t:t-this.waveExtreme>=this.options.waveAmplitude&&(this.waveDirection=1,this.waveExtreme=t,this.waveReversals+=1);const r=this.waveReversals>=this.options.waveReversals&&!this.waveLatched;return r&&(this.waveLatched=!0),this.waveTriggered=r,r}_rotateFromHorizontal(){if(this.rotateReturning)return this.lastSwipeOffset=this.swipeHomeX===null?0:this.cursorX-this.swipeHomeX,0;this.swipeHomeX===null&&(this.swipeHomeX=this.lastX,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0);const t=this.cursorX-this.swipeHomeX;let e=0;if(this.swipeDirection===0)Math.abs(t)>this.options.homeBand&&(this.swipeDirection=Math.sign(t),this.swipeExtreme=Math.abs(t),e=t*this.options.rotateSensitivity);else{const i=t*this.swipeDirection;i>this.swipeExtreme?(e=(i-this.swipeExtreme)*this.options.rotateSensitivity*this.swipeDirection,this.swipeExtreme=i):(this.swipeExtreme-i>=this.options.resetTravel||Math.abs(t)<=this.options.homeBand)&&(this.rotateReturning=!0)}return this.lastSwipeOffset=t,e}_clearRotationSegment(){this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1}_resetMotion(){this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this._clearRotationSegment()}_result({mode:t,rotate:e=0,pan:i=0,zoom:r=1,openness:s,okNow:o,okTriggered:a,oneFinger:l,twoFinger:c,waveTriggered:h=!1}){return{hasHand:!0,mode:t,rotate:e,pan:i,zoom:r,openness:s,pointerActive:!0,resetting:this.rotateReturning,paused:this.handHorizontal&&t==="idle",oneFinger:!!l,twoFinger:!!c,ok:o,okTriggered:a,okHeld:this.okHoldSeconds,waveTriggered:!!h,hadHand:!1}}}const Bo=30,ps=55,OS=15e3,cf=24e3,hf=320,uf=240,BS=90,zS=6,kS=2500;function Dn(n,t){const e=new Error(n);return e.code=t,e}function GS(n,t,e,i){let r;const s=new Promise((o,a)=>{r=window.setTimeout(()=>a(Dn(e,i)),t)});return Promise.race([n,s]).finally(()=>window.clearTimeout(r))}function Bd(n){if(!n)return"摄像头暂时无法使用，请稍后再试。";if(n.code==="gesture-model")return"手势模型没有加载成功。请确认网络能访问本站，刷新页面后再试，或先用下方按钮和拖动操作。";if(n.code==="gesture-model-timeout")return"手势模型加载超时了。第一次打开要下载约 18 MB 的模型和识别引擎；请检查网络，刷新或再点一次「开启手势」，也可以先用按钮和拖动。";if(n.code==="camera-unsupported")return"这个浏览器不支持调用摄像头，请换用较新的 Edge、Chrome、Firefox 或 Safari。";if(n.code==="camera-play-timeout")return"摄像头已经授权，但画面没有开始播放。请关掉其他占用摄像头的程序后再试一次。";switch(n.name){case"NotAllowedError":case"PermissionDeniedError":case"SecurityError":return"摄像头权限没有开启。请点击浏览器地址栏左侧的摄像头/锁图标，把摄像头设为「允许」，然后刷新页面再试。";case"NotFoundError":case"DevicesNotFoundError":return"没有找到可用的摄像头。请确认摄像头已连接，或在系统设置中启用它。";case"NotReadableError":case"TrackStartError":return"摄像头正被其他程序占用，关掉它后再试一次。";case"OverconstrainedError":return"摄像头不支持当前分辨率，换一个摄像头试试。";case"NotSupportedError":return"当前浏览器或打开方式不支持摄像头接口。请用 HTTPS 地址在较新的 Edge、Chrome 或 Safari 中打开。";case"AbortError":return"摄像头启动被中断了，再试一次。";default:return"摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。"}}class HS{constructor({video:t,canvas:e,onFrame:i,onPhase:r,onVideoSize:s,onError:o}){this.video=t,this.canvas=e,this.onFrame=i||(()=>{}),this.onPhase=r||(()=>{}),this.onVideoSize=s||(()=>{}),this.onError=o||(()=>{}),this.onStatus=null,this.mapper=new NS,this.running=!1,this.starting=!1,this.phase="idle",this.stream=null,this.worker=null,this.workerReady=!1,this.workerDelegate=null,this.workerInitPromise=null,this.workerStatus="",this.recovering=!1,this.startPromise=null,this.session=0,this.frameSeq=0,this.inFlight=null,this.lastDetectAt=0,this.lastInferenceMs=0,this.detectIntervalMs=Bo,this.lastVideoTime=-1,this.lastMapAt=0,this.slowGpuFrames=0,this.lastRecoveryAt=0,this.delegate=null,this.previewEnabled=!0,this.videoWidth=0,this.videoHeight=0,this.captureCanvas=document.createElement("canvas"),this.captureCanvas.width=hf,this.captureCanvas.height=uf,this.captureCtx=this.captureCanvas.getContext("2d"),this._onVideoMetadata=this.handleVideoMetadata.bind(this),this.video.addEventListener("loadedmetadata",this._onVideoMetadata)}get active(){return this.running}handleVideoMetadata(){const t=this.video.videoWidth||640,e=this.video.videoHeight||480;t===this.videoWidth&&e===this.videoHeight||(this.videoWidth=t,this.videoHeight=e,this.canvas.width=t,this.canvas.height=e,this.onVideoSize(t,e))}_disposeWorker(){if(this.worker){this.worker.onmessage=null,this.worker.onerror=null;try{this.worker.terminate()}catch{}}this.worker=null,this.workerReady=!1,this.workerDelegate=null,this.delegate=null,this.workerStatus="",this.inFlight=null}_spawnWorker(t,e){this._disposeWorker();let i;try{i=new Worker(new URL(""+new URL("gesture-worker-DlPZqmRz.js",import.meta.url).href,import.meta.url))}catch(r){return Promise.reject(Dn(r?.message||"gesture worker failed","gesture-model"))}return this.worker=i,new Promise((r,s)=>{let o=!1;const a=window.setTimeout(()=>{o||this.worker!==i||(o=!0,s(Dn("gesture model startup timeout","gesture-model-timeout")))},e),l=c=>{o||this.worker!==i||(o=!0,window.clearTimeout(a),c?s(c):r())};i.onmessage=c=>{if(this.worker!==i)return;const h=c.data||{};h.type==="ready"?(this.workerReady=!0,this.workerDelegate=h.delegate,this.delegate=h.delegate,this.workerStatus="",l()):h.type==="init-error"?l(Dn(h.error||"gesture model init failed","gesture-model")):h.type==="status"?(this.workerStatus=h.message||"",this.onStatus?.(this.workerStatus,h.stage)):h.type==="result"?this._handleResult(h):h.type==="frame-error"&&this._handleFrameError(h)},i.onerror=c=>{l(Dn(c?.message||"gesture worker script failed","gesture-model"))},i.onmessageerror=()=>{l(Dn("gesture worker message failed","gesture-model"))},i.postMessage({type:"init",baseUri:new URL("./",document.baseURI).href,forceCpu:!!t})})}ensureWorker({forceCpu:t=!1}={}){if(this.worker&&this.workerReady&&(!t||this.workerDelegate==="CPU"))return Promise.resolve();if(this.workerInitPromise&&!t)return this.workerInitPromise;const e=(async()=>{try{await this._spawnWorker(t,t?cf:OS)}catch(r){if(this._disposeWorker(),t)throw r;this.onStatus?.("正在切换兼容模式（CPU）…","cpu"),await this._spawnWorker(!0,cf)}})();this.workerInitPromise=e;const i=()=>{this.workerInitPromise===e&&(this.workerInitPromise=null)};return e.then(i,i),e}prewarm(){if(this.running||this.starting||this.workerReady)return;const t=navigator.connection;t&&(t.saveData||/(^|-)2g$/.test(t.effectiveType||""))||this.ensureWorker().catch(()=>{})}_handleResult(t){const e=this.inFlight;if(!e||e.seq!==t.seq||(this.inFlight=null,!this.running))return;const i=Number.isFinite(t.inferenceMs)?t.inferenceMs:0;this.lastInferenceMs=i;const r=this.workerDelegate==="CPU",s=r?ps:Bo,o=Math.max(s,i*(r?1.7:1.25));this.detectIntervalMs=Math.min(180,Math.max(s,o)),!r&&i>BS?(this.slowGpuFrames+=1,this.slowGpuFrames>=zS&&(this.slowGpuFrames=0,this._switchToCpu("gpu-slow"))):r||(this.slowGpuFrames=0);const a=performance.now(),l=this.lastMapAt?Math.min(.12,(a-this.lastMapAt)/1e3):1/30;this.lastMapAt=a;const c=this.mapper.update(t.landmarks||null,l);this.onFrame(c,{worker:!0,delegate:this.workerDelegate,inferenceMs:i})}_handleFrameError(t){const e=this.inFlight;!e||e.seq!==t.seq||(this.inFlight=null,this.running&&(this.workerDelegate==="GPU"?this._switchToCpu("gpu-frame-error"):this._recoverCpuWorker("frame-error")))}_switchToCpu(t){this.recovering||(this.recovering=!0,this.inFlight=null,this.mapper.reset(),this.lastDetectAt=0,this.slowGpuFrames=0,this.ensureWorker({forceCpu:!0}).then(()=>{this.running&&(this.detectIntervalMs=ps,this.lastMapAt=0)}).catch(e=>{this.onError(Dn(`${e?.message||"CPU worker failed"} (${t})`,"gesture-model"))}).finally(()=>{this.recovering=!1}))}_recoverCpuWorker(t){this.recovering||performance.now()-this.lastRecoveryAt<5e3||(this.lastRecoveryAt=performance.now(),this.recovering=!0,this.inFlight=null,this.mapper.reset(),this.lastDetectAt=0,this._disposeWorker(),this.ensureWorker({forceCpu:!0}).then(()=>{this.running&&(this.detectIntervalMs=ps,this.lastMapAt=0)}).catch(e=>{this.onError(Dn(`${e?.message||"CPU worker failed"} (${t})`,"gesture-model"))}).finally(()=>{this.recovering=!1}))}async requestCameraStream(){const t={audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}};try{return await navigator.mediaDevices.getUserMedia(t)}catch(e){if(e?.name==="OverconstrainedError"||e?.name==="ConstraintNotSatisfiedError"||e?.name==="TypeError")return await navigator.mediaDevices.getUserMedia({audio:!1,video:!0});throw e}}async start(){if(this.running)return;if(this.starting&&this.startPromise)return this.startPromise;this.session+=1;const t=this.session;return this.starting=!0,this.phase="requesting",this.onPhase("requesting"),this.startPromise=(async()=>{let e=null,i=null,r=null;try{if(!navigator.mediaDevices?.getUserMedia)throw Dn("getUserMedia unavailable","camera-unsupported");if(i=this.ensureWorker(),i.then(()=>{t!==this.session||!this.running||(this.mapper.reset(),this.lastDetectAt=0,this.lastMapAt=0,this.inFlight=null,this.slowGpuFrames=0,this.detectIntervalMs=this.workerDelegate==="CPU"?ps:Bo,this.onFrame(this.mapper.update(null,1/30),{worker:!0,delegate:this.workerDelegate,modelReady:!0}))},s=>{r=s,!(t!==this.session||!this.running)&&(this.stop(),this.onError(Dn(s?.message||"gesture model failed",s?.code==="gesture-model-timeout"?"gesture-model-timeout":"gesture-model")))}),e=await this.requestCameraStream(),t!==this.session){e.getTracks().forEach(s=>s.stop());return}if(this.stream=e,this.video.srcObject=e,this.video.muted=!0,this.video.playsInline=!0,this.phase="loading",this.onPhase("loading"),await GS(Promise.resolve(this.video.play()),6e3,"camera picture did not start","camera-play-timeout"),t!==this.session||t!==this.session)return;if(r)throw r;this.mapper.reset(),this.lastDetectAt=0,this.lastMapAt=0,this.lastVideoTime=-1,this.lastInferenceMs=0,this.inFlight=null,this.slowGpuFrames=0,this.frameSeq=0,this.detectIntervalMs=this.workerDelegate==="CPU"?ps:Bo,this.running=!0,this.starting=!1,this.phase="active",this.onPhase("active")}catch(s){if(e?.getTracks?.().forEach(o=>o.stop()),this.stream===e&&(this.stream=null),this.video.srcObject===e&&(this.video.srcObject=null),t===this.session)throw this.starting=!1,this.phase="error",this.onPhase("error",s),s}finally{t===this.session&&(this.startPromise=null)}})(),this.startPromise}stop(){this.session+=1,this.running=!1,this.starting=!1,this.startPromise=null,this.phase="stopped",this.mapper.reset(),this.stream?.getTracks?.().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.inFlight=null,this.clearOverlay(),this.onPhase("stopped")}clearOverlay(){!this.canvas||!this.canvas.getContext||!this.canvas.width||!this.canvas.height||this.canvas.getContext("2d")?.clearRect(0,0,this.canvas.width,this.canvas.height)}setPreviewEnabled(t){this.previewEnabled=!!t,this.previewEnabled||this.clearOverlay()}update(t){if(!this.running||this.recovering||!this.worker||!this.workerReady)return;const e=this.video;if(e.readyState<2||e.videoWidth===0)return;if(this.inFlight){t-this.inFlight.startedAt>kS&&performance.now()-this.lastRecoveryAt>5e3&&(this.lastRecoveryAt=performance.now(),this.workerDelegate==="GPU"?this._switchToCpu("frame-stall"):this._recoverCpuWorker("frame-stall"));return}if(t-this.lastDetectAt<this.detectIntervalMs||e.currentTime===this.lastVideoTime)return;this.lastDetectAt=t,this.lastVideoTime=e.currentTime;const i=++this.frameSeq,r=t;this.inFlight={seq:i,startedAt:t},(async()=>{let o;try{this.captureCtx.drawImage(e,0,0,hf,uf),o=await createImageBitmap(this.captureCanvas)}catch{this.inFlight?.seq===i&&(this.inFlight=null);return}if(!this.running||!this.inFlight||this.inFlight.seq!==i||!this.worker){o?.close?.();return}try{this.worker.postMessage({type:"frame",seq:i,timestamp:r,bitmap:o},[o])}catch{o?.close?.(),this.inFlight?.seq===i&&(this.inFlight=null)}})()}}const VS="starry-christmas-tree",WS=2,Vr="photos",Wr="videos";let wr=null;function hh(){return wr||(typeof indexedDB>"u"?Promise.reject(new Error("IndexedDB is not available")):(wr=new Promise((n,t)=>{const e=indexedDB.open(VS,WS);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(Vr)||i.createObjectStore(Vr,{keyPath:"id"}).createIndex("createdAt","createdAt"),i.objectStoreNames.contains(Wr)||i.createObjectStore(Wr,{keyPath:"id"})},e.onsuccess=()=>{const i=e.result;i.onversionchange=()=>{i.close(),wr=null},n(i)},e.onerror=()=>t(e.error||new Error("Unable to open photo store")),e.onblocked=()=>t(new Error("Photo store is blocked"))}).catch(n=>{throw wr=null,n}),wr))}function zd(n,t,e){return hh().then(i=>new Promise((r,s)=>{const o=i.transaction(t,n);let a;try{a=e(t.map(l=>o.objectStore(l)))}catch(l){s(l);return}o.oncomplete=()=>r(a),o.onerror=()=>s(o.error||new Error("Photo store error")),o.onabort=()=>s(o.error||new Error("Photo store aborted"))}))}async function XS(){let n=[];try{const t=await hh();n=await new Promise((e,i)=>{const r=t.transaction(Vr,"readonly"),s=r.objectStore(Vr).getAll();s.onsuccess=()=>e(s.result||[]),s.onerror=()=>i(s.error||new Error("Unable to read photos")),r.onerror=()=>i(r.error||new Error("Photo store error"))})}catch{n=[]}return n.filter(t=>t&&typeof t.src=="string").sort((t,e)=>(t.createdAt||0)-(e.createdAt||0))}async function uh(n){try{const t=await hh(),e=await new Promise((i,r)=>{const s=t.transaction(Wr,"readonly"),o=s.objectStore(Wr).get(n);o.onsuccess=()=>i(o.result||null),o.onerror=()=>r(o.error||new Error("Unable to read video")),s.onerror=()=>r(s.error||new Error("Video store error"))});return e&&e.blob instanceof Blob?e.blob:null}catch{return null}}function qS(n){const t={id:n.id,caption:n.caption,src:n.src,station:n.station,createdAt:n.createdAt||Date.now(),kind:n.kind==="video"?"video":"photo"};return n.placement&&Number.isFinite(n.placement.angle)&&Number.isFinite(n.placement.y)&&(t.placement={angle:n.placement.angle,y:n.placement.y}),zd("readwrite",[Vr,Wr],([e,i])=>(e.put(t),t.kind==="video"?n.videoBlob instanceof Blob&&i.put({id:t.id,type:n.videoBlob.type||"video/mp4",blob:n.videoBlob}):i.delete(t.id),t))}function fh(n){return zd("readwrite",[Vr,Wr],([t,e])=>(t.delete(n),e.delete(n),!0))}var Ae=Uint8Array,cn=Uint16Array,dh=Int32Array,va=new Ae([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),_a=new Ae([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dc=new Ae([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),kd=function(n,t){for(var e=new cn(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new dh(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},Gd=kd(va,2),Hd=Gd.b,pc=Gd.r;Hd[28]=258,pc[258]=28;var Vd=kd(_a,0),YS=Vd.b,ff=Vd.r,mc=new cn(32768);for(var Me=0;Me<32768;++Me){var gi=(Me&43690)>>1|(Me&21845)<<1;gi=(gi&52428)>>2|(gi&13107)<<2,gi=(gi&61680)>>4|(gi&3855)<<4,mc[Me]=((gi&65280)>>8|(gi&255)<<8)>>1}var Wn=(function(n,t,e){for(var i=n.length,r=0,s=new cn(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new cn(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new cn(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=t-n[r],u=o[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[mc[u]>>l]=c}else for(a=new cn(i),r=0;r<i;++r)n[r]&&(a[r]=mc[o[n[r]-1]++]>>15-n[r]);return a}),wi=new Ae(288);for(var Me=0;Me<144;++Me)wi[Me]=8;for(var Me=144;Me<256;++Me)wi[Me]=9;for(var Me=256;Me<280;++Me)wi[Me]=7;for(var Me=280;Me<288;++Me)wi[Me]=8;var Os=new Ae(32);for(var Me=0;Me<32;++Me)Os[Me]=5;var $S=Wn(wi,9,0),ZS=Wn(wi,9,1),JS=Wn(Os,5,0),KS=Wn(Os,5,1),gl=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Tn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},vl=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},ph=function(n){return(n+7)/8|0},qs=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Ae(n.subarray(t,e))},jS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Le=function(n,t,e){var i=new Error(t||jS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Le),!e)throw i;return i},Wd=function(n,t,e,i){var r=n.length,s=i?i.length:0,o=r*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!r||h&&!d)return a?new Ae(0):e.subarray(0,t.b||0);a&&(e=new Ae(r*3));var p=function(it){var St=e.length;if(it>St){var R=new Ae(Math.max(St*2,it));R.set(e),e=R}};do{if(!d){h=Tn(n,u,1);var b=Tn(n,u+1,3);if(u+=3,b)if(b==1)d=ZS,g=KS,v=9,m=5;else if(b==2){var C=Tn(n,u,31)+257,I=Tn(n,u+10,15)+4,L=C+Tn(n,u+5,31)+1;u+=14;for(var E=new Ae(L),x=new Ae(19),D=0;D<I;++D)x[dc[D]]=Tn(n,u+D*3,7);u+=I*3;for(var F=gl(x),B=(1<<F)-1,H=Wn(x,F,1),D=0;D<L;){var O=H[Tn(n,u,B)];u+=O&15;var w=O>>4;if(w<16)E[D++]=w;else{var W=0,Y=0;for(w==16?(Y=3+Tn(n,u,3),u+=2,W=E[D-1]):w==17?(Y=3+Tn(n,u,7),u+=3):w==18&&(Y=11+Tn(n,u,127),u+=7);Y--;)E[D++]=W}}var k=E.subarray(0,C),et=E.subarray(C);v=gl(k),m=gl(et),d=Wn(k,v,1),g=Wn(et,m,1)}else Le(1);else{var w=ph(u)+4,M=n[w-4]|n[w-3]<<8,P=w+M;if(P>r){l&&Le(0);break}c&&p(f+M),e.set(n.subarray(w,Math.min(P,w+e.length-f)),f),t.b=f+=M,t.p=u=P*8,t.f=h;continue}if(u>o){l&&Le(0);break}}c&&p(f+131072);for(var st=(1<<v)-1,ct=(1<<m)-1,xt=u;;xt=u){var W=d[vl(n,u)&st],mt=W>>4;if(u+=W&15,u>o){l&&Le(0);break}if(W||Le(2),mt<256)e[f++]=mt;else if(mt==256){xt=u,d=null;break}else{var Ft=mt-254;if(mt>264){var D=mt-257,Rt=va[D];Ft=Tn(n,u,(1<<Rt)-1)+Hd[D],u+=Rt}var K=g[vl(n,u)&ct],j=K>>4;K||Le(3),u+=K&15;var et=YS[j];if(j>3){var Rt=_a[j];et+=vl(n,u)&(1<<Rt)-1,u+=Rt}if(u>o){l&&Le(0);break}c&&p(f+131072);var gt=f+Ft;if(f<et){var Lt=s-et,bt=Math.min(et,gt);for(Lt+f<0&&Le(3);f<bt;++f)e[f]=i[Lt+f]}for(;f<gt;++f)e[f]=e[f-et]}}t.l=d,t.p=xt,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&a?qs(e,0,f):e.subarray(0,f)},ei=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},ms=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},_l=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var r=e.length,s=e.slice();if(r<=1){var o=r&&e[0].s,a=new Ae(o+1);return a[o]=1,{t:a,l:1}}e.sort(function(C,I){return C.f-I.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=r-1;)l=e[e[h].f<e[f].f?h++:f++],c=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var g=new cn(d+1),v=gc(e[u-1],g,0);if(v>t){var i=0,m=0,p=v-t,b=1<<p;for(s.sort(function(I,L){return g[L.s]-g[I.s]||I.f-L.f});i<r;++i){var w=s[i].s;if(g[w]>t)m+=b-(1<<v-g[w]),g[w]=t;else break}for(m>>=p;m>0;){var M=s[i].s;g[M]<t?m-=1<<t-g[M]++-1:++i}for(;i>=0&&m;--i){var P=s[i].s;g[P]==t&&(--g[P],++m)}v=t}return{t:new Ae(g),l:v}},gc=function(n,t,e){return n.s==-1?Math.max(gc(n.l,t,e+1),gc(n.r,t,e+1)):t[n.s]=e},df=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new cn(++t),i=0,r=n[0],s=1,o=function(l){e[i++]=l},a=1;a<=t;++a)if(n[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:e.subarray(0,i),n:t}},gs=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},Xd=function(n,t,e){var i=e.length,r=ph(t+2);n[r]=i,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=e[s];return(r+4+i)*8},pf=function(n,t,e,i,r,s,o,a,l,c,h){ei(t,h++,e),++r[256];for(var u=_l(r,15),f=u.t,d=u.l,g=_l(s,15),v=g.t,m=g.l,p=df(f),b=p.c,w=p.n,M=df(v),P=M.c,C=M.n,I=new cn(19),L=0;L<b.length;++L)++I[b[L]&31];for(var L=0;L<P.length;++L)++I[P[L]&31];for(var E=_l(I,7),x=E.t,D=E.l,F=19;F>4&&!x[dc[F-1]];--F);var B=c+5<<3,H=gs(r,wi)+gs(s,Os)+o,O=gs(r,f)+gs(s,v)+o+14+3*F+gs(I,x)+2*I[16]+3*I[17]+7*I[18];if(l>=0&&B<=H&&B<=O)return Xd(t,h,n.subarray(l,l+c));var W,Y,k,et;if(ei(t,h,1+(O<H)),h+=2,O<H){W=Wn(f,d,0),Y=f,k=Wn(v,m,0),et=v;var st=Wn(x,D,0);ei(t,h,w-257),ei(t,h+5,C-1),ei(t,h+10,F-4),h+=14;for(var L=0;L<F;++L)ei(t,h+3*L,x[dc[L]]);h+=3*F;for(var ct=[b,P],xt=0;xt<2;++xt)for(var mt=ct[xt],L=0;L<mt.length;++L){var Ft=mt[L]&31;ei(t,h,st[Ft]),h+=x[Ft],Ft>15&&(ei(t,h,mt[L]>>5&127),h+=mt[L]>>12)}}else W=$S,Y=wi,k=JS,et=Os;for(var L=0;L<a;++L){var Rt=i[L];if(Rt>255){var Ft=Rt>>18&31;ms(t,h,W[Ft+257]),h+=Y[Ft+257],Ft>7&&(ei(t,h,Rt>>23&31),h+=va[Ft]);var K=Rt&31;ms(t,h,k[K]),h+=et[K],K>3&&(ms(t,h,Rt>>5&8191),h+=_a[K])}else ms(t,h,W[Rt]),h+=Y[Rt]}return ms(t,h,W[256]),h+Y[256]},QS=new dh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),t1=new Ae(0),e1=function(n,t,e,i,r,s){var o=s.z==null?n.length:s.z,a=new Ae(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,h=(s.r||0)&7,u=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var f=QS[t-1],d=f>>13,g=f&8191,v=(1<<e)-1,m=s.p||new cn(32768),p=s.h||new cn(v+1),b=Math.ceil(e/3),w=2*b,M=function(q){return(n[q]^n[q+1]<<b^n[q+2]<<w)&v},P=new dh(25e3),C=new cn(288),I=new cn(32),L=0,E=0,x=s.i||0,D=0,F=u;x+2<o;++x){var B=M(x),H=x&32767,O=p[B];if(m[H]=O,p[B]=H,u<=x){var W=o-x;if((L>7e3||D>24576)&&(W>423||!c)){h=pf(n,l,0,P,C,I,E,D,F,x-F,h),D=L=E=0,F=x;for(var Y=0;Y<286;++Y)C[Y]=0;for(var Y=0;Y<30;++Y)I[Y]=0}var k=2,et=0,st=g,ct=H-O&32767;if(W>2&&B==M(x-ct))for(var xt=Math.min(d,W)-1,mt=Math.min(32767,x),Ft=Math.min(258,W);ct<=mt&&--st&&H!=O;){if(n[x+k]==n[x+k-ct]){for(var Rt=0;Rt<Ft&&n[x+Rt]==n[x+Rt-ct];++Rt);if(Rt>k){if(k=Rt,et=ct,Rt>xt)break;for(var K=Math.min(ct,Rt-2),j=0,Y=0;Y<K;++Y){var gt=x-ct+Y&32767,Lt=m[gt],bt=gt-Lt&32767;bt>j&&(j=bt,O=gt)}}}H=O,O=m[H],ct+=H-O&32767}if(et){P[D++]=268435456|pc[k]<<18|ff[et];var it=pc[k]&31,St=ff[et]&31;E+=va[it]+_a[St],++C[257+it],++I[St],u=x+k,++L}else P[D++]=n[x],++C[n[x]]}}for(x=Math.max(x,u);x<o;++x)P[D++]=n[x],++C[n[x]];h=pf(n,l,c,P,C,I,E,D,F,x-F,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=p,s.p=m,s.i=x)}else{for(var R=Math.max(o,u+c),x=u;x<R;x+=65535){var X=x+65535;X>=o&&(l[h/8|0]=c,X=o),h=Xd(l,h+1,n.subarray(x,X))}s.i=o}return qs(a,0,i+ph(h)+r)},n1=(function(){for(var n=new Int32Array(256),t=0;t<256;++t){for(var e=t,i=9;--i;)e=(e&1&&-306674912)^e>>>1;n[t]=e}return n})(),i1=function(){var n=-1;return{p:function(t){for(var e=n,i=0;i<t.length;++i)e=n1[e&255^t[i]]^e>>>8;n=e},d:function(){return~n}}},qd=function(){var n=1,t=0;return{p:function(e){for(var i=n,r=t,s=e.length|0,o=0;o!=s;){for(var a=Math.min(o+2655,s);o<a;++o)r+=i+=e[o];i=(i&65535)+15*(i>>16),r=(r&65535)+15*(r>>16)}n=i,t=r},d:function(){return n%=65521,t%=65521,(n&255)<<24|(n&65280)<<8|(t&255)<<8|t>>8}}},Yd=function(n,t,e,i,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Ae(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return e1(n,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,r)},mh=function(n,t){var e={};for(var i in n)e[i]=n[i];for(var i in t)e[i]=t[i];return e},Nn=function(n,t){return n[t]|n[t+1]<<8},Mn=function(n,t){return(n[t]|n[t+1]<<8|n[t+2]<<16|n[t+3]<<24)>>>0},bs=function(n,t){return Mn(n,t)+Mn(n,t+4)*4294967296},Ce=function(n,t,e){for(;e;++t)n[t]=e,e>>>=8},Mi=function(n,t,e){for(;e;++t)e-=n[t]=e%256,e/=256},r1=function(n,t){var e=t.level,i=e==0?0:e<6?1:e==9?3:2;if(n[0]=120,n[1]=i<<6|(t.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,t.dictionary){var r=qd();r.p(t.dictionary),Ce(n,2,r.d())}},s1=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Le(6,"invalid zlib data"),(n[1]>>5&1)==1&&Le(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function o1(n,t){return Yd(n,t||{},0,0)}function a1(n,t){return Wd(n,{i:2},t&&t.out,t&&t.dictionary)}function l1(n,t){t||(t={});var e=qd();e.p(n);var i=Yd(n,t,t.dictionary?6:2,4);return r1(i,t),Ce(i,i.length-4,e.d()),i}function c1(n,t){return Wd(n.subarray(s1(n),-4),{i:2},t,t)}var $d=function(n,t,e,i){for(var r in n){var s=n[r],o=t+r,a=i;Array.isArray(s)&&(a=mh(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?e[o]=[s,a]:(e[o+="/"]=[new Ae(0),a],$d(s,o,e,i))}},mf=typeof TextEncoder<"u"&&new TextEncoder,vc=typeof TextDecoder<"u"&&new TextDecoder,h1=0;try{vc.decode(t1,{stream:!0}),h1=1}catch{}var u1=function(n){for(var t="",e=0;;){var i=n[e++],r=(i>127)+(i>223)+(i>239);if(e+r>n.length)return{s:t,r:qs(n,e-1)};r?r==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}};function Bs(n,t){var e;if(mf)return mf.encode(n);for(var i=n.length,r=new Ae(n.length+(n.length>>1)),s=0,o=function(c){r[s++]=c},e=0;e<i;++e){if(s+5>r.length){var a=new Ae(s+8+(i-e<<1));a.set(r),r=a}var l=n.charCodeAt(e);l<128||t?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|n.charCodeAt(++e)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return qs(r,0,s)}function ia(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(vc)return vc.decode(n);var r=u1(n),s=r.s,e=r.r;return e.length&&Le(8),s}}var f1=function(n,t){return t+30+Nn(n,t+26)+Nn(n,t+28)},d1=function(n,t,e){return t?ia(n):e?e(n):ia(n,!0)},p1=function(n){return new Date((n>>25)+1980,(n>>21&15)-1,n>>16&31,n>>11&31,n>>5&63,(n&31)<<1)},m1=function(n,t,e){var i=Nn(n,t+28),r=Nn(n,t+30),s=d1(n.subarray(t+46,t+46+i),Nn(n,t+8)&2048,e),o=t+46+i,a=g1(n,o,r,Mn(n,t+20),Mn(n,t+24),Mn(n,t+42)),l=a[0],c=a[1],h=a[2];return[Nn(n,t+10),p1(Mn(n,t+12)),l,c,s,o+r+Nn(n,t+32),Mn(n,t+38),h]},g1=function(n,t,e,i,r,s){var o=i==4294967295,a=r==4294967295,l=s==4294967295,c=t+e,h=o+a+l;if(h){for(;t+4<c;t+=4+Nn(n,t+2))if(Nn(n,t)==1)return[o?bs(n,t+4+8*a):i,a?bs(n,t+4):r,l?bs(n,t+4+8*(a+o)):s,1]}return[i,r,s,0]},Zd=function(n){var t=0;if(n)for(var e in n){var i=n[e].length;t+=i+4}return t>65535&&Le(9),t},_c=function(n,t,e){return Math.max(n,t,e)>4294967295?e<0?20:28:0},gf=function(n,t,e,i,r,s,o,a){var l=i.length,c=a&&a.length,h=e.extra,u=e.size;h&&h[1]&&Le(9),Ce(n,t,o>=0?33639248:67324752),t+=4,o>=0&&(n[t++]=20,n[t++]=e.os),n[t]=20,t+=2,n[t++]=e.flag<<1|(s<0&&8),n[t++]=r&&8,n[t++]=e.compression,n[t++]=e.compression>>8;var f=new Date(e.mtime==null?Date.now():e.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Le(10),Ce(n,t,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,s>=0){var g=_c(u,s,o);if(g){var v=new Ae(g-4);h=mh(h||{},{1:v}),Mi(v,0,u),Mi(v,8,s),o>=0&&(Mi(v,16,o),o=4294967295),u=s=4294967295}Ce(n,t,e.crc),Ce(n,t+4,s),Ce(n,t+8,u)}Ce(n,t+12,l),Ce(n,t+14,Zd(h)),t+=16,o>=0&&(Ce(n,t,c),Ce(n,t+6,e.attrs),Ce(n,t+10,o),t+=14),n.set(i,t),t+=l;for(var m in h){var p=h[m],b=p.length;Ce(n,t,+m),Ce(n,t+2,b),n.set(p,t+4),t+=4+b}return c&&(n.set(a,t),t+=c),t},v1=function(n,t){return n>65535||t>4294967295?98:22},_1=function(n,t,e,i,r,s){(i>65535||s>4294967295)&&(Ce(n,t,101075792),n[t+4]=44,n[t+12]=n[t+14]=45,Mi(n,t+24,i),Mi(n,t+32,i),Mi(n,t+40,r),Mi(n,t+48,s),Ce(n,t+56,117853008),Mi(n,t+64,t+e),n[t+72]=1,i=65535,r=s=4294967295,t+=76),Ce(n,t,101010256),Ce(n,t+8,i),Ce(n,t+10,i),Ce(n,t+12,r),Ce(n,t+16,s)};function x1(n,t){t||(t={});var e=Object.create(null),i=[];$d(n,"",e,t);var r=0,s=0;for(var o in e){var a=e[o],l=a[0],c=a[1],h=c.level==0?0:8,u=Bs(o),f=u.length,d=c.comment,g=d&&Bs(d),v=g?g.length:0,m=Zd(c.extra);f>65535&&Le(11),v>65535&&Le(15);var p=h?o1(l,c):l,b=p.length,w=i1();w.p(l),i.push(mh(c,{size:l.length,crc:w.d(),c:p,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:r,compression:h}));var M=30+f+m+_c(l.length,b,-1)+b;s+=M+46+f+m+_c(l.length,b,r)+v,r+=M}for(var P=new Ae(s+v1(i.length,r)),C=r,I=s-r,L=0;L<i.length;++L){var u=i[L];P.set(u.c,gf(P,u.o,u,u.f,u.u,u.c.length,-1)),r=gf(P,r,u,u.f,u.u,u.c.length,u.o,u.m)}return _1(P,r,0,i.length,I,C),P}function M1(n,t){for(var e=Object.create(null),i=n.length,r=i-22;Mn(n,r)!=101010256;--r)(r<0||i-r>65558)&&Le(13);var s=Nn(n,r+8),o=Mn(n,r+16);if(Mn(n,r-20)==117853008){var a=bs(n,r-12);Mn(n,a)==101075792&&(s=Mn(n,a+32),o=bs(n,a+48))}if(!s)return e;for(var l=t&&t.filter,c=t&&t.filenameDecoder,h=0;h<s;++h){var u=m1(n,o,c),f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=u[5],b=u[6],w=u[7],M=f1(n,w);o=p,(o>i||M+g>i||f==8&&v>g*1032)&&Le(13),(!l||l({name:m,compression:f,mtime:d,attrs:b,size:g,originalSize:v}))&&(f?f==8?e[m]=a1(n.subarray(M,M+g),{out:new Ae(v)}):Le(14,"unknown compression type "+f):e[m]=qs(n,M,M+g))}return e}const Jd="starry-christmas-gift",Kd=1,y1=".xmasgift",jd=60,xc=180*1024*1024,Qd=200*1024*1024;function Cr(n,t){return typeof n=="string"?n.trim().slice(0,t):""}function tp(n={}){return{title:Cr(n.title,40),from:Cr(n.from,24),to:Cr(n.to,24),message:Cr(n.message,180)}}function S1(n){if(typeof n!="string")throw new Error("照片数据不完整");const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(n);if(!t)throw new Error("照片不是可打包的数据");const e=t[1]||"image/jpeg";if(!t[2])return{bytes:Bs(decodeURIComponent(t[3])),mime:e};let i;try{i=atob(t[3])}catch{throw new Error("照片数据损坏")}const r=new Uint8Array(i.length);for(let s=0;s<i.length;s+=1)r[s]=i.charCodeAt(s);return{bytes:r,mime:e}}function w1(n,t="image/jpeg"){let e="";for(let r=0;r<n.length;r+=32768)e+=String.fromCharCode.apply(null,n.subarray(r,r+32768));return`data:${t};base64,${btoa(e)}`}function ep(n,t){return(typeof n=="string"?n.trim().slice(0,100):"")||`gift-photo-${t+1}`}function b1({photos:n,stationCount:t,meta:e={},videoBytes:i=new Map,maxPhotos:r=jd}){if(!Array.isArray(n))throw new Error("没有可打包的回忆");if(n.length>r)throw new Error(`一棵树最多打包 ${r} 段回忆`);const s={},o=[];let a=0;if(n.forEach((c,h)=>{if(!c||typeof c.src!="string")throw new Error("有一段回忆缺少图片数据");const u=S1(c.src),f=`media/${h}.cover`;s[f]=u.bytes,a+=u.bytes.byteLength;const d={id:ep(c.id,h),caption:Cr(c.caption,40),kind:c.kind==="video"?"video":"photo",station:Number.isInteger(c.station)?c.station:0,createdAt:Number.isFinite(c.createdAt)?c.createdAt:Date.now(),cover:f,coverType:u.mime};if(c.placement&&Number.isFinite(c.placement.angle)&&Number.isFinite(c.placement.y)&&(d.placement={angle:c.placement.angle,y:c.placement.y}),d.kind==="video"){const g=i.get(c.id)||i.get(String(c.id));if(!g||!g.bytes||g.bytes.byteLength===0)throw new Error(`视频「${d.caption||"未命名"}」没有找到原文件`);const v=`media/${h}.video`;s[v]=g.bytes,d.video=v,d.videoType=typeof g.type=="string"&&g.type?g.type:"video/mp4",a+=g.bytes.byteLength}o.push(d)}),a>xc){const c=Math.round(xc/1024/1024);throw new Error(`礼物媒体超过 ${c} MB，请减少视频数量或换小一点的视频`)}const l={format:Jd,version:Kd,exportedAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:tp(e),photos:o};return s["gift.json"]=Bs(JSON.stringify(l)),x1(s,{level:0})}function E1(n,{maxPhotos:t=jd}={}){if(!(n instanceof Uint8Array)||n.byteLength===0)throw new Error("礼物文件是空的");if(n.byteLength>Qd)throw new Error("礼物文件太大，无法在这台设备上打开");let e;try{e=M1(n,{filter:l=>l.name==="gift.json"||/^media\/\d+\.(cover|video)$/.test(l.name)})}catch{throw new Error("这不是一份有效的星夜礼物文件")}const i=e["gift.json"];if(!i)throw new Error("礼物文件里没有树的信息");let r;try{r=JSON.parse(ia(i))}catch{throw new Error("礼物文件的信息损坏了")}if(!r||r.format!==Jd)throw new Error("这不是星夜的礼物文件");if(r.version!==Kd)throw new Error("这份礼物来自更新或更旧的版本，暂时打不开");if(!Array.isArray(r.photos))throw new Error("礼物里的回忆列表损坏了");if(r.photos.length>t)throw new Error(`礼物里超过了 ${t} 段回忆`);const s=Number.isInteger(r.stationCount)?Math.max(1,Math.min(10,r.stationCount)):4,o=[];let a=0;if(r.photos.forEach((l,c)=>{if(!l||typeof l!="object")throw new Error("礼物里的回忆不完整");const h=l.kind==="video"?"video":"photo",u=`media/${c}.cover`,f=e[u];if(!f||f.byteLength===0)throw new Error(`第 ${c+1} 段回忆缺少图片`);a+=f.byteLength;const d=w1(f,typeof l.coverType=="string"&&l.coverType.startsWith("image/")?l.coverType:"image/jpeg"),g={id:ep(l.id,c),caption:Cr(l.caption,40),kind:h,station:Number.isInteger(l.station)&&l.station>=0?l.station:0,createdAt:Number.isFinite(l.createdAt)?l.createdAt:Date.now(),src:d};if(l.placement&&Number.isFinite(l.placement.angle)&&Number.isFinite(l.placement.y)&&(g.placement={angle:l.placement.angle,y:Math.max(1.55,Math.min(7.4,l.placement.y))}),h==="video"){const v=e[`media/${c}.video`];if(!v||v.byteLength===0)throw new Error(`第 ${c+1} 段视频缺少文件`);a+=v.byteLength,g.videoBlob=new Blob([v],{type:typeof l.videoType=="string"&&l.videoType.startsWith("video/")?l.videoType:"video/mp4"})}o.push(g)}),a>xc)throw new Error("礼物里的媒体太大，无法打开");return{meta:tp(r.gift),stationCount:s,photos:o}}function T1(n={}){const t=s=>typeof s=="string"?s.replace(/[<>:"/\\|?*\u0000-\u001f]/g,"").trim():"",e=t(n.to).slice(0,16),i=t(n.title).slice(0,20)||"星夜礼物",r=new Date().toISOString().slice(0,10);return`${e?`给${e}-`:""}${i}-${r}${y1}`}const np="starry-christmas-link-gift",ip=1,A1="https://yukiapi.site/upload",rp="https://yukiapi.site/file/",Mc=60,vf=256*1024*1024,sp=12e4;class be extends Error{constructor(t,e=0){super(t),this.name="LinkGiftError",this.status=e}}function C1(n){const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(n||"");if(!t||!t[2])throw new be("这张封面没有可上传的数据");return{mime:t[1]||"image/jpeg",base64:t[3]}}function op(n){const t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i+=1)e[i]=t.charCodeAt(i);return e}function ap(n){let t="";for(let i=0;i<n.length;i+=32768)t+=String.fromCharCode.apply(null,n.subarray(i,i+32768));return btoa(t)}function R1(n,t){return`data:${t||"image/jpeg"};base64,${ap(n)}`}function P1(n){return n==="image/png"?"png":n==="image/webp"?"webp":n==="image/gif"?"gif":"jpg"}function L1(n,t){const e=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(n||"");let i=0;if(e)if(e[2]){const r=e[3].endsWith("==")?2:e[3].endsWith("=")?1:0;i=Math.max(0,Math.floor(e[3].length*3/4)-r)}else i=e[3].length;return i+(t instanceof Blob?t.size:0)}async function _f(n,t,e=18e4){const i=new FormData;i.append("file",n,t);let r;try{r=await fetch(A1,{method:"POST",body:i,signal:AbortSignal.timeout(e)})}catch(a){throw a?.name==="TimeoutError"||a?.name==="AbortError"?new be("上传媒体超时了，请换个小一点的照片/视频或稍后重试"):new be("连不上媒体托管服务，请检查网络后再试")}const s=await r.text();let o=null;try{o=s?JSON.parse(s):null}catch{o=null}if(!r.ok||!o||o.success!==!0||!o.uid){if(r.status===429)throw new be("媒体上传太快被暂时限流，请等一分钟再试");const a=o&&o.message;throw new be(typeof a=="string"&&a?`媒体托管服务：${a}`:`媒体托管服务返回 ${r.status}`,r.status)}return`${rp}${encodeURIComponent(o.uid)}`}async function I1({src:n,kind:t,videoBlob:e,id:i="media",onProgress:r}){const s=C1(n);r&&r("cover");const o=await _f(new Blob([op(s.base64)],{type:s.mime}),`starry-${i}.${P1(s.mime)}`);let a=null;if(t==="video"){if(!(e instanceof Blob)||e.size===0)throw new be("视频原文件不在内存里，无法上传");r&&r("video"),a=await _f(e,`starry-${i}.${e.type?.includes("webm")?"webm":"mp4"}`)}return{coverUrl:o,videoUrl:a,videoType:a?e?.type||"video/mp4":null}}function D1({photos:n,stationCount:t,meta:e={}}){if(!Array.isArray(n))throw new be("没有可分享的回忆");if(n.length>Mc)throw new be(`一棵树最多分享 ${Mc} 段回忆`);return{format:np,version:ip,createdAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:{title:typeof e.title=="string"?e.title.trim().slice(0,40):"",from:typeof e.from=="string"?e.from.trim().slice(0,24):"",to:typeof e.to=="string"?e.to.trim().slice(0,24):"",message:typeof e.message=="string"?e.message.trim().slice(0,180):""},photos:n.map(i=>{if(!i.linkMedia||!i.linkMedia.coverUrl)throw new be("有一段回忆还没有上传到媒体托管服务");const r={id:typeof i.id=="string"?i.id.slice(0,100):"",caption:typeof i.caption=="string"?i.caption.trim().slice(0,40):"",kind:i.kind==="video"?"video":"photo",station:Number.isInteger(i.station)&&i.station>=0?i.station:0,createdAt:Number.isFinite(i.createdAt)?i.createdAt:Date.now(),coverUrl:i.linkMedia.coverUrl,videoUrl:i.kind==="video"?i.linkMedia.videoUrl:null,videoType:i.kind==="video"?i.linkMedia.videoType||"video/mp4":null};if(i.placement&&Number.isFinite(i.placement.angle)&&Number.isFinite(i.placement.y)&&(r.placement={angle:i.placement.angle,y:i.placement.y}),r.kind==="video"&&!r.videoUrl)throw new be("有一段视频缺少原文件地址");return r})}}function U1(n){return ap(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function F1(n){const t=n.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-n.length%4)%4);return op(t)}function N1(n){const t=JSON.stringify(n);if(t.length>1e5)throw new be("这棵树的信息太长，无法装进一条链接");const e=l1(Bs(t),{level:9}),i=U1(e);if(i.length>sp)throw new be("这棵树的信息太长，无法装进一条链接");return i}function O1(n){if(typeof n!="string"||!n||n.length>sp||!/^[A-Za-z0-9_-]+$/.test(n))throw new be("这条礼物链接的格式不正确");let t;try{const e=ia(c1(F1(n)));t=JSON.parse(e)}catch{throw new be("这条礼物链接已经损坏，请向发送者重新要一条")}if(!t||t.format!==np)throw new be("这条网址不是星夜礼物的链接");if(t.version!==ip)throw new be("这份礼物的版本和当前页面不一致");if(!Array.isArray(t.photos))throw new be("礼物里的回忆列表损坏了");if(t.photos.length>Mc)throw new be("礼物里的回忆数量超出了限制");return t}function B1(n){if(typeof n!="string"||!n.startsWith(rp))throw new be("礼物里的媒体地址不受支持");return n}async function xf(n){let t;try{t=await fetch(B1(n),{signal:AbortSignal.timeout(18e4)})}catch(e){throw e instanceof be?e:new be("下载礼物媒体失败，请检查网络后再试")}if(!t.ok)throw new be(`礼物媒体下载失败（${t.status}）`);return{bytes:new Uint8Array(await t.arrayBuffer()),type:t.headers.get("content-type")||"application/octet-stream"}}async function z1(n,{onProgress:t}={}){const e=O1(n),i=[],r=e.photos.length;for(let s=0;s<r;s+=1){const o=e.photos[s];if(!o||typeof o!="object")throw new be("礼物里的回忆不完整");t&&t(s,r);const a=await xf(o.coverUrl),l=o.coverUrl.match(/\.(png|webp|gif)(?:\?|$)/i)?.[1]==="png"?"image/png":a.type.startsWith("image/")?a.type:"image/jpeg",c=R1(a.bytes,l),h=o.kind==="video"?"video":"photo";let u=null;if(h==="video"){const d=await xf(o.videoUrl),g=o.videoType||d.type||"video/mp4";u=new Blob([d.bytes],{type:g.startsWith("video/")?g:"video/mp4"})}const f={id:typeof o.id=="string"&&o.id?o.id.slice(0,100):`link-photo-${s+1}`,caption:typeof o.caption=="string"?o.caption.slice(0,40):"",kind:h,station:Number.isInteger(o.station)&&o.station>=0?o.station:0,createdAt:Number.isFinite(o.createdAt)?o.createdAt:Date.now(),src:c,videoBlob:u,linkMedia:{coverUrl:o.coverUrl,videoUrl:h==="video"?o.videoUrl:null,videoType:h==="video"?o.videoType||"video/mp4":null}};o.placement&&Number.isFinite(o.placement.angle)&&Number.isFinite(o.placement.y)&&(f.placement={angle:o.placement.angle,y:Math.max(1.55,Math.min(7.4,o.placement.y))}),i.push(f)}return t&&t(r,r),{meta:e.gift||{},stationCount:Number.isInteger(e.stationCount)?e.stationCount:4,photos:i,manifest:e}}function lp(n,t=window.location.origin,e=window.location.pathname){return`${t}${e}#t=${n}`}function cp(n=window.location.hash){try{return new URLSearchParams(String(n||"").replace(/^#/,"")).get("t")||""}catch{return""}}const at=n=>document.querySelector(n),y={stage:at("#stage"),boot:at("#boot"),musicGate:at("#music-gate"),musicGateTitle:at("#music-gate-title"),musicGateText:at("#music-gate-text"),musicGateStart:at("#music-gate-start"),musicGateSkip:at("#music-gate-skip"),musicGateStatus:at("#music-gate-status"),skipTreeShow:at("#skip-tree-show"),merryChristmas:at("#merry-christmas"),giftDedication:at("#gift-dedication"),giftDedicationTo:at("#gift-dedication-to"),giftDedicationTitle:at("#gift-dedication-title"),giftDedicationMessage:at("#gift-dedication-message"),giftDedicationFrom:at("#gift-dedication-from"),entrance:at("#entrance"),entranceError:at("#entrance-error"),enterCamera:at("#enter-camera"),enterBrowse:at("#enter-browse"),enterGift:at("#enter-gift"),btnUpload:at("#btn-upload"),btnGift:at("#btn-gift"),btnMusic:at("#btn-music"),btnCamera:at("#btn-camera"),btnTheme:at("#btn-theme"),enterTheme:at("#enter-theme"),themeModal:at("#theme-modal"),themeClose:at("#theme-close"),bgMusic:at("#bg-music"),btnManage:at("#btn-manage"),btnFullscreen:at("#btn-fullscreen"),fileInput:at("#file-input"),photoCount:at("#photo-count"),stageHint:at("#stage-hint"),prevStation:at("#prev-station"),nextStation:at("#next-station"),zoomOut:at("#zoom-out"),zoomIn:at("#zoom-in"),zoomReadout:at("#zoom-readout"),cameraPanel:at("#camera-panel"),cameraIdle:at("#camera-idle"),cameraLoading:at("#camera-loading"),cameraLoadingTitle:at("#camera-loading-title"),cameraLoadingText:at("#camera-loading-text"),cameraLive:at("#camera-live"),camStatus:at("#cam-status"),camMedia:at("#cam-media"),camVideo:at("#cam-video"),camCanvas:at("#cam-canvas"),cameraError:at("#camera-error"),cameraErrorText:at("#camera-error-text"),startCamera:at("#start-camera"),stopCamera:at("#stop-camera"),hideCameraPreview:at("#hide-camera-preview"),showCameraPreview:at("#show-camera-preview"),retryCamera:at("#retry-camera"),dismissCameraError:at("#dismiss-camera-error"),gestureSelection:at("#gesture-selection"),gestureThumb:at("#gesture-thumb"),gestureSelectionLabel:at("#gesture-selection-label"),gestureSelectionHint:at("#gesture-selection-hint"),gestureSelectionStop:at("#gesture-selection-stop"),lightbox:at("#lightbox"),lightboxViewport:at(".lb-media-viewport"),lightboxStage:at(".lb-photo-stage"),lightboxImg:at("#lightbox-img"),lightboxVideo:at("#lightbox-video"),lightboxCaption:at("#lightbox-caption"),lightboxCount:at("#lightbox-count"),lightboxStation:at("#lightbox-station"),lightboxClose:at("#lightbox-close"),lightboxPrev:at("#lightbox-prev"),lightboxNext:at("#lightbox-next"),lightboxDelete:at("#lightbox-delete"),manageModal:at("#manage-modal"),manageList:at("#manage-list"),manageSummary:at("#manage-summary"),manageClose:at("#manage-close"),manageCancel:at("#manage-cancel"),manageSelectAll:at("#manage-select-all"),manageDelete:at("#manage-delete"),giftModal:at("#gift-modal"),giftClose:at("#gift-close"),giftCancel:at("#gift-cancel"),giftSummary:at("#gift-summary"),giftExport:at("#gift-export"),giftExportStatus:at("#gift-export-status"),giftImport:at("#gift-import"),giftFileInput:at("#gift-file-input"),giftName:at("#gift-name"),giftTo:at("#gift-to"),giftFrom:at("#gift-from"),giftMessage:at("#gift-message"),giftNote:at("#gift-note"),giftCloudCreate:at("#gift-cloud-create"),giftCloudNew:at("#gift-cloud-new"),giftCloudResult:at("#gift-cloud-result"),giftCloudStatus:at("#gift-cloud-status"),giftLink:at("#gift-link"),giftCopy:at("#gift-copy"),dropOverlay:at("#drop-overlay"),toast:at("#toast"),fatal:at("#fatal"),fatalText:at("#fatal-text")},_={photos:[],stationCount:4,activeStation:0,uiStationCount:0,entranceOpen:!0,treeShowActive:!1,autoEnterAfterTreeShow:!1,audioGateOpen:!1,gateBusy:!1,initialExperienceStarted:!1,pendingSharedGiftShow:!1,linkHydrating:!1,bootGiftLink:!1,bootLinkPromise:null,resolveBootLink:null,bootLinkFailed:!1,treeTheme:"silver",themeOpen:!1,cameraPhase:"idle",cameraError:null,cameraPreviewHidden:!0,lightboxPhotoId:null,lightboxReturnFocus:null,lightboxVideoToken:0,lightboxZoom:1,lightboxPanX:0,lightboxPanY:0,lightboxDrag:null,gestureRotationAccum:0,gestureRotationSign:0,gestureCooldownUntil:0,manageSelection:new Set,manageOpen:!1,giftOpen:!1,giftBusy:!1,giftMeta:null,cloud:null,cloudBusy:!1,cloudPending:!1,treeReplacing:!1,uploadBusy:!1,persistFailed:!1,musicEnabled:!0,hintDismissed:!1,gestureLabel:"",selectedPhotoId:null,debug:new URLSearchParams(window.location.search).has("debug")};let Dt=null,en=null,yc=null,Sc=null,bi=null,Dr=null,Hi=null,Es=0,Mf=!1;const hp=4,yf=24,k1=450,ra=Tt/16,wc="starry-night-gift-meta-v1",up="starry-night-tree-theme-v1",Sf={silver:{label:"银白流光"},classic:{label:"星夜暖金"}};function fp(n){return n==="classic"?"classic":"silver"}function G1(){try{return fp(window.localStorage.getItem(up))}catch{return"silver"}}function dp(){try{window.localStorage.setItem(up,_.treeTheme)}catch{}}function gh(){return!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}function Vi(){const n=_.treeTheme,t=Sf[n]?.label||Sf.silver.label;document.querySelectorAll("[data-tree-theme]").forEach(e=>{const i=e.dataset.treeTheme===n;e.classList.toggle("is-active",i),e.setAttribute("aria-pressed",String(i))}),y.btnTheme&&(y.btnTheme.title=`切换树样式（当前：${t}）`,y.btnTheme.setAttribute("aria-label",`切换树样式，当前：${t}`))}function bc(){_.lightboxPhotoId||_.manageOpen||_.giftOpen||_.themeOpen||(_.themeOpen=!0,_.themeReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,Vi(),y.themeModal.classList.add("is-open"),y.themeModal.setAttribute("aria-hidden","false"),Pn(),Un(),window.requestAnimationFrame(()=>{y.themeClose.focus({preventScroll:!0})}))}function Xo({restoreFocus:n=!0}={}){if(_.themeOpen){if(_.themeOpen=!1,y.themeModal.classList.remove("is-open"),y.themeModal.setAttribute("aria-hidden","true"),Pn(),n){const t=_.themeReturnFocus&&document.contains(_.themeReturnFocus)?_.themeReturnFocus:_.entranceOpen?y.enterTheme:y.btnTheme;t&&document.contains(t)&&typeof t.focus=="function"&&t.focus({preventScroll:!0})}_.themeReturnFocus=null}}function pp(n){const t=fp(n);return t===_.treeTheme||(_.treeShowActive&&Js(),!Dt||!Dt.setTreeTheme(t))?(Vi(),!1):(_.treeTheme=t,dp(),t==="silver"&&_.entranceOpen&&!gh()?(y.entrance.hidden=!1,y.entrance.classList.remove("is-closed"),y.entrance.setAttribute("aria-hidden","false"),_.treeShowActive=!0,document.body.classList.add("tree-show-active"),y.merryChristmas.classList.remove("is-visible"),Dt.startTreeShow(),Ys(),y.skipTreeShow.setAttribute("aria-hidden","false")):(_.treeShowActive=!1,document.body.classList.remove("tree-show-active"),_.treeTheme==="silver"&&Dt.finishTreeShow(),y.merryChristmas.classList.add("is-visible"),$s(1)),Vi(),re(t==="classic"?"已换成「星夜暖金」":"已换成「银白流光」",2600),!0)}function dn(n){return _.photos.find(t=>t.id===n)||null}function re(n,t=3400){y.toast&&(window.clearTimeout(yc),y.toast.textContent=n,y.toast.classList.add("is-visible"),yc=window.setTimeout(()=>{y.toast.classList.remove("is-visible")},t))}function Ve(){_.hintDismissed||(_.hintDismissed=!0,y.stageHint.classList.add("is-hidden"),window.clearTimeout(Sc))}function H1(){window.clearTimeout(Sc),!_.hintDismissed&&(Sc=window.setTimeout(()=>Ve(),12e3))}function mp(){const n=_.photos.length;y.photoCount.textContent=`${n} 颗回忆星`,ks()}function gp(n){const t=Math.round(n*100);y.zoomReadout.textContent=`${t}%`,y.zoomReadout.classList.toggle("is-custom",t!==100),y.zoomReadout.setAttribute("aria-label",`当前视图放大 ${t}%，点击恢复 100%`)}const xl=.2,vp="starry-night-music-v1";let Ec=0;function V1(){try{return window.localStorage.getItem(vp)!=="off"}catch{return!0}}function vh(){try{window.localStorage.setItem(vp,_.musicEnabled?"on":"off")}catch{}}function xa(){if(!y.btnMusic)return;const n=_.musicEnabled;y.btnMusic.classList.toggle("is-on",n),y.btnMusic.classList.toggle("is-off",!n),y.btnMusic.setAttribute("aria-pressed",String(n)),y.btnMusic.setAttribute("aria-label",`背景音乐：${n?"开":"关"}`),y.btnMusic.title=n?"关闭背景音乐":"开启背景音乐"}function Tc(n,t=900,e=null){const i=y.bgMusic;if(!i)return;const r=++Ec,s=i.volume,o=performance.now(),a=l=>{if(r!==Ec)return;const c=t<=0?1:Math.min(1,(l-o)/t),h=c*c*(3-2*c);i.volume=ie(s+(n-s)*h,0,1),c<1?window.requestAnimationFrame(a):e&&e()};window.requestAnimationFrame(a)}async function Jr({force:n=!1}={}){const t=y.bgMusic;if(!t||!_.musicEnabled)return!1;if(!t.paused)return t.volume<xl-.02&&Tc(xl,500),!0;Ec+=1,t.volume=0;try{await t.play()}catch{return!1}return _.musicEnabled?(Tc(xl,1400),!0):(t.pause(),!1)}function W1(){const n=y.bgMusic;if(n){if(n.paused){n.volume=0;return}Tc(0,650,()=>{_.musicEnabled||n.pause()})}}async function _p(){_.musicEnabled=!_.musicEnabled,vh(),xa(),_.musicEnabled?await Jr({force:!0})?re("背景音乐已开启",2200):re("浏览器暂时不允许播放，点一下页面任意位置就会继续。",3200):(W1(),re("背景音乐已关闭",2200))}function X1(){y.bgMusic&&(_.musicEnabled=!1,vh(),xa(),re("背景音乐没有加载成功，已切换为静音。",3800))}function wf(){_.audioGateOpen||_.musicEnabled&&Jr({force:!0}).catch(()=>{})}function xp(n,t){mp(),_.lightboxPhotoId&&zp()}function q1(n,t){_.activeStation=n,_.stationCount=t,xp()}function Y1(n){gp(n)}function $1(n){bh(n)}function bf(n,t,e){if(!Dt||!t)return;const i=dn(n);if(!i||!Number.isFinite(t.angle)||!Number.isFinite(t.y))return;const r=Vn(t.angle,Tt),s=ie(t.y,1.55,7.4);i.placement={angle:r,y:s},i.station=Dd(r,_.stationCount),Dt.movePhotoCard(i),e&&!i.sample&&Sa(i).then(o=>{o||(_.persistFailed=!0,re("新位置没保存成功，刷新后这段回忆会回到原处"))})}function Pn(){Dt&&Dt.setInputEnabled(!_.entranceOpen&&!_.lightboxPhotoId&&!_.manageOpen&&!_.giftOpen&&!_.themeOpen)}function Ac(){const n=_.photos.length,t=_.manageSelection.size;y.manageSummary.textContent=n===0?"现在还没有回忆星，回到树上添加照片或视频吧。":t>0?`已选 ${t} / ${n} 段回忆`:`共 ${n} 段回忆，勾选后可以一起取下`,y.manageDelete.disabled=t===0,y.manageDelete.textContent=t>0?`取下所选 (${t})`:"取下所选",y.manageSelectAll.disabled=n===0,y.manageSelectAll.textContent=n>0&&t===n?"取消全选":"全选"}function Mp(){for(const t of[..._.manageSelection])dn(t)||_.manageSelection.delete(t);if(y.manageList.replaceChildren(),_.photos.length===0){const t=document.createElement("p");t.className="manage-empty",t.textContent="树上的回忆星都被取下来了，重新添加一段回忆吧。",y.manageList.append(t),Ac();return}const n=document.createDocumentFragment();for(const t of _.photos){const e=document.createElement("label");e.className="manage-item",e.dataset.photoId=t.id;const i=document.createElement("input");i.type="checkbox",i.className="manage-check",i.checked=_.manageSelection.has(t.id),i.setAttribute("aria-label",`选择：${t.caption||"我们的回忆"}`);const r=document.createElement("span");r.className="manage-thumb";const s=document.createElement("img");s.src=t.src,s.alt="",s.loading="lazy",s.decoding="async",r.append(s);const o=document.createElement("span");o.className="manage-badge",o.textContent=t.kind==="video"?"视频":"照片",r.append(o);const a=document.createElement("span");a.className="manage-copy";const l=document.createElement("strong");l.textContent=t.caption||"我们的回忆";const c=document.createElement("small");c.textContent=t.kind==="video"?"视频回忆":"照片回忆",a.append(l,c),e.append(i,r,a),e.classList.toggle("is-selected",i.checked),n.append(e)}y.manageList.append(n),Ac()}function yp(){_.entranceOpen||(_.lightboxPhotoId&&Yn({restoreFocus:!1}),_.manageOpen=!0,_.manageSelection.clear(),Mp(),y.manageModal.classList.add("is-open"),y.manageModal.setAttribute("aria-hidden","false"),Pn(),Un(),window.requestAnimationFrame(()=>{y.manageClose.focus({preventScroll:!0})}))}function li({restoreFocus:n=!0}={}){_.manageOpen&&(_.manageOpen=!1,_.manageSelection.clear(),y.manageModal.classList.remove("is-open"),y.manageModal.setAttribute("aria-hidden","true"),Pn(),n&&y.btnManage&&document.contains(y.btnManage)&&y.btnManage.focus({preventScroll:!0}))}function Z1(){try{const n=window.localStorage.getItem(wc);if(!n)return null;const t=JSON.parse(n);if(!t||typeof t!="object")return null;const e={title:typeof t.title=="string"?t.title.trim().slice(0,40):"",from:typeof t.from=="string"?t.from.trim().slice(0,24):"",to:typeof t.to=="string"?t.to.trim().slice(0,24):"",message:typeof t.message=="string"?t.message.trim().slice(0,180):""};return e.title||e.from||e.to||e.message?e:null}catch{return null}}function zs(n){try{n?window.localStorage.setItem(wc,JSON.stringify(n)):window.localStorage.removeItem(wc)}catch{}}function Sp(){_.giftMeta=null,zs(null),ks()}function ks(){if(Ys(),!y.giftNote)return;const n=_.giftMeta;if(!n||!n.title&&!n.from&&!n.to&&!n.message){y.giftNote.replaceChildren(),y.giftNote.classList.add("is-hidden");return}const t=n.from||n.to?`${n.from||"一位朋友"} 送给 ${n.to||"你"}`:n.title||"星夜礼物",e=n.message||(n.from||n.to?n.title:"");y.giftNote.replaceChildren();const i=document.createElement("strong");if(i.textContent=t,y.giftNote.append(i),e){const r=document.createElement("span");r.textContent=e,y.giftNote.append(r)}y.giftNote.classList.remove("is-hidden")}function Ys(){if(!y.giftDedication)return;const n=_.giftMeta||{},t=(n.to||"").trim(),e=(n.title||"").trim(),i=(n.message||"").trim(),r=(n.from||"").trim(),s=t.replace(/^to[\s:：-]*/i,"").trim()||t,o=r.replace(/^[—–-]+\s*/,"").trim()||r,a=!!(t||e||i||r);y.giftDedication.classList.toggle("is-hidden",!a),y.giftDedication.classList.toggle("is-visible",a),y.giftDedication.classList.toggle("is-long",i.length>70),y.giftDedication.classList.toggle("is-very-long",i.length>140),y.giftDedicationTo.textContent=t?`To ${s}`:"",y.giftDedicationTitle.textContent=e,y.giftDedicationMessage.textContent=i,y.giftDedicationFrom.textContent=r?`— ${o}`:"",y.giftDedicationTo.classList.toggle("is-empty",!t),y.giftDedicationTitle.classList.toggle("is-empty",!e),y.giftDedicationMessage.classList.toggle("is-empty",!i),y.giftDedicationFrom.classList.toggle("is-empty",!r),y.giftDedication.setAttribute("aria-hidden",a?"false":"true"),a&&$s(_.treeShowActive?Dt?.getTreeGrowProgress?.()??0:1)}function $s(n){if(!y.giftDedication||y.giftDedication.classList.contains("is-hidden"))return;const t=ie(n,0,1),e=(i,r,s=14)=>{const o=ie(r,0,1);i.style.opacity=o.toFixed(3),i.style.transform=`translateY(${((1-o)*s).toFixed(2)}px)`};e(y.giftDedicationTo,(t-.13)/.22,12),e(y.giftDedicationTitle,(t-.24)/.26,16),e(y.giftDedicationMessage,(t-.46)/.3,16),e(y.giftDedicationFrom,(t-.74)/.22,12)}function J1(){const n=_.giftMeta||{};y.giftName.value=n.title||"",y.giftTo.value=n.to||"",y.giftFrom.value=n.from||"",y.giftMessage.value=n.message||"";const t=_.photos.length;y.giftSummary.textContent=t===0?"这棵树上暂时没有照片或视频，也可以直接送出只有圣诞树、音乐和祝福的礼物。":`当前有 ${t} 段回忆：照片、视频原文件、位置和标题都会装进礼物文件。`,y.giftExport.textContent=t>0?`保存礼物文件 (${t} 段回忆)`:"保存礼物文件",y.giftExportStatus.textContent="",Oe()}function Wi(n,t=null){_.giftBusy=n,y.giftExport.disabled=n,y.giftImport.disabled=n,t!==null&&(y.giftExportStatus.textContent=t),Oe()}function Cc(){_.entranceOpen||(_.lightboxPhotoId&&Yn({restoreFocus:!1}),_.manageOpen&&li({restoreFocus:!1}),_.giftOpen=!0,_.cloudMessage="",J1(),y.giftModal.classList.add("is-open"),y.giftModal.setAttribute("aria-hidden","false"),Pn(),Un(),window.requestAnimationFrame(()=>{y.giftClose.focus({preventScroll:!0})}))}function Ur({restoreFocus:n=!0}={}){_.giftOpen&&(_.giftBusy||(_.giftOpen=!1,y.giftModal.classList.remove("is-open"),y.giftModal.setAttribute("aria-hidden","true"),Pn(),n&&y.btnGift&&document.contains(y.btnGift)&&y.btnGift.focus({preventScroll:!0})))}function wp(){return{title:y.giftName.value.trim().slice(0,40),from:y.giftFrom.value.trim().slice(0,24),to:y.giftTo.value.trim().slice(0,24),message:y.giftMessage.value.trim().slice(0,180)}}function bp(n,t="export",{focus:e=!0}={}){const r=[[n.title,"礼物名字",y.giftName],[n.to,"给谁（收礼物的人）",y.giftTo],[n.from,"你的名字（送礼物的人）",y.giftFrom],[n.message,"写一句祝福",y.giftMessage]].filter(([o])=>!String(o||"").trim());if(r.length===0)return t==="cloud"?(_.cloudMessage="",Oe()):y.giftExportStatus.textContent="",!0;const s=`送礼前请先写好：${r.map(([,o])=>o).join("、")}。`;return t==="cloud"?(_.cloudMessage=s,Oe()):y.giftExportStatus.textContent=s,re(s,4200),e&&r[0][2]&&r[0][2].focus({preventScroll:!1}),!1}async function Ep(){if(_.giftBusy)return;const n=_.giftOpen?wp():_.giftMeta||{title:"星夜礼物"};if(bp(n,"export")){_.giftMeta=n,zs(n),ks(),Wi(!0,_.photos.length===0?"正在把祝福装进礼物…":"正在把照片、视频和祝福装进礼物…");try{const t=new Map;for(const a of _.photos){if(a.kind!=="video")continue;let l=a.videoBlob;if(l instanceof Blob||(l=await uh(a.id)),!(l instanceof Blob))throw new Error(`视频「${a.caption||"未命名"}」没有找到原文件`);t.set(a.id,{bytes:new Uint8Array(await l.arrayBuffer()),type:l.type||"video/mp4"})}const e=b1({photos:_.photos,stationCount:_.stationCount,meta:n,videoBytes:t}),i=T1(n),r=new Blob([e],{type:"application/zip"}),s=URL.createObjectURL(r),o=document.createElement("a");o.href=s,o.download=i,o.style.display="none",document.body.append(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),6e4),_.giftMeta=n,zs(n),ks(),y.giftExportStatus.textContent=_.photos.length===0?`已保存礼物文件（不含照片和视频，只有圣诞树、音乐和祝福）。把它发给${n.to||"对方"}吧。`:`已保存礼物文件（${_.photos.length} 段回忆）。把它发给${n.to||"对方"}吧。`,re(_.photos.length===0?"礼物文件已保存 · 只有圣诞树和祝福":`礼物文件已保存 · ${_.photos.length} 段回忆`,4200)}catch(t){const e=t?.message||"礼物打包失败";y.giftExportStatus.textContent=e,re(e,4600)}finally{Wi(!1)}}}function Tp(){_.giftBusy||(y.giftFileInput.value="",y.giftFileInput.click())}async function _h(n){const t=[];let e=0;for(const r of n.photos){if(t.length>=Lr){e+=1;continue}try{const s=await ma(r.src),o={...r,image:s,sample:!1,kind:r.kind==="video"?"video":"photo",caption:ga(r.caption||"")||"我们的回忆"};o.kind==="video"&&r.videoBlob instanceof Blob&&(o.videoBlob=r.videoBlob),t.push(o)}catch{e+=1}}if(t.length===0&&n.photos.length>0)throw new Error("礼物里的图片都读不出来，当前这棵树没有改变");_.treeReplacing=!0,_.lightboxPhotoId&&Yn({restoreFocus:!1}),_.manageOpen&&li({restoreFocus:!1});for(const r of _.photos)r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null),r.sample||await fh(r.id).catch(()=>{});_.photos=[],_.selectedPhotoId=null,Dt?.setSelectedPhoto(null),Hs(),_.stationCount=Math.max(na,Math.min(10,Number.isInteger(n.stationCount)?n.stationCount:na));const i=new Set;for(const r of t){(!r.id||i.has(r.id))&&(r.id=Pd("gift")),i.add(r.id);const s=Ud(r,_.photos,_.stationCount);if(!s){e+=1;continue}_.photos.push(s.photo),_.stationCount=s.stationCount,await Sa(s.photo)||(_.persistFailed=!0)}return _.giftMeta=n.meta&&(n.meta.title||n.meta.from||n.meta.to||n.meta.message)?{...n.meta}:null,zs(_.giftMeta),Ks({focusStation:0,animated:!1}),_.treeReplacing=!1,{added:_.photos.length,failed:e}}async function Ap(){const n=y.giftFileInput.files?.[0];if(!(!n||_.giftBusy)){Wi(!0,"正在读取礼物文件…");try{if(n.size>Qd)throw new Error("礼物文件太大，无法在这台设备上打开");const t=new Uint8Array(await n.arrayBuffer()),e=E1(t);if(_.photos.length>0&&!window.confirm(`收下这份礼物会替换树上现有的 ${_.photos.length} 段回忆。

如果现有的树也要留着，请先取消并保存一份自己的礼物文件。

继续收下吗？`)){y.giftExportStatus.textContent="已取消，当前这棵树没有改变。";return}Zs({updateUrl:!0}),y.giftExportStatus.textContent=e.photos.length?`正在把 ${e.photos.length} 段回忆挂上树…`:"正在打开这份只有圣诞树和祝福的礼物…";const i=await _h(e);Wi(!1),Ur({restoreFocus:!1});const r=e.meta.message||e.meta.title;re(i.failed>0?`礼物收下了，但有 ${i.failed} 段回忆没能读取`:r?`收到礼物：${r}`:"礼物收下了，星星都挂好了",5200)}catch(t){const e=t?.message||"礼物文件打不开";y.giftExportStatus.textContent=e,Wi(!1),re(e,4600)}finally{_.giftBusy=!1,y.giftExport.disabled=!1,y.giftImport.disabled=!1,y.giftFileInput.value=""}}}function xh(n){try{const t=new URL(window.location.href);t.searchParams.delete("tree"),t.hash=n?`t=${n}`:"",window.history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function Zs({updateUrl:n=!1}={}){_.cloud=null,_.cloudPending=!1,_.cloudMessage="",n&&xh(""),Oe()}function Oe(){if(!y.giftCloudCreate)return;const n=!!(_.cloud&&_.cloud.code);y.giftCloudResult.classList.toggle("is-hidden",!n),y.giftCloudNew.classList.add("is-hidden"),y.giftCloudCreate.textContent=n?"重新生成并复制礼物链接":"生成并复制礼物链接";const t=!!(_.giftBusy||_.cloudBusy);y.giftCloudCreate.disabled=t,y.giftCloudNew.disabled=!0,y.giftCopy.disabled=!n||t,n&&(y.giftLink.value=lp(_.cloud.code)),_.cloudBusy?y.giftCloudStatus.textContent=_.cloudMessage||"正在把照片和视频上传到礼物链接…":_.cloudMessage?y.giftCloudStatus.textContent=_.cloudMessage:n?y.giftCloudStatus.textContent="这是一条礼物快照链接：对方打开即可观看；对方添加照片或视频后，可以再生成一条新链接发回来。":y.giftCloudStatus.textContent=""}async function Cp(){if(!_.cloud||!_.cloud.code)return!1;const n=lp(_.cloud.code);let t=!1;try{navigator.clipboard&&navigator.clipboard.writeText&&(await Promise.race([navigator.clipboard.writeText(n),new Promise((e,i)=>window.setTimeout(()=>i(new Error("clipboard timeout")),1200))]),t=!0)}catch{t=!1}if(!t)try{y.giftLink.focus({preventScroll:!0}),y.giftLink.select(),t=document.execCommand("copy")}catch{t=!1}return t}async function Ef(n){if(n.videoBlob instanceof Blob)return n.videoBlob;const t=await uh(n.id);return t instanceof Blob&&(n.videoBlob=t),t instanceof Blob?t:null}function Mh(){!_.cloud||!_.cloud.code||(_.cloudMessage="这棵树有新改动。再点「重新生成并复制礼物链接」，对方才能打开看到更新后的树。",_.giftOpen&&Oe())}async function Rc(){if(_.giftBusy||_.cloudBusy)return;const n=_.giftOpen?wp():_.giftMeta||{title:"星夜礼物"};if(bp(n,"cloud")){_.giftMeta=n,zs(n),ks(),Wi(!0),_.cloudBusy=!0,_.cloudMessage="正在准备礼物链接…",Oe();try{let t=0;for(const o of _.photos){const a=o.kind==="video"?await Ef(o):null;if(o.kind==="video"&&!a)throw new Error(`视频「${o.caption||"未命名"}」没有找到原文件`);t+=L1(o.src,a)}if(t>vf){const o=Math.round(vf/1024/1024);throw new Error(`一条礼物链接最多装 ${o} MB 的照片和视频（这棵树约 ${(t/1024/1024).toFixed(1)} MB）。更大的视频请用「保存礼物文件」。`)}for(let o=0;o<_.photos.length;o+=1){const a=_.photos[o];if(a.linkMedia&&a.linkMedia.coverUrl&&(a.kind!=="video"||a.linkMedia.videoUrl))continue;_.cloudMessage=`正在上传 ${o+1} / ${_.photos.length} 段回忆…`,Oe();const c=a.kind==="video"?await Ef(a):null;a.linkMedia=await I1({src:a.src,kind:a.kind,videoBlob:c,id:`${a.id||"memory"}-${o}`,onProgress:h=>{_.cloudMessage=`正在上传 ${o+1} / ${_.photos.length} 段回忆 · ${h==="video"?"视频原文件":"封面"}…`,Oe()}})}const e=D1({photos:_.photos.map(o=>({...o,linkMedia:o.linkMedia})),stationCount:_.stationCount,meta:n}),i=N1(e);_.cloud={code:i},xh(i),_.cloudMessage="正在生成并复制链接…",Oe();const r=await Cp(),s=r?"礼物链接已复制。":"请点上面的输入框或「复制链接」手动复制。";_.cloudMessage=_.photos.length===0?`${s}这份礼物不含照片和视频：对方打开后会看到会播放音乐的圣诞树和你的祝福，也可以继续添加自己的照片或视频。`:`${s}对方打开就能看到这棵树；对方可以继续添加照片或视频，再重新生成一条新链接发回来。链接里的媒体由第三方匿名文件托管保存，请只发给信任的人。`,re(_.photos.length===0?r?"在线礼物链接已复制 · 不含照片视频":"在线礼物链接已生成 · 不含照片视频":r?"在线礼物链接已复制":"在线礼物链接已生成",4200)}catch(t){_.cloudMessage=t?.message||"生成礼物链接失败",re(_.cloudMessage,5400)}finally{_.cloudBusy=!1,Wi(!1),Oe()}}}async function Tf({fromBootLink:n=!1}={}){const t=cp();if(!t)return!1;re("正在打开礼物链接…",1e4);try{const e=await z1(t);if(_.photos.length>0&&!window.confirm(`打开这条礼物链接会替换当前浏览器里的 ${_.photos.length} 段回忆。

如果原来的树也要留着，请先取消并保存一份自己的礼物文件。

继续打开吗？`))return _.cloudMessage="已取消，当前这棵树没有改变。",Oe(),!1;Zs({updateUrl:!1}),await _h(e),_.cloud={code:t},xh(t),_.cloudMessage="礼物链接已打开。想继续添加就点「添加回忆」；加完后点礼物图标，再「重新生成并复制礼物链接」发出去。",Oe();let i=!1;return n&&(_.initialExperienceStarted?i=Lp():(_.pendingSharedGiftShow=!0,oa(),i=!0)),i||(_.entranceOpen&&$i(),re("礼物链接已打开，可以继续添加照片或视频",4400)),!0}catch(e){return n&&(_.bootLinkFailed=!0),_.cloudMessage=e?.message||"这份礼物链接打不开",Oe(),n&&oa(),re(`礼物链接打不开：${_.cloudMessage}`,5600),!1}}function Rp(){const n=new Set(_.manageSelection);if(n.size===0)return;_.lightboxPhotoId&&Yn({restoreFocus:!1});for(const i of n){const r=dn(i);r&&(r.sample||fh(i).catch(()=>{}),r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null))}_.photos=_.photos.filter(i=>!n.has(i.id)),_.stationCount=Fd(_.photos,_.stationCount),_.photos.length===0?(Sp(),Zs({updateUrl:!0})):Mh(),_.manageSelection.clear(),_.selectedPhotoId&&n.has(_.selectedPhotoId)&&(_.selectedPhotoId=null,Dt.setSelectedPhoto(null),Hs());let t=ie(_.activeStation,0,_.stationCount-1);if(Xs(_.photos,_.stationCount)[t]===0){const i=Nd(_.photos,_.stationCount,t);t=i>=0?i:0}Ks({focusStation:t,animated:!0}),li({restoreFocus:!0}),re(`已取下 ${n.size} 段回忆`)}function Pp(n){y.entranceError.textContent=n,y.entranceError.classList.remove("is-hidden")}function sa(){y.entranceError.classList.add("is-hidden"),y.entranceError.textContent=""}function zi(n){const t=y.enterCamera.querySelector("span");y.enterCamera.disabled=n,y.enterBrowse.disabled=n,y.enterCamera.classList.toggle("is-busy",n),y.enterCamera.setAttribute("aria-busy",n?"true":"false"),t&&(t.textContent=n?"正在打开摄像头…":"开启手势 · 进入星海")}function $i(){_.entranceOpen&&(_.treeShowActive&&(_.autoEnterAfterTreeShow=!1,Js()),_.entranceOpen=!1,y.entrance.classList.add("is-closed"),y.entrance.setAttribute("aria-hidden","true"),document.body.classList.remove("entrance-open"),document.body.classList.add("ui-reveal"),window.setTimeout(()=>{y.entrance.hidden=!0},900),Pn(),H1(),Jr().catch(()=>{}))}function Js(){const n=_.treeShowActive;_.treeShowActive=!1,Dt?.finishTreeShow(),document.body.classList.remove("tree-show-active"),y.skipTreeShow?.setAttribute("aria-hidden","true"),y.skipTreeShow?.blur?.(),y.merryChristmas?.classList.add("is-visible"),$s(1),n&&y.entrance?.setAttribute("aria-hidden","false"),_.autoEnterAfterTreeShow&&(_.autoEnterAfterTreeShow=!1,_.entranceOpen&&$i())}function Lp(){return!Dt||!_.entranceOpen?!1:(_.treeTheme!=="silver"&&(_.treeTheme="silver",Dt.setTreeTheme("silver"),dp(),Vi()),_.autoEnterAfterTreeShow=!0,_.treeShowActive=!0,y.entrance.hidden=!1,y.entrance.classList.remove("is-closed"),y.entrance.setAttribute("aria-hidden","false"),document.body.classList.add("entrance-open","tree-show-active"),y.merryChristmas.classList.remove("is-visible"),y.toast?.classList.remove("is-visible"),window.clearTimeout(yc),Dt.startTreeShow(),Ys(),y.skipTreeShow.setAttribute("aria-hidden","false"),y.boot&&(y.boot.classList.add("is-done"),y.boot.hidden=!0),!0)}function Ip(){y.boot&&(y.boot.classList.add("is-done"),y.boot.hidden=!0)}function oa(){if(y.musicGateTitle)if(_.bootGiftLink){const n=(_.giftMeta?.to||"").trim(),t=(_.giftMeta?.title||"").trim();y.musicGateTitle.textContent=n?`给${n}的星夜礼物`:"有人送你一棵星夜圣诞树",_.bootLinkFailed?y.musicGateText.textContent="这份礼物链接暂时没能打开；点一下仍可以开启音乐、看普通的星夜开场。":_.linkHydrating?y.musicGateText.textContent="正在准备礼物…点一下开启音乐，专属开场马上开始。":y.musicGateText.textContent=`${t?`「${t}」`:"专属礼物"}已经准备好——轻触开启 Jingle Bells，看它慢慢亮起来。`,y.musicGateStart.textContent=_.linkHydrating?"♪ 开启音乐 · 正在准备礼物…":_.bootLinkFailed?"♪ 开启音乐 · 开始看树":"♪ 开启音乐 · 打开礼物"}else y.musicGateTitle.textContent="轻触，开启音乐与星夜",y.musicGateText.textContent="浏览器需要先轻触一下，才能让 Jingle Bells 在树亮起时响起。",y.musicGateStart.textContent="♪ 开启音乐 · 开始看树"}function Dp(){_.audioGateOpen=!0,_.gateBusy=!1,document.body.classList.add("audio-gate-open"),Ip(),y.musicGate?.classList.remove("is-hidden"),y.musicGate?.setAttribute("aria-hidden","false"),y.skipTreeShow?.setAttribute("aria-hidden","true"),y.musicGateStatus&&(y.musicGateStatus.textContent="",y.musicGateStatus.classList.remove("is-error")),y.musicGateStart&&(y.musicGateStart.disabled=!1,y.musicGateStart.classList.remove("is-busy")),oa(),window.requestAnimationFrame(()=>{_.audioGateOpen&&y.musicGateStart?.focus({preventScroll:!0})})}function K1(){_.audioGateOpen=!1,document.body.classList.remove("audio-gate-open"),y.musicGate?.classList.add("is-hidden"),y.musicGate?.setAttribute("aria-hidden","true"),y.musicGateStatus&&(y.musicGateStatus.textContent="",y.musicGateStatus.classList.remove("is-error"))}function Gs(){return _.initialExperienceStarted?!1:(_.initialExperienceStarted=!0,K1(),Ip(),_.pendingSharedGiftShow&&(_.pendingSharedGiftShow=!1,Lp())||(_.treeTheme==="silver"&&!gh()?(_.treeShowActive=!0,y.entrance.hidden=!1,y.entrance.classList.remove("is-closed"),y.entrance.setAttribute("aria-hidden","false"),document.body.classList.add("entrance-open","tree-show-active"),y.merryChristmas.classList.remove("is-visible"),Dt.startTreeShow(),Ys(),y.skipTreeShow.setAttribute("aria-hidden","false")):(_.treeTheme==="silver"?Dt.finishTreeShow():Dt.setTreeShowActive(!1),_.treeShowActive=!1,document.body.classList.remove("tree-show-active"),y.merryChristmas.classList.add("is-visible"),$s(1)),Vi()),!0)}async function Up(){if(_.gateBusy)return;if(!_.musicEnabled){Gs();return}if(_.gateBusy=!0,y.musicGateStart.disabled=!0,y.musicGateStart.classList.add("is-busy"),y.musicGateStatus.classList.remove("is-error"),y.musicGateStatus.textContent="正在开启音乐…",!await Jr({force:!0}).catch(()=>!1)){_.gateBusy=!1,y.musicGateStart.disabled=!1,y.musicGateStart.classList.remove("is-busy"),y.musicGateStatus.classList.add("is-error"),y.musicGateStatus.textContent="音乐暂时没有开始，请再轻触一次。";return}_.bootLinkPromise&&(y.musicGateStatus.textContent="音乐已开启，正在准备专属礼物…",await _.bootLinkPromise.catch(()=>{})),_.gateBusy=!1,y.musicGateStart.disabled=!1,y.musicGateStart.classList.remove("is-busy"),Gs()}async function j1(){_.gateBusy||(_.gateBusy=!0,_.musicEnabled=!1,vh(),xa(),_.bootLinkPromise&&(y.musicGateStatus.textContent="正在准备礼物…",await _.bootLinkPromise.catch(()=>{})),_.gateBusy=!1,Gs())}async function Af(){if(_.musicEnabled&&!await Jr().catch(()=>!1)&&_.musicEnabled){Dp();return}_.bootLinkPromise&&await _.bootLinkPromise.catch(()=>{}),Gs()}function Ma(){return _.cameraPhase==="requesting"||_.cameraPhase==="loading"}async function Q1(){if(_.lastCameraStart="entrance",_.cameraPhase==="active"){$i();return}if(!(Ma()||!en)){sa(),zi(!0);try{await en.start()}catch(n){_.entranceOpen&&Pp(Bd(n)),zi(!1)}}}async function Pc(){if(_.lastCameraStart="panel",!(Ma()||_.cameraPhase==="active"||!en))try{await en.start()}catch(n){_.cameraPhase!=="error"&&Lc("error",n)}}const tw=new Set(["requesting","loading","active"]);function yh(n=_.cameraPhase){return tw.has(n)}function Sh(n=_.cameraPhase){if(!y.btnCamera)return;const t=yh(n),e=n==="requesting"||n==="loading";y.btnCamera.classList.toggle("is-on",t),y.btnCamera.classList.toggle("is-off",!t),y.btnCamera.setAttribute("aria-pressed",String(t)),y.btnCamera.setAttribute("aria-label",t?e?"摄像头正在打开，点击可取消":"摄像头：开":"摄像头：关"),y.btnCamera.title=t?e?"取消打开摄像头":"关闭摄像头":"开启摄像头"}const Fp="starry-night-camera-preview-v1";function ew(){try{return window.localStorage.getItem(Fp)!=="shown"}catch{return!0}}function Np(){try{window.localStorage.setItem(Fp,_.cameraPreviewHidden?"hidden":"shown")}catch{}}function ya(){const n=!!_.cameraPreviewHidden;y.cameraPanel?.classList.toggle("is-preview-hidden",n);const t=_.cameraPhase==="active"&&n;y.showCameraPreview?.classList.toggle("is-visible",t),y.showCameraPreview?.setAttribute("aria-hidden",String(!t))}function nw(){_.cameraPhase==="active"&&(_.cameraPreviewHidden=!0,Np(),ya(),re("画面预览已关闭 · 手势识别仍在继续",2600))}function iw(){_.cameraPhase==="active"&&(_.cameraPreviewHidden=!1,Np(),ya(),re("已显示摄像头画面 · 手势继续识别",2400))}function aa(){if(!en)return;const n=Ma();en.stop(),re(n?"已取消打开摄像头":"摄像头已关闭，手势也一起停止",2400)}function Op(){if(!_.entranceOpen){if(yh()){aa();return}Pc()}}const rw={idle:y.cameraIdle,loading:y.cameraLoading,live:y.cameraLive,error:y.cameraError};function br(n,t={}){y.cameraPanel.dataset.state=n;for(const[e,i]of Object.entries(rw))i.classList.toggle("is-hidden",e!==n);n==="loading"&&(t.title&&(y.cameraLoadingTitle.textContent=t.title),t.text&&(y.cameraLoadingText.textContent=t.text))}function Hs(){if(!(_.cameraPhase==="active"&&!_.entranceOpen&&!_.lightboxPhotoId)){y.gestureSelection.classList.add("is-hidden");return}y.gestureSelection.classList.remove("is-hidden");const t=_.selectedPhotoId?dn(_.selectedPhotoId):null,e=_.photos.length===0;if(t){y.gestureThumb.hidden=!1,y.gestureThumb.getAttribute("src")!==t.src&&(y.gestureThumb.src=t.src),y.gestureThumb.alt="";const r=`已标记 · ${t.kind==="video"?"视频 · ":""}${t.caption||"我们的回忆"}`;y.gestureSelectionLabel.textContent!==r&&(y.gestureSelectionLabel.textContent=r);const s=t.kind==="video"?"比个 OK 播放这段视频":"比个 OK 打开这张照片";y.gestureSelectionHint.textContent!==s&&(y.gestureSelectionHint.textContent=s)}else{y.gestureThumb.hidden=!0,y.gestureSelectionLabel.textContent!=="手势后台运行中"&&(y.gestureSelectionLabel.textContent="手势后台运行中");const r=e?"先点右上角「添加回忆」，再用手势打开":"把想看的回忆星移到画面中央";y.gestureSelectionHint.textContent!==r&&(y.gestureSelectionHint.textContent=r)}}function sw(){if(!Dt)return;if(!(_.cameraPhase==="active"&&!_.entranceOpen&&!_.lightboxPhotoId)){_.selectedPhotoId!==null&&(_.selectedPhotoId=null,Dt.setSelectedPhoto(null)),Hs();return}const t=Dt.pickCenteredPhoto({currentId:_.selectedPhotoId});t!==_.selectedPhotoId&&(_.selectedPhotoId=t,Dt.setSelectedPhoto(t)),Hs()}function vs(n){const t=!!n;y.cameraPanel.classList.toggle("is-background",t),y.cameraPanel.setAttribute("aria-hidden","false"),y.cameraPanel.setAttribute("aria-label",t?"摄像头预览，手势在后台识别":"摄像头手势控制"),document.body.classList.toggle("gesture-background",t),t||(_.selectedPhotoId!==null&&(_.selectedPhotoId=null,Dt&&Dt.setSelectedPhoto(null)),Hs())}function ow(){if(_.cameraPhase!=="active"||_.entranceOpen||_.lightboxPhotoId)return;const n=dn(_.selectedPhotoId);if(!n){re(_.photos.length===0?"先点右上角「添加回忆」，把第一颗回忆星挂上去":"先把想看的回忆星移到画面中央，再比 OK");return}bh(n.id,{fromGesture:!0})}function Rr(n){let t="idle",e="伸出手掌，开始互动";n.hasHand?n.mode==="ok"?(t="ok",e="OK · 正在打开标记的回忆"):n.mode==="zoom-in"?(t="zoom-in",e="一根手指 · 正在放大"):n.mode==="zoom-out"?(t="zoom-out",e="握拳 · 正在缩小"):n.mode==="navigate"?(t="navigate",e=_.lightboxPhotoId?"观看中 · 同时移动照片":"斜着移动 · 同时转动和上下移动"):n.mode==="rotate"?(t="rotate",e=_.lightboxPhotoId?n.twoFinger?"观看中 · 双指左右挥动退出":"观看中 · 左右移动照片":"左右移动 · 转动星夜"):n.mode==="pan"?(t="pan",e=_.lightboxPhotoId?"观看中 · 上下移动照片":"上下移动 · 移动画面"):n.pointerActive?e=_.lightboxPhotoId?"观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出":"左右移动转动 · 上下移动画面":e="左右移动转动 · 握拳缩小":n.hadHand&&(e="把手放回画面里"),y.cameraLive.dataset.gesture=t,e!==_.gestureLabel&&(_.gestureLabel=e,y.camStatus.textContent=e)}function Lc(n,t){if(_.cameraPhase=n,Sh(n),ya(),n==="requesting"){vs(!1),br("loading",{title:"正在唤醒摄像头…",text:"请在浏览器弹窗中允许使用摄像头"}),_.entranceOpen&&(sa(),zi(!0));return}if(n==="loading"){vs(!1),br("loading",{title:"正在准备手势识别…",text:"第一次打开会下载约 18 MB 的手势模型并预热，之后会使用浏览器缓存；显卡不兼容时会自动切换兼容模式"}),_.entranceOpen&&zi(!0);return}if(n==="active"){_.cameraError=null,br("live"),vs(!0),zi(!1),Rr({hasHand:!1,hadHand:!1,mode:"idle"}),_.entranceOpen&&(sa(),$i()),en&&!en.workerReady?re("摄像头已打开 · 手势模型还在后台加载，先用触摸或鼠标也可以",5200):re(_.photos.length===0?"手势已在后台运行 · 先点右上角「添加回忆」":"手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开");return}if(n==="error"){const e=Bd(t);_.cameraError=e,y.cameraErrorText.textContent=e,vs(!1),br("error"),zi(!1),_.entranceOpen?Pp(e):re(e,4600);return}n==="stopped"&&(vs(!1),br("idle"),zi(!1),Rr({hasHand:!1,hadHand:!1,mode:"idle"}))}function Un(){_.gestureRotationAccum=0,_.gestureRotationSign=0}function Cf(n){if(_.manageOpen||_.giftOpen||_.themeOpen){Un(),Rr(n);return}if(_.lightboxPhotoId){const t=_.lightboxZoom>1.0001;n.hasHand&&n.waveTriggered?(_.gestureCooldownUntil=performance.now()+k1,Yn()):n.hasHand&&(n.mode==="zoom-in"||n.mode==="zoom-out")?Bp(n.zoom):n.hasHand&&t&&(!n.twoFinger&&n.rotate!==0&&Ic(-n.rotate/Od.rotateSensitivity,0),n.pan!==0&&Ic(0,n.pan)),Un(),Rr(n);return}if((!n.hasHand||n.resetting||n.paused||performance.now()<_.gestureCooldownUntil)&&Un(),!n.hasHand||performance.now()<_.gestureCooldownUntil){Rr(n);return}if(!_.entranceOpen&&n.hasHand)if(n.okTriggered)Un(),ow();else{const t=n.rotate!==0,e=n.pan!==0;t&&(Un(),Dt.rotateBy(n.rotate)),e&&(Un(),Dt.panByNormalized(n.pan,1)),!t&&!e&&n.zoom!==1&&(n.mode==="zoom-in"||n.mode==="zoom-out")&&Dt.zoomBy(n.zoom)}else(!n.hasHand||_.entranceOpen)&&Un();Rr(n)}async function aw(){_.photos=[],_.stationCount=na;const n=await XS();for(const t of n){if(_.photos.length>=Lr)break;if(!t||!t.src||_.photos.some(o=>o.id===t.id))continue;let e;try{e=await ma(t.src)}catch{continue}const i=t.kind==="video"?"video":"photo",r={id:t.id,src:t.src,caption:ga(t.caption||"")||"我们的回忆",sample:!1,kind:i,station:t.station,placement:t.placement,createdAt:t.createdAt||Date.now(),image:e};i==="video"&&t.videoBlob instanceof Blob&&(r.videoBlob=t.videoBlob);const s=Ud(r,_.photos,_.stationCount);s&&(_.photos.push(s.photo),_.stationCount=s.stationCount)}}function Ks({focusStation:n=null,animated:t=!0}={}){Dt.applyPhotos(_.photos,_.stationCount,{focusStation:n,immediate:!t,preserveStation:!0}),mp()}async function Sa(n){if(!n||n.sample)return!0;try{return await qS({id:n.id,caption:n.caption,src:n.src,kind:n.kind==="video"?"video":"photo",station:n.station,placement:n.placement,videoBlob:n.kind==="video"?n.videoBlob:null,createdAt:n.createdAt}),_.cloud&&_.cloud.code&&!_.treeReplacing&&Mh(),!0}catch{return!1}}async function wh(n){const t=Array.from(n||[]);if(t.length===0)return;if(_.uploadBusy){re("正在把回忆藏进星星，稍等一下…");return}const e=t.filter(f=>Gy(f));if(e.length===0){re("这些文件不是图片或视频，换 JPG / PNG / WebP / MP4 / WebM 试试。");return}const i=Math.max(0,Lr-_.photos.length);if(i===0){re(`星海里已经藏满 ${Lr} 段回忆啦，点开一颗星星可以把它取下来。`,4600);return}_.uploadBusy=!0,_.persistFailed=!1,y.btnUpload.disabled=!0;let r=e,s=0;r.length>i&&(s=r.length-i,r=r.slice(0,i));const o=[];let a=0,l="";for(const f of r){if(_.photos.length>=Lr){s+=1;continue}try{const d=await Xy(f),g=await ma(d.src);let v=Id(_.photos,_.stationCount);if(!v){s+=1;continue}_.photos.length===0&&v.station===Dt.getStationIndex()&&_.stationCount>1&&(v={station:(v.station+1)%_.stationCount,stationCount:v.stationCount});const m={id:Pd("memory"),src:d.src,caption:d.caption,sample:!1,kind:d.kind==="video"?"video":"photo",station:v.station,createdAt:d.createdAt,image:g};m.kind==="video"&&(m.videoBlob=d.videoBlob),_.photos.push(m),_.stationCount=v.stationCount,o.push(m),await Sa(m)||(_.persistFailed=!0)}catch(d){a+=1,!l&&d?.message&&(l=d.message)}}if(_.uploadBusy=!1,y.btnUpload.disabled=!1,o.length===0){l?re(`${l}。试试 JPG / PNG / WebP / MP4 / WebM 格式。`,4600):re("这些回忆没有添加成功，再试一次吧。");return}_.lightboxPhotoId&&Yn(),_.entranceOpen&&(sa(),$i()),Ks({focusStation:o[0].station,animated:!0}),Dt.beginReceiveRotation(o[0].id,{duration:1.9});const c=o.map(f=>f.id);Dt.launchPhotoMeteors(c,{startDelay:.3,stagger:c.length>8?.14:.22});const h=[];a>0&&h.push(`${a} 项读取失败${l?`（${l}）`:""}`),s>0&&h.push(`${s} 项超出容量未添加`),_.persistFailed&&h.push("浏览器没有保存成功，刷新后需要重新添加");let u=o.length===1?"流星划过 · 回忆正落进星星里":`流星划过 · ${o.length} 段回忆正落进星星里`;h.length>0&&(u+=`（${h.join("，")}）`),re(u,4600)}function ji(){if(window.clearTimeout(bi),bi=null,!Dr)return;const n=dn(Dr);if(Dr=null,!n)return;const t=(y.lightboxCaption.value.trim()||"我们的回忆").slice(0,fc);n.caption=t,_.lightboxPhotoId===n.id&&(y.lightboxCaption.value=t,y.lightboxImg.alt=t,n.kind==="video"&&y.lightboxVideo.setAttribute("aria-label",t||"视频")),Dt&&Dt.syncPhotoCards(_.photos,_.stationCount),n.sample||Sa(n).then(e=>{e||re("标题改好了，但浏览器没有保存成功。",3e3)})}function lw(){const n=y.lightboxViewport;if(!n)return{width:320,height:320};const t=Math.max(80,n.clientWidth-yf),e=Math.max(80,n.clientHeight-yf);let i=1;y.lightboxVideo&&!y.lightboxVideo.hidden&&y.lightboxVideo.videoWidth>0&&y.lightboxVideo.videoHeight>0?i=y.lightboxVideo.videoWidth/y.lightboxVideo.videoHeight:y.lightboxImg&&!y.lightboxImg.hidden&&y.lightboxImg.naturalWidth>0&&y.lightboxImg.naturalHeight>0&&(i=y.lightboxImg.naturalWidth/y.lightboxImg.naturalHeight),i=ie(i,.25,4);let r,s;return i>=1?(r=Math.min(t,e*i),s=r/i):(s=Math.min(e,t/i),r=s*i),{width:Math.max(1,r),height:Math.max(1,s)}}function Zi(n=null){if(!y.lightboxViewport||!y.lightboxImg)return;const t=ie(_.lightboxZoom,1,hp);_.lightboxZoom=t;const e=y.lightboxViewport,i=lw(),r=i.width*t,s=i.height*t;for(const a of[y.lightboxImg,y.lightboxVideo])a&&(a.style.width=`${r.toFixed(2)}px`,a.style.height=`${s.toFixed(2)}px`,a.style.transform="");const o=t>1.0001;e.classList.toggle("is-zoomed",o),n&&o?(e.scrollLeft=n.x*e.scrollWidth-e.clientWidth/2,e.scrollTop=n.y*e.scrollHeight-e.clientHeight/2):o||(e.scrollLeft=0,e.scrollTop=0)}function wa(){_.lightboxZoom=1,_.lightboxPanX=0,_.lightboxPanY=0,_.lightboxDrag=null,y.lightboxViewport?.classList.remove("is-panning"),Zi()}function Bp(n){if(!_.lightboxPhotoId||!Number.isFinite(n)||n<=0)return;const t=y.lightboxViewport;let e={x:.5,y:.5};t&&_.lightboxZoom>1.0001&&t.scrollWidth>0&&t.scrollHeight>0&&(e={x:(t.scrollLeft+t.clientWidth/2)/t.scrollWidth,y:(t.scrollTop+t.clientHeight/2)/t.scrollHeight});const i=ie(_.lightboxZoom*n,1,hp);Math.abs(i-_.lightboxZoom)<1e-5||(_.lightboxZoom=i,Zi(e))}function Ic(n,t){if(!_.lightboxPhotoId||_.lightboxZoom<=1.0001||!Number.isFinite(n)||!Number.isFinite(t))return;const e=y.lightboxViewport;e&&(e.scrollLeft-=n*e.clientWidth,e.scrollTop-=t*e.clientHeight)}function cw(n){if(!_.lightboxPhotoId||_.lightboxZoom<=1.0001)return;const t=y.lightboxViewport;if(t&&!(n.pointerType==="mouse"&&n.button!==0)){_.lightboxDrag={pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,scrollLeft:t.scrollLeft,scrollTop:t.scrollTop},t.classList.add("is-panning");try{y.lightboxImg.setPointerCapture(n.pointerId)}catch{}n.preventDefault()}}function hw(n){const t=_.lightboxDrag;if(!t||t.pointerId!==n.pointerId)return;const e=y.lightboxViewport;e&&(e.scrollLeft=t.scrollLeft-(n.clientX-t.startX),e.scrollTop=t.scrollTop-(n.clientY-t.startY),n.preventDefault())}function Rf(n){const t=_.lightboxDrag;if(!(!t||t.pointerId!==n.pointerId)){_.lightboxDrag=null,y.lightboxViewport?.classList.remove("is-panning");try{y.lightboxImg.releasePointerCapture(n.pointerId)}catch{}}}function zp(){if(!_.lightboxPhotoId)return;const n=dn(_.lightboxPhotoId);if(!n)return;const t=_.photos.findIndex(i=>i.id===n.id);y.lightboxCount.textContent=`${t+1} / ${_.photos.length}`,y.lightboxStation.textContent=n.kind==="video"?"视频回忆":"照片回忆";const e=_.photos.length<=1;y.lightboxPrev.disabled=e,y.lightboxNext.disabled=e}function ba({clearSource:n=!1}={}){const t=y.lightboxVideo;t&&(t.pause(),n&&(t.getAttribute("src")&&(t.removeAttribute("src"),t.removeAttribute("poster"),t.load()),t.dataset.photoId="",t.hidden=!0))}function Dc(n){y.lightboxVideo.hidden=!0,y.lightboxImg.hidden=!1,y.lightboxImg.src!==n.src&&(y.lightboxImg.src=n.src),y.lightboxImg.alt=n.caption||"视频封面",Zi()}async function uw(n){const t=++_.lightboxVideoToken;ba({clearSource:!0}),y.lightboxImg.hidden=!0,y.lightboxVideo.hidden=!1,y.lightboxVideo.dataset.photoId=n.id,y.lightboxVideo.poster=n.src;try{let e=n.videoBlob;if(e instanceof Blob||(e=await uh(n.id),e instanceof Blob&&(n.videoBlob=e)),t!==_.lightboxVideoToken||_.lightboxPhotoId!==n.id)return;if(!(e instanceof Blob)){Dc(n),re("这段视频的文件没有找到，只能先看封面。",3600);return}n.videoUrl||(n.videoUrl=URL.createObjectURL(e)),y.lightboxVideo.src=n.videoUrl,y.lightboxVideo.load();const i=y.lightboxVideo.play?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{t===_.lightboxVideoToken&&_.lightboxPhotoId===n.id&&(Dc(n),re("这段视频暂时无法播放，只能看到封面。",3600))}}function kp(){if(!_.lightboxPhotoId)return;const n=dn(_.lightboxPhotoId);n&&(n.kind==="video"?(y.lightbox.setAttribute("aria-label","查看视频"),y.lightboxVideo.setAttribute("aria-label",n.caption||"视频"),uw(n)):(_.lightboxVideoToken+=1,ba({clearSource:!0}),y.lightbox.setAttribute("aria-label","查看照片"),y.lightboxVideo.setAttribute("aria-label","视频"),y.lightboxImg.hidden=!1,y.lightboxImg.src!==n.src&&(y.lightboxImg.src=n.src),y.lightboxImg.alt=n.caption||"照片"),y.lightboxCaption.value=n.caption||"我们的回忆",y.lightboxCaption.title="点击可以修改回忆标题",zp(),Zi())}function bh(n,{fromGesture:t=!1}={}){!dn(n)||_.entranceOpen||(_.manageOpen&&li({restoreFocus:!1}),ji(),_.lightboxPhotoId=n,wa(),_.lightboxReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,kp(),window.clearTimeout(Hi),y.lightbox.classList.toggle("from-gesture",t),y.lightbox.classList.add("is-open"),t&&(Hi=window.setTimeout(()=>{y.lightbox.classList.remove("from-gesture"),Hi=null},700)),y.lightbox.setAttribute("aria-hidden","false"),Pn(),Ve(),window.requestAnimationFrame(()=>{y.lightboxClose.focus({preventScroll:!0}),_.lightboxPhotoId&&Zi()}))}function Yn({restoreFocus:n=!0,skipCaption:t=!1}={}){if(_.lightboxPhotoId){if(t||ji(),window.clearTimeout(bi),bi=null,Dr=null,_.lightboxPhotoId=null,_.lightboxVideoToken+=1,wa(),ba({clearSource:!0}),y.lightboxImg.hidden=!1,window.clearTimeout(Hi),Hi=null,y.lightbox.classList.remove("is-open","from-gesture"),y.lightbox.setAttribute("aria-hidden","true"),document.activeElement===y.lightboxCaption&&y.lightboxCaption.blur(),Pn(),n&&_.lightboxReturnFocus&&document.contains(_.lightboxReturnFocus)){const e=_.lightboxReturnFocus;typeof e.focus=="function"&&e.focus({preventScroll:!0})}_.lightboxReturnFocus=null}}function Vs(n){if(!_.lightboxPhotoId)return;ji();const t=_.photos.findIndex(i=>i.id===_.lightboxPhotoId);if(t<0||_.photos.length===0)return;const e=(t+n+_.photos.length)%_.photos.length;_.lightboxPhotoId=_.photos[e].id,wa(),kp(),y.lightboxCaption.blur(),dn(_.lightboxPhotoId)?.kind==="video"&&y.lightboxClose.focus({preventScroll:!0})}function Gp(){const n=_.lightboxPhotoId;if(!n)return;const t=dn(n);if(!t)return;window.clearTimeout(bi),bi=null,Dr=null,_.photos=_.photos.filter(r=>r.id!==n),t.sample||fh(n).catch(()=>{}),_.stationCount=Fd(_.photos,_.stationCount),_.lightboxPhotoId=null,_.lightboxVideoToken+=1,wa(),ba({clearSource:!0}),t.videoUrl&&(URL.revokeObjectURL(t.videoUrl),t.videoUrl=null),window.clearTimeout(Hi),Hi=null,y.lightbox.classList.remove("is-open","from-gesture"),y.lightbox.setAttribute("aria-hidden","true"),document.activeElement===y.lightboxCaption&&y.lightboxCaption.blur(),Pn();let e=ie(_.activeStation,0,_.stationCount-1);if(Xs(_.photos,_.stationCount)[e]===0){const r=Nd(_.photos,_.stationCount,e);e=r>=0?r:0}_.photos.length===0&&(Sp(),Zs({updateUrl:!0})),Ks({focusStation:e,animated:!0}),_.photos.length>0&&Mh(),re(_.photos.length===0?"回忆已取下，可以随时添上新的回忆星":"这段回忆已从星星里取回")}function fw(){const n=dn(_.lightboxPhotoId);n&&(Dr=n.id,window.clearTimeout(bi),bi=window.setTimeout(()=>ji(),420))}function dw(n){n.key==="Enter"&&(n.preventDefault(),y.lightboxCaption.blur(),ji())}function pw(){y.prevStation.addEventListener("click",()=>{Dt.rotateBy(ra),Ve()}),y.nextStation.addEventListener("click",()=>{Dt.rotateBy(-ra),Ve()}),y.zoomOut.addEventListener("click",()=>{Dt.zoomBy(1/1.16),Ve()}),y.zoomIn.addEventListener("click",()=>{Dt.zoomBy(1.16),Ve()}),y.zoomReadout.addEventListener("click",()=>{Dt.resetZoom(),Ve()}),y.btnUpload.addEventListener("click",()=>{y.fileInput.click()}),y.fileInput.addEventListener("change",()=>{const n=y.fileInput.files;n&&n.length>0&&wh(n),y.fileInput.value=""}),y.enterCamera.addEventListener("click",Q1),y.enterBrowse.addEventListener("click",()=>{Ma()||$i()}),y.startCamera.addEventListener("click",Pc),y.retryCamera.addEventListener("click",Pc),y.stopCamera.addEventListener("click",aa),y.gestureSelectionStop.addEventListener("click",aa),y.btnCamera.addEventListener("click",Op),y.hideCameraPreview.addEventListener("click",nw),y.showCameraPreview.addEventListener("click",iw),y.dismissCameraError.addEventListener("click",()=>{_.cameraPhase="idle",_.cameraError=null,br("idle"),Sh("idle")}),y.btnTheme.addEventListener("click",bc),y.enterTheme.addEventListener("click",bc),y.themeClose.addEventListener("click",()=>Xo()),y.themeModal.addEventListener("click",n=>{n.target===y.themeModal&&Xo()}),document.querySelectorAll("[data-tree-theme]").forEach(n=>{n.addEventListener("click",()=>{const t=n.dataset.treeTheme;Xo({restoreFocus:!1}),pp(t)})}),y.btnManage.addEventListener("click",yp),y.manageClose.addEventListener("click",()=>li()),y.manageCancel.addEventListener("click",()=>li()),y.manageDelete.addEventListener("click",Rp),y.manageSelectAll.addEventListener("click",()=>{const n=_.photos.length>0&&_.manageSelection.size===_.photos.length;_.manageSelection=n?new Set:new Set(_.photos.map(t=>t.id)),Mp()}),y.manageList.addEventListener("change",n=>{const t=n.target instanceof HTMLElement?n.target.closest(".manage-check"):null;if(!t)return;const e=t.closest(".manage-item"),i=e?.dataset.photoId;i&&(t.checked?_.manageSelection.add(i):_.manageSelection.delete(i),e.classList.toggle("is-selected",t.checked),Ac())}),y.manageModal.addEventListener("click",n=>{n.target===y.manageModal&&li()}),y.btnGift.addEventListener("click",Cc),y.enterGift.addEventListener("click",()=>{_.entranceOpen&&$i(),Cc()}),y.giftClose.addEventListener("click",()=>Ur()),y.giftCancel.addEventListener("click",()=>Ur()),y.giftModal.addEventListener("click",n=>{n.target===y.giftModal&&Ur()}),y.giftExport.addEventListener("click",Ep),y.giftImport.addEventListener("click",Tp),y.giftFileInput.addEventListener("change",Ap),y.giftCloudCreate.addEventListener("click",()=>Rc()),y.giftCloudNew.addEventListener("click",()=>Rc()),y.giftCopy.addEventListener("click",async()=>{const n=await Cp();_.cloud&&(_.cloudMessage=n?"链接已复制。这是当前树的快照；对方添加后需要再生成一条新链接发回来。":"浏览器没有允许自动复制，请点上面的输入框手动复制。",Oe())}),y.btnMusic.addEventListener("click",_p),y.bgMusic?.addEventListener("error",X1),document.addEventListener("pointerdown",wf,{passive:!0}),document.addEventListener("keydown",wf),y.musicGateStart.addEventListener("click",Up),y.musicGateSkip.addEventListener("click",j1),y.btnFullscreen.addEventListener("click",Hp),document.addEventListener("fullscreenchange",()=>{const n=!!document.fullscreenElement;y.btnFullscreen.title=n?"退出全屏":"全屏",y.btnFullscreen.setAttribute("aria-label",n?"退出全屏":"切换全屏")}),y.lightboxClose.addEventListener("click",()=>Yn()),y.lightboxPrev.addEventListener("click",()=>Vs(-1)),y.lightboxNext.addEventListener("click",()=>Vs(1)),y.lightboxDelete.addEventListener("click",Gp),y.lightboxCaption.addEventListener("input",fw),y.lightboxCaption.addEventListener("keydown",dw),y.lightboxCaption.addEventListener("blur",ji),y.lightboxImg.addEventListener("pointerdown",cw),y.lightboxImg.addEventListener("pointermove",hw),y.lightboxImg.addEventListener("pointerup",Rf),y.lightboxImg.addEventListener("pointercancel",Rf),y.lightboxVideo.addEventListener("loadedmetadata",()=>{_.lightboxPhotoId&&!y.lightboxVideo.hidden&&Zi()}),window.addEventListener("resize",()=>{_.lightboxPhotoId&&Zi()}),y.lightboxVideo.addEventListener("error",()=>{if(!y.lightboxVideo.getAttribute("src")||y.lightboxVideo.hidden)return;const n=dn(_.lightboxPhotoId);!n||n.kind!=="video"||(_.lightboxVideoToken+=1,Dc(n),re("这段视频在当前浏览器里播放不了，只能看到封面。",3600))}),y.lightbox.addEventListener("click",n=>{n.target===y.lightbox&&Yn()}),y.stage.addEventListener("pointerdown",Ve,!0),y.stage.addEventListener("wheel",Ve,{capture:!0,passive:!0}),y.skipTreeShow.addEventListener("click",Js),window.addEventListener("keydown",mw),window.addEventListener("dragenter",vw),window.addEventListener("dragover",_w),window.addEventListener("dragleave",xw),window.addEventListener("drop",Mw),window.addEventListener("beforeunload",()=>en?.stop())}function mw(n){if(_.audioGateOpen)return;if(_.treeShowActive){(n.key==="Escape"||n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Js());return}if(_.themeOpen){n.key==="Escape"&&(n.preventDefault(),Xo());return}const t=n.target,e=t instanceof HTMLElement&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable||t===y.lightboxVideo);if(_.giftOpen){n.key==="Escape"&&(n.preventDefault(),Ur());return}if(_.manageOpen){n.key==="Escape"&&(n.preventDefault(),li());return}if(_.lightboxPhotoId){if(n.key==="Escape"){n.preventDefault(),Yn();return}if(e)return;if(n.key==="c"||n.key==="C"){if(n.repeat)return;yh()&&aa();return}n.key==="ArrowLeft"?(n.preventDefault(),Vs(-1)):n.key==="ArrowRight"&&(n.preventDefault(),Vs(1));return}if(!(_.entranceOpen||e)&&!(n.ctrlKey||n.metaKey||n.altKey))if(n.key==="ArrowLeft")n.preventDefault(),Dt.rotateBy(ra),Ve();else if(n.key==="ArrowRight")n.preventDefault(),Dt.rotateBy(-ra),Ve();else if(n.key==="+"||n.key==="="){if(n.repeat)return;n.preventDefault(),Dt.zoomBy(1.16),Ve()}else if(n.key==="-"||n.key==="_"){if(n.repeat)return;n.preventDefault(),Dt.zoomBy(1/1.16),Ve()}else if(n.key==="ArrowUp")n.preventDefault(),Dt.panByWorld(-.38),Ve();else if(n.key==="ArrowDown")n.preventDefault(),Dt.panByWorld(.38),Ve();else if(n.key==="0")gw();else if(n.key==="u"||n.key==="U")n.repeat||y.fileInput.click();else if(n.key==="c"||n.key==="C"){if(n.repeat)return;Op()}else(n.key==="f"||n.key==="F")&&(n.repeat||Hp())}function gw(){Dt.resetZoom(),Ve()}async function Hp(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{re("当前浏览器没有允许进入全屏。")}}function Eh(n){const t=n.dataTransfer?.types;return!!t&&Array.from(t).includes("Files")}function vw(n){Eh(n)&&(n.preventDefault(),Es+=1,document.body.classList.add("is-dragging"))}function _w(n){Eh(n)&&(n.preventDefault(),n.dataTransfer&&(n.dataTransfer.dropEffect="copy"))}function xw(n){Eh(n)&&(Es=Math.max(0,Es-1),Es===0&&document.body.classList.remove("is-dragging"))}function Mw(n){n.dataTransfer&&(n.preventDefault(),Es=0,document.body.classList.remove("is-dragging"),!(_.giftOpen||_.manageOpen)&&n.dataTransfer.files&&n.dataTransfer.files.length>0&&wh(n.dataTransfer.files))}function yw(n){console.error(n),y.boot&&(y.boot.classList.add("is-done"),y.boot.hidden=!0),y.fatal.classList.remove("is-hidden"),n&&/webgl|context/i.test(String(n.message))&&(y.fatalText.textContent="这个浏览器无法启动 3D 场景。请换用较新的 Edge、Chrome 或 Safari，并确认已开启硬件加速。")}const Sw=["","已自动关闭实时阴影，保留泛光与圣诞树细节","已切换到流畅画面：关闭泛光并降低内部渲染分辨率","已启用最低负载模式：保留树、照片和真实背景，30 帧绘制"];function ww(){try{const n=Dt.renderer.getContext(),t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):"");if(/swiftshader|llvmpipe|software|basic render/i.test(e))return 3;if(window.matchMedia?.("(max-width: 720px)")?.matches)return 1;const r=navigator.hardwareConcurrency||8,s=navigator.deviceMemory||8,o=window.devicePixelRatio||1;return(r<=4||s<=4)&&o>=1.5?1:r<=2||s<=2?2:0}catch{return 0}}function Uc(n,{auto:t=!1}={}){if(!Dt)return 0;const e=Dt.quality,i=Dt.setQuality(n);return t&&i!==e&&re(Sw[i]||"已调整画面质量",3200),i}function bw(){if(Mf)return;Mf=!0;let n=performance.now(),t=performance.now(),e=0,i=0,r=0,s=t+1800,o=0;const a=l=>{window.requestAnimationFrame(a);const c=Math.max(0,l-n),h=Math.min(.05,c/1e3);if(n=l,en?.update(l),Dt.update(h,l/1e3,l),_.treeShowActive&&(Dt.getTreeShowProgress()>=.77&&y.merryChristmas?.classList.add("is-visible"),Dt.treeShowActive||Js()),$s(_.treeShowActive?Dt.getTreeGrowProgress?.()??1:1),Dt.render(l),sw(),e+=1,c>32&&c<1e3&&(i+=1),document.hidden){e=0,i=0,t=l;return}const u=l-t;if(u<1200)return;const f=e*1e3/u,d=e>0?i/e:0;if(e=0,i=0,t=l,!(u>3e3||l<s||l-o<2200)){if(Dt.quality>=3){r=0;return}f<44||d>.18?r+=1:r=Math.max(0,r-1),r>=2&&(r=0,o=l,s=l+1200,Uc(Dt.quality+1,{auto:!0}))}};window.requestAnimationFrame(a)}async function Ew(){const n=cp();_.musicEnabled=n?!0:V1(),_.treeTheme=G1(),_.cameraPreviewHidden=ew(),xa(),await aw(),_.bootGiftLink=!!n,_.linkHydrating=_.bootGiftLink,_.bootLinkPromise=_.bootGiftLink?new Promise(r=>{_.resolveBootLink=r}):null,_.giftMeta=Z1(),_.cloud=null;const t=_.stationCount;Dt=new IS(y.stage,{theme:_.treeTheme,onStationChange:q1,onPhotoClick:$1,onPhotoMove:bf,onZoomChange:Y1});const e=ww();e>0&&Uc(e);const i=_.treeTheme==="silver"&&!gh();_.treeTheme==="silver"?Dt.finishTreeShow():Dt.setTreeShowActive(!1),_.treeShowActive=!1,document.body.classList.remove("tree-show-active"),y.merryChristmas?.classList.toggle("is-visible",!i),en=new HS({video:y.camVideo,canvas:y.camCanvas,onFrame:Cf,onPhase:Lc,onVideoSize:(r,s)=>{y.camMedia.style.aspectRatio=`${r} / ${s}`},onError:r=>{Lc("error",r)}}),en.setPreviewEnabled(!1),Sh("idle"),ya(),Vi(),Ys(),pw(),_.stationCount=t,Dt.applyPhotos(_.photos,t,{focusStation:0,immediate:!0,preserveStation:!1}),_.activeStation=Dt.stationIndex,_.stationCount=Dt.stationCount,_.uiStationCount=0,xp(_.stationCount,_.activeStation),gp(Dt.targetScale),Pn(),bw(),window.setTimeout(()=>en?.prewarm(),900),Oe(),_.debug&&(window.__xmas={stage:Dt,camera:en,state:_,dom:y,refreshPhotos:Ks,handleFiles:wh,openLightbox:bh,closeLightbox:Yn,navigateLightbox:Vs,removeCurrentPhoto:Gp,finalizeCaption:ji,openManageModal:yp,closeManageModal:li,deleteSelectedPhotos:Rp,openGiftModal:Cc,closeGiftModal:Ur,exportGift:Ep,pickGiftFile:Tp,handleGiftFileInput:Ap,replaceTreeWithGift:_h,handleCloudCreate:Rc,hydrateCloudFromUrl:Tf,clearCloudState:Zs,updateCloudUi:Oe,toggleMusic:_p,startMusicIfEnabled:Jr,setRenderQuality:Uc,setTreeTheme:pp,openThemeModal:bc,zoomLightboxBy:Bp,panLightboxByNormalized:Ic,handleGestureFrame:Cf,handlePhotoMove:bf,startInitialExperience:Gs,bootExperience:Af,handleMusicGateStart:Up,showMusicGate:Dp}),_.bootGiftLink&&window.setTimeout(()=>{Tf({fromBootLink:!0}).catch(()=>{}).finally(()=>{_.linkHydrating=!1,_.resolveBootLink?.(),_.resolveBootLink=null,oa()})},80),Af().catch(()=>{})}Ew().catch(yw);
