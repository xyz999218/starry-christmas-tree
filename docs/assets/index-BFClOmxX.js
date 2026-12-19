(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hu="180",B_=0,Bd=1,k_=2,v0=1,x0=2,Hi=3,er=0,gn=1,Nn=2,Ki=0,Fs=1,Pe=2,kd=3,zd=4,z_=5,Hr=100,V_=101,H_=102,G_=103,W_=104,X_=200,Y_=201,q_=202,j_=203,bh=204,Eh=205,$_=206,K_=207,Z_=208,J_=209,Q_=210,tv=211,ev=212,nv=213,iv=214,wh=0,Th=1,Ah=2,Xs=3,Ch=4,Rh=5,Ph=6,Lh=7,y0=0,rv=1,sv=2,vr=0,S0=1,M0=2,b0=3,Gu=4,E0=5,w0=6,T0=7,A0=300,Ys=301,qs=302,Ih=303,Dh=304,zl=306,Uh=1e3,Xr=1001,Nh=1002,di=1003,ov=1004,Ea=1005,Zn=1006,bc=1007,qi=1008,Pi=1009,C0=1010,R0=1011,Ko=1012,Wu=1013,Jr=1014,ji=1015,Ci=1016,Xu=1017,Yu=1018,Zo=1020,P0=35902,L0=35899,I0=1021,D0=1022,ui=1023,Jo=1026,Qo=1027,U0=1028,qu=1029,N0=1030,ju=1031,$u=1033,cl=33776,hl=33777,ul=33778,fl=33779,Fh=35840,Oh=35841,Bh=35842,kh=35843,zh=36196,Vh=37492,Hh=37496,Gh=37808,Wh=37809,Xh=37810,Yh=37811,qh=37812,jh=37813,$h=37814,Kh=37815,Zh=37816,Jh=37817,Qh=37818,tu=37819,eu=37820,nu=37821,iu=36492,ru=36494,su=36495,ou=36283,au=36284,lu=36285,cu=36286,av=3200,lv=3201,F0=0,cv=1,mr="",pn="srgb",js="srgb-linear",Sl="linear",ge="srgb",os=7680,Vd=519,hv=512,uv=513,fv=514,O0=515,dv=516,pv=517,mv=518,gv=519,hu=35044,Hd="300 es",Ti=2e3,Ml=2001;class ho{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gd=1234567;const Vo=Math.PI/180,ta=180/Math.PI;function Ri(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function se(e,t,n){return Math.max(t,Math.min(n,e))}function Ku(e,t){return(e%t+t)%t}function _v(e,t,n,i,r){return i+(e-t)*(r-i)/(n-t)}function vv(e,t,n){return e!==t?(n-e)/(t-e):0}function Ho(e,t,n){return(1-n)*e+n*t}function xv(e,t,n,i){return Ho(e,t,1-Math.exp(-n*i))}function yv(e,t=1){return t-Math.abs(Ku(e,t*2)-t)}function Sv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Mv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function bv(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ev(e,t){return e+Math.random()*(t-e)}function wv(e){return e*(.5-Math.random())}function Tv(e){e!==void 0&&(Gd=e);let t=Gd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Av(e){return e*Vo}function Cv(e){return e*ta}function Rv(e){return(e&e-1)===0&&e!==0}function Pv(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Lv(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Iv(e,t,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":e.set(a*h,l*u,l*f,a*c);break;case"YZY":e.set(l*f,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*f,a*h,a*c);break;case"XZX":e.set(a*h,l*g,l*d,a*c);break;case"YXY":e.set(l*d,a*h,l*g,a*c);break;case"ZYZ":e.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function hi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function _e(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const Zu={DEG2RAD:Vo,RAD2DEG:ta,generateUUID:Ri,clamp:se,euclideanModulo:Ku,mapLinear:_v,inverseLerp:vv,lerp:Ho,damp:xv,pingpong:yv,smoothstep:Sv,smootherstep:Mv,randInt:bv,randFloat:Ev,randFloatSpread:wv,seededRandom:Tv,degToRad:Av,radToDeg:Cv,isPowerOfTwo:Rv,ceilPowerOfTwo:Pv,floorPowerOfTwo:Lv,setQuaternionFromProperEuler:Iv,normalize:_e,denormalize:hi};class ot{constructor(t=0,n=0){ot.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class uo{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=d,t[n+2]=g,t[n+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*_,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const L=Math.sqrt(b),R=Math.atan2(L,p*w);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}const y=a*w;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+_*y,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[n]=a*g+h*u+l*d-c*f,t[n+1]=l*g+h*f+c*u-a*d,t[n+2]=c*g+h*d+a*f-l*u,t[n+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*r+n*this._y,this._z=d*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,n=0,i=0){C.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Wd.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ec=new C,Wd=new uo;class ee{constructor(t,n,i,r,s,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=r[0],m=r[3],p=r[6],w=r[1],b=r[4],y=r[7],L=r[2],R=r[5],P=r[8];return s[0]=o*_+a*w+l*L,s[3]=o*m+a*b+l*R,s[6]=o*p+a*y+l*P,s[1]=c*_+h*w+u*L,s[4]=c*m+h*b+u*R,s[7]=c*p+h*y+u*P,s[2]=f*_+d*w+g*L,s[5]=f*m+d*b+g*R,s[8]=f*p+d*y+g*P,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=n*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(r*c-h*i)*_,t[2]=(a*i-r*o)*_,t[3]=f*_,t[4]=(h*n-r*l)*_,t[5]=(r*s-a*n)*_,t[6]=d*_,t[7]=(i*l-c*n)*_,t[8]=(o*n-i*s)*_,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(wc.makeScale(t,n)),this}rotate(t){return this.premultiply(wc.makeRotation(-t)),this}translate(t,n){return this.premultiply(wc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wc=new ee;function B0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Dv(){const e=bl("canvas");return e.style.display="block",e}const Xd={};function ea(e){e in Xd||(Xd[e]=!0,console.warn(e))}function Uv(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Yd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nv(){const e={enabled:!0,workingColorSpace:js,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ge&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(r.r=Os(r.r),r.g=Os(r.g),r.b=Os(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mr?Sl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ea("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ea("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[js]:{primaries:t,whitePoint:i,transfer:Sl,toXYZ:Yd,fromXYZ:qd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Yd,fromXYZ:qd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),e}const ce=Nv();function Zi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Os(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let as;class Fv{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=bl("canvas")),as.width=t.width,as.height=t.height;const r=as.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=bl("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Zi(n[i]/255)*255):n[i]=Zi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ov=0;class Ju{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Tc(r[o].image)):s.push(Tc(r[o]))}else s=Tc(r);i.url=s}return n||(t.images[this.uuid]=i),i}}function Tc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Fv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bv=0;const Ac=new C;class _n extends ho{constructor(t=_n.DEFAULT_IMAGE,n=_n.DEFAULT_MAPPING,i=Xr,r=Xr,s=Zn,o=qi,a=ui,l=Pi,c=_n.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Ri(),this.name="",this.source=new Ju(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==A0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uh:t.x=t.x-Math.floor(t.x);break;case Xr:t.x=t.x<0?0:1;break;case Nh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uh:t.y=t.y-Math.floor(t.y);break;case Xr:t.y=t.y<0?0:1;break;case Nh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=A0;_n.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,n=0,i=0,r=1){Me.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const b=(c+1)/2,y=(d+1)/2,L=(p+1)/2,R=(h+f)/4,P=(u+_)/4,N=(g+m)/4;return b>y&&b>L?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=R/i,s=P/i):y>L?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=R/r,s=N/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=P/s,r=N/s),this.set(i,r,s,n),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this.w=se(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this.w=se(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kv extends ho{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Me(0,0,t,n),this.scissorTest=!1,this.viewport=new Me(0,0,t,n);const r={width:t,height:n,depth:i.depth},s=new _n(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},t.textures[n].image);this.textures[n].source=new Ju(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends kv{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class k0 extends _n{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zv extends _n{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class da{constructor(t=new C(1/0,1/0,1/0),n=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(si.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(si.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=si.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(s,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),Ta.subVectors(this.max,Eo),ls.subVectors(t.a,Eo),cs.subVectors(t.b,Eo),hs.subVectors(t.c,Eo),lr.subVectors(cs,ls),cr.subVectors(hs,cs),Ir.subVectors(ls,hs);let n=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-Ir.z,Ir.y,lr.z,0,-lr.x,cr.z,0,-cr.x,Ir.z,0,-Ir.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-Ir.y,Ir.x,0];return!Cc(n,ls,cs,hs,Ta)||(n=[1,0,0,0,1,0,0,0,1],!Cc(n,ls,cs,hs,Ta))?!1:(Aa.crossVectors(lr,cr),n=[Aa.x,Aa.y,Aa.z],Cc(n,ls,cs,hs,Ta))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Oi=[new C,new C,new C,new C,new C,new C,new C,new C],si=new C,wa=new da,ls=new C,cs=new C,hs=new C,lr=new C,cr=new C,Ir=new C,Eo=new C,Ta=new C,Aa=new C,Dr=new C;function Cc(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){Dr.fromArray(e,s);const a=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),l=t.dot(Dr),c=n.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Vv=new da,wo=new C,Rc=new C;class pa{constructor(t=new C,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):Vv.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);const n=wo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(wo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Rc)),this.expandByPoint(wo.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Bi=new C,Pc=new C,Ca=new C,hr=new C,Lc=new C,Ra=new C,Ic=new C;class Vl{constructor(t=new C,n=new C(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Bi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,n),Bi.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Pc.copy(t).add(n).multiplyScalar(.5),Ca.copy(n).sub(t).normalize(),hr.copy(this.origin).sub(Pc);const s=t.distanceTo(n)*.5,o=-this.direction.dot(Ca),a=hr.dot(this.direction),l=-hr.dot(Ca),c=hr.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Pc).addScaledVector(Ca,f),d}intersectSphere(t,n){Bi.subVectors(t.center,this.origin);const i=Bi.dot(this.direction),r=Bi.dot(Bi)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,n,i,r,s){Lc.subVectors(n,t),Ra.subVectors(i,t),Ic.crossVectors(Lc,Ra);let o=this.direction.dot(Ic),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hr.subVectors(this.origin,t);const l=a*this.direction.dot(Ra.crossVectors(hr,Ra));if(l<0)return null;const c=a*this.direction.dot(Lc.cross(hr));if(c<0||l+c>o)return null;const h=-a*hr.dot(Ic);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,n,i,r,s,o,a,l,c,h,u,f,d,g,_,m){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,_,m)}set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,r=1/us.setFromMatrixColumn(t,0).length(),s=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=d+g*c,n[5]=f-_*c,n[9]=-a*l,n[2]=_-f*c,n[6]=g+d*c,n[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;n[0]=f+_*a,n[4]=g*a-d,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=d*a-g,n[6]=_+f*a,n[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;n[0]=f-_*a,n[4]=-o*u,n[8]=g+d*a,n[1]=d+g*a,n[5]=o*h,n[9]=_-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;n[0]=l*h,n[4]=g*c-d,n[8]=f*c+_,n[1]=l*u,n[5]=_*c+f,n[9]=d*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=_-f*u,n[8]=g*u+d,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*u+g,n[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=f*u+_,n[5]=o*h,n[9]=d*u-g,n[2]=g*u-d,n[6]=a*h,n[10]=_*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hv,t,Gv)}lookAt(t,n,i){const r=this.elements;return Rn.subVectors(t,n),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ur.crossVectors(i,Rn),ur.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ur.crossVectors(i,Rn)),ur.normalize(),Pa.crossVectors(Rn,ur),r[0]=ur.x,r[4]=Pa.x,r[8]=Rn.x,r[1]=ur.y,r[5]=Pa.y,r[9]=Rn.y,r[2]=ur.z,r[6]=Pa.z,r[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],w=i[3],b=i[7],y=i[11],L=i[15],R=r[0],P=r[4],N=r[8],M=r[12],S=r[1],I=r[5],V=r[9],W=r[13],K=r[2],B=r[6],X=r[10],j=r[14],z=r[3],it=r[7],st=r[11],ft=r[15];return s[0]=o*R+a*S+l*K+c*z,s[4]=o*P+a*I+l*B+c*it,s[8]=o*N+a*V+l*X+c*st,s[12]=o*M+a*W+l*j+c*ft,s[1]=h*R+u*S+f*K+d*z,s[5]=h*P+u*I+f*B+d*it,s[9]=h*N+u*V+f*X+d*st,s[13]=h*M+u*W+f*j+d*ft,s[2]=g*R+_*S+m*K+p*z,s[6]=g*P+_*I+m*B+p*it,s[10]=g*N+_*V+m*X+p*st,s[14]=g*M+_*W+m*j+p*ft,s[3]=w*R+b*S+y*K+L*z,s[7]=w*P+b*I+y*B+L*it,s[11]=w*N+b*V+y*X+L*st,s[15]=w*M+b*W+y*j+L*ft,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+_*(+n*l*d-n*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+n*c*u-n*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-n*l*u+n*a*f+r*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,L=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,R=n*w+i*b+r*y+s*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return t[0]=w*P,t[1]=(_*f*s-u*m*s-_*r*d+i*m*d+u*r*p-i*f*p)*P,t[2]=(a*m*s-_*l*s+_*r*c-i*m*c-a*r*p+i*l*p)*P,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*P,t[4]=b*P,t[5]=(h*m*s-g*f*s+g*r*d-n*m*d-h*r*p+n*f*p)*P,t[6]=(g*l*s-o*m*s-g*r*c+n*m*c+o*r*p-n*l*p)*P,t[7]=(o*f*s-h*l*s+h*r*c-n*f*c-o*r*d+n*l*d)*P,t[8]=y*P,t[9]=(g*u*s-h*_*s-g*i*d+n*_*d+h*i*p-n*u*p)*P,t[10]=(o*_*s-g*a*s+g*i*c-n*_*c-o*i*p+n*a*p)*P,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*d-n*a*d)*P,t[12]=L*P,t[13]=(h*_*r-g*u*r+g*i*f-n*_*f-h*i*m+n*u*m)*P,t[14]=(g*a*r-o*_*r-g*i*l+n*_*l+o*i*m-n*a*m)*P,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*f+n*a*f)*P,this}scale(t){const n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,_=o*h,m=o*u,p=a*u,w=l*c,b=l*h,y=l*u,L=i.x,R=i.y,P=i.z;return r[0]=(1-(_+p))*L,r[1]=(d+y)*L,r[2]=(g-b)*L,r[3]=0,r[4]=(d-y)*R,r[5]=(1-(f+p))*R,r[6]=(m+w)*R,r[7]=0,r[8]=(g+b)*P,r[9]=(m-w)*P,r[10]=(1-(f+_))*P,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){const r=this.elements;let s=us.set(r[0],r[1],r[2]).length();const o=us.set(r[4],r[5],r[6]).length(),a=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],oi.copy(this);const c=1/s,h=1/o,u=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,n.setFromRotationMatrix(oi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=Ti,l=!1){const c=this.elements,h=2*s/(n-t),u=2*s/(i-r),f=(n+t)/(n-t),d=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Ti)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ml)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=Ti,l=!1){const c=this.elements,h=2/(n-t),u=2/(i-r),f=-(n+t)/(n-t),d=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Ti)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ml)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const us=new C,oi=new be,Hv=new C(0,0,0),Gv=new C(1,1,1),ur=new C,Pa=new C,Rn=new C,jd=new be,$d=new uo;class Li{constructor(t=0,n=0,i=0,r=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wv=0;const Kd=new C,fs=new uo,ki=new be,La=new C,To=new C,Xv=new C,Yv=new uo,Zd=new C(1,0,0),Jd=new C(0,1,0),Qd=new C(0,0,1),tp={type:"added"},qv={type:"removed"},ds={type:"childadded",child:null},Dc={type:"childremoved",child:null};class Ke extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new C,n=new Li,i=new uo,r=new C(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new be},normalMatrix:{value:new ee}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return fs.setFromAxisAngle(t,n),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,n){return fs.setFromAxisAngle(t,n),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(Qd,t)}translateOnAxis(t,n){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(Qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?La.copy(t):La.set(t,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(To,La,this.up):ki.lookAt(La,To,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(ki),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tp),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(qv),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tp),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,Xv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Yv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ke.DEFAULT_UP=new C(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ai=new C,zi=new C,Uc=new C,Vi=new C,ps=new C,ms=new C,ep=new C,Nc=new C,Fc=new C,Oc=new C,Bc=new Me,kc=new Me,zc=new Me;class Kn{constructor(t=new C,n=new C,i=new C){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),ai.subVectors(t,n),r.cross(ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){ai.subVectors(r,n),zi.subVectors(i,n),Uc.subVectors(t,n);const o=ai.dot(ai),a=ai.dot(zi),l=ai.dot(Uc),c=zi.dot(zi),h=zi.dot(Uc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return Bc.setScalar(0),kc.setScalar(0),zc.setScalar(0),Bc.fromBufferAttribute(t,n),kc.fromBufferAttribute(t,i),zc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Bc,s.x),o.addScaledVector(kc,s.y),o.addScaledVector(zc,s.z),o}static isFrontFacing(t,n,i,r){return ai.subVectors(i,n),zi.subVectors(t,n),ai.cross(zi).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ai.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Kn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return Kn.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,r=this.b,s=this.c;let o,a;ps.subVectors(r,i),ms.subVectors(s,i),Nc.subVectors(t,i);const l=ps.dot(Nc),c=ms.dot(Nc);if(l<=0&&c<=0)return n.copy(i);Fc.subVectors(t,r);const h=ps.dot(Fc),u=ms.dot(Fc);if(h>=0&&u<=h)return n.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(ps,o);Oc.subVectors(t,s);const d=ps.dot(Oc),g=ms.dot(Oc);if(g>=0&&d<=g)return n.copy(s);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(ms,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ep.subVectors(s,r),a=(u-h)/(u-h+(d-g)),n.copy(r).addScaledVector(ep,a);const p=1/(m+_+f);return o=_*p,a=f*p,n.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Vc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Wt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=ce.workingColorSpace){if(t=Ku(t,1),n=se(n,0,1),i=se(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Vc(o,s,t+1/3),this.g=Vc(o,s,t),this.b=Vc(o,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,n=pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=pn){const i=z0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ce.workingToColorSpace(cn.copy(this),t),Math.round(se(cn.r*255,0,255))*65536+Math.round(se(cn.g*255,0,255))*256+Math.round(se(cn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.workingToColorSpace(cn.copy(this),n);const i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ce.workingColorSpace){return ce.workingToColorSpace(cn.copy(this),n),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=pn){ce.workingToColorSpace(cn.copy(this),t);const n=cn.r,i=cn.g,r=cn.b;return t!==pn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(fr),this.setHSL(fr.h+t,fr.s+n,fr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(fr),t.getHSL(Ia);const i=Ho(fr.h,Ia.h,n),r=Ho(fr.s,Ia.s,n),s=Ho(fr.l,Ia.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Wt;Wt.NAMES=z0;let jv=0;class Tr extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Fs,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=Eh,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bh&&(i.blendSrc=this.blendSrc),this.blendDst!==Eh&&(i.blendDst=this.blendDst),this.blendEquation!==Hr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class nr extends Tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new C,Da=new ot;let $v=0;class xe{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$v++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=hu,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Da.fromBufferAttribute(this,n),Da.applyMatrix3(t),this.setXY(n,Da.x,Da.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyMatrix3(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyMatrix4(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyNormalMatrix(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.transformDirection(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=hi(n,this.array)),n}setX(t,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=hi(n,this.array)),n}setY(t,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=hi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=hi(n,this.array)),n}setW(t,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hu&&(t.usage=this.usage),t}}class V0 extends xe{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class H0 extends xe{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class fe extends xe{constructor(t,n,i){super(new Float32Array(t),n,i)}}let Kv=0;const Wn=new be,Hc=new Ke,gs=new C,Pn=new da,Ao=new da,en=new C;class Ue extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B0(t)?H0:V0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ee().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,n,i){return Wn.makeTranslation(t,n,i),this.applyMatrix4(Wn),this}scale(t,n,i){return Wn.makeScale(t,n,i),this.applyMatrix4(Wn),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{const i=Math.min(t.length,n.count);for(let r=0;r<i;r++){const s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Pn.min,Ao.min),Pn.expandByPoint(en),en.addVectors(Pn.max,Ao.max),Pn.expandByPoint(en)):(Pn.expandByPoint(Ao.min),Pn.expandByPoint(Ao.max))}Pn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)en.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(en));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),en.add(gs)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<i.count;N++)a[N]=new C,l[N]=new C;const c=new C,h=new C,u=new C,f=new ot,d=new ot,g=new ot,_=new C,m=new C;function p(N,M,S){c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(s,N),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[N].add(_),a[M].add(_),a[S].add(_),l[N].add(m),l[M].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,M=w.length;N<M;++N){const S=w[N],I=S.start,V=S.count;for(let W=I,K=I+V;W<K;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const b=new C,y=new C,L=new C,R=new C;function P(N){L.fromBufferAttribute(r,N),R.copy(L);const M=a[N];b.copy(M),b.sub(L.multiplyScalar(L.dot(M))).normalize(),y.crossVectors(R,M);const I=y.dot(l[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,I)}for(let N=0,M=w.length;N<M;++N){const S=w[N],I=S.start,V=S.count;for(let W=I,K=I+V;W<K;W+=3)P(t.getX(W+0)),P(t.getX(W+1)),P(t.getX(W+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new C,s=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,_),o.fromBufferAttribute(n,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)en.fromBufferAttribute(t,n),en.normalize(),t.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ue,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const np=new be,Ur=new Vl,Ua=new pa,ip=new C,Na=new C,Fa=new C,Oa=new C,Gc=new C,Ba=new C,rp=new C,ka=new C;class ye extends Ke{constructor(t=new Ue,n=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Gc.fromBufferAttribute(u,t),o?Ba.addScaledVector(Gc,h):Ba.addScaledVector(Gc.sub(n),h))}n.add(Ba)}return n}raycast(t,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ur.copy(t.ray).recast(t.near),!(Ua.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Ua,ip)===null||Ur.origin.distanceToSquared(ip)>(t.far-t.near)**2))&&(np.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(np),!(i.boundingBox!==null&&Ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ur)))}_computeIntersections(t,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,L=b;y<L;y+=3){const R=a.getX(y),P=a.getX(y+1),N=a.getX(y+2);r=za(this,p,t,i,c,h,u,R,P,N),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);r=za(this,o,t,i,c,h,u,w,b,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,L=b;y<L;y+=3){const R=y,P=y+1,N=y+2;r=za(this,p,t,i,c,h,u,R,P,N),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=m,b=m+1,y=m+2;r=za(this,o,t,i,c,h,u,w,b,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function Zv(e,t,n,i,r,s,o,a){let l;if(t.side===gn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===er,a),l===null)return null;ka.copy(a),ka.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(ka);return c<n.near||c>n.far?null:{distance:c,point:ka.clone(),object:e}}function za(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,Na),e.getVertexPosition(l,Fa),e.getVertexPosition(c,Oa);const h=Zv(e,t,n,i,Na,Fa,Oa,rp);if(h){const u=new C;Kn.getBarycoord(rp,Na,Fa,Oa,u),r&&(h.uv=Kn.getInterpolatedAttribute(r,a,l,c,u,new ot)),s&&(h.uv1=Kn.getInterpolatedAttribute(s,a,l,c,u,new ot)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new C,materialIndex:0};Kn.getNormal(Na,Fa,Oa,f.normal),h.face=f,h.barycoord=u}return h}class ci extends Ue{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,n,t,o,s,0),g("z","y","x",1,-1,i,n,-t,o,s,1),g("x","z","y",1,1,t,i,n,r,o,2),g("x","z","y",1,-1,t,i,-n,r,o,3),g("x","y","z",1,-1,t,n,i,r,s,4),g("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(_,m,p,w,b,y,L,R,P,N,M){const S=y/P,I=L/N,V=y/2,W=L/2,K=R/2,B=P+1,X=N+1;let j=0,z=0;const it=new C;for(let st=0;st<X;st++){const ft=st*I-W;for(let Et=0;Et<B;Et++){const Tt=Et*S-V;it[_]=Tt*w,it[m]=ft*b,it[p]=K,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[p]=R>0?1:-1,h.push(it.x,it.y,it.z),u.push(Et/P),u.push(1-st/N),j+=1}}for(let st=0;st<N;st++)for(let ft=0;ft<P;ft++){const Et=f+ft+B*st,Tt=f+ft+B*(st+1),Kt=f+(ft+1)+B*(st+1),Yt=f+(ft+1)+B*st;l.push(Et,Tt,Yt),l.push(Tt,Kt,Yt),z+=6}a.addGroup(d,z,M),d+=z,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $s(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function dn(e){const t={};for(let n=0;n<e.length;n++){const i=$s(e[n]);for(const r in i)t[r]=i[r]}return t}function Jv(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function G0(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const na={clone:$s,merge:dn};var Qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends Tr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qv,this.fragmentShader=t2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Jv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class W0 extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const dr=new C,sp=new ot,op=new ot;class Un extends W0{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-t/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-t/dr.z)}getViewSize(t,n){return this.getViewBounds(t,sp,op),n.subVectors(op,sp)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const _s=-90,vs=1;class e2 extends Ke{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Un(_s,vs,t,n);r.layers=this.layers,this.add(r);const s=new Un(_s,vs,t,n);s.layers=this.layers,this.add(s);const o=new Un(_s,vs,t,n);o.layers=this.layers,this.add(o);const a=new Un(_s,vs,t,n);a.layers=this.layers,this.add(a);const l=new Un(_s,vs,t,n);l.layers=this.layers,this.add(l);const c=new Un(_s,vs,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ml)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class X0 extends _n{constructor(t=[],n=Ys,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class n2 extends Qn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new X0(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),s=new Be({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Ki});s.uniforms.tEquirect.value=n;const o=new ye(r,s),a=n.minFilter;return n.minFilter===qi&&(n.minFilter=Zn),new e2(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}}class mn extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i2={type:"move"};class Wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=n.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class tf{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=n}clone(){return new tf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class r2 extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class s2{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new C;class El{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix4(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyNormalMatrix(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.transformDirection(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=hi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=hi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=hi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=hi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array),s=_e(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new xe(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new El(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fi extends Tr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xs;const Co=new C,ys=new C,Ss=new C,Ms=new ot,Ro=new ot,Y0=new be,Va=new C,Po=new C,Ha=new C,ap=new ot,Xc=new ot,lp=new ot;class Ai extends Ke{constructor(t=new fi){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new Ue;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new s2(n,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new El(i,3,0,!1)),xs.setAttribute("uv",new El(i,2,3,!1))}this.geometry=xs,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),Y0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ss.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Ga(Va.set(-.5,-.5,0),Ss,o,ys,r,s),Ga(Po.set(.5,-.5,0),Ss,o,ys,r,s),Ga(Ha.set(.5,.5,0),Ss,o,ys,r,s),ap.set(0,0),Xc.set(1,0),lp.set(1,1);let a=t.ray.intersectTriangle(Va,Po,Ha,!1,Co);if(a===null&&(Ga(Po.set(-.5,.5,0),Ss,o,ys,r,s),Xc.set(0,1),a=t.ray.intersectTriangle(Va,Ha,Po,!1,Co),a===null))return;const l=t.ray.origin.distanceTo(Co);l<t.near||l>t.far||n.push({distance:l,point:Co.clone(),uv:Kn.getInterpolation(Co,Va,Po,Ha,ap,Xc,lp,new ot),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ga(e,t,n,i,r,s){Ms.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(Ro.x=s*Ms.x-r*Ms.y,Ro.y=r*Ms.x+s*Ms.y):Ro.copy(Ms),e.copy(t),e.x+=Ro.x,e.y+=Ro.y,e.applyMatrix4(Y0)}const Yc=new C,o2=new C,a2=new ee;class kr{constructor(t=new C(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const r=Yc.subVectors(i,n).cross(o2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Yc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||a2.getNormalMatrix(t),r=this.coplanarPoint(Yc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nr=new pa,l2=new ot(.5,.5),Wa=new C;class ef{constructor(t=new kr,n=new kr,i=new kr,r=new kr,s=new kr,o=new kr){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ti,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],w=s[12],b=s[13],y=s[14],L=s[15];if(r[0].setComponents(c-o,d-h,p-g,L-w).normalize(),r[1].setComponents(c+o,d+h,p+g,L+w).normalize(),r[2].setComponents(c+a,d+u,p+_,L+b).normalize(),r[3].setComponents(c-a,d-u,p-_,L-b).normalize(),i)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,d-f,p-m,L-y).normalize();else if(r[4].setComponents(c-l,d-f,p-m,L-y).normalize(),n===Ti)r[5].setComponents(c+l,d+f,p+m,L+y).normalize();else if(n===Ml)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);const n=l2.distanceTo(t.center);return Nr.radius=.7071067811865476+n,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){const n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Wa.x=r.normal.x>0?t.max.x:t.min.x,Wa.y=r.normal.y>0?t.max.y:t.min.y,Wa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class q0 extends Tr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wl=new C,Tl=new C,cp=new be,Lo=new Vl,Xa=new pa,qc=new C,hp=new C;class c2 extends Ke{constructor(t=new Ue,n=new q0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)wl.fromBufferAttribute(n,r-1),Tl.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=wl.distanceTo(Tl);t.setAttribute("lineDistance",new fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),Xa.radius+=s,t.ray.intersectsSphere(Xa)===!1)return;cp.copy(r).invert(),Lo.copy(t.ray).applyMatrix4(cp);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),w=h.getX(_+1),b=Ya(this,t,Lo,l,p,w,_);b&&n.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=Ya(this,t,Lo,l,_,m,g-1);p&&n.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){const p=Ya(this,t,Lo,l,_,_+1,_);p&&n.push(p)}if(this.isLineLoop){const _=Ya(this,t,Lo,l,g-1,d,g-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ya(e,t,n,i,r,s,o){const a=e.geometry.attributes.position;if(wl.fromBufferAttribute(a,r),Tl.fromBufferAttribute(a,s),n.distanceSqToSegment(wl,Tl,qc,hp)>i)return;qc.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(qc);if(!(c<t.near||c>t.far))return{distance:c,point:hp.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}class j0 extends Tr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const up=new be,uu=new Vl,qa=new pa,ja=new C;class jn extends Ke{constructor(t=new Ue,n=new j0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),qa.radius+=s,t.ray.intersectsSphere(qa)===!1)return;up.copy(r).invert(),uu.copy(t.ray).applyMatrix4(up);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);ja.fromBufferAttribute(u,m),fp(ja,m,l,r,t,n,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)ja.fromBufferAttribute(u,g),fp(ja,g,l,r,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fp(e,t,n,i,r,s,o){const a=uu.distanceSqToPoint(e);if(a<n){const l=new C;uu.closestPointToPoint(e,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $0 extends _n{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class K0 extends _n{constructor(t,n,i=Jr,r,s,o,a=di,l=di,c,h=Jo,u=1){if(h!==Jo&&h!==Qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ju(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Z0 extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class nf extends Ue{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new C,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=n;u++,f+=3){const d=i+u/n*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Di{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,n){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new ot:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){const i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){const i=new C,r=[],s=[],o=[],a=new C,l=new be;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new C)}s[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(se(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rf extends Di{constructor(t=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new ot){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class h2 extends rf{constructor(t,n,i,r,s,o){super(t,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sf(){let e=0,t=0,n=0,i=0;function r(s,o,a,l){e=s,t=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return e+t*s+n*o+i*a}}}const $a=new C,jc=new sf,$c=new sf,Kc=new sf;class u2 extends Di{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new C){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:($a.subVectors(r[0],r[1]).add(r[0]),c=$a);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:($a.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=$a),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),jc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),$c.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Kc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$c.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Kc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(jc.calc(l),$c.calc(l),Kc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new C().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function dp(e,t,n,i,r){const s=(i-t)*.5,o=(r-n)*.5,a=e*e,l=e*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*e+n}function f2(e,t){const n=1-e;return n*n*t}function d2(e,t){return 2*(1-e)*e*t}function p2(e,t){return e*e*t}function Go(e,t,n,i){return f2(e,t)+d2(e,n)+p2(e,i)}function m2(e,t){const n=1-e;return n*n*n*t}function g2(e,t){const n=1-e;return 3*n*n*e*t}function _2(e,t){return 3*(1-e)*e*e*t}function v2(e,t){return e*e*e*t}function Wo(e,t,n,i,r){return m2(e,t)+g2(e,n)+_2(e,i)+v2(e,r)}class J0 extends Di{constructor(t=new ot,n=new ot,i=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new ot){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Wo(t,r.x,s.x,o.x,a.x),Wo(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class x2 extends Di{constructor(t=new C,n=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new C){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Wo(t,r.x,s.x,o.x,a.x),Wo(t,r.y,s.y,o.y,a.y),Wo(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Q0 extends Di{constructor(t=new ot,n=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ot){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ot){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class y2 extends Di{constructor(t=new C,n=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new C){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new C){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tg extends Di{constructor(t=new ot,n=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new ot){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Go(t,r.x,s.x,o.x),Go(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class S2 extends Di{constructor(t=new C,n=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new C){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Go(t,r.x,s.x,o.x),Go(t,r.y,s.y,o.y),Go(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eg extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ot){const i=n,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(dp(a,l.x,c.x,h.x,u.x),dp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new ot().fromArray(r))}return this}}var fu=Object.freeze({__proto__:null,ArcCurve:h2,CatmullRomCurve3:u2,CubicBezierCurve:J0,CubicBezierCurve3:x2,EllipseCurve:rf,LineCurve:Q0,LineCurve3:y2,QuadraticBezierCurve:tg,QuadraticBezierCurve3:S2,SplineCurve:eg});class M2 extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fu[i](n,t))}return this}getPoint(t,n){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(new fu[r.type]().fromJSON(r))}return this}}class pp extends M2{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const i=new Q0(this.currentPoint.clone(),new ot(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,r){const s=new tg(this.currentPoint.clone(),new ot(t,n),new ot(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,n,i,r,s,o){const a=new J0(this.currentPoint.clone(),new ot(t,n),new ot(i,r),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),i=new eg(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,n+l,i,r,s,o),this}absarc(t,n,i,r,s,o){return this.absellipse(t,n,i,i,r,s,o),this}ellipse(t,n,i,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,r,s,o,a,l),this}absellipse(t,n,i,r,s,o,a,l){const c=new rf(t,n,i,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ng extends pp{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(new pp().fromJSON(r))}return this}}function b2(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let s=ig(e,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=C2(e,t,s,n)),e.length>80*n){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=n;f<r;f+=n){const d=e[f],g=e[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ia(s,o,n,a,l,c,0),o}function ig(e,t,n,i,r){let s;if(r===k2(e,t,n,i)>0)for(let o=t;o<n;o+=i)s=mp(o/i|0,e[o],e[o+1],s);else for(let o=n-i;o>=t;o-=i)s=mp(o/i|0,e[o],e[o+1],s);return s&&Ks(s,s.next)&&(sa(s),s=s.next),s}function Qr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Ks(n,n.next)||ke(n.prev,n,n.next)===0)){if(sa(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ia(e,t,n,i,r,s,o){if(!e)return;!o&&s&&D2(e,i,r,s);let a=e;for(;e.prev!==e.next;){const l=e.prev,c=e.next;if(s?w2(e,i,r,s):E2(e)){t.push(l.i,e.i,c.i),sa(e),e=c.next,a=c.next;continue}if(e=c,e===a){o?o===1?(e=T2(Qr(e),t),ia(e,t,n,i,r,s,2)):o===2&&A2(e,t,n,i,r,s):ia(Qr(e),t,n,i,r,s,1);break}}}function E2(e){const t=e.prev,n=e,i=e.next;if(ke(t,n,i)>=0)return!1;const r=t.x,s=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Oo(r,a,s,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function w2(e,t,n,i){const r=e.prev,s=e,o=e.next;if(ke(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),p=du(d,g,t,n,i),w=du(_,m,t,n,i);let b=e.prevZ,y=e.nextZ;for(;b&&b.z>=p&&y&&y.z<=w;){if(b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Oo(a,h,l,u,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Oo(a,h,l,u,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Oo(a,h,l,u,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Oo(a,h,l,u,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function T2(e,t){let n=e;do{const i=n.prev,r=n.next.next;!Ks(i,r)&&sg(i,n,n.next,r)&&ra(i,r)&&ra(r,i)&&(t.push(i.i,n.i,r.i),sa(n),sa(n.next),n=e=r),n=n.next}while(n!==e);return Qr(n)}function A2(e,t,n,i,r,s){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&F2(o,a)){let l=og(o,a);o=Qr(o,o.next),l=Qr(l,l.next),ia(o,t,n,i,r,s,0),ia(l,t,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==e)}function C2(e,t,n,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,l=s<o-1?t[s+1]*i:e.length,c=ig(e,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(N2(c))}r.sort(R2);for(let s=0;s<r.length;s++)n=P2(r[s],n);return n}function R2(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){const i=(e.next.y-e.y)/(e.next.x-e.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}return n}function P2(e,t){const n=L2(e,t);if(!n)return t;const i=og(n,e);return Qr(i,i.next),Qr(n,n.next)}function L2(e,t){let n=t;const i=e.x,r=e.y;let s=-1/0,o;if(Ks(e,n))return n;do{if(Ks(e,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,o=n.x<n.next.x?n:n.next,u===i))return o}n=n.next}while(n!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&rg(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);ra(n,e)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&I2(o,n)))&&(o=n,h=u)}n=n.next}while(n!==a);return o}function I2(e,t){return ke(e.prev,e,t.prev)<0&&ke(t.next,e,e.next)<0}function D2(e,t,n,i){let r=e;do r.z===0&&(r.z=du(r.x,r.y,t,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==e);r.prevZ.nextZ=null,r.prevZ=null,U2(r)}function U2(e){let t,n=1;do{let i=e,r;e=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:e=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(t>1);return e}function du(e,t,n,i,r){return e=(e-n)*r|0,t=(t-i)*r|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function N2(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function rg(e,t,n,i,r,s,o,a){return(r-o)*(t-a)>=(e-o)*(s-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function Oo(e,t,n,i,r,s,o,a){return!(e===o&&t===a)&&rg(e,t,n,i,r,s,o,a)}function F2(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!O2(e,t)&&(ra(e,t)&&ra(t,e)&&B2(e,t)&&(ke(e.prev,e,t.prev)||ke(e,t.prev,t))||Ks(e,t)&&ke(e.prev,e,e.next)>0&&ke(t.prev,t,t.next)>0)}function ke(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ks(e,t){return e.x===t.x&&e.y===t.y}function sg(e,t,n,i){const r=Za(ke(e,t,n)),s=Za(ke(e,t,i)),o=Za(ke(n,i,e)),a=Za(ke(n,i,t));return!!(r!==s&&o!==a||r===0&&Ka(e,n,t)||s===0&&Ka(e,i,t)||o===0&&Ka(n,e,i)||a===0&&Ka(n,t,i))}function Ka(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Za(e){return e>0?1:e<0?-1:0}function O2(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&sg(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ra(e,t){return ke(e.prev,e,e.next)<0?ke(e,t,e.next)>=0&&ke(e,e.prev,t)>=0:ke(e,t,e.prev)<0||ke(e,e.next,t)<0}function B2(e,t){let n=e,i=!1;const r=(e.x+t.x)/2,s=(e.y+t.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function og(e,t){const n=pu(e.i,e.x,e.y),i=pu(t.i,t.x,t.y),r=e.next,s=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function mp(e,t,n,i){const r=pu(e,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function sa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function k2(e,t,n,i){let r=0;for(let s=t,o=n-i;s<n;s+=i)r+=(e[o]-e[s])*(e[s+1]+e[o+1]),o=s;return r}class z2{static triangulate(t,n,i=2){return b2(t,n,i)}}class Ls{static area(t){const n=t.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,n){const i=[],r=[],s=[];gp(t),_p(i,t);let o=t.length;n.forEach(gp);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,_p(i,n[l]);const a=z2.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function gp(e){const t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _p(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class of extends Ue{constructor(t=new ng([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new fe(r,3)),this.setAttribute("uv",new fe(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1;let f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:d-.1,_=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const p=n.extrudePath,w=n.UVGenerator!==void 0?n.UVGenerator:V2;let b,y=!1,L,R,P,N;p&&(b=p.getSpacedPoints(h),y=!0,f=!1,L=p.computeFrenetFrames(h,!1),R=new C,P=new C,N=new C),f||(m=0,d=0,g=0,_=0);const M=a.extractPoints(c);let S=M.shape;const I=M.holes;if(!Ls.isClockWise(S)){S=S.reverse();for(let Y=0,tt=I.length;Y<tt;Y++){const J=I[Y];Ls.isClockWise(J)&&(I[Y]=J.reverse())}}function W(Y){const J=10000000000000001e-36;let Q=Y[0];for(let pt=1;pt<=Y.length;pt++){const at=pt%Y.length,mt=Y[at],Jt=mt.x-Q.x,jt=mt.y-Q.y,E=Jt*Jt+jt*jt,v=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(Q.x),Math.abs(Q.y)),k=J*v*v;if(E<=k){Y.splice(at,1),pt--;continue}Q=mt}}W(S),I.forEach(W);const K=I.length,B=S;for(let Y=0;Y<K;Y++){const tt=I[Y];S=S.concat(tt)}function X(Y,tt,J){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(tt,J)}const j=S.length;function z(Y,tt,J){let Q,pt,at;const mt=Y.x-tt.x,Jt=Y.y-tt.y,jt=J.x-Y.x,E=J.y-Y.y,v=mt*mt+Jt*Jt,k=mt*E-Jt*jt;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(v),rt=Math.sqrt(jt*jt+E*E),$=tt.x-Jt/q,Nt=tt.y+mt/q,dt=J.x-E/rt,It=J.y+jt/rt,Dt=((dt-$)*E-(It-Nt)*jt)/(mt*E-Jt*jt);Q=$+mt*Dt-Y.x,pt=Nt+Jt*Dt-Y.y;const lt=Q*Q+pt*pt;if(lt<=2)return new ot(Q,pt);at=Math.sqrt(lt/2)}else{let q=!1;mt>Number.EPSILON?jt>Number.EPSILON&&(q=!0):mt<-Number.EPSILON?jt<-Number.EPSILON&&(q=!0):Math.sign(Jt)===Math.sign(E)&&(q=!0),q?(Q=-Jt,pt=mt,at=Math.sqrt(v)):(Q=mt,pt=Jt,at=Math.sqrt(v/2))}return new ot(Q/at,pt/at)}const it=[];for(let Y=0,tt=B.length,J=tt-1,Q=Y+1;Y<tt;Y++,J++,Q++)J===tt&&(J=0),Q===tt&&(Q=0),it[Y]=z(B[Y],B[J],B[Q]);const st=[];let ft,Et=it.concat();for(let Y=0,tt=K;Y<tt;Y++){const J=I[Y];ft=[];for(let Q=0,pt=J.length,at=pt-1,mt=Q+1;Q<pt;Q++,at++,mt++)at===pt&&(at=0),mt===pt&&(mt=0),ft[Q]=z(J[Q],J[at],J[mt]);st.push(ft),Et=Et.concat(ft)}let Tt;if(m===0)Tt=Ls.triangulateShape(B,I);else{const Y=[],tt=[];for(let J=0;J<m;J++){const Q=J/m,pt=d*Math.cos(Q*Math.PI/2),at=g*Math.sin(Q*Math.PI/2)+_;for(let mt=0,Jt=B.length;mt<Jt;mt++){const jt=X(B[mt],it[mt],at);Rt(jt.x,jt.y,-pt),Q===0&&Y.push(jt)}for(let mt=0,Jt=K;mt<Jt;mt++){const jt=I[mt];ft=st[mt];const E=[];for(let v=0,k=jt.length;v<k;v++){const q=X(jt[v],ft[v],at);Rt(q.x,q.y,-pt),Q===0&&E.push(q)}Q===0&&tt.push(E)}}Tt=Ls.triangulateShape(Y,tt)}const Kt=Tt.length,Yt=g+_;for(let Y=0;Y<j;Y++){const tt=f?X(S[Y],Et[Y],Yt):S[Y];y?(P.copy(L.normals[0]).multiplyScalar(tt.x),R.copy(L.binormals[0]).multiplyScalar(tt.y),N.copy(b[0]).add(P).add(R),Rt(N.x,N.y,N.z)):Rt(tt.x,tt.y,0)}for(let Y=1;Y<=h;Y++)for(let tt=0;tt<j;tt++){const J=f?X(S[tt],Et[tt],Yt):S[tt];y?(P.copy(L.normals[Y]).multiplyScalar(J.x),R.copy(L.binormals[Y]).multiplyScalar(J.y),N.copy(b[Y]).add(P).add(R),Rt(N.x,N.y,N.z)):Rt(J.x,J.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){const tt=Y/m,J=d*Math.cos(tt*Math.PI/2),Q=g*Math.sin(tt*Math.PI/2)+_;for(let pt=0,at=B.length;pt<at;pt++){const mt=X(B[pt],it[pt],Q);Rt(mt.x,mt.y,u+J)}for(let pt=0,at=I.length;pt<at;pt++){const mt=I[pt];ft=st[pt];for(let Jt=0,jt=mt.length;Jt<jt;Jt++){const E=X(mt[Jt],ft[Jt],Q);y?Rt(E.x,E.y+b[h-1].y,b[h-1].x+J):Rt(E.x,E.y,u+J)}}}Z(),et();function Z(){const Y=r.length/3;if(f){let tt=0,J=j*tt;for(let Q=0;Q<Kt;Q++){const pt=Tt[Q];vt(pt[2]+J,pt[1]+J,pt[0]+J)}tt=h+m*2,J=j*tt;for(let Q=0;Q<Kt;Q++){const pt=Tt[Q];vt(pt[0]+J,pt[1]+J,pt[2]+J)}}else{for(let tt=0;tt<Kt;tt++){const J=Tt[tt];vt(J[2],J[1],J[0])}for(let tt=0;tt<Kt;tt++){const J=Tt[tt];vt(J[0]+j*h,J[1]+j*h,J[2]+j*h)}}i.addGroup(Y,r.length/3-Y,0)}function et(){const Y=r.length/3;let tt=0;xt(B,tt),tt+=B.length;for(let J=0,Q=I.length;J<Q;J++){const pt=I[J];xt(pt,tt),tt+=pt.length}i.addGroup(Y,r.length/3-Y,1)}function xt(Y,tt){let J=Y.length;for(;--J>=0;){const Q=J;let pt=J-1;pt<0&&(pt=Y.length-1);for(let at=0,mt=h+m*2;at<mt;at++){const Jt=j*at,jt=j*(at+1),E=tt+Q+Jt,v=tt+pt+Jt,k=tt+pt+jt,q=tt+Q+jt;Zt(E,v,k,q)}}}function Rt(Y,tt,J){l.push(Y),l.push(tt),l.push(J)}function vt(Y,tt,J){Vt(Y),Vt(tt),Vt(J);const Q=r.length/3,pt=w.generateTopUV(i,r,Q-3,Q-2,Q-1);T(pt[0]),T(pt[1]),T(pt[2])}function Zt(Y,tt,J,Q){Vt(Y),Vt(tt),Vt(Q),Vt(tt),Vt(J),Vt(Q);const pt=r.length/3,at=w.generateSideWallUV(i,r,pt-6,pt-3,pt-2,pt-1);T(at[0]),T(at[1]),T(at[3]),T(at[1]),T(at[2]),T(at[3])}function Vt(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function T(Y){s.push(Y.x),s.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return H2(n,i,t)}static fromJSON(t,n){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=n[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new fu[r.type]().fromJSON(r)),new of(i,t.options)}}const V2={generateTopUV:function(e,t,n,i,r){const s=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new ot(s,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(e,t,n,i,r,s){const o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(f,1-g),new ot(_,1-p)]:[new ot(a,1-l),new ot(h,1-u),new ot(d,1-g),new ot(m,1-p)]}};function H2(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){const s=e[i];n.shapes.push(s.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class af extends Ue{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=se(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/n,u=new C,f=new ot,d=new C,g=new C,_=new C;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let w=0;w<=n;w++){const b=i+w*h*r,y=Math.sin(b),L=Math.cos(b);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*L,o.push(u.x,u.y,u.z),f.x=w/n,f.y=R/(t.length-1),a.push(f.x,f.y);const P=l[3*R+0]*y,N=l[3*R+1],M=l[3*R+0]*L;c.push(P,N,M)}}for(let w=0;w<n;w++)for(let b=0;b<t.length-1;b++){const y=b+w*t.length,L=y,R=y+t.length,P=y+t.length+1,N=y+1;s.push(L,R,N),s.push(P,N,R)}this.setIndex(s),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new af(t.points,t.segments,t.phiStart,t.phiLength)}}class Ui extends Ue{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};const s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=n/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*f-o;for(let b=0;b<c;b++){const y=b*u-s;g.push(y,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const b=w+c*p,y=w+c*(p+1),L=w+1+c*(p+1),R=w+1+c*p;d.push(b,y,R),d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.widthSegments,t.heightSegments)}}class ma extends Ue{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,f=new C,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const w=[],b=p/i;let y=0;p===0&&o===0?y=.5/n:p===i&&l===Math.PI&&(y=-.5/n);for(let L=0;L<=n;L++){const R=L/n;u.x=-t*Math.cos(r+R*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+R*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(R+y,1-b),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<n;w++){const b=h[p][w+1],y=h[p][w],L=h[p+1][w],R=h[p+1][w+1];(p!==0||o>0)&&d.push(b,y,R),(p!==i-1||l<Math.PI)&&d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class lf extends Ue{constructor(t=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new C,u=new C,f=new C;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){const _=g/r*s,m=d/i*Math.PI*2;u.x=(t+n*Math.cos(m))*Math.cos(_),u.y=(t+n*Math.cos(m))*Math.sin(_),u.z=n*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,w=(r+1)*d+g;o.push(_,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class G2 extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oa extends Tr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=F0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class W2 extends Tr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=av,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class X2 extends Tr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class cf extends Ke{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class Y2 extends cf{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const Zc=new be,vp=new C,xp=new C;class ag{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ef,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,i=this.matrix;vp.setFromMatrixPosition(t.matrixWorld),n.position.copy(vp),xp.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(xp),n.updateMatrixWorld(),Zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yp=new be,Io=new C,Jc=new C;class q2 extends ag{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,n=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Io.setFromMatrixPosition(t.matrixWorld),i.position.copy(Io),Jc.copy(i.position),Jc.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Jc),i.updateMatrixWorld(),r.makeTranslation(-Io.x,-Io.y,-Io.z),yp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yp,i.coordinateSystem,i.reversedDepth)}}class Do extends cf{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new q2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hf extends W0{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class j2 extends ag{constructor(){super(new hf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $2 extends cf{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new j2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class K2 extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Z2{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}const Sp=new be;class J2{constructor(t,n,i=0,r=1/0){this.ray=new Vl(t,n),this.near=i,this.far=r,this.camera=null,this.layers=new Qu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Sp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sp),this}intersectObject(t,n=!0,i=[]){return mu(t,this,i,n),i.sort(Mp),i}intersectObjects(t,n=!0,i=[]){for(let r=0,s=t.length;r<s;r++)mu(t[r],this,i,n);return i.sort(Mp),i}}function Mp(e,t){return e.distance-t.distance}function mu(e,t,n,i){let r=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(r=!1),r===!0&&i===!0){const s=e.children;for(let o=0,a=s.length;o<a;o++)mu(s[o],t,n,!0)}}function bp(e,t,n,i){const r=Q2(i);switch(n){case I0:return e*t;case U0:return e*t/r.components*r.byteLength;case qu:return e*t/r.components*r.byteLength;case N0:return e*t*2/r.components*r.byteLength;case ju:return e*t*2/r.components*r.byteLength;case D0:return e*t*3/r.components*r.byteLength;case ui:return e*t*4/r.components*r.byteLength;case $u:return e*t*4/r.components*r.byteLength;case cl:case hl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ul:case fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Oh:case kh:return Math.max(e,16)*Math.max(t,8)/4;case Fh:case Bh:return Math.max(e,8)*Math.max(t,8)/2;case zh:case Vh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Hh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case jh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case $h:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case eu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case iu:case ru:case su:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ou:case au:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lu:case cu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Q2(e){switch(e){case Pi:case C0:return{byteLength:1,components:1};case Ko:case R0:case Ci:return{byteLength:2,components:1};case Xu:case Yu:return{byteLength:2,components:4};case Jr:case Wu:case ji:return{byteLength:4,components:1};case P0:case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lg(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function tx(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,by=`#ifdef USE_NORMALMAP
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
#endif`,Ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eS=`uniform sampler2D t2D;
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
}`,nS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oS=`#include <common>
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
}`,aS=`#if DEPTH_PACKING == 3200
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
}`,lS=`#define DISTANCE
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
}`,cS=`#define DISTANCE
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
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fS=`uniform float scale;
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
}`,dS=`uniform vec3 diffuse;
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
}`,pS=`#include <common>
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
}`,mS=`uniform vec3 diffuse;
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
}`,gS=`#define LAMBERT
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
}`,_S=`#define LAMBERT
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
}`,vS=`#define MATCAP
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
}`,xS=`#define MATCAP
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
}`,yS=`#define NORMAL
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
}`,SS=`#define NORMAL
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
}`,MS=`#define PHONG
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
}`,bS=`#define PHONG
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
}`,ES=`#define STANDARD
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
}`,wS=`#define STANDARD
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
}`,TS=`#define TOON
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
}`,AS=`#define TOON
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
}`,CS=`uniform float size;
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
}`,RS=`uniform vec3 diffuse;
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
}`,PS=`#include <common>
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
}`,LS=`uniform vec3 color;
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
}`,IS=`uniform float rotation;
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
}`,DS=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:rx,alphatest_fragment:sx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:fx,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:_x,clipping_planes_pars_vertex:vx,clipping_planes_vertex:xx,color_fragment:yx,color_pars_fragment:Sx,color_pars_vertex:Mx,color_vertex:bx,common:Ex,cube_uv_reflection_fragment:wx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Cx,emissivemap_fragment:Rx,emissivemap_pars_fragment:Px,colorspace_fragment:Lx,colorspace_pars_fragment:Ix,envmap_fragment:Dx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Nx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:qx,envmap_vertex:Ox,fog_vertex:Bx,fog_pars_vertex:kx,fog_fragment:zx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:Yx,lights_toon_fragment:jx,lights_toon_pars_fragment:$x,lights_phong_fragment:Kx,lights_phong_pars_fragment:Zx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:oy,map_fragment:ay,map_pars_fragment:ly,map_particle_fragment:cy,map_particle_pars_fragment:hy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:fy,morphinstance_vertex:dy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:_y,normal_fragment_begin:vy,normal_fragment_maps:xy,normal_pars_fragment:yy,normal_pars_vertex:Sy,normal_vertex:My,normalmap_pars_fragment:by,clearcoat_normal_fragment_begin:Ey,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Ay,opaque_fragment:Cy,packing:Ry,premultiplied_alpha_fragment:Py,project_vertex:Ly,dithering_fragment:Iy,dithering_pars_fragment:Dy,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Fy,shadowmap_pars_vertex:Oy,shadowmap_vertex:By,shadowmask_pars_fragment:ky,skinbase_vertex:zy,skinning_pars_vertex:Vy,skinning_vertex:Hy,skinnormal_vertex:Gy,specularmap_fragment:Wy,specularmap_pars_fragment:Xy,tonemapping_fragment:Yy,tonemapping_pars_fragment:qy,transmission_fragment:jy,transmission_pars_fragment:$y,uv_pars_fragment:Ky,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:Qy,background_vert:tS,background_frag:eS,backgroundCube_vert:nS,backgroundCube_frag:iS,cube_vert:rS,cube_frag:sS,depth_vert:oS,depth_frag:aS,distanceRGBA_vert:lS,distanceRGBA_frag:cS,equirect_vert:hS,equirect_frag:uS,linedashed_vert:fS,linedashed_frag:dS,meshbasic_vert:pS,meshbasic_frag:mS,meshlambert_vert:gS,meshlambert_frag:_S,meshmatcap_vert:vS,meshmatcap_frag:xS,meshnormal_vert:yS,meshnormal_frag:SS,meshphong_vert:MS,meshphong_frag:bS,meshphysical_vert:ES,meshphysical_frag:wS,meshtoon_vert:TS,meshtoon_frag:AS,points_vert:CS,points_frag:RS,shadow_vert:PS,shadow_frag:LS,sprite_vert:IS,sprite_frag:DS},_t={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ei={basic:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:dn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:dn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:dn([_t.points,_t.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:dn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:dn([_t.common,_t.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:dn([_t.sprite,_t.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:dn([_t.common,_t.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:dn([_t.lights,_t.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ei.physical={uniforms:dn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Ja={r:0,b:0,g:0},Fr=new Li,US=new be;function NS(e,t,n,i,r,s,o){const a=new Wt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?n:t).get(y)),y}function _(b){let y=!1;const L=g(b);L===null?p(a,l):L&&L.isColor&&(p(L,1),y=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(b,y){const L=g(y);L&&(L.isCubeTexture||L.mapping===zl)?(h===void 0&&(h=new ye(new ci(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:$s(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Fr.copy(y.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(US.makeRotationFromEuler(Fr)),h.material.toneMapped=ce.getTransfer(L.colorSpace)!==ge,(u!==L||f!==L.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,u=L,f=L.version,d=e.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new ye(new Ui(2,2),new Be({name:"BackgroundMaterial",uniforms:$s(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ce.getTransfer(L.colorSpace)!==ge,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||f!==L.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=L,f=L.version,d=e.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Ja,G0(e)),i.buffers.color.setClear(Ja.r,Ja.g,Ja.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m,dispose:w}}function FS(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(S,I,V,W,K){let B=!1;const X=u(W,V,I);s!==X&&(s=X,c(s.object)),B=d(S,W,V,K),B&&g(S,W,V,K),K!==null&&t.update(K,e.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(S,I,V,W),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function h(S){return e.deleteVertexArray(S)}function u(S,I,V){const W=V.wireframe===!0;let K=i[S.id];K===void 0&&(K={},i[S.id]=K);let B=K[I.id];B===void 0&&(B={},K[I.id]=B);let X=B[W];return X===void 0&&(X=f(l()),B[W]=X),X}function f(S){const I=[],V=[],W=[];for(let K=0;K<n;K++)I[K]=0,V[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:W,object:S,attributes:{},index:null}}function d(S,I,V,W){const K=s.attributes,B=I.attributes;let X=0;const j=V.getAttributes();for(const z in j)if(j[z].location>=0){const st=K[z];let ft=B[z];if(ft===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;X++}return s.attributesNum!==X||s.index!==W}function g(S,I,V,W){const K={},B=I.attributes;let X=0;const j=V.getAttributes();for(const z in j)if(j[z].location>=0){let st=B[z];st===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(st=S.instanceColor));const ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),K[z]=ft,X++}s.attributes=K,s.attributesNum=X,s.index=W}function _(){const S=s.newAttributes;for(let I=0,V=S.length;I<V;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const V=s.newAttributes,W=s.enabledAttributes,K=s.attributeDivisors;V[S]=1,W[S]===0&&(e.enableVertexAttribArray(S),W[S]=1),K[S]!==I&&(e.vertexAttribDivisor(S,I),K[S]=I)}function w(){const S=s.newAttributes,I=s.enabledAttributes;for(let V=0,W=I.length;V<W;V++)I[V]!==S[V]&&(e.disableVertexAttribArray(V),I[V]=0)}function b(S,I,V,W,K,B,X){X===!0?e.vertexAttribIPointer(S,I,V,K,B):e.vertexAttribPointer(S,I,V,W,K,B)}function y(S,I,V,W){_();const K=W.attributes,B=V.getAttributes(),X=I.defaultAttributeValues;for(const j in B){const z=B[j];if(z.location>=0){let it=K[j];if(it===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){const st=it.normalized,ft=it.itemSize,Et=t.get(it);if(Et===void 0)continue;const Tt=Et.buffer,Kt=Et.type,Yt=Et.bytesPerElement,Z=Kt===e.INT||Kt===e.UNSIGNED_INT||it.gpuType===Wu;if(it.isInterleavedBufferAttribute){const et=it.data,xt=et.stride,Rt=it.offset;if(et.isInstancedInterleavedBuffer){for(let vt=0;vt<z.locationSize;vt++)p(z.location+vt,et.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let vt=0;vt<z.locationSize;vt++)m(z.location+vt);e.bindBuffer(e.ARRAY_BUFFER,Tt);for(let vt=0;vt<z.locationSize;vt++)b(z.location+vt,ft/z.locationSize,Kt,st,xt*Yt,(Rt+ft/z.locationSize*vt)*Yt,Z)}else{if(it.isInstancedBufferAttribute){for(let et=0;et<z.locationSize;et++)p(z.location+et,it.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let et=0;et<z.locationSize;et++)m(z.location+et);e.bindBuffer(e.ARRAY_BUFFER,Tt);for(let et=0;et<z.locationSize;et++)b(z.location+et,ft/z.locationSize,Kt,st,ft*Yt,ft/z.locationSize*et*Yt,Z)}}else if(X!==void 0){const st=X[j];if(st!==void 0)switch(st.length){case 2:e.vertexAttrib2fv(z.location,st);break;case 3:e.vertexAttrib3fv(z.location,st);break;case 4:e.vertexAttrib4fv(z.location,st);break;default:e.vertexAttrib1fv(z.location,st)}}}}w()}function L(){N();for(const S in i){const I=i[S];for(const V in I){const W=I[V];for(const K in W)h(W[K].object),delete W[K];delete I[V]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const V in I){const W=I[V];for(const K in W)h(W[K].object),delete W[K];delete I[V]}delete i[S.id]}function P(S){for(const I in i){const V=i[I];if(V[S.id]===void 0)continue;const W=V[S.id];for(const K in W)h(W[K].object),delete W[K];delete V[S.id]}}function N(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function OS(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];n.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function BS(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==ui&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const N=P===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Pi&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ji&&!N)}function l(P){if(P==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function kS(e){const t=this;let n=null,i=0,r=!1,s=!1;const o=new kr,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const w=s?0:i,b=w*4;let y=p.clippingState||null;l.value=y,y=h(g,f,b,d);for(let L=0;L!==b;++L)y[L]=n[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function zS(e){let t=new WeakMap;function n(o,a){return a===Ih?o.mapping=Ys:a===Dh&&(o.mapping=qs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ih||a===Dh)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new n2(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Is=4,Ep=[.125,.215,.35,.446,.526,.582],Gr=20,Qc=new hf,wp=new Wt;let th=null,eh=0,nh=0,ih=!1;const zr=(1+Math.sqrt(5))/2,bs=1/zr,Tp=[new C(-zr,bs,0),new C(zr,bs,0),new C(-bs,0,zr),new C(bs,0,zr),new C(0,zr,-bs),new C(0,zr,bs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],VS=new C;class Ap{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=VS}=s;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ys||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Ci,format:ui,colorSpace:js,depthBuffer:!1},r=Cp(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cp(t,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=HS(s)),this._blurMaterial=GS(s,t,n)}return r}_compileMaterial(t){const n=new ye(this._lodPlanes[0],t);this._renderer.compile(n,Qc)}_sceneToCubeUV(t,n,i,r,s){const l=new Un(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(wp),u.toneMapping=vr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new nr({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new ye(new ci,_);let p=!1;const w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,p=!0):(_.color.copy(wp),p=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));const L=this._cubeSize;Qa(r,y*L,b>2?L:0,L,L),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===Ys||t.mapping===qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Qa(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Qc)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Tp[(r-s-1)%Tp.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ye(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Gr-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Gr;m>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gr}`);const p=[];let w=0;for(let P=0;P<Gr;++P){const N=P/_,M=Math.exp(-N*N/2);p.push(M),P===0?w+=M:P<m&&(w+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const y=this._sizeLods[r],L=3*y*(r>b-Is?r-b+Is:0),R=4*(this._cubeSize-y);Qa(n,L,R,3*y,2*y),l.setRenderTarget(n),l.render(u,Qc)}}function HS(e){const t=[],n=[],i=[];let r=e;const s=e-Is+1+Ep.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>e-Is?l=Ep[o-e+Is-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let R=0;R<d;R++){const P=R%3*2/3-1,N=R>2?0:-1,M=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];w.set(M,_*g*R),b.set(f,m*g*R);const S=[R,R,R,R,R,R];y.set(S,p*g*R)}const L=new Ue;L.setAttribute("position",new xe(w,_)),L.setAttribute("uv",new xe(b,m)),L.setAttribute("faceIndex",new xe(y,p)),t.push(L),r>Is&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Cp(e,t,n){const i=new Qn(e,t,n);return i.texture.mapping=zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qa(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function GS(e,t,n){const i=new Float32Array(Gr),r=new C(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Rp(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Pp(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function WS(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ih||l===Dh,h=l===Ys||l===qs;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new Ap(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(n===null&&(n=new Ap(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function XS(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ea("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function YS(e,t,n,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],e.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let b=0,y=w.length;b<y;b+=3){const L=w[b+0],R=w[b+1],P=w[b+2];f.push(L,R,R,P,P,L)}}else if(g!==void 0){const w=g.array;_=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){const L=b+0,R=b+1,P=b+2;f.push(L,R,R,P,P,L)}}else return;const m=new(B0(f)?H0:V0)(f,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qS(e,t,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){e.drawElements(i,d,s,f*o),n.update(d,i,1)}function c(f,d,g){g!==0&&(e.drawElementsInstanced(i,d,s,f*o,g),n.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];n.update(m,i,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jS(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function $S(e,t,n){const i=new WeakMap,r=new Me;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let S=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let L=a.attributes.position.count*y,R=1;L>t.maxTextureSize&&(R=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const P=new Float32Array(L*R*4*u),N=new k0(P,L,R,u);N.type=ji,N.needsUpdate=!0;const M=y*4;for(let I=0;I<u;I++){const V=p[I],W=w[I],K=b[I],B=L*R*4*I;for(let X=0;X<V.count;X++){const j=X*M;g===!0&&(r.fromBufferAttribute(V,X),P[B+j+0]=r.x,P[B+j+1]=r.y,P[B+j+2]=r.z,P[B+j+3]=0),_===!0&&(r.fromBufferAttribute(W,X),P[B+j+4]=r.x,P[B+j+5]=r.y,P[B+j+6]=r.z,P[B+j+7]=0),m===!0&&(r.fromBufferAttribute(K,X),P[B+j+8]=r.x,P[B+j+9]=r.y,P[B+j+10]=r.z,P[B+j+11]=K.itemSize===4?r.w:1)}}f={count:u,texture:N,size:new ot(L,R)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function KS(e,t,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const cg=new _n,Lp=new K0(1,1),hg=new k0,ug=new zv,fg=new X0,Ip=[],Dp=[],Up=new Float32Array(16),Np=new Float32Array(9),Fp=new Float32Array(4);function fo(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let s=Ip[r];if(s===void 0&&(s=new Float32Array(r),Ip[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function Qe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Hl(e,t){let n=Dp[t];n===void 0&&(n=new Int32Array(t),Dp[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function ZS(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function JS(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2fv(this.addr,t),tn(n,t)}}function QS(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qe(n,t))return;e.uniform3fv(this.addr,t),tn(n,t)}}function tM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4fv(this.addr,t),tn(n,t)}}function eM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tn(n,t)}else{if(Qe(n,i))return;Fp.set(i),e.uniformMatrix2fv(this.addr,!1,Fp),tn(n,i)}}function nM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tn(n,t)}else{if(Qe(n,i))return;Np.set(i),e.uniformMatrix3fv(this.addr,!1,Np),tn(n,i)}}function iM(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tn(n,t)}else{if(Qe(n,i))return;Up.set(i),e.uniformMatrix4fv(this.addr,!1,Up),tn(n,i)}}function rM(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2iv(this.addr,t),tn(n,t)}}function oM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3iv(this.addr,t),tn(n,t)}}function aM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4iv(this.addr,t),tn(n,t)}}function lM(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2uiv(this.addr,t),tn(n,t)}}function hM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3uiv(this.addr,t),tn(n,t)}}function uM(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4uiv(this.addr,t),tn(n,t)}}function fM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(Lp.compareFunction=O0,s=Lp):s=cg,n.setTexture2D(t||s,r)}function dM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||ug,r)}function pM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||fg,r)}function mM(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||hg,r)}function gM(e){switch(e){case 5126:return ZS;case 35664:return JS;case 35665:return QS;case 35666:return tM;case 35674:return eM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return rM;case 35667:case 35671:return sM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return lM;case 36294:return cM;case 36295:return hM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}function _M(e,t){e.uniform1fv(this.addr,t)}function vM(e,t){const n=fo(t,this.size,2);e.uniform2fv(this.addr,n)}function xM(e,t){const n=fo(t,this.size,3);e.uniform3fv(this.addr,n)}function yM(e,t){const n=fo(t,this.size,4);e.uniform4fv(this.addr,n)}function SM(e,t){const n=fo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function MM(e,t){const n=fo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bM(e,t){const n=fo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function EM(e,t){e.uniform1iv(this.addr,t)}function wM(e,t){e.uniform2iv(this.addr,t)}function TM(e,t){e.uniform3iv(this.addr,t)}function AM(e,t){e.uniform4iv(this.addr,t)}function CM(e,t){e.uniform1uiv(this.addr,t)}function RM(e,t){e.uniform2uiv(this.addr,t)}function PM(e,t){e.uniform3uiv(this.addr,t)}function LM(e,t){e.uniform4uiv(this.addr,t)}function IM(e,t,n){const i=this.cache,r=t.length,s=Hl(n,r);Qe(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||cg,s[o])}function DM(e,t,n){const i=this.cache,r=t.length,s=Hl(n,r);Qe(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||ug,s[o])}function UM(e,t,n){const i=this.cache,r=t.length,s=Hl(n,r);Qe(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||fg,s[o])}function NM(e,t,n){const i=this.cache,r=t.length,s=Hl(n,r);Qe(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||hg,s[o])}function FM(e){switch(e){case 5126:return _M;case 35664:return vM;case 35665:return xM;case 35666:return yM;case 35674:return SM;case 35675:return MM;case 35676:return bM;case 5124:case 35670:return EM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return CM;case 36294:return RM;case 36295:return PM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return NM}}class OM{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=gM(n.type)}}class BM{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=FM(n.type)}}class kM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,n[a.id],i)}}}const rh=/(\w+)(\])?(\[|\.)?/g;function Op(e,t){e.seq.push(t),e.map[t.id]=t}function zM(e,t,n){const i=e.name,r=i.length;for(rh.lastIndex=0;;){const s=rh.exec(i),o=rh.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Op(n,c===void 0?new OM(a,e,t):new BM(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new kM(a),Op(n,u)),n=u}}}class dl{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);zM(s,o,this)}}setValue(t,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in n&&i.push(o)}return i}}function Bp(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const VM=37297;let HM=0;function GM(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const kp=new ee;function WM(e){ce._getMatrix(kp,ce.workingColorSpace,e);const t=`mat3( ${kp.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(e)){case Sl:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function zp(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+GM(e.getShaderSource(t),a)}else return s}function XM(e,t){const n=WM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function YM(e,t){let n;switch(t){case S0:n="Linear";break;case M0:n="Reinhard";break;case b0:n="Cineon";break;case Gu:n="ACESFilmic";break;case w0:n="AgX";break;case T0:n="Neutral";break;case E0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const tl=new C;function qM(){ce.getLuminanceCoefficients(tl);const e=tl.x.toFixed(4),t=tl.y.toFixed(4),n=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function $M(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function KM(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=e.getActiveAttrib(t,r),o=s.name;let a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Bo(e){return e!==""}function Vp(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(e){return e.replace(ZM,QM)}const JM=new Map;function QM(e,t){let n=ie[t];if(n===void 0){const i=JM.get(t);if(i!==void 0)n=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gu(n)}const t3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(e){return e.replace(t3,e3)}function e3(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===v0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===x0?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function i3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ys:case qs:t="ENVMAP_TYPE_CUBE";break;case zl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r3(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case qs:t="ENVMAP_MODE_REFRACTION";break}return t}function s3(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case y0:t="ENVMAP_BLENDING_MULTIPLY";break;case rv:t="ENVMAP_BLENDING_MIX";break;case sv:t="ENVMAP_BLENDING_ADD";break}return t}function o3(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function a3(e,t,n,i){const r=e.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=n3(n),c=i3(n),h=r3(n),u=s3(n),f=o3(n),d=jM(n),g=$M(s),_=r.createProgram();let m,p,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Bo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Bo).join(`
`),p.length>0&&(p+=`
`)):(m=[Wp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[Wp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vr?"#define TONE_MAPPING":"",n.toneMapping!==vr?ie.tonemapping_pars_fragment:"",n.toneMapping!==vr?YM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,XM("linearToOutputTexel",n.outputColorSpace),qM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Bo).join(`
`)),o=gu(o),o=Vp(o,n),o=Hp(o,n),a=gu(a),a=Vp(a,n),a=Hp(a,n),o=Gp(o),a=Gp(a),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=w+m+o,y=w+p+a,L=Bp(r,r.VERTEX_SHADER,b),R=Bp(r,r.FRAGMENT_SHADER,y);r.attachShader(_,L),r.attachShader(_,R),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function P(I){if(e.debug.checkShaderErrors){const V=r.getProgramInfoLog(_)||"",W=r.getShaderInfoLog(L)||"",K=r.getShaderInfoLog(R)||"",B=V.trim(),X=W.trim(),j=K.trim();let z=!0,it=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,_,L,R);else{const st=zp(r,L,"vertex"),ft=zp(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+st+`
`+ft)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(X===""||j==="")&&(it=!1);it&&(I.diagnostics={runnable:z,programLog:B,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(L),r.deleteShader(R),N=new dl(r,_),M=KM(r,_)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,VM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=HM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=R,this}let l3=0;class c3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new h3(t),n.set(t,i)),i}}class h3{constructor(t){this.id=l3++,this.code=t,this.usedTimes=0}}function u3(e,t,n,i,r,s,o){const a=new Qu,l=new c3,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,I,V,W){const K=V.fog,B=W.geometry,X=M.isMeshStandardMaterial?V.environment:null,j=(M.isMeshStandardMaterial?n:t).get(M.envMap||X),z=j&&j.mapping===zl?j.image.height:null,it=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=st!==void 0?st.length:0;let Et=0;B.morphAttributes.position!==void 0&&(Et=1),B.morphAttributes.normal!==void 0&&(Et=2),B.morphAttributes.color!==void 0&&(Et=3);let Tt,Kt,Yt,Z;if(it){const pe=Ei[it];Tt=pe.vertexShader,Kt=pe.fragmentShader}else Tt=M.vertexShader,Kt=M.fragmentShader,l.update(M),Yt=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);const et=e.getRenderTarget(),xt=e.state.buffers.depth.getReversed(),Rt=W.isInstancedMesh===!0,vt=W.isBatchedMesh===!0,Zt=!!M.map,Vt=!!M.matcap,T=!!j,Y=!!M.aoMap,tt=!!M.lightMap,J=!!M.bumpMap,Q=!!M.normalMap,pt=!!M.displacementMap,at=!!M.emissiveMap,mt=!!M.metalnessMap,Jt=!!M.roughnessMap,jt=M.anisotropy>0,E=M.clearcoat>0,v=M.dispersion>0,k=M.iridescence>0,q=M.sheen>0,rt=M.transmission>0,$=jt&&!!M.anisotropyMap,Nt=E&&!!M.clearcoatMap,dt=E&&!!M.clearcoatNormalMap,It=E&&!!M.clearcoatRoughnessMap,Dt=k&&!!M.iridescenceMap,lt=k&&!!M.iridescenceThicknessMap,Mt=q&&!!M.sheenColorMap,qt=q&&!!M.sheenRoughnessMap,Ot=!!M.specularMap,yt=!!M.specularColorMap,te=!!M.specularIntensityMap,U=rt&&!!M.transmissionMap,ut=rt&&!!M.thicknessMap,gt=!!M.gradientMap,At=!!M.alphaMap,ct=M.alphaTest>0,nt=!!M.alphaHash,Ut=!!M.extensions;let Qt=vr;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qt=e.toneMapping);const Te={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:Kt,defines:M.defines,customVertexShaderID:Yt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:vt,batchingColor:vt&&W._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&W.instanceColor!==null,instancingMorph:Rt&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?e.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:js,alphaToCoverage:!!M.alphaToCoverage,map:Zt,matcap:Vt,envMap:T,envMapMode:T&&j.mapping,envMapCubeUVHeight:z,aoMap:Y,lightMap:tt,bumpMap:J,normalMap:Q,displacementMap:f&&pt,emissiveMap:at,normalMapObjectSpace:Q&&M.normalMapType===cv,normalMapTangentSpace:Q&&M.normalMapType===F0,metalnessMap:mt,roughnessMap:Jt,anisotropy:jt,anisotropyMap:$,clearcoat:E,clearcoatMap:Nt,clearcoatNormalMap:dt,clearcoatRoughnessMap:It,dispersion:v,iridescence:k,iridescenceMap:Dt,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:qt,specularMap:Ot,specularColorMap:yt,specularIntensityMap:te,transmission:rt,transmissionMap:U,thicknessMap:ut,gradientMap:gt,opaque:M.transparent===!1&&M.blending===Fs&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:ct,alphaHash:nt,combine:M.combine,mapUv:Zt&&_(M.map.channel),aoMapUv:Y&&_(M.aoMap.channel),lightMapUv:tt&&_(M.lightMap.channel),bumpMapUv:J&&_(M.bumpMap.channel),normalMapUv:Q&&_(M.normalMap.channel),displacementMapUv:pt&&_(M.displacementMap.channel),emissiveMapUv:at&&_(M.emissiveMap.channel),metalnessMapUv:mt&&_(M.metalnessMap.channel),roughnessMapUv:Jt&&_(M.roughnessMap.channel),anisotropyMapUv:$&&_(M.anisotropyMap.channel),clearcoatMapUv:Nt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&_(M.sheenRoughnessMap.channel),specularMapUv:Ot&&_(M.specularMap.channel),specularColorMapUv:yt&&_(M.specularColorMap.channel),specularIntensityMapUv:te&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:ut&&_(M.thicknessMap.channel),alphaMapUv:At&&_(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Q||jt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!B.attributes.uv&&(Zt||At),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:W.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Zt&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:at&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nn,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(w(S,M),b(S,M),S.push(e.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function w(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const S=g[M.type];let I;if(S){const V=Ei[S];I=na.clone(V.uniforms)}else I=M.uniforms;return I}function L(M,S){let I;for(let V=0,W=h.length;V<W;V++){const K=h[V];if(K.cacheKey===S){I=K,++I.usedTimes;break}}return I===void 0&&(I=new a3(e,S,M,s),h.push(I)),I}function R(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:N}}function f3(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function d3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Xp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Yp(){const e=[];let t=0;const n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,f,d,g,_,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):n.push(p)}function l(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):n.unshift(p)}function c(u,f){n.length>1&&n.sort(u||d3),i.length>1&&i.sort(f||Xp),r.length>1&&r.sort(f||Xp)}function h(){for(let u=t,f=e.length;u<f;u++){const d=e[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function p3(){let e=new WeakMap;function t(i,r){const s=e.get(i);let o;return s===void 0?(o=new Yp,e.set(i,[o])):r>=s.length?(o=new Yp,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function m3(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new C,color:new Wt};break;case"SpotLight":n={position:new C,direction:new C,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":n={color:new Wt,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=n,n}}}function g3(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let _3=0;function v3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function x3(e){const t=new m3,n=g3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const r=new C,s=new be,o=new be;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,b=0,y=0,L=0,R=0,P=0;c.sort(v3);for(let M=0,S=c.length;M<S;M++){const I=c[M],V=I.color,W=I.intensity,K=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*W,u+=V.g*W,f+=V.b*W;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],W);P++}else if(I.isDirectionalLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,z=n.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=I.shadow.matrix,w++}i.directional[d]=X,d++}else if(I.isSpotLight){const X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(V).multiplyScalar(W),X.distance=K,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[_]=X;const j=I.shadow;if(I.map&&(i.spotLightMap[L]=I.map,L++,j.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[_]=j.matrix,I.castShadow){const z=n.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=B,y++}_++}else if(I.isRectAreaLight){const X=t.get(I);X.color.copy(V).multiplyScalar(W),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=X,m++}else if(I.isPointLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const j=I.shadow,z=n.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=X,g++}else if(I.isHemisphereLight){const X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(W),X.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[p]=X,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const N=i.hash;(N.directionalLength!==d||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==w||N.numPointShadows!==b||N.numSpotShadows!==y||N.numSpotMaps!==L||N.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+L-R,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,N.directionalLength=d,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=w,N.numPointShadows=b,N.numSpotShadows=y,N.numSpotMaps=L,N.numLightProbes=P,i.version=_3++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const b=c[p];if(b.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function qp(e){const t=new x3(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function y3(e){let t=new WeakMap;function n(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new qp(e),t.set(r,[a])):s>=o.length?(a=new qp(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const S3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M3=`uniform sampler2D shadow_pass;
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
}`;function b3(e,t,n){let i=new ef;const r=new ot,s=new ot,o=new Me,a=new W2({depthPacking:lv}),l=new X2,c={},h=n.maxTextureSize,u={[er]:gn,[gn]:er,[Nn]:Nn},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:S3,fragmentShader:M3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ye(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=v0;let p=this.type;this.render=function(R,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const M=e.getRenderTarget(),S=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),V=e.state;V.setBlending(Ki),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const W=p!==Hi&&this.type===Hi,K=p===Hi&&this.type!==Hi;for(let B=0,X=R.length;B<X;B++){const j=R[B],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const it=z.getFrameExtents();if(r.multiply(it),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/it.x),r.x=s.x*it.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/it.y),r.y=s.y*it.y,z.mapSize.y=s.y)),z.map===null||W===!0||K===!0){const ft=this.type!==Hi?{minFilter:di,magFilter:di}:{};z.map!==null&&z.map.dispose(),z.map=new Qn(r.x,r.y,ft),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const st=z.getViewportCount();for(let ft=0;ft<st;ft++){const Et=z.getViewport(ft);o.set(s.x*Et.x,s.y*Et.y,s.x*Et.z,s.y*Et.w),V.viewport(o),z.updateMatrices(j,ft),i=z.getFrustum(),y(P,N,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===Hi&&w(z,N),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(M,S,I)};function w(R,P){const N=t.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Qn(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(P,null,N,f,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(P,null,N,d,_,null)}function b(R,P,N,M){let S=null;const I=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)S=I;else if(S=N.isPointLight===!0?l:a,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const V=S.uuid,W=P.uuid;let K=c[V];K===void 0&&(K={},c[V]=K);let B=K[W];B===void 0&&(B=S.clone(),K[W]=B,P.addEventListener("dispose",L)),S=B}if(S.visible=P.visible,S.wireframe=P.wireframe,M===Hi?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const V=e.properties.get(S);V.light=N}return S}function y(R,P,N,M,S){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Hi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);const W=t.update(R),K=R.material;if(Array.isArray(K)){const B=W.groups;for(let X=0,j=B.length;X<j;X++){const z=B[X],it=K[z.materialIndex];if(it&&it.visible){const st=b(R,it,M,S);R.onBeforeShadow(e,R,P,N,W,st,z),e.renderBufferDirect(N,null,W,st,R,z),R.onAfterShadow(e,R,P,N,W,st,z)}}}else if(K.visible){const B=b(R,K,M,S);R.onBeforeShadow(e,R,P,N,W,B,null),e.renderBufferDirect(N,null,W,B,R,null),R.onAfterShadow(e,R,P,N,W,B,null)}}const V=R.children;for(let W=0,K=V.length;W<K;W++)y(V[W],P,N,M,S)}function L(R){R.target.removeEventListener("dispose",L);for(const N in c){const M=c[N],S=R.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const E3={[wh]:Th,[Ah]:Ph,[Ch]:Lh,[Xs]:Rh,[Th]:wh,[Ph]:Ah,[Lh]:Ch,[Rh]:Xs};function w3(e,t){function n(){let U=!1;const ut=new Me;let gt=null;const At=new Me(0,0,0,0);return{setMask:function(ct){gt!==ct&&!U&&(e.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){U=ct},setClear:function(ct,nt,Ut,Qt,Te){Te===!0&&(ct*=Qt,nt*=Qt,Ut*=Qt),ut.set(ct,nt,Ut,Qt),At.equals(ut)===!1&&(e.clearColor(ct,nt,Ut,Qt),At.copy(ut))},reset:function(){U=!1,gt=null,At.set(-1,0,0,0)}}}function i(){let U=!1,ut=!1,gt=null,At=null,ct=null;return{setReversed:function(nt){if(ut!==nt){const Ut=t.get("EXT_clip_control");nt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ut=nt;const Qt=ct;ct=null,this.setClear(Qt)}},getReversed:function(){return ut},setTest:function(nt){nt?et(e.DEPTH_TEST):xt(e.DEPTH_TEST)},setMask:function(nt){gt!==nt&&!U&&(e.depthMask(nt),gt=nt)},setFunc:function(nt){if(ut&&(nt=E3[nt]),At!==nt){switch(nt){case wh:e.depthFunc(e.NEVER);break;case Th:e.depthFunc(e.ALWAYS);break;case Ah:e.depthFunc(e.LESS);break;case Xs:e.depthFunc(e.LEQUAL);break;case Ch:e.depthFunc(e.EQUAL);break;case Rh:e.depthFunc(e.GEQUAL);break;case Ph:e.depthFunc(e.GREATER);break;case Lh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}At=nt}},setLocked:function(nt){U=nt},setClear:function(nt){ct!==nt&&(ut&&(nt=1-nt),e.clearDepth(nt),ct=nt)},reset:function(){U=!1,gt=null,At=null,ct=null,ut=!1}}}function r(){let U=!1,ut=null,gt=null,At=null,ct=null,nt=null,Ut=null,Qt=null,Te=null;return{setTest:function(pe){U||(pe?et(e.STENCIL_TEST):xt(e.STENCIL_TEST))},setMask:function(pe){ut!==pe&&!U&&(e.stencilMask(pe),ut=pe)},setFunc:function(pe,Fi,xi){(gt!==pe||At!==Fi||ct!==xi)&&(e.stencilFunc(pe,Fi,xi),gt=pe,At=Fi,ct=xi)},setOp:function(pe,Fi,xi){(nt!==pe||Ut!==Fi||Qt!==xi)&&(e.stencilOp(pe,Fi,xi),nt=pe,Ut=Fi,Qt=xi)},setLocked:function(pe){U=pe},setClear:function(pe){Te!==pe&&(e.clearStencil(pe),Te=pe)},reset:function(){U=!1,ut=null,gt=null,At=null,ct=null,nt=null,Ut=null,Qt=null,Te=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,y=null,L=null,R=null,P=new Wt(0,0,0),N=0,M=!1,S=null,I=null,V=null,W=null,K=null;const B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=j>=2);let it=null,st={};const ft=e.getParameter(e.SCISSOR_BOX),Et=e.getParameter(e.VIEWPORT),Tt=new Me().fromArray(ft),Kt=new Me().fromArray(Et);function Yt(U,ut,gt,At){const ct=new Uint8Array(4),nt=e.createTexture();e.bindTexture(U,nt),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ut=0;Ut<gt;Ut++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(ut,0,e.RGBA,1,1,At,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(ut+Ut,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return nt}const Z={};Z[e.TEXTURE_2D]=Yt(e.TEXTURE_2D,e.TEXTURE_2D,1),Z[e.TEXTURE_CUBE_MAP]=Yt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[e.TEXTURE_2D_ARRAY]=Yt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Z[e.TEXTURE_3D]=Yt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(e.DEPTH_TEST),o.setFunc(Xs),J(!1),Q(Bd),et(e.CULL_FACE),Y(Ki);function et(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function xt(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function Rt(U,ut){return u[U]!==ut?(e.bindFramebuffer(U,ut),u[U]=ut,U===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ut),U===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ut),!0):!1}function vt(U,ut){let gt=d,At=!1;if(U){gt=f.get(ut),gt===void 0&&(gt=[],f.set(ut,gt));const ct=U.textures;if(gt.length!==ct.length||gt[0]!==e.COLOR_ATTACHMENT0){for(let nt=0,Ut=ct.length;nt<Ut;nt++)gt[nt]=e.COLOR_ATTACHMENT0+nt;gt.length=ct.length,At=!0}}else gt[0]!==e.BACK&&(gt[0]=e.BACK,At=!0);At&&e.drawBuffers(gt)}function Zt(U){return g!==U?(e.useProgram(U),g=U,!0):!1}const Vt={[Hr]:e.FUNC_ADD,[V_]:e.FUNC_SUBTRACT,[H_]:e.FUNC_REVERSE_SUBTRACT};Vt[G_]=e.MIN,Vt[W_]=e.MAX;const T={[X_]:e.ZERO,[Y_]:e.ONE,[q_]:e.SRC_COLOR,[bh]:e.SRC_ALPHA,[Q_]:e.SRC_ALPHA_SATURATE,[Z_]:e.DST_COLOR,[$_]:e.DST_ALPHA,[j_]:e.ONE_MINUS_SRC_COLOR,[Eh]:e.ONE_MINUS_SRC_ALPHA,[J_]:e.ONE_MINUS_DST_COLOR,[K_]:e.ONE_MINUS_DST_ALPHA,[tv]:e.CONSTANT_COLOR,[ev]:e.ONE_MINUS_CONSTANT_COLOR,[nv]:e.CONSTANT_ALPHA,[iv]:e.ONE_MINUS_CONSTANT_ALPHA};function Y(U,ut,gt,At,ct,nt,Ut,Qt,Te,pe){if(U===Ki){_===!0&&(xt(e.BLEND),_=!1);return}if(_===!1&&(et(e.BLEND),_=!0),U!==z_){if(U!==m||pe!==M){if((p!==Hr||y!==Hr)&&(e.blendEquation(e.FUNC_ADD),p=Hr,y=Hr),pe)switch(U){case Fs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pe:e.blendFunc(e.ONE,e.ONE);break;case kd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case zd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Fs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pe:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case kd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,b=null,L=null,R=null,P.set(0,0,0),N=0,m=U,M=pe}return}ct=ct||ut,nt=nt||gt,Ut=Ut||At,(ut!==p||ct!==y)&&(e.blendEquationSeparate(Vt[ut],Vt[ct]),p=ut,y=ct),(gt!==w||At!==b||nt!==L||Ut!==R)&&(e.blendFuncSeparate(T[gt],T[At],T[nt],T[Ut]),w=gt,b=At,L=nt,R=Ut),(Qt.equals(P)===!1||Te!==N)&&(e.blendColor(Qt.r,Qt.g,Qt.b,Te),P.copy(Qt),N=Te),m=U,M=!1}function tt(U,ut){U.side===Nn?xt(e.CULL_FACE):et(e.CULL_FACE);let gt=U.side===gn;ut&&(gt=!gt),J(gt),U.blending===Fs&&U.transparent===!1?Y(Ki):Y(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const At=U.stencilWrite;a.setTest(At),At&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?et(e.SAMPLE_ALPHA_TO_COVERAGE):xt(e.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){S!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),S=U)}function Q(U){U!==B_?(et(e.CULL_FACE),U!==I&&(U===Bd?e.cullFace(e.BACK):U===k_?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xt(e.CULL_FACE),I=U}function pt(U){U!==V&&(X&&e.lineWidth(U),V=U)}function at(U,ut,gt){U?(et(e.POLYGON_OFFSET_FILL),(W!==ut||K!==gt)&&(e.polygonOffset(ut,gt),W=ut,K=gt)):xt(e.POLYGON_OFFSET_FILL)}function mt(U){U?et(e.SCISSOR_TEST):xt(e.SCISSOR_TEST)}function Jt(U){U===void 0&&(U=e.TEXTURE0+B-1),it!==U&&(e.activeTexture(U),it=U)}function jt(U,ut,gt){gt===void 0&&(it===null?gt=e.TEXTURE0+B-1:gt=it);let At=st[gt];At===void 0&&(At={type:void 0,texture:void 0},st[gt]=At),(At.type!==U||At.texture!==ut)&&(it!==gt&&(e.activeTexture(gt),it=gt),e.bindTexture(U,ut||Z[U]),At.type=U,At.texture=ut)}function E(){const U=st[it];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{e.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{e.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{e.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{e.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{e.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{e.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{e.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{e.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{e.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(U){Tt.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),Tt.copy(U))}function qt(U){Kt.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),Kt.copy(U))}function Ot(U,ut){let gt=c.get(ut);gt===void 0&&(gt=new WeakMap,c.set(ut,gt));let At=gt.get(U);At===void 0&&(At=e.getUniformBlockIndex(ut,U.name),gt.set(U,At))}function yt(U,ut){const At=c.get(ut).get(U);l.get(ut)!==At&&(e.uniformBlockBinding(ut,At,U.__bindingPointIndex),l.set(ut,At))}function te(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},it=null,st={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,y=null,L=null,R=null,P=new Wt(0,0,0),N=0,M=!1,S=null,I=null,V=null,W=null,K=null,Tt.set(0,0,e.canvas.width,e.canvas.height),Kt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:et,disable:xt,bindFramebuffer:Rt,drawBuffers:vt,useProgram:Zt,setBlending:Y,setMaterial:tt,setFlipSided:J,setCullFace:Q,setLineWidth:pt,setPolygonOffset:at,setScissorTest:mt,activeTexture:Jt,bindTexture:jt,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:k,texImage2D:Dt,texImage3D:lt,updateUBOMapping:Ot,uniformBlockBinding:yt,texStorage2D:dt,texStorage3D:It,texSubImage2D:q,texSubImage3D:rt,compressedTexSubImage2D:$,compressedTexSubImage3D:Nt,scissor:Mt,viewport:qt,reset:te}}function T3(e,t,n,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return d?new OffscreenCanvas(E,v):bl("canvas")}function _(E,v,k){let q=1;const rt=jt(E);if((rt.width>k||rt.height>k)&&(q=k/Math.max(rt.width,rt.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const $=Math.floor(q*rt.width),Nt=Math.floor(q*rt.height);u===void 0&&(u=g($,Nt));const dt=v?g($,Nt):u;return dt.width=$,dt.height=Nt,dt.getContext("2d").drawImage(E,0,0,$,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+$+"x"+Nt+")."),dt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){e.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(E,v,k,q,rt=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=v;if(v===e.RED&&(k===e.FLOAT&&($=e.R32F),k===e.HALF_FLOAT&&($=e.R16F),k===e.UNSIGNED_BYTE&&($=e.R8)),v===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.R8UI),k===e.UNSIGNED_SHORT&&($=e.R16UI),k===e.UNSIGNED_INT&&($=e.R32UI),k===e.BYTE&&($=e.R8I),k===e.SHORT&&($=e.R16I),k===e.INT&&($=e.R32I)),v===e.RG&&(k===e.FLOAT&&($=e.RG32F),k===e.HALF_FLOAT&&($=e.RG16F),k===e.UNSIGNED_BYTE&&($=e.RG8)),v===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.RG8UI),k===e.UNSIGNED_SHORT&&($=e.RG16UI),k===e.UNSIGNED_INT&&($=e.RG32UI),k===e.BYTE&&($=e.RG8I),k===e.SHORT&&($=e.RG16I),k===e.INT&&($=e.RG32I)),v===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.RGB8UI),k===e.UNSIGNED_SHORT&&($=e.RGB16UI),k===e.UNSIGNED_INT&&($=e.RGB32UI),k===e.BYTE&&($=e.RGB8I),k===e.SHORT&&($=e.RGB16I),k===e.INT&&($=e.RGB32I)),v===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.RGBA8UI),k===e.UNSIGNED_SHORT&&($=e.RGBA16UI),k===e.UNSIGNED_INT&&($=e.RGBA32UI),k===e.BYTE&&($=e.RGBA8I),k===e.SHORT&&($=e.RGBA16I),k===e.INT&&($=e.RGBA32I)),v===e.RGB&&(k===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),v===e.RGBA){const Nt=rt?Sl:ce.getTransfer(q);k===e.FLOAT&&($=e.RGBA32F),k===e.HALF_FLOAT&&($=e.RGBA16F),k===e.UNSIGNED_BYTE&&($=Nt===ge?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(E,v){let k;return E?v===null||v===Jr||v===Zo?k=e.DEPTH24_STENCIL8:v===ji?k=e.DEPTH32F_STENCIL8:v===Ko&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Jr||v===Zo?k=e.DEPTH_COMPONENT24:v===ji?k=e.DEPTH_COMPONENT32F:v===Ko&&(k=e.DEPTH_COMPONENT16),k}function L(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==di&&E.minFilter!==Zn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){const v=E.target;v.removeEventListener("dispose",R),N(v),v.isVideoTexture&&h.delete(v)}function P(E){const v=E.target;v.removeEventListener("dispose",P),S(v)}function N(E){const v=i.get(E);if(v.__webglInit===void 0)return;const k=E.source,q=f.get(k);if(q){const rt=q[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(E),Object.keys(q).length===0&&f.delete(k)}i.remove(E)}function M(E){const v=i.get(E);e.deleteTexture(v.__webglTexture);const k=E.source,q=f.get(k);delete q[v.__cacheKey],o.memory.textures--}function S(E){const v=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let rt=0;rt<v.__webglFramebuffer[q].length;rt++)e.deleteFramebuffer(v.__webglFramebuffer[q][rt]);else e.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)e.deleteFramebuffer(v.__webglFramebuffer[q]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=E.textures;for(let q=0,rt=k.length;q<rt;q++){const $=i.get(k[q]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(k[q])}i.remove(E)}let I=0;function V(){I=0}function W(){const E=I;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E}function K(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function B(E,v){const k=i.get(E);if(E.isVideoTexture&&mt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){const q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,E,v);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+v)}function X(E,v){const k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Z(k,E,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+v)}function j(E,v){const k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Z(k,E,v);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+v)}function z(E,v){const k=i.get(E);if(E.version>0&&k.__version!==E.version){et(k,E,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+v)}const it={[Uh]:e.REPEAT,[Xr]:e.CLAMP_TO_EDGE,[Nh]:e.MIRRORED_REPEAT},st={[di]:e.NEAREST,[ov]:e.NEAREST_MIPMAP_NEAREST,[Ea]:e.NEAREST_MIPMAP_LINEAR,[Zn]:e.LINEAR,[bc]:e.LINEAR_MIPMAP_NEAREST,[qi]:e.LINEAR_MIPMAP_LINEAR},ft={[hv]:e.NEVER,[gv]:e.ALWAYS,[uv]:e.LESS,[O0]:e.LEQUAL,[fv]:e.EQUAL,[mv]:e.GEQUAL,[dv]:e.GREATER,[pv]:e.NOTEQUAL};function Et(E,v){if(v.type===ji&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Zn||v.magFilter===bc||v.magFilter===Ea||v.magFilter===qi||v.minFilter===Zn||v.minFilter===bc||v.minFilter===Ea||v.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,it[v.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,it[v.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,it[v.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,st[v.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,st[v.minFilter]),v.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,ft[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===di||v.minFilter!==Ea&&v.minFilter!==qi||v.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Tt(E,v){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",R));const q=v.source;let rt=f.get(q);rt===void 0&&(rt={},f.set(q,rt));const $=K(v);if($!==E.__cacheKey){rt[$]===void 0&&(rt[$]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0),rt[$].usedTimes++;const Nt=rt[E.__cacheKey];Nt!==void 0&&(rt[E.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(v)),E.__cacheKey=$,E.__webglTexture=rt[$].texture}return k}function Kt(E,v,k){return Math.floor(Math.floor(E/k)/v)}function Yt(E,v,k,q){const $=E.updateRanges;if($.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,k,q,v.data);else{$.sort((lt,Mt)=>lt.start-Mt.start);let Nt=0;for(let lt=1;lt<$.length;lt++){const Mt=$[Nt],qt=$[lt],Ot=Mt.start+Mt.count,yt=Kt(qt.start,v.width,4),te=Kt(Mt.start,v.width,4);qt.start<=Ot+1&&yt===te&&Kt(qt.start+qt.count-1,v.width,4)===yt?Mt.count=Math.max(Mt.count,qt.start+qt.count-Mt.start):(++Nt,$[Nt]=qt)}$.length=Nt+1;const dt=e.getParameter(e.UNPACK_ROW_LENGTH),It=e.getParameter(e.UNPACK_SKIP_PIXELS),Dt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let lt=0,Mt=$.length;lt<Mt;lt++){const qt=$[lt],Ot=Math.floor(qt.start/4),yt=Math.ceil(qt.count/4),te=Ot%v.width,U=Math.floor(Ot/v.width),ut=yt,gt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,te),e.pixelStorei(e.UNPACK_SKIP_ROWS,U),n.texSubImage2D(e.TEXTURE_2D,0,te,U,ut,gt,k,q,v.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,dt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,It),e.pixelStorei(e.UNPACK_SKIP_ROWS,Dt)}}function Z(E,v,k){let q=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=e.TEXTURE_3D);const rt=Tt(E,v),$=v.source;n.bindTexture(q,E.__webglTexture,e.TEXTURE0+k);const Nt=i.get($);if($.version!==Nt.__version||rt===!0){n.activeTexture(e.TEXTURE0+k);const dt=ce.getPrimaries(ce.workingColorSpace),It=v.colorSpace===mr?null:ce.getPrimaries(v.colorSpace),Dt=v.colorSpace===mr||dt===It?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let lt=_(v.image,!1,r.maxTextureSize);lt=Jt(v,lt);const Mt=s.convert(v.format,v.colorSpace),qt=s.convert(v.type);let Ot=b(v.internalFormat,Mt,qt,v.colorSpace,v.isVideoTexture);Et(q,v);let yt;const te=v.mipmaps,U=v.isVideoTexture!==!0,ut=Nt.__version===void 0||rt===!0,gt=$.dataReady,At=L(v,lt);if(v.isDepthTexture)Ot=y(v.format===Qo,v.type),ut&&(U?n.texStorage2D(e.TEXTURE_2D,1,Ot,lt.width,lt.height):n.texImage2D(e.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Mt,qt,null));else if(v.isDataTexture)if(te.length>0){U&&ut&&n.texStorage2D(e.TEXTURE_2D,At,Ot,te[0].width,te[0].height);for(let ct=0,nt=te.length;ct<nt;ct++)yt=te[ct],U?gt&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,yt.width,yt.height,Mt,qt,yt.data):n.texImage2D(e.TEXTURE_2D,ct,Ot,yt.width,yt.height,0,Mt,qt,yt.data);v.generateMipmaps=!1}else U?(ut&&n.texStorage2D(e.TEXTURE_2D,At,Ot,lt.width,lt.height),gt&&Yt(v,lt,Mt,qt)):n.texImage2D(e.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Mt,qt,lt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ut&&n.texStorage3D(e.TEXTURE_2D_ARRAY,At,Ot,te[0].width,te[0].height,lt.depth);for(let ct=0,nt=te.length;ct<nt;ct++)if(yt=te[ct],v.format!==ui)if(Mt!==null)if(U){if(gt)if(v.layerUpdates.size>0){const Ut=bp(yt.width,yt.height,v.format,v.type);for(const Qt of v.layerUpdates){const Te=yt.data.subarray(Qt*Ut/yt.data.BYTES_PER_ELEMENT,(Qt+1)*Ut/yt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,Qt,yt.width,yt.height,1,Mt,Te)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,lt.depth,Mt,yt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ct,Ot,yt.width,yt.height,lt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,lt.depth,Mt,qt,yt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ct,Ot,yt.width,yt.height,lt.depth,0,Mt,qt,yt.data)}else{U&&ut&&n.texStorage2D(e.TEXTURE_2D,At,Ot,te[0].width,te[0].height);for(let ct=0,nt=te.length;ct<nt;ct++)yt=te[ct],v.format!==ui?Mt!==null?U?gt&&n.compressedTexSubImage2D(e.TEXTURE_2D,ct,0,0,yt.width,yt.height,Mt,yt.data):n.compressedTexImage2D(e.TEXTURE_2D,ct,Ot,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,yt.width,yt.height,Mt,qt,yt.data):n.texImage2D(e.TEXTURE_2D,ct,Ot,yt.width,yt.height,0,Mt,qt,yt.data)}else if(v.isDataArrayTexture)if(U){if(ut&&n.texStorage3D(e.TEXTURE_2D_ARRAY,At,Ot,lt.width,lt.height,lt.depth),gt)if(v.layerUpdates.size>0){const ct=bp(lt.width,lt.height,v.format,v.type);for(const nt of v.layerUpdates){const Ut=lt.data.subarray(nt*ct/lt.data.BYTES_PER_ELEMENT,(nt+1)*ct/lt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,Mt,qt,Ut)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,qt,lt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,Mt,qt,lt.data);else if(v.isData3DTexture)U?(ut&&n.texStorage3D(e.TEXTURE_3D,At,Ot,lt.width,lt.height,lt.depth),gt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,qt,lt.data)):n.texImage3D(e.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,Mt,qt,lt.data);else if(v.isFramebufferTexture){if(ut)if(U)n.texStorage2D(e.TEXTURE_2D,At,Ot,lt.width,lt.height);else{let ct=lt.width,nt=lt.height;for(let Ut=0;Ut<At;Ut++)n.texImage2D(e.TEXTURE_2D,Ut,Ot,ct,nt,0,Mt,qt,null),ct>>=1,nt>>=1}}else if(te.length>0){if(U&&ut){const ct=jt(te[0]);n.texStorage2D(e.TEXTURE_2D,At,Ot,ct.width,ct.height)}for(let ct=0,nt=te.length;ct<nt;ct++)yt=te[ct],U?gt&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,Mt,qt,yt):n.texImage2D(e.TEXTURE_2D,ct,Ot,Mt,qt,yt);v.generateMipmaps=!1}else if(U){if(ut){const ct=jt(lt);n.texStorage2D(e.TEXTURE_2D,At,Ot,ct.width,ct.height)}gt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Mt,qt,lt)}else n.texImage2D(e.TEXTURE_2D,0,Ot,Mt,qt,lt);m(v)&&p(q),Nt.__version=$.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function et(E,v,k){if(v.image.length!==6)return;const q=Tt(E,v),rt=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+k);const $=i.get(rt);if(rt.version!==$.__version||q===!0){n.activeTexture(e.TEXTURE0+k);const Nt=ce.getPrimaries(ce.workingColorSpace),dt=v.colorSpace===mr?null:ce.getPrimaries(v.colorSpace),It=v.colorSpace===mr||Nt===dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Dt=v.isCompressedTexture||v.image[0].isCompressedTexture,lt=v.image[0]&&v.image[0].isDataTexture,Mt=[];for(let nt=0;nt<6;nt++)!Dt&&!lt?Mt[nt]=_(v.image[nt],!0,r.maxCubemapSize):Mt[nt]=lt?v.image[nt].image:v.image[nt],Mt[nt]=Jt(v,Mt[nt]);const qt=Mt[0],Ot=s.convert(v.format,v.colorSpace),yt=s.convert(v.type),te=b(v.internalFormat,Ot,yt,v.colorSpace),U=v.isVideoTexture!==!0,ut=$.__version===void 0||q===!0,gt=rt.dataReady;let At=L(v,qt);Et(e.TEXTURE_CUBE_MAP,v);let ct;if(Dt){U&&ut&&n.texStorage2D(e.TEXTURE_CUBE_MAP,At,te,qt.width,qt.height);for(let nt=0;nt<6;nt++){ct=Mt[nt].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){const Qt=ct[Ut];v.format!==ui?Ot!==null?U?gt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,Qt.width,Qt.height,Ot,Qt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,te,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,Qt.width,Qt.height,Ot,yt,Qt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,te,Qt.width,Qt.height,0,Ot,yt,Qt.data)}}}else{if(ct=v.mipmaps,U&&ut){ct.length>0&&At++;const nt=jt(Mt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,At,te,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){U?gt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt[nt].width,Mt[nt].height,Ot,yt,Mt[nt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Mt[nt].width,Mt[nt].height,0,Ot,yt,Mt[nt].data);for(let Ut=0;Ut<ct.length;Ut++){const Te=ct[Ut].image[nt].image;U?gt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,Te.width,Te.height,Ot,yt,Te.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,te,Te.width,Te.height,0,Ot,yt,Te.data)}}else{U?gt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,yt,Mt[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Ot,yt,Mt[nt]);for(let Ut=0;Ut<ct.length;Ut++){const Qt=ct[Ut];U?gt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,Ot,yt,Qt.image[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,te,Ot,yt,Qt.image[nt])}}}m(v)&&p(e.TEXTURE_CUBE_MAP),$.__version=rt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function xt(E,v,k,q,rt,$){const Nt=s.convert(k.format,k.colorSpace),dt=s.convert(k.type),It=b(k.internalFormat,Nt,dt,k.colorSpace),Dt=i.get(v),lt=i.get(k);if(lt.__renderTarget=v,!Dt.__hasExternalTextures){const Mt=Math.max(1,v.width>>$),qt=Math.max(1,v.height>>$);rt===e.TEXTURE_3D||rt===e.TEXTURE_2D_ARRAY?n.texImage3D(rt,$,It,Mt,qt,v.depth,0,Nt,dt,null):n.texImage2D(rt,$,It,Mt,qt,0,Nt,dt,null)}n.bindFramebuffer(e.FRAMEBUFFER,E),at(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,rt,lt.__webglTexture,0,pt(v)):(rt===e.TEXTURE_2D||rt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,rt,lt.__webglTexture,$),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(E,v,k){if(e.bindRenderbuffer(e.RENDERBUFFER,E),v.depthBuffer){const q=v.depthTexture,rt=q&&q.isDepthTexture?q.type:null,$=y(v.stencilBuffer,rt),Nt=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=pt(v);at(v)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,dt,$,v.width,v.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,dt,$,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,$,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Nt,e.RENDERBUFFER,E)}else{const q=v.textures;for(let rt=0;rt<q.length;rt++){const $=q[rt],Nt=s.convert($.format,$.colorSpace),dt=s.convert($.type),It=b($.internalFormat,Nt,dt,$.colorSpace),Dt=pt(v);k&&at(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Dt,It,v.width,v.height):at(v)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Dt,It,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,It,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function vt(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),B(v.depthTexture,0);const rt=q.__webglTexture,$=pt(v);if(v.depthTexture.format===Jo)at(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0);else if(v.depthTexture.format===Qo)at(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Zt(E){const v=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const q=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){const rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",rt)};q.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=q}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=E.texture.mipmaps;q&&q.length>0?vt(v.__webglFramebuffer[0],E):vt(v.__webglFramebuffer,E)}else if(k){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=e.createRenderbuffer(),Rt(v.__webglDepthbuffer[q],E,!1);else{const rt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,$)}}else{const q=E.texture.mipmaps;if(q&&q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Rt(v.__webglDepthbuffer,E,!1);else{const rt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,$)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(E,v,k){const q=i.get(E);v!==void 0&&xt(q.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&Zt(E)}function T(E){const v=E.texture,k=i.get(E),q=i.get(v);E.addEventListener("dispose",P);const rt=E.textures,$=E.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=v.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[dt]=[];for(let It=0;It<v.mipmaps.length;It++)k.__webglFramebuffer[dt][It]=e.createFramebuffer()}else k.__webglFramebuffer[dt]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)k.__webglFramebuffer[dt]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(Nt)for(let dt=0,It=rt.length;dt<It;dt++){const Dt=i.get(rt[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=e.createTexture(),o.memory.textures++)}if(E.samples>0&&at(E)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){const It=rt[dt];k.__webglColorRenderbuffer[dt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[dt]);const Dt=s.convert(It.format,It.colorSpace),lt=s.convert(It.type),Mt=b(It.internalFormat,Dt,lt,It.colorSpace,E.isXRRenderTarget===!0),qt=pt(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,qt,Mt,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,k.__webglColorRenderbuffer[dt])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),Rt(k.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),Et(e.TEXTURE_CUBE_MAP,v);for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)xt(k.__webglFramebuffer[dt][It],E,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It);else xt(k.__webglFramebuffer[dt],E,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(v)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Nt){for(let dt=0,It=rt.length;dt<It;dt++){const Dt=rt[dt],lt=i.get(Dt);let Mt=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Mt=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Mt,lt.__webglTexture),Et(Mt,Dt),xt(k.__webglFramebuffer,E,Dt,e.COLOR_ATTACHMENT0+dt,Mt,0),m(Dt)&&p(Mt)}n.unbindTexture()}else{let dt=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(dt,q.__webglTexture),Et(dt,v),v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)xt(k.__webglFramebuffer[It],E,v,e.COLOR_ATTACHMENT0,dt,It);else xt(k.__webglFramebuffer,E,v,e.COLOR_ATTACHMENT0,dt,0);m(v)&&p(dt),n.unbindTexture()}E.depthBuffer&&Zt(E)}function Y(E){const v=E.textures;for(let k=0,q=v.length;k<q;k++){const rt=v[k];if(m(rt)){const $=w(E),Nt=i.get(rt).__webglTexture;n.bindTexture($,Nt),p($),n.unbindTexture()}}}const tt=[],J=[];function Q(E){if(E.samples>0){if(at(E)===!1){const v=E.textures,k=E.width,q=E.height;let rt=e.COLOR_BUFFER_BIT;const $=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Nt=i.get(E),dt=v.length>1;if(dt)for(let Dt=0;Dt<v.length;Dt++)n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const It=E.texture.mipmaps;It&&It.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<v.length;Dt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=e.STENCIL_BUFFER_BIT)),dt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);const lt=i.get(v[Dt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,lt,0)}e.blitFramebuffer(0,0,k,q,0,0,k,q,rt,e.NEAREST),l===!0&&(tt.length=0,J.length=0,tt.push(e.COLOR_ATTACHMENT0+Dt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(tt.push($),J.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,J)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<v.length;Dt++){n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);const lt=i.get(v[Dt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.TEXTURE_2D,lt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const v=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function pt(E){return Math.min(r.maxSamples,E.samples)}function at(E){const v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function mt(E){const v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Jt(E,v){const k=E.colorSpace,q=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==js&&k!==mr&&(ce.getTransfer(k)===ge?(q!==ui||rt!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function jt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=V,this.setTexture2D=B,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Vt,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=at}function A3(e,t){function n(i,r=mr){let s;const o=ce.getTransfer(r);if(i===Pi)return e.UNSIGNED_BYTE;if(i===Xu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Yu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===P0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===L0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===C0)return e.BYTE;if(i===R0)return e.SHORT;if(i===Ko)return e.UNSIGNED_SHORT;if(i===Wu)return e.INT;if(i===Jr)return e.UNSIGNED_INT;if(i===ji)return e.FLOAT;if(i===Ci)return e.HALF_FLOAT;if(i===I0)return e.ALPHA;if(i===D0)return e.RGB;if(i===ui)return e.RGBA;if(i===Jo)return e.DEPTH_COMPONENT;if(i===Qo)return e.DEPTH_STENCIL;if(i===U0)return e.RED;if(i===qu)return e.RED_INTEGER;if(i===N0)return e.RG;if(i===ju)return e.RG_INTEGER;if(i===$u)return e.RGBA_INTEGER;if(i===cl||i===hl||i===ul||i===fl)if(o===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===cl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===cl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Oh||i===Bh||i===kh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===Vh||i===Hh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zh||i===Vh)return o===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Wh||i===Xh||i===Yh||i===qh||i===jh||i===$h||i===Kh||i===Zh||i===Jh||i===Qh||i===tu||i===eu||i===nu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===iu||i===ru||i===su)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===iu)return o===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===au||i===lu||i===cu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ou)return s.COMPRESSED_RED_RGTC1_EXT;if(i===au)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const C3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R3=`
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

}`;class P3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Z0(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Be({vertexShader:C3,fragmentShader:R3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ye(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L3 extends ho{constructor(t,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new P3,p={},w=n.getContextAttributes();let b=null,y=null;const L=[],R=[],P=new ot;let N=null;const M=new Un;M.viewport=new Me;const S=new Un;S.viewport=new Me;const I=[M,S],V=new K2;let W=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=L[Z];return et===void 0&&(et=new Wc,L[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=L[Z];return et===void 0&&(et=new Wc,L[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=L[Z];return et===void 0&&(et=new Wc,L[Z]=et),et.getHandSpace()};function B(Z){const et=R.indexOf(Z.inputSource);if(et===-1)return;const xt=L[et];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||o),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",j);for(let Z=0;Z<L.length;Z++){const et=R[Z];et!==null&&(R[Z]=null,L[Z].disconnect(et))}W=null,K=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(b),d=null,f=null,u=null,r=null,y=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",X),r.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await n.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Rt=null,vt=null;w.depth&&(vt=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=w.stencil?Qo:Jo,Rt=w.stencil?Zo:Jr);const Zt={colorFormat:n.RGBA8,depthFormat:vt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Zt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Qn(f.textureWidth,f.textureHeight,{format:ui,type:Pi,depthTexture:new K0(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,xt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Yt.setContext(r),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let et=0;et<Z.removed.length;et++){const xt=Z.removed[et],Rt=R.indexOf(xt);Rt>=0&&(R[Rt]=null,L[Rt].disconnect(xt))}for(let et=0;et<Z.added.length;et++){const xt=Z.added[et];let Rt=R.indexOf(xt);if(Rt===-1){for(let Zt=0;Zt<L.length;Zt++)if(Zt>=R.length){R.push(xt),Rt=Zt;break}else if(R[Zt]===null){R[Zt]=xt,Rt=Zt;break}if(Rt===-1)break}const vt=L[Rt];vt&&vt.connect(xt)}}const z=new C,it=new C;function st(Z,et,xt){z.setFromMatrixPosition(et.matrixWorld),it.setFromMatrixPosition(xt.matrixWorld);const Rt=z.distanceTo(it),vt=et.projectionMatrix.elements,Zt=xt.projectionMatrix.elements,Vt=vt[14]/(vt[10]-1),T=vt[14]/(vt[10]+1),Y=(vt[9]+1)/vt[5],tt=(vt[9]-1)/vt[5],J=(vt[8]-1)/vt[0],Q=(Zt[8]+1)/Zt[0],pt=Vt*J,at=Vt*Q,mt=Rt/(-J+Q),Jt=mt*-J;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Jt),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),vt[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const jt=Vt+mt,E=T+mt,v=pt-Jt,k=at+(Rt-Jt),q=Y*T/E*jt,rt=tt*T/E*jt;Z.projectionMatrix.makePerspective(v,k,q,rt,jt,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ft(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let et=Z.near,xt=Z.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),V.near=S.near=M.near=et,V.far=S.far=M.far=xt,(W!==V.near||K!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,K=V.far),V.layers.mask=Z.layers.mask|6,M.layers.mask=V.layers.mask&3,S.layers.mask=V.layers.mask&5;const Rt=Z.parent,vt=V.cameras;ft(V,Rt);for(let Zt=0;Zt<vt.length;Zt++)ft(vt[Zt],Rt);vt.length===2?st(V,M,S):V.projectionMatrix.copy(M.projectionMatrix),Et(Z,V,Rt)};function Et(Z,et,xt){xt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ta*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return p[Z]};let Tt=null;function Kt(Z,et){if(h=et.getViewerPose(c||o),g=et,h!==null){const xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Rt=!1;xt.length!==V.cameras.length&&(V.cameras.length=0,Rt=!0);for(let T=0;T<xt.length;T++){const Y=xt[T];let tt=null;if(d!==null)tt=d.getViewport(Y);else{const Q=u.getViewSubImage(f,Y);tt=Q.viewport,T===0&&(t.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(y))}let J=I[T];J===void 0&&(J=new Un,J.layers.enable(T),J.viewport=new Me,I[T]=J),J.matrix.fromArray(Y.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Y.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(tt.x,tt.y,tt.width,tt.height),T===0&&(V.matrix.copy(J.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Rt===!0&&V.cameras.push(J)}const vt=r.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const T=u.getDepthInformation(xt[0]);T&&T.isValid&&T.texture&&m.init(T,r.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let T=0;T<xt.length;T++){const Y=xt[T].camera;if(Y){let tt=p[Y];tt||(tt=new Z0,p[Y]=tt);const J=u.getCameraImage(Y);tt.sourceTexture=J}}}}for(let xt=0;xt<L.length;xt++){const Rt=R[xt],vt=L[xt];Rt!==null&&vt!==void 0&&vt.update(Rt,et,c||o)}Tt&&Tt(Z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const Yt=new lg;Yt.setAnimationLoop(Kt),this.setAnimationLoop=function(Z){Tt=Z},this.dispose=function(){}}}const Or=new Li,I3=new be;function D3(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,G0(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,Or.copy(y),Or.x*=-1,Or.y*=-1,Or.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),m.envMapRotation.value.setFromMatrix4(I3.makeRotationFromEuler(Or)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function U3(e,t,n,i){let r={},s={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){const y=b.program;i.uniformBlockBinding(w,y)}function c(w,b){let y=r[w.id];y===void 0&&(g(w),y=h(w),r[w.id]=y,w.addEventListener("dispose",m));const L=b.program;i.updateUBOMapping(w,L);const R=t.render.frame;s[w.id]!==R&&(f(w),s[w.id]=R)}function h(w){const b=u();w.__bindingPointIndex=b;const y=e.createBuffer(),L=w.__size,R=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,L,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const b=r[w.id],y=w.uniforms,L=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let R=0,P=y.length;R<P;R++){const N=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,S=N.length;M<S;M++){const I=N[M];if(d(I,R,M,L)===!0){const V=I.__offset,W=Array.isArray(I.value)?I.value:[I.value];let K=0;for(let B=0;B<W.length;B++){const X=W[B],j=_(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,V+K,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,K),K+=j.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(w,b,y,L){const R=w.value,P=b+"_"+y;if(L[P]===void 0)return typeof R=="number"||typeof R=="boolean"?L[P]=R:L[P]=R.clone(),!0;{const N=L[P];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return L[P]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function g(w){const b=w.uniforms;let y=0;const L=16;for(let P=0,N=b.length;P<N;P++){const M=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,I=M.length;S<I;S++){const V=M[S],W=Array.isArray(V.value)?V.value:[V.value];for(let K=0,B=W.length;K<B;K++){const X=W[K],j=_(X),z=y%L,it=z%j.boundary,st=z+it;y+=it,st!==0&&L-st<j.storage&&(y+=L-st),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=j.storage}}}const R=y%L;return R>0&&(y+=L-R),w.__size=y,w.__cache={},this}function _(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),e.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const w in r)e.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class N3{constructor(t={}){const{canvas:n=Dv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let L=!1;this._outputColorSpace=pn;let R=0,P=0,N=null,M=-1,S=null;const I=new Me,V=new Me;let W=null;const K=new Wt(0);let B=0,X=n.width,j=n.height,z=1,it=null,st=null;const ft=new Me(0,0,X,j),Et=new Me(0,0,X,j);let Tt=!1;const Kt=new ef;let Yt=!1,Z=!1;const et=new be,xt=new C,Rt=new Me,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Vt(){return N===null?z:1}let T=i;function Y(x,F){return n.getContext(x,F)}try{const x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Hu}`),n.addEventListener("webglcontextlost",gt,!1),n.addEventListener("webglcontextrestored",At,!1),n.addEventListener("webglcontextcreationerror",ct,!1),T===null){const F="webgl2";if(T=Y(F,x),T===null)throw Y(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let tt,J,Q,pt,at,mt,Jt,jt,E,v,k,q,rt,$,Nt,dt,It,Dt,lt,Mt,qt,Ot,yt,te;function U(){tt=new XS(T),tt.init(),Ot=new A3(T,tt),J=new BS(T,tt,t,Ot),Q=new w3(T,tt),J.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),pt=new jS(T),at=new f3,mt=new T3(T,tt,Q,at,J,Ot,pt),Jt=new zS(y),jt=new WS(y),E=new tx(T),yt=new FS(T,E),v=new YS(T,E,pt,yt),k=new KS(T,v,E,pt),lt=new $S(T,J,mt),dt=new kS(at),q=new u3(y,Jt,jt,tt,J,yt,dt),rt=new D3(y,at),$=new p3,Nt=new y3(tt),Dt=new NS(y,Jt,jt,Q,k,d,l),It=new b3(y,k,J),te=new U3(T,pt,J,Q),Mt=new OS(T,tt,pt),qt=new qS(T,tt,pt),pt.programs=q.programs,y.capabilities=J,y.extensions=tt,y.properties=at,y.renderLists=$,y.shadowMap=It,y.state=Q,y.info=pt}U();const ut=new L3(y,T);this.xr=ut,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const x=tt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=tt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(x){x!==void 0&&(z=x,this.setSize(X,j,!1))},this.getSize=function(x){return x.set(X,j)},this.setSize=function(x,F,H=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=x,j=F,n.width=Math.floor(x*z),n.height=Math.floor(F*z),H===!0&&(n.style.width=x+"px",n.style.height=F+"px"),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set(X*z,j*z).floor()},this.setDrawingBufferSize=function(x,F,H){X=x,j=F,z=H,n.width=Math.floor(x*H),n.height=Math.floor(F*H),this.setViewport(0,0,x,F)},this.getCurrentViewport=function(x){return x.copy(I)},this.getViewport=function(x){return x.copy(ft)},this.setViewport=function(x,F,H,G){x.isVector4?ft.set(x.x,x.y,x.z,x.w):ft.set(x,F,H,G),Q.viewport(I.copy(ft).multiplyScalar(z).round())},this.getScissor=function(x){return x.copy(Et)},this.setScissor=function(x,F,H,G){x.isVector4?Et.set(x.x,x.y,x.z,x.w):Et.set(x,F,H,G),Q.scissor(V.copy(Et).multiplyScalar(z).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(x){Q.setScissorTest(Tt=x)},this.setOpaqueSort=function(x){it=x},this.setTransparentSort=function(x){st=x},this.getClearColor=function(x){return x.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(x=!0,F=!0,H=!0){let G=0;if(x){let O=!1;if(N!==null){const ht=N.texture.format;O=ht===$u||ht===ju||ht===qu}if(O){const ht=N.texture.type,St=ht===Pi||ht===Jr||ht===Ko||ht===Zo||ht===Xu||ht===Yu,Pt=Dt.getClearColor(),wt=Dt.getClearAlpha(),Xt=Pt.r,$t=Pt.g,Ht=Pt.b;St?(g[0]=Xt,g[1]=$t,g[2]=Ht,g[3]=wt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Xt,_[1]=$t,_[2]=Ht,_[3]=wt,T.clearBufferiv(T.COLOR,0,_))}else G|=T.COLOR_BUFFER_BIT}F&&(G|=T.DEPTH_BUFFER_BIT),H&&(G|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",gt,!1),n.removeEventListener("webglcontextrestored",At,!1),n.removeEventListener("webglcontextcreationerror",ct,!1),Dt.dispose(),$.dispose(),Nt.dispose(),at.dispose(),Jt.dispose(),jt.dispose(),k.dispose(),yt.dispose(),te.dispose(),q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",xi),ut.removeEventListener("sessionend",Id),Pr.stop()};function gt(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const x=pt.autoReset,F=It.enabled,H=It.autoUpdate,G=It.needsUpdate,O=It.type;U(),pt.autoReset=x,It.enabled=F,It.autoUpdate=H,It.needsUpdate=G,It.type=O}function ct(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function nt(x){const F=x.target;F.removeEventListener("dispose",nt),Ut(F)}function Ut(x){Qt(x),at.remove(x)}function Qt(x){const F=at.get(x).programs;F!==void 0&&(F.forEach(function(H){q.releaseProgram(H)}),x.isShaderMaterial&&q.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,H,G,O,ht){F===null&&(F=vt);const St=O.isMesh&&O.matrixWorld.determinant()<0,Pt=I_(x,F,H,G,O);Q.setMaterial(G,St);let wt=H.index,Xt=1;if(G.wireframe===!0){if(wt=v.getWireframeAttribute(H),wt===void 0)return;Xt=2}const $t=H.drawRange,Ht=H.attributes.position;let oe=$t.start*Xt,Se=($t.start+$t.count)*Xt;ht!==null&&(oe=Math.max(oe,ht.start*Xt),Se=Math.min(Se,(ht.start+ht.count)*Xt)),wt!==null?(oe=Math.max(oe,0),Se=Math.min(Se,wt.count)):Ht!=null&&(oe=Math.max(oe,0),Se=Math.min(Se,Ht.count));const Ve=Se-oe;if(Ve<0||Ve===1/0)return;yt.setup(O,G,Pt,H,wt);let Re,Ee=Mt;if(wt!==null&&(Re=E.get(wt),Ee=qt,Ee.setIndex(Re)),O.isMesh)G.wireframe===!0?(Q.setLineWidth(G.wireframeLinewidth*Vt()),Ee.setMode(T.LINES)):Ee.setMode(T.TRIANGLES);else if(O.isLine){let Gt=G.linewidth;Gt===void 0&&(Gt=1),Q.setLineWidth(Gt*Vt()),O.isLineSegments?Ee.setMode(T.LINES):O.isLineLoop?Ee.setMode(T.LINE_LOOP):Ee.setMode(T.LINE_STRIP)}else O.isPoints?Ee.setMode(T.POINTS):O.isSprite&&Ee.setMode(T.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Gt=O._multiDrawStarts,Fe=O._multiDrawCounts,ue=O._multiDrawCount,An=wt?E.get(wt).bytesPerElement:1,ss=at.get(G).currentProgram.getUniforms();for(let Cn=0;Cn<ue;Cn++)ss.setValue(T,"_gl_DrawID",Cn),Ee.render(Gt[Cn]/An,Fe[Cn])}else if(O.isInstancedMesh)Ee.renderInstances(oe,Ve,O.count);else if(H.isInstancedBufferGeometry){const Gt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Fe=Math.min(H.instanceCount,Gt);Ee.renderInstances(oe,Ve,Fe)}else Ee.render(oe,Ve)};function Te(x,F,H){x.transparent===!0&&x.side===Nn&&x.forceSinglePass===!1?(x.side=gn,x.needsUpdate=!0,ba(x,F,H),x.side=er,x.needsUpdate=!0,ba(x,F,H),x.side=Nn):ba(x,F,H)}this.compile=function(x,F,H=null){H===null&&(H=x),p=Nt.get(H),p.init(F),b.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),x!==H&&x.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return x.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){const Pt=ht[St];Te(Pt,H,O),G.add(Pt)}else Te(ht,H,O),G.add(ht)}),p=b.pop(),G},this.compileAsync=function(x,F,H=null){const G=this.compile(x,F,H);return new Promise(O=>{function ht(){if(G.forEach(function(St){at.get(St).currentProgram.isReady()&&G.delete(St)}),G.size===0){O(x);return}setTimeout(ht,10)}tt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let pe=null;function Fi(x){pe&&pe(x)}function xi(){Pr.stop()}function Id(){Pr.start()}const Pr=new lg;Pr.setAnimationLoop(Fi),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(x){pe=x,ut.setAnimationLoop(x),x===null?Pr.stop():Pr.start()},ut.addEventListener("sessionstart",xi),ut.addEventListener("sessionend",Id),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(F),F=ut.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,F,N),p=Nt.get(x,b.length),p.init(F),b.push(p),et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Kt.setFromProjectionMatrix(et,Ti,F.reversedDepth),Z=this.localClippingEnabled,Yt=dt.init(this.clippingPlanes,Z),m=$.get(x,w.length),m.init(),w.push(m),ut.enabled===!0&&ut.isPresenting===!0){const ht=y.xr.getDepthSensingMesh();ht!==null&&Sc(ht,F,-1/0,y.sortObjects)}Sc(x,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(it,st),Zt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Zt&&Dt.addToRenderList(m,x),this.info.render.frame++,Yt===!0&&dt.beginShadows();const H=p.state.shadowsArray;It.render(H,x,F),Yt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ht=F.cameras;if(O.length>0)for(let St=0,Pt=ht.length;St<Pt;St++){const wt=ht[St];Ud(G,O,x,wt)}Zt&&Dt.render(x);for(let St=0,Pt=ht.length;St<Pt;St++){const wt=ht[St];Dd(m,x,wt,wt.viewport)}}else O.length>0&&Ud(G,O,x,F),Zt&&Dt.render(x),Dd(m,x,F);N!==null&&P===0&&(mt.updateMultisampleRenderTarget(N),mt.updateRenderTargetMipmap(N)),x.isScene===!0&&x.onAfterRender(y,x,F),yt.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],Yt===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Sc(x,F,H,G){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Kt.intersectsSprite(x)){G&&Rt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(et);const St=k.update(x),Pt=x.material;Pt.visible&&m.push(x,St,Pt,H,Rt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Kt.intersectsObject(x))){const St=k.update(x),Pt=x.material;if(G&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Rt.copy(x.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Rt.copy(St.boundingSphere.center)),Rt.applyMatrix4(x.matrixWorld).applyMatrix4(et)),Array.isArray(Pt)){const wt=St.groups;for(let Xt=0,$t=wt.length;Xt<$t;Xt++){const Ht=wt[Xt],oe=Pt[Ht.materialIndex];oe&&oe.visible&&m.push(x,St,oe,H,Rt.z,Ht)}}else Pt.visible&&m.push(x,St,Pt,H,Rt.z,null)}}const ht=x.children;for(let St=0,Pt=ht.length;St<Pt;St++)Sc(ht[St],F,H,G)}function Dd(x,F,H,G){const O=x.opaque,ht=x.transmissive,St=x.transparent;p.setupLightsView(H),Yt===!0&&dt.setGlobalState(y.clippingPlanes,H),G&&Q.viewport(I.copy(G)),O.length>0&&Ma(O,F,H),ht.length>0&&Ma(ht,F,H),St.length>0&&Ma(St,F,H),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ud(x,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Qn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Ci:Pi,minFilter:qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ht=p.state.transmissionRenderTarget[G.id],St=G.viewport||I;ht.setSize(St.z*y.transmissionResolutionScale,St.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget(),wt=y.getActiveCubeFace(),Xt=y.getActiveMipmapLevel();y.setRenderTarget(ht),y.getClearColor(K),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Dt.render(H);const $t=y.toneMapping;y.toneMapping=vr;const Ht=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Yt===!0&&dt.setGlobalState(y.clippingPlanes,G),Ma(x,H,G),mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht),tt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Se=0,Ve=F.length;Se<Ve;Se++){const Re=F[Se],Ee=Re.object,Gt=Re.geometry,Fe=Re.material,ue=Re.group;if(Fe.side===Nn&&Ee.layers.test(G.layers)){const An=Fe.side;Fe.side=gn,Fe.needsUpdate=!0,Nd(Ee,H,G,Gt,Fe,ue),Fe.side=An,Fe.needsUpdate=!0,oe=!0}}oe===!0&&(mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht))}y.setRenderTarget(Pt,wt,Xt),y.setClearColor(K,B),Ht!==void 0&&(G.viewport=Ht),y.toneMapping=$t}function Ma(x,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ht=x.length;O<ht;O++){const St=x[O],Pt=St.object,wt=St.geometry,Xt=St.group;let $t=St.material;$t.allowOverride===!0&&G!==null&&($t=G),Pt.layers.test(H.layers)&&Nd(Pt,F,H,wt,$t,Xt)}}function Nd(x,F,H,G,O,ht){x.onBeforeRender(y,F,H,G,O,ht),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),O.onBeforeRender(y,F,H,G,x,ht),O.transparent===!0&&O.side===Nn&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,y.renderBufferDirect(H,F,G,O,x,ht),O.side=er,O.needsUpdate=!0,y.renderBufferDirect(H,F,G,O,x,ht),O.side=Nn):y.renderBufferDirect(H,F,G,O,x,ht),x.onAfterRender(y,F,H,G,O,ht)}function ba(x,F,H){F.isScene!==!0&&(F=vt);const G=at.get(x),O=p.state.lights,ht=p.state.shadowsArray,St=O.state.version,Pt=q.getParameters(x,O.state,ht,F,H),wt=q.getProgramCacheKey(Pt);let Xt=G.programs;G.environment=x.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(x.isMeshStandardMaterial?jt:Jt).get(x.envMap||G.environment),G.envMapRotation=G.environment!==null&&x.envMap===null?F.environmentRotation:x.envMapRotation,Xt===void 0&&(x.addEventListener("dispose",nt),Xt=new Map,G.programs=Xt);let $t=Xt.get(wt);if($t!==void 0){if(G.currentProgram===$t&&G.lightsStateVersion===St)return Od(x,Pt),$t}else Pt.uniforms=q.getUniforms(x),x.onBeforeCompile(Pt,y),$t=q.acquireProgram(Pt,wt),Xt.set(wt,$t),G.uniforms=Pt.uniforms;const Ht=G.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ht.clippingPlanes=dt.uniform),Od(x,Pt),G.needsLights=U_(x),G.lightsStateVersion=St,G.needsLights&&(Ht.ambientLightColor.value=O.state.ambient,Ht.lightProbe.value=O.state.probe,Ht.directionalLights.value=O.state.directional,Ht.directionalLightShadows.value=O.state.directionalShadow,Ht.spotLights.value=O.state.spot,Ht.spotLightShadows.value=O.state.spotShadow,Ht.rectAreaLights.value=O.state.rectArea,Ht.ltc_1.value=O.state.rectAreaLTC1,Ht.ltc_2.value=O.state.rectAreaLTC2,Ht.pointLights.value=O.state.point,Ht.pointLightShadows.value=O.state.pointShadow,Ht.hemisphereLights.value=O.state.hemi,Ht.directionalShadowMap.value=O.state.directionalShadowMap,Ht.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ht.spotShadowMap.value=O.state.spotShadowMap,Ht.spotLightMatrix.value=O.state.spotLightMatrix,Ht.spotLightMap.value=O.state.spotLightMap,Ht.pointShadowMap.value=O.state.pointShadowMap,Ht.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=$t,G.uniformsList=null,$t}function Fd(x){if(x.uniformsList===null){const F=x.currentProgram.getUniforms();x.uniformsList=dl.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function Od(x,F){const H=at.get(x);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function I_(x,F,H,G,O){F.isScene!==!0&&(F=vt),mt.resetTextureUnits();const ht=F.fog,St=G.isMeshStandardMaterial?F.environment:null,Pt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:js,wt=(G.isMeshStandardMaterial?jt:Jt).get(G.envMap||St),Xt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,$t=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ht=!!H.morphAttributes.position,oe=!!H.morphAttributes.normal,Se=!!H.morphAttributes.color;let Ve=vr;G.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ve=y.toneMapping);const Re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ee=Re!==void 0?Re.length:0,Gt=at.get(G),Fe=p.state.lights;if(Yt===!0&&(Z===!0||x!==S)){const un=x===S&&G.id===M;dt.setState(G,x,un)}let ue=!1;G.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Fe.state.version||Gt.outputColorSpace!==Pt||O.isBatchedMesh&&Gt.batching===!1||!O.isBatchedMesh&&Gt.batching===!0||O.isBatchedMesh&&Gt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Gt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Gt.instancing===!1||!O.isInstancedMesh&&Gt.instancing===!0||O.isSkinnedMesh&&Gt.skinning===!1||!O.isSkinnedMesh&&Gt.skinning===!0||O.isInstancedMesh&&Gt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Gt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Gt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Gt.instancingMorph===!1&&O.morphTexture!==null||Gt.envMap!==wt||G.fog===!0&&Gt.fog!==ht||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==Xt||Gt.vertexTangents!==$t||Gt.morphTargets!==Ht||Gt.morphNormals!==oe||Gt.morphColors!==Se||Gt.toneMapping!==Ve||Gt.morphTargetsCount!==Ee)&&(ue=!0):(ue=!0,Gt.__version=G.version);let An=Gt.currentProgram;ue===!0&&(An=ba(G,F,O));let ss=!1,Cn=!1,bo=!1;const Oe=An.getUniforms(),Hn=Gt.uniforms;if(Q.useProgram(An.program)&&(ss=!0,Cn=!0,bo=!0),G.id!==M&&(M=G.id,Cn=!0),ss||S!==x){Q.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Oe.setValue(T,"projectionMatrix",x.projectionMatrix),Oe.setValue(T,"viewMatrix",x.matrixWorldInverse);const Sn=Oe.map.cameraPosition;Sn!==void 0&&Sn.setValue(T,xt.setFromMatrixPosition(x.matrixWorld)),J.logarithmicDepthBuffer&&Oe.setValue(T,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Oe.setValue(T,"isOrthographic",x.isOrthographicCamera===!0),S!==x&&(S=x,Cn=!0,bo=!0)}if(O.isSkinnedMesh){Oe.setOptional(T,O,"bindMatrix"),Oe.setOptional(T,O,"bindMatrixInverse");const un=O.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Oe.setValue(T,"boneTexture",un.boneTexture,mt))}O.isBatchedMesh&&(Oe.setOptional(T,O,"batchingTexture"),Oe.setValue(T,"batchingTexture",O._matricesTexture,mt),Oe.setOptional(T,O,"batchingIdTexture"),Oe.setValue(T,"batchingIdTexture",O._indirectTexture,mt),Oe.setOptional(T,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(T,"batchingColorTexture",O._colorsTexture,mt));const Gn=H.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&lt.update(O,H,An),(Cn||Gt.receiveShadow!==O.receiveShadow)&&(Gt.receiveShadow=O.receiveShadow,Oe.setValue(T,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Hn.envMap.value=wt,Hn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(Hn.envMapIntensity.value=F.environmentIntensity),Cn&&(Oe.setValue(T,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&D_(Hn,bo),ht&&G.fog===!0&&rt.refreshFogUniforms(Hn,ht),rt.refreshMaterialUniforms(Hn,G,z,j,p.state.transmissionRenderTarget[x.id]),dl.upload(T,Fd(Gt),Hn,mt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(dl.upload(T,Fd(Gt),Hn,mt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Oe.setValue(T,"center",O.center),Oe.setValue(T,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(T,"normalMatrix",O.normalMatrix),Oe.setValue(T,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const un=G.uniformsGroups;for(let Sn=0,Mc=un.length;Sn<Mc;Sn++){const Lr=un[Sn];te.update(Lr,An),te.bind(Lr,An)}}return An}function D_(x,F){x.ambientLightColor.needsUpdate=F,x.lightProbe.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function U_(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(x,F,H){const G=at.get(x);G.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),at.get(x.texture).__webglTexture=F,at.get(x.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,F){const H=at.get(x);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const N_=T.createFramebuffer();this.setRenderTarget=function(x,F=0,H=0){N=x,R=F,P=H;let G=!0,O=null,ht=!1,St=!1;if(x){const wt=at.get(x);if(wt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(T.FRAMEBUFFER,null),G=!1;else if(wt.__webglFramebuffer===void 0)mt.setupRenderTarget(x);else if(wt.__hasExternalTextures)mt.rebindTextures(x,at.get(x.texture).__webglTexture,at.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Ht=x.depthTexture;if(wt.__boundDepthTexture!==Ht){if(Ht!==null&&at.has(Ht)&&(x.width!==Ht.image.width||x.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(x)}}const Xt=x.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);const $t=at.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray($t[F])?O=$t[F][H]:O=$t[F],ht=!0):x.samples>0&&mt.useMultisampledRTT(x)===!1?O=at.get(x).__webglMultisampledFramebuffer:Array.isArray($t)?O=$t[H]:O=$t,I.copy(x.viewport),V.copy(x.scissor),W=x.scissorTest}else I.copy(ft).multiplyScalar(z).floor(),V.copy(Et).multiplyScalar(z).floor(),W=Tt;if(H!==0&&(O=N_),Q.bindFramebuffer(T.FRAMEBUFFER,O)&&G&&Q.drawBuffers(x,O),Q.viewport(I),Q.scissor(V),Q.setScissorTest(W),ht){const wt=at.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,H)}else if(St){const wt=F;for(let Xt=0;Xt<x.textures.length;Xt++){const $t=at.get(x.textures[Xt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Xt,$t.__webglTexture,H,wt)}}else if(x!==null&&H!==0){const wt=at.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,wt.__webglTexture,H)}M=-1},this.readRenderTargetPixels=function(x,F,H,G,O,ht,St,Pt=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=at.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt){Q.bindFramebuffer(T.FRAMEBUFFER,wt);try{const Xt=x.textures[Pt],$t=Xt.format,Ht=Xt.type;if(!J.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-G&&H>=0&&H<=x.height-O&&(x.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(F,H,G,O,Ot.convert($t),Ot.convert(Ht),ht))}finally{const Xt=N!==null?at.get(N).__webglFramebuffer:null;Q.bindFramebuffer(T.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(x,F,H,G,O,ht,St,Pt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=at.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt)if(F>=0&&F<=x.width-G&&H>=0&&H<=x.height-O){Q.bindFramebuffer(T.FRAMEBUFFER,wt);const Xt=x.textures[Pt],$t=Xt.format,Ht=Xt.type;if(!J.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,oe),T.bufferData(T.PIXEL_PACK_BUFFER,ht.byteLength,T.STREAM_READ),x.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(F,H,G,O,Ot.convert($t),Ot.convert(Ht),0);const Se=N!==null?at.get(N).__webglFramebuffer:null;Q.bindFramebuffer(T.FRAMEBUFFER,Se);const Ve=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Uv(T,Ve,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,oe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ht),T.deleteBuffer(oe),T.deleteSync(Ve),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,F=null,H=0){const G=Math.pow(2,-H),O=Math.floor(x.image.width*G),ht=Math.floor(x.image.height*G),St=F!==null?F.x:0,Pt=F!==null?F.y:0;mt.setTexture2D(x,0),T.copyTexSubImage2D(T.TEXTURE_2D,H,0,0,St,Pt,O,ht),Q.unbindTexture()};const F_=T.createFramebuffer(),O_=T.createFramebuffer();this.copyTextureToTexture=function(x,F,H=null,G=null,O=0,ht=null){ht===null&&(O!==0?(ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let St,Pt,wt,Xt,$t,Ht,oe,Se,Ve;const Re=x.isCompressedTexture?x.mipmaps[ht]:x.image;if(H!==null)St=H.max.x-H.min.x,Pt=H.max.y-H.min.y,wt=H.isBox3?H.max.z-H.min.z:1,Xt=H.min.x,$t=H.min.y,Ht=H.isBox3?H.min.z:0;else{const Gn=Math.pow(2,-O);St=Math.floor(Re.width*Gn),Pt=Math.floor(Re.height*Gn),x.isDataArrayTexture?wt=Re.depth:x.isData3DTexture?wt=Math.floor(Re.depth*Gn):wt=1,Xt=0,$t=0,Ht=0}G!==null?(oe=G.x,Se=G.y,Ve=G.z):(oe=0,Se=0,Ve=0);const Ee=Ot.convert(F.format),Gt=Ot.convert(F.type);let Fe;F.isData3DTexture?(mt.setTexture3D(F,0),Fe=T.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(mt.setTexture2DArray(F,0),Fe=T.TEXTURE_2D_ARRAY):(mt.setTexture2D(F,0),Fe=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,F.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,F.unpackAlignment);const ue=T.getParameter(T.UNPACK_ROW_LENGTH),An=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ss=T.getParameter(T.UNPACK_SKIP_PIXELS),Cn=T.getParameter(T.UNPACK_SKIP_ROWS),bo=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Re.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Re.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Xt),T.pixelStorei(T.UNPACK_SKIP_ROWS,$t),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ht);const Oe=x.isDataArrayTexture||x.isData3DTexture,Hn=F.isDataArrayTexture||F.isData3DTexture;if(x.isDepthTexture){const Gn=at.get(x),un=at.get(F),Sn=at.get(Gn.__renderTarget),Mc=at.get(un.__renderTarget);Q.bindFramebuffer(T.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,Mc.__webglFramebuffer);for(let Lr=0;Lr<wt;Lr++)Oe&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,at.get(x).__webglTexture,O,Ht+Lr),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,at.get(F).__webglTexture,ht,Ve+Lr)),T.blitFramebuffer(Xt,$t,St,Pt,oe,Se,St,Pt,T.DEPTH_BUFFER_BIT,T.NEAREST);Q.bindFramebuffer(T.READ_FRAMEBUFFER,null),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(O!==0||x.isRenderTargetTexture||at.has(x)){const Gn=at.get(x),un=at.get(F);Q.bindFramebuffer(T.READ_FRAMEBUFFER,F_),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,O_);for(let Sn=0;Sn<wt;Sn++)Oe?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Gn.__webglTexture,O,Ht+Sn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Gn.__webglTexture,O),Hn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,un.__webglTexture,ht,Ve+Sn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,un.__webglTexture,ht),O!==0?T.blitFramebuffer(Xt,$t,St,Pt,oe,Se,St,Pt,T.COLOR_BUFFER_BIT,T.NEAREST):Hn?T.copyTexSubImage3D(Fe,ht,oe,Se,Ve+Sn,Xt,$t,St,Pt):T.copyTexSubImage2D(Fe,ht,oe,Se,Xt,$t,St,Pt);Q.bindFramebuffer(T.READ_FRAMEBUFFER,null),Q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Hn?x.isDataTexture||x.isData3DTexture?T.texSubImage3D(Fe,ht,oe,Se,Ve,St,Pt,wt,Ee,Gt,Re.data):F.isCompressedArrayTexture?T.compressedTexSubImage3D(Fe,ht,oe,Se,Ve,St,Pt,wt,Ee,Re.data):T.texSubImage3D(Fe,ht,oe,Se,Ve,St,Pt,wt,Ee,Gt,Re):x.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ht,oe,Se,St,Pt,Ee,Gt,Re.data):x.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ht,oe,Se,Re.width,Re.height,Ee,Re.data):T.texSubImage2D(T.TEXTURE_2D,ht,oe,Se,St,Pt,Ee,Gt,Re);T.pixelStorei(T.UNPACK_ROW_LENGTH,ue),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,An),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ss),T.pixelStorei(T.UNPACK_SKIP_ROWS,Cn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,bo),ht===0&&F.generateMipmaps&&T.generateMipmap(Fe),Q.unbindTexture()},this.initRenderTarget=function(x){at.get(x).__webglFramebuffer===void 0&&mt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?mt.setTextureCube(x,0):x.isData3DTexture?mt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?mt.setTexture2DArray(x,0):mt.setTexture2D(x,0),Q.unbindTexture()},this.resetState=function(){R=0,P=0,N=null,Q.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}}const pl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class po{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const F3=new hf(-1,1,1,-1,0,1);class O3 extends Ue{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}}const B3=new O3;class ff{constructor(t){this._mesh=new ye(B3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,F3)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class k3 extends po{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=na.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ff(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jp extends po{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class z3 extends po{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class V3{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new ot);this._width=i.width,this._height=i.height,n=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new k3(pl),this.copyPass.material.blending=Ki,this.clock=new Z2}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jp!==void 0&&(o instanceof jp?i=!0:o instanceof z3&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class H3 extends po{constructor(t,n,i=null,r=null,s=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Wt}render(t,n,i){const r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}}const G3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Zs extends po{constructor(t,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(s,o,{type:Ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Qn(s,o,{type:Ci});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Qn(s,o,{type:Ci});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=G3;this.highPassUniforms=na.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ot(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=na.clone(pl.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader,blending:Pe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new nr,this._fsQuad=new ff(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ot(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,n,i,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Zs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Zs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Zs.BlurDirectionX=new ot(1,0);Zs.BlurDirectionY=new ot(0,1);const el={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class W3 extends po{constructor(){super(),this.uniforms=na.clone(el.uniforms),this.material=new G2({name:el.name,uniforms:this.uniforms,vertexShader:el.vertexShader,fragmentShader:el.fragmentShader}),this._fsQuad=new ff(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===S0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===M0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===b0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===w0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===T0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===E0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const aa=[{baseY:1.35,height:2.05,radius:3.15,lobes:7,phase:.25,twist:.055},{baseY:2.3,height:1.95,radius:2.68,lobes:8,phase:1.15,twist:-.05},{baseY:3.25,height:1.85,radius:2.22,lobes:7,phase:2.05,twist:.06},{baseY:4.2,height:1.75,radius:1.78,lobes:6,phase:.62,twist:-.055},{baseY:5.1,height:1.65,radius:1.36,lobes:6,phase:1.75,twist:.06},{baseY:5.98,height:1.5,radius:.96,lobes:5,phase:2.6,twist:-.06},{baseY:6.8,height:1.3,radius:.58,lobes:5,phase:.95,twist:.07}].map(e=>({...e,topY:e.baseY+e.height})),$p=aa[aa.length-1].topY,X3=.92;function dg(e,t){if(t<e.baseY||t>e.topY)return 0;const n=(e.topY-t)/e.height;return e.radius*Math.pow(Math.max(0,n),X3)}function Bs(e){let t=0;for(const n of aa){const i=dg(n,e);i>t&&(t=i)}return t}function Y3(e,t){t<e&&([e,t]=[t,e]);let n=0;for(const i of aa){if(t<i.baseY||e>i.topY)continue;const r=Math.max(e,i.baseY),s=dg(i,r);s>n&&(n=s)}return n}function sr(e,t){const n=document.createElement("canvas");return n.width=e,n.height=t,n}function or(e,{srgb:t=!0}={}){const n=new $0(e);return t&&(n.colorSpace=pn),n.minFilter=qi,n.magFilter=Zn,n.generateMipmaps=!0,n}function df(e=256){const t=sr(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,0.95)"),r.addColorStop(.28,"rgba(255,255,255,0.58)"),r.addColorStop(.55,"rgba(255,255,255,0.16)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),or(t)}function q3(e=256){const t=sr(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.08,"rgba(255,255,255,0.8)"),r.addColorStop(.22,"rgba(190,215,255,0.18)"),r.addColorStop(1,"rgba(160,190,255,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),n.globalCompositeOperation="lighter";function s(o,a,l,c){n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(-a,0,a,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(-a,0),n.quadraticCurveTo(0,-l,a,0),n.quadraticCurveTo(0,l,-a,0),n.fill(),n.restore()}return s(0,i*.98,i*.07,.95),s(Math.PI/2,i*.98,i*.07,.95),s(Math.PI/4,i*.42,i*.035,.5),s(-Math.PI/4,i*.42,i*.035,.5),or(t)}function pg(e=256){const t=sr(e,e),n=t.getContext("2d"),i=e/2,r=e*.415;n.save(),n.translate(i,i),n.lineCap="round",n.strokeStyle="rgba(255,255,255,0.96)",n.shadowColor="rgba(255,224,170,0.95)",n.shadowBlur=e*.035,n.lineWidth=e*.013;for(let s=0;s<4;s+=1){const o=s*(Math.PI/2)+.22;n.beginPath(),n.arc(0,0,r,o,o+Math.PI/2-.44),n.stroke()}n.fillStyle="rgba(255,255,255,0.98)";for(let s=0;s<4;s+=1){const o=s*(Math.PI/2),a=Math.cos(o)*r,l=Math.sin(o)*r;n.save(),n.translate(a,l),n.rotate(o),n.beginPath(),n.moveTo(e*.022,0),n.lineTo(0,e*.011),n.lineTo(-e*.022,0),n.lineTo(0,-e*.011),n.closePath(),n.fill(),n.restore()}return n.restore(),or(t)}function j3(e=512){const t=sr(e,e),n=t.getContext("2d"),i=e/2;n.globalCompositeOperation="lighter";const r=n.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,232,170,0.95)"),r.addColorStop(.12,"rgba(255,214,125,0.45)"),r.addColorStop(.36,"rgba(255,196,96,0.1)"),r.addColorStop(1,"rgba(255,180,70,0)"),n.fillStyle=r,n.fillRect(0,0,e,e);for(let s=0;s<16;s+=1){const o=s/16*Math.PI*2,a=s%2===0,l=a?i*.96:i*.58,c=a?i*.045:i*.03;n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(0,0,l,0);h.addColorStop(0,"rgba(255,240,200,0.7)"),h.addColorStop(.35,"rgba(255,216,140,0.28)"),h.addColorStop(1,"rgba(255,200,100,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(0,-c),n.quadraticCurveTo(l*.5,-c*.2,l,0),n.quadraticCurveTo(l*.5,c*.2,0,c),n.closePath(),n.fill(),n.restore()}return or(t)}function $3(e=512){const t=sr(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,e*.12,i,i,e*.5);r.addColorStop(0,"rgba(195,215,255,0.38)"),r.addColorStop(.35,"rgba(140,175,255,0.13)"),r.addColorStop(.7,"rgba(100,130,230,0.04)"),r.addColorStop(1,"rgba(80,100,200,0)"),n.fillStyle=r,n.fillRect(0,0,e,e);const s=e*.17,o=n.createRadialGradient(i-s*.28,i-s*.3,s*.1,i,i,s);o.addColorStop(0,"#fffdf3"),o.addColorStop(.55,"#f2ebd9"),o.addColorStop(.86,"#ded9ca"),o.addColorStop(1,"#c8c8c6"),n.fillStyle=o,n.beginPath(),n.arc(i,i,s,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(i,i,s,0,Math.PI*2),n.clip();const a=[[.28,.22,.3,.2,.18],[-.32,.3,.24,.3,.15],[.1,-.34,.34,.22,.13],[-.34,-.22,.18,.16,.12],[.4,-.1,.18,.26,.1]];for(const[l,c,h,u,f]of a)n.fillStyle=`rgba(120,128,145,${f})`,n.beginPath(),n.ellipse(i+l*s,i+c*s,h*s,u*s,.4,0,Math.PI*2),n.fill();return n.restore(),or(t)}function K3(e=96){const t=sr(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.26,"rgba(244,249,255,0.96)"),r.addColorStop(.5,"rgba(220,236,255,0.42)"),r.addColorStop(1,"rgba(190,220,255,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),or(t)}function mg(e=512,t=64){const n=sr(e,t),i=n.getContext("2d"),r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.35,"rgba(180,215,255,0.22)"),r.addColorStop(.78,"rgba(240,247,255,0.85)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.ellipse(e/2,t/2,e/2,t*.22,0,0,Math.PI*2),i.fill();const s=i.createRadialGradient(e*.93,t/2,0,e*.93,t/2,t*.8);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.45,"rgba(200,225,255,0.2)"),s.addColorStop(1,"rgba(180,210,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),or(n)}function Z3(e=512){const t=sr(e,e),n=t.getContext("2d");n.clearRect(0,0,e,e),n.globalCompositeOperation="lighter";const i=[{x:.5,y:.48,r:.46,color:"rgba(86, 72, 214, 0.5)"},{x:.32,y:.5,r:.34,color:"rgba(34, 158, 178, 0.36)"},{x:.68,y:.46,r:.33,color:"rgba(190, 82, 178, 0.31)"},{x:.56,y:.33,r:.29,color:"rgba(52, 104, 250, 0.32)"},{x:.43,y:.64,r:.36,color:"rgba(132, 72, 218, 0.24)"},{x:.5,y:.5,r:.2,color:"rgba(255, 188, 114, 0.12)"}];for(const r of i){const s=e*r.x,o=e*r.y,a=e*r.r,l=n.createRadialGradient(s,o,0,s,o,a);l.addColorStop(0,r.color),l.addColorStop(.45,r.color.replace(/[\d.]+\)$/,"0.18)")),l.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=l,n.fillRect(0,0,e,e)}for(let r=0;r<260;r+=1){const s=r*2.399963%(Math.PI*2),o=e*(.08+r*37%100/100*.38),a=e*.5+Math.cos(s)*o,l=e*.5+Math.sin(s)*o*.72,c=.5+r*7%5*.32;n.fillStyle=`rgba(255, 248, 232, ${.18+r*11%5*.06})`,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}return n.globalCompositeOperation="source-over",or(t)}function J3(e=512){const t=sr(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,0.75)"),r.addColorStop(.22,"rgba(255,244,220,0.4)"),r.addColorStop(.55,"rgba(255,225,180,0.1)"),r.addColorStop(1,"rgba(255,210,150,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),or(t)}const ne=Math.PI*2;function gg(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const an=(e,t,n)=>Math.min(n,Math.max(t,e)),jr=(e,t)=>(e%t+t)%t,li=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function Q3(e,t){let n=jr(t-e+Math.PI,ne)-Math.PI;return n===-Math.PI&&(n=Math.PI),n}function _g(e,t,n,i){return e+Q3(e,t)*(1-Math.exp(-n*i))}function pf(e){return String(e).padStart(2,"0")}const tb=`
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
`,eb=`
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
`,nb=`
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
`,ib=`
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
`,rb=["#ffd166","#fff1dc","#ff8a7a","#ff7fb2","#5bc7ff","#a78bfa","#55e0b2","#ffb057"],sb={white:"#edf5ff",blue:"#bfe0ff",ice:"#9ad7ff",gold:"#ffe0a0",warm:"#ffefd2",violet:"#d1bfff",pink:"#ffbad8",mint:"#a8f2da"};function ob(e=.66,t=.29){const n=new ng;for(let i=0;i<10;i+=1){const r=i%2===0?e:t,s=-Math.PI/2+i*Math.PI/5,o=Math.cos(s)*r,a=Math.sin(s)*r;i===0?n.moveTo(o,a):n.lineTo(o,a)}return n.closePath(),n}function ab(){const e=new mn;e.name="star-topper";const t=new of(ob(),{depth:.16,bevelEnabled:!0,bevelSegments:2,bevelSize:.035,bevelThickness:.035,curveSegments:1});t.center();const n=new oa({color:"#ffe4a3",emissive:"#ffae42",emissiveIntensity:.55,metalness:.25,roughness:.2}),i=new ye(t,n);i.scale.setScalar(.95),i.castShadow=!1,e.add(i);const r=j3(512),s=new nr({map:r,color:"#ffe4ad",transparent:!0,opacity:.06,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1,side:Nn}),o=new ye(new Ui(2.8,2.8),s);o.position.z=-.3,o.renderOrder=8,e.add(o);const a=df(256),l=new fi({map:a,color:"#ffd58a",transparent:!0,opacity:.055,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),c=new Ai(l);c.scale.setScalar(1.85),c.position.z=.12,c.renderOrder=7,e.add(c);const h=new fi({map:a,color:"#fff8e6",transparent:!0,opacity:.1,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),u=new Ai(h);return u.scale.setScalar(.72),u.position.z=.25,u.renderOrder=9,e.add(u),{group:e,star:i,rays:o,halo:c,core:u}}function lb({width:e,height:t,depth:n,color:i,ribbonColor:r,position:s,rotation:o=0}){const a=new mn;a.position.set(s[0],s[1],s[2]),a.rotation.y=o;const l=new oa({color:i,roughness:.56,metalness:.08}),c=new oa({color:r,roughness:.34,metalness:.45,emissive:r,emissiveIntensity:.1}),h=new ye(new ci(e,t,n),l);h.position.y=t/2,h.castShadow=!0,h.receiveShadow=!0,a.add(h);const u=.105,d=t+.014,g=new ye(new ci(u,.024,n+.028),c);g.position.y=d,a.add(g);const _=new ye(new ci(e+.028,.024,u),c);_.position.y=d,a.add(_);const m=new ye(new ci(u,t+.012,.02),c);m.position.set(0,t/2,n/2+.012),a.add(m);const p=m.clone();p.position.z=-n/2-.012,a.add(p);const w=new ye(new ci(.02,t+.012,u),c);w.position.set(e/2+.012,t/2,0),a.add(w);const b=w.clone();b.position.x=-e/2-.012,a.add(b);const y=new mn;y.position.y=d+.05;for(const R of[-1,1]){const P=new ye(new lf(.115,u*.34,8,20),c);P.scale.set(1,.6,.55),P.position.x=R*.115,P.rotation.y=R*.5,P.rotation.z=R*.25,y.add(P);const N=new ye(new ci(.05,.012,.22),c);N.position.set(R*.12,-.03,.12),N.rotation.y=R*.55,N.rotation.x=-.25,y.add(N)}const L=new ye(new ma(.05,10,8),c);return y.add(L),a.add(y),a}function nl(e,t,n){const i=Math.cos(e.lobes*n+e.phase*1.65),r=Math.cos((e.lobes*2+1)*n+e.phase*.7),s=1+.115*i*Math.pow(t,1.8)+.032*r*Math.pow(t,1.15),o=n+e.twist*t,a=e.radius*Math.pow(t,.92)*s,l=e.baseY+e.height*(1-t)-.16*Math.pow(t,3)*(.55+.45*i);return{x:Math.cos(o)*a,y:l,z:Math.sin(o)*a,lobe:i}}class cb{constructor({quality:t="high"}={}){this.quality=t,this.root=new mn,this.root.name="starlight-christmas-tree",this.root.position.y=.04,this.rotationGroup=new mn,this.rotationGroup.name="rotating-star-tree",this.root.add(this.rotationGroup),this.lightUniforms=null,this.dustUniforms=null;const n=gg(133061137),i=B=>new Wt(sb[B]),r=[],s=[],o=[],a=[],l=(B,X,j,z,it)=>{r.push(B,X,j),s.push(z.r,z.g,z.b),o.push(it),a.push(n())},c=B=>{const X=n();let j=0;for(const[z,it]of B)if(j+=it,X<=j)return i(z);return i(B[B.length-1][0])},h=[["white",.28],["gold",.27],["ice",.16],["violet",.15],["pink",.14]],u=[["white",.32],["ice",.22],["violet",.2],["gold",.26]],f=[["white",.37],["blue",.17],["violet",.17],["gold",.24],["warm",.05]],d=[["white",.38],["blue",.16],["violet",.14],["gold",.24],["warm",.08]],g=[["white",.38],["blue",.2],["ice",.16],["violet",.12],["gold",.14]],_=[["gold",.5],["warm",.32],["white",.18]];for(const B of aa){for(let st=0;st<180;st+=1){const ft=st/180*ne+(n()-.5)*.035,Et=.975+n()*.02,Tt=nl(B,Et,ft),Kt=n()>.9;l(Tt.x,Tt.y+(n()-.5)*.04,Tt.z,c(h),(Kt?.06:.026)+n()*(Kt?.035:.028))}const j=150;for(let st=0;st<j;st+=1){const ft=n()*ne,Et=.73+n()*.08,Tt=nl(B,Et,ft);l(Tt.x,Tt.y,Tt.z,c(u),.018+n()*.03+(n()>.92?.022:0))}const z=110;for(let st=0;st<z;st+=1){const ft=n()*ne,Et=.46+n()*.1,Tt=nl(B,Et,ft);l(Tt.x,Tt.y,Tt.z,c(f),.014+n()*.024)}const it=420;for(let st=0;st<it;st+=1){const ft=n()*ne,Et=.1+Math.pow(n(),.78)*.9,Tt=nl(B,Et,ft);l(Tt.x*(.96+n()*.08),Tt.y+(n()-.5)*.1,Tt.z*(.96+n()*.08),c(d),.009+Math.pow(n(),1.8)*.028)}}for(let B=0;B<2600;B+=1){const X=1.4+n()*6.65,z=Bs(X)*(.06+.9*Math.sqrt(n())),it=n()*ne;l(Math.cos(it)*z,X,Math.sin(it)*z,c(g),.008+Math.pow(n(),1.8)*.026)}for(let B=0;B<260;B+=1){const X=.38+n()*1.4,j=n()*ne,z=.05+Math.pow(n(),1.6)*.3;l(Math.cos(j)*z,X,Math.sin(j)*z,c(_),.02+Math.pow(n(),1.5)*.045)}const m=new Ue;m.setAttribute("position",new fe(r,3)),m.setAttribute("color",new fe(s,3)),m.setAttribute("aSize",new fe(o,1)),m.setAttribute("aPhase",new fe(a,1)),this.dustUniforms={uTime:{value:0},uViewScale:{value:1200}};const p=new Be({vertexShader:nb,fragmentShader:ib,uniforms:this.dustUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),w=new jn(m,p);w.name="tree-star-dust",w.renderOrder=4,w.frustumCulled=!1,this.rotationGroup.add(w);const b=[],y=[],L=[],R=[],P=rb.map(B=>new Wt(B)),N=4,M=118;for(let B=0;B<N;B+=1){for(let st=0;st<M;st+=1){const ft=(st+.35)/M,Et=1.48+ft*6.35,Tt=B/N*ne+ft*ne*3.35+Math.sin(ft*8.5+B)*.1,Kt=Bs(Et)*1.1+.05;b.push(Math.cos(Tt)*Kt,Et,Math.sin(Tt)*Kt);const Yt=P[(st*3+B*2+Math.floor(ft*5))%P.length];y.push(Yt.r,Yt.g,Yt.b),L.push(.072+n()*.072),R.push(n())}const X=[];for(let st=0;st<=130;st+=1){const ft=st/130,Et=1.48+ft*6.35,Tt=B/N*ne+ft*ne*3.35+Math.sin(ft*8.5+B)*.1,Kt=Bs(Et)*1.1+.045;X.push(new C(Math.cos(Tt)*Kt,Et,Math.sin(Tt)*Kt))}const j=new Ue().setFromPoints(X),z=new q0({color:"#d6b777",transparent:!0,opacity:.075,depthWrite:!1,blending:Pe,fog:!1}),it=new c2(j,z);it.renderOrder=2,this.rotationGroup.add(it)}const S=new Ue;S.setAttribute("position",new fe(b,3)),S.setAttribute("color",new fe(y,3)),S.setAttribute("aSize",new fe(L,1)),S.setAttribute("aPhase",new fe(R,1)),this.lightUniforms={uTime:{value:0},uViewScale:{value:1200}};const I=new Be({vertexShader:tb,fragmentShader:eb,uniforms:this.lightUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),V=new jn(S,I);V.name="fairy-lights",V.renderOrder=6,V.frustumCulled=!1,this.rotationGroup.add(V);const W=[{width:.9,height:.62,depth:.82,color:"#a9202e",ribbonColor:"#f0ca83",position:[-2.35,.1,2.2],rotation:.25},{width:.7,height:.48,depth:.7,color:"#0e6249",ribbonColor:"#e8c37a",position:[2.15,.08,1.9],rotation:-.32},{width:.8,height:.55,depth:.64,color:"#263a89",ribbonColor:"#e8e2d4",position:[-3,.04,.35],rotation:.72},{width:.66,height:.44,depth:.68,color:"#b68639",ribbonColor:"#8c1826",position:[2.8,.06,.1],rotation:-.58},{width:.56,height:.36,depth:.54,color:"#9d1e2f",ribbonColor:"#edd9a5",position:[.6,.04,2.65],rotation:.18}];for(const B of W)this.root.add(lb(B));const K=ab();this.starPivot=new mn,this.starPivot.position.set(0,$p+.5,0),this.starPivot.add(K.group),this.root.add(this.starPivot),this.star=K.star,this.starRays=K.rays,this.starHalo=K.halo,this.starCore=K.core,this.starLight=new Do("#ffbf66",9.5,16,2),this.starLight.position.set(0,$p+.48,1.1),this.root.add(this.starLight),this.partyLights=[new Do("#ff7760",20,18,2),new Do("#66d8ff",17,18,2),new Do("#b287ff",14,18,2),new Do("#ffd27a",17,18,2)],this.partyLights[0].position.set(-4.4,4.3,4),this.partyLights[1].position.set(4.5,5.5,3.2),this.partyLights[2].position.set(-3.4,6.6,-.6),this.partyLights[3].position.set(.6,2.6,5),this.partyLights.forEach(B=>this.root.add(B))}setViewport(t,n,i){const r=t/(2*Math.tan(Zu.degToRad(n)/2))*i;this.lightUniforms&&(this.lightUniforms.uViewScale.value=r),this.dustUniforms&&(this.dustUniforms.uViewScale.value=r)}update(t,n,i){this.lightUniforms&&(this.lightUniforms.uTime.value=n),this.dustUniforms&&(this.dustUniforms.uTime.value=n),i&&this.starPivot.quaternion.copy(i.quaternion);const r=1+Math.sin(n*1.35)*.035;this.star.scale.setScalar(.95*r),this.star.rotation.z=Math.sin(n*.6)*.075,this.starRays.rotation.z=n*.055;const s=this.starRays.material;s.opacity=.055+Math.sin(n*1.1)*.01,this.starHalo.material.opacity=.05+Math.sin(n*1.35+.4)*.01,this.starHalo.scale.setScalar(1.85+Math.sin(n*1.35)*.05),this.starCore.material.opacity=.1+Math.sin(n*2.1)*.02,this.starLight.intensity=9.5+Math.sin(n*1.6)*2.2,this.partyLights[0].intensity=19+Math.sin(n*1.3)*4.5,this.partyLights[1].intensity=16+Math.sin(n*1.05+1.6)*4,this.partyLights[2].intensity=13+Math.sin(n*.9+3.1)*3.2,this.partyLights[3].intensity=16+Math.sin(n*1.5+4.2)*4}}const _u=14,hb=30*1024*1024,ub=120*1024*1024,pi={worldSize:.48,canvasSize:640,outerRadius:296,innerRadius:154},fb=/\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i,db=/\.(mp4|m4v|webm|mov|ogv)$/i;function mf(e){return e?typeof e.type=="string"&&e.type.startsWith("image/")?!0:fb.test(e.name||""):!1}function gf(e){return e?typeof e.type=="string"&&e.type.startsWith("video/")?!0:db.test(e.name||""):!1}function pb(e){return mf(e)||gf(e)}function mb(e="photo"){return globalThis.crypto?.randomUUID?`${e}-${globalThis.crypto.randomUUID()}`:`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function _f(e){return new Promise((t,n)=>{const i=new Image;i.decoding="async",i.onload=()=>t(i),i.onerror=()=>n(new Error("图片无法读取")),i.src=e})}function vf(e){let t=String(e||"").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();return!t||/^(img|dsc|dcim|pxl|screenshot|wx camera|mmexport|mvimg)[\s-]*\d+/i.test(t)?"藏在星星里的回忆":(t.length>_u&&(t=`${t.slice(0,_u-1)}…`),t)}async function gb(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!mf(e))throw new Error("这不是一张图片");if(e.size>hb)throw new Error("图片有点大（超过 30 MB）");const n=URL.createObjectURL(e);try{const i=await _f(n),r=i.naturalWidth||i.width,s=i.naturalHeight||i.height,o=Math.min(r,s),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.drawImage(i,(r-o)/2,(s-o)/2,o,o,0,0,a,a),{kind:"photo",src:l.toDataURL("image/jpeg",.88),caption:vf(e.name),createdAt:Date.now()}}finally{URL.revokeObjectURL(n)}}function sh(e,t,n){return new Promise((i,r)=>{let s=0;const o=()=>{e.removeEventListener(t,a),e.removeEventListener("error",l),window.clearTimeout(s)},a=()=>{o(),i()},l=()=>{o(),r(new Error("视频无法读取"))};e.addEventListener(t,a,{once:!0}),e.addEventListener("error",l,{once:!0}),s=window.setTimeout(()=>{o(),r(new Error("视频读取超时"))},n)})}function _b(e,t,n,i,r){const s=Math.min(n,i);e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(n-s)/2,(i-s)/2,s,s,0,0,r,r)}async function vb(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!gf(e))throw new Error("这不是一段视频");if(e.size>ub)throw new Error("视频有点大（超过 120 MB）");const n=URL.createObjectURL(e),i=document.createElement("video");i.preload="auto",i.muted=!0,i.playsInline=!0,i.src=n;try{i.readyState<2&&await sh(i,"loadeddata",18e3),i.readyState<2&&await sh(i,"loadeddata",8e3);const r=Number.isFinite(i.duration)&&i.duration>.2?i.duration:0,s=r>0?Math.min(1.5,Math.max(.05,r*.12)):0;if(i.readyState>=1&&s>0)try{const h=sh(i,"seeked",2500).catch(()=>{});i.currentTime=s,await h}catch{}if(!i.videoWidth||!i.videoHeight)throw new Error("视频画面无法读取");const o=Math.min(i.videoWidth,i.videoHeight),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return _b(c,i,i.videoWidth,i.videoHeight,a),{kind:"video",src:l.toDataURL("image/jpeg",.88),caption:vf(e.name),createdAt:Date.now(),videoBlob:e}}finally{i.pause(),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(n)}}async function xb(e){if(gf(e))return vb(e);if(mf(e))return gb(e);throw new Error("这不是图片或视频")}function Es(e,t,n,i,r,s=5,o=-Math.PI/2){e.beginPath();for(let a=0;a<s*2;a+=1){const l=a%2===0?i:r,c=o+a*Math.PI/s,h=t+Math.cos(c)*l,u=n+Math.sin(c)*l;a===0?e.moveTo(h,u):e.lineTo(h,u)}e.closePath()}function ws(e,t,n,i,r="rgba(255,247,224,0.95)"){e.save(),e.translate(t,n),e.fillStyle=r;for(let s=0;s<4;s+=1)e.rotate(Math.PI/4),e.beginPath(),e.ellipse(0,-i*.58,i*.1,i*.58,0,0,Math.PI*2),e.fill();e.beginPath(),e.arc(0,0,i*.2,0,Math.PI*2),e.fill(),e.restore()}function yb(e,t){const n=pi.canvasSize,i=n/2,r=n/2,s=pi.outerRadius,o=pi.innerRadius;e.save(),e.shadowColor="rgba(255, 206, 128, 0.75)",e.shadowBlur=32,Es(e,i,r,s+4,o+2),e.fillStyle="rgba(255, 225, 172, 0.55)",e.fill(),e.restore();const a=e.createLinearGradient(80,40,580,610);a.addColorStop(0,"#fff9ec"),a.addColorStop(.42,"#ffe5ae"),a.addColorStop(.74,"#e7b468"),a.addColorStop(1,"#fff2d2"),e.save(),e.shadowColor="rgba(255, 192, 104, 0.55)",e.shadowBlur=18,Es(e,i,r,s,o),e.fillStyle=a,e.fill(),e.restore();const l=s-24,c=o-12,h=t.naturalWidth||t.width,u=t.naturalHeight||t.height,f=Math.min(h,u);e.save(),Es(e,i,r,l,c),e.clip(),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(h-f)/2,(u-f)/2,f,f,0,0,n,n);const d=e.createLinearGradient(0,40,0,610);d.addColorStop(0,"rgba(255, 236, 196, 0.16)"),d.addColorStop(.45,"rgba(255, 255, 255, 0)"),d.addColorStop(1,"rgba(34, 34, 92, 0.16)"),e.fillStyle=d,e.fillRect(0,0,n,n),e.restore(),e.save(),e.lineJoin="round",e.strokeStyle="rgba(255, 246, 224, 0.95)",e.lineWidth=7,Es(e,i,r,l,c),e.stroke(),e.strokeStyle="rgba(130, 84, 35, 0.5)",e.lineWidth=2,Es(e,i,r,l+5,c+3),e.stroke(),e.restore(),e.save(),e.strokeStyle="rgba(255, 250, 235, 0.75)",e.lineWidth=2.5,Es(e,i,r,s-5,o-2),e.stroke(),e.restore(),ws(e,320,22,17,"rgba(255, 249, 230, 0.95)"),ws(e,88,214,12,"rgba(255, 231, 175, 0.85)"),ws(e,558,238,13,"rgba(210, 234, 255, 0.9)"),ws(e,610,430,9,"rgba(255, 238, 200, 0.8)"),ws(e,152,552,10,"rgba(255, 219, 170, 0.8)"),ws(e,452,604,8,"rgba(206, 230, 255, 0.8)")}function Sb(e){e.save();const i=e.createRadialGradient(308,302,4,320,320,54);i.addColorStop(0,"rgba(255, 246, 224, 0.38)"),i.addColorStop(1,"rgba(6, 10, 24, 0.78)"),e.fillStyle=i,e.beginPath(),e.arc(320,320,50,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255, 238, 196, 0.9)",e.lineWidth=3.5,e.stroke(),e.fillStyle="rgba(255, 250, 237, 0.97)",e.beginPath(),e.moveTo(308,297),e.lineTo(347,320),e.lineTo(308,343),e.closePath(),e.fill(),e.restore()}function Kp(e,{video:t=!1}={}){const{canvasSize:n}=pi,i=document.createElement("canvas");i.width=n,i.height=n;const r=i.getContext("2d");return r.clearRect(0,0,n,n),yb(r,e),t&&Sb(r),i}const Mb={1:[{off:0,y:4.35}],2:[{off:-.35,y:3.3},{off:.34,y:5}],3:[{off:-.37,y:3.15},{off:.02,y:5.15},{off:.38,y:3.6}],4:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:-.22,y:5.05},{off:.22,y:5.15}],5:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:0,y:4.2},{off:-.22,y:5.05},{off:.22,y:5.15}],6:[{off:-.42,y:3},{off:.42,y:3.15},{off:-.23,y:4.05},{off:.23,y:4.2},{off:-.34,y:5.2},{off:.34,y:5.3}]},Zp=[{off:0,y:4.85},{off:0,y:3.55},{off:0,y:4.35},{off:0,y:5.05},{off:0,y:3.85},{off:0,y:4.65},{off:0,y:5.2},{off:0,y:3.3},{off:0,y:4.5},{off:0,y:3.95}],bb=new Wt(1,1,1),Eb=new Wt(.7,.76,.88);function wb(e,t){const n=Array.from({length:t},()=>[]);for(const r of e)Number.isInteger(r.station)&&r.station>=0&&r.station<t&&n[r.station].push(r);const i=new Map;return n.forEach((r,s)=>{if(r.length===0)return;const o=r.filter(h=>!(h.placement&&Number.isFinite(h.placement.angle)&&Number.isFinite(h.placement.y))),a=o.length===0?null:o.length===1?[Zp[s%Zp.length]]:Mb[Math.min(o.length,6)],l=new Map(o.map((h,u)=>[h.id,u])),c=s/t*ne;r.forEach(h=>{if(h.placement&&Number.isFinite(h.placement.angle)&&Number.isFinite(h.placement.y)){const g=an(h.placement.y,1.55,7.4),_=Bs(g)+pi.worldSize/2+.24;i.set(h.id,{angle:jr(h.placement.angle,ne),y:g,radius:_,station:s});return}if(!a)return;const u=l.get(h.id)??0,f=a[Math.min(u,a.length-1)],d=Y3(f.y-pi.worldSize/2-.12,f.y+pi.worldSize/2+.12)+.26;i.set(h.id,{angle:c+f.off,y:f.y,radius:d,station:s})})}),i}class Tb{constructor({parent:t,renderer:n}){this.parent=t,this.renderer=n,this.group=new mn,this.group.name="photo-ornaments",this.parent.add(this.group),this.cards=new Map,this.leaving=[],this.heldIds=new Set,this.activeStation=0,this.stationCount=8,this.glowTexture=df(256),this.selectionTexture=pg(),this.selectedId=null,this.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),this.planeGeometry=new Ui(pi.worldSize,pi.worldSize),this._targetColor=new Wt}makeCard(t,n){const i=Kp(t.image,{video:t.kind==="video"}),r=new $0(i);r.colorSpace=pn,r.anisotropy=this.anisotropy,r.minFilter=qi,r.magFilter=Zn;const s=new nr({map:r,side:er,alphaTest:.45,toneMapped:!0}),o=new ye(this.planeGeometry,s);o.userData.photoId=t.id,o.castShadow=!1;const a=new fi({map:this.glowTexture,color:"#ffc878",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),l=new Ai(a);l.scale.set(.82,.92,1),l.position.set(0,0,-.06),l.renderOrder=2;const c=new fi({map:this.selectionTexture,color:"#ffe2a6",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),h=new Ai(c);h.scale.set(.78,.78,1),h.position.set(0,0,-.02),h.renderOrder=3;const u=new mn;return u.rotation.order="YXZ",u.add(l),u.add(o),u.add(h),this.group.add(u),{photoId:t.id,group:u,mesh:o,glow:l,ring:h,material:s,glowMaterial:a,ringMaterial:c,texture:r,canvas:i,image:t.image,caption:t.caption,kind:t.kind||"photo",station:n.station,phase:Math.random()*ne,reveal:0,targetReveal:1,activeAmount:0,hold:!1,flash:0,current:{angle:n.angle,y:n.y-.34,radius:n.radius},target:{...n},color:new Wt(.7,.76,.88)}}redrawCard(t,n){t.canvas=Kp(n.image,{video:n.kind==="video"}),t.texture.image=t.canvas,t.texture.needsUpdate=!0,t.caption=n.caption,t.image=n.image,t.kind=n.kind||"photo"}setPhotos(t,n){this.stationCount=n;const i=wb(t,n),r=new Set(t.map(s=>s.id));for(const[s,o]of[...this.cards.entries()])r.has(s)||(this.cards.delete(s),this.heldIds.delete(s),o.hold=!1,o.targetReveal=0,this.leaving.push(o));for(const s of t){const o=i.get(s.id);if(!o)continue;let a=this.cards.get(s.id);if(!a){a=this.makeCard(s,o),this.cards.set(s.id,a),a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1;continue}(s.caption!==a.caption||s.image!==a.image||(s.kind||"photo")!==(a.kind||"photo"))&&this.redrawCard(a,s),a.target={...o},a.station=o.station,a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1}}hold(t){this.heldIds.add(t);const n=this.cards.get(t);n&&(n.hold=!0,n.targetReveal=0,n.reveal=0,n.flash=0,n.group.visible=!1)}release(t){this.heldIds.delete(t);const n=this.cards.get(t);n&&(n.hold=!1,n.targetReveal=1,n.flash=1)}setCardPlacement(t,n){if(!t||!t.placement)return;const i=this.cards.get(t.id);if(!i||!Number.isFinite(t.placement.angle)||!Number.isFinite(t.placement.y))return;this.stationCount=n;const r=an(t.placement.y,1.55,7.4),s=Bs(r)+pi.worldSize/2+.24;i.target={angle:jr(t.placement.angle,ne),y:r,radius:s,station:t.station},i.station=t.station}setActiveStation(t){this.activeStation=t}setSelectedPhoto(t){this.selectedId=t&&this.cards.has(t)?t:null}getCardForPhoto(t){return this.cards.get(t)||null}getInteractiveMeshes(){const t=[];for(const n of this.cards.values())!n.hold&&n.group.visible&&t.push(n.mesh);return t}update(t,n){const i=1-Math.exp(-4.5*t);for(const r of this.cards.values()){r.current.angle=_g(r.current.angle,r.target.angle,5.5,t),r.current.y=li(r.current.y,r.target.y,5.5,t),r.current.radius=li(r.current.radius,r.target.radius,5.5,t),r.reveal=li(r.reveal,r.hold?0:1,6.5,t),r.flash=li(r.flash,0,4.5,t);const s=r.station===this.activeStation,o=r.photoId===this.selectedId&&!r.hold&&r.reveal>.6;r.activeAmount=li(r.activeAmount,s?1:0,5,t);const{angle:a,y:l,radius:c}=r.current,h=Math.sin(n*(s?1.15:.7)+r.phase)*(.02+r.activeAmount*.014),u=1+Math.sin(n*1.55+r.phase)*(.012+r.activeAmount*.014),f=Math.max(1e-4,r.reveal*(.955+r.activeAmount*.05+r.flash*.3+(o?.035:0))*u);r.group.position.set(Math.sin(a)*c,l+h,Math.cos(a)*c),r.group.rotation.y=a,r.group.rotation.x=Math.sin(n*.55+r.phase)*.022,r.group.rotation.z=Math.sin(n*.32+r.phase*1.6)*.075,r.group.scale.setScalar(f),r.group.visible=r.reveal>.004||r.flash>.02;const d=s||o;this._targetColor.copy(d?bb:Eb),r.color.lerp(this._targetColor,i),r.material.color.copy(r.color);const g=d?.1+r.flash*.35+(o?.07:0)+Math.sin(n*1.3+r.phase)*.018:0;r.glowMaterial.opacity=li(r.glowMaterial.opacity,g,4,t);const _=o?.79+Math.sin(n*4.1+r.phase)*.11:0;r.ringMaterial.opacity=li(r.ringMaterial.opacity,_,7,t),r.ring.scale.setScalar(.76+(o?Math.sin(n*3.2+r.phase)*.018:0))}for(let r=this.leaving.length-1;r>=0;r-=1){const s=this.leaving[r];s.reveal=li(s.reveal,0,8,t),s.group.scale.setScalar(Math.max(1e-4,s.reveal)),s.glowMaterial.opacity=li(s.glowMaterial.opacity,0,8,t),s.reveal<.025&&(this.disposeCard(s),this.leaving.splice(r,1))}}disposeCard(t){t.group.removeFromParent(),t.material.dispose(),t.texture.dispose(),t.glowMaterial.dispose(),t.ringMaterial.dispose()}}const Ab=["#ffe6b0","#ffbf7a","#ffe19a","#ffa86d","#ffffff"],Cb=["#ffe0ec","#ff9cc4","#ffc9ae","#ffe6b8","#ffffff"],Rb=["#eefdff","#b4efff","#8dceff","#ffffff","#d2e5ff"],Pb=["#b8ffe0","#8ee6ff","#c2b2ff","#ffffff","#86ffc0"],Lb=["#ffe3b8","#ffa257","#ff6c48","#ffd078","#ffffff"],Ib=["#ffa7dc","#ffe59c","#9ceaFF","#b6ffd6","#ddc8ff","#ffffff"],Db=["#ffffff","#edf4ff","#ced9ff","#fff4df"],Ub=["#efe2ff","#c2adff","#9b9cff","#8fdcff","#ffffff"],Nb=["#fff4c2","#ffe08c","#ffd0a6","#b2f7d5","#a5dcff","#ffa9d6","#ffffff"],Ts={headTexture:"glow",headOpacity:.95,heads:[{offset:0,color:"#fff5df",size:.95}],trails:[{offset:0,color:"#fff2d2",opacity:.88,width:.19,length:2.45}],trailLengthSpread:.9,trailWidthSpread:.07,duration:{base:1.05,spread:.35},start:{distance:6.2,distanceSpread:2.6,height:5.4,heightSpread:2.8,depth:.8,depthSpread:1.6},path:{lift:.55,liftSpread:.2,sway:.35,swaySpread:.15,wiggle:0,wiggleSpread:.2,waves:1},flash:{color:"#ffe6b4",scale:.45,life:.6},burst:{count:28,colors:Ab,size:.16,life:.95,lifeSpread:.2,gravity:2.2,speedMin:.9,speedMax:2.2,spread:.25,upBias:.5},ring:null,sparks:null};function yi(e){return{...Ts,...e,duration:{...Ts.duration,...e.duration||{}},start:{...Ts.start,...e.start||{}},path:{...Ts.path,...e.path||{}},flash:{...Ts.flash,...e.flash||{}},burst:{...Ts.burst,...e.burst||{}}}}const Ds=Object.freeze([yi({id:"gilded",label:"金辉"}),yi({id:"rose",label:"玫瑰双尾",headTexture:"glow",heads:[{offset:0,color:"#ffe9f1",size:.9}],trails:[{offset:-.14,color:"#ff9cc4",opacity:.8,width:.13,length:2.25},{offset:.14,color:"#ffd0ae",opacity:.8,width:.13,length:2.25}],path:{sway:.42},burst:{count:34,colors:Cb,life:1.05},flash:{color:"#ffc3d7"}}),yi({id:"ice",label:"冰晶长尾",headTexture:"star",heads:[{offset:0,color:"#f2fdff",size:1}],trails:[{offset:0,color:"#a9e8ff",opacity:.75,width:.12,length:3.55},{offset:.06,color:"#ffffff",opacity:.5,width:.05,length:3.95}],duration:{base:1.25,spread:.3},start:{distance:7,height:6.8},path:{lift:.8,liftSpread:.25,sway:.22},burst:{count:36,colors:Rb,life:1.25,gravity:1.2,size:.13},flash:{color:"#c9f4ff"},sparks:{count:4,colors:["#ffffff","#b4efff","#8dceff"],sizeMin:.035,sizeMax:.075,backMin:.5,backMax:1.4,lateral:.14,opacity:.5}}),yi({id:"twins",label:"双生星",heads:[{offset:-.2,color:"#ffe3a6",size:.8},{offset:.2,color:"#b9ecff",size:.8}],trails:[{offset:-.2,color:"#ffdca0",opacity:.85,width:.13,length:2.35},{offset:.2,color:"#9bdcff",opacity:.85,width:.13,length:2.35}],path:{lift:.65,sway:.3},burst:{count:34,colors:["#ffe3a6","#b9ecff","#ffffff","#ffd3a1"],life:1},flash:{color:"#fff0d0"}}),yi({id:"aurora",label:"极光螺旋",heads:[{offset:0,color:"#effff8",size:.9}],trails:[{offset:-.16,color:"#7dffc8",opacity:.8,width:.1,length:2.85},{offset:0,color:"#7fdcff",opacity:.8,width:.1,length:2.85},{offset:.16,color:"#b7a4ff",opacity:.8,width:.1,length:2.85}],path:{lift:.7,sway:.5,wiggle:.4,waves:2},duration:{base:1.1,spread:.25},burst:{count:38,colors:Pb,life:1.05},flash:{color:"#b7ffe3"}}),yi({id:"ember",label:"红宝余烬",heads:[{offset:0,color:"#ffe3c2",size:1}],trails:[{offset:0,color:"#ff8150",opacity:.9,width:.22,length:2}],path:{lift:.45,sway:.3},burst:{count:40,colors:Lb,gravity:3,speedMin:1.15,speedMax:2.6,life:1},flash:{color:"#ffb07a"},sparks:{count:6,colors:["#ffd58c","#ff9a54","#ff6c48","#ffe0b0"],sizeMin:.05,sizeMax:.13,backMin:.3,backMax:1.5,lateral:.12,opacity:.6}}),yi({id:"prism",label:"幻彩棱镜",heads:[{offset:0,color:"#ffffff",size:.85}],trails:[{offset:-.14,color:"#ff9ed6",opacity:.72,width:.08,length:2.55},{offset:0,color:"#ffe18e",opacity:.72,width:.08,length:2.55},{offset:.14,color:"#8fe6ff",opacity:.72,width:.08,length:2.55}],path:{lift:.6,sway:.4,wiggle:.2,waves:2},duration:{base:.9,spread:.25},burst:{count:36,colors:Ib,life:1},flash:{color:"#fff5d6"}}),yi({id:"silver",label:"银丝月环",headTexture:"star",heads:[{offset:0,color:"#ffffff",size:.92}],trails:[{offset:0,color:"#dfe9ff",opacity:.8,width:.15,length:2.9}],path:{lift:.7,sway:.25},duration:{base:1.15,spread:.3},burst:{count:32,colors:Db,life:1.05,gravity:1.8},flash:{color:"#eef5ff"},ring:{color:"#e8f2ff",scale:.78,opacity:.7,spin:1.6}}),yi({id:"violet",label:"紫罗兰旋涡",heads:[{offset:0,color:"#f0e2ff",size:.92}],trails:[{offset:-.16,color:"#c8a6ff",opacity:.8,width:.14,length:2.9},{offset:.16,color:"#8ea0ff",opacity:.8,width:.14,length:2.9}],path:{lift:.75,sway:.45,wiggle:.35,waves:2},duration:{base:1.2,spread:.25},burst:{count:36,colors:Ub,life:1.1,gravity:1.5},flash:{color:"#e5d4ff"}}),yi({id:"stardust",label:"星屑花火",headTexture:"star",heads:[{offset:0,color:"#fff4c8",size:.9}],trails:[{offset:0,color:"#ffd79a",opacity:.8,width:.14,length:2.4}],path:{lift:.55,sway:.35},burst:{count:52,colors:Nb,size:.13,life:1.1,gravity:1.8,speedMin:1,speedMax:2.8,spread:.27},flash:{color:"#fff2c4",scale:.6,life:.7},sparks:{count:8,colors:["#fff1b8","#b2f7d5","#a5dcff","#ffa9d6"],sizeMin:.04,sizeMax:.115,backMin:.45,backMax:1.9,lateral:.24,opacity:.72}})]);Ds.length;function Fb(e=Math.random){let t=[],n=-1;function i(){t=Array.from({length:Ds.length},(r,s)=>s);for(let r=t.length-1;r>0;r-=1){const s=Math.floor(e()*(r+1));[t[r],t[s]]=[t[s],t[r]]}if(t.length>1&&t[t.length-1]===n){const r=Math.floor(e()*(t.length-1));[t[t.length-1],t[r]]=[t[r],t[t.length-1]]}}return{next(){return t.length===0&&i(),n=t.pop(),n},reset(){t=[],n=-1}}}function oh(e,t,n){return e+(t-e)*n}function Jp(e){return e[Math.floor(Math.random()*e.length)]}class Ob{constructor({scene:t,camera:n,getTarget:i,onImpact:r}){this.scene=t,this.camera=n,this.getTarget=i,this.onImpact=r||(()=>{}),this.group=new mn,this.group.name="photo-meteors",this.scene.add(this.group),this.queued=[],this.meteors=[],this.bursts=[],this.styles=Ds,this.styleBag=Fb(),this.glowTexture=df(128),this.streakTexture=mg(),this.starTexture=q3(),this.ringTexture=pg(),this.streakGeometry=new Ui(1,1),this._target=new C,this._head=new C,this._previous=new C,this._direction=new C,this._flightDir=new C,this._flightUp=new C,this._toCamera=new C,this._right=new C,this._up=new C,this._normal=new C,this._basis=new be,this._trailCenter=new C}launch({photoId:t,delay:n=0,side:i=1,styleIndex:r}){const s=Ds.length,o=Number.isInteger(r)?(r%s+s)%s:this.styleBag.next();this.queued.push({photoId:t,delay:Math.max(0,n),side:i>=0?1:-1,styleIndex:o})}_targetFor(t){const n=this.getTarget(t);return n?(this._target.copy(n),this._target):null}_spawn(t){const n=this._targetFor(t.photoId);if(!n){this.onImpact(t.photoId);return}const i=Ds[t.styleIndex]||Ds[0],r=t.side,s=new C(n.x+r*(i.start.distance+Math.random()*i.start.distanceSpread),n.y+i.start.height+Math.random()*i.start.heightSpread,n.z+i.start.depth+Math.random()*i.start.depthSpread),o=i.heads.map(h=>{const u=(h.texture||i.headTexture)==="star",f=new fi({map:u?this.starTexture:this.glowTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),d=new Ai(f);return d.scale.setScalar(h.size),d.renderOrder=20,d.position.copy(s),this.group.add(d),{sprite:d,material:f,offset:h.offset||0,scale:h.size}}),a=i.trails.map(h=>{const u=h.length+Math.random()*i.trailLengthSpread,f=Math.max(.02,h.width+Math.random()*i.trailWidthSpread),d=new nr({map:this.streakTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1,side:Nn}),g=new ye(this.streakGeometry,d);return g.renderOrder=19,this.group.add(g),{mesh:g,material:d,offset:h.offset||0,length:u,width:f,opacity:h.opacity}});let l=null;if(i.ring){const h=new fi({map:this.ringTexture,color:i.ring.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),u=new Ai(h);u.scale.setScalar(i.ring.scale),u.renderOrder=18,u.position.copy(s),this.group.add(u),l={sprite:u,material:h,spec:i.ring}}const c=[];if(i.sparks)for(let h=0;h<i.sparks.count;h+=1){const u=new fi({map:this.glowTexture,color:Jp(i.sparks.colors),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),f=new Ai(u),d=oh(i.sparks.sizeMin,i.sparks.sizeMax,Math.random());f.scale.setScalar(d),f.renderOrder=18,f.position.copy(s),this.group.add(f),c.push({sprite:f,material:u,size:d,phase:Math.random()*Math.PI*2,lateral:(Math.random()*2-1)*i.sparks.lateral,back:oh(i.sparks.backMin,i.sparks.backMax,Math.random())})}this.meteors.push({photoId:t.photoId,style:i,styleId:i.id,side:r,start:s,base:s.clone(),heads:o,trails:a,ring:l,sparks:c,age:0,duration:Math.max(.4,i.duration.base+Math.random()*i.duration.spread),lift:i.path.lift+Math.random()*i.path.liftSpread,sway:i.path.sway+Math.random()*i.path.swaySpread,wiggle:i.path.wiggle+Math.random()*i.path.wiggleSpread,waves:i.path.waves||1,heading:new C(n.x-s.x,n.y-s.y,n.z-s.z)})}_alignTrails(t,n,i,r){const s=this._right.copy(i);if(s.lengthSq()<1e-8&&s.copy(t.heading),s.lengthSq()<1e-8)return;s.normalize();const o=this._toCamera.copy(this.camera.position).sub(n);o.lengthSq()<1e-8&&o.set(0,0,1),o.normalize();const a=this._up.crossVectors(o,s);a.lengthSq()<1e-8&&a.set(0,1,0),a.normalize();const l=this._normal.crossVectors(s,a).normalize();this._basis.makeBasis(s,a,l),this._flightDir.copy(s),this._flightUp.copy(a);for(const c of t.trails)this._trailCenter.copy(n).addScaledVector(a,c.offset*r).addScaledVector(s,-c.length*.43),c.mesh.position.copy(this._trailCenter),c.mesh.quaternion.setFromRotationMatrix(this._basis),c.mesh.scale.set(c.length,c.width,1)}_burst(t,n){const i=n.flash,r=n.burst,s=new fi({map:this.glowTexture,color:i.color,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),o=new Ai(s);o.position.copy(t),o.scale.setScalar(i.scale),o.renderOrder=22,this.group.add(o);const a=r.count,l=new Float32Array(a*3),c=new Float32Array(a*3),h=[];for(let g=0;g<a;g+=1){l[g*3]=t.x+(Math.random()-.5)*r.spread,l[g*3+1]=t.y+(Math.random()-.5)*r.spread,l[g*3+2]=t.z+(Math.random()-.5)*r.spread;const _=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),p=oh(r.speedMin,r.speedMax,Math.random());h.push(new C(Math.sin(m)*Math.cos(_)*p,Math.cos(m)*p*.9+r.upBias,Math.sin(m)*Math.sin(_)*p));const w=new Wt(Jp(r.colors));c[g*3]=w.r,c[g*3+1]=w.g,c[g*3+2]=w.b}const u=new Ue;u.setAttribute("position",new xe(l,3)),u.setAttribute("color",new xe(c,3));const f=new j0({size:r.size,map:this.glowTexture,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,depthTest:!0,blending:Pe,sizeAttenuation:!0,fog:!1}),d=new jn(u,f);d.renderOrder=21,d.frustumCulled=!1,this.group.add(d),this.bursts.push({flash:o,flashAge:0,flashLife:i.life,flashScale:i.scale,points:d,velocities:h,age:0,life:r.life+Math.random()*r.lifeSpread,gravity:r.gravity})}_disposeMeteor(t){for(const n of t.heads)n.sprite.removeFromParent(),n.material.dispose();for(const n of t.trails)n.mesh.removeFromParent(),n.material.dispose();t.ring&&(t.ring.sprite.removeFromParent(),t.ring.material.dispose());for(const n of t.sparks)n.sprite.removeFromParent(),n.material.dispose()}_disposeBurst(t){t.flash.removeFromParent(),t.points.removeFromParent(),t.flash.material.dispose(),t.points.geometry&&t.points.geometry.dispose(),t.points.material.dispose()}update(t){for(let n=this.queued.length-1;n>=0;n-=1){const i=this.queued[n];i.delay-=t,i.delay<=0&&(this.queued.splice(n,1),this._spawn(i))}for(let n=this.meteors.length-1;n>=0;n-=1){const i=this.meteors[n];i.age+=t;const r=an(i.age/i.duration,0,1),s=i.style,o=this._targetFor(i.photoId);if(!o){this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1);continue}const a=1-Math.pow(1-r,2.15);this._previous.copy(i.base),this._head.lerpVectors(i.start,o,a);const l=Math.sin(Math.PI*r),c=l*Math.sin(Math.PI*r*i.waves)*i.wiggle;this._head.y+=l*i.lift+c*.18,this._head.x+=l*i.sway*i.side+c*.55*i.side,i.base.copy(this._head),r>.04?(this._direction.copy(this._head).sub(this._previous),this._direction.lengthSq()<1e-7&&this._direction.copy(i.heading)):this._direction.copy(i.heading);const h=Math.pow(1-r,.85);this._alignTrails(i,this._head,this._direction,h);for(const g of i.heads)g.sprite.position.copy(this._head).addScaledVector(this._flightUp,g.offset*h);if(i.ring&&(i.ring.sprite.position.copy(this._head),i.ring.material.rotation+=i.ring.spec.spin*t),i.sparks.length>0)for(const g of i.sparks)g.sprite.position.copy(this._head).addScaledVector(this._flightDir,-g.back*h).addScaledVector(this._flightUp,g.lateral*h);const u=r>.94?1-(r-.94)/.06:1,d=an(r/.14,0,1)*u;for(const g of i.heads)g.material.opacity=d*s.headOpacity,g.sprite.scale.setScalar(g.scale*(.8+(1-a)*.35));for(const g of i.trails)g.material.opacity=d*g.opacity;i.ring&&(i.ring.material.opacity=d*i.ring.spec.opacity,i.ring.sprite.scale.setScalar(i.ring.spec.scale*(.94+.08*Math.sin(i.age*5.2))));for(const g of i.sparks){const _=.62+.38*Math.sin(i.age*12+g.phase);g.material.opacity=d*s.sparks.opacity*_,g.sprite.scale.setScalar(g.size*(.8+.25*_))}r>=1&&(this._burst(o,s),this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1))}for(let n=this.bursts.length-1;n>=0;n-=1){const i=this.bursts[n];i.age+=t,i.flashAge+=t;const r=i.points.geometry.attributes.position,s=r.array;for(let l=0;l<i.velocities.length;l+=1){const c=i.velocities[l];c.y-=i.gravity*t,s[l*3]+=c.x*t,s[l*3+1]+=c.y*t,s[l*3+2]+=c.z*t}r.needsUpdate=!0;const o=an(i.age/i.life,0,1);i.points.material.opacity=.95*Math.pow(1-o,1.5);const a=an(i.flashAge/i.flashLife,0,1);i.flash.scale.setScalar(i.flashScale*(1+4.8*(1-Math.pow(1-a,2)))),i.flash.material.opacity=.95*Math.pow(1-a,1.8),o>=1&&a>=1&&(this._disposeBurst(i),this.bursts.splice(n,1))}}}const Bb=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kb=`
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

    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.34, h));
    col = mix(col, uTop, smoothstep(0.26, 0.9, h));

    // A faint violet haze sitting just above the snow line.
    float low = exp(-h * 9.0);
    col += uGlow * low * 0.28;

    // Very soft, slow nebula clouds high above the tree.
    float angle = atan(d.z, d.x);
    vec2 uv = vec2(angle / 6.2831853, d.y);
    float cloud = fbm(vec2(uv.x * 4.6 + uTime * 0.002, uv.y * 6.5 + uv.x * 2.2));
    float wisps = smoothstep(0.52, 0.88, cloud);
    vec3 nebula = mix(vec3(0.09, 0.06, 0.2), vec3(0.06, 0.13, 0.26), smoothstep(0.1, 0.7, h));
    col += nebula * wisps * smoothstep(0.16, 0.68, h) * 0.55;

    // Slightly darker below the horizon so the snow reads as the foreground.
    col *= mix(0.55, 1.0, smoothstep(-0.22, 0.015, d.y));

    gl_FragColor = vec4(col, 1.0);
  }
`,Qp=`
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
`,zb=`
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
`,Vb=`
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
`,Hb=`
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
`,Gb=`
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
`,Wb=`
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
`,Xb=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * uOpacity * (0.65 + 0.35 * vAlpha);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), alpha);
  }
`,Yb=`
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
`,qb=`
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = pow(smoothstep(1.0, 0.0, d), 2.4) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42), alpha);
  }
`;function ah(e,t,{radiusMin:n,radiusMax:i,milkyWay:r=!1,bright:s=!1}={}){const o=new Float32Array(e*3),a=new Float32Array(e*3),l=new Float32Array(e),c=new Float32Array(e),h=[[.78,.87,1],[1,.97,.9],[1,.86,.68],[.72,.82,1],[1,.78,.86],[.66,.95,.94]],u=new C(.52,.62,.58).normalize(),f=new C(1,0,0).projectOnPlane(u).normalize(),d=new C().crossVectors(u,f).normalize();for(let _=0;_<e;_+=1){let m,p,w;if(r){const P=t()*ne,N=(t()+t()+t()-1.5)*.16,M=new C().addScaledVector(f,Math.cos(P)).addScaledVector(d,Math.sin(P)).addScaledVector(u,N).normalize();M.y<.03&&(M.y=Math.abs(M.y)+.03),M.normalize(),m=M.x,p=M.y,w=M.z}else{const P=t()*ne,N=t()*1.05-.05,M=Math.asin(Math.max(-1,Math.min(1,N))),S=Math.cos(M);m=Math.cos(P)*S,p=Math.sin(M),w=Math.sin(P)*S}const b=n+t()*(i-n);o[_*3]=m*b,o[_*3+1]=p*b,o[_*3+2]=w*b;const y=h[Math.floor(t()*h.length)],L=t();a[_*3]=y[0]*(.8+L*.2),a[_*3+1]=y[1],a[_*3+2]=y[2];const R=t();s?l[_]=5.5+t()*6.5:r?l[_]=.7+R*1.1:l[_]=.8+Math.pow(R,2.8)*2.4,c[_]=t()}const g=new Ue;return g.setAttribute("position",new xe(o,3)),g.setAttribute("color",new xe(a,3)),g.setAttribute("aSize",new xe(l,1)),g.setAttribute("aPhase",new xe(c,1)),g}function il(e,t,n){const i=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e),o=new Float32Array(e),a=[[.8,.88,1],[1,.96,.86],[1,.84,.62],[.68,.82,1],[.95,.75,.88],[.66,.95,.9],[.82,.72,1]];for(let c=0;c<e;c+=1){let h,u,f,d;if(n==="ground")h=(t()*2-1)*13,f=-8+t()*19,u=.055+t()*.08,d=.5+Math.pow(t(),2.2)*1.2;else if(n==="swirl-a"){const m=t()*ne,p=4.8+t()*4.8;h=Math.cos(m)*p,f=Math.sin(m)*p,u=5.7+(t()*2-1)*1+Math.sin(m*3+.8)*.5,d=.45+Math.pow(t(),2)*1.25}else if(n==="swirl-b"){const m=t()*ne,p=5.4+t()*5.2;h=Math.cos(m)*p,f=Math.sin(m)*p*1.05,u=7+(t()*2-1)*1.2+Math.sin(m*2+2.1)*.65,d=.4+Math.pow(t(),2.2)*1.15}else h=(t()*2-1)*13,u=.8+t()*11.8,f=-11+t()*20,d=.55+Math.pow(t(),2.4)*1.6;i[c*3]=h,i[c*3+1]=u,i[c*3+2]=f;const g=a[Math.floor(t()*a.length)],_=n==="ground"?.86:1;r[c*3]=g[0]*_,r[c*3+1]=g[1]*_,r[c*3+2]=g[2]*_,s[c]=d,o[c]=t()}const l=new Ue;return l.setAttribute("position",new xe(i,3)),l.setAttribute("color",new xe(r,3)),l.setAttribute("aSize",new xe(s,1)),l.setAttribute("aPhase",new xe(o,1)),l}function tm(e,t,n=0){const i=new Ui(70,14,96,12),r=new Be({vertexShader:Hb,fragmentShader:Gb,uniforms:{uTime:{value:0},uSeed:{value:e},uOpacity:{value:t}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Pe,side:Nn,fog:!1}),s=new ye(i,r);return s.renderOrder=-700+n,s.frustumCulled=!1,s}function jb(e){const t=new nr({map:e,color:16777215,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1,toneMapped:!0}),n=new Ui(11,.62),i=new ye(n,t);return i.renderOrder=-650,i.frustumCulled=!1,i}function $b(e){const t=new mn;t.name="environment",e.add(t);const n=gg(1592639710),i=new ma(120,48,32),r=new Be({vertexShader:Bb,fragmentShader:kb,uniforms:{uTime:{value:0},uTop:{value:new Wt("#01020a")},uMid:{value:new Wt("#04091b")},uHorizon:{value:new Wt("#12203e")},uGlow:{value:new Wt("#38266e")}},side:gn,depthWrite:!1,fog:!1}),s=new ye(i,r);s.renderOrder=-1e3,s.frustumCulled=!1,t.add(s);const o=new Be({vertexShader:Qp,fragmentShader:zb,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),a=new Be({vertexShader:Qp,fragmentShader:Vb,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),l=ah(2800,n,{radiusMin:62,radiusMax:82}),c=new jn(l,o);c.renderOrder=-900,c.frustumCulled=!1,t.add(c);const h=ah(1400,n,{radiusMin:66,radiusMax:84,milkyWay:!0}),u=new jn(h,o);u.renderOrder=-895,u.frustumCulled=!1,t.add(u);const f=ah(44,n,{radiusMin:60,radiusMax:78,bright:!0}),d=new jn(f,a);d.renderOrder=-890,d.frustumCulled=!1,t.add(d);const g=new jn(il(780,n,"near"),o);g.renderOrder=-880,g.frustumCulled=!1,t.add(g);const _=new jn(il(560,n,"ground"),o);_.renderOrder=25,_.frustumCulled=!1,t.add(_);const m=new mn;m.name="galaxy-swirl";const p=new jn(il(420,n,"swirl-a"),o);p.rotation.set(.36,0,.14),p.frustumCulled=!1;const w=new jn(il(380,n,"swirl-b"),o);w.rotation.set(-.26,.4,-.18),w.frustumCulled=!1,m.add(p,w),t.add(m);const b=Z3(512),y=new fi({map:b,color:16777215,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),L=new Ai(y);L.position.set(.5,6.3,-19),L.scale.set(30,21,1),L.renderOrder=-985,t.add(L);const R=tm(1.7,.13,0);R.position.set(-5,18,-52),t.add(R);const P=tm(4.2,.075,6);P.position.set(11,22,-66),P.scale.set(1.25,1.2,1),P.rotation.z=-.06,t.add(P);const N=$3(512),M=new fi({map:N,color:16777215,transparent:!0,opacity:.8,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1,toneMapped:!0}),S=new Ai(M);S.position.set(10.8,13.6,-55),S.scale.setScalar(9.2),S.renderOrder=-950,t.add(S);const I=mg(),V=[0,1].map(Vt=>{const T=jb(I);return T.visible=!1,t.add(T),{mesh:T,startAt:2.5+Vt*6+n()*3,duration:1+n()*.45,nextDelay:6+n()*7,active:!1,origin:new C,direction:new C}}),W=K3(),K=1500,B=new Float32Array(K*3),X=new Float32Array(K),j=new Float32Array(K),z=new Float32Array(K);for(let Vt=0;Vt<K;Vt+=1)B[Vt*3]=(n()*2-1)*20,B[Vt*3+1]=n()*19,B[Vt*3+2]=-14+n()*25,X[Vt]=.024+Math.pow(n(),1.7)*.055,j[Vt]=.6+n()*1.25,z[Vt]=n();const it=new Ue;it.setAttribute("position",new xe(B,3)),it.setAttribute("aSize",new xe(X,1)),it.setAttribute("aSpeed",new xe(j,1)),it.setAttribute("aPhase",new xe(z,1));const st=new Be({vertexShader:Wb,fragmentShader:Xb,uniforms:{uTime:{value:0},uViewScale:{value:1200},uOpacity:{value:.88},uMap:{value:W}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),ft=new jn(it,st);ft.renderOrder=30,ft.frustumCulled=!1,t.add(ft);const Et=170,Tt=new Float32Array(Et*3),Kt=new Float32Array(Et),Yt=new Float32Array(Et),Z=new Float32Array(Et);for(let Vt=0;Vt<Et;Vt+=1){const T=n()*ne,Y=.8+n()*4.6;Tt[Vt*3]=Math.cos(T)*Y,Tt[Vt*3+1]=n()*8.5,Tt[Vt*3+2]=Math.sin(T)*Y,Kt[Vt]=.025+n()*.045,Yt[Vt]=.07+n()*.2,Z[Vt]=n()}const et=new Ue;et.setAttribute("position",new xe(Tt,3)),et.setAttribute("aSize",new xe(Kt,1)),et.setAttribute("aSpeed",new xe(Yt,1)),et.setAttribute("aPhase",new xe(Z,1));const xt=new Be({vertexShader:Yb,fragmentShader:qb,uniforms:{uTime:{value:0},uViewScale:{value:1200}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Pe,fog:!1}),Rt=new jn(et,xt);Rt.renderOrder=20,Rt.frustumCulled=!1,t.add(Rt);function vt(Vt,T){r.uniforms.uTime.value=T,o.uniforms.uTime.value=T,a.uniforms.uTime.value=T,R.material.uniforms.uTime.value=T,P.material.uniforms.uTime.value=T,st.uniforms.uTime.value=T,xt.uniforms.uTime.value=T,R.position.x=-5+Math.sin(T*.035)*2.2,P.position.x=11+Math.sin(T*.027+1.8)*2.4,m.rotation.y=T*.022,y.opacity=.35+Math.sin(T*.21)*.035;for(const Y of V){if(!Y.active){if(T>=Y.startAt){Y.active=!0,Y.startedAt=T,Y.mesh.visible=!0;const at=n()>.3,mt=at?-15-n()*5:17+n()*5,Jt=10+n()*9;Y.origin.set(mt,Jt,-46-n()*8);const jt=at?1:-1;Y.direction.set(jt,-(.34+n()*.35),0).normalize(),Y.mesh.rotation.z=Math.atan2(Y.direction.y,Y.direction.x)}continue}const J=(T-Y.startedAt)/Y.duration;if(J>=1){Y.active=!1,Y.mesh.visible=!1,Y.startAt=T+Y.nextDelay+n()*6;continue}const Q=17+(Y.duration-1)*16;Y.mesh.position.copy(Y.origin).addScaledVector(Y.direction,Q*J);const pt=Math.sin(Math.PI*Math.min(1,Math.max(0,J)));Y.mesh.material.opacity=Math.pow(pt,1.2)*.95}}function Zt(Vt,T,Y){const tt=Vt/(2*Math.tan(Zu.degToRad(T)/2));st.uniforms.uViewScale.value=tt*Y,xt.uniforms.uViewScale.value=tt*Y,o.uniforms.uPixelRatio.value=Y,a.uniforms.uPixelRatio.value=Y}return{root:t,update:vt,setViewport:Zt,moon:S}}const vg=4,xf=6,xg=10,Xo=xg*xf;function ga(e,t){const n=new Array(t).fill(0);for(const i of e)Number.isInteger(i.station)&&i.station>=0&&i.station<t&&(n[i.station]+=1);return n}function yg(e,t){if(e.length>=Xo)return null;const n=ga(e,t);let i=-1,r=1/0;for(let s=0;s<t;s+=1)n[s]<xf&&n[s]<r&&(i=s,r=n[s]);return i!==-1?{station:i,stationCount:t}:t<xg?{station:t,stationCount:t+1}:null}function Kb(e){return!!e&&Number.isFinite(e.angle)&&Number.isFinite(e.y)}function Sg(e,t){if(!Number.isFinite(e)||!Number.isInteger(t)||t<=0)return 0;const n=ne/t;return(Math.round(e/n)%t+t)%t}function Zb(e,t,n){if(Kb(e.placement))return{photo:{...e,station:Sg(e.placement.angle,n),placement:{angle:e.placement.angle,y:e.placement.y}},stationCount:n};const i=ga(t,n),r=e.station;if(Number.isInteger(r)&&r>=0&&r<n&&i[r]<xf)return{photo:{...e,station:r},stationCount:n};const s=yg(t,n);return s?{photo:{...e,station:s.station},stationCount:s.stationCount}:null}function Mg(e,t){let n=t;for(;n>vg&&!e.some(r=>r.station===n-1);)n-=1;return n}function bg(e,t,n){if(e.length===0)return-1;const i=ga(e,t),r=Number.isInteger(n)?n:0;for(let s=0;s<t;s+=1){const o=((r+s)%t+t)%t;if(i[o]>0)return o}return-1}function Jb(e,t,n){if(!Number.isFinite(e)||!Array.isArray(t)||t.length===0||!n)return e;const i=1e-5;let r=null;for(const s of t){if(!Number.isFinite(s))continue;const a=((-s-e)%ne+ne)%ne;if(a<=i)continue;const l=n>0?a-ne:a;(r===null||(n>0?l>r:l<r))&&(r=l)}return r===null?e:e+r}function Qb(e,t){if(!Number.isFinite(e)||!Array.isArray(t))return e;let n=e,i=1/0;for(const r of t){if(!Number.isFinite(r))continue;let o=((-r-e)%ne+ne)%ne;o>Math.PI&&(o-=ne),Math.abs(o)<i&&(i=Math.abs(o),n=e+o)}return n}function tE(e,t,n){const i=[];if(Array.isArray(e))for(const s of e)Number.isFinite(s)&&i.push(s);const r=t instanceof Set?t:new Set(t||[]);if(Number.isInteger(n)&&n>0)for(let s=0;s<n;s+=1)r.has(s)||i.push(s/n*ne);return i}const eE=.72,nE=4,iE=650,em=2.2,rE=.6;function nm(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}class sE{constructor(t,{onStationChange:n,onPhotoClick:i,onPhotoMove:r,onZoomChange:s}={}){this.container=t,this.onStationChange=n||(()=>{}),this.onPhotoClick=i||(()=>{}),this.onPhotoMove=r||(()=>{}),this.onZoomChange=s||(()=>{}),this.stationCount=8,this.stationIndex=0,this.targetRotation=0,this.currentRotation=0,this.targetScale=1,this.currentScale=1,this.panTargetY=0,this.currentPanY=0,this.baseWorldHeight=11.6,this.rotationDirty=!1,this.lastRotationInput=0,this.inputEnabled=!1,this.width=1,this.height=1,this.pixelRatio=1,this.time=0,this.pointers=new Map,this.drag=null,this.pinch=null,this.raycaster=new J2,this.pointerNdc=new ot,this._pickPosition=new C,this._pickNormal=new C,this._pickToCamera=new C,this._pickProjected=new C,this._pickQuaternion=new uo,this.renderer=new N3({antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor("#030613",1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=x0,this.renderer.toneMapping=Gu,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=pn,this.renderer.domElement.id="scene-canvas",this.renderer.domElement.setAttribute("aria-label","星夜圣诞树三维场景"),this.renderer.domElement.setAttribute("role","img"),this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new r2,this.scene.fog=new tf("#030816",.017),this.camera=new Un(40,1,.1,300),this.cameraTarget=new C(0,4.55,0),this.baseCameraPosition=new C(0,5.35,15),this.baseCameraTargetY=4.55,this.camera.position.copy(this.baseCameraPosition),this.camera.lookAt(this.cameraTarget),this.hemisphereLight=new Y2("#8fb4ff","#1a1228",.42),this.scene.add(this.hemisphereLight);const o=new $2("#b5ceff",1.15);o.position.set(-8,17,11),o.target.position.set(0,3.2,0),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-9,o.shadow.camera.right=9,o.shadow.camera.top=11,o.shadow.camera.bottom=-4,o.shadow.camera.near=1,o.shadow.camera.far=45,o.shadow.bias=-5e-4,o.shadow.normalBias=.025,this.scene.add(o),this.scene.add(o.target),this.environment=$b(this.scene);const a=new oa({color:"#4d5f82",roughness:.94,metalness:0}),l=new ye(new nf(95,72),a);l.rotation.x=-Math.PI/2,l.position.y=0,l.receiveShadow=!0,this.scene.add(l);const c=new oa({color:"#9fb4d6",roughness:.95,metalness:0}),h=new ma(1,24,14),u=[{position:[-5.2,-.02,.4],scale:[1.9,.26,1],rotation:.3},{position:[5.3,-.02,-.2],scale:[1.7,.22,1.05],rotation:-.2},{position:[-4.5,-.02,3.14],scale:[1.05,.16,.7],rotation:.6},{position:[4.4,-.02,2.9],scale:[1.15,.18,.68],rotation:-.4},{position:[.3,-.02,-3.7],scale:[2.4,.32,1],rotation:.1}];for(const m of u){const p=new ye(h,c);p.position.set(...m.position),p.scale.set(...m.scale),p.rotation.y=m.rotation,p.receiveShadow=!0,p.castShadow=!1,this.scene.add(p)}const f=new nr({map:J3(512),color:"#ffd29a",transparent:!0,opacity:.15,blending:Pe,depthWrite:!1,depthTest:!0,fog:!1}),d=new ye(new Ui(18,18),f);d.rotation.x=-Math.PI/2,d.position.y=.025,d.renderOrder=1,this.scene.add(d),this.tree=new cb,this.scene.add(this.tree.root),this.ornaments=new Tb({parent:this.tree.rotationGroup,renderer:this.renderer}),this.meteorFX=new Ob({scene:this.scene,camera:this.camera,getTarget:m=>this.getPhotoStarWorldPosition(m),onImpact:m=>this.ornaments.release(m)}),this.placementSurface=this._buildPlacementSurface();const g=new Qn(1,1,{type:Ci,samples:4});this.composer=new V3(this.renderer,g),this.composer.addPass(new H3(this.scene,this.camera)),this.bloomPass=new Zs(new ot(1,1),.5,.64,.82),this.composer.addPass(this.bloomPass),this.composer.addPass(new W3),this._onPointerDown=this.handlePointerDown.bind(this),this._onPointerMove=this.handlePointerMove.bind(this),this._onPointerUp=this.handlePointerUp.bind(this),this._onPointerCancel=this.handlePointerCancel.bind(this),this._onWheel=this.handleWheel.bind(this),this._onResize=this.resize.bind(this);const _=this.renderer.domElement;_.addEventListener("pointerdown",this._onPointerDown),_.addEventListener("pointermove",this._onPointerMove),_.addEventListener("pointerup",this._onPointerUp),_.addEventListener("pointercancel",this._onPointerCancel),_.addEventListener("contextmenu",m=>m.preventDefault()),_.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("resize",this._onResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.resize(),this._syncStation(!0)}applyPhotos(t,n,{focusStation:i=null,immediate:r=!1,preserveStation:s=!0}={}){const o=this.stationIndex;this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex);let a=i;a==null&&(a=s?o:0),a=an(Math.round(a),0,this.stationCount-1),this.goToStation(a,{immediate:r})}movePhotoCard(t){this.ornaments.setCardPlacement(t,this.stationCount)}syncPhotoCards(t,n){this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex)}getStationIndex(){const t=ne/this.stationCount;return jr(Math.round(-this.targetRotation/t),this.stationCount)}_syncStation(t=!1){const n=this.getStationIndex();(t||n!==this.stationIndex)&&(this.stationIndex=n,this.ornaments.setActiveStation(n),this.onStationChange(n,this.stationCount))}goToStation(t,{immediate:n=!1}={}){const i=jr(Math.round(t),this.stationCount),r=ne/this.stationCount,s=-i*r,o=s+ne*Math.round((this.currentRotation-s)/ne);this.targetRotation=o,n&&(this.currentRotation=o),this.rotationDirty=!1,this._syncStation(!0)}stepStation(t){this.goToStation(this.getStationIndex()+t)}getPhotoAngles(){const t=[];for(const n of this.ornaments.cards.values()){if(n.hold||n.targetReveal<=.5)continue;const i=n.target?.angle;Number.isFinite(i)&&t.push(i)}return t}getRotationStops(){const t=new Set;for(const n of this.ornaments.cards.values())Number.isInteger(n.station)&&t.add(n.station);return tE(this.getPhotoAngles(),t,this.stationCount)}_photoAtRotation(t){let n=null,i=1e-5;for(const r of this.ornaments.cards.values()){if(r.hold||r.targetReveal<=.5)continue;const s=r.target?.angle;if(!Number.isFinite(s))continue;let o=((-s-t)%ne+ne)%ne;o>Math.PI&&(o-=ne),Math.abs(o)<i&&(i=Math.abs(o),n=r)}return n}_activatePhotoAtRotation(t){const n=this._photoAtRotation(t);if(!n){this._syncStation(!0);return}this.stationIndex=n.station,this.ornaments.setActiveStation(n.station),this.onStationChange(n.station,this.stationCount)}stepPhoto(t){const n=this.getRotationStops();if(n.length===0)return!1;const i=Jb(this.targetRotation,n,t);return!Number.isFinite(i)||Math.abs(i-this.targetRotation)<1e-7?!1:(this.targetRotation=i,this.rotationDirty=!1,this.lastRotationInput=performance.now(),this._activatePhotoAtRotation(i),!0)}snapToNearestStop(){const t=this.getRotationStops();if(t.length===0){this.goToStation(this.getStationIndex());return}this.targetRotation=Qb(this.targetRotation,t),this.rotationDirty=!1,this._activatePhotoAtRotation(this.targetRotation)}rotateBy(t,{snap:n=!0}={}){!Number.isFinite(t)||t===0||(this.targetRotation+=t,this.rotationDirty=n,n&&(this.lastRotationInput=performance.now()),this._syncStation())}getPhotoStarWorldPosition(t){const n=this.ornaments.getCardForPhoto(t);return n?(this._photoTarget||(this._photoTarget=new C),n.mesh.getWorldPosition(this._photoTarget),this._photoTarget):null}_buildPlacementSurface(){const t=pi.worldSize/2+.24,n=[];for(let o=1.55;o<=7.401;o+=.1){const a=Math.max(.16,Bs(o)+t);n.push(new ot(a,o))}const i=new af(n,72),r=new nr({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1,side:Nn}),s=new ye(i,r);return s.name="photo-placement-surface",s.position.y=this.tree.root.position.y,s.renderOrder=-1,this.scene.add(s),s}placementAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.raycaster.intersectObject(this.placementSurface,!1);if(r.length===0)return null;const s=r[0].point,o=this.tree.root;let a=Math.atan2(s.x-o.position.x,s.z-o.position.z)-this.currentRotation;a=jr(a,ne);const l=s.y-o.position.y;return{angle:a,y:l}}pickCenteredPhoto({currentId:t=null,hysteresis:n=.75,facingMin:i=.3}={}){const r=[];for(const o of this.ornaments.cards.values())o.hold||!o.group.visible||o.reveal<.35||(o.mesh.updateWorldMatrix(!0,!1),o.mesh.getWorldPosition(this._pickPosition),o.mesh.getWorldQuaternion(this._pickQuaternion),this._pickNormal.set(0,0,1).applyQuaternion(this._pickQuaternion),this._pickToCamera.copy(this.camera.position).sub(this._pickPosition).normalize(),!(this._pickNormal.dot(this._pickToCamera)<i)&&(this._pickProjected.copy(this._pickPosition).project(this.camera),!(this._pickProjected.z<-1||this._pickProjected.z>1)&&(Math.abs(this._pickProjected.x)>.92||Math.abs(this._pickProjected.y)>.9||r.push({id:o.photoId,distanceSq:this._pickProjected.x**2+this._pickProjected.y**2}))));if(r.length===0)return null;r.sort((o,a)=>o.distanceSq-a.distanceSq);const s=r[0];if(t&&s.id!==t){const o=r.find(a=>a.id===t);if(o&&s.distanceSq>o.distanceSq*n)return t}return s.id}setSelectedPhoto(t){this.ornaments.setSelectedPhoto(t)}launchPhotoMeteors(t,{startDelay:n=.25,stagger:i=.22}={}){if(typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const r=[...new Set(t)].filter(s=>this.ornaments.getCardForPhoto(s));r.forEach(s=>this.ornaments.hold(s)),r.forEach((s,o)=>{this.meteorFX.launch({photoId:s,delay:n+o*i,side:o%2===0?1:-1})})}setScaleTarget(t){const n=an(t,eE,nE);Math.abs(n-this.targetScale)<5e-4||(this.targetScale=n,this.onZoomChange(this.targetScale))}zoomBy(t){!Number.isFinite(t)||t<=0||this.setScaleTarget(this.targetScale*t)}resetZoom(){this.setScaleTarget(1),this.panTargetY=0}_visibleWorldHeight(){return this.baseWorldHeight/Math.max(.5,this.currentScale)}panByWorld(t){Number.isFinite(t)&&(this.panTargetY=an(this.panTargetY+t,-em,em))}panByNormalized(t,n=rE){Number.isFinite(t)&&this.panByWorld(t*this._visibleWorldHeight()*n)}panByPixels(t){!Number.isFinite(t)||this.height<=0||this.panByWorld(t/this.height*this._visibleWorldHeight())}_applyZoomCamera(){const t=Math.max(.01,this.currentScale),n=this.cameraTarget,i=this.baseCameraPosition;this.camera.position.set(n.x+(i.x-n.x)/t,n.y+(i.y-n.y)/t,n.z+(i.z-n.z)/t),this.camera.lookAt(n)}_activePhotoFocusY(){let t=1/0,n=-1/0;for(const i of this.ornaments.cards.values()){if(i.station!==this.stationIndex)continue;const r=i.target?.y??i.current.y;r<t&&(t=r),r>n&&(n=r)}return Number.isFinite(t)?(t+n)/2:this.baseCameraTargetY}setInputEnabled(t){this.inputEnabled=!!t,this.inputEnabled||(this.pointers.clear(),this.drag=null,this.pinch=null),this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"}pickPhotoAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.ornaments.getInteractiveMeshes();if(r.length===0)return null;const s=this.raycaster.intersectObjects(r,!1);return s.length>0?s[0].object.userData.photoId:null}handlePointerDown(t){if(this.inputEnabled&&!(t.pointerType==="mouse"&&t.button!==0)){if(this.renderer.domElement.setPointerCapture?.(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1){const n=this.pickPhotoAt(t.clientX,t.clientY);this.drag={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,distance:0,rotated:!1,axis:null,photoId:n,photoMoved:!1,photoPlacement:null},this.pinch=null,this.renderer.domElement.style.cursor="grabbing"}else if(this.pointers.size===2){this._finishPhotoDrag(this.drag),this.drag=null;const[n,i]=[...this.pointers.values()];this.pinch={startDistance:nm(n,i),startScale:this.targetScale}}else this.drag=null,this.pinch=null;t.preventDefault()}}handlePointerMove(t){const n=this.pointers.get(t.pointerId);if(!n){if(!this.inputEnabled)return;if(t.pointerType==="mouse"){const i=this.pickPhotoAt(t.clientX,t.clientY);this.renderer.domElement.style.cursor=i?"pointer":"grab"}return}if(n.x=t.clientX,n.y=t.clientY,this.pointers.size===2&&this.pinch){const[i,r]=[...this.pointers.values()],s=nm(i,r);this.pinch.startDistance>0&&this.setScaleTarget(this.pinch.startScale*(s/this.pinch.startDistance));return}if(this.pointers.size===1&&this.drag&&this.drag.pointerId===t.pointerId){const i=t.clientX-this.drag.lastX,r=t.clientY-this.drag.lastY;this.drag.lastX=t.clientX,this.drag.lastY=t.clientY;const s=t.clientX-this.drag.startX,o=t.clientY-this.drag.startY;if(this.drag.distance=Math.hypot(s,o),this.drag.photoId){if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis="photo",this.drag.rotated=!0,this.drag.photoMoved=!0}const a=this.placementAt(t.clientX,t.clientY);a&&(this.drag.photoPlacement=a,this.onPhotoMove(this.drag.photoId,a,!1));return}if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis=Math.abs(s)>=Math.abs(o)?"rotate":"pan",this.drag.rotated=!0}this.drag.axis==="rotate"?this.rotateBy(i*.0068):this.panByPixels(r)}}_finishPhotoDrag(t){t&&t.photoId&&t.photoMoved&&t.photoPlacement&&this.onPhotoMove(t.photoId,t.photoPlacement,!0)}handlePointerUp(t){if(!this.pointers.has(t.pointerId))return;const n=this.drag;if(this.pointers.delete(t.pointerId),this.renderer.domElement.releasePointerCapture?.(t.pointerId),this.pointers.size===0){this._finishPhotoDrag(n),this.drag=null,this.pinch=null;const i=this.renderer.domElement;if(n&&n.pointerId===t.pointerId&&!n.rotated&&n.distance<6&&this.inputEnabled){const r=this.pickPhotoAt(t.clientX,t.clientY);r&&this.onPhotoClick(r)}i.style.cursor=this.inputEnabled?"grab":"default"}else this.drag=null,this.pinch=null}handlePointerCancel(t){this.pointers.has(t.pointerId)&&(this._finishPhotoDrag(this.drag),this.pointers.delete(t.pointerId),this.drag=null,this.pinch=null,this.pointers.size===0&&(this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"))}handleWheel(t){this.inputEnabled&&(t.preventDefault(),this.zoomBy(Math.exp(-t.deltaY*9e-4)))}update(t,n,i){const r=an(t,0,.05);this.time=n,this.currentRotation=_g(this.currentRotation,this.targetRotation,28,r),this.tree.rotationGroup.rotation.y=this.currentRotation,this.currentScale=li(this.currentScale,this.targetScale,14,r),this.currentPanY=li(this.currentPanY,this.panTargetY,12,r);const s=an((this.currentScale-1)/.55,0,1),o=s*s*(3-2*s),a=this._activePhotoFocusY();this.cameraTarget.set(0,this.baseCameraTargetY+(a-this.baseCameraTargetY)*o+this.currentPanY,0),this._applyZoomCamera(),this.rotationDirty&&this.pointers.size===0&&i-this.lastRotationInput>iE&&this.snapToNearestStop(),this.tree.update(r,n,this.camera),this.ornaments.update(r,n),this.meteorFX.update(r),this.environment.update(r,n)}render(){this.composer.render()}resize(){const t=Math.max(1,this.container.clientWidth||window.innerWidth),n=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&n===this.height&&this.pixelRatio===Math.min(window.devicePixelRatio||1,2))return;this.width=t,this.height=n,this.pixelRatio=Math.min(window.devicePixelRatio||1,2);const i=t/n,r=i<.9?46:40,s=Math.tan(Zu.degToRad(r)/2),o=i<.9?11.8:11.6,a=i<.9?9.2:9.8,l=o/(2*s),c=a/(2*s*Math.max(.3,i)),h=Math.max(l,c);this.baseWorldHeight=2*h*s,this.camera.fov=r,this.camera.aspect=i,this.baseCameraPosition.set(0,i<.9?5.9:5.35,h),this.baseCameraTargetY=i<.9?4.6:4.55,this.cameraTarget.set(0,this.baseCameraTargetY,0),this._applyZoomCamera(),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(t,n,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(t,n),this.environment.setViewport(n,r,this.pixelRatio),this.tree.setViewport(n,r,this.pixelRatio)}}var ts=typeof self<"u"?self:{};function Br(){throw Error("Invalid UTF8")}function im(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let rl,lh;const oE=typeof TextDecoder<"u";let aE;const lE=typeof TextEncoder<"u";function Eg(e){if(lE)e=(aE||(aE=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let r=0;r<e.length;r++){var t=e.charCodeAt(r);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&r<e.length){const s=e.charCodeAt(++r);if(s>=56320&&s<=57343){t=1024*(t-55296)+s-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}r--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var yf,Al;t:{for(var rm=["CLOSURE_FLAGS"],ch=ts,hh=0;hh<rm.length;hh++)if((ch=ch[rm[hh]])==null){Al=null;break t}Al=ch}var la,sm=Al&&Al[610401301];yf=sm!=null&&sm;const om=ts.navigator;function vu(e){return!!yf&&!!la&&la.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function $n(e){var t;return(t=ts.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function gr(){return!!yf&&!!la&&la.brands.length>0}function uh(){return gr()?vu("Chromium"):($n("Chrome")||$n("CriOS"))&&!(!gr()&&$n("Edge"))||$n("Silk")}function Sf(e){return Sf[" "](e),e}la=om&&om.userAgentData||null,Sf[" "]=function(){};var cE=!gr()&&($n("Trident")||$n("MSIE"));!$n("Android")||uh(),uh(),$n("Safari")&&(uh()||!gr()&&$n("Coast")||!gr()&&$n("Opera")||!gr()&&$n("Edge")||(gr()?vu("Microsoft Edge"):$n("Edg/"))||gr()&&vu("Opera"));var wg={},ko=null;function hE(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let r=0;return(function(s,o){function a(c){for(;l<s.length;){const h=s.charAt(l++),u=ko[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Tg();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),f=a(64);if(f===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),f!=64&&o(u<<6&192|f))}})(e,(function(s){i[r++]=s})),r!==n?i.subarray(0,r):i}function Tg(){if(!ko){ko={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));wg[n]=i;for(let r=0;r<i.length;r++){const s=i[r];ko[s]===void 0&&(ko[s]=r)}}}}var Ag=typeof Uint8Array<"u",Cg=!cE&&typeof btoa=="function";function am(e){if(!Cg){var t;t===void 0&&(t=0),Tg(),t=wg[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let l=0,c=0;for(;l<e.length-2;l+=3){var r=e[l],s=e[l+1],o=e[l+2],a=t[r>>2];r=t[(3&r)<<4|s>>4],s=t[(15&s)<<2|o>>6],o=t[63&o],n[c++]=a+r+s+o}switch(a=0,o=i,e.length-l){case 2:o=t[(15&(a=e[l+1]))<<2]||i;case 1:e=e[l],n[c]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}const lm=/[-_.]/g,uE={"-":"+",_:"/",".":"="};function fE(e){return uE[e]||""}function Rg(e){if(!Cg)return hE(e);lm.test(e)&&(e=e.replace(lm,fE)),e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function _a(e){return Ag&&e!=null&&e instanceof Uint8Array}var Js={};function es(){return dE||(dE=new Ji(null,Js))}function Mf(e){Pg(Js);var t=e.g;return(t=t==null||_a(t)?t:typeof t=="string"?Rg(t):null)==null?t:e.g=t}var Ji=class{h(){return new Uint8Array(Mf(this)||0)}constructor(e,t){if(Pg(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let dE,pE;function Pg(e){if(e!==Js)throw Error("illegal external caller")}function Lg(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function xu(e){return Lg(e=Error(e),"warning"),e}var Gl=typeof Symbol=="function"&&typeof Symbol()=="symbol",mE=new Set;function va(e,t,n=!1,i=!1){return e=typeof Symbol=="function"&&typeof Symbol()=="symbol"?i&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t,n&&mE.add(e),e}var gE=va("jas",void 0,!0,!0),cm=va(void 0,"0di"),fh=va(void 0,"2ex"),Uo=va(void 0,"1oa",!0),Qs=va(void 0,Symbol(),!0);const kt=Gl?gE:"Ga",Ig={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Dg=Object.defineProperties;function Wl(e,t){Gl||kt in e||Dg(e,Ig),e[kt]|=t}function je(e,t){Gl||kt in e||Dg(e,Ig),e[kt]=t}function mo(e){return Wl(e,34),e}function _E(e,t){je(t,-30975&(0|e))}function yu(e,t){je(t,-30941&(34|e))}function bf(){return typeof BigInt=="function"}function En(e){return Array.prototype.slice.call(e)}var Ef,xa={},Ug={};function hm(e){return!(!e||typeof e!="object"||e.Ia!==Ug)}function wf(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function Tf(e,t){if(e!=null){if(typeof e=="string")e=e?new Ji(e,Js):es();else if(e.constructor!==Ji)if(_a(e))e=e.length?new Ji(new Uint8Array(e),Js):es();else{if(!t)throw Error();e=void 0}}return e}function Cl(e){return!(!Array.isArray(e)||e.length)&&!!(1&(0|e[kt]))}const um=[];function Ar(e){if(2&e)throw Error()}je(um,55),Ef=Object.freeze(um);class Rl{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){const t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new Rl(this.g,this.h,this.m)}}function Af(e){return Qs?e[Qs]:void 0}var vE=Object.freeze({});function Xl(e){return e.Qa=!0,e}var xE=Xl((e=>typeof e=="number")),fm=Xl((e=>typeof e=="string")),yE=Xl((e=>typeof e=="boolean")),Yl=typeof ts.BigInt=="function"&&typeof ts.BigInt(0)=="bigint",Su=Xl((e=>Yl?e>=ME&&e<=EE:e[0]==="-"?dm(e,SE):dm(e,bE)));const SE=Number.MIN_SAFE_INTEGER.toString(),ME=Yl?BigInt(Number.MIN_SAFE_INTEGER):void 0,bE=Number.MAX_SAFE_INTEGER.toString(),EE=Yl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function dm(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],r=t[n];if(i>r)return!1;if(i<r)return!0}}const wE=typeof Uint8Array.prototype.slice=="function";let Ng,we=0,Ge=0;function pm(e){const t=e>>>0;we=t,Ge=(e-t)/4294967296>>>0}function to(e){if(e<0){pm(-e);const[t,n]=Lf(we,Ge);we=t>>>0,Ge=n>>>0}else pm(e)}function Cf(e){const t=Ng||(Ng=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Ge=0,we=t.getUint32(0,!0)}function Rf(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:ca(e,t)}function Pf(e,t){const n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=Rf(e,t))=="number"?n?-e:e:n?"-"+e:e}function ca(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else bf()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+mm(n)+mm(e));return n}function mm(e){return e=String(e),"0000000".slice(e.length)+e}function ql(e){if(e.length<16)to(Number(e));else if(bf())e=BigInt(e),we=Number(e&BigInt(4294967295))>>>0,Ge=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Ge=we=0;const n=e.length;for(let i=t,r=(n-t)%6+t;r<=n;i=r,r+=6){const s=Number(e.slice(i,r));Ge*=1e6,we=1e6*we+s,we>=4294967296&&(Ge+=Math.trunc(we/4294967296),Ge>>>=0,we>>>=0)}if(t){const[i,r]=Lf(we,Ge);we=i,Ge=r}}}function Lf(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}const If=typeof BigInt=="function"?BigInt.asIntN:void 0,TE=typeof BigInt=="function"?BigInt.asUintN:void 0,ks=Number.isSafeInteger,jl=Number.isFinite,Pl=Math.trunc;function Cr(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Fg(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const AE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function $l(e){switch(typeof e){case"bigint":return!0;case"number":return jl(e);case"string":return AE.test(e);default:return!1}}function go(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return jl(e)?0|e:void 0}function Og(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return jl(e)?e>>>0:void 0}function gm(e){if(e[0]==="-")return!1;const t=e.length;return t<20||t===20&&Number(e.substring(0,6))<184467}function Df(e){return e=Pl(e),ks(e)||(to(e),e=Pf(we,Ge)),e}function Uf(e){var t=Pl(Number(e));if(ks(t))return String(t);if((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),t=e.length,!(e[0]==="-"?t<20||t===20&&Number(e.substring(0,7))>-922337:t<19||t===19&&Number(e.substring(0,6))<922337))if(ql(e),e=we,2147483648&(t=Ge))if(bf())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Lf(e,t);e="-"+ca(n,i)}else e=ca(e,t);return e}function Ll(e){return e==null?e:typeof e=="bigint"?(Su(e)?e=Number(e):(e=If(64,e),e=Su(e)?Number(e):String(e)),e):$l(e)?typeof e=="number"?Df(e):Uf(e):void 0}function CE(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(TE(64,e));if($l(e)){if(t==="string")return t=Pl(Number(e)),ks(t)&&t>=0?e=String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),gm(e)||(ql(e),e=ca(we,Ge))),e;if(t==="number")return(e=Pl(e))>=0&&ks(e)?e:(function(n){if(n<0){to(n);var i=ca(we,Ge);return n=Number(i),ks(n)?n:i}return gm(i=String(n))?i:(to(n),Rf(we,Ge))})(e)}}function Bg(e){if(typeof e!="string")throw Error();return e}function _o(e){if(e!=null&&typeof e!="string")throw Error();return e}function eo(e){return e==null||typeof e=="string"?e:void 0}function Nf(e,t,n,i){if(e!=null&&typeof e=="object"&&e.W===xa)return e;if(!Array.isArray(e))return n?2&i?((e=t[cm])||(mo((e=new t).u),e=t[cm]=e),t=e):t=new t:t=void 0,t;let r=n=0|e[kt];return r===0&&(r|=32&i),r|=2&i,r!==n&&je(e,r),new t(e)}function RE(e,t,n){if(t)t:{if(!$l(t=e))throw xu("int64");switch(typeof t){case"string":t=Uf(t);break t;case"bigint":if(e=t=If(64,t),fm(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(xE(e)&&!Number.isSafeInteger(e))throw Error(String(e));t=Yl?BigInt(t):yE(t)?t?"1":"0":fm(t)?t.trim()||"0":String(t);break t;default:t=Df(t)}}else t=Ll(e);return typeof(n=(e=t)==null?n?0:void 0:e)=="string"&&ks(t=+n)?t:n}const PE={};let LE=(function(){try{return Sf(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class dh{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const IE=LE?(Object.setPrototypeOf(dh.prototype,Map.prototype),Object.defineProperties(dh.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),dh):class extends Map{constructor(){super()}};function _m(e){return e}function ph(e){if(2&e.L)throw Error("Cannot mutate an immutable Map")}var ti=class extends IE{constructor(e,t,n=_m,i=_m){super();let r=0|e[kt];r|=64,je(e,r),this.L=r,this.S=t,this.R=n,this.Y=this.S?DE:i;for(let s=0;s<e.length;s++){const o=e[s],a=n(o[0],!1,!0);let l=o[1];t?l===void 0&&(l=null):l=i(o[1],!1,!0,void 0,void 0,r),super.set(a,l)}}na(e=vm){if(this.size!==0)return this.X(e)}X(e=vm){const t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){ph(this),super.clear()}delete(e){return ph(this),super.delete(this.R(e,!0,!1))}entries(){var e=this.ma();return new Rl(e,UE,this)}keys(){return this.Ha()}values(){var e=this.ma();return new Rl(e,ti.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return ph(this),(e=this.R(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Y(t,!0,!0,this.S,!1,this.L))}Na(e){const t=this.R(e[0],!1,!0);e=e[1],e=this.S?e===void 0?null:e:this.Y(e,!1,!0,void 0,!1,this.L),super.set(t,e)}has(e){return super.has(this.R(e,!1,!1))}get(e){e=this.R(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.S;return n?((n=this.Y(t,!1,!0,n,this.ra,this.L))!==t&&super.set(e,n),n):t}}ma(){return Array.from(super.keys())}Ha(){return super.keys()}[Symbol.iterator](){return this.entries()}};function DE(e,t,n,i,r,s){return e=Nf(e,i,n,s),r&&(e=Zl(e)),e}function vm(e){return e}function UE(e){return[e,this.get(e)]}let NE,kg,FE;function xm(){return NE||(NE=new ti(mo([]),void 0,void 0,void 0,PE))}function Ff(e,t,n,i,r){if(e!=null){if(Array.isArray(e))e=Cl(e)?void 0:r&&2&(0|e[kt])?e:Of(e,t,n,i!==void 0,r);else if(wf(e)){const s={};for(let o in e)s[o]=Ff(e[o],t,n,i,r);e=s}else e=t(e,i);return e}}function Of(e,t,n,i,r){const s=i||n?0|e[kt]:0,o=i?!!(32&s):void 0;i=En(e);for(let a=0;a<i.length;a++)i[a]=Ff(i[a],t,n,o,r);return n&&((e=Af(e))&&(i[Qs]=En(e)),n(s,i)),i}function OE(e){return Ff(e,zg,void 0,void 0,!1)}function zg(e){return e.W===xa?e.toJSON():e instanceof ti?e.na(OE):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"bigint":return Su(t)?Number(t):String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(Cl(t))return}else{if(_a(t))return am(t);if(t instanceof Ji){const n=t.g;return n==null?"":typeof n=="string"?n:t.g=am(n)}if(t instanceof ti)return t.na()}}return t})(e)}function Vg(e){return Of(e,zg,void 0,void 0,!1)}function xr(e,t,n){return e=Hg(e,t[0],t[1],n?1:2),t!==kg&&n&&Wl(e,16384),e}function Hg(e,t,n,i){if(e==null){var r=96;n?(e=[n],r|=512):e=[],t&&(r=-33521665&r|(1023&t)<<15)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(r=0|e[kt]))throw Error("farr");if(64&r)return e;if(i===1||i===2||(r|=64),n&&(r|=512,n!==e[0]))throw Error("mid");t:{if(i=(n=e).length){const s=i-1;if(wf(n[s])){if((t=s-(512&(r|=256)?0:-1))>=1024)throw Error("pvtlmt");r=-33521665&r|(1023&t)<<15;break t}}if(t){if((t=Math.max(t,i-(512&r?0:-1)))>1024)throw Error("spvt");r=-33521665&r|(1023&t)<<15}}}return je(e,r),e}function Mu(e,t,n=yu){if(e!=null){if(Ag&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=0|e[kt];return 2&i?e:(t&&(t=i===0||!!(32&i)&&!(64&i||!(16&i))),t?(je(e,-12293&(34|i)),e):Of(e,Mu,4&i?yu:n,!0,!0))}return e.W===xa?e=2&(i=0|(n=e.u)[kt])?e:new e.constructor(Kl(n,i,!0)):e instanceof ti&&!(2&e.L)&&(n=mo(e.X(Mu)),e=new ti(n,e.S,e.R,e.Y)),e}}function Kl(e,t,n){const i=n||2&t?yu:_E,r=!!(32&t);return e=(function(s,o,a){const l=En(s);var c=l.length;const h=256&o?l[c-1]:void 0;for(c+=h?-1:0,o=512&o?1:0;o<c;o++)l[o]=a(l[o]);if(h){o=l[o]={};for(const u in h)o[u]=a(h[u])}return(s=Af(s))&&(l[Qs]=En(s)),l})(e,t,(s=>Mu(s,r,i))),Wl(e,32|(n?2:0)),e}function Zl(e){const t=e.u,n=0|t[kt];return 2&n?new e.constructor(Kl(t,n,!1)):e}function no(e,t){return ar(e=e.u,0|e[kt],t)}function ar(e,t,n,i){if(n===-1)return null;var r=n+(512&t?0:-1);const s=e.length-1;return r>=s&&256&t?e[s][n]:i&&256&t&&(t=e[s][n])!=null?(e[r]!=null&&fh!=null&&((r=(e=pE??(pE={}))[fh]||0)>=4||(e[fh]=r+1,Lg(e=Error(),"incident"),(function(o){ts.setTimeout((()=>{throw o}),0)})(e))),t):r<=s?e[r]:void 0}function Ae(e,t,n){const i=e.u;let r=0|i[kt];return Ar(r),ze(i,r,t,n),e}function ze(e,t,n,i){const r=512&t?0:-1,s=n+r;var o=e.length-1;return s>=o&&256&t?(e[o][n]=i,t):s<=o?(e[s]=i,256&t&&n in(e=e[o])&&delete e[n],t):(i!==void 0&&(n>=(o=t>>15&1023||536870912)?i!=null&&(e[o+r]={[n]:i},je(e,t|=256)):e[s]=i),t)}function ml(e,t){let n=0|(e=e.u)[kt];const i=ar(e,n,t),r=Cr(i);return r!=null&&r!==i&&ze(e,n,t,r),r}function Gg(e){let t=0|(e=e.u)[kt];const n=ar(e,t,1),i=Tf(n,!0);return i!=null&&i!==n&&ze(e,t,1,i),i}function Yr(){return vE===void 0?2:4}function qr(e,t,n,i,r){const s=e.u,o=2&(e=0|s[kt])?1:i;r=!!r;let a=0|(i=Bf(s,e,t))[kt];if(!(4&a)){4&a&&(i=En(i),a=Qi(a,e),e=ze(s,e,t,i));let l=0,c=0;for(;l<i.length;l++){const h=n(i[l]);h!=null&&(i[c++]=h)}c<l&&(i.length=c),a=kf(a,e),n=-4097&(20|a),a=n&=-8193,je(i,a),2&a&&Object.freeze(i)}return o===1||o===4&&32&a?$i(a)||(r=a,a|=2,a!==r&&je(i,a),Object.freeze(i)):(o===2&&$i(a)&&(i=En(i),a=Qi(a,e),a=yr(a,e,r),je(i,a),e=ze(s,e,t,i)),$i(a)||(t=a,a=yr(a,e,r),a!==t&&je(i,a))),i}function Bf(e,t,n,i){return e=ar(e,t,n,i),Array.isArray(e)?e:Ef}function kf(e,t){return e===0&&(e=Qi(e,t)),1|e}function $i(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function Wg(e){e=En(e);for(let t=0;t<e.length;t++){const n=e[t]=En(e[t]);Array.isArray(n[1])&&(n[1]=mo(n[1]))}return e}function bu(e,t,n,i){let r=0|(e=e.u)[kt];Ar(r),ze(e,r,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function vo(e,t,n,i,r){Ar(t);var s=!(!(64&t)&&16384&t);const o=(r=Bf(e,t,n,r))!==Ef;if(s||!o){let a=s=o?0|r[kt]:0;(!o||2&a||$i(a)||4&a&&!(32&a))&&(r=En(r),a=Qi(a,t),t=ze(e,t,n,r)),a=-13&kf(a,t),a=yr(i?-17&a:16|a,t,!0),a!==s&&je(r,a)}return r}function mh(e,t){var n=D1;return Vf(zf(e=e.u),e,0|e[kt],n)===t?t:-1}function zf(e){if(Gl)return e[Uo]??(e[Uo]=new Map);if(Uo in e)return e[Uo];const t=new Map;return Object.defineProperty(e,Uo,{value:t}),t}function Xg(e,t,n,i){const r=zf(e),s=Vf(r,e,t,n);return s!==i&&(s&&(t=ze(e,t,s)),r.set(n,i)),t}function Vf(e,t,n,i){let r=e.get(i);if(r!=null)return r;r=0;for(let s=0;s<i.length;s++){const o=i[s];ar(t,n,o)!=null&&(r!==0&&(n=ze(t,n,r)),r=o)}return e.set(i,r),r}function Hf(e,t,n,i){let r,s=0|e[kt];if((i=ar(e,s,n,i))!=null&&i.W===xa)return(t=Zl(i))!==i&&ze(e,s,n,t),t.u;if(Array.isArray(i)){const o=0|i[kt];r=2&o?xr(Kl(i,o,!1),t,!0):64&o?i:xr(r,t,!0)}else r=xr(void 0,t,!0);return r!==i&&ze(e,s,n,r),r}function Yg(e,t,n,i){let r=0|(e=e.u)[kt];return(t=Nf(i=ar(e,r,n,i),t,!1,r))!==i&&t!=null&&ze(e,r,n,t),t}function he(e,t,n,i=!1){if((t=Yg(e,t,n,i))==null)return t;if(!(2&(i=0|(e=e.u)[kt]))){const r=Zl(t);r!==t&&ze(e,i,n,t=r)}return t}function qg(e,t,n,i,r,s,o){e=e.u;var a=!!(2&t);const l=a?1:r;s=!!s,o&&(o=!a);var c=0|(r=Bf(e,t,i))[kt];if(!(a=!!(4&c))){var h=r,u=t;const f=!!(2&(c=kf(c,t)));f&&(u|=2);let d=!f,g=!0,_=0,m=0;for(;_<h.length;_++){const p=Nf(h[_],n,!1,u);if(p instanceof n){if(!f){const w=!!(2&(0|p.u[kt]));d&&(d=!w),g&&(g=w)}h[m++]=p}}m<_&&(h.length=m),c|=4,c=g?16|c:-17&c,je(h,c=d?8|c:-9&c),f&&Object.freeze(h)}if(o&&!(8&c||!r.length&&(l===1||l===4&&32&c))){for($i(c)&&(r=En(r),c=Qi(c,t),t=ze(e,t,i,r)),n=r,o=c,h=0;h<n.length;h++)(c=n[h])!==(u=Zl(c))&&(n[h]=u);o|=8,je(n,o=n.length?-17&o:16|o),c=o}return l===1||l===4&&32&c?$i(c)||(t=c,(c|=!r.length||16&c&&(!a||32&c)?2:2048)!==t&&je(r,c),Object.freeze(r)):(l===2&&$i(c)&&(je(r=En(r),c=yr(c=Qi(c,t),t,s)),t=ze(e,t,i,r)),$i(c)||(i=c,(c=yr(c,t,s))!==i&&je(r,c))),r}function ir(e,t,n){const i=0|e.u[kt];return qg(e,i,t,n,Yr(),!1,!(2&i))}function zt(e,t,n,i){return i==null&&(i=void 0),Ae(e,n,i)}function Yo(e,t,n,i){i==null&&(i=void 0);t:{let r=0|(e=e.u)[kt];if(Ar(r),i==null){const s=zf(e);if(Vf(s,e,r,n)!==t)break t;s.set(n,0)}else r=Xg(e,r,n,t);ze(e,r,t,i)}}function Qi(e,t){return-2049&(e=32|(2&t?2|e:-3&e))}function yr(e,t,n){return 32&t&&n||(e&=-33),e}function Il(e,t,n,i){const r=0|e.u[kt];Ar(r),e=qg(e,r,n,t,2,!0),i=i??new n,e.push(i),e[kt]=2&(0|i.u[kt])?-9&e[kt]:-17&e[kt]}function Jn(e,t){return go(no(e,t))}function ei(e,t){return eo(no(e,t))}function Xe(e,t){return ml(e,t)??0}function ha(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);Ae(e,t,n)}function Ii(e,t,n){if(n!=null){if(typeof n!="number"||!jl(n))throw xu("int32");n|=0}Ae(e,t,n)}function Ft(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);Ae(e,t,n)}function Dl(e,t,n){{const o=e.u;let a=0|o[kt];if(Ar(a),n==null)ze(o,a,t);else{var i=e=0|n[kt],r=$i(e),s=r||Object.isFrozen(n);for(r||(e=0),s||(n=En(n),i=0,e=yr(e=Qi(e,a),a,!0),s=!1),e|=21,r=0;r<n.length;r++){const l=n[r],c=Bg(l);Object.is(l,c)||(s&&(n=En(n),i=0,e=yr(e=Qi(e,a),a,!0),s=!1),n[r]=c)}e!==i&&(s&&(n=En(n),e=yr(e=Qi(e,a),a,!0)),je(n,e)),ze(o,a,t,n)}}}function Jl(e,t,n){Ar(0|e.u[kt]),qr(e,t,eo,2,!0).push(Bg(n))}function jg(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function Gf(){return Error("Failed to read varint, encoding is invalid.")}function $g(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function Wf(e){if(typeof e=="string")return{buffer:Rg(e),N:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),N:!1};if(e.constructor===Uint8Array)return{buffer:e,N:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),N:!1};if(e.constructor===Ji)return{buffer:Mf(e)||new Uint8Array(0),N:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),N:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function Xf(e,t){let n,i=0,r=0,s=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<s,s+=7;while(s<32&&128&n);for(s>32&&(r|=(127&n)>>4),s=3;s<32&&128&n;s+=7)n=o[a++],r|=(127&n)<<s;if($r(e,a),n<128)return t(i>>>0,r>>>0);throw Gf()}function Yf(e){let t=0,n=e.g;const i=n+10,r=e.h;for(;n<i;){const s=r[n++];if(t|=s,(128&s)==0)return $r(e,n),!!(127&t)}throw Gf()}function Mr(e){const t=e.h;let n=e.g,i=t[n++],r=127&i;if(128&i&&(i=t[n++],r|=(127&i)<<7,128&i&&(i=t[n++],r|=(127&i)<<14,128&i&&(i=t[n++],r|=(127&i)<<21,128&i&&(i=t[n++],r|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Gf();return $r(e,n),r}function rr(e){return Mr(e)>>>0}function Eu(e){var t=e.h;const n=e.g,i=t[n],r=t[n+1],s=t[n+2];return t=t[n+3],$r(e,e.g+4),(i<<0|r<<8|s<<16|t<<24)>>>0}function wu(e){var t=Eu(e);e=2*(t>>31)+1;const n=t>>>23&255;return t&=8388607,n==255?t?NaN:e*(1/0):n==0?1401298464324817e-60*e*t:e*Math.pow(2,n-150)*(t+8388608)}function BE(e){return Mr(e)}function gh(e,t,{ba:n=!1}={}){e.ba=n,t&&(t=Wf(t),e.h=t.buffer,e.m=t.N,e.j=0,e.l=e.h.length,e.g=e.j)}function $r(e,t){if(e.g=t,t>e.l)throw $g(e.l,t)}function Kg(e,t){if(t<0)throw Error(`Tried to read a negative byte length: ${t}`);const n=e.g,i=n+t;if(i>e.l)throw $g(t,e.l-n);return e.g=i,n}function Zg(e,t){if(t==0)return es();var n=Kg(e,t);return e.ba&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):wE?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?es():new Ji(n,Js)}ti.prototype.toJSON=void 0,ti.prototype.Ia=Ug;var ym=[];function Jg(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=rr(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5))throw jg(n,e.l);if(t<1)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function gl(e){switch(e.h){case 0:e.h!=0?gl(e):Yf(e.g);break;case 1:$r(e=e.g,e.g+8);break;case 2:if(e.h!=2)gl(e);else{var t=rr(e.g);$r(e=e.g,e.g+t)}break;case 5:$r(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!Jg(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}gl(e)}break;default:throw jg(e.h,e.l)}}function ya(e,t,n){const i=e.g.l,r=rr(e.g),s=e.g.g+r;let o=s-i;if(o<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),o=s-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${r} bytes, instead read ${r-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=s,e.g.l=i,t}function qf(e){var t=rr(e.g),n=Kg(e=e.g,t);if(e=e.h,oE){var i,r=e;(i=lh)||(i=lh=new TextDecoder("utf-8",{fatal:!0})),t=n+t,r=n===0&&t===r.length?r:r.subarray(n,t);try{var s=i.decode(r)}catch(a){if(rl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),rl=!0}catch{rl=!1}}throw!rl&&(lh=void 0),a}}else{t=(s=n)+t,n=[];let a,l=null;for(;s<t;){var o=e[s++];o<128?n.push(o):o<224?s>=t?Br():(a=e[s++],o<194||(192&a)!=128?(s--,Br()):n.push((31&o)<<6|63&a)):o<240?s>=t-1?Br():(a=e[s++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[s++]))!=128?(s--,Br()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?s>=t-2?Br():(a=e[s++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[s++]))!=128||(192&(r=e[s++]))!=128?(s--,Br()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&r,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Br(),n.length>=8192&&(l=im(l,n),n.length=0)}s=im(l,n)}return s}function Qg(e){const t=rr(e.g);return Zg(e.g,t)}function Ql(e,t,n){var i=rr(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var sl=[];function kE(e){return e}let zs;function mi(e,t,n){t.g?t.m(e,t.g,t.h,n):t.m(e,t.h,n)}var Lt=class{constructor(e,t){this.u=Hg(e,t)}toJSON(){const e=!zs;try{return e&&(zs=Vg),t1(this)}finally{e&&(zs=void 0)}}l(){var e=Sw;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){const e=this.u;return new this.constructor(Kl(e,0|e[kt],!1))}N(){return!!(2&(0|this.u[kt]))}};function t1(e){var t=e.u;{t=(e=zs(t))!==t;let c=e.length;if(c){var n=e[c-1],i=wf(n);i?c--:n=void 0;var r=e;if(i){t:{var s,o=n,a=!1;if(o)for(let h in o)isNaN(+h)?(s??(s={}))[h]=o[h]:(i=o[h],Array.isArray(i)&&(Cl(i)||hm(i)&&i.size===0)&&(i=null),i==null&&(a=!0),i!=null&&((s??(s={}))[h]=i));if(a||(s=o),s)for(let h in s){a=s;break t}a=null}o=a==null?n!=null:a!==n}for(;c>0&&((s=r[c-1])==null||Cl(s)||hm(s)&&s.size===0);c--)var l=!0;(r!==e||o||l)&&(t?(l||o||a)&&(r.length=c):r=Array.prototype.slice.call(r,0,c),a&&r.push(a)),l=r}else l=e}return l}function Sm(e){return e?/^\d+$/.test(e)?(ql(e),new Tu(we,Ge)):null:zE||(zE=new Tu(0,0))}Lt.prototype.W=xa,Lt.prototype.toString=function(){try{return zs=kE,t1(this).toString()}finally{zs=void 0}};var Tu=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let zE;function Mm(e){return e?/^-?\d+$/.test(e)?(ql(e),new Au(we,Ge)):null:VE||(VE=new Au(0,0))}var Au=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let VE;function Vs(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function xo(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function tc(e,t){if(t>=0)xo(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function ua(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function io(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Bn(e,t,n){xo(e.g,8*t+n)}function jf(e,t){return Bn(e,t,2),t=e.g.end(),io(e,t),t.push(e.h),t}function $f(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function ec(e,t,n){Bn(e,t,2),xo(e.g,n.length),io(e,e.g.end()),io(e,n)}function Ul(e,t,n,i){n!=null&&(t=jf(e,t),i(n,e),$f(e,t))}function gi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var Kf=gi(),e1=gi(),Zf=gi(),Jf=gi(),n1=gi(),i1=gi(),Qf=gi(),r1=gi(),s1=gi(),yo=class{constructor(e,t,n){this.g=e,this.h=t,e=Kf,this.l=!!e&&n===e||!1}};function nc(e,t){return new yo(e,t,Kf)}function o1(e,t,n,i,r){Ul(e,n,h1(t,i),r)}const HE=nc((function(e,t,n,i,r){return e.h===2&&(ya(e,Hf(t,i,n),r),!0)}),o1),GE=nc((function(e,t,n,i,r){return e.h===2&&(ya(e,Hf(t,i,n,!0),r),!0)}),o1);var ic=Symbol(),td=Symbol(),bm=Symbol(),Em=Symbol();let a1,l1;function ns(e,t,n,i){var r=i[e];if(r)return r;(r={}).Pa=i,r.V=(function(u){switch(typeof u){case"boolean":return kg||(kg=[0,void 0,!0]);case"number":return u>0?void 0:u===0?FE||(FE=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var s=i[1];let o=1;s&&s.constructor===Object&&(r.ga=s,typeof(s=i[++o])=="function"&&(r.la=!0,a1??(a1=s),l1??(l1=i[o+1]),s=i[o+=2]));const a={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)a[s[l]]=s;s=i[++o]}for(l=1;s!==void 0;){let u;typeof s=="number"&&(l+=s,s=i[++o]);var c=void 0;if(s instanceof yo?u=s:(u=HE,o--),u?.l){s=i[++o],c=i;var h=o;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=i[++o])=="number"&&s<0&&(h-=s,s=i[++o]);l<h;l++){const f=a[l];c?n(r,l,u,c,f):t(r,l,u,f)}}return i[e]=r}function c1(e){return Array.isArray(e)?e[0]instanceof yo?e:[GE,e]:[e,void 0]}function h1(e,t){return e instanceof Lt?e.u:Array.isArray(e)?xr(e,t,!1):void 0}function ed(e,t,n,i){const r=n.g;e[t]=i?(s,o,a)=>r(s,o,a,i):r}function nd(e,t,n,i,r){const s=n.g;let o,a;e[t]=(l,c,h)=>s(l,c,h,a||(a=ns(td,ed,nd,i).V),o||(o=id(i)),r)}function id(e){let t=e[bm];if(t!=null)return t;const n=ns(td,ed,nd,e);return t=n.la?(i,r)=>a1(i,r,n):(i,r)=>{const s=0|i[kt];for(;Jg(r)&&r.h!=4;){var o=r.m,a=n[o];if(a==null){var l=n.ga;l&&(l=l[o])&&(l=WE(l))!=null&&(a=n[o]=l)}a!=null&&a(r,i,o)||(o=(a=r).l,gl(a),a.fa?a=void 0:(l=a.g.g-o,a.g.g=o,a=Zg(a.g,l)),o=i,a&&((l=o[Qs])?l.push(a):o[Qs]=[a]))}return 16384&s&&mo(i),!0},e[bm]=t}function WE(e){const t=(e=c1(e))[0].g;if(e=e[1]){const n=id(e),i=ns(td,ed,nd,e).V;return(r,s,o)=>t(r,s,o,i,n)}return t}function rc(e,t,n){e[t]=n.h}function sc(e,t,n,i){let r,s;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,s||(s=ns(ic,rc,sc,i).V),r||(r=u1(i)))}function u1(e){let t=e[Em];if(!t){const n=ns(ic,rc,sc,e);t=(i,r)=>f1(i,r,n),e[Em]=t}return t}function f1(e,t,n){for(var i=0|e[kt],r=512&i?0:-1,s=e.length,o=512&i?1:0,a=s+(256&i?-1:0);o<a;o++){const l=e[o];if(l==null)continue;const c=o-r,h=wm(n,c);h&&h(t,l,c)}if(256&i){i=e[s-1];for(const l in i)r=+l,Number.isNaN(r)||(s=i[r])!=null&&(a=wm(n,r))&&a(t,s,r)}if(e=Af(e))for(io(t,t.g.end()),n=0;n<e.length;n++)io(t,Mf(e[n])||new Uint8Array(0))}function wm(e,t){var n=e[t];if(n)return n;if((n=e.ga)&&(n=n[t])){var i=(n=c1(n))[0].h;if(n=n[1]){const r=u1(n),s=ns(ic,rc,sc,n).V;n=e.la?l1(s,r):(o,a,l)=>i(o,a,l,s,r)}else n=i;return e[t]=n}}function So(e,t){if(Array.isArray(t)){var n=0|t[kt];if(4&n)return t;for(var i=0,r=0;i<t.length;i++){const s=e(t[i]);s!=null&&(t[r++]=s)}return r<i&&(t.length=r),je(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}function xn(e,t,n){return new yo(e,t,n)}function Mo(e,t,n){return new yo(e,t,n)}function yn(e,t,n){ze(e,0|e[kt],t,n)}var XE=nc((function(e,t,n,i,r){return e.h===2&&(e=ya(e,xr([void 0,void 0],i,!0),r),Ar(i=0|t[kt]),(r=ar(t,i,n))instanceof ti?(2&r.L)!=0?((r=r.X()).push(e),ze(t,i,n,r)):r.Na(e):Array.isArray(r)?(2&(0|r[kt])&&ze(t,i,n,r=Wg(r)),r.push(e)):ze(t,i,n,[e]),!0)}),(function(e,t,n,i,r){if(t instanceof ti)t.forEach(((s,o)=>{Ul(e,n,xr([o,s],i,!1),r)}));else if(Array.isArray(t))for(let s=0;s<t.length;s++){const o=t[s];Array.isArray(o)&&Ul(e,n,xr(o,i,!1),r)}}));function d1(e,t,n){if(t=(function(i){if(i==null)return i;const r=typeof i;if(r==="bigint")return String(If(64,i));if($l(i)){if(r==="string")return Uf(i);if(r==="number")return Df(i)}})(t),t!=null&&(typeof t=="string"&&Mm(t),t!=null))switch(Bn(e,n,0),typeof t){case"number":e=e.g,to(t),Vs(e,we,Ge);break;case"bigint":n=BigInt.asUintN(64,t),n=new Au(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Vs(e.g,n.h,n.g);break;default:n=Mm(t),Vs(e.g,n.h,n.g)}}function p1(e,t,n){(t=go(t))!=null&&t!=null&&(Bn(e,n,0),tc(e.g,t))}function m1(e,t,n){(t=Fg(t))!=null&&(Bn(e,n,0),e.g.g.push(t?1:0))}function g1(e,t,n){(t=eo(t))!=null&&ec(e,n,Eg(t))}function _1(e,t,n,i,r){Ul(e,n,h1(t,i),r)}function v1(e,t,n){(t=t==null||typeof t=="string"||_a(t)||t instanceof Ji?t:void 0)!=null&&ec(e,n,Wf(t).buffer)}function x1(e,t,n){return(e.h===5||e.h===2)&&(t=vo(t,0|t[kt],n,!1,!1),e.h==2?Ql(e,wu,t):t.push(wu(e.g)),!0)}var Wi=xn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=Eu(i);const r=Eu(i);i=2*(r>>31)+1;const s=r>>>20&2047;return e=4294967296*(1048575&r)+e,yn(t,n,s==2047?e?NaN:i*(1/0):s==0?5e-324*i*e:i*Math.pow(2,s-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=Cr(t))!=null&&(Bn(e,n,1),e=e.g,(n=Ng||(Ng=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),we=n.getUint32(0,!0),Ge=n.getUint32(4,!0),ua(e,we),ua(e,Ge))}),gi()),$e=xn((function(e,t,n){return e.h===5&&(yn(t,n,wu(e.g)),!0)}),(function(e,t,n){(t=Cr(t))!=null&&(Bn(e,n,5),e=e.g,Cf(t),ua(e,we))}),Qf),YE=Mo(x1,(function(e,t,n){if((t=So(Cr,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(Bn(i,r,5),i=i.g,Cf(s),ua(i,we))}}),Qf),rd=Mo(x1,(function(e,t,n){if((t=So(Cr,t))!=null&&t.length){Bn(e,n,2),xo(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Cf(t[i]),ua(n,we)}}),Qf),br=xn((function(e,t,n){return e.h===0&&(yn(t,n,Xf(e.g,Pf)),!0)}),d1,i1),_h=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=Xf(e.g,Pf))===0?void 0:e),!0)}),d1,i1),qE=xn((function(e,t,n){return e.h===0&&(yn(t,n,Xf(e.g,Rf)),!0)}),(function(e,t,n){if((t=CE(t))!=null&&(typeof t=="string"&&Sm(t),t!=null))switch(Bn(e,n,0),typeof t){case"number":e=e.g,to(t),Vs(e,we,Ge);break;case"bigint":n=BigInt.asUintN(64,t),n=new Tu(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Vs(e.g,n.h,n.g);break;default:n=Sm(t),Vs(e.g,n.h,n.g)}}),gi()),We=xn((function(e,t,n){return e.h===0&&(yn(t,n,Mr(e.g)),!0)}),p1,Jf),oc=Mo((function(e,t,n){return(e.h===0||e.h===2)&&(t=vo(t,0|t[kt],n,!1,!1),e.h==2?Ql(e,Mr,t):t.push(Mr(e.g)),!0)}),(function(e,t,n){if((t=So(go,t))!=null&&t.length){n=jf(e,n);for(let i=0;i<t.length;i++)tc(e.g,t[i]);$f(e,n)}}),Jf),Us=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=Mr(e.g))===0?void 0:e),!0)}),p1,Jf),De=xn((function(e,t,n){return e.h===0&&(yn(t,n,Yf(e.g)),!0)}),m1,e1),Hs=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=Yf(e.g))===!1?void 0:e),!0)}),m1,e1),hn=Mo((function(e,t,n){return e.h===2&&(e=qf(e),vo(t,0|t[kt],n,!1).push(e),!0)}),(function(e,t,n){if((t=So(eo,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&ec(i,r,Eg(s))}}),Zf),_r=xn((function(e,t,n){return e.h===2&&(yn(t,n,(e=qf(e))===""?void 0:e),!0)}),g1,Zf),me=xn((function(e,t,n){return e.h===2&&(yn(t,n,qf(e)),!0)}),g1,Zf),Je=(function(e,t,n=Kf){return new yo(e,t,n)})((function(e,t,n,i,r){return e.h===2&&(i=xr(void 0,i,!0),vo(t,0|t[kt],n,!0).push(i),ya(e,i,r),!0)}),(function(e,t,n,i,r){if(Array.isArray(t))for(let s=0;s<t.length;s++)_1(e,t[s],n,i,r)})),ve=nc((function(e,t,n,i,r,s){return e.h===2&&(Xg(t,0|t[kt],s,n),ya(e,t=Hf(t,i,n),r),!0)}),_1),y1=xn((function(e,t,n){return e.h===2&&(yn(t,n,Qg(e)),!0)}),v1,r1),jE=Mo((function(e,t,n){return(e.h===0||e.h===2)&&(t=vo(t,0|t[kt],n,!1,!1),e.h==2?Ql(e,rr,t):t.push(rr(e.g)),!0)}),(function(e,t,n){if((t=So(Og,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(Bn(i,r,0),xo(i.g,s))}}),n1),$E=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=rr(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=Og(t))!=null&&t!=null&&(Bn(e,n,0),xo(e.g,t))}),n1),ni=xn((function(e,t,n){return e.h===0&&(yn(t,n,Mr(e.g)),!0)}),(function(e,t,n){(t=go(t))!=null&&(t=parseInt(t,10),Bn(e,n,0),tc(e.g,t))}),s1);class KE{constructor(t,n){this.h=t,this.g=n,this.l=he,this.m=zt,this.defaultValue=void 0}}function _i(e,t){return new KE(e,t)}function Rr(e,t){return(n,i)=>{if(sl.length){const s=sl.pop();s.o(i),gh(s.g,n,i),n=s}else n=new class{constructor(s,o){if(ym.length){const a=ym.pop();gh(a,s,o),s=a}else s=new class{constructor(a,l){this.h=null,this.m=!1,this.g=this.l=this.j=0,gh(this,a,l)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ba=!1}}(s,o);this.g=s,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({fa:s=!1}={}){this.fa=s}}(n,i);try{const s=new e,o=s.u;id(t)(o,n);var r=s}finally{n.g.clear(),n.m=-1,n.h=-1,sl.length<100&&sl.push(n)}return r}}function ac(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};f1(this.u,t,ns(ic,rc,sc,e)),io(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,r=i.length;let s=0;for(let o=0;o<r;o++){const a=i[o];n.set(a,s),s+=a.length}return t.l=[n],n}}var Tm=class extends Lt{constructor(e){super(e)}},Am=[0,_r,xn((function(e,t,n){return e.h===2&&(yn(t,n,(e=Qg(e))===es()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Lt){const i=t.Ra;return void(i&&(t=i(t),t!=null&&ec(e,n,Wf(t).buffer)))}if(Array.isArray(t))return}v1(e,t,n)}),r1)];let vh,Cm=globalThis.trustedTypes;function Rm(e){vh===void 0&&(vh=(function(){let n=null;if(!Cm)return n;try{const i=r=>r;n=Cm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})());var t=vh;return new class{constructor(n){this.g=n}toString(){return this.g+""}}(t?t.createScriptURL(e):e)}function ZE(e,...t){if(t.length===0)return Rm(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Rm(n)}var S1=[0,We,ni,De,-1,oc,ni,-1],JE=class extends Lt{constructor(e){super(e)}},M1=[0,De,me,De,ni,-1,Mo((function(e,t,n){return(e.h===0||e.h===2)&&(t=vo(t,0|t[kt],n,!1,!1),e.h==2?Ql(e,BE,t):t.push(Mr(e.g)),!0)}),(function(e,t,n){if((t=So(go,t))!=null&&t.length){n=jf(e,n);for(let i=0;i<t.length;i++)tc(e.g,t[i]);$f(e,n)}}),s1),me,-1,[0,De,-1],ni,De,-1],b1=[0,me,-2],Pm=class extends Lt{constructor(e){super(e)}},E1=[0],w1=[0,We,De,1,De,-3],On=class extends Lt{constructor(e){super(e,2)}},Ze={};Ze[336783863]=[0,me,De,-1,We,[0,[1,2,3,4,5,6,7,8],ve,E1,ve,M1,ve,b1,ve,w1,ve,S1,ve,[0,me,-2],ve,[0,me,ni],ve,[0,ni,me]],[0,me],De,[0,[1,3],[2,4],ve,[0,oc],-1,ve,[0,hn],-1,Je,[0,me,-1]],me];var Lm=[0,_h,-1,Hs,-3,_h,oc,_r,Us,_h,-1,Hs,Us,Hs,-2,_r];function kn(e,t){bu(e,2,_o(t),"")}function Ce(e,t){Jl(e,3,t)}function le(e,t){Jl(e,4,t)}var vn=class extends Lt{constructor(e){super(e,500)}o(e){return zt(this,0,7,e)}},qo=[-1,{}],Im=[0,me,1,qo],Dm=[0,me,hn,qo];function zn(e,t){Il(e,1,vn,t)}function Le(e,t){Jl(e,10,t)}function de(e,t){Jl(e,15,t)}var Tn=class extends Lt{constructor(e){super(e,500)}o(e){return zt(this,0,1001,e)}},T1=[-500,Je,[-500,_r,-1,hn,-3,[-2,Ze,De],Je,Am,Us,-1,Im,Dm,Je,[0,_r,Hs],_r,Lm,Us,hn,987,hn],4,Je,[-500,me,-1,[-1,{}],998,me],Je,[-500,me,hn,-1,[-2,{},De],997,hn,-1],Us,Je,[-500,me,hn,qo,998,hn],hn,Us,Im,Dm,Je,[0,_r,-1,qo],hn,-2,Lm,_r,-1,Hs,[0,Hs,$E],978,qo,Je,Am];Tn.prototype.g=ac(T1);var QE=Rr(Tn,T1),tw=class extends Lt{constructor(e){super(e)}},A1=class extends Lt{constructor(e){super(e)}g(){return ir(this,tw,1)}},C1=[0,Je,[0,We,$e,me,-1]],lc=Rr(A1,C1),ew=class extends Lt{constructor(e){super(e)}},nw=class extends Lt{constructor(e){super(e)}},xh=class extends Lt{constructor(e){super(e)}h(){return he(this,ew,2)}g(){return ir(this,nw,5)}},R1=Rr(class extends Lt{constructor(e){super(e)}},[0,hn,oc,rd,[0,ni,[0,We,-3],[0,$e,-3],[0,We,-1,[0,Je,[0,We,-2]]],Je,[0,$e,-1,me,$e]],me,-1,br,Je,[0,We,$e],hn,br]),P1=class extends Lt{constructor(e){super(e)}},Gs=Rr(class extends Lt{constructor(e){super(e)}},[0,Je,[0,$e,-4]]),L1=class extends Lt{constructor(e){super(e)}},Sa=Rr(class extends Lt{constructor(e){super(e)}},[0,Je,[0,$e,-4]]),iw=class extends Lt{constructor(e){super(e)}},rw=[0,We,-1,rd,ni],I1=class extends Lt{constructor(e){super(e)}};I1.prototype.g=ac([0,$e,-4,br]);var sw=class extends Lt{constructor(e){super(e)}},ow=Rr(class extends Lt{constructor(e){super(e)}},[0,Je,[0,1,We,me,C1],br]),Um=class extends Lt{constructor(e){super(e)}},aw=class extends Lt{constructor(e){super(e)}oa(){const e=Gg(this);return e??es()}},lw=class extends Lt{constructor(e){super(e)}},D1=[1,2],cw=Rr(class extends Lt{constructor(e){super(e)}},[0,Je,[0,D1,ve,[0,rd],ve,[0,y1],We,me],br]),sd=class extends Lt{constructor(e){super(e)}},U1=[0,me,We,$e,hn,-1],Nm=class extends Lt{constructor(e){super(e)}},hw=[0,De,-1],Fm=class extends Lt{constructor(e){super(e)}},_l=[1,2,3,4,5],Nl=class extends Lt{constructor(e){super(e)}g(){return Gg(this)!=null}h(){return ei(this,2)!=null}},Ne=class extends Lt{constructor(e){super(e)}g(){return Fg(no(this,2))??!1}},N1=[0,y1,me,[0,We,br,-1],[0,qE,br]],Ye=[0,N1,De,[0,_l,ve,w1,ve,M1,ve,S1,ve,E1,ve,b1],ni],cc=class extends Lt{constructor(e){super(e)}},od=[0,Ye,$e,-1,We],uw=_i(502141897,cc);Ze[502141897]=od;var fw=Rr(class extends Lt{constructor(e){super(e)}},[0,[0,ni,-1,YE,jE],rw]),F1=class extends Lt{constructor(e){super(e)}},O1=class extends Lt{constructor(e){super(e)}},ad=[0,Ye,$e,[0,Ye],De],B1=[0,Ye,od,ad,$e,[0,[0,N1]]],dw=_i(508968150,O1);Ze[508968150]=B1,Ze[508968149]=ad;var k1=class extends Lt{constructor(e){super(e)}},pw=_i(513916220,k1);Ze[513916220]=[0,Ye,B1,We];var As=class extends Lt{constructor(e){super(e)}h(){return he(this,sd,2)}g(){Ae(this,2)}},z1=[0,Ye,U1];Ze[478825465]=z1;var mw=class extends Lt{constructor(e){super(e)}},V1=class extends Lt{constructor(e){super(e)}},ld=class extends Lt{constructor(e){super(e)}},cd=class extends Lt{constructor(e){super(e)}},H1=class extends Lt{constructor(e){super(e)}},Om=[0,Ye,[0,Ye],z1,-1],G1=[0,Ye,$e,We],hd=[0,Ye,$e],W1=[0,Ye,G1,hd,$e],gw=_i(479097054,H1);Ze[479097054]=[0,Ye,W1,Om],Ze[463370452]=Om,Ze[464864288]=G1;var _w=_i(462713202,cd);Ze[462713202]=W1,Ze[474472470]=hd;var vw=class extends Lt{constructor(e){super(e)}},X1=class extends Lt{constructor(e){super(e)}},Y1=class extends Lt{constructor(e){super(e)}},q1=class extends Lt{constructor(e){super(e)}},ud=[0,Ye,$e,-1,We],Cu=[0,Ye,$e,De];q1.prototype.g=ac([0,Ye,hd,[0,Ye],od,ad,ud,Cu]);var j1=class extends Lt{constructor(e){super(e)}},xw=_i(456383383,j1);Ze[456383383]=[0,Ye,U1];var $1=class extends Lt{constructor(e){super(e)}},yw=_i(476348187,$1);Ze[476348187]=[0,Ye,hw];var K1=class extends Lt{constructor(e){super(e)}},Bm=class extends Lt{constructor(e){super(e)}},Z1=[0,ni,-1],Sw=_i(458105876,class extends Lt{constructor(e){super(e)}g(){var e=this.u;const t=0|e[kt],n=2&t;return e=(function(i,r,s){var o=Bm;const a=2&r;let l=!1;if(s==null){if(a)return xm();s=[]}else if(s.constructor===ti){if((2&s.L)==0||a)return s;s=s.X()}else Array.isArray(s)?l=!!(2&(0|s[kt])):s=[];if(a){if(!s.length)return xm();l||(l=!0,mo(s))}else l&&(l=!1,s=Wg(s));return l||(64&(0|s[kt])?s[kt]&=-33:32&r&&Wl(s,32)),ze(i,r,2,o=new ti(s,o,RE,void 0)),o})(e,t,ar(e,t,2)),!n&&Bm&&(e.ra=!0),e}});Ze[458105876]=[0,Z1,XE,[!0,br,[0,me,-1,hn]]];var fd=class extends Lt{constructor(e){super(e)}},J1=_i(458105758,fd);Ze[458105758]=[0,Ye,me,Z1];var Q1=class extends Lt{constructor(e){super(e)}},Mw=_i(443442058,Q1);Ze[443442058]=[0,Ye,me,We,$e,hn,-1,De,$e],Ze[514774813]=ud;var t_=class extends Lt{constructor(e){super(e)}},bw=_i(516587230,t_);function Ru(e,t){return t=t?t.clone():new sd,e.displayNamesLocale!==void 0?Ae(t,1,_o(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Ae(t,1),e.maxResults!==void 0?Ii(t,2,e.maxResults):"maxResults"in e&&Ae(t,2),e.scoreThreshold!==void 0?Ft(t,3,e.scoreThreshold):"scoreThreshold"in e&&Ae(t,3),e.categoryAllowlist!==void 0?Dl(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Ae(t,4),e.categoryDenylist!==void 0?Dl(t,5,e.categoryDenylist):"categoryDenylist"in e&&Ae(t,5),t}function dd(e,t=-1,n=""){return{categories:e.map((i=>({index:Jn(i,1)??0??-1,score:Xe(i,2)??0,categoryName:ei(i,3)??""??"",displayName:ei(i,4)??""??""}))),headIndex:t,headName:n}}function e_(e){var t=qr(e,3,Cr,Yr()),n=qr(e,2,go,Yr()),i=qr(e,1,eo,Yr()),r=qr(e,9,eo,Yr());const s={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)s.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:r[o]??""});if((t=he(e,xh,4)?.h())&&(s.boundingBox={originX:Jn(t,1)??0,originY:Jn(t,2)??0,width:Jn(t,3)??0,height:Jn(t,4)??0,angle:0}),he(e,xh,4)?.g().length)for(const o of he(e,xh,4).g())s.keypoints.push({x:ml(o,1)??0,y:ml(o,2)??0,score:ml(o,4)??0,label:ei(o,3)??""});return s}function hc(e){const t=[];for(const n of ir(e,L1,1))t.push({x:Xe(n,1)??0,y:Xe(n,2)??0,z:Xe(n,3)??0,visibility:Xe(n,4)??0});return t}function jo(e){const t=[];for(const n of ir(e,P1,1))t.push({x:Xe(n,1)??0,y:Xe(n,2)??0,z:Xe(n,3)??0,visibility:Xe(n,4)??0});return t}function km(e){return Array.from(e,(t=>t>127?t-256:t))}function zm(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,r=0;for(let s=0;s<e.length;s++)n+=e[s]*t[s],i+=e[s]*e[s],r+=t[s]*t[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}let ol;Ze[516587230]=[0,Ye,ud,Cu,$e],Ze[518928384]=Cu;const Ew=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function n_(){if(ol===void 0)try{await WebAssembly.instantiate(Ew),ol=!0}catch{ol=!1}return ol}async function No(e,t=ZE``){const n=await n_()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var Vr=class{};function i_(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Vm(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(r=>{i(r)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function r_(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Bt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Hm(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,r]=r_(t);return!e.l||i===e.i.canvas.width&&r===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=r),[i,r]}function Gm(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let r=0;r<t.length;r++)i[r]=e.i.stringToNewUTF8(t[r]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const r of i)e.i._free(r);e.i._free(t)}function Si(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function pr(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(r,s,o)=>{s?(n(i,o),i=[]):i.push(r)}}Vr.forVisionTasks=function(e){return No("vision",e)},Vr.forTextTasks=function(e){return No("text",e)},Vr.forGenAiExperimentalTasks=function(e){return No("genai_experimental",e)},Vr.forGenAiTasks=function(e){return No("genai",e)},Vr.forAudioTasks=function(e){return No("audio",e)},Vr.isSimdSupported=function(){return n_()};async function ww(e,t,n,i){return e=await(async(r,s,o,a,l)=>{if(s&&await Vm(s),!self.ModuleFactory||o&&(await Vm(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((s=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new r(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r}),await e.o(i),e}function yh(e,t){const n=he(e.baseOptions,Nl,1)||new Nl;typeof t=="string"?(Ae(n,2,_o(t)),Ae(n,1)):t instanceof Uint8Array&&(Ae(n,1,Tf(t,!1)),Ae(n,2)),zt(e.baseOptions,0,1,n)}function Wm(e){try{const t=e.G.length;if(t===1)throw Error(e.G[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.G.map((n=>n.message)).join(", "))}finally{e.G=[]}}function bt(e,t){e.B=Math.max(e.B,t)}function uc(e,t){e.A=new vn,kn(e.A,"PassThroughCalculator"),Ce(e.A,"free_memory"),le(e.A,"free_memory_unused_out"),Le(t,"free_memory"),zn(t,e.A)}function ro(e,t){Ce(e.A,t),le(e.A,t+"_unused_out")}function fc(e){e.g.addBoolToStream(!0,"free_memory",e.B)}var vl=class{constructor(e){this.g=e,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){const n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(he(this.baseOptions,Nl,1)?.g()||he(this.baseOptions,Nl,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,r){let s=he(i.baseOptions,Fm,3);if(!s){var o=s=new Fm,a=new Pm;Yo(o,4,_l,a)}"delegate"in r&&(r.delegate==="GPU"?(r=s,o=new JE,Yo(r,2,_l,o)):(r=s,o=new Pm,Yo(r,4,_l,o))),zt(i.baseOptions,0,3,s)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),yh(this,"/model.dat"),this.m(),this.I()}));if(n.modelAssetBuffer instanceof Uint8Array)yh(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){const r=[];for(var s=0;;){const{done:o,value:a}=await i.read();if(o)break;r.push(a),s+=a.length}if(r.length===0)return new Uint8Array(0);if(r.length===1)return r[0];i=new Uint8Array(s),s=0;for(const o of r)i.set(o,s),s+=o.length;return i})(n.modelAssetBuffer).then((i=>{yh(this,i),this.m(),this.I()}))}return this.m(),this.I(),Promise.resolve()}I(){}da(){let e;if(this.g.da((t=>{e=QE(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.G.push(Error(i))})),this.g.La(),this.g.setGraph(e,t),this.A=void 0,Wm(this)}finishProcessing(){this.g.finishProcessing(),Wm(this)}close(){this.A=void 0,this.g.closeGraph()}};function tr(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}vl.prototype.close=vl.prototype.close,(function(e,t){e=e.split(".");var n,i=ts;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",vl);class Tw{constructor(t,n,i,r){this.g=t,this.h=n,this.m=i,this.l=r}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Xm(e,t,n){const i=e.g;if(n=tr(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Ym(e,t){const n=e.g,i=tr(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const r=tr(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const s=tr(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.I),n.vertexAttribPointer(e.I,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Tw(n,i,r,s)}function pd(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function md(e,t,n,i){return pd(e,t),e.h||(e.m(),e.C()),n?(e.s||(e.s=Ym(e,!0)),n=e.s):(e.v||(e.v=Ym(e,!1)),n=e.v),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function dc(e,t,n){return pd(e,t),e=tr(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function pc(e,t,n){pd(e,t),e.A||(e.A=tr(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function gd(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var _d=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=tr(e.createProgram(),"Failed to create WebGL program"),this.aa=Xm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.Z=Xm(this,this.G(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.I=e.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.aa),e.deleteShader(this.Z)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}};function Xi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Pu(e){var t=Xi(e,1);if(!t){if(t=Xi(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=so(e);var n=vd(e);if(pc(n,i,s_(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<t.length;++r,s+=4)t[r]=n[s]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function s_(e){let t=Xi(e,2);if(!t){const n=so(e);t=a_(e);const i=Pu(e),r=o_(e);n.texImage2D(n.TEXTURE_2D,0,r,e.width,e.height,0,n.RED,n.FLOAT,i),Lu(e)}return t}function so(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=tr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function o_(e){if(e=so(e),!al)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))al=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");al=e.R16F}return al}function vd(e){return e.l||(e.l=new _d),e.l}function a_(e){const t=so(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Xi(e,2);return n||(n=dc(vd(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Lu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var al,nn=class{constructor(e,t,n,i,r,s,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=r,this.width=s,this.height=o,this.j&&--qm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Xi(this,0)}ja(){return!!Xi(this,1)}P(){return!!Xi(this,2)}ia(){return(t=Xi(e=this,0))||(t=Pu(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ha(){return Pu(this)}M(){return s_(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=so(this),r=vd(this);i.activeTexture(i.TEXTURE1),n=dc(r,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const s=o_(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),pc(r,i,n),md(r,i,!1,(()=>{a_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Lu(this)})),gd(r),Lu(this)}}e.push(n)}return new nn(e,this.m,this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&so(this).deleteTexture(Xi(this,2)),qm=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.M,nn.prototype.getAsFloat32Array=nn.prototype.ha,nn.prototype.getAsUint8Array=nn.prototype.ia,nn.prototype.hasWebGLTexture=nn.prototype.P,nn.prototype.hasFloat32Array=nn.prototype.ja,nn.prototype.hasUint8Array=nn.prototype.Fa;var qm=250;function wi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function l_(e){var t=wi(e,0);if(!t){t=oo(e);const n=mc(e),i=new Uint8Array(e.width*e.height*4);pc(n,t,xl(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),gd(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function xl(e){let t=wi(e,2);if(!t){const n=oo(e);t=yl(e);const i=wi(e,1)||l_(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),zo(e)}return t}function oo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=tr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function mc(e){return e.l||(e.l=new _d),e.l}function yl(e){const t=oo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=wi(e,2);return n||(n=dc(mc(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function zo(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function jm(e){const t=oo(e);return md(mc(e),t,!0,(()=>(function(n,i){const r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();const s=r.width,o=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}var rn=class{constructor(e,t,n,i,r,s,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=r,this.width=s,this.height=o,(this.j||this.m)&&--$m===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!wi(this,0)}ka(){return!!wi(this,1)}P(){return!!wi(this,2)}Ca(){return l_(this)}Ba(){var e=wi(this,1);return e||(xl(this),yl(this),e=jm(this),zo(this),this.g.push(e),this.j=!0),e}M(){return xl(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){const i=oo(this),r=mc(this);i.activeTexture(i.TEXTURE1),n=dc(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),pc(r,i,n),md(r,i,!1,(()=>{yl(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),zo(this)})),gd(r),zo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);xl(this),yl(this),n=jm(this),zo(this)}e.push(n)}return new rn(e,this.ka(),this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&wi(this,1).close(),this.m&&oo(this).deleteTexture(wi(this,2)),$m=-1}};rn.prototype.close=rn.prototype.close,rn.prototype.clone=rn.prototype.clone,rn.prototype.getAsWebGLTexture=rn.prototype.M,rn.prototype.getAsImageBitmap=rn.prototype.Ba,rn.prototype.getAsImageData=rn.prototype.Ca,rn.prototype.hasWebGLTexture=rn.prototype.P,rn.prototype.hasImageBitmap=rn.prototype.ka,rn.prototype.hasImageData=rn.prototype.Ea;var $m=250;function vi(...e){return e.map((([t,n])=>({start:t,end:n})))}const Aw=(function(e){return class extends e{La(){this.i._registerModelResourcesGraphService()}}})((Km=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:i_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,r){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Bt(this,i||"input_audio",(s=>{Bt(this,r=r||"audio_header",(o=>{this.i._configureAudio(s,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}da(e){Si(this,"__graph_config__",(t=>{e(t)})),Bt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,r){const s=4*e.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(e,this.g/4),Bt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,r)}))}addGpuBufferToStream(e,t,n){Bt(this,t,(i=>{const[r,s]=Hm(this,e,i);this.i._addBoundTextureToStream(i,r,s,n)}))}addBoolToStream(e,t,n){Bt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Bt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Bt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Bt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Bt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Bt(this,t,(i=>{Bt(this,e,(r=>{this.i._addStringToInputStream(r,i,n)}))}))}addStringRecordToStream(e,t,n){Bt(this,t,(i=>{Gm(this,Object.keys(e),(r=>{Gm(this,Object.values(e),(s=>{this.i._addFlatHashMapToInputStream(r,s,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Bt(this,n,(r=>{Bt(this,t,(s=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,s,r,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Bt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Bt(this,t,(i=>{const r=this.i._allocateBoolVector(e.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(r,s);this.i._addBoolVectorToInputStream(r,i,n)}))}addDoubleVectorToStream(e,t,n){Bt(this,t,(i=>{const r=this.i._allocateDoubleVector(e.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(r,s);this.i._addDoubleVectorToInputStream(r,i,n)}))}addFloatVectorToStream(e,t,n){Bt(this,t,(i=>{const r=this.i._allocateFloatVector(e.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(r,s);this.i._addFloatVectorToInputStream(r,i,n)}))}addIntVectorToStream(e,t,n){Bt(this,t,(i=>{const r=this.i._allocateIntVector(e.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(r,s);this.i._addIntVectorToInputStream(r,i,n)}))}addUintVectorToStream(e,t,n){Bt(this,t,(i=>{const r=this.i._allocateUintVector(e.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(r,s);this.i._addUintVectorToInputStream(r,i,n)}))}addStringVectorToStream(e,t,n){Bt(this,t,(i=>{const r=this.i._allocateStringVector(e.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Bt(this,s,(o=>{this.i._addStringVectorEntry(r,o)}));this.i._addStringVectorToInputStream(r,i,n)}))}addBoolToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Bt(this,t,(n=>{Bt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Bt(this,n,(i=>{Bt(this,t,(r=>{const s=this.i._malloc(e.length);this.i.HEAPU8.set(e,s),this.i._addProtoToInputSidePacket(s,e.length,r,i),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(e,t){Bt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(i,r);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Bt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(i,r);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Bt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(i,r);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Bt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(i,r);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Bt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(i,r);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Bt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Bt(this,r,(s=>{this.i._addStringVectorEntry(i,s)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Si(this,e,t),Bt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){pr(this,e,t),Bt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Si(this,e,t),Bt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){pr(this,e,t),Bt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Si(this,e,t),Bt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){pr(this,e,t),Bt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Si(this,e,t),Bt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){pr(this,e,t),Bt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Si(this,e,t),Bt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){pr(this,e,t),Bt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Si(this,e,t),Bt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){pr(this,e,t),Bt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Si(this,e,t),Bt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){pr(this,e,t),Bt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Si(this,e,((i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,r)})),Bt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Km{get ea(){return this.i}qa(e,t,n){Bt(this,t,(i=>{const[r,s]=Hm(this,e,i);this.ea._addBoundTextureAsImageToStream(i,r,s,n)}))}U(e,t){Si(this,e,t),Bt(this,e,(n=>{this.ea._attachImageListener(n)}))}ca(e,t){pr(this,e,t),Bt(this,e,(n=>{this.ea._attachImageVectorListener(n)}))}}));var Km,ii=class extends Aw{};async function ae(e,t,n){return(async function(i,r,s,o){return ww(i,r,s,o)})(e,n.canvas??(i_()?void 0:document.createElement("canvas")),t,n)}function c_(e,t,n,i){if(e.T){const s=new I1;if(n?.regionOfInterest){if(!e.pa)throw Error("This task doesn't support region-of-interest.");var r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ft(s,1,(r.left+r.right)/2),Ft(s,2,(r.top+r.bottom)/2),Ft(s,4,r.right-r.left),Ft(s,3,r.bottom-r.top)}else Ft(s,1,.5),Ft(s,2,.5),Ft(s,4,1),Ft(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Ft(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[o,a]=r_(t);n=Xe(s,3)*a/o,r=Xe(s,4)*o/a,Ft(s,4,n),Ft(s,3,r)}}e.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",e.T,i)}e.g.qa(t,e.aa,i??performance.now()),e.finishProcessing()}function ri(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");c_(e,t,n,e.B+1)}function Ni(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");c_(e,t,n,i)}function ao(e,t,n,i){var r=t.data;const s=t.width,o=s*(t=t.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==o)throw Error("Unsupported channel count: "+r.length/o);return e=new nn([r],n,!1,e.g.i.canvas,e.O,s,t),i?e.clone():e}var wn=class extends vl{constructor(e,t,n,i){super(e),this.g=e,this.aa=t,this.T=n,this.pa=i,this.O=new _d}l(e,t=!0){if("runningMode"in e&&ha(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.O.close(),super.close()}};wn.prototype.close=wn.prototype.close;var Xn=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},zt(e=this.h=new cc,0,1,t=new Ne),Ft(this.h,2,.5),Ft(this.h,3,.3)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Ft(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Ft(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}D(e,t){return this.j={detections:[]},ri(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Ni(this,e,n,t),this.j}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect_in"),de(e,"detections");const t=new On;mi(t,uw,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect_in"),le(n,"DETECTIONS:detections"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=R1(s),this.j.detections.push(e_(i));bt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Xn.prototype.detectForVideo=Xn.prototype.F,Xn.prototype.detect=Xn.prototype.D,Xn.prototype.setOptions=Xn.prototype.o,Xn.createFromModelPath=async function(e,t){return ae(Xn,e,{baseOptions:{modelAssetPath:t}})},Xn.createFromModelBuffer=function(e,t){return ae(Xn,e,{baseOptions:{modelAssetBuffer:t}})},Xn.createFromOptions=function(e,t){return ae(Xn,e,t)};var xd=vi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),yd=vi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Sd=vi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),h_=vi([474,475],[475,476],[476,477],[477,474]),Md=vi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),bd=vi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),u_=vi([469,470],[470,471],[471,472],[472,469]),Ed=vi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),f_=[...xd,...yd,...Sd,...Md,...bd,...Ed],d_=vi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Zm(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var He=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,zt(e=this.h=new O1,0,1,t=new Ne),this.v=new F1,zt(this.h,0,3,this.v),this.s=new cc,zt(this.h,0,2,this.s),Ii(this.s,4,1),Ft(this.s,2,.5),Ft(this.v,2,.5),Ft(this.h,4,.5)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return"numFaces"in e&&Ii(this.s,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Ft(this.s,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Ft(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Ft(this.v,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}D(e,t){return Zm(this),ri(this,e,t),this.j}F(e,t,n){return Zm(this),Ni(this,e,n,t),this.j}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect"),de(e,"face_landmarks");const t=new On;mi(t,dw,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),le(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,r)=>{for(const s of i)i=Sa(s),this.j.faceLandmarks.push(hc(i));bt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{bt(this,i)})),this.outputFaceBlendshapes&&(de(e,"blendshapes"),le(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,r)=>{if(this.outputFaceBlendshapes)for(const s of i)i=lc(s),this.j.faceBlendshapes.push(dd(i.g()??[]));bt(this,r)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{bt(this,i)}))),this.outputFacialTransformationMatrixes&&(de(e,"face_geometry"),le(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,r)=>{if(this.outputFacialTransformationMatrixes)for(const s of i)(i=he(fw(s),iw,2))&&this.j.facialTransformationMatrixes.push({rows:Jn(i,1)??0??0,columns:Jn(i,2)??0??0,data:qr(i,3,Cr,Yr()).slice()??[]});bt(this,r)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{bt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};He.prototype.detectForVideo=He.prototype.F,He.prototype.detect=He.prototype.D,He.prototype.setOptions=He.prototype.o,He.createFromModelPath=function(e,t){return ae(He,e,{baseOptions:{modelAssetPath:t}})},He.createFromModelBuffer=function(e,t){return ae(He,e,{baseOptions:{modelAssetBuffer:t}})},He.createFromOptions=function(e,t){return ae(He,e,t)},He.FACE_LANDMARKS_LIPS=xd,He.FACE_LANDMARKS_LEFT_EYE=yd,He.FACE_LANDMARKS_LEFT_EYEBROW=Sd,He.FACE_LANDMARKS_LEFT_IRIS=h_,He.FACE_LANDMARKS_RIGHT_EYE=Md,He.FACE_LANDMARKS_RIGHT_EYEBROW=bd,He.FACE_LANDMARKS_RIGHT_IRIS=u_,He.FACE_LANDMARKS_FACE_OVAL=Ed,He.FACE_LANDMARKS_CONTOURS=f_,He.FACE_LANDMARKS_TESSELATION=d_;var Mi=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),zt(e=this.j=new k1,0,1,t=new Ne)}get baseOptions(){return he(this.j,Ne,1)}set baseOptions(e){zt(this.j,0,1,e)}o(e){return super.l(e)}Oa(e,t,n){const i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,ri(this,e,i??{}),!this.h)return this.s}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect"),de(e,"stylized_image");const t=new On;mi(t,pw,this.j);const n=new vn;kn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),le(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),zn(e,n),this.g.U("stylized_image",((i,r)=>{var s=!this.h,o=i.data,a=i.width;const l=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*l){const c=new Uint8ClampedArray(4*l);for(let h=0;h<l;++h)c[4*h]=o[3*h],c[4*h+1]=o[3*h+1],c[4*h+2]=o[3*h+2],c[4*h+3]=255;o=new ImageData(c,a,i)}else{if(o.length!==4*l)throw Error("Unsupported channel count: "+o.length/l);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new rn([o],!1,!1,this.g.i.canvas,this.O,a,i),this.s=s=s?a.clone():a,this.h&&this.h(s),bt(this,r)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Mi.prototype.stylize=Mi.prototype.Oa,Mi.prototype.setOptions=Mi.prototype.o,Mi.createFromModelPath=function(e,t){return ae(Mi,e,{baseOptions:{modelAssetPath:t}})},Mi.createFromModelBuffer=function(e,t){return ae(Mi,e,{baseOptions:{modelAssetBuffer:t}})},Mi.createFromOptions=function(e,t){return ae(Mi,e,t)};var wd=vi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Jm(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Qm(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function t0(e,t=!0){const n=[];for(const r of e){var i=lc(r);e=[];for(const s of i.g())i=t&&Jn(s,1)!=null?Jn(s,1)??0:-1,e.push({score:Xe(s,2)??0,index:i,categoryName:ei(s,3)??""??"",displayName:ei(s,4)??""??""});n.push(e)}return n}var Ln=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],zt(e=this.j=new H1,0,1,t=new Ne),this.s=new cd,zt(this.j,0,2,this.s),this.C=new ld,zt(this.s,0,3,this.C),this.v=new V1,zt(this.s,0,2,this.v),this.h=new mw,zt(this.j,0,3,this.h),Ft(this.v,2,.5),Ft(this.s,4,.5),Ft(this.C,2,.5)}get baseOptions(){return he(this.j,Ne,1)}set baseOptions(e){zt(this.j,0,1,e)}o(e){if(Ii(this.v,3,e.numHands??1),"minHandDetectionConfidence"in e&&Ft(this.v,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Ft(this.s,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Ft(this.C,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new As,n=t,i=Ru(e.cannedGesturesClassifierOptions,he(this.h,As,3)?.h());zt(n,0,2,i),zt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&he(this.h,As,3)?.g();return e.customGesturesClassifierOptions?(zt(n=t=new As,0,2,i=Ru(e.customGesturesClassifierOptions,he(this.h,As,4)?.h())),zt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&he(this.h,As,4)?.g(),this.l(e)}Ja(e,t){return Jm(this),ri(this,e,t),Qm(this)}Ka(e,t,n){return Jm(this),Ni(this,e,n,t),Qm(this)}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect"),de(e,"hand_gestures"),de(e,"hand_landmarks"),de(e,"world_hand_landmarks"),de(e,"handedness");const t=new On;mi(t,gw,this.j);const n=new vn;kn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),le(n,"HAND_GESTURES:hand_gestures"),le(n,"LANDMARKS:hand_landmarks"),le(n,"WORLD_LANDMARKS:world_hand_landmarks"),le(n,"HANDEDNESS:handedness"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i){i=Sa(s);const o=[];for(const a of ir(i,L1,1))o.push({x:Xe(a,1)??0,y:Xe(a,2)??0,z:Xe(a,3)??0,visibility:Xe(a,4)??0});this.landmarks.push(o)}bt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i){i=Gs(s);const o=[];for(const a of ir(i,P1,1))o.push({x:Xe(a,1)??0,y:Xe(a,2)??0,z:Xe(a,3)??0,visibility:Xe(a,4)??0});this.worldLandmarks.push(o)}bt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,r)=>{this.gestures.push(...t0(i,!1)),bt(this,r)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{this.handedness.push(...t0(i)),bt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function e0(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Ln.prototype.recognizeForVideo=Ln.prototype.Ka,Ln.prototype.recognize=Ln.prototype.Ja,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(e,t){return ae(Ln,e,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(e,t){return ae(Ln,e,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(e,t){return ae(Ln,e,t)},Ln.HAND_CONNECTIONS=wd;var bn=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],zt(e=this.h=new cd,0,1,t=new Ne),this.s=new ld,zt(this.h,0,3,this.s),this.j=new V1,zt(this.h,0,2,this.j),Ii(this.j,3,1),Ft(this.j,2,.5),Ft(this.s,2,.5),Ft(this.h,4,.5)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return"numHands"in e&&Ii(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Ft(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Ft(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Ft(this.s,2,e.minHandPresenceConfidence??.5),this.l(e)}D(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ri(this,e,t),e0(this)}F(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ni(this,e,n,t),e0(this)}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect"),de(e,"hand_landmarks"),de(e,"world_hand_landmarks"),de(e,"handedness");const t=new On;mi(t,_w,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),le(n,"LANDMARKS:hand_landmarks"),le(n,"WORLD_LANDMARKS:world_hand_landmarks"),le(n,"HANDEDNESS:handedness"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i)i=Sa(s),this.landmarks.push(hc(i));bt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i)i=Gs(s),this.worldLandmarks.push(jo(i));bt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{bt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{var s=this.handedness,o=s.push;const a=[];for(const l of i){i=lc(l);const c=[];for(const h of i.g())c.push({score:Xe(h,2)??0,index:Jn(h,1)??0??-1,categoryName:ei(h,3)??""??"",displayName:ei(h,4)??""??""});a.push(c)}o.call(s,...a),bt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};bn.prototype.detectForVideo=bn.prototype.F,bn.prototype.detect=bn.prototype.D,bn.prototype.setOptions=bn.prototype.o,bn.createFromModelPath=function(e,t){return ae(bn,e,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(e,t){return ae(bn,e,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(e,t){return ae(bn,e,t)},bn.HAND_CONNECTIONS=wd;var p_=vi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function n0(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function i0(e){try{if(!e.C)return e.h;e.C(e.h)}finally{fc(e)}}function ll(e,t){e=Sa(e),t.push(hc(e))}var Ie=class extends wn{constructor(e,t){super(new ii(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,zt(e=this.j=new q1,0,1,t=new Ne),this.J=new ld,zt(this.j,0,2,this.J),this.Z=new vw,zt(this.j,0,3,this.Z),this.s=new cc,zt(this.j,0,4,this.s),this.H=new F1,zt(this.j,0,5,this.H),this.v=new X1,zt(this.j,0,6,this.v),this.K=new Y1,zt(this.j,0,7,this.K),Ft(this.s,2,.5),Ft(this.s,3,.3),Ft(this.H,2,.5),Ft(this.v,2,.5),Ft(this.v,3,.3),Ft(this.K,2,.5),Ft(this.J,2,.5)}get baseOptions(){return he(this.j,Ne,1)}set baseOptions(e){zt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Ft(this.s,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Ft(this.s,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Ft(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Ft(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Ft(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Ft(this.K,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Ft(this.J,2,e.minHandLandmarksConfidence??.5),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:n,n0(this),ri(this,e,i),i0(this)}F(e,t,n,i){const r=typeof n!="function"?n:{};return this.C=typeof n=="function"?n:i,n0(this),Ni(this,e,r,t),i0(this)}m(){var e=new Tn;Le(e,"input_frames_image"),de(e,"pose_landmarks"),de(e,"pose_world_landmarks"),de(e,"face_landmarks"),de(e,"left_hand_landmarks"),de(e,"left_hand_world_landmarks"),de(e,"right_hand_landmarks"),de(e,"right_hand_world_landmarks");const t=new On,n=new Tm;bu(n,1,_o("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(r,s){if(s!=null)if(Array.isArray(s))Ae(r,2,Vg(s));else{if(!(typeof s=="string"||s instanceof Ji||_a(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");bu(r,2,Tf(s,!1),es())}})(n,this.j.g());const i=new vn;kn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Il(i,8,Tm,n),Ce(i,"IMAGE:input_frames_image"),le(i,"POSE_LANDMARKS:pose_landmarks"),le(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),le(i,"FACE_LANDMARKS:face_landmarks"),le(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),le(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),le(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),le(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),zn(e,i),uc(this,e),this.g.attachProtoListener("pose_landmarks",((r,s)=>{ll(r,this.h.poseLandmarks),bt(this,s)})),this.g.attachEmptyPacketListener("pose_landmarks",(r=>{bt(this,r)})),this.g.attachProtoListener("pose_world_landmarks",((r,s)=>{var o=this.h.poseWorldLandmarks;r=Gs(r),o.push(jo(r)),bt(this,s)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(r=>{bt(this,r)})),this.outputPoseSegmentationMasks&&(le(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),ro(this,"pose_segmentation_mask"),this.g.U("pose_segmentation_mask",((r,s)=>{this.h.poseSegmentationMasks=[ao(this,r,!0,!this.C)],bt(this,s)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(r=>{this.h.poseSegmentationMasks=[],bt(this,r)}))),this.g.attachProtoListener("face_landmarks",((r,s)=>{ll(r,this.h.faceLandmarks),bt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{bt(this,r)})),this.outputFaceBlendshapes&&(de(e,"extra_blendshapes"),le(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((r,s)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(r=lc(r),o.push(dd(r.g()??[]))),bt(this,s)})),this.g.attachEmptyPacketListener("extra_blendshapes",(r=>{bt(this,r)}))),this.g.attachProtoListener("left_hand_landmarks",((r,s)=>{ll(r,this.h.leftHandLandmarks),bt(this,s)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(r=>{bt(this,r)})),this.g.attachProtoListener("left_hand_world_landmarks",((r,s)=>{var o=this.h.leftHandWorldLandmarks;r=Gs(r),o.push(jo(r)),bt(this,s)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(r=>{bt(this,r)})),this.g.attachProtoListener("right_hand_landmarks",((r,s)=>{ll(r,this.h.rightHandLandmarks),bt(this,s)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(r=>{bt(this,r)})),this.g.attachProtoListener("right_hand_world_landmarks",((r,s)=>{var o=this.h.rightHandWorldLandmarks;r=Gs(r),o.push(jo(r)),bt(this,s)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(r=>{bt(this,r)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ie.prototype.detectForVideo=Ie.prototype.F,Ie.prototype.detect=Ie.prototype.D,Ie.prototype.setOptions=Ie.prototype.o,Ie.createFromModelPath=function(e,t){return ae(Ie,e,{baseOptions:{modelAssetPath:t}})},Ie.createFromModelBuffer=function(e,t){return ae(Ie,e,{baseOptions:{modelAssetBuffer:t}})},Ie.createFromOptions=function(e,t){return ae(Ie,e,t)},Ie.HAND_CONNECTIONS=wd,Ie.POSE_CONNECTIONS=p_,Ie.FACE_LANDMARKS_LIPS=xd,Ie.FACE_LANDMARKS_LEFT_EYE=yd,Ie.FACE_LANDMARKS_LEFT_EYEBROW=Sd,Ie.FACE_LANDMARKS_LEFT_IRIS=h_,Ie.FACE_LANDMARKS_RIGHT_EYE=Md,Ie.FACE_LANDMARKS_RIGHT_EYEBROW=bd,Ie.FACE_LANDMARKS_RIGHT_IRIS=u_,Ie.FACE_LANDMARKS_FACE_OVAL=Ed,Ie.FACE_LANDMARKS_CONTOURS=f_,Ie.FACE_LANDMARKS_TESSELATION=d_;var Yn=class extends wn{constructor(e,t){super(new ii(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},zt(e=this.h=new j1,0,1,t=new Ne)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return zt(this.h,0,2,Ru(e,he(this.h,sd,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},ri(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Ni(this,e,n,t),this.j}m(){var e=new Tn;Le(e,"input_image"),Le(e,"norm_rect"),de(e,"classifications");const t=new On;mi(t,xw,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ce(n,"IMAGE:input_image"),Ce(n,"NORM_RECT:norm_rect"),le(n,"CLASSIFICATIONS:classifications"),n.o(t),zn(e,n),this.g.attachProtoListener("classifications",((i,r)=>{this.j=(function(s){const o={classifications:ir(s,sw,1).map((a=>dd(he(a,A1,4)?.g()??[],Jn(a,2)??0,ei(a,3)??"")))};return Ll(no(s,2))!=null&&(o.timestampMs=Ll(no(s,2))??0),o})(ow(i)),bt(this,r)})),this.g.attachEmptyPacketListener("classifications",(i=>{bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Yn.prototype.classifyForVideo=Yn.prototype.ta,Yn.prototype.classify=Yn.prototype.sa,Yn.prototype.setOptions=Yn.prototype.o,Yn.createFromModelPath=function(e,t){return ae(Yn,e,{baseOptions:{modelAssetPath:t}})},Yn.createFromModelBuffer=function(e,t){return ae(Yn,e,{baseOptions:{modelAssetBuffer:t}})},Yn.createFromOptions=function(e,t){return ae(Yn,e,t)};var In=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),this.h=new $1,this.embeddings={embeddings:[]},zt(e=this.h,0,1,t=new Ne)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){var t=this.h,n=he(this.h,Nm,2);return n=n?n.clone():new Nm,e.l2Normalize!==void 0?ha(n,1,e.l2Normalize):"l2Normalize"in e&&Ae(n,1),e.quantize!==void 0?ha(n,2,e.quantize):"quantize"in e&&Ae(n,2),zt(t,0,2,n),this.l(e)}za(e,t){return ri(this,e,t),this.embeddings}Aa(e,t,n){return Ni(this,e,n,t),this.embeddings}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect"),de(e,"embeddings_out");const t=new On;mi(t,yw,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),le(n,"EMBEDDINGS:embeddings_out"),n.o(t),zn(e,n),this.g.attachProtoListener("embeddings_out",((i,r)=>{i=cw(i),this.embeddings=(function(s){return{embeddings:ir(s,lw,1).map((o=>{const a={headIndex:Jn(o,3)??0??-1,headName:ei(o,4)??""??""};if(Yg(o,Um,mh(o,1))!==void 0)o=qr(o=he(o,Um,mh(o,1)),1,Cr,Yr()),a.floatEmbedding=o.slice();else{const l=new Uint8Array(0);a.quantizedEmbedding=he(o,aw,mh(o,2))?.oa()?.h()??l}return a})),timestampMs:Ll(no(s,2))??0}})(i),bt(this,r)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};In.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=zm(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=zm(km(e.quantizedEmbedding),km(t.quantizedEmbedding))}return e},In.prototype.embedForVideo=In.prototype.Aa,In.prototype.embed=In.prototype.za,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(e,t){return ae(In,e,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(e,t){return ae(In,e,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(e,t){return ae(In,e,t)};var Iu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function r0(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function s0(e){try{const t=new Iu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{fc(e)}}Iu.prototype.close=Iu.prototype.close;var Mn=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new fd,this.v=new K1,zt(this.h,0,3,this.v),zt(e=this.h,0,1,t=new Ne)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Ae(this.h,2,_o(e.displayNamesLocale)):"displayNamesLocale"in e&&Ae(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}I(){(function(e){const t=ir(e.da(),vn,1).filter((n=>(ei(n,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.s=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(he(t[0],On,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.s[Number(i)]=ei(n,1)??""}))})(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,r0(this),ri(this,e,i),s0(this)}Ma(e,t,n,i){const r=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,r0(this),Ni(this,e,r,t),s0(this)}Da(){return this.s}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect");const t=new On;mi(t,J1,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),n.o(t),zn(e,n),uc(this,e),this.outputConfidenceMasks&&(de(e,"confidence_masks"),le(n,"CONFIDENCE_MASKS:confidence_masks"),ro(this,"confidence_masks"),this.g.ca("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>ao(this,s,!0,!this.j))),bt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],bt(this,i)}))),this.outputCategoryMask&&(de(e,"category_mask"),le(n,"CATEGORY_MASK:category_mask"),ro(this,"category_mask"),this.g.U("category_mask",((i,r)=>{this.categoryMask=ao(this,i,!1,!this.j),bt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,bt(this,i)}))),de(e,"quality_scores"),le(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,bt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Mn.prototype.getLabels=Mn.prototype.Da,Mn.prototype.segmentForVideo=Mn.prototype.Ma,Mn.prototype.segment=Mn.prototype.segment,Mn.prototype.setOptions=Mn.prototype.o,Mn.createFromModelPath=function(e,t){return ae(Mn,e,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(e,t){return ae(Mn,e,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(e,t){return ae(Mn,e,t)};var Du=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Du.prototype.close=Du.prototype.close;var Cw=class extends Lt{constructor(e){super(e)}},Cs=[0,We,-2],Fl=[0,Wi,-3,De,Wi,-1],o0=[0,Fl],a0=[0,Fl,We,-1],Sh=class extends Lt{constructor(e){super(e)}},l0=[0,Wi,-1,De],Rw=class extends Lt{constructor(e){super(e)}},c0=class extends Lt{constructor(e){super(e)}},Uu=[1,2,3,4,5,6,7,8,9,10,14,15],m_=class extends Lt{constructor(e){super(e)}};m_.prototype.g=ac([0,Je,[0,Uu,ve,Fl,ve,[0,Fl,Cs],ve,o0,ve,[0,o0,Cs],ve,l0,ve,[0,Wi,-3,De,ni],ve,[0,Wi,-3,De],ve,[0,me,Wi,-2,De,We,De,-1,2,Wi,Cs],ve,a0,ve,[0,a0,Cs],Wi,Cs,me,ve,[0,Wi,-3,De,Cs,-1],ve,[0,Je,l0]],me,[0,me,We,-1,De]]);var bi=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new fd,this.s=new K1,zt(this.h,0,3,this.s),zt(e=this.h,0,1,t=new Ne)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const r=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.B+1,i=new m_;const s=new c0;var o=new Cw;if(Ii(o,1,255),zt(s,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new Sh;ha(a,3,!0),Ft(a,1,t.keypoint.x),Ft(a,2,t.keypoint.y),Yo(s,5,Uu,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new Rw,t.scribble))ha(t=new Sh,3,!0),Ft(t,1,a.x),Ft(t,2,a.y),Il(o,1,Sh,t);Yo(s,15,Uu,o)}Il(i,1,c0,s),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),ri(this,e,r);t:{try{const c=new Du(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var l=c;break t}this.j(c)}finally{fc(this)}l=void 0}return l}m(){var e=new Tn;Le(e,"image_in"),Le(e,"roi_in"),Le(e,"norm_rect_in");const t=new On;mi(t,J1,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"ROI:roi_in"),Ce(n,"NORM_RECT:norm_rect_in"),n.o(t),zn(e,n),uc(this,e),this.outputConfidenceMasks&&(de(e,"confidence_masks"),le(n,"CONFIDENCE_MASKS:confidence_masks"),ro(this,"confidence_masks"),this.g.ca("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>ao(this,s,!0,!this.j))),bt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],bt(this,i)}))),this.outputCategoryMask&&(de(e,"category_mask"),le(n,"CATEGORY_MASK:category_mask"),ro(this,"category_mask"),this.g.U("category_mask",((i,r)=>{this.categoryMask=ao(this,i,!1,!this.j),bt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,bt(this,i)}))),de(e,"quality_scores"),le(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,bt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};bi.prototype.segment=bi.prototype.segment,bi.prototype.setOptions=bi.prototype.o,bi.createFromModelPath=function(e,t){return ae(bi,e,{baseOptions:{modelAssetPath:t}})},bi.createFromModelBuffer=function(e,t){return ae(bi,e,{baseOptions:{modelAssetBuffer:t}})},bi.createFromOptions=function(e,t){return ae(bi,e,t)};var qn=class extends wn{constructor(e,t){super(new ii(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},zt(e=this.h=new Q1,0,1,t=new Ne)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Ae(this.h,2,_o(e.displayNamesLocale)):"displayNamesLocale"in e&&Ae(this.h,2),e.maxResults!==void 0?Ii(this.h,3,e.maxResults):"maxResults"in e&&Ae(this.h,3),e.scoreThreshold!==void 0?Ft(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Ae(this.h,4),e.categoryAllowlist!==void 0?Dl(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Ae(this.h,5),e.categoryDenylist!==void 0?Dl(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Ae(this.h,6),this.l(e)}D(e,t){return this.j={detections:[]},ri(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Ni(this,e,n,t),this.j}m(){var e=new Tn;Le(e,"input_frame_gpu"),Le(e,"norm_rect"),de(e,"detections");const t=new On;mi(t,Mw,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ce(n,"IMAGE:input_frame_gpu"),Ce(n,"NORM_RECT:norm_rect"),le(n,"DETECTIONS:detections"),n.o(t),zn(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=R1(s),this.j.detections.push(e_(i));bt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};qn.prototype.detectForVideo=qn.prototype.F,qn.prototype.detect=qn.prototype.D,qn.prototype.setOptions=qn.prototype.o,qn.createFromModelPath=async function(e,t){return ae(qn,e,{baseOptions:{modelAssetPath:t}})},qn.createFromModelBuffer=function(e,t){return ae(qn,e,{baseOptions:{modelAssetBuffer:t}})},qn.createFromOptions=function(e,t){return ae(qn,e,t)};var Nu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function h0(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function u0(e){try{const t=new Nu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.s)return t;e.s(t)}finally{fc(e)}}Nu.prototype.close=Nu.prototype.close;var Dn=class extends wn{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,zt(e=this.h=new t_,0,1,t=new Ne),this.v=new Y1,zt(this.h,0,3,this.v),this.j=new X1,zt(this.h,0,2,this.j),Ii(this.j,4,1),Ft(this.j,2,.5),Ft(this.v,2,.5),Ft(this.h,4,.5)}get baseOptions(){return he(this.h,Ne,1)}set baseOptions(e){zt(this.h,0,1,e)}o(e){return"numPoses"in e&&Ii(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Ft(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Ft(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Ft(this.v,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:n,h0(this),ri(this,e,i),u0(this)}F(e,t,n,i){const r=typeof n!="function"?n:{};return this.s=typeof n=="function"?n:i,h0(this),Ni(this,e,r,t),u0(this)}m(){var e=new Tn;Le(e,"image_in"),Le(e,"norm_rect"),de(e,"normalized_landmarks"),de(e,"world_landmarks"),de(e,"segmentation_masks");const t=new On;mi(t,bw,this.h);const n=new vn;kn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),le(n,"NORM_LANDMARKS:normalized_landmarks"),le(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),zn(e,n),uc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,r)=>{this.landmarks=[];for(const s of i)i=Sa(s),this.landmarks.push(hc(i));bt(this,r)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],bt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,r)=>{this.worldLandmarks=[];for(const s of i)i=Gs(s),this.worldLandmarks.push(jo(i));bt(this,r)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],bt(this,i)})),this.outputSegmentationMasks&&(le(n,"SEGMENTATION_MASK:segmentation_masks"),ro(this,"segmentation_masks"),this.g.ca("segmentation_masks",((i,r)=>{this.segmentationMasks=i.map((s=>ao(this,s,!0,!this.s))),bt(this,r)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],bt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Dn.prototype.detectForVideo=Dn.prototype.F,Dn.prototype.detect=Dn.prototype.D,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(e,t){return ae(Dn,e,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(e,t){return ae(Dn,e,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(e,t){return ae(Dn,e,t)},Dn.POSE_CONNECTIONS=p_;const g_=Object.freeze({rotateSensitivity:6,zoomRate:1.3,deadZoneX:.001,deadZoneY:6e-4,cursorSmoothing:.93,pointerJumpThreshold:.24,homeBand:.012,resetTravel:.02,resetRearm:.16,gestureRest:.2,poseDwell:.16,horizontalTiltEnter:.4,horizontalTiltExit:.55,fingerOpen:1.15,fingerFold:.95,okPinchEnter:.22,okIndexMax:1.2,okOtherFingerEnter:1.15,okHold:.18,waveAmplitude:.035,waveReversals:1,waveWindow:1.4,motionWindow:.18,motionTravelX:.022,motionTravelY:.01}),Pw=[[6,8],[10,12],[14,16],[18,20]];function Yi(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function Sr(e){return e&&Number.isFinite(e.x)&&Number.isFinite(e.y)}function f0(e){return{hasHand:!1,mode:"idle",rotate:0,pan:0,zoom:1,openness:0,pointerActive:!1,resetting:!1,paused:!1,oneFinger:!1,twoFinger:!1,ok:!1,okTriggered:!1,okHeld:0,waveTriggered:!1,hadHand:e}}function Lw(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0];if(!Sr(t))return null;let n=0,i=0;for(const[r,s]of Pw){const o=e[r],a=e[s];if(!Sr(o)||!Sr(a))return null;const l=Yi(t,o);l<1e-4||(n+=Yi(t,a)/l,i+=1)}return i===0?null:n/i}function Iw(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0],n=e[6],i=e[8];if(!Sr(t)||!Sr(n)||!Sr(i))return null;const r=Yi(t,n);return r<1e-4?null:Yi(t,i)/r}function Dw(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0],n=e[9];if(!Sr(t)||!Sr(n))return null;const i=Math.abs(n.x-t.x),r=Math.abs(n.y-t.y);return i+r<1e-5?null:r/Math.max(i,1e-5)}class Uw{constructor(t={}){this.options={...g_,...t},this.reset()}reset(){this.tracking=!1,this.cursorX=0,this.cursorY=0,this.lastX=0,this.lastY=0,this.okHoldSeconds=0,this.okLatched=!1,this.pointerAxis=null,this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1,this.handHorizontal=!1,this.stillSeconds=0,this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,this.motionClock=0,this.motionHistory=[],this.intentX=!1,this.intentY=!1,this.zoomStillSeconds=0,this.zoomPoseType=0,this.sourceType=0}update(t,n=1/30){if(!Array.isArray(t)||t.length<21){const vt=this.tracking;return this.reset(),f0(vt)}const i=Lw(t),r=Iw(t);if(i===null||r===null){const vt=this.tracking;return this.reset(),f0(vt)}const s=Math.max(1/240,Math.min(.12,n));this.motionClock+=s;const o=t[0],a=Yi(o,t[9]),l=a>1e-4?Yi(t[4],t[8])/a:1/0,c=[[10,12],[14,16],[18,20]].map(([vt,Zt])=>Yi(o,t[vt])>1e-4?Yi(o,t[Zt])/Yi(o,t[vt]):0),h=c.filter(vt=>vt>this.options.okOtherFingerEnter).length,u=l<this.options.okPinchEnter&&r<this.options.okIndexMax&&h>=2;this.okHoldSeconds=u?this.okHoldSeconds+s:0,u||(this.okLatched=!1);const f=u&&this.okHoldSeconds>=this.options.okHold&&!this.okLatched;f&&(this.okLatched=!0);const d=r>this.options.fingerOpen,g=c[0]>this.options.fingerOpen,_=c[0]<this.options.fingerFold,m=c[1]<this.options.fingerFold,p=c[2]<this.options.fingerFold,w=d&&_&&m&&p,b=d&&g&&m&&p,y=r<this.options.fingerFold&&_&&m&&p,L=w?1:y?2:0,R=w?1:b?2:0,P=Dw(t);P!==null&&(this.handHorizontal=this.handHorizontal?P<this.options.horizontalTiltExit:P<this.options.horizontalTiltEnter);const N=t[8],M=1-N.x,S=1-(N.x+t[12].x)/2,I=[o,t[5],t[9],t[13],t[17]],V=I.reduce((vt,Zt)=>vt+Zt.x,0)/I.length,W=w?M:b?S:1-V,K=(t[8].y+t[12].y+t[16].y+t[20].y)/4-o.y,B=this._updateWave(S,b&&!u,s);if(!this.tracking)return this.tracking=!0,this.cursorX=W,this.cursorY=K,this.lastX=W,this.lastY=K,this.motionHistory=[{t:this.motionClock,x:W,y:K}],this.zoomPoseType=L,this.sourceType=R,this._result({mode:u?"ok":"idle",openness:i,okNow:u,okTriggered:f,oneFinger:w,twoFinger:b,waveTriggered:B});R!==this.sourceType&&(this.cursorX=W,this.cursorY=K,this.lastX=W,this.lastY=K,this.pointerAxis=null,this._clearRotationSegment(),this.motionHistory=[{t:this.motionClock,x:W,y:K}]);const X=this.options.cursorSmoothing;this.cursorX+=(W-this.cursorX)*X,this.cursorY+=(K-this.cursorY)*X;const j=this.cursorX-this.lastX,z=this.cursorY-this.lastY,it=Math.abs(j)>this.options.deadZoneX,st=Math.abs(z)>this.options.deadZoneY,ft=it||st,Et=Math.abs(j)>this.options.pointerJumpThreshold||Math.abs(z)>this.options.pointerJumpThreshold;this.motionHistory.push({t:this.motionClock,x:this.cursorX,y:this.cursorY});const Tt=this.motionClock-this.options.motionWindow;for(;this.motionHistory.length>1&&this.motionHistory[0].t<Tt;)this.motionHistory.shift();const Kt=this.motionHistory[0];this.intentX=Math.abs(this.cursorX-Kt.x)>=this.options.motionTravelX,this.intentY=Math.abs(this.cursorY-Kt.y)>=this.options.motionTravelY;let Yt="idle",Z=0,et=0,xt=1;const Rt=this.intentX||this.intentY;if(this.handHorizontal||u)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(Et)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(ft){if(this.stillSeconds=0,this.pointerAxis===null){const Zt=this.intentX&&it,Vt=this.intentY&&st;if(Zt||Vt){const T=Math.abs(this.cursorX-Kt.x),Y=Math.abs(this.cursorY-Kt.y);Zt&&!Vt?this.pointerAxis="x":Vt&&!Zt?this.pointerAxis="y":this.pointerAxis=T/this.options.motionTravelX>=Y/this.options.motionTravelY?"x":"y",this.pointerAxis==="y"&&this._clearRotationSegment()}}this.pointerAxis==="x"?it&&(Yt="rotate",Z=this._rotateFromHorizontal()):this.pointerAxis==="y"&&st&&(et=z-Math.sign(z)*this.options.deadZoneY,Yt="pan"),(this.pointerAxis==="x"?this.intentX:this.pointerAxis==="y"&&this.intentY)||(Yt="idle",Z=0,et=0)}else this.stillSeconds+=s,this.rotateReturning&&this.stillSeconds>=this.options.resetRearm&&(this._clearRotationSegment(),this.pointerAxis=null),this.stillSeconds>=this.options.gestureRest&&(this.pointerAxis=null);return L===0||L!==this.zoomPoseType||this.handHorizontal||u||Et||Rt?this.zoomStillSeconds=0:(this.zoomStillSeconds+=s,this.zoomStillSeconds>=this.options.poseDwell&&(L===1?(xt=Math.exp(this.options.zoomRate*s),Yt="zoom-in"):(xt=Math.exp(-this.options.zoomRate*s),Yt="zoom-out"))),this.zoomPoseType=L,this.sourceType=R,this.lastX=this.cursorX,this.lastY=this.cursorY,u&&(Yt="ok",Z=0,et=0,xt=1,this._resetMotion(),this.stillSeconds=0,this.zoomStillSeconds=0),this._result({mode:Yt,rotate:Z,pan:et,zoom:xt,openness:i,okNow:u,okTriggered:f,oneFinger:w,twoFinger:b,waveTriggered:B})}_updateWave(t,n,i){if(!n)return this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,!1;this.waveDirection!==0&&(this.waveElapsed+=i,this.waveElapsed>this.options.waveWindow&&(this.waveDirection=0,this.waveExtreme=t,this.waveReversals=0,this.waveElapsed=0)),this.waveExtreme===null&&(this.waveExtreme=t),this.waveDirection===0?(this.waveElapsed=0,t-this.waveExtreme>=this.options.waveAmplitude?(this.waveDirection=1,this.waveExtreme=t):this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t)):this.waveDirection===1?t>this.waveExtreme?this.waveExtreme=t:this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t,this.waveReversals+=1):t<this.waveExtreme?this.waveExtreme=t:t-this.waveExtreme>=this.options.waveAmplitude&&(this.waveDirection=1,this.waveExtreme=t,this.waveReversals+=1);const r=this.waveReversals>=this.options.waveReversals&&!this.waveLatched;return r&&(this.waveLatched=!0),this.waveTriggered=r,r}_rotateFromHorizontal(){if(this.rotateReturning)return this.lastSwipeOffset=this.swipeHomeX===null?0:this.cursorX-this.swipeHomeX,0;this.swipeHomeX===null&&(this.swipeHomeX=this.lastX,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0);const t=this.cursorX-this.swipeHomeX;let n=0;if(this.swipeDirection===0)Math.abs(t)>this.options.homeBand&&(this.swipeDirection=Math.sign(t),this.swipeExtreme=Math.abs(t),n=t*this.options.rotateSensitivity);else{const i=t*this.swipeDirection;i>this.swipeExtreme?(n=(i-this.swipeExtreme)*this.options.rotateSensitivity*this.swipeDirection,this.swipeExtreme=i):(this.swipeExtreme-i>=this.options.resetTravel||Math.abs(t)<=this.options.homeBand)&&(this.rotateReturning=!0)}return this.lastSwipeOffset=t,n}_clearRotationSegment(){this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1}_resetMotion(){this.pointerAxis=null,this._clearRotationSegment()}_result({mode:t,rotate:n=0,pan:i=0,zoom:r=1,openness:s,okNow:o,okTriggered:a,oneFinger:l,twoFinger:c,waveTriggered:h=!1}){return{hasHand:!0,mode:t,rotate:n,pan:i,zoom:r,openness:s,pointerActive:!0,resetting:this.rotateReturning,paused:this.handHorizontal&&t==="idle",oneFinger:!!l,twoFinger:!!c,ok:o,okTriggered:a,okHeld:this.okHoldSeconds,waveTriggered:!!h,hadHand:!1}}}function Nw(e){const t=Array.isArray(e?.landmarks)?e.landmarks:[],n=Array.isArray(e?.handedness)?e.handedness:Array.isArray(e?.handednesses)?e.handednesses:[];let i=null,r=-1/0;for(let s=0;s<t.length;s+=1){const o=Array.isArray(n[s])?n[s]:[];for(const a of o){if(!a||String(a.categoryName||"").toLowerCase()!=="right")continue;const l=Number.isFinite(a.score)?a.score:1;l>r&&(i=t[s],r=l)}}return i}const Fw=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Ow=16;function Mh(e,t){const n=new Error(e);return n.code=t,n}function __(e){if(!e)return"摄像头暂时无法使用，请稍后再试。";if(e.code==="gesture-model")return"手势模型没有加载成功，请刷新页面再试，或先用下方按钮和拖动来操作。";if(e.code==="camera-unsupported")return"这个浏览器不支持调用摄像头，请换用较新的 Edge 或 Chrome。";switch(e.name){case"NotAllowedError":case"PermissionDeniedError":case"SecurityError":return"摄像头权限没有开启。允许浏览器使用摄像头后再试一次。";case"NotFoundError":case"DevicesNotFoundError":return"没有找到可用的摄像头。";case"NotReadableError":case"TrackStartError":return"摄像头正被其他程序占用，关掉它后再试一次。";case"OverconstrainedError":return"摄像头不支持当前分辨率，换一个摄像头试试。";case"AbortError":return"摄像头启动被中断了，再试一次。";default:return"摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。"}}class Bw{constructor({video:t,canvas:n,onFrame:i,onPhase:r,onVideoSize:s,onError:o}){this.video=t,this.canvas=n,this.ctx=n.getContext("2d"),this.onFrame=i||(()=>{}),this.onPhase=r||(()=>{}),this.onVideoSize=s||(()=>{}),this.onError=o||(()=>{}),this.mapper=new Uw,this.running=!1,this.starting=!1,this.phase="idle",this.stream=null,this.model=null,this.vision=null,this.delegate=null,this.modelPromise=null,this.recovering=!1,this.startPromise=null,this.session=0,this.lastDetectAt=0,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.videoWidth=0,this.videoHeight=0,this.previewEnabled=!0,this.handedness="right",this._onVideoMetadata=this.handleVideoMetadata.bind(this),this.video.addEventListener("loadedmetadata",this._onVideoMetadata)}get active(){return this.running}handleVideoMetadata(){const t=this.video.videoWidth||640,n=this.video.videoHeight||480;t===this.videoWidth&&n===this.videoHeight||(this.videoWidth=t,this.videoHeight=n,this.canvas.width=t,this.canvas.height=n,this.onVideoSize(t,n))}async createModel(t){const n={baseOptions:{modelAssetPath:new URL("models/hand_landmarker.task",document.baseURI).href,delegate:t},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55};return bn.createFromOptions(this.vision,n)}prepareModel(){return this.model?Promise.resolve(this.model):this.modelPromise?this.modelPromise:(this.modelPromise=(async()=>{try{if(!this.vision){const t=new URL("mediapipe/wasm/",document.baseURI).href;this.vision=await Vr.forVisionTasks(t)}try{this.model=await this.createModel("GPU"),this.delegate="GPU"}catch{this.model=await this.createModel("CPU"),this.delegate="CPU"}return this.model}catch(t){throw this.modelPromise=null,Mh(t?.message||"gesture model failed","gesture-model")}})(),this.modelPromise)}async recoverToCpu(){if(this.recovering||this.delegate==="CPU"||!this.vision)return;this.recovering=!0;const t=this.session;try{const n=await this.createModel("CPU");if(t!==this.session){n.close?.();return}const i=this.model;this.model=n,this.delegate="CPU",i?.close?.(),this.mapper.reset(),this.lastDetectAt=0}catch(n){t===this.session&&this.onError(Mh(n?.message||"gesture model failed","gesture-model"))}finally{this.recovering=!1}}async start(){if(this.running)return;if(this.starting&&this.startPromise)return this.startPromise;this.session+=1;const t=this.session;return this.starting=!0,this.phase="requesting",this.onPhase("requesting"),this.startPromise=(async()=>{let n=null;try{if(!navigator.mediaDevices?.getUserMedia)throw Mh("getUserMedia unavailable","camera-unsupported");if(n=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:60,max:60}}}),t!==this.session){n.getTracks().forEach(i=>i.stop());return}if(this.stream=n,this.video.srcObject=n,this.video.muted=!0,this.video.playsInline=!0,await this.video.play(),t!==this.session||(this.phase="loading",this.onPhase("loading"),await this.prepareModel(),t!==this.session))return;this.mapper.reset(),this.lastDetectAt=0,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.running=!0,this.starting=!1,this.phase="active",this.onPhase("active")}catch(i){if(n?.getTracks?.().forEach(r=>r.stop()),this.stream===n&&(this.stream=null),this.video.srcObject===n&&(this.video.srcObject=null),t===this.session)throw this.starting=!1,this.phase="error",this.onPhase("error",i),i}finally{t===this.session&&(this.startPromise=null)}})(),this.startPromise}stop(){this.session+=1,this.running=!1,this.starting=!1,this.startPromise=null,this.phase="stopped",this.mapper.reset(),this.stream?.getTracks?.().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.clearOverlay(),this.onPhase("stopped")}clearOverlay(){!this.ctx||!this.canvas.width||!this.canvas.height||(this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.lastHandPresent=!1,this.hasDrawn=!1)}setPreviewEnabled(t){this.previewEnabled=!!t,this.previewEnabled||this.clearOverlay()}update(t){if(!this.running||this.recovering||!this.model)return;const n=this.video;if(n.readyState<2||n.videoWidth===0||t-this.lastDetectAt<Ow||(this.lastDetectAt=t,n.currentTime===this.lastVideoTime))return;this.lastVideoTime=n.currentTime;let i;try{i=this.model.detectForVideo(n,t)}catch{this.delegate==="GPU"&&this.recoverToCpu();return}const r=Nw(i),s=this.lastMapAt?(t-this.lastMapAt)/1e3:1/30;this.lastMapAt=t;const o=this.mapper.update(r,s);this.previewEnabled&&this.drawPreview(r,o),this.onFrame(o,i)}drawPreview(t,n){const i=this.ctx,r=this.canvas.width,s=this.canvas.height;if(!i||!r||!s)return;if(!t){(this.lastHandPresent||this.hasDrawn)&&(i.clearRect(0,0,r,s),this.hasDrawn=!1),this.lastHandPresent=!1;return}this.hasDrawn=!0,this.lastHandPresent=!0,i.clearRect(0,0,r,s);const o=Math.max(1,r/640),a=h=>h.x*r,l=h=>h.y*s;i.save(),i.lineCap="round",i.lineJoin="round",i.shadowColor="rgba(255, 191, 94, 0.85)",i.shadowBlur=9*o,i.lineWidth=2.4*o;for(const[h,u]of Fw){const f=t[h],d=t[u];!f||!d||(i.strokeStyle="rgba(255, 235, 199, 0.72)",i.beginPath(),i.moveTo(a(f),l(f)),i.lineTo(a(d),l(d)),i.stroke())}const c=n.mode==="ok"||n.mode==="zoom-in"?"#ffd27a":n.mode==="zoom-out"?"#ff9bc9":n.mode==="pan"?"#a8f2c8":n.mode==="rotate"?"#9fe8ff":"#ffe1ae";if(i.strokeStyle=c,i.lineWidth=2*o,i.shadowColor=c,t.forEach((h,u)=>{const f=(u===4||u===8?5.2:u===0?4.6:3.2)*o;i.beginPath(),i.arc(a(h),l(h),f,0,Math.PI*2),i.fillStyle=u===4||u===8?c:"rgba(255, 246, 230, 0.94)",i.fill()}),n.pointerActive){const h=t[8];i.strokeStyle=c,i.globalAlpha=.9,i.lineWidth=1.7*o,i.beginPath(),i.arc(a(h),l(h),12*o,0,Math.PI*2),i.stroke()}i.restore()}}const kw=["暖光","欢聚","甜梦","初雪","星河","烛光","雪夜","礼物","极光","晨星"];function Ol(e){return kw[e]||`回忆 ${e+1}`}const zw="starry-christmas-tree",Vw=2,lo="photos",co="videos";let Rs=null;function Td(){return Rs||(typeof indexedDB>"u"?Promise.reject(new Error("IndexedDB is not available")):(Rs=new Promise((e,t)=>{const n=indexedDB.open(zw,Vw);n.onupgradeneeded=()=>{const i=n.result;i.objectStoreNames.contains(lo)||i.createObjectStore(lo,{keyPath:"id"}).createIndex("createdAt","createdAt"),i.objectStoreNames.contains(co)||i.createObjectStore(co,{keyPath:"id"})},n.onsuccess=()=>{const i=n.result;i.onversionchange=()=>{i.close(),Rs=null},e(i)},n.onerror=()=>t(n.error||new Error("Unable to open photo store")),n.onblocked=()=>t(new Error("Photo store is blocked"))}).catch(e=>{throw Rs=null,e}),Rs))}function v_(e,t,n){return Td().then(i=>new Promise((r,s)=>{const o=i.transaction(t,e);let a;try{a=n(t.map(l=>o.objectStore(l)))}catch(l){s(l);return}o.oncomplete=()=>r(a),o.onerror=()=>s(o.error||new Error("Photo store error")),o.onabort=()=>s(o.error||new Error("Photo store aborted"))}))}async function Hw(){let e=[];try{const t=await Td();e=await new Promise((n,i)=>{const r=t.transaction(lo,"readonly"),s=r.objectStore(lo).getAll();s.onsuccess=()=>n(s.result||[]),s.onerror=()=>i(s.error||new Error("Unable to read photos")),r.onerror=()=>i(r.error||new Error("Photo store error"))})}catch{e=[]}return e.filter(t=>t&&typeof t.src=="string").sort((t,n)=>(t.createdAt||0)-(n.createdAt||0))}async function Gw(e){try{const t=await Td(),n=await new Promise((i,r)=>{const s=t.transaction(co,"readonly"),o=s.objectStore(co).get(e);o.onsuccess=()=>i(o.result||null),o.onerror=()=>r(o.error||new Error("Unable to read video")),s.onerror=()=>r(s.error||new Error("Video store error"))});return n&&n.blob instanceof Blob?n.blob:null}catch{return null}}function Ww(e){const t={id:e.id,caption:e.caption,src:e.src,station:e.station,createdAt:e.createdAt||Date.now(),kind:e.kind==="video"?"video":"photo"};return e.placement&&Number.isFinite(e.placement.angle)&&Number.isFinite(e.placement.y)&&(t.placement={angle:e.placement.angle,y:e.placement.y}),v_("readwrite",[lo,co],([n,i])=>(n.put(t),t.kind==="video"?e.videoBlob instanceof Blob&&i.put({id:t.id,type:e.videoBlob.type||"video/mp4",blob:e.videoBlob}):i.delete(t.id),t))}function x_(e){return v_("readwrite",[lo,co],([t,n])=>(t.delete(e),n.delete(e),!0))}const Ct=e=>document.querySelector(e),D={stage:Ct("#stage"),boot:Ct("#boot"),entrance:Ct("#entrance"),entranceError:Ct("#entrance-error"),enterCamera:Ct("#enter-camera"),enterBrowse:Ct("#enter-browse"),btnUpload:Ct("#btn-upload"),btnManage:Ct("#btn-manage"),btnFullscreen:Ct("#btn-fullscreen"),fileInput:Ct("#file-input"),stationRail:Ct("#station-rail"),stationCount:Ct("#station-count"),photoCount:Ct("#photo-count"),stageHint:Ct("#stage-hint"),prevStation:Ct("#prev-station"),nextStation:Ct("#next-station"),zoomOut:Ct("#zoom-out"),zoomIn:Ct("#zoom-in"),zoomReadout:Ct("#zoom-readout"),cameraPanel:Ct("#camera-panel"),cameraIdle:Ct("#camera-idle"),cameraLoading:Ct("#camera-loading"),cameraLoadingTitle:Ct("#camera-loading-title"),cameraLoadingText:Ct("#camera-loading-text"),cameraLive:Ct("#camera-live"),camStatus:Ct("#cam-status"),camMedia:Ct("#cam-media"),camVideo:Ct("#cam-video"),camCanvas:Ct("#cam-canvas"),cameraError:Ct("#camera-error"),cameraErrorText:Ct("#camera-error-text"),startCamera:Ct("#start-camera"),stopCamera:Ct("#stop-camera"),retryCamera:Ct("#retry-camera"),dismissCameraError:Ct("#dismiss-camera-error"),gestureSelection:Ct("#gesture-selection"),gestureThumb:Ct("#gesture-thumb"),gestureSelectionLabel:Ct("#gesture-selection-label"),gestureSelectionHint:Ct("#gesture-selection-hint"),gestureSelectionStop:Ct("#gesture-selection-stop"),lightbox:Ct("#lightbox"),lightboxViewport:Ct(".lb-media-viewport"),lightboxImg:Ct("#lightbox-img"),lightboxVideo:Ct("#lightbox-video"),lightboxCaption:Ct("#lightbox-caption"),lightboxCount:Ct("#lightbox-count"),lightboxStation:Ct("#lightbox-station"),lightboxClose:Ct("#lightbox-close"),lightboxPrev:Ct("#lightbox-prev"),lightboxNext:Ct("#lightbox-next"),lightboxDelete:Ct("#lightbox-delete"),manageModal:Ct("#manage-modal"),manageList:Ct("#manage-list"),manageSummary:Ct("#manage-summary"),manageClose:Ct("#manage-close"),manageCancel:Ct("#manage-cancel"),manageSelectAll:Ct("#manage-select-all"),manageDelete:Ct("#manage-delete"),dropOverlay:Ct("#drop-overlay"),toast:Ct("#toast"),fatal:Ct("#fatal"),fatalText:Ct("#fatal-text")},A={photos:[],stationCount:4,activeStation:0,uiStationCount:0,entranceOpen:!0,cameraPhase:"idle",cameraError:null,lightboxPhotoId:null,lightboxReturnFocus:null,lightboxVideoToken:0,lightboxZoom:1,lightboxPanX:0,lightboxPanY:0,lightboxDrag:null,gestureRotationAccum:0,gestureRotationSign:0,gestureCooldownUntil:0,manageSelection:new Set,manageOpen:!1,uploadBusy:!1,persistFailed:!1,hintDismissed:!1,gestureLabel:"",selectedPhotoId:null,debug:new URLSearchParams(window.location.search).has("debug")};let re=null,Fn=null,d0=null,Fu=null,Er=null,Ws=null,Kr=null,$o=0,p0=!1;const Xw=4,Yw=450,qw=ne/12;function Vn(e){return A.photos.find(t=>t.id===e)||null}function on(e,t=3400){D.toast&&(window.clearTimeout(d0),D.toast.textContent=e,D.toast.classList.add("is-visible"),d0=window.setTimeout(()=>{D.toast.classList.remove("is-visible")},t))}function sn(){A.hintDismissed||(A.hintDismissed=!0,D.stageHint.classList.add("is-hidden"),window.clearTimeout(Fu))}function jw(){window.clearTimeout(Fu),!A.hintDismissed&&(Fu=window.setTimeout(()=>sn(),12e3))}function y_(){const e=A.photos.length;D.photoCount.textContent=`${e} 颗回忆星`,D.stationCount.textContent=`${A.stationCount} 个视角`}function S_(e){const t=Math.round(e*100);D.zoomReadout.textContent=`${t}%`,D.zoomReadout.classList.toggle("is-custom",t!==100),D.zoomReadout.setAttribute("aria-label",`当前视图放大 ${t}%，点击恢复 100%`)}function $w(e){const t=document.createDocumentFragment();for(let n=0;n<e;n+=1){const i=document.createElement("button");i.type="button",i.className="station-item",i.dataset.station=String(n),i.setAttribute("aria-label",`第 ${n+1} 幕 · ${Ol(n)}`);const r=document.createElement("span");r.className="station-num",r.textContent=pf(n+1);const s=document.createElement("span");s.className="station-name",s.textContent=Ol(n),i.append(r,s),t.appendChild(i)}D.stationRail.replaceChildren(t),A.uiStationCount=e}function M_(e,t){A.uiStationCount!==e&&$w(e);for(const n of D.stationRail.querySelectorAll(".station-item")){const r=Number(n.dataset.station)===t;n.classList.toggle("is-active",r),r?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")}y_(),A.lightboxPhotoId&&C_()}function Kw(e,t){A.activeStation=e,A.stationCount=t,M_(t,e)}function Zw(e){S_(e)}function Jw(e){Pd(e)}function m0(e,t,n){if(!re||!t)return;const i=Vn(e);if(!i||!Number.isFinite(t.angle)||!Number.isFinite(t.y))return;const r=jr(t.angle,ne),s=an(t.y,1.55,7.4);i.placement={angle:r,y:s},i.station=Sg(r,A.stationCount),re.movePhotoCard(i),n&&!i.sample&&Cd(i).then(o=>{o||(A.persistFailed=!0,on("新位置没保存成功，刷新后这段回忆会回到原处"))})}function is(){re&&re.setInputEnabled(!A.entranceOpen&&!A.lightboxPhotoId&&!A.manageOpen)}function Ou(){const e=A.photos.length,t=A.manageSelection.size;D.manageSummary.textContent=e===0?"现在还没有回忆星，回到树上添加照片或视频吧。":t>0?`已选 ${t} / ${e} 段回忆`:`共 ${e} 段回忆，勾选后可以一起取下`,D.manageDelete.disabled=t===0,D.manageDelete.textContent=t>0?`取下所选 (${t})`:"取下所选",D.manageSelectAll.disabled=e===0,D.manageSelectAll.textContent=e>0&&t===e?"取消全选":"全选"}function b_(){for(const t of[...A.manageSelection])Vn(t)||A.manageSelection.delete(t);if(D.manageList.replaceChildren(),A.photos.length===0){const t=document.createElement("p");t.className="manage-empty",t.textContent="树上的回忆星都被取下来了，重新添加一段回忆吧。",D.manageList.append(t),Ou();return}const e=document.createDocumentFragment();for(const t of A.photos){const n=document.createElement("label");n.className="manage-item",n.dataset.photoId=t.id;const i=document.createElement("input");i.type="checkbox",i.className="manage-check",i.checked=A.manageSelection.has(t.id),i.setAttribute("aria-label",`选择：${t.caption||"我们的回忆"}`);const r=document.createElement("span");r.className="manage-thumb";const s=document.createElement("img");s.src=t.src,s.alt="",s.loading="lazy",s.decoding="async",r.append(s);const o=document.createElement("span");o.className="manage-badge",o.textContent=t.kind==="video"?"视频":"照片",r.append(o);const a=document.createElement("span");a.className="manage-copy";const l=document.createElement("strong");l.textContent=t.caption||"我们的回忆";const c=document.createElement("small");c.textContent=`第 ${pf(t.station+1)} 幕 · ${Ol(t.station)}${t.sample?" · 示例":""}`,a.append(l,c),n.append(i,r,a),n.classList.toggle("is-selected",i.checked),e.append(n)}D.manageList.append(e),Ou()}function E_(){A.entranceOpen||(A.lightboxPhotoId&&wr({restoreFocus:!1}),A.manageOpen=!0,A.manageSelection.clear(),b_(),D.manageModal.classList.add("is-open"),D.manageModal.setAttribute("aria-hidden","false"),is(),Gi(),window.requestAnimationFrame(()=>{D.manageClose.focus({preventScroll:!0})}))}function Zr({restoreFocus:e=!0}={}){A.manageOpen&&(A.manageOpen=!1,A.manageSelection.clear(),D.manageModal.classList.remove("is-open"),D.manageModal.setAttribute("aria-hidden","true"),is(),e&&D.btnManage&&document.contains(D.btnManage)&&D.btnManage.focus({preventScroll:!0}))}function w_(){const e=new Set(A.manageSelection);if(e.size===0)return;A.lightboxPhotoId&&wr({restoreFocus:!1});for(const i of e){const r=Vn(i);r&&(r.sample||x_(i).catch(()=>{}),r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null))}A.photos=A.photos.filter(i=>!e.has(i.id)),A.stationCount=Mg(A.photos,A.stationCount),A.manageSelection.clear(),A.selectedPhotoId&&e.has(A.selectedPhotoId)&&(A.selectedPhotoId=null,re.setSelectedPhoto(null),kl());let t=an(A.activeStation,0,A.stationCount-1);if(ga(A.photos,A.stationCount)[t]===0){const i=bg(A.photos,A.stationCount,t);t=i>=0?i:0}_c({focusStation:t,animated:!0}),Zr({restoreFocus:!0}),on(`已取下 ${e.size} 段回忆`)}function T_(e){D.entranceError.textContent=e,D.entranceError.classList.remove("is-hidden")}function Bl(){D.entranceError.classList.add("is-hidden"),D.entranceError.textContent=""}function Wr(e){const t=D.enterCamera.querySelector("span");D.enterCamera.disabled=e,D.enterBrowse.disabled=e,D.enterCamera.classList.toggle("is-busy",e),D.enterCamera.setAttribute("aria-busy",e?"true":"false"),t&&(t.textContent=e?"正在打开摄像头…":"开启手势 · 进入星海")}function gc(){A.entranceOpen&&(A.entranceOpen=!1,D.entrance.classList.add("is-closed"),D.entrance.setAttribute("aria-hidden","true"),document.body.classList.remove("entrance-open"),document.body.classList.add("ui-reveal"),window.setTimeout(()=>{D.entrance.hidden=!0},900),is(),jw())}function Ad(){return A.cameraPhase==="requesting"||A.cameraPhase==="loading"}async function Qw(){if(A.lastCameraStart="entrance",A.cameraPhase==="active"){gc();return}if(!(Ad()||!Fn)){Bl(),Wr(!0);try{await Fn.start()}catch(e){A.entranceOpen&&T_(__(e)),Wr(!1)}}}async function Bu(){if(A.lastCameraStart="panel",!(Ad()||A.cameraPhase==="active"||!Fn))try{await Fn.start()}catch(e){A.cameraPhase!=="error"&&ku("error",e)}}const tT={idle:D.cameraIdle,loading:D.cameraLoading,live:D.cameraLive,error:D.cameraError};function Ps(e,t={}){D.cameraPanel.dataset.state=e;for(const[n,i]of Object.entries(tT))i.classList.toggle("is-hidden",n!==e);e==="loading"&&(t.title&&(D.cameraLoadingTitle.textContent=t.title),t.text&&(D.cameraLoadingText.textContent=t.text))}function kl(){if(!(A.cameraPhase==="active"&&!A.entranceOpen&&!A.lightboxPhotoId)){D.gestureSelection.classList.add("is-hidden");return}D.gestureSelection.classList.remove("is-hidden");const t=A.selectedPhotoId?Vn(A.selectedPhotoId):null,n=A.photos.length===0;if(t){D.gestureThumb.hidden=!1,D.gestureThumb.getAttribute("src")!==t.src&&(D.gestureThumb.src=t.src),D.gestureThumb.alt="";const r=`已标记 · ${t.kind==="video"?"视频 · ":""}${t.caption||"我们的回忆"}`;D.gestureSelectionLabel.textContent!==r&&(D.gestureSelectionLabel.textContent=r);const s=t.kind==="video"?"比个 OK 播放这段视频":"比个 OK 打开这张照片";D.gestureSelectionHint.textContent!==s&&(D.gestureSelectionHint.textContent=s)}else{D.gestureThumb.hidden=!0,D.gestureSelectionLabel.textContent!=="手势后台运行中"&&(D.gestureSelectionLabel.textContent="手势后台运行中");const r=n?"先点右上角「添加回忆」，再用手势打开":"把想看的回忆星移到画面中央";D.gestureSelectionHint.textContent!==r&&(D.gestureSelectionHint.textContent=r)}}function eT(){if(!re)return;if(!(A.cameraPhase==="active"&&!A.entranceOpen&&!A.lightboxPhotoId)){A.selectedPhotoId!==null&&(A.selectedPhotoId=null,re.setSelectedPhoto(null)),kl();return}const t=re.pickCenteredPhoto({currentId:A.selectedPhotoId});t!==A.selectedPhotoId&&(A.selectedPhotoId=t,re.setSelectedPhoto(t)),kl()}function Fo(e){const t=!!e;D.cameraPanel.classList.toggle("is-background",t),D.cameraPanel.setAttribute("aria-hidden","false"),D.cameraPanel.setAttribute("aria-label",t?"摄像头预览，手势在后台识别":"摄像头手势控制"),document.body.classList.toggle("gesture-background",t),t||(A.selectedPhotoId!==null&&(A.selectedPhotoId=null,re&&re.setSelectedPhoto(null)),kl())}function nT(){if(A.cameraPhase!=="active"||A.entranceOpen||A.lightboxPhotoId)return;const e=Vn(A.selectedPhotoId);if(!e){on(A.photos.length===0?"先点右上角「添加回忆」，把第一颗回忆星挂上去":"先把想看的回忆星移到画面中央，再比 OK");return}Pd(e.id,{fromGesture:!0})}function Ns(e){let t="idle",n="伸出手掌，开始互动";e.hasHand?e.mode==="ok"?(t="ok",n="OK · 正在打开标记的回忆"):e.mode==="zoom-in"?(t="zoom-in",n="一根手指 · 正在放大"):e.mode==="zoom-out"?(t="zoom-out",n="握拳 · 正在缩小"):e.mode==="rotate"?(t="rotate",n=A.lightboxPhotoId?e.twoFinger?"观看中 · 双指左右挥动退出":"观看中 · 左右移动照片":e.twoFinger?"双指左右 · 转动星夜":"伸出手指或张开手掌"):e.mode==="pan"?(t="pan",n=A.lightboxPhotoId?"观看中 · 四指上下移动照片":"四指上下 · 移动画面"):e.pointerActive?n=A.lightboxPhotoId?"观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出":"双指左右转动 · 四指上下弯动":n="双指左右转动 · 握拳缩小":e.hadHand&&(n="把手放回画面里"),D.cameraLive.dataset.gesture=t,n!==A.gestureLabel&&(A.gestureLabel=n,D.camStatus.textContent=n)}function ku(e,t){if(A.cameraPhase=e,e==="requesting"){Fo(!1),Ps("loading",{title:"正在唤醒摄像头…",text:"请在浏览器弹窗中允许使用摄像头"}),A.entranceOpen&&(Bl(),Wr(!0));return}if(e==="loading"){Fo(!1),Ps("loading",{title:"正在准备手势识别…",text:"第一次打开会加载手势模型，请稍等片刻"}),A.entranceOpen&&Wr(!0);return}if(e==="active"){A.cameraError=null,Ps("live"),Fo(!0),Wr(!1),Ns({hasHand:!1,hadHand:!1,mode:"idle"}),A.entranceOpen&&(Bl(),gc()),on(A.photos.length===0?"手势已在后台运行 · 先点右上角「添加回忆」":"手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开");return}if(e==="error"){const n=__(t);A.cameraError=n,D.cameraErrorText.textContent=n,Fo(!1),Ps("error"),Wr(!1),A.entranceOpen?T_(n):on(n,4600);return}e==="stopped"&&(Fo(!1),Ps("idle"),Wr(!1),Ns({hasHand:!1,hadHand:!1,mode:"idle"}))}function Gi(){A.gestureRotationAccum=0,A.gestureRotationSign=0}function g0(e){if(A.manageOpen){Gi(),Ns(e);return}if(A.lightboxPhotoId){const t=A.lightboxZoom>1.0001;e.hasHand&&e.waveTriggered?(A.gestureCooldownUntil=performance.now()+Yw,wr()):e.hasHand&&(e.mode==="zoom-in"||e.mode==="zoom-out")?A_(e.zoom):e.hasHand&&t&&!e.twoFinger&&e.mode==="rotate"&&e.rotate!==0?zu(-e.rotate/g_.rotateSensitivity,0):e.hasHand&&t&&e.mode==="pan"&&e.pan!==0&&zu(0,e.pan),Gi(),Ns(e);return}if((!e.hasHand||e.resetting||e.paused||performance.now()<A.gestureCooldownUntil)&&Gi(),!e.hasHand||performance.now()<A.gestureCooldownUntil){Ns(e);return}if(!A.entranceOpen&&e.hasHand)if(e.okTriggered)Gi(),nT();else if(e.mode==="rotate"){if(!e.twoFinger)Gi();else if(e.rotate!==0){const t=qw,n=Math.sign(e.rotate);A.gestureRotationSign!==0&&A.gestureRotationSign!==n&&(A.gestureRotationAccum=0),A.gestureRotationSign=n,A.gestureRotationAccum+=e.rotate;const i=Math.trunc(A.gestureRotationAccum/t);if(i!==0){A.gestureRotationAccum-=i*t;const r=Math.sign(i);for(let s=0;s<Math.abs(i);s+=1)re.stepPhoto(-r)}}}else e.mode==="pan"&&e.pan!==0?(Gi(),re.panByNormalized(e.pan,1)):e.mode==="pan"?Gi():e.zoom!==1&&(e.mode==="zoom-in"||e.mode==="zoom-out")&&re.zoomBy(e.zoom);else(!e.hasHand||A.entranceOpen)&&Gi();Ns(e)}async function iT(){A.photos=[],A.stationCount=vg;const e=await Hw();for(const t of e){if(A.photos.length>=Xo)break;if(!t||!t.src||A.photos.some(o=>o.id===t.id))continue;let n;try{n=await _f(t.src)}catch{continue}const i=t.kind==="video"?"video":"photo",r={id:t.id,src:t.src,caption:vf(t.caption||"")||"我们的回忆",sample:!1,kind:i,station:t.station,placement:t.placement,createdAt:t.createdAt||Date.now(),image:n};i==="video"&&t.videoBlob instanceof Blob&&(r.videoBlob=t.videoBlob);const s=Zb(r,A.photos,A.stationCount);s&&(A.photos.push(s.photo),A.stationCount=s.stationCount)}}function _c({focusStation:e=null,animated:t=!0}={}){re.applyPhotos(A.photos,A.stationCount,{focusStation:e,immediate:!t,preserveStation:!0}),y_()}async function Cd(e){if(!e||e.sample)return!0;try{return await Ww({id:e.id,caption:e.caption,src:e.src,kind:e.kind==="video"?"video":"photo",station:e.station,placement:e.placement,videoBlob:e.kind==="video"?e.videoBlob:null,createdAt:e.createdAt}),!0}catch{return!1}}async function Rd(e){const t=Array.from(e||[]);if(t.length===0)return;if(A.uploadBusy){on("正在把回忆藏进星星，稍等一下…");return}const n=t.filter(f=>pb(f));if(n.length===0){on("这些文件不是图片或视频，换 JPG / PNG / WebP / MP4 / WebM 试试。");return}const i=Math.max(0,Xo-A.photos.length);if(i===0){on(`星海里已经藏满 ${Xo} 段回忆啦，点开一颗星星可以把它取下来。`,4600);return}A.uploadBusy=!0,A.persistFailed=!1,D.btnUpload.disabled=!0;let r=n,s=0;r.length>i&&(s=r.length-i,r=r.slice(0,i));const o=[];let a=0,l="";for(const f of r){if(A.photos.length>=Xo){s+=1;continue}try{const d=await xb(f),g=await _f(d.src),_=yg(A.photos,A.stationCount);if(!_){s+=1;continue}const m={id:mb("memory"),src:d.src,caption:d.caption,sample:!1,kind:d.kind==="video"?"video":"photo",station:_.station,createdAt:d.createdAt,image:g};m.kind==="video"&&(m.videoBlob=d.videoBlob),A.photos.push(m),A.stationCount=_.stationCount,o.push(m),await Cd(m)||(A.persistFailed=!0)}catch(d){a+=1,!l&&d?.message&&(l=d.message)}}if(A.uploadBusy=!1,D.btnUpload.disabled=!1,o.length===0){l?on(`${l}。试试 JPG / PNG / WebP / MP4 / WebM 格式。`,4600):on("这些回忆没有添加成功，再试一次吧。");return}A.lightboxPhotoId&&wr(),A.entranceOpen&&(Bl(),gc()),_c({focusStation:o[0].station,animated:!0});const c=o.map(f=>f.id);re.launchPhotoMeteors(c,{startDelay:.3,stagger:c.length>8?.14:.22});const h=[];a>0&&h.push(`${a} 项读取失败${l?`（${l}）`:""}`),s>0&&h.push(`${s} 项超出容量未添加`),A.persistFailed&&h.push("浏览器没有保存成功，刷新后需要重新添加");let u=o.length===1?"流星划过 · 回忆正落进星星里":`流星划过 · ${o.length} 段回忆正落进星星里`;h.length>0&&(u+=`（${h.join("，")}）`),on(u,4600)}function rs(){if(window.clearTimeout(Er),Er=null,!Ws)return;const e=Vn(Ws);if(Ws=null,!e)return;const t=(D.lightboxCaption.value.trim()||"我们的回忆").slice(0,_u);e.caption=t,A.lightboxPhotoId===e.id&&(D.lightboxCaption.value=t,D.lightboxImg.alt=t,e.kind==="video"&&D.lightboxVideo.setAttribute("aria-label",t||"视频")),re&&re.syncPhotoCards(A.photos,A.stationCount),e.sample||Cd(e).then(n=>{n||on("标题改好了，但浏览器没有保存成功。",3e3)})}function vc(){const e=A.lightboxZoom,t=e>1.0001;if(t&&D.lightboxViewport){const{width:i,height:r}=D.lightboxViewport.getBoundingClientRect(),s=Math.max(0,i*(e-1)/2),o=Math.max(0,r*(e-1)/2);A.lightboxPanX=an(A.lightboxPanX,-s,s),A.lightboxPanY=an(A.lightboxPanY,-o,o)}else A.lightboxPanX=0,A.lightboxPanY=0;const n=t?`translate3d(${A.lightboxPanX.toFixed(2)}px, ${A.lightboxPanY.toFixed(2)}px, 0) scale(${e})`:"";D.lightboxImg&&(D.lightboxImg.style.transform=n),D.lightboxVideo&&(D.lightboxVideo.style.transform=n),D.lightboxViewport?.classList.toggle("is-zoomed",t)}function xc(){A.lightboxZoom=1,A.lightboxPanX=0,A.lightboxPanY=0,A.lightboxDrag=null,D.lightboxViewport?.classList.remove("is-panning"),vc()}function A_(e){!A.lightboxPhotoId||!Number.isFinite(e)||e<=0||(A.lightboxZoom=an(A.lightboxZoom*e,1,Xw),vc())}function zu(e,t){if(!A.lightboxPhotoId||A.lightboxZoom<=1.0001||!Number.isFinite(e)||!Number.isFinite(t))return;const n=D.lightboxViewport?.getBoundingClientRect();n&&(A.lightboxPanX+=e*n.width,A.lightboxPanY+=t*n.height,vc())}function rT(e){if(!(!A.lightboxPhotoId||A.lightboxZoom<=1.0001)&&!(e.pointerType==="mouse"&&e.button!==0)){A.lightboxDrag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,panX:A.lightboxPanX,panY:A.lightboxPanY},D.lightboxViewport?.classList.add("is-panning");try{D.lightboxImg.setPointerCapture(e.pointerId)}catch{}e.preventDefault()}}function sT(e){const t=A.lightboxDrag;!t||t.pointerId!==e.pointerId||(A.lightboxPanX=t.panX+e.clientX-t.startX,A.lightboxPanY=t.panY+e.clientY-t.startY,vc(),e.preventDefault())}function _0(e){const t=A.lightboxDrag;if(!(!t||t.pointerId!==e.pointerId)){A.lightboxDrag=null,D.lightboxViewport?.classList.remove("is-panning");try{D.lightboxImg.releasePointerCapture(e.pointerId)}catch{}}}function C_(){if(!A.lightboxPhotoId)return;const e=Vn(A.lightboxPhotoId);if(!e)return;const t=A.photos.findIndex(i=>i.id===e.id);D.lightboxCount.textContent=`${t+1} / ${A.photos.length}`,D.lightboxStation.textContent=`第 ${pf(e.station+1)} 幕 · ${Ol(e.station)}`;const n=A.photos.length<=1;D.lightboxPrev.disabled=n,D.lightboxNext.disabled=n}function yc({clearSource:e=!1}={}){const t=D.lightboxVideo;t&&(t.pause(),e&&(t.getAttribute("src")&&(t.removeAttribute("src"),t.removeAttribute("poster"),t.load()),t.dataset.photoId="",t.hidden=!0))}function Vu(e){D.lightboxVideo.hidden=!0,D.lightboxImg.hidden=!1,D.lightboxImg.src!==e.src&&(D.lightboxImg.src=e.src),D.lightboxImg.alt=e.caption||"视频封面"}async function oT(e){const t=++A.lightboxVideoToken;yc({clearSource:!0}),D.lightboxImg.hidden=!0,D.lightboxVideo.hidden=!1,D.lightboxVideo.dataset.photoId=e.id,D.lightboxVideo.poster=e.src;try{let n=e.videoBlob;if(n instanceof Blob||(n=await Gw(e.id),n instanceof Blob&&(e.videoBlob=n)),t!==A.lightboxVideoToken||A.lightboxPhotoId!==e.id)return;if(!(n instanceof Blob)){Vu(e),on("这段视频的文件没有找到，只能先看封面。",3600);return}e.videoUrl||(e.videoUrl=URL.createObjectURL(n)),D.lightboxVideo.src=e.videoUrl,D.lightboxVideo.load();const i=D.lightboxVideo.play?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{t===A.lightboxVideoToken&&A.lightboxPhotoId===e.id&&(Vu(e),on("这段视频暂时无法播放，只能看到封面。",3600))}}function R_(){if(!A.lightboxPhotoId)return;const e=Vn(A.lightboxPhotoId);e&&(e.kind==="video"?(D.lightbox.setAttribute("aria-label","查看视频"),D.lightboxVideo.setAttribute("aria-label",e.caption||"视频"),oT(e)):(A.lightboxVideoToken+=1,yc({clearSource:!0}),D.lightbox.setAttribute("aria-label","查看照片"),D.lightboxVideo.setAttribute("aria-label","视频"),D.lightboxImg.hidden=!1,D.lightboxImg.src!==e.src&&(D.lightboxImg.src=e.src),D.lightboxImg.alt=e.caption||"照片"),D.lightboxCaption.value=e.caption||"我们的回忆",D.lightboxCaption.title="点击可以修改回忆标题",C_())}function Pd(e,{fromGesture:t=!1}={}){!Vn(e)||A.entranceOpen||(A.manageOpen&&Zr({restoreFocus:!1}),rs(),A.lightboxPhotoId=e,xc(),A.lightboxReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,R_(),window.clearTimeout(Kr),D.lightbox.classList.toggle("from-gesture",t),D.lightbox.classList.add("is-open"),t&&(Kr=window.setTimeout(()=>{D.lightbox.classList.remove("from-gesture"),Kr=null},700)),D.lightbox.setAttribute("aria-hidden","false"),is(),sn(),window.requestAnimationFrame(()=>{D.lightboxClose.focus({preventScroll:!0})}))}function wr({restoreFocus:e=!0,skipCaption:t=!1}={}){if(A.lightboxPhotoId){if(t||rs(),window.clearTimeout(Er),Er=null,Ws=null,A.lightboxPhotoId=null,A.lightboxVideoToken+=1,xc(),yc({clearSource:!0}),D.lightboxImg.hidden=!1,window.clearTimeout(Kr),Kr=null,D.lightbox.classList.remove("is-open","from-gesture"),D.lightbox.setAttribute("aria-hidden","true"),document.activeElement===D.lightboxCaption&&D.lightboxCaption.blur(),is(),e&&A.lightboxReturnFocus&&document.contains(A.lightboxReturnFocus)){const n=A.lightboxReturnFocus;typeof n.focus=="function"&&n.focus({preventScroll:!0})}A.lightboxReturnFocus=null}}function fa(e){if(!A.lightboxPhotoId)return;rs();const t=A.photos.findIndex(i=>i.id===A.lightboxPhotoId);if(t<0||A.photos.length===0)return;const n=(t+e+A.photos.length)%A.photos.length;A.lightboxPhotoId=A.photos[n].id,xc(),R_(),D.lightboxCaption.blur(),Vn(A.lightboxPhotoId)?.kind==="video"&&D.lightboxClose.focus({preventScroll:!0})}function P_(){const e=A.lightboxPhotoId;if(!e)return;const t=Vn(e);if(!t)return;window.clearTimeout(Er),Er=null,Ws=null,A.photos=A.photos.filter(r=>r.id!==e),t.sample||x_(e).catch(()=>{}),A.stationCount=Mg(A.photos,A.stationCount),A.lightboxPhotoId=null,A.lightboxVideoToken+=1,xc(),yc({clearSource:!0}),t.videoUrl&&(URL.revokeObjectURL(t.videoUrl),t.videoUrl=null),window.clearTimeout(Kr),Kr=null,D.lightbox.classList.remove("is-open","from-gesture"),D.lightbox.setAttribute("aria-hidden","true"),document.activeElement===D.lightboxCaption&&D.lightboxCaption.blur(),is();let n=an(A.activeStation,0,A.stationCount-1);if(ga(A.photos,A.stationCount)[n]===0){const r=bg(A.photos,A.stationCount,n);n=r>=0?r:0}_c({focusStation:n,animated:!0}),on(A.photos.length===0?"回忆已取下，可以随时添上新的回忆星":"这段回忆已从星星里取回")}function aT(){const e=Vn(A.lightboxPhotoId);e&&(Ws=e.id,window.clearTimeout(Er),Er=window.setTimeout(()=>rs(),420))}function lT(e){e.key==="Enter"&&(e.preventDefault(),D.lightboxCaption.blur(),rs())}function cT(){D.stationRail.addEventListener("click",e=>{const t=e.target.closest(".station-item");!t||!re||(re.goToStation(Number(t.dataset.station)),sn())}),D.prevStation.addEventListener("click",()=>{re.stepPhoto(-1),sn()}),D.nextStation.addEventListener("click",()=>{re.stepPhoto(1),sn()}),D.zoomOut.addEventListener("click",()=>{re.zoomBy(1/1.16),sn()}),D.zoomIn.addEventListener("click",()=>{re.zoomBy(1.16),sn()}),D.zoomReadout.addEventListener("click",()=>{re.resetZoom(),sn()}),D.btnUpload.addEventListener("click",()=>{D.fileInput.click()}),D.fileInput.addEventListener("change",()=>{const e=D.fileInput.files;e&&e.length>0&&Rd(e),D.fileInput.value=""}),D.enterCamera.addEventListener("click",Qw),D.enterBrowse.addEventListener("click",()=>{Ad()||gc()}),D.startCamera.addEventListener("click",Bu),D.retryCamera.addEventListener("click",Bu),D.stopCamera.addEventListener("click",()=>Fn?.stop()),D.gestureSelectionStop.addEventListener("click",()=>Fn?.stop()),D.dismissCameraError.addEventListener("click",()=>{A.cameraPhase="idle",A.cameraError=null,Ps("idle")}),D.btnManage.addEventListener("click",E_),D.manageClose.addEventListener("click",()=>Zr()),D.manageCancel.addEventListener("click",()=>Zr()),D.manageDelete.addEventListener("click",w_),D.manageSelectAll.addEventListener("click",()=>{const e=A.photos.length>0&&A.manageSelection.size===A.photos.length;A.manageSelection=e?new Set:new Set(A.photos.map(t=>t.id)),b_()}),D.manageList.addEventListener("change",e=>{const t=e.target instanceof HTMLElement?e.target.closest(".manage-check"):null;if(!t)return;const n=t.closest(".manage-item"),i=n?.dataset.photoId;i&&(t.checked?A.manageSelection.add(i):A.manageSelection.delete(i),n.classList.toggle("is-selected",t.checked),Ou())}),D.manageModal.addEventListener("click",e=>{e.target===D.manageModal&&Zr()}),D.btnFullscreen.addEventListener("click",L_),document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;D.btnFullscreen.title=e?"退出全屏":"全屏",D.btnFullscreen.setAttribute("aria-label",e?"退出全屏":"切换全屏")}),D.lightboxClose.addEventListener("click",()=>wr()),D.lightboxPrev.addEventListener("click",()=>fa(-1)),D.lightboxNext.addEventListener("click",()=>fa(1)),D.lightboxDelete.addEventListener("click",P_),D.lightboxCaption.addEventListener("input",aT),D.lightboxCaption.addEventListener("keydown",lT),D.lightboxCaption.addEventListener("blur",rs),D.lightboxImg.addEventListener("pointerdown",rT),D.lightboxImg.addEventListener("pointermove",sT),D.lightboxImg.addEventListener("pointerup",_0),D.lightboxImg.addEventListener("pointercancel",_0),D.lightboxVideo.addEventListener("error",()=>{if(!D.lightboxVideo.getAttribute("src")||D.lightboxVideo.hidden)return;const e=Vn(A.lightboxPhotoId);!e||e.kind!=="video"||(A.lightboxVideoToken+=1,Vu(e),on("这段视频在当前浏览器里播放不了，只能看到封面。",3600))}),D.lightbox.addEventListener("click",e=>{e.target===D.lightbox&&wr()}),D.stage.addEventListener("pointerdown",sn,!0),D.stage.addEventListener("wheel",sn,{capture:!0,passive:!0}),window.addEventListener("keydown",hT),window.addEventListener("dragenter",fT),window.addEventListener("dragover",dT),window.addEventListener("dragleave",pT),window.addEventListener("drop",mT),window.addEventListener("beforeunload",()=>Fn?.stop())}function hT(e){const t=e.target,n=t instanceof HTMLElement&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable||t===D.lightboxVideo);if(A.manageOpen){e.key==="Escape"&&(e.preventDefault(),Zr());return}if(A.lightboxPhotoId){if(e.key==="Escape"){e.preventDefault(),wr();return}if(n)return;if(e.key==="c"||e.key==="C"){if(e.repeat)return;A.cameraPhase==="active"&&Fn?.stop();return}e.key==="ArrowLeft"?(e.preventDefault(),fa(-1)):e.key==="ArrowRight"&&(e.preventDefault(),fa(1));return}if(!(A.entranceOpen||n)&&!(e.ctrlKey||e.metaKey||e.altKey))if(e.key==="ArrowLeft")e.preventDefault(),re.stepPhoto(-1),sn();else if(e.key==="ArrowRight")e.preventDefault(),re.stepPhoto(1),sn();else if(e.key==="+"||e.key==="="){if(e.repeat)return;e.preventDefault(),re.zoomBy(1.16),sn()}else if(e.key==="-"||e.key==="_"){if(e.repeat)return;e.preventDefault(),re.zoomBy(1/1.16),sn()}else if(e.key==="ArrowUp")e.preventDefault(),re.panByWorld(-.38),sn();else if(e.key==="ArrowDown")e.preventDefault(),re.panByWorld(.38),sn();else if(e.key==="0")uT();else if(e.key==="u"||e.key==="U")e.repeat||D.fileInput.click();else if(e.key==="c"||e.key==="C"){if(e.repeat)return;A.cameraPhase==="active"?Fn?.stop():Bu()}else(e.key==="f"||e.key==="F")&&(e.repeat||L_())}function uT(){re.resetZoom(),sn()}async function L_(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{on("当前浏览器没有允许进入全屏。")}}function Ld(e){const t=e.dataTransfer?.types;return!!t&&Array.from(t).includes("Files")}function fT(e){Ld(e)&&(e.preventDefault(),$o+=1,document.body.classList.add("is-dragging"))}function dT(e){Ld(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))}function pT(e){Ld(e)&&($o=Math.max(0,$o-1),$o===0&&document.body.classList.remove("is-dragging"))}function mT(e){e.dataTransfer&&(e.preventDefault(),$o=0,document.body.classList.remove("is-dragging"),e.dataTransfer.files&&e.dataTransfer.files.length>0&&Rd(e.dataTransfer.files))}function gT(e){console.error(e),D.boot&&(D.boot.classList.add("is-done"),D.boot.hidden=!0),D.fatal.classList.remove("is-hidden"),e&&/webgl|context/i.test(String(e.message))&&(D.fatalText.textContent="这个浏览器无法启动 3D 场景。请换用较新的 Edge、Chrome 或 Safari，并确认已开启硬件加速。")}function _T(){if(p0)return;p0=!0;let e=performance.now();const t=n=>{window.requestAnimationFrame(t);const i=Math.min(.05,Math.max(0,(n-e)/1e3));e=n,Fn?.update(n),re.update(i,n/1e3,n),re.render(),eT()};window.requestAnimationFrame(t)}async function vT(){await iT();const e=A.stationCount;re=new sE(D.stage,{onStationChange:Kw,onPhotoClick:Jw,onPhotoMove:m0,onZoomChange:Zw}),Fn=new Bw({video:D.camVideo,canvas:D.camCanvas,onFrame:g0,onPhase:ku,onVideoSize:(t,n)=>{D.camMedia.style.aspectRatio=`${t} / ${n}`},onError:t=>{ku("error",t)}}),Fn.setPreviewEnabled(!1),cT(),A.stationCount=e,re.applyPhotos(A.photos,e,{focusStation:0,immediate:!0,preserveStation:!1}),A.activeStation=re.stationIndex,A.stationCount=re.stationCount,A.uiStationCount=0,M_(A.stationCount,A.activeStation),S_(re.targetScale),is(),_T(),window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{D.boot.classList.add("is-done"),window.setTimeout(()=>{D.boot.hidden=!0},900)})}),A.debug&&(window.__xmas={stage:re,camera:Fn,state:A,dom:D,refreshPhotos:_c,handleFiles:Rd,openLightbox:Pd,closeLightbox:wr,navigateLightbox:fa,removeCurrentPhoto:P_,finalizeCaption:rs,openManageModal:E_,closeManageModal:Zr,deleteSelectedPhotos:w_,zoomLightboxBy:A_,panLightboxByNormalized:zu,handleGestureFrame:g0,handlePhotoMove:m0})}vT().catch(gT);
