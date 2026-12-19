(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad="180",rx=0,dm=1,sx=2,l1=1,c1=2,sr=3,Mr=0,En=1,wn=2,mr=0,gs=1,Ae=2,pm=3,mm=4,ox=5,cs=100,ax=101,lx=102,cx=103,hx=104,ux=200,fx=201,dx=202,px=203,Cu=204,Ru=205,mx=206,gx=207,vx=208,_x=209,xx=210,yx=211,Mx=212,Sx=213,bx=214,Pu=0,Lu=1,Iu=2,Mo=3,Du=4,Uu=5,Nu=6,Fu=7,h1=0,wx=1,Ex=2,kr=0,u1=1,f1=2,d1=3,ld=4,p1=5,m1=6,g1=7,v1=300,So=301,bo=302,uc=303,Ou=304,Ic=306,hr=1e3,ds=1001,Bu=1002,Xn=1003,Tx=1004,dl=1005,fi=1006,yh=1007,ur=1008,Yi=1009,_1=1010,x1=1011,Na=1012,cd=1013,Ms=1014,zi=1015,Hi=1016,hd=1017,ud=1018,Fa=1020,y1=35902,M1=35899,S1=1021,b1=1022,Ti=1023,Oa=1026,Ba=1027,fd=1028,dd=1029,w1=1030,pd=1031,md=1033,Ql=33776,tc=33777,ec=33778,nc=33779,ku=35840,zu=35841,Vu=35842,Gu=35843,Hu=36196,Wu=37492,Xu=37496,Yu=37808,qu=37809,$u=37810,ju=37811,Ku=37812,Zu=37813,Ju=37814,Qu=37815,tf=37816,ef=37817,nf=37818,rf=37819,sf=37820,of=37821,af=36492,lf=36494,cf=36495,hf=36283,uf=36284,ff=36285,df=36286,Ax=3200,Cx=3201,E1=0,Rx=1,Nr="",un="srgb",wo="srgb-linear",fc="linear",ye="srgb",Ls=7680,gm=519,Px=512,Lx=513,Ix=514,T1=515,Dx=516,Ux=517,Nx=518,Fx=519,pf=35044,vm="300 es",Vi=2e3,dc=2001;class Vo{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _m=1234567;const Ta=Math.PI/180,ka=180/Math.PI;function Wi(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function gd(e,t){return(e%t+t)%t}function Ox(e,t,n,i,r){return i+(e-t)*(r-i)/(n-t)}function Bx(e,t,n){return e!==t?(n-e)/(t-e):0}function Aa(e,t,n){return(1-n)*e+n*t}function kx(e,t,n,i){return Aa(e,t,1-Math.exp(-n*i))}function zx(e,t=1){return t-Math.abs(gd(e,t*2)-t)}function Vx(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Gx(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Hx(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Wx(e,t){return e+Math.random()*(t-e)}function Xx(e){return e*(.5-Math.random())}function Yx(e){e!==void 0&&(_m=e);let t=_m+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qx(e){return e*Ta}function $x(e){return e*ka}function jx(e){return(e&e-1)===0&&e!==0}function Kx(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Zx(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Jx(e,t,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":e.set(a*h,l*u,l*f,a*c);break;case"YZY":e.set(l*f,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*f,a*h,a*c);break;case"XZX":e.set(a*h,l*g,l*d,a*c);break;case"YXY":e.set(l*d,a*h,l*g,a*c);break;case"ZYZ":e.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Me(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const vd={DEG2RAD:Ta,RAD2DEG:ka,generateUUID:Wi,clamp:re,euclideanModulo:gd,mapLinear:Ox,inverseLerp:Bx,lerp:Aa,damp:kx,pingpong:zx,smoothstep:Vx,smootherstep:Gx,randInt:Hx,randFloat:Wx,randFloatSpread:Xx,seededRandom:Yx,degToRad:qx,radToDeg:$x,isPowerOfTwo:jx,ceilPowerOfTwo:Kx,floorPowerOfTwo:Zx,setQuaternionFromProperEuler:Jx,normalize:Me,denormalize:wi};class rt{constructor(t=0,n=0){rt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Go{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=d,t[n+2]=g,t[n+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*v,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const L=Math.sqrt(b),A=Math.atan2(L,p*S);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}const x=a*S;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[n]=a*g+h*u+l*d-c*f,t[n+1]=l*g+h*f+c*u-a*d,t[n+2]=c*g+h*d+a*f-l*u,t[n+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*r+n*this._y,this._z=d*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,n=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(xm.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(xm.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mh=new D,xm=new Go;class ee{constructor(t,n,i,r,s,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],S=r[1],b=r[4],x=r[7],L=r[2],A=r[5],C=r[8];return s[0]=o*v+a*S+l*L,s[3]=o*m+a*b+l*A,s[6]=o*p+a*x+l*C,s[1]=c*v+h*S+u*L,s[4]=c*m+h*b+u*A,s[7]=c*p+h*x+u*C,s[2]=f*v+d*S+g*L,s[5]=f*m+d*b+g*A,s[8]=f*p+d*x+g*C,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=n*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(a*i-r*o)*v,t[3]=f*v,t[4]=(h*n-r*l)*v,t[5]=(r*s-a*n)*v,t[6]=d*v,t[7]=(i*l-c*n)*v,t[8]=(o*n-i*s)*v,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Sh.makeScale(t,n)),this}rotate(t){return this.premultiply(Sh.makeRotation(-t)),this}translate(t,n){return this.premultiply(Sh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sh=new ee;function A1(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function za(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Qx(){const e=za("canvas");return e.style.display="block",e}const ym={};function Va(e){e in ym||(ym[e]=!0,console.warn(e))}function ty(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Mm=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sm=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ey(){const e={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=ho(r.r),r.g=ho(r.g),r.b=ho(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?fc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Va("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Va("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[wo]:{primaries:t,whitePoint:i,transfer:fc,toXYZ:Mm,fromXYZ:Sm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Mm,fromXYZ:Sm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),e}const he=ey();function gr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ho(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let Is;class ny{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Is===void 0&&(Is=za("canvas")),Is.width=t.width,Is.height=t.height;const r=Is.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Is}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=za("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gr(n[i]/255)*255):n[i]=gr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let iy=0;class _d{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bh(r[o].image)):s.push(bh(r[o]))}else s=bh(r);i.url=s}return n||(t.images[this.uuid]=i),i}}function bh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ny.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ry=0;const wh=new D;class dn extends Vo{constructor(t=dn.DEFAULT_IMAGE,n=dn.DEFAULT_MAPPING,i=ds,r=ds,s=fi,o=ur,a=Ti,l=Yi,c=dn.DEFAULT_ANISOTROPY,h=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Wi(),this.name="",this.source=new _d(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==v1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case Bu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case Bu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=v1;dn.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,n=0,i=0,r=1){we.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const b=(c+1)/2,x=(d+1)/2,L=(p+1)/2,A=(h+f)/4,C=(u+v)/4,R=(g+m)/4;return b>x&&b>L?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=C/i):x>L?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=R/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=C/s,r=R/s),this.set(i,r,s,n),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sy extends Vo{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new we(0,0,t,n),this.scissorTest=!1,this.viewport=new we(0,0,t,n);const r={width:t,height:n,depth:i.depth},s=new dn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},t.textures[n].image);this.textures[n].source=new _d(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends sy{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class C1 extends dn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class oy extends dn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(t=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(yi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(yi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=yi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(s,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(t.matrixWorld),this.union(pl)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ea),ml.subVectors(this.max,ea),Ds.subVectors(t.a,ea),Us.subVectors(t.b,ea),Ns.subVectors(t.c,ea),Tr.subVectors(Us,Ds),Ar.subVectors(Ns,Us),Qr.subVectors(Ds,Ns);let n=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Qr.z,Qr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Qr.z,0,-Qr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Qr.y,Qr.x,0];return!Eh(n,Ds,Us,Ns,ml)||(n=[1,0,0,0,1,0,0,0,1],!Eh(n,Ds,Us,Ns,ml))?!1:(gl.crossVectors(Tr,Ar),n=[gl.x,gl.y,gl.z],Eh(n,Ds,Us,Ns,ml))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qi=[new D,new D,new D,new D,new D,new D,new D,new D],yi=new D,pl=new Ts,Ds=new D,Us=new D,Ns=new D,Tr=new D,Ar=new D,Qr=new D,ea=new D,ml=new D,gl=new D,ts=new D;function Eh(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){ts.fromArray(e,s);const a=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),l=t.dot(ts),c=n.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ay=new Ts,na=new D,Th=new D;class As{constructor(t=new D,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):ay.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);const n=na.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(na,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(Th)),this.expandByPoint(na.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const tr=new D,Ah=new D,vl=new D,Cr=new D,Ch=new D,_l=new D,Rh=new D;class Dc{constructor(t=new D,n=new D(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=tr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(tr.copy(this.origin).addScaledVector(this.direction,n),tr.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Ah.copy(t).add(n).multiplyScalar(.5),vl.copy(n).sub(t).normalize(),Cr.copy(this.origin).sub(Ah);const s=t.distanceTo(n)*.5,o=-this.direction.dot(vl),a=Cr.dot(this.direction),l=-Cr.dot(vl),c=Cr.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ah).addScaledVector(vl,f),d}intersectSphere(t,n){tr.subVectors(t.center,this.origin);const i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,tr)!==null}intersectTriangle(t,n,i,r,s){Ch.subVectors(n,t),_l.subVectors(i,t),Rh.crossVectors(Ch,_l);let o=this.direction.dot(Rh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cr.subVectors(this.origin,t);const l=a*this.direction.dot(_l.crossVectors(Cr,_l));if(l<0)return null;const c=a*this.direction.dot(Ch.cross(Cr));if(c<0||l+c>o)return null;const h=-a*Cr.dot(Rh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,n,i,r,s,o,a,l,c,h,u,f,d,g,v,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,v,m)}set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,r=1/Fs.setFromMatrixColumn(t,0).length(),s=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=d+g*c,n[5]=f-v*c,n[9]=-a*l,n[2]=v-f*c,n[6]=g+d*c,n[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;n[0]=f+v*a,n[4]=g*a-d,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=d*a-g,n[6]=v+f*a,n[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;n[0]=f-v*a,n[4]=-o*u,n[8]=g+d*a,n[1]=d+g*a,n[5]=o*h,n[9]=v-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;n[0]=l*h,n[4]=g*c-d,n[8]=f*c+v,n[1]=l*u,n[5]=v*c+f,n[9]=d*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;n[0]=l*h,n[4]=v-f*u,n[8]=g*u+d,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*u+g,n[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=f*u+v,n[5]=o*h,n[9]=d*u-g,n[2]=g*u-d,n[6]=a*h,n[10]=v*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ly,t,cy)}lookAt(t,n,i){const r=this.elements;return Bn.subVectors(t,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Rr.crossVectors(i,Bn),Rr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Rr.crossVectors(i,Bn)),Rr.normalize(),xl.crossVectors(Bn,Rr),r[0]=Rr.x,r[4]=xl.x,r[8]=Bn.x,r[1]=Rr.y,r[5]=xl.y,r[9]=Bn.y,r[2]=Rr.z,r[6]=xl.z,r[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],S=i[3],b=i[7],x=i[11],L=i[15],A=r[0],C=r[4],R=r[8],w=r[12],_=r[1],I=r[5],N=r[9],B=r[13],W=r[2],O=r[6],H=r[10],X=r[14],z=r[3],et=r[7],ot=r[11],at=r[15];return s[0]=o*A+a*_+l*W+c*z,s[4]=o*C+a*I+l*O+c*et,s[8]=o*R+a*N+l*H+c*ot,s[12]=o*w+a*B+l*X+c*at,s[1]=h*A+u*_+f*W+d*z,s[5]=h*C+u*I+f*O+d*et,s[9]=h*R+u*N+f*H+d*ot,s[13]=h*w+u*B+f*X+d*at,s[2]=g*A+v*_+m*W+p*z,s[6]=g*C+v*I+m*O+p*et,s[10]=g*R+v*N+m*H+p*ot,s[14]=g*w+v*B+m*X+p*at,s[3]=S*A+b*_+x*W+L*z,s[7]=S*C+b*I+x*O+L*et,s[11]=S*R+b*N+x*H+L*ot,s[15]=S*w+b*B+x*X+L*at,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+v*(+n*l*d-n*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+n*c*u-n*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-n*l*u+n*a*f+r*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,L=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,A=n*S+i*b+r*x+s*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=S*C,t[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*C,t[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*C,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*C,t[4]=b*C,t[5]=(h*m*s-g*f*s+g*r*d-n*m*d-h*r*p+n*f*p)*C,t[6]=(g*l*s-o*m*s-g*r*c+n*m*c+o*r*p-n*l*p)*C,t[7]=(o*f*s-h*l*s+h*r*c-n*f*c-o*r*d+n*l*d)*C,t[8]=x*C,t[9]=(g*u*s-h*v*s-g*i*d+n*v*d+h*i*p-n*u*p)*C,t[10]=(o*v*s-g*a*s+g*i*c-n*v*c-o*i*p+n*a*p)*C,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*d-n*a*d)*C,t[12]=L*C,t[13]=(h*v*r-g*u*r+g*i*f-n*v*f-h*i*m+n*u*m)*C,t[14]=(g*a*r-o*v*r-g*i*l+n*v*l+o*i*m-n*a*m)*C,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*f+n*a*f)*C,this}scale(t){const n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,S=l*c,b=l*h,x=l*u,L=i.x,A=i.y,C=i.z;return r[0]=(1-(v+p))*L,r[1]=(d+x)*L,r[2]=(g-b)*L,r[3]=0,r[4]=(d-x)*A,r[5]=(1-(f+p))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(g+b)*C,r[9]=(m-S)*C,r[10]=(1-(f+v))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){const r=this.elements;let s=Fs.set(r[0],r[1],r[2]).length();const o=Fs.set(r[4],r[5],r[6]).length(),a=Fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Mi.copy(this);const c=1/s,h=1/o,u=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,n.setFromRotationMatrix(Mi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=Vi,l=!1){const c=this.elements,h=2*s/(n-t),u=2*s/(i-r),f=(n+t)/(n-t),d=(i+r)/(i-r);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===Vi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===dc)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=Vi,l=!1){const c=this.elements,h=2/(n-t),u=2/(i-r),f=-(n+t)/(n-t),d=-(i+r)/(i-r);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===Vi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===dc)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Fs=new D,Mi=new me,ly=new D(0,0,0),cy=new D(1,1,1),Rr=new D,xl=new D,Bn=new D,bm=new me,wm=new Go;class qi{constructor(t=0,n=0,i=0,r=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return bm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return wm.setFromEuler(this),this.setFromQuaternion(wm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class xd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hy=0;const Em=new D,Os=new Go,er=new me,yl=new D,ia=new D,uy=new D,fy=new Go,Tm=new D(1,0,0),Am=new D(0,1,0),Cm=new D(0,0,1),Rm={type:"added"},dy={type:"removed"},Bs={type:"childadded",child:null},Ph={type:"childremoved",child:null};class Ze extends Vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new D,n=new qi,i=new Go,r=new D(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Os.setFromAxisAngle(t,n),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,n){return Os.setFromAxisAngle(t,n),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Tm,t)}rotateY(t){return this.rotateOnAxis(Am,t)}rotateZ(t){return this.rotateOnAxis(Cm,t)}translateOnAxis(t,n){return Em.copy(t).applyQuaternion(this.quaternion),this.position.add(Em.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Tm,t)}translateY(t){return this.translateOnAxis(Am,t)}translateZ(t){return this.translateOnAxis(Cm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?yl.copy(t):yl.set(t,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(ia,yl,this.up):er.lookAt(yl,ia,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),Os.setFromRotationMatrix(er),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rm),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(dy),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),er.multiply(t.parent.matrixWorld)),t.applyMatrix4(er),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rm),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,uy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,fy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ze.DEFAULT_UP=new D(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new D,nr=new D,Lh=new D,ir=new D,ks=new D,zs=new D,Pm=new D,Ih=new D,Dh=new D,Uh=new D,Nh=new we,Fh=new we,Oh=new we;class hi{constructor(t=new D,n=new D,i=new D){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),Si.subVectors(t,n),r.cross(Si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){Si.subVectors(r,n),nr.subVectors(i,n),Lh.subVectors(t,n);const o=Si.dot(Si),a=Si.dot(nr),l=Si.dot(Lh),c=nr.dot(nr),h=nr.dot(Lh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(o,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return Nh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Nh.fromBufferAttribute(t,n),Fh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Nh,s.x),o.addScaledVector(Fh,s.y),o.addScaledVector(Oh,s.z),o}static isFrontFacing(t,n,i,r){return Si.subVectors(i,n),nr.subVectors(t,n),Si.cross(nr).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Si.cross(nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return hi.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return hi.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,r=this.b,s=this.c;let o,a;ks.subVectors(r,i),zs.subVectors(s,i),Ih.subVectors(t,i);const l=ks.dot(Ih),c=zs.dot(Ih);if(l<=0&&c<=0)return n.copy(i);Dh.subVectors(t,r);const h=ks.dot(Dh),u=zs.dot(Dh);if(h>=0&&u<=h)return n.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(ks,o);Uh.subVectors(t,s);const d=ks.dot(Uh),g=zs.dot(Uh);if(g>=0&&d<=g)return n.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(zs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Pm.subVectors(s,r),a=(u-h)/(u-h+(d-g)),n.copy(r).addScaledVector(Pm,a);const p=1/(m+v+f);return o=v*p,a=f*p,n.copy(i).addScaledVector(ks,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const R1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function Bh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Ht{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=he.workingColorSpace){if(t=gd(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Bh(o,s,t+1/3),this.g=Bh(o,s,t),this.b=Bh(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,n=un){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=un){const i=R1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return he.workingToColorSpace(mn.copy(this),t),Math.round(re(mn.r*255,0,255))*65536+Math.round(re(mn.g*255,0,255))*256+Math.round(re(mn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(mn.copy(this),n);const i=mn.r,r=mn.g,s=mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(mn.copy(this),n),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=un){he.workingToColorSpace(mn.copy(this),t);const n=mn.r,i=mn.g,r=mn.b;return t!==un?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(Pr),this.setHSL(Pr.h+t,Pr.s+n,Pr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Pr),t.getHSL(Ml);const i=Aa(Pr.h,Ml.h,n),r=Aa(Pr.s,Ml.s,n),s=Aa(Pr.l,Ml.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Ht;Ht.NAMES=R1;let py=0;class qr extends Vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=gs,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Ru,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==Mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cu&&(i.blendSrc=this.blendSrc),this.blendDst!==Ru&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class In extends qr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=h1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new D,Sl=new rt;let my=0;class ve{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:my++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Sl.fromBufferAttribute(this,n),Sl.applyMatrix3(t),this.setXY(n,Sl.x,Sl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix3(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix4(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyNormalMatrix(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.transformDirection(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=wi(n,this.array)),n}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=wi(n,this.array)),n}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=wi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=wi(n,this.array)),n}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pf&&(t.usage=this.usage),t}}class P1 extends ve{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class L1 extends ve{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class de extends ve{constructor(t,n,i){super(new Float32Array(t),n,i)}}let gy=0;const ni=new me,kh=new Ze,Vs=new D,kn=new Ts,ra=new Ts,ln=new D;class Fe extends Vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A1(t)?L1:P1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ee().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,n,i){return ni.makeTranslation(t,n,i),this.applyMatrix4(ni),this}scale(t,n,i){return ni.makeScale(t,n,i),this.applyMatrix4(ni),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(i,3))}else{const i=Math.min(t.length,n.count);for(let r=0;r<i;r++){const s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(kn.min,ra.min),kn.expandByPoint(ln),ln.addVectors(kn.max,ra.max),kn.expandByPoint(ln)):(kn.expandByPoint(ra.min),kn.expandByPoint(ra.max))}kn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)ln.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ln));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),ln.add(Vs)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new D,l[R]=new D;const c=new D,h=new D,u=new D,f=new rt,d=new rt,g=new rt,v=new D,m=new D;function p(R,w,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,_),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(v),a[w].add(v),a[_].add(v),l[R].add(m),l[w].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,w=S.length;R<w;++R){const _=S[R],I=_.start,N=_.count;for(let B=I,W=I+N;B<W;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const b=new D,x=new D,L=new D,A=new D;function C(R){L.fromBufferAttribute(r,R),A.copy(L);const w=a[R];b.copy(w),b.sub(L.multiplyScalar(L.dot(w))).normalize(),x.crossVectors(A,w);const I=x.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,w=S.length;R<w;++R){const _=S[R],I=_.start,N=_.count;for(let B=I,W=I+N;B<W;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,v),o.fromBufferAttribute(n,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)ln.fromBufferAttribute(t,n),ln.normalize(),t.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Fe,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lm=new me,es=new Dc,bl=new As,Im=new D,wl=new D,El=new D,Tl=new D,zh=new D,Al=new D,Dm=new D,Cl=new D;class se extends Ze{constructor(t=new Fe,n=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Al.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(zh.fromBufferAttribute(u,t),o?Al.addScaledVector(zh,h):Al.addScaledVector(zh.sub(n),h))}n.add(Al)}return n}raycast(t,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),es.copy(t.ray).recast(t.near),!(bl.containsPoint(es.origin)===!1&&(es.intersectSphere(bl,Im)===null||es.origin.distanceToSquared(Im)>(t.far-t.near)**2))&&(Lm.copy(s).invert(),es.copy(t.ray).applyMatrix4(Lm),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,es)))}_computeIntersections(t,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,L=b;x<L;x+=3){const A=a.getX(x),C=a.getX(x+1),R=a.getX(x+2);r=Rl(this,p,t,i,c,h,u,A,C,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const S=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);r=Rl(this,o,t,i,c,h,u,S,b,x),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,L=b;x<L;x+=3){const A=x,C=x+1,R=x+2;r=Rl(this,p,t,i,c,h,u,A,C,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const S=m,b=m+1,x=m+2;r=Rl(this,o,t,i,c,h,u,S,b,x),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function vy(e,t,n,i,r,s,o,a){let l;if(t.side===En?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Mr,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(Cl);return c<n.near||c>n.far?null:{distance:c,point:Cl.clone(),object:e}}function Rl(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,wl),e.getVertexPosition(l,El),e.getVertexPosition(c,Tl);const h=vy(e,t,n,i,wl,El,Tl,Dm);if(h){const u=new D;hi.getBarycoord(Dm,wl,El,Tl,u),r&&(h.uv=hi.getInterpolatedAttribute(r,a,l,c,u,new rt)),s&&(h.uv1=hi.getInterpolatedAttribute(s,a,l,c,u,new rt)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};hi.getNormal(wl,El,Tl,f.normal),h.face=f,h.barycoord=u}return h}class Ho extends Fe{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,n,t,o,s,0),g("z","y","x",1,-1,i,n,-t,o,s,1),g("x","z","y",1,1,t,i,n,r,o,2),g("x","z","y",1,-1,t,i,-n,r,o,3),g("x","y","z",1,-1,t,n,i,r,s,4),g("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(v,m,p,S,b,x,L,A,C,R,w){const _=x/C,I=L/R,N=x/2,B=L/2,W=A/2,O=C+1,H=R+1;let X=0,z=0;const et=new D;for(let ot=0;ot<H;ot++){const at=ot*I-B;for(let xt=0;xt<O;xt++){const yt=xt*_-N;et[v]=yt*S,et[m]=at*b,et[p]=W,c.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=A>0?1:-1,h.push(et.x,et.y,et.z),u.push(xt/C),u.push(1-ot/R),X+=1}}for(let ot=0;ot<R;ot++)for(let at=0;at<C;at++){const xt=f+at+O*ot,yt=f+at+O*(ot+1),kt=f+(at+1)+O*(ot+1),At=f+(at+1)+O*ot;l.push(xt,yt,At),l.push(yt,kt,At),z+=6}a.addGroup(d,z,w),d+=z,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Eo(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function bn(e){const t={};for(let n=0;n<e.length;n++){const i=Eo(e[n]);for(const r in i)t[r]=i[r]}return t}function _y(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function I1(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Ga={clone:Eo,merge:bn};var xy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends qr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xy,this.fragmentShader=yy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Eo(t.uniforms),this.uniformsGroups=_y(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class D1 extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new D,Um=new rt,Nm=new rt;class Hn extends D1{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z)}getViewSize(t,n){return this.getViewBounds(t,Um,Nm),n.subVectors(Nm,Um)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Gs=-90,Hs=1;class My extends Ze{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Hn(Gs,Hs,t,n);r.layers=this.layers,this.add(r);const s=new Hn(Gs,Hs,t,n);s.layers=this.layers,this.add(s);const o=new Hn(Gs,Hs,t,n);o.layers=this.layers,this.add(o);const a=new Hn(Gs,Hs,t,n);a.layers=this.layers,this.add(a);const l=new Hn(Gs,Hs,t,n);l.layers=this.layers,this.add(l);const c=new Hn(Gs,Hs,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class U1 extends dn{constructor(t=[],n=So,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sy extends pi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new U1(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ho(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:Eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:mr});s.uniforms.tEquirect.value=n;const o=new se(r,s),a=n.minFilter;return n.minFilter===ur&&(n.minFilter=fi),new My(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}}class fn extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const by={type:"move"};class Vh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=n.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(by)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class yd{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=n}clone(){return new yd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wy extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ey{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=pf,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new D;class pc{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix4(t),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyNormalMatrix(t),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.transformDirection(t),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=wi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=wi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=wi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=wi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ve(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gi extends qr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ws;const sa=new D,Xs=new D,Ys=new D,qs=new rt,oa=new rt,N1=new me,Pl=new D,aa=new D,Ll=new D,Fm=new rt,Gh=new rt,Om=new rt;class fr extends Ze{constructor(t=new Gi){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Fe;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ey(n,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new pc(i,3,0,!1)),Ws.setAttribute("uv",new pc(i,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),N1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-Ys.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Il(Pl.set(-.5,-.5,0),Ys,o,Xs,r,s),Il(aa.set(.5,-.5,0),Ys,o,Xs,r,s),Il(Ll.set(.5,.5,0),Ys,o,Xs,r,s),Fm.set(0,0),Gh.set(1,0),Om.set(1,1);let a=t.ray.intersectTriangle(Pl,aa,Ll,!1,sa);if(a===null&&(Il(aa.set(-.5,.5,0),Ys,o,Xs,r,s),Gh.set(0,1),a=t.ray.intersectTriangle(Pl,Ll,aa,!1,sa),a===null))return;const l=t.ray.origin.distanceTo(sa);l<t.near||l>t.far||n.push({distance:l,point:sa.clone(),uv:hi.getInterpolation(sa,Pl,aa,Ll,Fm,Gh,Om,new rt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Il(e,t,n,i,r,s){qs.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(oa.x=s*qs.x-r*qs.y,oa.y=r*qs.x+s*qs.y):oa.copy(qs),e.copy(t),e.x+=oa.x,e.y+=oa.y,e.applyMatrix4(N1)}class Ty extends dn{constructor(t=null,n=1,i=1,r,s,o,a,l,c=Xn,h=Xn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bm extends ve{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $s=new me,km=new me,Dl=[],zm=new Ts,Ay=new me,la=new se,ca=new As;class ha extends se{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Bm(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ay)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$s),zm.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(zm)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$s),ca.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(ca)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,n){const i=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,$s),km.multiplyMatrices(i,$s),la.matrixWorld=km,la.raycast(t,Dl);for(let o=0,a=Dl.length;o<a;o++){const l=Dl[o];l.instanceId=s,l.object=this,n.push(l)}Dl.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Bm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ty(new Float32Array(r*this.count),r,this.count,fd,zi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hh=new D,Cy=new D,Ry=new ee;class os{constructor(t=new D(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const r=Hh.subVectors(i,n).cross(Cy.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Ry.getNormalMatrix(t),r=this.coplanarPoint(Hh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new As,Py=new rt(.5,.5),Ul=new D;class Md{constructor(t=new os,n=new os,i=new os,r=new os,s=new os,o=new os){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Vi,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],S=s[12],b=s[13],x=s[14],L=s[15];if(r[0].setComponents(c-o,d-h,p-g,L-S).normalize(),r[1].setComponents(c+o,d+h,p+g,L+S).normalize(),r[2].setComponents(c+a,d+u,p+v,L+b).normalize(),r[3].setComponents(c-a,d-u,p-v,L-b).normalize(),i)r[4].setComponents(l,f,m,x).normalize(),r[5].setComponents(c-l,d-f,p-m,L-x).normalize();else if(r[4].setComponents(c-l,d-f,p-m,L-x).normalize(),n===Vi)r[5].setComponents(c+l,d+f,p+m,L+x).normalize();else if(n===dc)r[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);const n=Py.distanceTo(t.center);return ns.radius=.7071067811865476+n,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){const n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ul.x=r.normal.x>0?t.max.x:t.min.x,Ul.y=r.normal.y>0?t.max.y:t.min.y,Ul.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class F1 extends qr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mc=new D,gc=new D,Vm=new me,ua=new Dc,Nl=new As,Wh=new D,Gm=new D;class Ly extends Ze{constructor(t=new Fe,n=new F1){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)mc.fromBufferAttribute(n,r-1),gc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=mc.distanceTo(gc);t.setAttribute("lineDistance",new de(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),Nl.radius+=s,t.ray.intersectsSphere(Nl)===!1)return;Vm.copy(r).invert(),ua.copy(t.ray).applyMatrix4(Vm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),S=h.getX(v+1),b=Fl(this,t,ua,l,p,S,v);b&&n.push(b)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=Fl(this,t,ua,l,v,m,g-1);p&&n.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=Fl(this,t,ua,l,v,v+1,v);p&&n.push(p)}if(this.isLineLoop){const v=Fl(this,t,ua,l,g-1,d,g-1);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Fl(e,t,n,i,r,s,o){const a=e.geometry.attributes.position;if(mc.fromBufferAttribute(a,r),gc.fromBufferAttribute(a,s),n.distanceSqToSegment(mc,gc,Wh,Gm)>i)return;Wh.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(Wh);if(!(c<t.near||c>t.far))return{distance:c,point:Gm.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}class O1 extends qr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hm=new me,mf=new Dc,Ol=new As,Bl=new D;class li extends Ze{constructor(t=new Fe,n=new O1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=s,t.ray.intersectsSphere(Ol)===!1)return;Hm.copy(r).invert(),mf.copy(t.ray).applyMatrix4(Hm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);Bl.fromBufferAttribute(u,m),Wm(Bl,m,l,r,t,n,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Bl.fromBufferAttribute(u,g),Wm(Bl,g,l,r,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wm(e,t,n,i,r,s,o){const a=mf.distanceSqToPoint(e);if(a<n){const l=new D;mf.closestPointToPoint(e,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Sd extends dn{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class B1 extends dn{constructor(t,n,i=Ms,r,s,o,a=Xn,l=Xn,c,h=Oa,u=1){if(h!==Oa&&h!==Ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _d(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class k1 extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class bd extends Fe{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new D,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=n;u++,f+=3){const d=i+u/n*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wd extends Fe{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(s.slice(),3)),this.setAttribute("uv",new de(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new D,x=new D,L=new D;for(let A=0;A<n.length;A+=3)d(n[A+0],b),d(n[A+1],x),d(n[A+2],L),l(b,x,L,S)}function l(S,b,x,L){const A=L+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const w=S.clone().lerp(x,R/A),_=b.clone().lerp(x,R/A),I=A-R;for(let N=0;N<=I;N++)N===0&&R===A?C[R][N]=w:C[R][N]=w.clone().lerp(_,N/I)}for(let R=0;R<A;R++)for(let w=0;w<2*(A-R)-1;w++){const _=Math.floor(w/2);w%2===0?(f(C[R][_+1]),f(C[R+1][_]),f(C[R][_])):(f(C[R][_+1]),f(C[R+1][_+1]),f(C[R+1][_]))}}function c(S){const b=new D;for(let x=0;x<s.length;x+=3)b.x=s[x+0],b.y=s[x+1],b.z=s[x+2],b.normalize().multiplyScalar(S),s[x+0]=b.x,s[x+1]=b.y,s[x+2]=b.z}function h(){const S=new D;for(let b=0;b<s.length;b+=3){S.x=s[b+0],S.y=s[b+1],S.z=s[b+2];const x=m(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;o.push(x,1-L)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const b=o[S+0],x=o[S+2],L=o[S+4],A=Math.max(b,x,L),C=Math.min(b,x,L);A>.9&&C<.1&&(b<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function d(S,b){const x=S*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function g(){const S=new D,b=new D,x=new D,L=new D,A=new rt,C=new rt,R=new rt;for(let w=0,_=0;w<s.length;w+=9,_+=6){S.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),A.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),L.copy(S).add(b).add(x).divideScalar(3);const I=m(L);v(A,_+0,S,I),v(C,_+2,b,I),v(R,_+4,x,I)}}function v(S,b,x,L){L<0&&S.x===1&&(o[b]=S.x-1),x.x===0&&x.z===0&&(o[b]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wd(t.vertices,t.indices,t.radius,t.details)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,n){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new rt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){const i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new me;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(re(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(re(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ed extends Ki{constructor(t=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new rt){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Iy extends Ed{constructor(t,n,i,r,s,o){super(t,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Td(){let e=0,t=0,n=0,i=0;function r(s,o,a,l){e=s,t=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return e+t*s+n*o+i*a}}}const kl=new D,Xh=new Td,Yh=new Td,qh=new Td;class Dy extends Ki{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new D){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(kl.subVectors(r[0],r[1]).add(r[0]),c=kl);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(kl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=kl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Yh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),qh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),qh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Xh.calc(l),Yh.calc(l),qh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xm(e,t,n,i,r){const s=(i-t)*.5,o=(r-n)*.5,a=e*e,l=e*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*e+n}function Uy(e,t){const n=1-e;return n*n*t}function Ny(e,t){return 2*(1-e)*e*t}function Fy(e,t){return e*e*t}function Ca(e,t,n,i){return Uy(e,t)+Ny(e,n)+Fy(e,i)}function Oy(e,t){const n=1-e;return n*n*n*t}function By(e,t){const n=1-e;return 3*n*n*e*t}function ky(e,t){return 3*(1-e)*e*e*t}function zy(e,t){return e*e*e*t}function Ra(e,t,n,i,r){return Oy(e,t)+By(e,n)+ky(e,i)+zy(e,r)}class z1 extends Ki{constructor(t=new rt,n=new rt,i=new rt,r=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new rt){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(t,r.x,s.x,o.x,a.x),Ra(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vy extends Ki{constructor(t=new D,n=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new D){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(t,r.x,s.x,o.x,a.x),Ra(t,r.y,s.y,o.y,a.y),Ra(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class V1 extends Ki{constructor(t=new rt,n=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new rt){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new rt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gy extends Ki{constructor(t=new D,n=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new D){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new D){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G1 extends Ki{constructor(t=new rt,n=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new rt){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(t,r.x,s.x,o.x),Ca(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hy extends Ki{constructor(t=new D,n=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new D){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(t,r.x,s.x,o.x),Ca(t,r.y,s.y,o.y),Ca(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class H1 extends Ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new rt){const i=n,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Xm(a,l.x,c.x,h.x,u.x),Xm(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new rt().fromArray(r))}return this}}var gf=Object.freeze({__proto__:null,ArcCurve:Iy,CatmullRomCurve3:Dy,CubicBezierCurve:z1,CubicBezierCurve3:Vy,EllipseCurve:Ed,LineCurve:V1,LineCurve3:Gy,QuadraticBezierCurve:G1,QuadraticBezierCurve3:Hy,SplineCurve:H1});class Wy extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gf[i](n,t))}return this}getPoint(t,n){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(new gf[r.type]().fromJSON(r))}return this}}class Ym extends Wy{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const i=new V1(this.currentPoint.clone(),new rt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,r){const s=new G1(this.currentPoint.clone(),new rt(t,n),new rt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,n,i,r,s,o){const a=new z1(this.currentPoint.clone(),new rt(t,n),new rt(i,r),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),i=new H1(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,n+l,i,r,s,o),this}absarc(t,n,i,r,s,o){return this.absellipse(t,n,i,i,r,s,o),this}ellipse(t,n,i,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,r,s,o,a,l),this}absellipse(t,n,i,r,s,o,a,l){const c=new Ed(t,n,i,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Uc extends Ym{constructor(t){super(t),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(new Ym().fromJSON(r))}return this}}function Xy(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let s=W1(e,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Ky(e,t,s,n)),e.length>80*n){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=n;f<r;f+=n){const d=e[f],g=e[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ha(s,o,n,a,l,c,0),o}function W1(e,t,n,i,r){let s;if(r===a3(e,t,n,i)>0)for(let o=t;o<n;o+=i)s=qm(o/i|0,e[o],e[o+1],s);else for(let o=n-i;o>=t;o-=i)s=qm(o/i|0,e[o],e[o+1],s);return s&&To(s,s.next)&&(Xa(s),s=s.next),s}function Ss(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(To(n,n.next)||Ge(n.prev,n,n.next)===0)){if(Xa(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ha(e,t,n,i,r,s,o){if(!e)return;!o&&s&&e3(e,i,r,s);let a=e;for(;e.prev!==e.next;){const l=e.prev,c=e.next;if(s?qy(e,i,r,s):Yy(e)){t.push(l.i,e.i,c.i),Xa(e),e=c.next,a=c.next;continue}if(e=c,e===a){o?o===1?(e=$y(Ss(e),t),Ha(e,t,n,i,r,s,2)):o===2&&jy(e,t,n,i,r,s):Ha(Ss(e),t,n,i,r,s,1);break}}}function Yy(e){const t=e.prev,n=e,i=e.next;if(Ge(t,n,i)>=0)return!1;const r=t.x,s=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Sa(r,a,s,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qy(e,t,n,i){const r=e.prev,s=e,o=e.next;if(Ge(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=vf(d,g,t,n,i),S=vf(v,m,t,n,i);let b=e.prevZ,x=e.nextZ;for(;b&&b.z>=p&&x&&x.z<=S;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Sa(a,h,l,u,c,f,b.x,b.y)&&Ge(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Sa(a,h,l,u,c,f,x.x,x.y)&&Ge(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Sa(a,h,l,u,c,f,b.x,b.y)&&Ge(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Sa(a,h,l,u,c,f,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $y(e,t){let n=e;do{const i=n.prev,r=n.next.next;!To(i,r)&&Y1(i,n,n.next,r)&&Wa(i,r)&&Wa(r,i)&&(t.push(i.i,n.i,r.i),Xa(n),Xa(n.next),n=e=r),n=n.next}while(n!==e);return Ss(n)}function jy(e,t,n,i,r,s){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r3(o,a)){let l=q1(o,a);o=Ss(o,o.next),l=Ss(l,l.next),Ha(o,t,n,i,r,s,0),Ha(l,t,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==e)}function Ky(e,t,n,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,l=s<o-1?t[s+1]*i:e.length,c=W1(e,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(i3(c))}r.sort(Zy);for(let s=0;s<r.length;s++)n=Jy(r[s],n);return n}function Zy(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){const i=(e.next.y-e.y)/(e.next.x-e.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}return n}function Jy(e,t){const n=Qy(e,t);if(!n)return t;const i=q1(n,e);return Ss(i,i.next),Ss(n,n.next)}function Qy(e,t){let n=t;const i=e.x,r=e.y;let s=-1/0,o;if(To(e,n))return n;do{if(To(e,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,o=n.x<n.next.x?n:n.next,u===i))return o}n=n.next}while(n!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&X1(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);Wa(n,e)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&t3(o,n)))&&(o=n,h=u)}n=n.next}while(n!==a);return o}function t3(e,t){return Ge(e.prev,e,t.prev)<0&&Ge(t.next,e,e.next)<0}function e3(e,t,n,i){let r=e;do r.z===0&&(r.z=vf(r.x,r.y,t,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==e);r.prevZ.nextZ=null,r.prevZ=null,n3(r)}function n3(e){let t,n=1;do{let i=e,r;e=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:e=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(t>1);return e}function vf(e,t,n,i,r){return e=(e-n)*r|0,t=(t-i)*r|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function i3(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function X1(e,t,n,i,r,s,o,a){return(r-o)*(t-a)>=(e-o)*(s-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function Sa(e,t,n,i,r,s,o,a){return!(e===o&&t===a)&&X1(e,t,n,i,r,s,o,a)}function r3(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!s3(e,t)&&(Wa(e,t)&&Wa(t,e)&&o3(e,t)&&(Ge(e.prev,e,t.prev)||Ge(e,t.prev,t))||To(e,t)&&Ge(e.prev,e,e.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function To(e,t){return e.x===t.x&&e.y===t.y}function Y1(e,t,n,i){const r=Vl(Ge(e,t,n)),s=Vl(Ge(e,t,i)),o=Vl(Ge(n,i,e)),a=Vl(Ge(n,i,t));return!!(r!==s&&o!==a||r===0&&zl(e,n,t)||s===0&&zl(e,i,t)||o===0&&zl(n,e,i)||a===0&&zl(n,t,i))}function zl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Vl(e){return e>0?1:e<0?-1:0}function s3(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Y1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Wa(e,t){return Ge(e.prev,e,e.next)<0?Ge(e,t,e.next)>=0&&Ge(e,e.prev,t)>=0:Ge(e,t,e.prev)<0||Ge(e,e.next,t)<0}function o3(e,t){let n=e,i=!1;const r=(e.x+t.x)/2,s=(e.y+t.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function q1(e,t){const n=_f(e.i,e.x,e.y),i=_f(t.i,t.x,t.y),r=e.next,s=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function qm(e,t,n,i){const r=_f(e,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Xa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function _f(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a3(e,t,n,i){let r=0;for(let s=t,o=n-i;s<n;s+=i)r+=(e[o]-e[s])*(e[s+1]+e[o+1]),o=s;return r}class l3{static triangulate(t,n,i=2){return Xy(t,n,i)}}class ro{static area(t){const n=t.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return ro.area(t)<0}static triangulateShape(t,n){const i=[],r=[],s=[];$m(t),jm(i,t);let o=t.length;n.forEach($m);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,jm(i,n[l]);const a=l3.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function $m(e){const t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function jm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class el extends Fe{constructor(t=new Uc([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new de(r,3)),this.setAttribute("uv",new de(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1;let f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:d-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const p=n.extrudePath,S=n.UVGenerator!==void 0?n.UVGenerator:c3;let b,x=!1,L,A,C,R;p&&(b=p.getSpacedPoints(h),x=!0,f=!1,L=p.computeFrenetFrames(h,!1),A=new D,C=new D,R=new D),f||(m=0,d=0,g=0,v=0);const w=a.extractPoints(c);let _=w.shape;const I=w.holes;if(!ro.isClockWise(_)){_=_.reverse();for(let it=0,J=I.length;it<J;it++){const tt=I[it];ro.isClockWise(tt)&&(I[it]=tt.reverse())}}function B(it){const tt=10000000000000001e-36;let Q=it[0];for(let mt=1;mt<=it.length;mt++){const lt=mt%it.length,vt=it[lt],Ct=vt.x-Q.x,_t=vt.y-Q.y,T=Ct*Ct+_t*_t,y=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(Q.x),Math.abs(Q.y)),G=tt*y*y;if(T<=G){it.splice(lt,1),mt--;continue}Q=vt}}B(_),I.forEach(B);const W=I.length,O=_;for(let it=0;it<W;it++){const J=I[it];_=_.concat(J)}function H(it,J,tt){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(J,tt)}const X=_.length;function z(it,J,tt){let Q,mt,lt;const vt=it.x-J.x,Ct=it.y-J.y,_t=tt.x-it.x,T=tt.y-it.y,y=vt*vt+Ct*Ct,G=vt*T-Ct*_t;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(y),st=Math.sqrt(_t*_t+T*T),K=J.x-Ct/$,Ut=J.y+vt/$,dt=tt.x-T/st,Dt=tt.y+_t/st,Ot=((dt-K)*T-(Dt-Ut)*_t)/(vt*T-Ct*_t);Q=K+vt*Ot-it.x,mt=Ut+Ct*Ot-it.y;const ct=Q*Q+mt*mt;if(ct<=2)return new rt(Q,mt);lt=Math.sqrt(ct/2)}else{let $=!1;vt>Number.EPSILON?_t>Number.EPSILON&&($=!0):vt<-Number.EPSILON?_t<-Number.EPSILON&&($=!0):Math.sign(Ct)===Math.sign(T)&&($=!0),$?(Q=-Ct,mt=vt,lt=Math.sqrt(y)):(Q=vt,mt=Ct,lt=Math.sqrt(y/2))}return new rt(Q/lt,mt/lt)}const et=[];for(let it=0,J=O.length,tt=J-1,Q=it+1;it<J;it++,tt++,Q++)tt===J&&(tt=0),Q===J&&(Q=0),et[it]=z(O[it],O[tt],O[Q]);const ot=[];let at,xt=et.concat();for(let it=0,J=W;it<J;it++){const tt=I[it];at=[];for(let Q=0,mt=tt.length,lt=mt-1,vt=Q+1;Q<mt;Q++,lt++,vt++)lt===mt&&(lt=0),vt===mt&&(vt=0),at[Q]=z(tt[Q],tt[lt],tt[vt]);ot.push(at),xt=xt.concat(at)}let yt;if(m===0)yt=ro.triangulateShape(O,I);else{const it=[],J=[];for(let tt=0;tt<m;tt++){const Q=tt/m,mt=d*Math.cos(Q*Math.PI/2),lt=g*Math.sin(Q*Math.PI/2)+v;for(let vt=0,Ct=O.length;vt<Ct;vt++){const _t=H(O[vt],et[vt],lt);Lt(_t.x,_t.y,-mt),Q===0&&it.push(_t)}for(let vt=0,Ct=W;vt<Ct;vt++){const _t=I[vt];at=ot[vt];const T=[];for(let y=0,G=_t.length;y<G;y++){const $=H(_t[y],at[y],lt);Lt($.x,$.y,-mt),Q===0&&T.push($)}Q===0&&J.push(T)}}yt=ro.triangulateShape(it,J)}const kt=yt.length,At=g+v;for(let it=0;it<X;it++){const J=f?H(_[it],xt[it],At):_[it];x?(C.copy(L.normals[0]).multiplyScalar(J.x),A.copy(L.binormals[0]).multiplyScalar(J.y),R.copy(b[0]).add(C).add(A),Lt(R.x,R.y,R.z)):Lt(J.x,J.y,0)}for(let it=1;it<=h;it++)for(let J=0;J<X;J++){const tt=f?H(_[J],xt[J],At):_[J];x?(C.copy(L.normals[it]).multiplyScalar(tt.x),A.copy(L.binormals[it]).multiplyScalar(tt.y),R.copy(b[it]).add(C).add(A),Lt(R.x,R.y,R.z)):Lt(tt.x,tt.y,u/h*it)}for(let it=m-1;it>=0;it--){const J=it/m,tt=d*Math.cos(J*Math.PI/2),Q=g*Math.sin(J*Math.PI/2)+v;for(let mt=0,lt=O.length;mt<lt;mt++){const vt=H(O[mt],et[mt],Q);Lt(vt.x,vt.y,u+tt)}for(let mt=0,lt=I.length;mt<lt;mt++){const vt=I[mt];at=ot[mt];for(let Ct=0,_t=vt.length;Ct<_t;Ct++){const T=H(vt[Ct],at[Ct],Q);x?Lt(T.x,T.y+b[h-1].y,b[h-1].x+tt):Lt(T.x,T.y,u+tt)}}}j(),Z();function j(){const it=r.length/3;if(f){let J=0,tt=X*J;for(let Q=0;Q<kt;Q++){const mt=yt[Q];Et(mt[2]+tt,mt[1]+tt,mt[0]+tt)}J=h+m*2,tt=X*J;for(let Q=0;Q<kt;Q++){const mt=yt[Q];Et(mt[0]+tt,mt[1]+tt,mt[2]+tt)}}else{for(let J=0;J<kt;J++){const tt=yt[J];Et(tt[2],tt[1],tt[0])}for(let J=0;J<kt;J++){const tt=yt[J];Et(tt[0]+X*h,tt[1]+X*h,tt[2]+X*h)}}i.addGroup(it,r.length/3-it,0)}function Z(){const it=r.length/3;let J=0;pt(O,J),J+=O.length;for(let tt=0,Q=I.length;tt<Q;tt++){const mt=I[tt];pt(mt,J),J+=mt.length}i.addGroup(it,r.length/3-it,1)}function pt(it,J){let tt=it.length;for(;--tt>=0;){const Q=tt;let mt=tt-1;mt<0&&(mt=it.length-1);for(let lt=0,vt=h+m*2;lt<vt;lt++){const Ct=X*lt,_t=X*(lt+1),T=J+Q+Ct,y=J+mt+Ct,G=J+mt+_t,$=J+Q+_t;Zt(T,y,G,$)}}}function Lt(it,J,tt){l.push(it),l.push(J),l.push(tt)}function Et(it,J,tt){le(it),le(J),le(tt);const Q=r.length/3,mt=S.generateTopUV(i,r,Q-3,Q-2,Q-1);U(mt[0]),U(mt[1]),U(mt[2])}function Zt(it,J,tt,Q){le(it),le(J),le(Q),le(J),le(tt),le(Q);const mt=r.length/3,lt=S.generateSideWallUV(i,r,mt-6,mt-3,mt-2,mt-1);U(lt[0]),U(lt[1]),U(lt[3]),U(lt[1]),U(lt[2]),U(lt[3])}function le(it){r.push(l[it*3+0]),r.push(l[it*3+1]),r.push(l[it*3+2])}function U(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return h3(n,i,t)}static fromJSON(t,n){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=n[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new gf[r.type]().fromJSON(r)),new el(i,t.options)}}const c3={generateTopUV:function(e,t,n,i,r){const s=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new rt(s,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(e,t,n,i,r,s){const o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(f,1-g),new rt(v,1-p)]:[new rt(a,1-l),new rt(h,1-u),new rt(d,1-g),new rt(m,1-p)]}};function h3(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){const s=e[i];n.shapes.push(s.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class Ad extends Fe{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=re(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/n,u=new D,f=new rt,d=new D,g=new D,v=new D;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let S=0;S<=n;S++){const b=i+S*h*r,x=Math.sin(b),L=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*x,u.y=t[A].y,u.z=t[A].x*L,o.push(u.x,u.y,u.z),f.x=S/n,f.y=A/(t.length-1),a.push(f.x,f.y);const C=l[3*A+0]*x,R=l[3*A+1],w=l[3*A+0]*L;c.push(C,R,w)}}for(let S=0;S<n;S++)for(let b=0;b<t.length-1;b++){const x=b+S*t.length,L=x,A=x+t.length,C=x+t.length+1,R=x+1;s.push(L,A,R),s.push(C,R,A)}this.setIndex(s),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ad(t.points,t.segments,t.phiStart,t.phiLength)}}class Cd extends wd{constructor(t=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Cd(t.radius,t.detail)}}class xn extends Fe{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};const s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=n/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*f-o;for(let b=0;b<c;b++){const x=b*u-s;g.push(x,-S,0),v.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const b=S+c*p,x=S+c*(p+1),L=S+1+c*(p+1),A=S+1+c*p;d.push(b,x,A),d.push(x,L,A)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class bs extends Fe{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const S=[],b=p/i;let x=0;p===0&&o===0?x=.5/n:p===i&&l===Math.PI&&(x=-.5/n);for(let L=0;L<=n;L++){const A=L/n;u.x=-t*Math.cos(r+A*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+A*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-b),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<n;S++){const b=h[p][S+1],x=h[p][S],L=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&d.push(b,x,A),(p!==i-1||l<Math.PI)&&d.push(x,L,A)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class u3 extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zr extends qr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=E1,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xf extends zr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class f3 extends qr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ax,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class d3 extends qr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $h={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class p3{constructor(t,n,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const m3=new p3;class Rd{constructor(t){this.manager=t!==void 0?t:m3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){const i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Rd.DEFAULT_MATERIAL_NAME="__DEFAULT";const js=new WeakMap;class g3 extends Rd{constructor(t){super(t)}load(t,n,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=$h.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){n&&n(o),s.manager.itemEnd(t)},0);else{let u=js.get(o);u===void 0&&(u=[],js.set(o,u)),u.push({onLoad:n,onError:r})}return o}const a=za("img");function l(){h(),n&&n(this);const u=js.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}js.delete(this),s.manager.itemEnd(t)}function c(u){h(),r&&r(u),$h.remove(`image:${t}`);const f=js.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}js.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$h.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class v3 extends Rd{constructor(t){super(t)}load(t,n,i,r){const s=new dn,o=new g3(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}}class Pd extends Ze{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class _3 extends Pd{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const jh=new me,Km=new D,Zm=new D;class $1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Yi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Md,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,i=this.matrix;Km.setFromMatrixPosition(t.matrixWorld),n.position.copy(Km),Zm.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Zm),n.updateMatrixWorld(),jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Jm=new me,fa=new D,Kh=new D;class x3 extends $1{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,n=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),fa.setFromMatrixPosition(t.matrixWorld),i.position.copy(fa),Kh.copy(i.position),Kh.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Kh),i.updateMatrixWorld(),r.makeTranslation(-fa.x,-fa.y,-fa.z),Jm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jm,i.coordinateSystem,i.reversedDepth)}}class da extends Pd{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new x3}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ld extends D1{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class y3 extends $1{constructor(){super(new Ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class M3 extends Pd{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new y3}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class S3 extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class b3{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}const Qm=new me;class w3{constructor(t,n,i=0,r=1/0){this.ray=new Dc(t,n),this.near=i,this.far=r,this.camera=null,this.layers=new xd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Qm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qm),this}intersectObject(t,n=!0,i=[]){return yf(t,this,i,n),i.sort(t0),i}intersectObjects(t,n=!0,i=[]){for(let r=0,s=t.length;r<s;r++)yf(t[r],this,i,n);return i.sort(t0),i}}function t0(e,t){return e.distance-t.distance}function yf(e,t,n,i){let r=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(r=!1),r===!0&&i===!0){const s=e.children;for(let o=0,a=s.length;o<a;o++)yf(s[o],t,n,!0)}}function e0(e,t,n,i){const r=E3(i);switch(n){case S1:return e*t;case fd:return e*t/r.components*r.byteLength;case dd:return e*t/r.components*r.byteLength;case w1:return e*t*2/r.components*r.byteLength;case pd:return e*t*2/r.components*r.byteLength;case b1:return e*t*3/r.components*r.byteLength;case Ti:return e*t*4/r.components*r.byteLength;case md:return e*t*4/r.components*r.byteLength;case Ql:case tc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ec:case nc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zu:case Gu:return Math.max(e,16)*Math.max(t,8)/4;case ku:case Vu:return Math.max(e,8)*Math.max(t,8)/2;case Hu:case Wu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $u:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ju:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ku:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Qu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ef:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case of:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case af:case lf:case cf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case hf:case uf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ff:case df:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function E3(e){switch(e){case Yi:case _1:return{byteLength:1,components:1};case Na:case x1:case Hi:return{byteLength:2,components:1};case hd:case ud:return{byteLength:2,components:4};case Ms:case cd:case zi:return{byteLength:4,components:1};case y1:case M1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ad}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ad);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j1(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function T3(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var A3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C3=`#ifdef USE_ALPHAHASH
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
#endif`,R3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D3=`#ifdef USE_AOMAP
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
#endif`,U3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N3=`#ifdef USE_BATCHING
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
#endif`,F3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z3=`#ifdef USE_IRIDESCENCE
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
#endif`,V3=`#ifdef USE_BUMPMAP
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
#endif`,G3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K3=`#define PI 3.141592653589793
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
} // validated`,Z3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J3=`vec3 transformedNormal = objectNormal;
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
#endif`,Q3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iM="gl_FragColor = linearToOutputTexel( gl_FragColor );",rM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sM=`#ifdef USE_ENVMAP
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
#endif`,oM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,aM=`#ifdef USE_ENVMAP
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
#endif`,lM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pM=`#ifdef USE_GRADIENTMAP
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
}`,mM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_M=`uniform bool receiveShadow;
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
#endif`,xM=`#ifdef USE_ENVMAP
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
#endif`,yM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wM=`PhysicalMaterial material;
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
#endif`,EM=`struct PhysicalMaterial {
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
}`,TM=`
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
#endif`,AM=`#if defined( RE_IndirectDiffuse )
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
#endif`,CM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,UM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FM=`#if defined( USE_POINTS_UV )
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
#endif`,OM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GM=`#ifdef USE_MORPHTARGETS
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
#endif`,HM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$M=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jM=`#ifdef USE_NORMALMAP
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
#endif`,KM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uS=`float getShadowMask() {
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
}`,fS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dS=`#ifdef USE_SKINNING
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
#endif`,pS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_S=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yS=`#ifdef USE_TRANSMISSION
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
#endif`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AS=`uniform sampler2D t2D;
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
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`#include <common>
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
}`,DS=`#if DEPTH_PACKING == 3200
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
}`,US=`#define DISTANCE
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
}`,NS=`#define DISTANCE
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
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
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
}`,kS=`uniform vec3 diffuse;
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
}`,zS=`#include <common>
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
}`,VS=`uniform vec3 diffuse;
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
}`,GS=`#define LAMBERT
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
}`,HS=`#define LAMBERT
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
}`,WS=`#define MATCAP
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
}`,XS=`#define MATCAP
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
}`,YS=`#define NORMAL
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
}`,qS=`#define NORMAL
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
}`,$S=`#define PHONG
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
}`,jS=`#define PHONG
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
}`,KS=`#define STANDARD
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
}`,ZS=`#define STANDARD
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
}`,JS=`#define TOON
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
}`,QS=`#define TOON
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
}`,tb=`uniform float size;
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
}`,eb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:A3,alphahash_pars_fragment:C3,alphamap_fragment:R3,alphamap_pars_fragment:P3,alphatest_fragment:L3,alphatest_pars_fragment:I3,aomap_fragment:D3,aomap_pars_fragment:U3,batching_pars_vertex:N3,batching_vertex:F3,begin_vertex:O3,beginnormal_vertex:B3,bsdfs:k3,iridescence_fragment:z3,bumpmap_pars_fragment:V3,clipping_planes_fragment:G3,clipping_planes_pars_fragment:H3,clipping_planes_pars_vertex:W3,clipping_planes_vertex:X3,color_fragment:Y3,color_pars_fragment:q3,color_pars_vertex:$3,color_vertex:j3,common:K3,cube_uv_reflection_fragment:Z3,defaultnormal_vertex:J3,displacementmap_pars_vertex:Q3,displacementmap_vertex:tM,emissivemap_fragment:eM,emissivemap_pars_fragment:nM,colorspace_fragment:iM,colorspace_pars_fragment:rM,envmap_fragment:sM,envmap_common_pars_fragment:oM,envmap_pars_fragment:aM,envmap_pars_vertex:lM,envmap_physical_pars_fragment:xM,envmap_vertex:cM,fog_vertex:hM,fog_pars_vertex:uM,fog_fragment:fM,fog_pars_fragment:dM,gradientmap_pars_fragment:pM,lightmap_pars_fragment:mM,lights_lambert_fragment:gM,lights_lambert_pars_fragment:vM,lights_pars_begin:_M,lights_toon_fragment:yM,lights_toon_pars_fragment:MM,lights_phong_fragment:SM,lights_phong_pars_fragment:bM,lights_physical_fragment:wM,lights_physical_pars_fragment:EM,lights_fragment_begin:TM,lights_fragment_maps:AM,lights_fragment_end:CM,logdepthbuf_fragment:RM,logdepthbuf_pars_fragment:PM,logdepthbuf_pars_vertex:LM,logdepthbuf_vertex:IM,map_fragment:DM,map_pars_fragment:UM,map_particle_fragment:NM,map_particle_pars_fragment:FM,metalnessmap_fragment:OM,metalnessmap_pars_fragment:BM,morphinstance_vertex:kM,morphcolor_vertex:zM,morphnormal_vertex:VM,morphtarget_pars_vertex:GM,morphtarget_vertex:HM,normal_fragment_begin:WM,normal_fragment_maps:XM,normal_pars_fragment:YM,normal_pars_vertex:qM,normal_vertex:$M,normalmap_pars_fragment:jM,clearcoat_normal_fragment_begin:KM,clearcoat_normal_fragment_maps:ZM,clearcoat_pars_fragment:JM,iridescence_pars_fragment:QM,opaque_fragment:tS,packing:eS,premultiplied_alpha_fragment:nS,project_vertex:iS,dithering_fragment:rS,dithering_pars_fragment:sS,roughnessmap_fragment:oS,roughnessmap_pars_fragment:aS,shadowmap_pars_fragment:lS,shadowmap_pars_vertex:cS,shadowmap_vertex:hS,shadowmask_pars_fragment:uS,skinbase_vertex:fS,skinning_pars_vertex:dS,skinning_vertex:pS,skinnormal_vertex:mS,specularmap_fragment:gS,specularmap_pars_fragment:vS,tonemapping_fragment:_S,tonemapping_pars_fragment:xS,transmission_fragment:yS,transmission_pars_fragment:MS,uv_pars_fragment:SS,uv_pars_vertex:bS,uv_vertex:wS,worldpos_vertex:ES,background_vert:TS,background_frag:AS,backgroundCube_vert:CS,backgroundCube_frag:RS,cube_vert:PS,cube_frag:LS,depth_vert:IS,depth_frag:DS,distanceRGBA_vert:US,distanceRGBA_frag:NS,equirect_vert:FS,equirect_frag:OS,linedashed_vert:BS,linedashed_frag:kS,meshbasic_vert:zS,meshbasic_frag:VS,meshlambert_vert:GS,meshlambert_frag:HS,meshmatcap_vert:WS,meshmatcap_frag:XS,meshnormal_vert:YS,meshnormal_frag:qS,meshphong_vert:$S,meshphong_frag:jS,meshphysical_vert:KS,meshphysical_frag:ZS,meshtoon_vert:JS,meshtoon_frag:QS,points_vert:tb,points_frag:eb,shadow_vert:nb,shadow_frag:ib,sprite_vert:rb,sprite_frag:sb},St={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Oi={basic:{uniforms:bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:bn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:bn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:bn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:bn([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:bn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:bn([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:bn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:bn([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:bn([St.common,St.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:bn([St.lights,St.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Oi.physical={uniforms:bn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Gl={r:0,b:0,g:0},is=new qi,ob=new me;function ab(e,t,n,i,r,s,o){const a=new Ht(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?n:t).get(x)),x}function v(b){let x=!1;const L=g(b);L===null?p(a,l):L&&L.isColor&&(p(L,1),x=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(b,x){const L=g(x);L&&(L.isCubeTexture||L.mapping===Ic)?(h===void 0&&(h=new se(new Ho(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Eo(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),is.copy(x.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ob.makeRotationFromEuler(is)),h.material.toneMapped=he.getTransfer(L.colorSpace)!==ye,(u!==L||f!==L.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,u=L,f=L.version,d=e.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new se(new xn(2,2),new Ve({name:"BackgroundMaterial",uniforms:Eo(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=he.getTransfer(L.colorSpace)!==ye,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||f!==L.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=L,f=L.version,d=e.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,x){b.getRGB(Gl,I1(e)),i.buffers.color.setClear(Gl.r,Gl.g,Gl.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:v,addToRenderList:m,dispose:S}}function lb(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(_,I,N,B,W){let O=!1;const H=u(B,N,I);s!==H&&(s=H,c(s.object)),O=d(_,B,N,W),O&&g(_,B,N,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(_,I,N,B),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function c(_){return e.bindVertexArray(_)}function h(_){return e.deleteVertexArray(_)}function u(_,I,N){const B=N.wireframe===!0;let W=i[_.id];W===void 0&&(W={},i[_.id]=W);let O=W[I.id];O===void 0&&(O={},W[I.id]=O);let H=O[B];return H===void 0&&(H=f(l()),O[B]=H),H}function f(_){const I=[],N=[],B=[];for(let W=0;W<n;W++)I[W]=0,N[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,I,N,B){const W=s.attributes,O=I.attributes;let H=0;const X=N.getAttributes();for(const z in X)if(X[z].location>=0){const ot=W[z];let at=O[z];if(at===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),ot===void 0||ot.attribute!==at||at&&ot.data!==at.data)return!0;H++}return s.attributesNum!==H||s.index!==B}function g(_,I,N,B){const W={},O=I.attributes;let H=0;const X=N.getAttributes();for(const z in X)if(X[z].location>=0){let ot=O[z];ot===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));const at={};at.attribute=ot,ot&&ot.data&&(at.data=ot.data),W[z]=at,H++}s.attributes=W,s.attributesNum=H,s.index=B}function v(){const _=s.newAttributes;for(let I=0,N=_.length;I<N;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){const N=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;N[_]=1,B[_]===0&&(e.enableVertexAttribArray(_),B[_]=1),W[_]!==I&&(e.vertexAttribDivisor(_,I),W[_]=I)}function S(){const _=s.newAttributes,I=s.enabledAttributes;for(let N=0,B=I.length;N<B;N++)I[N]!==_[N]&&(e.disableVertexAttribArray(N),I[N]=0)}function b(_,I,N,B,W,O,H){H===!0?e.vertexAttribIPointer(_,I,N,W,O):e.vertexAttribPointer(_,I,N,B,W,O)}function x(_,I,N,B){v();const W=B.attributes,O=N.getAttributes(),H=I.defaultAttributeValues;for(const X in O){const z=O[X];if(z.location>=0){let et=W[X];if(et===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){const ot=et.normalized,at=et.itemSize,xt=t.get(et);if(xt===void 0)continue;const yt=xt.buffer,kt=xt.type,At=xt.bytesPerElement,j=kt===e.INT||kt===e.UNSIGNED_INT||et.gpuType===cd;if(et.isInterleavedBufferAttribute){const Z=et.data,pt=Z.stride,Lt=et.offset;if(Z.isInstancedInterleavedBuffer){for(let Et=0;Et<z.locationSize;Et++)p(z.location+Et,Z.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Et=0;Et<z.locationSize;Et++)m(z.location+Et);e.bindBuffer(e.ARRAY_BUFFER,yt);for(let Et=0;Et<z.locationSize;Et++)b(z.location+Et,at/z.locationSize,kt,ot,pt*At,(Lt+at/z.locationSize*Et)*At,j)}else{if(et.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)p(z.location+Z,et.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Z=0;Z<z.locationSize;Z++)m(z.location+Z);e.bindBuffer(e.ARRAY_BUFFER,yt);for(let Z=0;Z<z.locationSize;Z++)b(z.location+Z,at/z.locationSize,kt,ot,at*At,at/z.locationSize*Z*At,j)}}else if(H!==void 0){const ot=H[X];if(ot!==void 0)switch(ot.length){case 2:e.vertexAttrib2fv(z.location,ot);break;case 3:e.vertexAttrib3fv(z.location,ot);break;case 4:e.vertexAttrib4fv(z.location,ot);break;default:e.vertexAttrib1fv(z.location,ot)}}}}S()}function L(){R();for(const _ in i){const I=i[_];for(const N in I){const B=I[N];for(const W in B)h(B[W].object),delete B[W];delete I[N]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;const I=i[_.id];for(const N in I){const B=I[N];for(const W in B)h(B[W].object),delete B[W];delete I[N]}delete i[_.id]}function C(_){for(const I in i){const N=i[I];if(N[_.id]===void 0)continue;const B=N[_.id];for(const W in B)h(B[W].object),delete B[W];delete N[_.id]}}function R(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function cb(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];n.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hb(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Ti&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Yi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zi&&!R)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function ub(e){const t=this;let n=null,i=0,r=!1,s=!1;const o=new os,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const S=s?0:i,b=S*4;let x=p.clippingState||null;l.value=x,x=h(g,f,b,d);for(let L=0;L!==b;++L)x[L]=n[L];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=d;b!==v;++b,x+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function fb(e){let t=new WeakMap;function n(o,a){return a===uc?o.mapping=So:a===Ou&&(o.mapping=bo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===uc||a===Ou)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Sy(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const so=4,n0=[.125,.215,.35,.446,.526,.582],hs=20,Zh=new Ld,i0=new Ht;let Jh=null,Qh=0,tu=0,eu=!1;const as=(1+Math.sqrt(5))/2,Ks=1/as,r0=[new D(-as,Ks,0),new D(as,Ks,0),new D(-Ks,0,as),new D(Ks,0,as),new D(0,as,-Ks),new D(0,as,Ks),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],db=new D;class Mf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=db}=s;Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jh,Qh,tu),this._renderer.xr.enabled=eu,t.scissorTest=!1,Hl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===So||t.mapping===bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Hi,format:Ti,colorSpace:wo,depthBuffer:!1},r=s0(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s0(t,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pb(s)),this._blurMaterial=mb(s,t,n)}return r}_compileMaterial(t){const n=new se(this._lodPlanes[0],t);this._renderer.compile(n,Zh)}_sceneToCubeUV(t,n,i,r,s){const l=new Hn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(i0),u.toneMapping=kr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new In({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),m=new se(new Ho,v);let p=!1;const S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,p=!0):(v.color.copy(i0),p=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));const L=this._cubeSize;Hl(r,x*L,b>2?L:0,L,L),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===So||t.mapping===bo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Hl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Zh)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=r0[(r-s-1)%r0.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*hs-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):hs;m>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);const p=[];let S=0;for(let C=0;C<hs;++C){const R=C/v,w=Math.exp(-R*R/2);p.push(w),C===0?S+=w:C<m&&(S+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const x=this._sizeLods[r],L=3*x*(r>b-so?r-b+so:0),A=4*(this._cubeSize-x);Hl(n,L,A,3*x,2*x),l.setRenderTarget(n),l.render(u,Zh)}}function pb(e){const t=[],n=[],i=[];let r=e;const s=e-so+1+n0.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>e-so?l=n0[o-e+so-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*d),b=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){const C=A%3*2/3-1,R=A>2?0:-1,w=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];S.set(w,v*g*A),b.set(f,m*g*A);const _=[A,A,A,A,A,A];x.set(_,p*g*A)}const L=new Fe;L.setAttribute("position",new ve(S,v)),L.setAttribute("uv",new ve(b,m)),L.setAttribute("faceIndex",new ve(x,p)),t.push(L),r>so&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function s0(e,t,n){const i=new pi(e,t,n);return i.texture.mapping=Ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hl(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function mb(e,t,n){const i=new Float32Array(hs),r=new D(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Id(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function o0(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function a0(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function gb(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===uc||l===Ou,h=l===So||l===bo;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new Mf(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(n===null&&(n=new Mf(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function vb(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Va("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function _b(e,t,n,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],e.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const S=d.array;v=d.version;for(let b=0,x=S.length;b<x;b+=3){const L=S[b+0],A=S[b+1],C=S[b+2];f.push(L,A,A,C,C,L)}}else if(g!==void 0){const S=g.array;v=g.version;for(let b=0,x=S.length/3-1;b<x;b+=3){const L=b+0,A=b+1,C=b+2;f.push(L,A,A,C,C,L)}}else return;const m=new(A1(f)?L1:P1)(f,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xb(e,t,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){e.drawElements(i,d,s,f*o),n.update(d,i,1)}function c(f,d,g){g!==0&&(e.drawElementsInstanced(i,d,s,f*o,g),n.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];n.update(m,i,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*v[S];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yb(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Mb(e,t,n){const i=new WeakMap,r=new we;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let _=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let L=a.attributes.position.count*x,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const C=new Float32Array(L*A*4*u),R=new C1(C,L,A,u);R.type=zi,R.needsUpdate=!0;const w=x*4;for(let I=0;I<u;I++){const N=p[I],B=S[I],W=b[I],O=L*A*4*I;for(let H=0;H<N.count;H++){const X=H*w;g===!0&&(r.fromBufferAttribute(N,H),C[O+X+0]=r.x,C[O+X+1]=r.y,C[O+X+2]=r.z,C[O+X+3]=0),v===!0&&(r.fromBufferAttribute(B,H),C[O+X+4]=r.x,C[O+X+5]=r.y,C[O+X+6]=r.z,C[O+X+7]=0),m===!0&&(r.fromBufferAttribute(W,H),C[O+X+8]=r.x,C[O+X+9]=r.y,C[O+X+10]=r.z,C[O+X+11]=W.itemSize===4?r.w:1)}}f={count:u,texture:R,size:new rt(L,A)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function Sb(e,t,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const K1=new dn,l0=new B1(1,1),Z1=new C1,J1=new oy,Q1=new U1,c0=[],h0=[],u0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);function Wo(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let s=c0[r];if(s===void 0&&(s=new Float32Array(r),c0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function on(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Nc(e,t){let n=h0[t];n===void 0&&(n=new Int32Array(t),h0[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function bb(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(on(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function Eb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(on(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function Tb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(on(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function Ab(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(on(n,i))return;d0.set(i),e.uniformMatrix2fv(this.addr,!1,d0),an(n,i)}}function Cb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(on(n,i))return;f0.set(i),e.uniformMatrix3fv(this.addr,!1,f0),an(n,i)}}function Rb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(on(n,i))return;u0.set(i),e.uniformMatrix4fv(this.addr,!1,u0),an(n,i)}}function Pb(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Lb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(on(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function Ib(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(on(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function Db(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(on(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function Ub(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Nb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(on(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function Fb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(on(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function Ob(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(on(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function Bb(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(l0.compareFunction=T1,s=l0):s=K1,n.setTexture2D(t||s,r)}function kb(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||J1,r)}function zb(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Q1,r)}function Vb(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Z1,r)}function Gb(e){switch(e){case 5126:return bb;case 35664:return wb;case 35665:return Eb;case 35666:return Tb;case 35674:return Ab;case 35675:return Cb;case 35676:return Rb;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Ib;case 35669:case 35673:return Db;case 5125:return Ub;case 36294:return Nb;case 36295:return Fb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Vb}}function Hb(e,t){e.uniform1fv(this.addr,t)}function Wb(e,t){const n=Wo(t,this.size,2);e.uniform2fv(this.addr,n)}function Xb(e,t){const n=Wo(t,this.size,3);e.uniform3fv(this.addr,n)}function Yb(e,t){const n=Wo(t,this.size,4);e.uniform4fv(this.addr,n)}function qb(e,t){const n=Wo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $b(e,t){const n=Wo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function jb(e,t){const n=Wo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Kb(e,t){e.uniform1iv(this.addr,t)}function Zb(e,t){e.uniform2iv(this.addr,t)}function Jb(e,t){e.uniform3iv(this.addr,t)}function Qb(e,t){e.uniform4iv(this.addr,t)}function tw(e,t){e.uniform1uiv(this.addr,t)}function ew(e,t){e.uniform2uiv(this.addr,t)}function nw(e,t){e.uniform3uiv(this.addr,t)}function iw(e,t){e.uniform4uiv(this.addr,t)}function rw(e,t,n){const i=this.cache,r=t.length,s=Nc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||K1,s[o])}function sw(e,t,n){const i=this.cache,r=t.length,s=Nc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||J1,s[o])}function ow(e,t,n){const i=this.cache,r=t.length,s=Nc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||Q1,s[o])}function aw(e,t,n){const i=this.cache,r=t.length,s=Nc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||Z1,s[o])}function lw(e){switch(e){case 5126:return Hb;case 35664:return Wb;case 35665:return Xb;case 35666:return Yb;case 35674:return qb;case 35675:return $b;case 35676:return jb;case 5124:case 35670:return Kb;case 35667:case 35671:return Zb;case 35668:case 35672:return Jb;case 35669:case 35673:return Qb;case 5125:return tw;case 36294:return ew;case 36295:return nw;case 36296:return iw;case 35678:case 36198:case 36298:case 36306:case 35682:return rw;case 35679:case 36299:case 36307:return sw;case 35680:case 36300:case 36308:case 36293:return ow;case 36289:case 36303:case 36311:case 36292:return aw}}class cw{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Gb(n.type)}}class hw{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=lw(n.type)}}class uw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,n[a.id],i)}}}const nu=/(\w+)(\])?(\[|\.)?/g;function p0(e,t){e.seq.push(t),e.map[t.id]=t}function fw(e,t,n){const i=e.name,r=i.length;for(nu.lastIndex=0;;){const s=nu.exec(i),o=nu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){p0(n,c===void 0?new cw(a,e,t):new hw(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new uw(a),p0(n,u)),n=u}}}class ic{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);fw(s,o,this)}}setValue(t,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in n&&i.push(o)}return i}}function m0(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const dw=37297;let pw=0;function mw(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const g0=new ee;function gw(e){he._getMatrix(g0,he.workingColorSpace,e);const t=`mat3( ${g0.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case fc:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function v0(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+mw(e.getShaderSource(t),a)}else return s}function vw(e,t){const n=gw(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function _w(e,t){let n;switch(t){case u1:n="Linear";break;case f1:n="Reinhard";break;case d1:n="Cineon";break;case ld:n="ACESFilmic";break;case m1:n="AgX";break;case g1:n="Neutral";break;case p1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Wl=new D;function xw(){he.getLuminanceCoefficients(Wl);const e=Wl.x.toFixed(4),t=Wl.y.toFixed(4),n=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yw(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Mw(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Sw(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=e.getActiveAttrib(t,r),o=s.name;let a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function ba(e){return e!==""}function _0(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function x0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(e){return e.replace(bw,Ew)}const ww=new Map;function Ew(e,t){let n=ie[t];if(n===void 0){const i=ww.get(t);if(i!==void 0)n=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sf(n)}const Tw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y0(e){return e.replace(Tw,Aw)}function Aw(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function M0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Cw(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===l1?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===c1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===sr&&(t="SHADOWMAP_TYPE_VSM"),t}function Rw(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case So:case bo:t="ENVMAP_TYPE_CUBE";break;case Ic:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pw(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case bo:t="ENVMAP_MODE_REFRACTION";break}return t}function Lw(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case h1:t="ENVMAP_BLENDING_MULTIPLY";break;case wx:t="ENVMAP_BLENDING_MIX";break;case Ex:t="ENVMAP_BLENDING_ADD";break}return t}function Iw(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Dw(e,t,n,i){const r=e.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Cw(n),c=Rw(n),h=Pw(n),u=Lw(n),f=Iw(n),d=yw(n),g=Mw(s),v=r.createProgram();let m,p,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ba).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ba).join(`
`),p.length>0&&(p+=`
`)):(m=[M0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),p=[M0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==kr?"#define TONE_MAPPING":"",n.toneMapping!==kr?ie.tonemapping_pars_fragment:"",n.toneMapping!==kr?_w("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,vw("linearToOutputTexel",n.outputColorSpace),xw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ba).join(`
`)),o=Sf(o),o=_0(o,n),o=x0(o,n),a=Sf(a),a=_0(a,n),a=x0(a,n),o=y0(o),a=y0(a),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=S+m+o,x=S+p+a,L=m0(r,r.VERTEX_SHADER,b),A=m0(r,r.FRAGMENT_SHADER,x);r.attachShader(v,L),r.attachShader(v,A),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(I){if(e.debug.checkShaderErrors){const N=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(L)||"",W=r.getShaderInfoLog(A)||"",O=N.trim(),H=B.trim(),X=W.trim();let z=!0,et=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,v,L,A);else{const ot=v0(r,L,"vertex"),at=v0(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ot+`
`+at)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||X==="")&&(et=!1);et&&(I.diagnostics={runnable:z,programLog:O,vertexShader:{log:H,prefix:m},fragmentShader:{log:X,prefix:p}})}r.deleteShader(L),r.deleteShader(A),R=new ic(r,v),w=Sw(r,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,dw)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}let Uw=0;class Nw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Fw(t),n.set(t,i)),i}}class Fw{constructor(t){this.id=Uw++,this.code=t,this.usedTimes=0}}function Ow(e,t,n,i,r,s,o){const a=new xd,l=new Nw,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,_,I,N,B){const W=N.fog,O=B.geometry,H=w.isMeshStandardMaterial?N.environment:null,X=(w.isMeshStandardMaterial?n:t).get(w.envMap||H),z=X&&X.mapping===Ic?X.image.height:null,et=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=ot!==void 0?ot.length:0;let xt=0;O.morphAttributes.position!==void 0&&(xt=1),O.morphAttributes.normal!==void 0&&(xt=2),O.morphAttributes.color!==void 0&&(xt=3);let yt,kt,At,j;if(et){const ge=Oi[et];yt=ge.vertexShader,kt=ge.fragmentShader}else yt=w.vertexShader,kt=w.fragmentShader,l.update(w),At=l.getVertexShaderID(w),j=l.getFragmentShaderID(w);const Z=e.getRenderTarget(),pt=e.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,Zt=!!w.map,le=!!w.matcap,U=!!X,it=!!w.aoMap,J=!!w.lightMap,tt=!!w.bumpMap,Q=!!w.normalMap,mt=!!w.displacementMap,lt=!!w.emissiveMap,vt=!!w.metalnessMap,Ct=!!w.roughnessMap,_t=w.anisotropy>0,T=w.clearcoat>0,y=w.dispersion>0,G=w.iridescence>0,$=w.sheen>0,st=w.transmission>0,K=_t&&!!w.anisotropyMap,Ut=T&&!!w.clearcoatMap,dt=T&&!!w.clearcoatNormalMap,Dt=T&&!!w.clearcoatRoughnessMap,Ot=G&&!!w.iridescenceMap,ct=G&&!!w.iridescenceThicknessMap,Tt=$&&!!w.sheenColorMap,Kt=$&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,bt=!!w.specularColorMap,te=!!w.specularIntensityMap,F=st&&!!w.transmissionMap,ft=st&&!!w.thicknessMap,Mt=!!w.gradientMap,It=!!w.alphaMap,ht=w.alphaTest>0,nt=!!w.alphaHash,Bt=!!w.extensions;let Qt=kr;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Qt=e.toneMapping);const Ce={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:yt,fragmentShader:kt,defines:w.defines,customVertexShaderID:At,customFragmentShaderID:j,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:wo,alphaToCoverage:!!w.alphaToCoverage,map:Zt,matcap:le,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:z,aoMap:it,lightMap:J,bumpMap:tt,normalMap:Q,displacementMap:f&&mt,emissiveMap:lt,normalMapObjectSpace:Q&&w.normalMapType===Rx,normalMapTangentSpace:Q&&w.normalMapType===E1,metalnessMap:vt,roughnessMap:Ct,anisotropy:_t,anisotropyMap:K,clearcoat:T,clearcoatMap:Ut,clearcoatNormalMap:dt,clearcoatRoughnessMap:Dt,dispersion:y,iridescence:G,iridescenceMap:Ot,iridescenceThicknessMap:ct,sheen:$,sheenColorMap:Tt,sheenRoughnessMap:Kt,specularMap:Vt,specularColorMap:bt,specularIntensityMap:te,transmission:st,transmissionMap:F,thicknessMap:ft,gradientMap:Mt,opaque:w.transparent===!1&&w.blending===gs&&w.alphaToCoverage===!1,alphaMap:It,alphaTest:ht,alphaHash:nt,combine:w.combine,mapUv:Zt&&v(w.map.channel),aoMapUv:it&&v(w.aoMap.channel),lightMapUv:J&&v(w.lightMap.channel),bumpMapUv:tt&&v(w.bumpMap.channel),normalMapUv:Q&&v(w.normalMap.channel),displacementMapUv:mt&&v(w.displacementMap.channel),emissiveMapUv:lt&&v(w.emissiveMap.channel),metalnessMapUv:vt&&v(w.metalnessMap.channel),roughnessMapUv:Ct&&v(w.roughnessMap.channel),anisotropyMapUv:K&&v(w.anisotropyMap.channel),clearcoatMapUv:Ut&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&v(w.sheenRoughnessMap.channel),specularMapUv:Vt&&v(w.specularMap.channel),specularColorMapUv:bt&&v(w.specularColorMap.channel),specularIntensityMapUv:te&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:ft&&v(w.thicknessMap.channel),alphaMapUv:It&&v(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Q||_t),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(Zt||It),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:xt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Zt&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===ye,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===wn,flipSided:w.side===En,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)_.push(I),_.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(S(_,w),b(_,w),_.push(e.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function b(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const _=g[w.type];let I;if(_){const N=Oi[_];I=Ga.clone(N.uniforms)}else I=w.uniforms;return I}function L(w,_){let I;for(let N=0,B=h.length;N<B;N++){const W=h[N];if(W.cacheKey===_){I=W,++I.usedTimes;break}}return I===void 0&&(I=new Dw(e,_,w,s),h.push(I)),I}function A(w){if(--w.usedTimes===0){const _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function Bw(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function kw(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function S0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function b0(){const e=[];let t=0;const n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,f,d,g,v,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):n.push(p)}function l(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):n.unshift(p)}function c(u,f){n.length>1&&n.sort(u||kw),i.length>1&&i.sort(f||S0),r.length>1&&r.sort(f||S0)}function h(){for(let u=t,f=e.length;u<f;u++){const d=e[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function zw(){let e=new WeakMap;function t(i,r){const s=e.get(i);let o;return s===void 0?(o=new b0,e.set(i,[o])):r>=s.length?(o=new b0,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Vw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new D,color:new Ht};break;case"SpotLight":n={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":n={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Gw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Hw=0;function Ww(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Xw(e){const t=new Vw,n=Gw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new me,o=new me;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,S=0,b=0,x=0,L=0,A=0,C=0;c.sort(Ww);for(let w=0,_=c.length;w<_;w++){const I=c[w],N=I.color,B=I.intensity,W=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(I.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(I.sh.coefficients[H],B);C++}else if(I.isDirectionalLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,z=n.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=I.shadow.matrix,S++}i.directional[d]=H,d++}else if(I.isSpotLight){const H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(B),H.distance=W,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[v]=H;const X=I.shadow;if(I.map&&(i.spotLightMap[L]=I.map,L++,X.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=X.matrix,I.castShadow){const z=n.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=O,x++}v++}else if(I.isRectAreaLight){const H=t.get(I);H.color.copy(N).multiplyScalar(B),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=H,m++}else if(I.isPointLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){const X=I.shadow,z=n.get(I);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=H,g++}else if(I.isHemisphereLight){const H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(B),H.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[p]=H,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==L||R.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+L-A,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=L,R.numLightProbes=C,i.version=Hw++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const b=c[p];if(b.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(b.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function w0(e){const t=new Xw(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Yw(e){let t=new WeakMap;function n(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new w0(e),t.set(r,[a])):s>=o.length?(a=new w0(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const qw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$w=`uniform sampler2D shadow_pass;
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
}`;function jw(e,t,n){let i=new Md;const r=new rt,s=new rt,o=new we,a=new f3({depthPacking:Cx}),l=new d3,c={},h=n.maxTextureSize,u={[Mr]:En,[En]:Mr,[wn]:wn},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:qw,fragmentShader:$w}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l1;let p=this.type;this.render=function(A,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=e.getRenderTarget(),_=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),N=e.state;N.setBlending(mr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==sr&&this.type===sr,W=p===sr&&this.type!==sr;for(let O=0,H=A.length;O<H;O++){const X=A[O],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const et=z.getFrameExtents();if(r.multiply(et),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/et.x),r.x=s.x*et.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/et.y),r.y=s.y*et.y,z.mapSize.y=s.y)),z.map===null||B===!0||W===!0){const at=this.type!==sr?{minFilter:Xn,magFilter:Xn}:{};z.map!==null&&z.map.dispose(),z.map=new pi(r.x,r.y,at),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}e.setRenderTarget(z.map),e.clear();const ot=z.getViewportCount();for(let at=0;at<ot;at++){const xt=z.getViewport(at);o.set(s.x*xt.x,s.y*xt.y,s.x*xt.z,s.y*xt.w),N.viewport(o),z.updateMatrices(X,at),i=z.getFrustum(),x(C,R,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===sr&&S(z,R),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(w,_,I)};function S(A,C){const R=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pi(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(C,null,R,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(C,null,R,d,v,null)}function b(A,C,R,w){let _=null;const I=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)_=I;else if(_=R.isPointLight===!0?l:a,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const N=_.uuid,B=C.uuid;let W=c[N];W===void 0&&(W={},c[N]=W);let O=W[B];O===void 0&&(O=_.clone(),W[B]=O,C.addEventListener("dispose",L)),_=O}if(_.visible=C.visible,_.wireframe=C.wireframe,w===sr?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=e.properties.get(_);N.light=R}return _}function x(A,C,R,w,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===sr)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const B=t.update(A),W=A.material;if(Array.isArray(W)){const O=B.groups;for(let H=0,X=O.length;H<X;H++){const z=O[H],et=W[z.materialIndex];if(et&&et.visible){const ot=b(A,et,w,_);A.onBeforeShadow(e,A,C,R,B,ot,z),e.renderBufferDirect(R,null,B,ot,A,z),A.onAfterShadow(e,A,C,R,B,ot,z)}}}else if(W.visible){const O=b(A,W,w,_);A.onBeforeShadow(e,A,C,R,B,O,null),e.renderBufferDirect(R,null,B,O,A,null),A.onAfterShadow(e,A,C,R,B,O,null)}}const N=A.children;for(let B=0,W=N.length;B<W;B++)x(N[B],C,R,w,_)}function L(A){A.target.removeEventListener("dispose",L);for(const R in c){const w=c[R],_=A.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const Kw={[Pu]:Lu,[Iu]:Nu,[Du]:Fu,[Mo]:Uu,[Lu]:Pu,[Nu]:Iu,[Fu]:Du,[Uu]:Mo};function Zw(e,t){function n(){let F=!1;const ft=new we;let Mt=null;const It=new we(0,0,0,0);return{setMask:function(ht){Mt!==ht&&!F&&(e.colorMask(ht,ht,ht,ht),Mt=ht)},setLocked:function(ht){F=ht},setClear:function(ht,nt,Bt,Qt,Ce){Ce===!0&&(ht*=Qt,nt*=Qt,Bt*=Qt),ft.set(ht,nt,Bt,Qt),It.equals(ft)===!1&&(e.clearColor(ht,nt,Bt,Qt),It.copy(ft))},reset:function(){F=!1,Mt=null,It.set(-1,0,0,0)}}}function i(){let F=!1,ft=!1,Mt=null,It=null,ht=null;return{setReversed:function(nt){if(ft!==nt){const Bt=t.get("EXT_clip_control");nt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ft=nt;const Qt=ht;ht=null,this.setClear(Qt)}},getReversed:function(){return ft},setTest:function(nt){nt?Z(e.DEPTH_TEST):pt(e.DEPTH_TEST)},setMask:function(nt){Mt!==nt&&!F&&(e.depthMask(nt),Mt=nt)},setFunc:function(nt){if(ft&&(nt=Kw[nt]),It!==nt){switch(nt){case Pu:e.depthFunc(e.NEVER);break;case Lu:e.depthFunc(e.ALWAYS);break;case Iu:e.depthFunc(e.LESS);break;case Mo:e.depthFunc(e.LEQUAL);break;case Du:e.depthFunc(e.EQUAL);break;case Uu:e.depthFunc(e.GEQUAL);break;case Nu:e.depthFunc(e.GREATER);break;case Fu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}It=nt}},setLocked:function(nt){F=nt},setClear:function(nt){ht!==nt&&(ft&&(nt=1-nt),e.clearDepth(nt),ht=nt)},reset:function(){F=!1,Mt=null,It=null,ht=null,ft=!1}}}function r(){let F=!1,ft=null,Mt=null,It=null,ht=null,nt=null,Bt=null,Qt=null,Ce=null;return{setTest:function(ge){F||(ge?Z(e.STENCIL_TEST):pt(e.STENCIL_TEST))},setMask:function(ge){ft!==ge&&!F&&(e.stencilMask(ge),ft=ge)},setFunc:function(ge,Ji,Ii){(Mt!==ge||It!==Ji||ht!==Ii)&&(e.stencilFunc(ge,Ji,Ii),Mt=ge,It=Ji,ht=Ii)},setOp:function(ge,Ji,Ii){(nt!==ge||Bt!==Ji||Qt!==Ii)&&(e.stencilOp(ge,Ji,Ii),nt=ge,Bt=Ji,Qt=Ii)},setLocked:function(ge){F=ge},setClear:function(ge){Ce!==ge&&(e.clearStencil(ge),Ce=ge)},reset:function(){F=!1,ft=null,Mt=null,It=null,ht=null,nt=null,Bt=null,Qt=null,Ce=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,b=null,x=null,L=null,A=null,C=new Ht(0,0,0),R=0,w=!1,_=null,I=null,N=null,B=null,W=null;const O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=X>=2);let et=null,ot={};const at=e.getParameter(e.SCISSOR_BOX),xt=e.getParameter(e.VIEWPORT),yt=new we().fromArray(at),kt=new we().fromArray(xt);function At(F,ft,Mt,It){const ht=new Uint8Array(4),nt=e.createTexture();e.bindTexture(F,nt),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Bt=0;Bt<Mt;Bt++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(ft,0,e.RGBA,1,1,It,0,e.RGBA,e.UNSIGNED_BYTE,ht):e.texImage2D(ft+Bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ht);return nt}const j={};j[e.TEXTURE_2D]=At(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=At(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=At(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=At(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(e.DEPTH_TEST),o.setFunc(Mo),tt(!1),Q(dm),Z(e.CULL_FACE),it(mr);function Z(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function pt(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function Lt(F,ft){return u[F]!==ft?(e.bindFramebuffer(F,ft),u[F]=ft,F===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ft),F===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ft),!0):!1}function Et(F,ft){let Mt=d,It=!1;if(F){Mt=f.get(ft),Mt===void 0&&(Mt=[],f.set(ft,Mt));const ht=F.textures;if(Mt.length!==ht.length||Mt[0]!==e.COLOR_ATTACHMENT0){for(let nt=0,Bt=ht.length;nt<Bt;nt++)Mt[nt]=e.COLOR_ATTACHMENT0+nt;Mt.length=ht.length,It=!0}}else Mt[0]!==e.BACK&&(Mt[0]=e.BACK,It=!0);It&&e.drawBuffers(Mt)}function Zt(F){return g!==F?(e.useProgram(F),g=F,!0):!1}const le={[cs]:e.FUNC_ADD,[ax]:e.FUNC_SUBTRACT,[lx]:e.FUNC_REVERSE_SUBTRACT};le[cx]=e.MIN,le[hx]=e.MAX;const U={[ux]:e.ZERO,[fx]:e.ONE,[dx]:e.SRC_COLOR,[Cu]:e.SRC_ALPHA,[xx]:e.SRC_ALPHA_SATURATE,[vx]:e.DST_COLOR,[mx]:e.DST_ALPHA,[px]:e.ONE_MINUS_SRC_COLOR,[Ru]:e.ONE_MINUS_SRC_ALPHA,[_x]:e.ONE_MINUS_DST_COLOR,[gx]:e.ONE_MINUS_DST_ALPHA,[yx]:e.CONSTANT_COLOR,[Mx]:e.ONE_MINUS_CONSTANT_COLOR,[Sx]:e.CONSTANT_ALPHA,[bx]:e.ONE_MINUS_CONSTANT_ALPHA};function it(F,ft,Mt,It,ht,nt,Bt,Qt,Ce,ge){if(F===mr){v===!0&&(pt(e.BLEND),v=!1);return}if(v===!1&&(Z(e.BLEND),v=!0),F!==ox){if(F!==m||ge!==w){if((p!==cs||x!==cs)&&(e.blendEquation(e.FUNC_ADD),p=cs,x=cs),ge)switch(F){case gs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ae:e.blendFunc(e.ONE,e.ONE);break;case pm:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case mm:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ae:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case pm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,b=null,L=null,A=null,C.set(0,0,0),R=0,m=F,w=ge}return}ht=ht||ft,nt=nt||Mt,Bt=Bt||It,(ft!==p||ht!==x)&&(e.blendEquationSeparate(le[ft],le[ht]),p=ft,x=ht),(Mt!==S||It!==b||nt!==L||Bt!==A)&&(e.blendFuncSeparate(U[Mt],U[It],U[nt],U[Bt]),S=Mt,b=It,L=nt,A=Bt),(Qt.equals(C)===!1||Ce!==R)&&(e.blendColor(Qt.r,Qt.g,Qt.b,Ce),C.copy(Qt),R=Ce),m=F,w=!1}function J(F,ft){F.side===wn?pt(e.CULL_FACE):Z(e.CULL_FACE);let Mt=F.side===En;ft&&(Mt=!Mt),tt(Mt),F.blending===gs&&F.transparent===!1?it(mr):it(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const It=F.stencilWrite;a.setTest(It),It&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function tt(F){_!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),_=F)}function Q(F){F!==rx?(Z(e.CULL_FACE),F!==I&&(F===dm?e.cullFace(e.BACK):F===sx?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pt(e.CULL_FACE),I=F}function mt(F){F!==N&&(H&&e.lineWidth(F),N=F)}function lt(F,ft,Mt){F?(Z(e.POLYGON_OFFSET_FILL),(B!==ft||W!==Mt)&&(e.polygonOffset(ft,Mt),B=ft,W=Mt)):pt(e.POLYGON_OFFSET_FILL)}function vt(F){F?Z(e.SCISSOR_TEST):pt(e.SCISSOR_TEST)}function Ct(F){F===void 0&&(F=e.TEXTURE0+O-1),et!==F&&(e.activeTexture(F),et=F)}function _t(F,ft,Mt){Mt===void 0&&(et===null?Mt=e.TEXTURE0+O-1:Mt=et);let It=ot[Mt];It===void 0&&(It={type:void 0,texture:void 0},ot[Mt]=It),(It.type!==F||It.texture!==ft)&&(et!==Mt&&(e.activeTexture(Mt),et=Mt),e.bindTexture(F,ft||j[F]),It.type=F,It.texture=ft)}function T(){const F=ot[et];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function y(){try{e.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{e.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{e.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{e.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{e.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{e.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{e.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{e.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(F){yt.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),yt.copy(F))}function Kt(F){kt.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),kt.copy(F))}function Vt(F,ft){let Mt=c.get(ft);Mt===void 0&&(Mt=new WeakMap,c.set(ft,Mt));let It=Mt.get(F);It===void 0&&(It=e.getUniformBlockIndex(ft,F.name),Mt.set(F,It))}function bt(F,ft){const It=c.get(ft).get(F);l.get(ft)!==It&&(e.uniformBlockBinding(ft,It,F.__bindingPointIndex),l.set(ft,It))}function te(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},et=null,ot={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,b=null,x=null,L=null,A=null,C=new Ht(0,0,0),R=0,w=!1,_=null,I=null,N=null,B=null,W=null,yt.set(0,0,e.canvas.width,e.canvas.height),kt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:pt,bindFramebuffer:Lt,drawBuffers:Et,useProgram:Zt,setBlending:it,setMaterial:J,setFlipSided:tt,setCullFace:Q,setLineWidth:mt,setPolygonOffset:lt,setScissorTest:vt,activeTexture:Ct,bindTexture:_t,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:Ot,texImage3D:ct,updateUBOMapping:Vt,uniformBlockBinding:bt,texStorage2D:dt,texStorage3D:Dt,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:K,compressedTexSubImage3D:Ut,scissor:Tt,viewport:Kt,reset:te}}function Jw(e,t,n,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return d?new OffscreenCanvas(T,y):za("canvas")}function v(T,y,G){let $=1;const st=_t(T);if((st.width>G||st.height>G)&&($=G/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor($*st.width),Ut=Math.floor($*st.height);u===void 0&&(u=g(K,Ut));const dt=y?g(K,Ut):u;return dt.width=K,dt.height=Ut,dt.getContext("2d").drawImage(T,0,0,K,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+K+"x"+Ut+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){e.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(T,y,G,$,st=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=y;if(y===e.RED&&(G===e.FLOAT&&(K=e.R32F),G===e.HALF_FLOAT&&(K=e.R16F),G===e.UNSIGNED_BYTE&&(K=e.R8)),y===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(K=e.R8UI),G===e.UNSIGNED_SHORT&&(K=e.R16UI),G===e.UNSIGNED_INT&&(K=e.R32UI),G===e.BYTE&&(K=e.R8I),G===e.SHORT&&(K=e.R16I),G===e.INT&&(K=e.R32I)),y===e.RG&&(G===e.FLOAT&&(K=e.RG32F),G===e.HALF_FLOAT&&(K=e.RG16F),G===e.UNSIGNED_BYTE&&(K=e.RG8)),y===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(K=e.RG8UI),G===e.UNSIGNED_SHORT&&(K=e.RG16UI),G===e.UNSIGNED_INT&&(K=e.RG32UI),G===e.BYTE&&(K=e.RG8I),G===e.SHORT&&(K=e.RG16I),G===e.INT&&(K=e.RG32I)),y===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(K=e.RGB8UI),G===e.UNSIGNED_SHORT&&(K=e.RGB16UI),G===e.UNSIGNED_INT&&(K=e.RGB32UI),G===e.BYTE&&(K=e.RGB8I),G===e.SHORT&&(K=e.RGB16I),G===e.INT&&(K=e.RGB32I)),y===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),G===e.UNSIGNED_INT&&(K=e.RGBA32UI),G===e.BYTE&&(K=e.RGBA8I),G===e.SHORT&&(K=e.RGBA16I),G===e.INT&&(K=e.RGBA32I)),y===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),y===e.RGBA){const Ut=st?fc:he.getTransfer($);G===e.FLOAT&&(K=e.RGBA32F),G===e.HALF_FLOAT&&(K=e.RGBA16F),G===e.UNSIGNED_BYTE&&(K=Ut===ye?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(T,y){let G;return T?y===null||y===Ms||y===Fa?G=e.DEPTH24_STENCIL8:y===zi?G=e.DEPTH32F_STENCIL8:y===Na&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ms||y===Fa?G=e.DEPTH_COMPONENT24:y===zi?G=e.DEPTH_COMPONENT32F:y===Na&&(G=e.DEPTH_COMPONENT16),G}function L(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xn&&T.minFilter!==fi?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){const y=T.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&h.delete(y)}function C(T){const y=T.target;y.removeEventListener("dispose",C),_(y)}function R(T){const y=i.get(T);if(y.__webglInit===void 0)return;const G=T.source,$=f.get(G);if($){const st=$[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(T),Object.keys($).length===0&&f.delete(G)}i.remove(T)}function w(T){const y=i.get(T);e.deleteTexture(y.__webglTexture);const G=T.source,$=f.get(G);delete $[y.__cacheKey],o.memory.textures--}function _(T){const y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let st=0;st<y.__webglFramebuffer[$].length;st++)e.deleteFramebuffer(y.__webglFramebuffer[$][st]);else e.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)e.deleteFramebuffer(y.__webglFramebuffer[$]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=T.textures;for(let $=0,st=G.length;$<st;$++){const K=i.get(G[$]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[$])}i.remove(T)}let I=0;function N(){I=0}function B(){const T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T}function W(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function O(T,y){const G=i.get(T);if(T.isVideoTexture&&vt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,T,y);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+y)}function H(T,y){const G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){j(G,T,y);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+y)}function X(T,y){const G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){j(G,T,y);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+y)}function z(T,y){const G=i.get(T);if(T.version>0&&G.__version!==T.version){Z(G,T,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+y)}const et={[hr]:e.REPEAT,[ds]:e.CLAMP_TO_EDGE,[Bu]:e.MIRRORED_REPEAT},ot={[Xn]:e.NEAREST,[Tx]:e.NEAREST_MIPMAP_NEAREST,[dl]:e.NEAREST_MIPMAP_LINEAR,[fi]:e.LINEAR,[yh]:e.LINEAR_MIPMAP_NEAREST,[ur]:e.LINEAR_MIPMAP_LINEAR},at={[Px]:e.NEVER,[Fx]:e.ALWAYS,[Lx]:e.LESS,[T1]:e.LEQUAL,[Ix]:e.EQUAL,[Nx]:e.GEQUAL,[Dx]:e.GREATER,[Ux]:e.NOTEQUAL};function xt(T,y){if(y.type===zi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===fi||y.magFilter===yh||y.magFilter===dl||y.magFilter===ur||y.minFilter===fi||y.minFilter===yh||y.minFilter===dl||y.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,et[y.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,et[y.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,et[y.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,ot[y.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,ot[y.minFilter]),y.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,at[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xn||y.minFilter!==dl&&y.minFilter!==ur||y.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function yt(T,y){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",A));const $=y.source;let st=f.get($);st===void 0&&(st={},f.set($,st));const K=W(y);if(K!==T.__cacheKey){st[K]===void 0&&(st[K]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[K].usedTimes++;const Ut=st[T.__cacheKey];Ut!==void 0&&(st[T.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(y)),T.__cacheKey=K,T.__webglTexture=st[K].texture}return G}function kt(T,y,G){return Math.floor(Math.floor(T/G)/y)}function At(T,y,G,$){const K=T.updateRanges;if(K.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,G,$,y.data);else{K.sort((ct,Tt)=>ct.start-Tt.start);let Ut=0;for(let ct=1;ct<K.length;ct++){const Tt=K[Ut],Kt=K[ct],Vt=Tt.start+Tt.count,bt=kt(Kt.start,y.width,4),te=kt(Tt.start,y.width,4);Kt.start<=Vt+1&&bt===te&&kt(Kt.start+Kt.count-1,y.width,4)===bt?Tt.count=Math.max(Tt.count,Kt.start+Kt.count-Tt.start):(++Ut,K[Ut]=Kt)}K.length=Ut+1;const dt=e.getParameter(e.UNPACK_ROW_LENGTH),Dt=e.getParameter(e.UNPACK_SKIP_PIXELS),Ot=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let ct=0,Tt=K.length;ct<Tt;ct++){const Kt=K[ct],Vt=Math.floor(Kt.start/4),bt=Math.ceil(Kt.count/4),te=Vt%y.width,F=Math.floor(Vt/y.width),ft=bt,Mt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,te),e.pixelStorei(e.UNPACK_SKIP_ROWS,F),n.texSubImage2D(e.TEXTURE_2D,0,te,F,ft,Mt,G,$,y.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,dt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ot)}}function j(T,y,G){let $=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=e.TEXTURE_3D);const st=yt(T,y),K=y.source;n.bindTexture($,T.__webglTexture,e.TEXTURE0+G);const Ut=i.get(K);if(K.version!==Ut.__version||st===!0){n.activeTexture(e.TEXTURE0+G);const dt=he.getPrimaries(he.workingColorSpace),Dt=y.colorSpace===Nr?null:he.getPrimaries(y.colorSpace),Ot=y.colorSpace===Nr||dt===Dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ct=v(y.image,!1,r.maxTextureSize);ct=Ct(y,ct);const Tt=s.convert(y.format,y.colorSpace),Kt=s.convert(y.type);let Vt=b(y.internalFormat,Tt,Kt,y.colorSpace,y.isVideoTexture);xt($,y);let bt;const te=y.mipmaps,F=y.isVideoTexture!==!0,ft=Ut.__version===void 0||st===!0,Mt=K.dataReady,It=L(y,ct);if(y.isDepthTexture)Vt=x(y.format===Ba,y.type),ft&&(F?n.texStorage2D(e.TEXTURE_2D,1,Vt,ct.width,ct.height):n.texImage2D(e.TEXTURE_2D,0,Vt,ct.width,ct.height,0,Tt,Kt,null));else if(y.isDataTexture)if(te.length>0){F&&ft&&n.texStorage2D(e.TEXTURE_2D,It,Vt,te[0].width,te[0].height);for(let ht=0,nt=te.length;ht<nt;ht++)bt=te[ht],F?Mt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,bt.width,bt.height,Tt,Kt,bt.data):n.texImage2D(e.TEXTURE_2D,ht,Vt,bt.width,bt.height,0,Tt,Kt,bt.data);y.generateMipmaps=!1}else F?(ft&&n.texStorage2D(e.TEXTURE_2D,It,Vt,ct.width,ct.height),Mt&&At(y,ct,Tt,Kt)):n.texImage2D(e.TEXTURE_2D,0,Vt,ct.width,ct.height,0,Tt,Kt,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){F&&ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,Vt,te[0].width,te[0].height,ct.depth);for(let ht=0,nt=te.length;ht<nt;ht++)if(bt=te[ht],y.format!==Ti)if(Tt!==null)if(F){if(Mt)if(y.layerUpdates.size>0){const Bt=e0(bt.width,bt.height,y.format,y.type);for(const Qt of y.layerUpdates){const Ce=bt.data.subarray(Qt*Bt/bt.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/bt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,Qt,bt.width,bt.height,1,Tt,Ce)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,bt.width,bt.height,ct.depth,Tt,bt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ht,Vt,bt.width,bt.height,ct.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Mt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,bt.width,bt.height,ct.depth,Tt,Kt,bt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ht,Vt,bt.width,bt.height,ct.depth,0,Tt,Kt,bt.data)}else{F&&ft&&n.texStorage2D(e.TEXTURE_2D,It,Vt,te[0].width,te[0].height);for(let ht=0,nt=te.length;ht<nt;ht++)bt=te[ht],y.format!==Ti?Tt!==null?F?Mt&&n.compressedTexSubImage2D(e.TEXTURE_2D,ht,0,0,bt.width,bt.height,Tt,bt.data):n.compressedTexImage2D(e.TEXTURE_2D,ht,Vt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Mt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,bt.width,bt.height,Tt,Kt,bt.data):n.texImage2D(e.TEXTURE_2D,ht,Vt,bt.width,bt.height,0,Tt,Kt,bt.data)}else if(y.isDataArrayTexture)if(F){if(ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,Vt,ct.width,ct.height,ct.depth),Mt)if(y.layerUpdates.size>0){const ht=e0(ct.width,ct.height,y.format,y.type);for(const nt of y.layerUpdates){const Bt=ct.data.subarray(nt*ht/ct.data.BYTES_PER_ELEMENT,(nt+1)*ht/ct.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,Tt,Kt,Bt)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Kt,ct.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Vt,ct.width,ct.height,ct.depth,0,Tt,Kt,ct.data);else if(y.isData3DTexture)F?(ft&&n.texStorage3D(e.TEXTURE_3D,It,Vt,ct.width,ct.height,ct.depth),Mt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Kt,ct.data)):n.texImage3D(e.TEXTURE_3D,0,Vt,ct.width,ct.height,ct.depth,0,Tt,Kt,ct.data);else if(y.isFramebufferTexture){if(ft)if(F)n.texStorage2D(e.TEXTURE_2D,It,Vt,ct.width,ct.height);else{let ht=ct.width,nt=ct.height;for(let Bt=0;Bt<It;Bt++)n.texImage2D(e.TEXTURE_2D,Bt,Vt,ht,nt,0,Tt,Kt,null),ht>>=1,nt>>=1}}else if(te.length>0){if(F&&ft){const ht=_t(te[0]);n.texStorage2D(e.TEXTURE_2D,It,Vt,ht.width,ht.height)}for(let ht=0,nt=te.length;ht<nt;ht++)bt=te[ht],F?Mt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,Tt,Kt,bt):n.texImage2D(e.TEXTURE_2D,ht,Vt,Tt,Kt,bt);y.generateMipmaps=!1}else if(F){if(ft){const ht=_t(ct);n.texStorage2D(e.TEXTURE_2D,It,Vt,ht.width,ht.height)}Mt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Tt,Kt,ct)}else n.texImage2D(e.TEXTURE_2D,0,Vt,Tt,Kt,ct);m(y)&&p($),Ut.__version=K.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Z(T,y,G){if(y.image.length!==6)return;const $=yt(T,y),st=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+G);const K=i.get(st);if(st.version!==K.__version||$===!0){n.activeTexture(e.TEXTURE0+G);const Ut=he.getPrimaries(he.workingColorSpace),dt=y.colorSpace===Nr?null:he.getPrimaries(y.colorSpace),Dt=y.colorSpace===Nr||Ut===dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Ot=y.isCompressedTexture||y.image[0].isCompressedTexture,ct=y.image[0]&&y.image[0].isDataTexture,Tt=[];for(let nt=0;nt<6;nt++)!Ot&&!ct?Tt[nt]=v(y.image[nt],!0,r.maxCubemapSize):Tt[nt]=ct?y.image[nt].image:y.image[nt],Tt[nt]=Ct(y,Tt[nt]);const Kt=Tt[0],Vt=s.convert(y.format,y.colorSpace),bt=s.convert(y.type),te=b(y.internalFormat,Vt,bt,y.colorSpace),F=y.isVideoTexture!==!0,ft=K.__version===void 0||$===!0,Mt=st.dataReady;let It=L(y,Kt);xt(e.TEXTURE_CUBE_MAP,y);let ht;if(Ot){F&&ft&&n.texStorage2D(e.TEXTURE_CUBE_MAP,It,te,Kt.width,Kt.height);for(let nt=0;nt<6;nt++){ht=Tt[nt].mipmaps;for(let Bt=0;Bt<ht.length;Bt++){const Qt=ht[Bt];y.format!==Ti?Vt!==null?F?Mt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt,0,0,Qt.width,Qt.height,Vt,Qt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt,te,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt,0,0,Qt.width,Qt.height,Vt,bt,Qt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt,te,Qt.width,Qt.height,0,Vt,bt,Qt.data)}}}else{if(ht=y.mipmaps,F&&ft){ht.length>0&&It++;const nt=_t(Tt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,It,te,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){F?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Tt[nt].width,Tt[nt].height,Vt,bt,Tt[nt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Tt[nt].width,Tt[nt].height,0,Vt,bt,Tt[nt].data);for(let Bt=0;Bt<ht.length;Bt++){const Ce=ht[Bt].image[nt].image;F?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt+1,0,0,Ce.width,Ce.height,Vt,bt,Ce.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt+1,te,Ce.width,Ce.height,0,Vt,bt,Ce.data)}}else{F?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Vt,bt,Tt[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Vt,bt,Tt[nt]);for(let Bt=0;Bt<ht.length;Bt++){const Qt=ht[Bt];F?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt+1,0,0,Vt,bt,Qt.image[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt+1,te,Vt,bt,Qt.image[nt])}}}m(y)&&p(e.TEXTURE_CUBE_MAP),K.__version=st.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function pt(T,y,G,$,st,K){const Ut=s.convert(G.format,G.colorSpace),dt=s.convert(G.type),Dt=b(G.internalFormat,Ut,dt,G.colorSpace),Ot=i.get(y),ct=i.get(G);if(ct.__renderTarget=y,!Ot.__hasExternalTextures){const Tt=Math.max(1,y.width>>K),Kt=Math.max(1,y.height>>K);st===e.TEXTURE_3D||st===e.TEXTURE_2D_ARRAY?n.texImage3D(st,K,Dt,Tt,Kt,y.depth,0,Ut,dt,null):n.texImage2D(st,K,Dt,Tt,Kt,0,Ut,dt,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),lt(y)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,st,ct.__webglTexture,0,mt(y)):(st===e.TEXTURE_2D||st>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,st,ct.__webglTexture,K),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Lt(T,y,G){if(e.bindRenderbuffer(e.RENDERBUFFER,T),y.depthBuffer){const $=y.depthTexture,st=$&&$.isDepthTexture?$.type:null,K=x(y.stencilBuffer,st),Ut=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=mt(y);lt(y)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,dt,K,y.width,y.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,dt,K,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,K,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ut,e.RENDERBUFFER,T)}else{const $=y.textures;for(let st=0;st<$.length;st++){const K=$[st],Ut=s.convert(K.format,K.colorSpace),dt=s.convert(K.type),Dt=b(K.internalFormat,Ut,dt,K.colorSpace),Ot=mt(y);G&&lt(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ot,Dt,y.width,y.height):lt(y)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ot,Dt,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Dt,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Et(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);const st=$.__webglTexture,K=mt(y);if(y.depthTexture.format===Oa)lt(y)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,st,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,st,0);else if(y.depthTexture.format===Ba)lt(y)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,st,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Zt(T){const y=i.get(T),G=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=$}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const $=T.texture.mipmaps;$&&$.length>0?Et(y.__webglFramebuffer[0],T):Et(y.__webglFramebuffer,T)}else if(G){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=e.createRenderbuffer(),Lt(y.__webglDepthbuffer[$],T,!1);else{const st=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,st,e.RENDERBUFFER,K)}}else{const $=T.texture.mipmaps;if($&&$.length>0?n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Lt(y.__webglDepthbuffer,T,!1);else{const st=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,st,e.RENDERBUFFER,K)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(T,y,G){const $=i.get(T);y!==void 0&&pt($.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Zt(T)}function U(T){const y=T.texture,G=i.get(T),$=i.get(y);T.addEventListener("dispose",C);const st=T.textures,K=T.isWebGLCubeRenderTarget===!0,Ut=st.length>1;if(Ut||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=y.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let Dt=0;Dt<y.mipmaps.length;Dt++)G.__webglFramebuffer[dt][Dt]=e.createFramebuffer()}else G.__webglFramebuffer[dt]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)G.__webglFramebuffer[dt]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Ut)for(let dt=0,Dt=st.length;dt<Dt;dt++){const Ot=i.get(st[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=e.createTexture(),o.memory.textures++)}if(T.samples>0&&lt(T)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<st.length;dt++){const Dt=st[dt];G.__webglColorRenderbuffer[dt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);const Ot=s.convert(Dt.format,Dt.colorSpace),ct=s.convert(Dt.type),Tt=b(Dt.internalFormat,Ot,ct,Dt.colorSpace,T.isXRRenderTarget===!0),Kt=mt(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Kt,Tt,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+dt,e.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Lt(G.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),xt(e.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)pt(G.__webglFramebuffer[dt][Dt],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt);else pt(G.__webglFramebuffer[dt],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(y)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ut){for(let dt=0,Dt=st.length;dt<Dt;dt++){const Ot=st[dt],ct=i.get(Ot);let Tt=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Tt=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Tt,ct.__webglTexture),xt(Tt,Ot),pt(G.__webglFramebuffer,T,Ot,e.COLOR_ATTACHMENT0+dt,Tt,0),m(Ot)&&p(Tt)}n.unbindTexture()}else{let dt=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(dt,$.__webglTexture),xt(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)pt(G.__webglFramebuffer[Dt],T,y,e.COLOR_ATTACHMENT0,dt,Dt);else pt(G.__webglFramebuffer,T,y,e.COLOR_ATTACHMENT0,dt,0);m(y)&&p(dt),n.unbindTexture()}T.depthBuffer&&Zt(T)}function it(T){const y=T.textures;for(let G=0,$=y.length;G<$;G++){const st=y[G];if(m(st)){const K=S(T),Ut=i.get(st).__webglTexture;n.bindTexture(K,Ut),p(K),n.unbindTexture()}}}const J=[],tt=[];function Q(T){if(T.samples>0){if(lt(T)===!1){const y=T.textures,G=T.width,$=T.height;let st=e.COLOR_BUFFER_BIT;const K=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ut=i.get(T),dt=y.length>1;if(dt)for(let Ot=0;Ot<y.length;Ot++)n.bindFramebuffer(e.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ot,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ot,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Dt=T.texture.mipmaps;Dt&&Dt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ot=0;Ot<y.length;Ot++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=e.STENCIL_BUFFER_BIT)),dt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);const ct=i.get(y[Ot]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ct,0)}e.blitFramebuffer(0,0,G,$,0,0,G,$,st,e.NEAREST),l===!0&&(J.length=0,tt.length=0,J.push(e.COLOR_ATTACHMENT0+Ot),T.depthBuffer&&T.resolveDepthBuffer===!1&&(J.push(K),tt.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,tt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,J))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),dt)for(let Ot=0;Ot<y.length;Ot++){n.bindFramebuffer(e.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ot,e.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);const ct=i.get(y[Ot]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ot,e.TEXTURE_2D,ct,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function mt(T){return Math.min(r.maxSamples,T.samples)}function lt(T){const y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function vt(T){const y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Ct(T,y){const G=T.colorSpace,$=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==wo&&G!==Nr&&(he.getTransfer(G)===ye?($!==Ti||st!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function _t(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=le,this.setupRenderTarget=U,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=lt}function Qw(e,t){function n(i,r=Nr){let s;const o=he.getTransfer(r);if(i===Yi)return e.UNSIGNED_BYTE;if(i===hd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ud)return e.UNSIGNED_SHORT_5_5_5_1;if(i===y1)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===M1)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===_1)return e.BYTE;if(i===x1)return e.SHORT;if(i===Na)return e.UNSIGNED_SHORT;if(i===cd)return e.INT;if(i===Ms)return e.UNSIGNED_INT;if(i===zi)return e.FLOAT;if(i===Hi)return e.HALF_FLOAT;if(i===S1)return e.ALPHA;if(i===b1)return e.RGB;if(i===Ti)return e.RGBA;if(i===Oa)return e.DEPTH_COMPONENT;if(i===Ba)return e.DEPTH_STENCIL;if(i===fd)return e.RED;if(i===dd)return e.RED_INTEGER;if(i===w1)return e.RG;if(i===pd)return e.RG_INTEGER;if(i===md)return e.RGBA_INTEGER;if(i===Ql||i===tc||i===ec||i===nc)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ql)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ql)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ku||i===zu||i===Vu||i===Gu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ku)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hu||i===Wu||i===Xu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Hu||i===Wu)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yu||i===qu||i===$u||i===ju||i===Ku||i===Zu||i===Ju||i===Qu||i===tf||i===ef||i===nf||i===rf||i===sf||i===of)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$u)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ju)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ku)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ef)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===of)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===af||i===lf||i===cf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===af)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hf||i===uf||i===ff||i===df)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===hf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===uf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ff)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===df)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const tE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eE=`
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

}`;class nE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new k1(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Ve({vertexShader:tE,fragmentShader:eE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new se(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iE extends Vo{constructor(t,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new nE,p={},S=n.getContextAttributes();let b=null,x=null;const L=[],A=[],C=new rt;let R=null;const w=new Hn;w.viewport=new we;const _=new Hn;_.viewport=new we;const I=[w,_],N=new S3;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Z=L[j];return Z===void 0&&(Z=new Vh,L[j]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(j){let Z=L[j];return Z===void 0&&(Z=new Vh,L[j]=Z),Z.getGripSpace()},this.getHand=function(j){let Z=L[j];return Z===void 0&&(Z=new Vh,L[j]=Z),Z.getHandSpace()};function O(j){const Z=A.indexOf(j.inputSource);if(Z===-1)return;const pt=L[Z];pt!==void 0&&(pt.update(j.inputSource,j.frame,c||o),pt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",X);for(let j=0;j<L.length;j++){const Z=A[j];Z!==null&&(A[j]=null,L[j].disconnect(Z))}B=null,W=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(b),d=null,f=null,u=null,r=null,x=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",H),r.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await n.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Lt=null,Et=null;S.depth&&(Et=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pt=S.stencil?Ba:Oa,Lt=S.stencil?Fa:Ms);const Zt={colorFormat:n.RGBA8,depthFormat:Et,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Zt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new pi(f.textureWidth,f.textureHeight,{format:Ti,type:Yi,depthTexture:new B1(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,pt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new pi(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),At.setContext(r),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(j){for(let Z=0;Z<j.removed.length;Z++){const pt=j.removed[Z],Lt=A.indexOf(pt);Lt>=0&&(A[Lt]=null,L[Lt].disconnect(pt))}for(let Z=0;Z<j.added.length;Z++){const pt=j.added[Z];let Lt=A.indexOf(pt);if(Lt===-1){for(let Zt=0;Zt<L.length;Zt++)if(Zt>=A.length){A.push(pt),Lt=Zt;break}else if(A[Zt]===null){A[Zt]=pt,Lt=Zt;break}if(Lt===-1)break}const Et=L[Lt];Et&&Et.connect(pt)}}const z=new D,et=new D;function ot(j,Z,pt){z.setFromMatrixPosition(Z.matrixWorld),et.setFromMatrixPosition(pt.matrixWorld);const Lt=z.distanceTo(et),Et=Z.projectionMatrix.elements,Zt=pt.projectionMatrix.elements,le=Et[14]/(Et[10]-1),U=Et[14]/(Et[10]+1),it=(Et[9]+1)/Et[5],J=(Et[9]-1)/Et[5],tt=(Et[8]-1)/Et[0],Q=(Zt[8]+1)/Zt[0],mt=le*tt,lt=le*Q,vt=Lt/(-tt+Q),Ct=vt*-tt;if(Z.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ct),j.translateZ(vt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Et[10]===-1)j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const _t=le+vt,T=U+vt,y=mt-Ct,G=lt+(Lt-Ct),$=it*U/T*_t,st=J*U/T*_t;j.projectionMatrix.makePerspective(y,G,$,st,_t,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function at(j,Z){Z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let Z=j.near,pt=j.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),N.near=_.near=w.near=Z,N.far=_.far=w.far=pt,(B!==N.near||W!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,W=N.far),N.layers.mask=j.layers.mask|6,w.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;const Lt=j.parent,Et=N.cameras;at(N,Lt);for(let Zt=0;Zt<Et.length;Zt++)at(Et[Zt],Lt);Et.length===2?ot(N,w,_):N.projectionMatrix.copy(w.projectionMatrix),xt(j,N,Lt)};function xt(j,Z,pt){pt===null?j.matrix.copy(Z.matrixWorld):(j.matrix.copy(pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ka*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return p[j]};let yt=null;function kt(j,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){const pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Lt=!1;pt.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let U=0;U<pt.length;U++){const it=pt[U];let J=null;if(d!==null)J=d.getViewport(it);else{const Q=u.getViewSubImage(f,it);J=Q.viewport,U===0&&(t.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(x))}let tt=I[U];tt===void 0&&(tt=new Hn,tt.layers.enable(U),tt.viewport=new we,I[U]=tt),tt.matrix.fromArray(it.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(it.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(J.x,J.y,J.width,J.height),U===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(tt)}const Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const U=u.getDepthInformation(pt[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<pt.length;U++){const it=pt[U].camera;if(it){let J=p[it];J||(J=new k1,p[it]=J);const tt=u.getCameraImage(it);J.sourceTexture=tt}}}}for(let pt=0;pt<L.length;pt++){const Lt=A[pt],Et=L[pt];Lt!==null&&Et!==void 0&&Et.update(Lt,Z,c||o)}yt&&yt(j,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const At=new j1;At.setAnimationLoop(kt),this.setAnimationLoop=function(j){yt=j},this.dispose=function(){}}}const rs=new qi,rE=new me;function sE(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,I1(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===En&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===En&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),b=S.envMap,x=S.envMapRotation;b&&(m.envMap.value=b,rs.copy(x),rs.x*=-1,rs.y*=-1,rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(rE.makeRotationFromEuler(rs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function oE(e,t,n,i){let r={},s={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){const x=b.program;i.uniformBlockBinding(S,x)}function c(S,b){let x=r[S.id];x===void 0&&(g(S),x=h(S),r[S.id]=x,S.addEventListener("dispose",m));const L=b.program;i.updateUBOMapping(S,L);const A=t.render.frame;s[S.id]!==A&&(f(S),s[S.id]=A)}function h(S){const b=u();S.__bindingPointIndex=b;const x=e.createBuffer(),L=S.__size,A=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,L,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const b=r[S.id],x=S.uniforms,L=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let A=0,C=x.length;A<C;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,_=R.length;w<_;w++){const I=R[w];if(d(I,A,w,L)===!0){const N=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let W=0;for(let O=0;O<B.length;O++){const H=B[O],X=v(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,N+W,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,W),W+=X.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(S,b,x,L){const A=S.value,C=b+"_"+x;if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:L[C]=A.clone(),!0;{const R=L[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return L[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(S){const b=S.uniforms;let x=0;const L=16;for(let C=0,R=b.length;C<R;C++){const w=Array.isArray(b[C])?b[C]:[b[C]];for(let _=0,I=w.length;_<I;_++){const N=w[_],B=Array.isArray(N.value)?N.value:[N.value];for(let W=0,O=B.length;W<O;W++){const H=B[W],X=v(H),z=x%L,et=z%X.boundary,ot=z+et;x+=et,ot!==0&&L-ot<X.storage&&(x+=L-ot),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=X.storage}}}const A=x%L;return A>0&&(x+=L-A),S.__size=x,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),e.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const S in r)e.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class aE{constructor(t={}){const{canvas:n=Qx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let L=!1;this._outputColorSpace=un;let A=0,C=0,R=null,w=-1,_=null;const I=new we,N=new we;let B=null;const W=new Ht(0);let O=0,H=n.width,X=n.height,z=1,et=null,ot=null;const at=new we(0,0,H,X),xt=new we(0,0,H,X);let yt=!1;const kt=new Md;let At=!1,j=!1;const Z=new me,pt=new D,Lt=new we,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function le(){return R===null?z:1}let U=i;function it(E,k){return n.getContext(E,k)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ad}`),n.addEventListener("webglcontextlost",Mt,!1),n.addEventListener("webglcontextrestored",It,!1),n.addEventListener("webglcontextcreationerror",ht,!1),U===null){const k="webgl2";if(U=it(k,E),U===null)throw it(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,tt,Q,mt,lt,vt,Ct,_t,T,y,G,$,st,K,Ut,dt,Dt,Ot,ct,Tt,Kt,Vt,bt,te;function F(){J=new vb(U),J.init(),Vt=new Qw(U,J),tt=new hb(U,J,t,Vt),Q=new Zw(U,J),tt.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),mt=new yb(U),lt=new Bw,vt=new Jw(U,J,Q,lt,tt,Vt,mt),Ct=new fb(x),_t=new gb(x),T=new T3(U),bt=new lb(U,T),y=new _b(U,T,mt,bt),G=new Sb(U,y,T,mt),ct=new Mb(U,tt,vt),dt=new ub(lt),$=new Ow(x,Ct,_t,J,tt,bt,dt),st=new sE(x,lt),K=new zw,Ut=new Yw(J),Ot=new ab(x,Ct,_t,Q,G,d,l),Dt=new jw(x,G,tt),te=new oE(U,mt,tt,Q),Tt=new cb(U,J,mt),Kt=new xb(U,J,mt),mt.programs=$.programs,x.capabilities=tt,x.extensions=J,x.properties=lt,x.renderLists=K,x.shadowMap=Dt,x.state=Q,x.info=mt}F();const ft=new iE(x,U);this.xr=ft,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(H,X,!1))},this.getSize=function(E){return E.set(H,X)},this.setSize=function(E,k,Y=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,X=k,n.width=Math.floor(E*z),n.height=Math.floor(k*z),Y===!0&&(n.style.width=E+"px",n.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(H*z,X*z).floor()},this.setDrawingBufferSize=function(E,k,Y){H=E,X=k,z=Y,n.width=Math.floor(E*Y),n.height=Math.floor(k*Y),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,k,Y,q){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,k,Y,q),Q.viewport(I.copy(at).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(xt)},this.setScissor=function(E,k,Y,q){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,k,Y,q),Q.scissor(N.copy(xt).multiplyScalar(z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){Q.setScissorTest(yt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Y=!0){let q=0;if(E){let V=!1;if(R!==null){const ut=R.texture.format;V=ut===md||ut===pd||ut===dd}if(V){const ut=R.texture.type,wt=ut===Yi||ut===Ms||ut===Na||ut===Fa||ut===hd||ut===ud,Nt=Ot.getClearColor(),Pt=Ot.getClearAlpha(),jt=Nt.r,Jt=Nt.g,qt=Nt.b;wt?(g[0]=jt,g[1]=Jt,g[2]=qt,g[3]=Pt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=jt,v[1]=Jt,v[2]=qt,v[3]=Pt,U.clearBufferiv(U.COLOR,0,v))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT),Y&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Mt,!1),n.removeEventListener("webglcontextrestored",It,!1),n.removeEventListener("webglcontextcreationerror",ht,!1),Ot.dispose(),K.dispose(),Ut.dispose(),lt.dispose(),Ct.dispose(),_t.dispose(),G.dispose(),bt.dispose(),te.dispose(),$.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ii),ft.removeEventListener("sessionend",am),Zr.stop()};function Mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=mt.autoReset,k=Dt.enabled,Y=Dt.autoUpdate,q=Dt.needsUpdate,V=Dt.type;F(),mt.autoReset=E,Dt.enabled=k,Dt.autoUpdate=Y,Dt.needsUpdate=q,Dt.type=V}function ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){const k=E.target;k.removeEventListener("dispose",nt),Bt(k)}function Bt(E){Qt(E),lt.remove(E)}function Qt(E){const k=lt.get(E).programs;k!==void 0&&(k.forEach(function(Y){$.releaseProgram(Y)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Y,q,V,ut){k===null&&(k=Et);const wt=V.isMesh&&V.matrixWorld.determinant()<0,Nt=J_(E,k,Y,q,V);Q.setMaterial(q,wt);let Pt=Y.index,jt=1;if(q.wireframe===!0){if(Pt=y.getWireframeAttribute(Y),Pt===void 0)return;jt=2}const Jt=Y.drawRange,qt=Y.attributes.position;let oe=Jt.start*jt,be=(Jt.start+Jt.count)*jt;ut!==null&&(oe=Math.max(oe,ut.start*jt),be=Math.min(be,(ut.start+ut.count)*jt)),Pt!==null?(oe=Math.max(oe,0),be=Math.min(be,Pt.count)):qt!=null&&(oe=Math.max(oe,0),be=Math.min(be,qt.count));const We=be-oe;if(We<0||We===1/0)return;bt.setup(V,q,Nt,Y,Pt);let Le,Ee=Tt;if(Pt!==null&&(Le=T.get(Pt),Ee=Kt,Ee.setIndex(Le)),V.isMesh)q.wireframe===!0?(Q.setLineWidth(q.wireframeLinewidth*le()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(V.isLine){let $t=q.linewidth;$t===void 0&&($t=1),Q.setLineWidth($t*le()),V.isLineSegments?Ee.setMode(U.LINES):V.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else V.isPoints?Ee.setMode(U.POINTS):V.isSprite&&Ee.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Va("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Ee.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const $t=V._multiDrawStarts,Be=V._multiDrawCounts,fe=V._multiDrawCount,Fn=Pt?T.get(Pt).bytesPerElement:1,Ps=lt.get(q).currentProgram.getUniforms();for(let On=0;On<fe;On++)Ps.setValue(U,"_gl_DrawID",On),Ee.render($t[On]/Fn,Be[On])}else if(V.isInstancedMesh)Ee.renderInstances(oe,We,V.count);else if(Y.isInstancedBufferGeometry){const $t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Be=Math.min(Y.instanceCount,$t);Ee.renderInstances(oe,We,Be)}else Ee.render(oe,We)};function Ce(E,k,Y){E.transparent===!0&&E.side===wn&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,fl(E,k,Y),E.side=Mr,E.needsUpdate=!0,fl(E,k,Y),E.side=wn):fl(E,k,Y)}this.compile=function(E,k,Y=null){Y===null&&(Y=E),p=Ut.get(Y),p.init(k),b.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const q=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ut=V.material;if(ut)if(Array.isArray(ut))for(let wt=0;wt<ut.length;wt++){const Nt=ut[wt];Ce(Nt,Y,V),q.add(Nt)}else Ce(ut,Y,V),q.add(ut)}),p=b.pop(),q},this.compileAsync=function(E,k,Y=null){const q=this.compile(E,k,Y);return new Promise(V=>{function ut(){if(q.forEach(function(wt){lt.get(wt).currentProgram.isReady()&&q.delete(wt)}),q.size===0){V(E);return}setTimeout(ut,10)}J.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ge=null;function Ji(E){ge&&ge(E)}function Ii(){Zr.stop()}function am(){Zr.start()}const Zr=new j1;Zr.setAnimationLoop(Ji),typeof self<"u"&&Zr.setContext(self),this.setAnimationLoop=function(E){ge=E,ft.setAnimationLoop(E),E===null?Zr.stop():Zr.start()},ft.addEventListener("sessionstart",Ii),ft.addEventListener("sessionend",am),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,k,R),p=Ut.get(E,b.length),p.init(k),b.push(p),Z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),kt.setFromProjectionMatrix(Z,Vi,k.reversedDepth),j=this.localClippingEnabled,At=dt.init(this.clippingPlanes,j),m=K.get(E,S.length),m.init(),S.push(m),ft.enabled===!0&&ft.isPresenting===!0){const ut=x.xr.getDepthSensingMesh();ut!==null&&_h(ut,k,-1/0,x.sortObjects)}_h(E,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,ot),Zt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Zt&&Ot.addToRenderList(m,E),this.info.render.frame++,At===!0&&dt.beginShadows();const Y=p.state.shadowsArray;Dt.render(Y,E,k),At===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,V=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ut=k.cameras;if(V.length>0)for(let wt=0,Nt=ut.length;wt<Nt;wt++){const Pt=ut[wt];cm(q,V,E,Pt)}Zt&&Ot.render(E);for(let wt=0,Nt=ut.length;wt<Nt;wt++){const Pt=ut[wt];lm(m,E,Pt,Pt.viewport)}}else V.length>0&&cm(q,V,E,k),Zt&&Ot.render(E),lm(m,E,k);R!==null&&C===0&&(vt.updateMultisampleRenderTarget(R),vt.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,k),bt.resetDefaultState(),w=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],At===!0&&dt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function _h(E,k,Y,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||kt.intersectsSprite(E)){q&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);const wt=G.update(E),Nt=E.material;Nt.visible&&m.push(E,wt,Nt,Y,Lt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||kt.intersectsObject(E))){const wt=G.update(E),Nt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(Nt)){const Pt=wt.groups;for(let jt=0,Jt=Pt.length;jt<Jt;jt++){const qt=Pt[jt],oe=Nt[qt.materialIndex];oe&&oe.visible&&m.push(E,wt,oe,Y,Lt.z,qt)}}else Nt.visible&&m.push(E,wt,Nt,Y,Lt.z,null)}}const ut=E.children;for(let wt=0,Nt=ut.length;wt<Nt;wt++)_h(ut[wt],k,Y,q)}function lm(E,k,Y,q){const V=E.opaque,ut=E.transmissive,wt=E.transparent;p.setupLightsView(Y),At===!0&&dt.setGlobalState(x.clippingPlanes,Y),q&&Q.viewport(I.copy(q)),V.length>0&&ul(V,k,Y),ut.length>0&&ul(ut,k,Y),wt.length>0&&ul(wt,k,Y),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function cm(E,k,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new pi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Hi:Yi,minFilter:ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const ut=p.state.transmissionRenderTarget[q.id],wt=q.viewport||I;ut.setSize(wt.z*x.transmissionResolutionScale,wt.w*x.transmissionResolutionScale);const Nt=x.getRenderTarget(),Pt=x.getActiveCubeFace(),jt=x.getActiveMipmapLevel();x.setRenderTarget(ut),x.getClearColor(W),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&Ot.render(Y);const Jt=x.toneMapping;x.toneMapping=kr;const qt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),At===!0&&dt.setGlobalState(x.clippingPlanes,q),ul(E,Y,q),vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut),J.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let be=0,We=k.length;be<We;be++){const Le=k[be],Ee=Le.object,$t=Le.geometry,Be=Le.material,fe=Le.group;if(Be.side===wn&&Ee.layers.test(q.layers)){const Fn=Be.side;Be.side=En,Be.needsUpdate=!0,hm(Ee,Y,q,$t,Be,fe),Be.side=Fn,Be.needsUpdate=!0,oe=!0}}oe===!0&&(vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut))}x.setRenderTarget(Nt,Pt,jt),x.setClearColor(W,O),qt!==void 0&&(q.viewport=qt),x.toneMapping=Jt}function ul(E,k,Y){const q=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ut=E.length;V<ut;V++){const wt=E[V],Nt=wt.object,Pt=wt.geometry,jt=wt.group;let Jt=wt.material;Jt.allowOverride===!0&&q!==null&&(Jt=q),Nt.layers.test(Y.layers)&&hm(Nt,k,Y,Pt,Jt,jt)}}function hm(E,k,Y,q,V,ut){E.onBeforeRender(x,k,Y,q,V,ut),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(x,k,Y,q,E,ut),V.transparent===!0&&V.side===wn&&V.forceSinglePass===!1?(V.side=En,V.needsUpdate=!0,x.renderBufferDirect(Y,k,q,V,E,ut),V.side=Mr,V.needsUpdate=!0,x.renderBufferDirect(Y,k,q,V,E,ut),V.side=wn):x.renderBufferDirect(Y,k,q,V,E,ut),E.onAfterRender(x,k,Y,q,V,ut)}function fl(E,k,Y){k.isScene!==!0&&(k=Et);const q=lt.get(E),V=p.state.lights,ut=p.state.shadowsArray,wt=V.state.version,Nt=$.getParameters(E,V.state,ut,k,Y),Pt=$.getProgramCacheKey(Nt);let jt=q.programs;q.environment=E.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(E.isMeshStandardMaterial?_t:Ct).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",nt),jt=new Map,q.programs=jt);let Jt=jt.get(Pt);if(Jt!==void 0){if(q.currentProgram===Jt&&q.lightsStateVersion===wt)return fm(E,Nt),Jt}else Nt.uniforms=$.getUniforms(E),E.onBeforeCompile(Nt,x),Jt=$.acquireProgram(Nt,Pt),jt.set(Pt,Jt),q.uniforms=Nt.uniforms;const qt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=dt.uniform),fm(E,Nt),q.needsLights=tx(E),q.lightsStateVersion=wt,q.needsLights&&(qt.ambientLightColor.value=V.state.ambient,qt.lightProbe.value=V.state.probe,qt.directionalLights.value=V.state.directional,qt.directionalLightShadows.value=V.state.directionalShadow,qt.spotLights.value=V.state.spot,qt.spotLightShadows.value=V.state.spotShadow,qt.rectAreaLights.value=V.state.rectArea,qt.ltc_1.value=V.state.rectAreaLTC1,qt.ltc_2.value=V.state.rectAreaLTC2,qt.pointLights.value=V.state.point,qt.pointLightShadows.value=V.state.pointShadow,qt.hemisphereLights.value=V.state.hemi,qt.directionalShadowMap.value=V.state.directionalShadowMap,qt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,qt.spotShadowMap.value=V.state.spotShadowMap,qt.spotLightMatrix.value=V.state.spotLightMatrix,qt.spotLightMap.value=V.state.spotLightMap,qt.pointShadowMap.value=V.state.pointShadowMap,qt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Jt,q.uniformsList=null,Jt}function um(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=ic.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function fm(E,k){const Y=lt.get(E);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function J_(E,k,Y,q,V){k.isScene!==!0&&(k=Et),vt.resetTextureUnits();const ut=k.fog,wt=q.isMeshStandardMaterial?k.environment:null,Nt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wo,Pt=(q.isMeshStandardMaterial?_t:Ct).get(q.envMap||wt),jt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Jt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),qt=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,be=!!Y.morphAttributes.color;let We=kr;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(We=x.toneMapping);const Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=Le!==void 0?Le.length:0,$t=lt.get(q),Be=p.state.lights;if(At===!0&&(j===!0||E!==_)){const Mn=E===_&&q.id===w;dt.setState(q,E,Mn)}let fe=!1;q.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Be.state.version||$t.outputColorSpace!==Nt||V.isBatchedMesh&&$t.batching===!1||!V.isBatchedMesh&&$t.batching===!0||V.isBatchedMesh&&$t.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&$t.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&$t.instancing===!1||!V.isInstancedMesh&&$t.instancing===!0||V.isSkinnedMesh&&$t.skinning===!1||!V.isSkinnedMesh&&$t.skinning===!0||V.isInstancedMesh&&$t.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&$t.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&$t.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&$t.instancingMorph===!1&&V.morphTexture!==null||$t.envMap!==Pt||q.fog===!0&&$t.fog!==ut||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==dt.numPlanes||$t.numIntersection!==dt.numIntersection)||$t.vertexAlphas!==jt||$t.vertexTangents!==Jt||$t.morphTargets!==qt||$t.morphNormals!==oe||$t.morphColors!==be||$t.toneMapping!==We||$t.morphTargetsCount!==Ee)&&(fe=!0):(fe=!0,$t.__version=q.version);let Fn=$t.currentProgram;fe===!0&&(Fn=fl(q,k,V));let Ps=!1,On=!1,ta=!1;const ke=Fn.getUniforms(),ti=$t.uniforms;if(Q.useProgram(Fn.program)&&(Ps=!0,On=!0,ta=!0),q.id!==w&&(w=q.id,On=!0),Ps||_!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ke.setValue(U,"projectionMatrix",E.projectionMatrix),ke.setValue(U,"viewMatrix",E.matrixWorldInverse);const Rn=ke.map.cameraPosition;Rn!==void 0&&Rn.setValue(U,pt.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&ke.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ke.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,On=!0,ta=!0)}if(V.isSkinnedMesh){ke.setOptional(U,V,"bindMatrix"),ke.setOptional(U,V,"bindMatrixInverse");const Mn=V.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),ke.setValue(U,"boneTexture",Mn.boneTexture,vt))}V.isBatchedMesh&&(ke.setOptional(U,V,"batchingTexture"),ke.setValue(U,"batchingTexture",V._matricesTexture,vt),ke.setOptional(U,V,"batchingIdTexture"),ke.setValue(U,"batchingIdTexture",V._indirectTexture,vt),ke.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ke.setValue(U,"batchingColorTexture",V._colorsTexture,vt));const ei=Y.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&ct.update(V,Y,Fn),(On||$t.receiveShadow!==V.receiveShadow)&&($t.receiveShadow=V.receiveShadow,ke.setValue(U,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ti.envMap.value=Pt,ti.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(ti.envMapIntensity.value=k.environmentIntensity),On&&(ke.setValue(U,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&Q_(ti,ta),ut&&q.fog===!0&&st.refreshFogUniforms(ti,ut),st.refreshMaterialUniforms(ti,q,z,X,p.state.transmissionRenderTarget[E.id]),ic.upload(U,um($t),ti,vt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ic.upload(U,um($t),ti,vt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ke.setValue(U,"center",V.center),ke.setValue(U,"modelViewMatrix",V.modelViewMatrix),ke.setValue(U,"normalMatrix",V.normalMatrix),ke.setValue(U,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Mn=q.uniformsGroups;for(let Rn=0,xh=Mn.length;Rn<xh;Rn++){const Jr=Mn[Rn];te.update(Jr,Fn),te.bind(Jr,Fn)}}return Fn}function Q_(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function tx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,k,Y){const q=lt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=k,lt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const Y=lt.get(E);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const ex=U.createFramebuffer();this.setRenderTarget=function(E,k=0,Y=0){R=E,A=k,C=Y;let q=!0,V=null,ut=!1,wt=!1;if(E){const Pt=lt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)vt.setupRenderTarget(E);else if(Pt.__hasExternalTextures)vt.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qt=E.depthTexture;if(Pt.__boundDepthTexture!==qt){if(qt!==null&&lt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(E)}}const jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(wt=!0);const Jt=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?V=Jt[k][Y]:V=Jt[k],ut=!0):E.samples>0&&vt.useMultisampledRTT(E)===!1?V=lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?V=Jt[Y]:V=Jt,I.copy(E.viewport),N.copy(E.scissor),B=E.scissorTest}else I.copy(at).multiplyScalar(z).floor(),N.copy(xt).multiplyScalar(z).floor(),B=yt;if(Y!==0&&(V=ex),Q.bindFramebuffer(U.FRAMEBUFFER,V)&&q&&Q.drawBuffers(E,V),Q.viewport(I),Q.scissor(N),Q.setScissorTest(B),ut){const Pt=lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pt.__webglTexture,Y)}else if(wt){const Pt=k;for(let jt=0;jt<E.textures.length;jt++){const Jt=lt.get(E.textures[jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+jt,Jt.__webglTexture,Y,Pt)}}else if(E!==null&&Y!==0){const Pt=lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(E,k,Y,q,V,ut,wt,Nt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){Q.bindFramebuffer(U.FRAMEBUFFER,Pt);try{const jt=E.textures[Nt],Jt=jt.format,qt=jt.type;if(!tt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&Y>=0&&Y<=E.height-V&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(k,Y,q,V,Vt.convert(Jt),Vt.convert(qt),ut))}finally{const jt=R!==null?lt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(E,k,Y,q,V,ut,wt,Nt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt)if(k>=0&&k<=E.width-q&&Y>=0&&Y<=E.height-V){Q.bindFramebuffer(U.FRAMEBUFFER,Pt);const jt=E.textures[Nt],Jt=jt.format,qt=jt.type;if(!tt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,oe),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(k,Y,q,V,Vt.convert(Jt),Vt.convert(qt),0);const be=R!==null?lt.get(R).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,be);const We=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ty(U,We,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,oe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.deleteBuffer(oe),U.deleteSync(We),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Y=0){const q=Math.pow(2,-Y),V=Math.floor(E.image.width*q),ut=Math.floor(E.image.height*q),wt=k!==null?k.x:0,Nt=k!==null?k.y:0;vt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,wt,Nt,V,ut),Q.unbindTexture()};const nx=U.createFramebuffer(),ix=U.createFramebuffer();this.copyTextureToTexture=function(E,k,Y=null,q=null,V=0,ut=null){ut===null&&(V!==0?(Va("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=V,V=0):ut=0);let wt,Nt,Pt,jt,Jt,qt,oe,be,We;const Le=E.isCompressedTexture?E.mipmaps[ut]:E.image;if(Y!==null)wt=Y.max.x-Y.min.x,Nt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,jt=Y.min.x,Jt=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{const ei=Math.pow(2,-V);wt=Math.floor(Le.width*ei),Nt=Math.floor(Le.height*ei),E.isDataArrayTexture?Pt=Le.depth:E.isData3DTexture?Pt=Math.floor(Le.depth*ei):Pt=1,jt=0,Jt=0,qt=0}q!==null?(oe=q.x,be=q.y,We=q.z):(oe=0,be=0,We=0);const Ee=Vt.convert(k.format),$t=Vt.convert(k.type);let Be;k.isData3DTexture?(vt.setTexture3D(k,0),Be=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(vt.setTexture2DArray(k,0),Be=U.TEXTURE_2D_ARRAY):(vt.setTexture2D(k,0),Be=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const fe=U.getParameter(U.UNPACK_ROW_LENGTH),Fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ps=U.getParameter(U.UNPACK_SKIP_PIXELS),On=U.getParameter(U.UNPACK_SKIP_ROWS),ta=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qt);const ke=E.isDataArrayTexture||E.isData3DTexture,ti=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const ei=lt.get(E),Mn=lt.get(k),Rn=lt.get(ei.__renderTarget),xh=lt.get(Mn.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,xh.__webglFramebuffer);for(let Jr=0;Jr<Pt;Jr++)ke&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,V,qt+Jr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(k).__webglTexture,ut,We+Jr)),U.blitFramebuffer(jt,Jt,wt,Nt,oe,be,wt,Nt,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||lt.has(E)){const ei=lt.get(E),Mn=lt.get(k);Q.bindFramebuffer(U.READ_FRAMEBUFFER,nx),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,ix);for(let Rn=0;Rn<Pt;Rn++)ke?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ei.__webglTexture,V,qt+Rn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ei.__webglTexture,V),ti?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mn.__webglTexture,ut,We+Rn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mn.__webglTexture,ut),V!==0?U.blitFramebuffer(jt,Jt,wt,Nt,oe,be,wt,Nt,U.COLOR_BUFFER_BIT,U.NEAREST):ti?U.copyTexSubImage3D(Be,ut,oe,be,We+Rn,jt,Jt,wt,Nt):U.copyTexSubImage2D(Be,ut,oe,be,jt,Jt,wt,Nt);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ti?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Be,ut,oe,be,We,wt,Nt,Pt,Ee,$t,Le.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Be,ut,oe,be,We,wt,Nt,Pt,Ee,Le.data):U.texSubImage3D(Be,ut,oe,be,We,wt,Nt,Pt,Ee,$t,Le):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,oe,be,wt,Nt,Ee,$t,Le.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,oe,be,Le.width,Le.height,Ee,Le.data):U.texSubImage2D(U.TEXTURE_2D,ut,oe,be,wt,Nt,Ee,$t,Le);U.pixelStorei(U.UNPACK_ROW_LENGTH,fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ps),U.pixelStorei(U.UNPACK_SKIP_ROWS,On),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ta),ut===0&&k.generateMipmaps&&U.generateMipmap(Be),Q.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?vt.setTextureCube(E,0):E.isData3DTexture?vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?vt.setTexture2DArray(E,0):vt.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,Q.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}}const rc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lE=new Ld(-1,1,1,-1,0,1);class cE extends Fe{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const hE=new cE;class Dd{constructor(t){this._mesh=new se(hE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class uE extends Xo{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ga.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Dd(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class E0 extends Xo{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class fE extends Xo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dE{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new rt);this._width=i.width,this._height=i.height,n=new pi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uE(rc),this.copyPass.material.blending=mr,this.clock=new b3}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}E0!==void 0&&(o instanceof E0?i=!0:o instanceof fE&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class pE extends Xo{constructor(t,n,i=null,r=null,s=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ht}render(t,n,i){const r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}}const mE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ao extends Xo{constructor(t,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Ht(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pi(s,o,{type:Hi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new pi(s,o,{type:Hi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new pi(s,o,{type:Hi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=mE;this.highPassUniforms=Ga.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ga.clone(rc.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:rc.vertexShader,fragmentShader:rc.fragmentShader,blending:Ae,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ht,this._oldClearAlpha=1,this._basic=new In,this._fsQuad=new Dd(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new rt(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,n,i,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ao.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ao.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ao.BlurDirectionX=new rt(1,0);Ao.BlurDirectionY=new rt(0,1);const Xl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gE extends Xo{constructor(){super(),this.uniforms=Ga.clone(Xl.uniforms),this.material=new u3({name:Xl.name,uniforms:this.uniforms,vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader}),this._fsQuad=new Dd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===u1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===f1?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===d1?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ld?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===m1?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===g1?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===p1&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const pa=new D;function ii(e,t,n,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;pa.copy(t),pa[i]=0,pa.normalize();const c=.5*o/(o+a),h=1-pa.angleTo(e)/l;return Math.sign(pa[n])===1?h*c:a/(o+a)+c+c*(1-h)}class Ur extends Ho{constructor(t=1,n=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,n/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,h=new D(t,n,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new D,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[S+0]=ii(v,c,"z","y",s,i),d[S+1]=1-ii(v,c,"y","z",s,n);break;case 1:v.set(-1,0,0),d[S+0]=1-ii(v,c,"z","y",s,i),d[S+1]=1-ii(v,c,"y","z",s,n);break;case 2:v.set(0,1,0),d[S+0]=1-ii(v,c,"x","z",s,t),d[S+1]=ii(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[S+0]=1-ii(v,c,"x","z",s,t),d[S+1]=1-ii(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[S+0]=1-ii(v,c,"x","y",s,t),d[S+1]=1-ii(v,c,"y","x",s,n);break;case 5:v.set(0,0,-1),d[S+0]=ii(v,c,"x","y",s,t),d[S+1]=1-ii(v,c,"y","x",s,n);break}}static fromJSON(t){return new Ur(t.width,t.height,t.depth,t.segments,t.radius)}}const Ya=[{baseY:1.35,height:2.05,radius:3.15,lobes:7,phase:.25,twist:.055},{baseY:2.3,height:1.95,radius:2.68,lobes:8,phase:1.15,twist:-.05},{baseY:3.25,height:1.85,radius:2.22,lobes:7,phase:2.05,twist:.06},{baseY:4.2,height:1.75,radius:1.78,lobes:6,phase:.62,twist:-.055},{baseY:5.1,height:1.65,radius:1.36,lobes:6,phase:1.75,twist:.06},{baseY:5.98,height:1.5,radius:.96,lobes:5,phase:2.6,twist:-.06},{baseY:6.8,height:1.3,radius:.58,lobes:5,phase:.95,twist:.07}].map(e=>({...e,topY:e.baseY+e.height})),us=Ya[Ya.length-1].topY,vE=.92;function tv(e,t){if(t<e.baseY||t>e.topY)return 0;const n=(e.topY-t)/e.height;return e.radius*Math.pow(Math.max(0,n),vE)}function Ei(e){let t=0;for(const n of Ya){const i=tv(n,e);i>t&&(t=i)}return t}function _E(e,t){t<e&&([e,t]=[t,e]);let n=0;for(const i of Ya){if(t<i.baseY||e>i.topY)continue;const r=Math.max(e,i.baseY),s=tv(i,r);s>n&&(n=s)}return n}const Xt=Math.PI*2;function Ud(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const yn=(e,t,n)=>Math.min(n,Math.max(t,e)),vs=(e,t)=>(e%t+t)%t,ai=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function xE(e,t){let n=vs(t-e+Math.PI,Xt)-Math.PI;return n===-Math.PI&&(n=Math.PI),n}function ev(e,t,n,i){return e+xE(e,t)*(1-Math.exp(-n*i))}function $n(e,t){const n=document.createElement("canvas");return n.width=e,n.height=t,n}function jn(e,{srgb:t=!0}={}){const n=new Sd(e);return t&&(n.colorSpace=un),n.minFilter=ur,n.magFilter=fi,n.generateMipmaps=!0,n}function dr(e,t,n=1){const i=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453123;return i-Math.floor(i)}function nv(e,t,n=1){const i=Math.floor(e),r=Math.floor(t),s=e-i,o=t-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=dr(i,r,n),h=dr(i+1,r,n),u=dr(i,r+1,n),f=dr(i+1,r+1,n);return(c+(h-c)*a)*(1-l)+(u+(f-u)*a)*l}function T0(e,t,n=1,i=4){let r=0,s=.5,o=0;for(let a=0;a<i;a+=1)r+=s*nv(e,t,n+a*13.17),o+=s,e=e*2.07+11.3,t=t*2.07+7.9,s*=.5;return r/o}function vc(e,t,n=1,i=6,r=4){let s=0,o=0;for(let a=0;a<i;a+=1){const l=1+Math.floor(dr(a,1,n)*r),c=1+Math.floor(dr(a,2,n)*r),h=dr(a,3,n)*Math.PI*2,u=1/(1+a*.24);s+=Math.sin((e*l+t*c)*Math.PI*2+h)*u,o+=u}return s/o}function Nd(e=256){const t=$n(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,0.95)"),r.addColorStop(.28,"rgba(255,255,255,0.58)"),r.addColorStop(.55,"rgba(255,255,255,0.16)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),jn(t)}function yE(e=256){const t=$n(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.08,"rgba(255,255,255,0.8)"),r.addColorStop(.22,"rgba(190,215,255,0.18)"),r.addColorStop(1,"rgba(160,190,255,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),n.globalCompositeOperation="lighter";function s(o,a,l,c){n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(-a,0,a,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(-a,0),n.quadraticCurveTo(0,-l,a,0),n.quadraticCurveTo(0,l,-a,0),n.fill(),n.restore()}return s(0,i*.98,i*.07,.95),s(Math.PI/2,i*.98,i*.07,.95),s(Math.PI/4,i*.42,i*.035,.5),s(-Math.PI/4,i*.42,i*.035,.5),jn(t)}function iv(e=256){const t=$n(e,e),n=t.getContext("2d"),i=e/2,r=e*.415;n.save(),n.translate(i,i),n.lineCap="round",n.strokeStyle="rgba(255,255,255,0.96)",n.shadowColor="rgba(255,224,170,0.95)",n.shadowBlur=e*.035,n.lineWidth=e*.013;for(let s=0;s<4;s+=1){const o=s*(Math.PI/2)+.22;n.beginPath(),n.arc(0,0,r,o,o+Math.PI/2-.44),n.stroke()}n.fillStyle="rgba(255,255,255,0.98)";for(let s=0;s<4;s+=1){const o=s*(Math.PI/2),a=Math.cos(o)*r,l=Math.sin(o)*r;n.save(),n.translate(a,l),n.rotate(o),n.beginPath(),n.moveTo(e*.022,0),n.lineTo(0,e*.011),n.lineTo(-e*.022,0),n.lineTo(0,-e*.011),n.closePath(),n.fill(),n.restore()}return n.restore(),jn(t)}function ME(e=512){const t=$n(e,e),n=t.getContext("2d"),i=e/2;n.globalCompositeOperation="lighter";const r=n.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,232,170,0.95)"),r.addColorStop(.12,"rgba(255,214,125,0.45)"),r.addColorStop(.36,"rgba(255,196,96,0.1)"),r.addColorStop(1,"rgba(255,180,70,0)"),n.fillStyle=r,n.fillRect(0,0,e,e);for(let s=0;s<16;s+=1){const o=s/16*Math.PI*2,a=s%2===0,l=a?i*.96:i*.58,c=a?i*.045:i*.03;n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(0,0,l,0);h.addColorStop(0,"rgba(255,240,200,0.7)"),h.addColorStop(.35,"rgba(255,216,140,0.28)"),h.addColorStop(1,"rgba(255,200,100,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(0,-c),n.quadraticCurveTo(l*.5,-c*.2,l,0),n.quadraticCurveTo(l*.5,c*.2,0,c),n.closePath(),n.fill(),n.restore()}return jn(t)}function SE(e=128){const t=$n(e,e),n=t.getContext("2d"),i=e/2;n.translate(i,i),n.lineCap="round",n.shadowColor="rgba(210,230,255,0.95)",n.shadowBlur=e*.055;const r=e*.36;for(let o=0;o<6;o+=1){n.save(),n.rotate(o/6*Math.PI*2),n.strokeStyle="rgba(250,253,255,0.97)",n.lineWidth=Math.max(1.4,e*.034),n.beginPath(),n.moveTo(0,0),n.lineTo(r,0),n.stroke(),n.lineWidth=Math.max(1,e*.023);for(const[a,l,c]of[[.42,.24,.92],[.66,.2,.86],[.84,.12,.78]])for(const h of[-1,1])n.beginPath(),n.moveTo(r*a,0),n.lineTo(r*(a+Math.cos(c)*l),h*r*Math.sin(c)*l),n.stroke();n.restore()}const s=n.createRadialGradient(0,0,0,0,0,e*.13);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.36,"rgba(240,248,255,0.85)"),s.addColorStop(1,"rgba(220,236,255,0)"),n.fillStyle=s,n.beginPath(),n.arc(0,0,e*.13,0,Math.PI*2),n.fill(),n.shadowBlur=0,jn(t)}function bE(e=512){const t=$n(e,e),n=t.getContext("2d"),i=n.createImageData(e,e),r=i.data,s=Math.PI*2,o=73;for(let l=0;l<e;l+=1){const c=l/e;for(let h=0;h<e;h+=1){const u=h/e,f=Math.sin(u*s*3+Math.sin(c*s*2)*.8)*.5+Math.sin(c*s*4+Math.sin(u*s*3)*.6)*.34,d=vc(u,c,o,6,4)*.55,g=vc(u,c,o+9,6,17)*.5,v=dr(h,l,o+37);let m=171+f*3+d*30+g*18;v>.9965&&(m+=(v-.9965)*9e3);const p=(l*e+h)*4;r[p]=Math.max(0,Math.min(255,m*.87)),r[p+1]=Math.max(0,Math.min(255,m*.95)),r[p+2]=Math.max(0,Math.min(255,m*1.1)),r[p+3]=255}}n.putImageData(i,0,0);const a=Ud(98629031);for(let l=0;l<1100;l+=1){const c=a()*e,h=a()*e,u=.35+Math.pow(a(),3)*1.6;n.fillStyle=`rgba(238,247,255,${.3+a()*.58})`,n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n.fill()}return jn(t)}function wE(e=512){const t=$n(e,e),n=t.getContext("2d"),i=new Float32Array(e*e),r=Math.PI*2,s=61,o=(h,u)=>{const f=Math.sin(h*r*2+Math.sin(u*r*1.5)*.9)*.2+Math.sin(u*r*1.3+Math.sin(h*r*2)*.7)*.12,d=vc(h,u,s,6,4)*.78,g=vc(h,u,s+3,4,13)*.18;return f+d+g};for(let h=0;h<e;h+=1)for(let u=0;u<e;u+=1)i[h*e+u]=o(u/e,h/e);const a=n.createImageData(e,e),l=a.data,c=24;for(let h=0;h<e;h+=1){const u=(h-1+e)%e,f=(h+1)%e;for(let d=0;d<e;d+=1){const g=(d-1+e)%e,v=(d+1)%e,m=(i[h*e+v]-i[h*e+g])*c,p=(i[f*e+d]-i[u*e+d])*c;let S=-m,b=p,x=1;const L=Math.hypot(S,b,x);S/=L,b/=L,x/=L;const A=(h*e+d)*4;l[A]=Math.round((S*.5+.5)*255),l[A+1]=Math.round((b*.5+.5)*255),l[A+2]=Math.round((x*.5+.5)*255),l[A+3]=255}}return n.putImageData(a,0,0),jn(t,{srgb:!1})}function EE(e=256){const t=$n(e,e),n=t.getContext("2d"),i=n.createImageData(e,e),r=i.data;for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){const l=(dr(a,o,19)-.5)*62,c=Math.sin(a*.55+Math.sin(o*.08)*2.2)*9+Math.sin(o*.31+a*.09)*7,h=(nv(a*.045,o*.045,23)-.5)*44,u=Math.max(0,Math.min(255,128+l+c+h)),f=(o*e+a)*4;r[f]=u,r[f+1]=u,r[f+2]=u,r[f+3]=255}n.putImageData(i,0,0);const s=jn(t,{srgb:!1});return s.wrapS=hr,s.wrapT=hr,s}function rv(e=512,t=64){const n=$n(e,t),i=n.getContext("2d"),r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.35,"rgba(180,215,255,0.22)"),r.addColorStop(.78,"rgba(240,247,255,0.85)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.ellipse(e/2,t/2,e/2,t*.22,0,0,Math.PI*2),i.fill();const s=i.createRadialGradient(e*.93,t/2,0,e*.93,t/2,t*.8);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.45,"rgba(200,225,255,0.2)"),s.addColorStop(1,"rgba(180,210,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),jn(n)}function TE(e=512){const t=$n(e,e),n=t.getContext("2d");n.clearRect(0,0,e,e),n.globalCompositeOperation="lighter";const i=[{x:.5,y:.48,r:.46,color:"rgba(86, 72, 214, 0.5)"},{x:.32,y:.5,r:.34,color:"rgba(34, 158, 178, 0.36)"},{x:.68,y:.46,r:.33,color:"rgba(190, 82, 178, 0.31)"},{x:.56,y:.33,r:.29,color:"rgba(52, 104, 250, 0.32)"},{x:.43,y:.64,r:.36,color:"rgba(132, 72, 218, 0.24)"},{x:.5,y:.5,r:.2,color:"rgba(255, 188, 114, 0.12)"}];for(const r of i){const s=e*r.x,o=e*r.y,a=e*r.r,l=n.createRadialGradient(s,o,0,s,o,a);l.addColorStop(0,r.color),l.addColorStop(.45,r.color.replace(/[\d.]+\)$/,"0.18)")),l.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=l,n.fillRect(0,0,e,e)}for(let r=0;r<260;r+=1){const s=r*2.399963%(Math.PI*2),o=e*(.08+r*37%100/100*.38),a=e*.5+Math.cos(s)*o,l=e*.5+Math.sin(s)*o*.72,c=.5+r*7%5*.32;n.fillStyle=`rgba(255, 248, 232, ${.18+r*11%5*.06})`,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}return n.globalCompositeOperation="source-over",jn(t)}function A0(e=512){const t=$n(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,0.75)"),r.addColorStop(.22,"rgba(255,244,220,0.4)"),r.addColorStop(.55,"rgba(255,225,180,0.1)"),r.addColorStop(1,"rgba(255,210,150,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),jn(t)}function AE(e=1024,t=512){const n=$n(e,t),i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#070c1d"),r.addColorStop(.28,"#152752"),r.addColorStop(.46,"#493b76"),r.addColorStop(.53,"#885e88"),r.addColorStop(.63,"#3f5c8e"),r.addColorStop(.8,"#8ba7ce"),r.addColorStop(1,"#52709b"),i.fillStyle=r,i.fillRect(0,0,e,t),i.globalCompositeOperation="lighter";const s=[[.13,.33,.09,"rgba(255,224,168,0.78)"],[.31,.45,.12,"rgba(255,126,110,0.4)"],[.47,.25,.11,"rgba(138,188,255,0.42)"],[.62,.42,.13,"rgba(255,196,98,0.42)"],[.74,.36,.09,"rgba(126,226,255,0.4)"],[.86,.48,.14,"rgba(184,130,255,0.36)"],[.58,.16,.06,"rgba(230,238,255,0.72)"]];for(const[a,l,c,h]of s){const u=a*e,f=l*t,d=c*t,g=i.createRadialGradient(u,f,0,u,f,d);g.addColorStop(0,h),g.addColorStop(.45,h.replace(/[\d.]+\)$/,"0.18)")),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-d,f-d,d*2,d*2)}i.globalCompositeOperation="source-over";const o=jn(n);return o.mapping=uc,o}function CE(e=512,t=128){const n=$n(e,t),i=n.getContext("2d"),r=i.createImageData(e,t),s=r.data;for(let o=0;o<t;o+=1){const a=o/(t-1),l=Math.pow(Math.sin(Math.PI*Math.min(1,a*1.04)),1.4)*(1-.36*Math.max(0,a-.68)/.32);for(let c=0;c<e;c+=1){const h=c/(e-1),u=T0(h*5.2+.8,a*2.6+1.4,83,4),f=T0(h*13+4.1,a*6.2+.7,89,2),d=Math.pow(Math.max(0,Math.min(1,(u-.25)*1.6)),1.3)*(.58+f*.6),g=Math.min(1,h/.12)*Math.min(1,(1-h)/.12),v=Math.max(0,Math.min(1,g*l*d*.92)),m=(o*e+c)*4;s[m]=188,s[m+1]=207,s[m+2]=237,s[m+3]=Math.round(v*255)}}return i.putImageData(r,0,0),jn(n)}const RE=`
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
`,PE=`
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
`,LE=`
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
`,IE=`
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
`,DE=["#ffd166","#fff1dc","#ff8a7a","#ff7fb2","#5bc7ff","#a78bfa","#55e0b2","#ffb057"],UE={white:"#edf5ff",blue:"#bfe0ff",ice:"#9ad7ff",gold:"#ffe0a0",warm:"#ffefd2",violet:"#d1bfff",pink:"#ffbad8",mint:"#a8f2da"};function NE(e=.66,t=.29){const n=new Uc;for(let i=0;i<10;i+=1){const r=i%2===0?e:t,s=-Math.PI/2+i*Math.PI/5,o=Math.cos(s)*r,a=Math.sin(s)*r;i===0?n.moveTo(o,a):n.lineTo(o,a)}return n.closePath(),n}function FE(){const e=new fn;e.name="star-topper";const t=new el(NE(),{depth:.16,bevelEnabled:!0,bevelSegments:2,bevelSize:.035,bevelThickness:.035,curveSegments:1});t.center();const n=new zr({color:"#ffe4a3",emissive:"#ffae42",emissiveIntensity:.55,metalness:.25,roughness:.2}),i=new se(t,n);i.scale.setScalar(.95),i.castShadow=!1,e.add(i);const r=ME(512),s=new In({map:r,color:"#ffe4ad",transparent:!0,opacity:.06,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,side:wn}),o=new se(new xn(2.8,2.8),s);o.position.z=-.3,o.renderOrder=8,e.add(o);const a=Nd(256),l=new Gi({map:a,color:"#ffd58a",transparent:!0,opacity:.055,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),c=new fr(l);c.scale.setScalar(1.85),c.position.z=.12,c.renderOrder=7,e.add(c);const h=new Gi({map:a,color:"#fff8e6",transparent:!0,opacity:.1,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),u=new fr(h);return u.scale.setScalar(.72),u.position.z=.25,u.renderOrder=9,e.add(u),{group:e,star:i,rays:o,halo:c,core:u}}let iu=null,ma=null,ga=null;function OE(){if(ma)return ma;const e=new Uc;return e.moveTo(.012,0),e.bezierCurveTo(-.005,.1,.045,.165,.125,.15),e.bezierCurveTo(.195,.135,.245,.06,.235,.005),e.bezierCurveTo(.225,-.06,.16,-.125,.09,-.11),e.bezierCurveTo(.045,-.1,.015,-.055,.012,0),ma=new el(e,{depth:.026,bevelEnabled:!0,bevelSegments:2,bevelSize:.006,bevelThickness:.005,curveSegments:16}),ma.translate(0,0,-.013),ma}function BE(){if(ga)return ga;const e=new Uc;return e.moveTo(-.042,0),e.lineTo(.042,0),e.lineTo(.058,-.285),e.lineTo(0,-.24),e.lineTo(-.058,-.285),e.closePath(),ga=new el(e,{depth:.013,bevelEnabled:!0,bevelSegments:1,bevelSize:.004,bevelThickness:.004,curveSegments:2}),ga.translate(0,0,-.0065),ga}function kE({width:e,height:t,depth:n,color:i,ribbonColor:r,position:s,rotation:o=0}){const a=new fn;a.position.set(s[0],s[1],s[2]),a.rotation.y=o,iu||(iu=EE(256));const l=iu,c=new xf({color:i,roughness:.62,metalness:.02,clearcoat:.12,clearcoatRoughness:.55,sheen:.32,sheenRoughness:.6,sheenColor:new Ht("#f0dfc6"),bumpMap:l,bumpScale:.024}),h=new xf({color:r,roughness:.28,metalness:.3,clearcoat:.55,clearcoatRoughness:.2,sheen:.35,sheenRoughness:.45,sheenColor:new Ht("#fff0d4"),side:wn}),u=Math.min(e,t,n)*.05,f=new se(new Ur(e,t,n,4,u),c);f.position.y=t/2,f.castShadow=!0,f.receiveShadow=!0,a.add(f);const d=new se(new Ur(e*.975,.018,n*.975,3,.0072),new zr({color:"#cbdbf0",roughness:.9,metalness:0}));d.position.y=t+.001,d.receiveShadow=!0,d.castShadow=!1,a.add(d);const g=Math.min(e,n)*.105,m=t+.016,p=new se(new Ur(g,.02,n+.03,2,.007),h);p.position.y=m,a.add(p);const S=new se(new Ur(e+.03,.02,g,2,.007),h);S.position.y=m,a.add(S);const b=new se(new Ur(g,t+.015,.018,2,.006),h);b.position.set(0,t/2,n/2+.006),a.add(b);const x=b.clone();x.position.z=-n/2-.006,a.add(x);const L=new se(new Ur(.018,t+.015,g,2,.006),h);L.position.set(e/2+.006,t/2,0),a.add(L);const A=L.clone();A.position.x=-e/2-.006,a.add(A);const C=new fn;C.position.y=m+.023;const R=Math.min(e,n)*.94,w=OE();for(const N of[-1,1])for(let B=0;B<2;B+=1){const W=new se(w,h),O=B===0?1:.78;W.scale.set(N*R*O,R*O*(B===0?.98:.82),B===0?1:.86),W.position.set(N*R*.012,R*(.014+B*.035),B===0?0:-.015),W.rotation.set(B===0?-.07:.1,N*(B===0?.28:.58),N*(B===0?.1:-.23)),C.add(W)}const _=new se(new bs(R*.055,12,9),h);_.scale.set(1,.78,.78),_.position.y=R*.028,C.add(_),a.add(C);const I=BE();for(const N of[-1,1]){const B=new se(I,h);B.scale.set(R*1.08,R,1),B.position.set(N*R*.04,m+.022,.015),B.rotation.set(-Math.PI/2+.09,0,N*.2),a.add(B)}return a}function Yl(e,t,n){const i=Math.cos(e.lobes*n+e.phase*1.65),r=Math.cos((e.lobes*2+1)*n+e.phase*.7),s=1+.115*i*Math.pow(t,1.8)+.032*r*Math.pow(t,1.15),o=n+e.twist*t,a=e.radius*Math.pow(t,.92)*s,l=e.baseY+e.height*(1-t)-.16*Math.pow(t,3)*(.55+.45*i);return{x:Math.cos(o)*a,y:l,z:Math.sin(o)*a,lobe:i}}function zE(e){const t=new fn;t.name="tree-decorations";const n=new Ze,i=new Ht,r=new bs(1,20,14),s=new xf({color:16777215,roughness:.11,metalness:.28,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:.94}),o=[["#d8bd8c",.17],["#c8cbd0",.14],["#9d7b47",.12],["#7e2638",.18],["#1d6050",.14],["#263f70",.15],["#713b63",.06],["#694793",.04]],a=()=>{let _=e();for(const[I,N]of o)if(_-=N,_<=0)return I;return o[0][0]},l=58,c=new ha(r,s,l);c.name="glass-baubles";for(let _=0;_<l;_+=1){const I=1.65+Math.pow(e(),.86)*(us-2.15),N=e()*Xt,B=Ei(I)*1.05+.055+e()*.055,W=.035+Math.pow(e(),1.8)*.055;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(e()*.5,e()*Xt,e()*.5),n.scale.set(W,W*(1+e()*.16),W),n.updateMatrix(),c.setMatrixAt(_,n.matrix),i.set(a()),c.setColorAt(_,i)}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.frustumCulled=!1,t.add(c);const h=18,u=new ha(r,s,h);u.name="glass-drops";const f=["#d1b17a","#c6ccd4","#d8c4a0","#a88b62","#e6dcc4"];for(let _=0;_<h;_+=1){const I=1.95+e()*(us-2.45),N=e()*Xt,B=Ei(I)*1.06+.06,W=.026+e()*.022;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(0,N,(e()-.5)*.25),n.scale.set(W,W*(1.9+e()*.8),W),n.updateMatrix(),u.setMatrixAt(_,n.matrix),i.set(f[Math.floor(e()*f.length)]),u.setColorAt(_,i)}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.frustumCulled=!1,t.add(u);const d=new Cd(1,0),g=new zr({color:"#ffd891",metalness:.55,roughness:.17,emissive:"#ffb35a",emissiveIntensity:.46}),v=22,m=new ha(d,g,v);m.name="gold-star-ornaments";for(let _=0;_<v;_+=1){const I=1.95+e()*(us-2.65),N=e()*Xt,B=Ei(I)*1.075+.07,W=.036+e()*.035;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(e()*Xt,e()*Xt,e()*Xt),n.scale.set(W,W*1.35,W),n.updateMatrix(),m.setMatrixAt(_,n.matrix)}m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,t.add(m);const p=new zr({color:"#c3e0ff",emissive:"#70a9e6",emissiveIntensity:.32,metalness:.2,roughness:.06,transparent:!0,opacity:.72,depthWrite:!1}),S=22,b=new ha(d,p,S);b.name="crystal-sparks";for(let _=0;_<S;_+=1){const I=1.95+e()*(us-2.65),N=e()*Xt,B=Ei(I)*1.075+.06,W=.024+e()*.02;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(e()*.6,e()*Xt,e()*.6),n.scale.set(W,W*(1.65+e()*.7),W),n.updateMatrix(),b.setMatrixAt(_,n.matrix)}b.instanceMatrix.needsUpdate=!0,b.frustumCulled=!1,t.add(b);const x=new bs(1,9,7),L=new zr({color:"#d9b673",metalness:.68,roughness:.23,emissive:"#9b6724",emissiveIntensity:.24}),A=[78,62],C=A[0]+A[1],R=new ha(x,L,C);R.name="gold-bead-garland";let w=0;for(let _=0;_<A.length;_+=1){const I=A[_],N=_===0?.55:3.35;for(let B=0;B<I;B+=1){const W=(B+.4)/I,O=1.72+W*(us-2.02),H=N+W*Xt*(2.25+_*.18)+Math.sin(W*Xt*1.2+N)*.09,X=Ei(O)*1.075+.032,z=.012+e()*.012;n.position.set(Math.cos(H)*X,O,Math.sin(H)*X),n.rotation.set(0,0,0),n.scale.setScalar(z),n.updateMatrix(),R.setMatrixAt(w,n.matrix),w+=1}}return R.instanceMatrix.needsUpdate=!0,R.frustumCulled=!1,t.add(R),t}class VE{constructor({quality:t="high"}={}){this.quality=t,this.root=new fn,this.root.name="starlight-christmas-tree",this.root.position.y=.04,this.rotationGroup=new fn,this.rotationGroup.name="rotating-star-tree",this.root.add(this.rotationGroup),this.lightUniforms=null,this.dustUniforms=null;const n=Ud(133061137),i=O=>new Ht(UE[O]),r=[],s=[],o=[],a=[],l=(O,H,X,z,et)=>{r.push(O,H,X),s.push(z.r,z.g,z.b),o.push(et),a.push(n())},c=O=>{const H=n();let X=0;for(const[z,et]of O)if(X+=et,H<=X)return i(z);return i(O[O.length-1][0])},h=[["white",.28],["gold",.27],["ice",.16],["violet",.15],["pink",.14]],u=[["white",.32],["ice",.22],["violet",.2],["gold",.26]],f=[["white",.37],["blue",.17],["violet",.17],["gold",.24],["warm",.05]],d=[["white",.38],["blue",.16],["violet",.14],["gold",.24],["warm",.08]],g=[["white",.38],["blue",.2],["ice",.16],["violet",.12],["gold",.14]],v=[["gold",.5],["warm",.32],["white",.18]];for(const O of Ya){for(let ot=0;ot<180;ot+=1){const at=ot/180*Xt+(n()-.5)*.035,xt=.975+n()*.02,yt=Yl(O,xt,at),kt=n()>.9;l(yt.x,yt.y+(n()-.5)*.04,yt.z,c(h),(kt?.06:.026)+n()*(kt?.035:.028))}const X=150;for(let ot=0;ot<X;ot+=1){const at=n()*Xt,xt=.73+n()*.08,yt=Yl(O,xt,at);l(yt.x,yt.y,yt.z,c(u),.018+n()*.03+(n()>.92?.022:0))}const z=110;for(let ot=0;ot<z;ot+=1){const at=n()*Xt,xt=.46+n()*.1,yt=Yl(O,xt,at);l(yt.x,yt.y,yt.z,c(f),.014+n()*.024)}const et=420;for(let ot=0;ot<et;ot+=1){const at=n()*Xt,xt=.1+Math.pow(n(),.78)*.9,yt=Yl(O,xt,at);l(yt.x*(.96+n()*.08),yt.y+(n()-.5)*.1,yt.z*(.96+n()*.08),c(d),.009+Math.pow(n(),1.8)*.028)}}for(let O=0;O<2600;O+=1){const H=1.4+n()*6.65,z=Ei(H)*(.06+.9*Math.sqrt(n())),et=n()*Xt;l(Math.cos(et)*z,H,Math.sin(et)*z,c(g),.008+Math.pow(n(),1.8)*.026)}for(let O=0;O<260;O+=1){const H=.38+n()*1.4,X=n()*Xt,z=.05+Math.pow(n(),1.6)*.3;l(Math.cos(X)*z,H,Math.sin(X)*z,c(v),.02+Math.pow(n(),1.5)*.045)}const m=new Fe;m.setAttribute("position",new de(r,3)),m.setAttribute("color",new de(s,3)),m.setAttribute("aSize",new de(o,1)),m.setAttribute("aPhase",new de(a,1)),this.dustUniforms={uTime:{value:0},uViewScale:{value:1200}};const p=new Ve({vertexShader:LE,fragmentShader:IE,uniforms:this.dustUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),S=new li(m,p);S.name="tree-star-dust",S.renderOrder=4,S.frustumCulled=!1,this.rotationGroup.add(S);const b=[],x=[],L=[],A=[],C=DE.map(O=>new Ht(O)),R=4,w=118;for(let O=0;O<R;O+=1){for(let ot=0;ot<w;ot+=1){const at=(ot+.35)/w,xt=1.48+at*6.35,yt=O/R*Xt+at*Xt*3.35+Math.sin(at*8.5+O)*.1,kt=Ei(xt)*1.1+.05;b.push(Math.cos(yt)*kt,xt,Math.sin(yt)*kt);const At=C[(ot*3+O*2+Math.floor(at*5))%C.length];x.push(At.r,At.g,At.b),L.push(.072+n()*.072),A.push(n())}const H=[];for(let ot=0;ot<=130;ot+=1){const at=ot/130,xt=1.48+at*6.35,yt=O/R*Xt+at*Xt*3.35+Math.sin(at*8.5+O)*.1,kt=Ei(xt)*1.1+.045;H.push(new D(Math.cos(yt)*kt,xt,Math.sin(yt)*kt))}const X=new Fe().setFromPoints(H),z=new F1({color:"#d6b777",transparent:!0,opacity:.075,depthWrite:!1,blending:Ae,fog:!1}),et=new Ly(X,z);et.renderOrder=2,this.rotationGroup.add(et)}const _=new Fe;_.setAttribute("position",new de(b,3)),_.setAttribute("color",new de(x,3)),_.setAttribute("aSize",new de(L,1)),_.setAttribute("aPhase",new de(A,1)),this.lightUniforms={uTime:{value:0},uViewScale:{value:1200}};const I=new Ve({vertexShader:RE,fragmentShader:PE,uniforms:this.lightUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),N=new li(_,I);N.name="fairy-lights",N.renderOrder=6,N.frustumCulled=!1,this.rotationGroup.add(N),this.decorations=zE(n),this.rotationGroup.add(this.decorations);const B=[{width:.9,height:.62,depth:.82,color:"#8f2435",ribbonColor:"#e3c182",position:[-2.35,.1,2.2],rotation:.25},{width:.7,height:.48,depth:.7,color:"#145244",ribbonColor:"#d4b578",position:[2.15,.08,1.9],rotation:-.32},{width:.8,height:.55,depth:.64,color:"#243866",ribbonColor:"#d6d2cb",position:[-3,.04,.35],rotation:.72},{width:.66,height:.44,depth:.68,color:"#9c7135",ribbonColor:"#7c1f2c",position:[2.8,.06,.1],rotation:-.58},{width:.56,height:.36,depth:.54,color:"#7d2130",ribbonColor:"#dcc7a0",position:[.6,.04,2.65],rotation:.18},{width:.54,height:.34,depth:.5,color:"#1f4e68",ribbonColor:"#e6cf9f",position:[-4.05,.02,1.55],rotation:.5},{width:.62,height:.4,depth:.56,color:"#b48a51",ribbonColor:"#7e2332",position:[4,.04,.95],rotation:-.35},{width:.44,height:.3,depth:.42,color:"#e1d3b4",ribbonColor:"#7f2130",position:[3.48,.02,2.35],rotation:.22}];for(const O of B)this.root.add(kE(O));const W=FE();this.starPivot=new fn,this.starPivot.position.set(0,us+.5,0),this.starPivot.add(W.group),this.root.add(this.starPivot),this.star=W.star,this.starRays=W.rays,this.starHalo=W.halo,this.starCore=W.core,this.starLight=new da("#ffbf66",9.5,16,2),this.starLight.position.set(0,us+.48,1.1),this.root.add(this.starLight),this.partyLights=[new da("#ff7760",20,18,2),new da("#66d8ff",17,18,2),new da("#b287ff",14,18,2),new da("#ffd27a",17,18,2)],this.partyLights[0].position.set(-4.4,4.3,4),this.partyLights[1].position.set(4.5,5.5,3.2),this.partyLights[2].position.set(-3.4,6.6,-.6),this.partyLights[3].position.set(.6,2.6,5),this.partyLights.forEach(O=>this.root.add(O))}setViewport(t,n,i){const r=t/(2*Math.tan(vd.degToRad(n)/2))*i;this.lightUniforms&&(this.lightUniforms.uViewScale.value=r),this.dustUniforms&&(this.dustUniforms.uViewScale.value=r)}update(t,n,i){this.lightUniforms&&(this.lightUniforms.uTime.value=n),this.dustUniforms&&(this.dustUniforms.uTime.value=n),i&&this.starPivot.quaternion.copy(i.quaternion);const r=1+Math.sin(n*1.35)*.035;this.star.scale.setScalar(.95*r),this.star.rotation.z=Math.sin(n*.6)*.075,this.starRays.rotation.z=n*.055;const s=this.starRays.material;s.opacity=.055+Math.sin(n*1.1)*.01,this.starHalo.material.opacity=.05+Math.sin(n*1.35+.4)*.01,this.starHalo.scale.setScalar(1.85+Math.sin(n*1.35)*.05),this.starCore.material.opacity=.1+Math.sin(n*2.1)*.02,this.starLight.intensity=9.5+Math.sin(n*1.6)*2.2,this.partyLights[0].intensity=19+Math.sin(n*1.3)*4.5,this.partyLights[1].intensity=16+Math.sin(n*1.05+1.6)*4,this.partyLights[2].intensity=13+Math.sin(n*.9+3.1)*3.2,this.partyLights[3].intensity=16+Math.sin(n*1.5+4.2)*4}}const bf=14,GE=30*1024*1024,HE=120*1024*1024,Ai={worldSize:.48,canvasSize:640,outerRadius:296,innerRadius:154},WE=/\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i,XE=/\.(mp4|m4v|webm|mov|ogv)$/i;function Fd(e){return e?typeof e.type=="string"&&e.type.startsWith("image/")?!0:WE.test(e.name||""):!1}function Od(e){return e?typeof e.type=="string"&&e.type.startsWith("video/")?!0:XE.test(e.name||""):!1}function YE(e){return Fd(e)||Od(e)}function sv(e="photo"){return globalThis.crypto?.randomUUID?`${e}-${globalThis.crypto.randomUUID()}`:`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function Fc(e){return new Promise((t,n)=>{const i=new Image;i.decoding="async",i.onload=()=>t(i),i.onerror=()=>n(new Error("图片无法读取")),i.src=e})}function Oc(e){let t=String(e||"").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();return!t||/^(img|dsc|dcim|pxl|screenshot|wx camera|mmexport|mvimg)[\s-]*\d+/i.test(t)?"藏在星星里的回忆":(t.length>bf&&(t=`${t.slice(0,bf-1)}…`),t)}async function qE(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!Fd(e))throw new Error("这不是一张图片");if(e.size>GE)throw new Error("图片有点大（超过 30 MB）");const n=URL.createObjectURL(e);try{const i=await Fc(n),r=i.naturalWidth||i.width,s=i.naturalHeight||i.height,o=Math.min(r,s),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.drawImage(i,(r-o)/2,(s-o)/2,o,o,0,0,a,a),{kind:"photo",src:l.toDataURL("image/jpeg",.88),caption:Oc(e.name),createdAt:Date.now()}}finally{URL.revokeObjectURL(n)}}function ru(e,t,n){return new Promise((i,r)=>{let s=0;const o=()=>{e.removeEventListener(t,a),e.removeEventListener("error",l),window.clearTimeout(s)},a=()=>{o(),i()},l=()=>{o(),r(new Error("视频无法读取"))};e.addEventListener(t,a,{once:!0}),e.addEventListener("error",l,{once:!0}),s=window.setTimeout(()=>{o(),r(new Error("视频读取超时"))},n)})}function $E(e,t,n,i,r){const s=Math.min(n,i);e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(n-s)/2,(i-s)/2,s,s,0,0,r,r)}async function jE(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!Od(e))throw new Error("这不是一段视频");if(e.size>HE)throw new Error("视频有点大（超过 120 MB）");const n=URL.createObjectURL(e),i=document.createElement("video");i.preload="auto",i.muted=!0,i.playsInline=!0,i.src=n;try{i.readyState<2&&await ru(i,"loadeddata",18e3),i.readyState<2&&await ru(i,"loadeddata",8e3);const r=Number.isFinite(i.duration)&&i.duration>.2?i.duration:0,s=r>0?Math.min(1.5,Math.max(.05,r*.12)):0;if(i.readyState>=1&&s>0)try{const h=ru(i,"seeked",2500).catch(()=>{});i.currentTime=s,await h}catch{}if(!i.videoWidth||!i.videoHeight)throw new Error("视频画面无法读取");const o=Math.min(i.videoWidth,i.videoHeight),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return $E(c,i,i.videoWidth,i.videoHeight,a),{kind:"video",src:l.toDataURL("image/jpeg",.88),caption:Oc(e.name),createdAt:Date.now(),videoBlob:e}}finally{i.pause(),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(n)}}async function KE(e){if(Od(e))return jE(e);if(Fd(e))return qE(e);throw new Error("这不是图片或视频")}function Zs(e,t,n,i,r,s=5,o=-Math.PI/2){e.beginPath();for(let a=0;a<s*2;a+=1){const l=a%2===0?i:r,c=o+a*Math.PI/s,h=t+Math.cos(c)*l,u=n+Math.sin(c)*l;a===0?e.moveTo(h,u):e.lineTo(h,u)}e.closePath()}function Js(e,t,n,i,r="rgba(255,247,224,0.95)"){e.save(),e.translate(t,n),e.fillStyle=r;for(let s=0;s<4;s+=1)e.rotate(Math.PI/4),e.beginPath(),e.ellipse(0,-i*.58,i*.1,i*.58,0,0,Math.PI*2),e.fill();e.beginPath(),e.arc(0,0,i*.2,0,Math.PI*2),e.fill(),e.restore()}function ZE(e,t){const n=Ai.canvasSize,i=n/2,r=n/2,s=Ai.outerRadius,o=Ai.innerRadius;e.save(),e.shadowColor="rgba(255, 206, 128, 0.75)",e.shadowBlur=32,Zs(e,i,r,s+4,o+2),e.fillStyle="rgba(255, 225, 172, 0.55)",e.fill(),e.restore();const a=e.createLinearGradient(80,40,580,610);a.addColorStop(0,"#fff9ec"),a.addColorStop(.42,"#ffe5ae"),a.addColorStop(.74,"#e7b468"),a.addColorStop(1,"#fff2d2"),e.save(),e.shadowColor="rgba(255, 192, 104, 0.55)",e.shadowBlur=18,Zs(e,i,r,s,o),e.fillStyle=a,e.fill(),e.restore();const l=s-24,c=o-12,h=t.naturalWidth||t.width,u=t.naturalHeight||t.height,f=Math.min(h,u);e.save(),Zs(e,i,r,l,c),e.clip(),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(h-f)/2,(u-f)/2,f,f,0,0,n,n);const d=e.createLinearGradient(0,40,0,610);d.addColorStop(0,"rgba(255, 236, 196, 0.16)"),d.addColorStop(.45,"rgba(255, 255, 255, 0)"),d.addColorStop(1,"rgba(34, 34, 92, 0.16)"),e.fillStyle=d,e.fillRect(0,0,n,n),e.restore(),e.save(),e.lineJoin="round",e.strokeStyle="rgba(255, 246, 224, 0.95)",e.lineWidth=7,Zs(e,i,r,l,c),e.stroke(),e.strokeStyle="rgba(130, 84, 35, 0.5)",e.lineWidth=2,Zs(e,i,r,l+5,c+3),e.stroke(),e.restore(),e.save(),e.strokeStyle="rgba(255, 250, 235, 0.75)",e.lineWidth=2.5,Zs(e,i,r,s-5,o-2),e.stroke(),e.restore(),Js(e,320,22,17,"rgba(255, 249, 230, 0.95)"),Js(e,88,214,12,"rgba(255, 231, 175, 0.85)"),Js(e,558,238,13,"rgba(210, 234, 255, 0.9)"),Js(e,610,430,9,"rgba(255, 238, 200, 0.8)"),Js(e,152,552,10,"rgba(255, 219, 170, 0.8)"),Js(e,452,604,8,"rgba(206, 230, 255, 0.8)")}function JE(e){e.save();const i=e.createRadialGradient(308,302,4,320,320,54);i.addColorStop(0,"rgba(255, 246, 224, 0.38)"),i.addColorStop(1,"rgba(6, 10, 24, 0.78)"),e.fillStyle=i,e.beginPath(),e.arc(320,320,50,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255, 238, 196, 0.9)",e.lineWidth=3.5,e.stroke(),e.fillStyle="rgba(255, 250, 237, 0.97)",e.beginPath(),e.moveTo(308,297),e.lineTo(347,320),e.lineTo(308,343),e.closePath(),e.fill(),e.restore()}function C0(e,{video:t=!1}={}){const{canvasSize:n}=Ai,i=document.createElement("canvas");i.width=n,i.height=n;const r=i.getContext("2d");return r.clearRect(0,0,n,n),ZE(r,e),t&&JE(r),i}const QE={1:[{off:0,y:4.35}],2:[{off:-.35,y:3.3},{off:.34,y:5}],3:[{off:-.37,y:3.15},{off:.02,y:5.15},{off:.38,y:3.6}],4:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:-.22,y:5.05},{off:.22,y:5.15}],5:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:0,y:4.2},{off:-.22,y:5.05},{off:.22,y:5.15}],6:[{off:-.42,y:3},{off:.42,y:3.15},{off:-.23,y:4.05},{off:.23,y:4.2},{off:-.34,y:5.2},{off:.34,y:5.3}]},R0=[{off:0,y:4.85},{off:0,y:3.55},{off:0,y:4.35},{off:0,y:5.05},{off:0,y:3.85},{off:0,y:4.65},{off:0,y:5.2},{off:0,y:3.3},{off:0,y:4.5},{off:0,y:3.95}],tT=new Ht(1,1,1),eT=new Ht(.7,.76,.88);function nT(e,t){const n=Array.from({length:t},()=>[]);for(const r of e)Number.isInteger(r.station)&&r.station>=0&&r.station<t&&n[r.station].push(r);const i=new Map;return n.forEach((r,s)=>{if(r.length===0)return;const o=r.filter(u=>!(u.placement&&Number.isFinite(u.placement.angle)&&Number.isFinite(u.placement.y))),a=o.length===0?null:o.length===1?[R0[s%R0.length]]:QE[Math.min(o.length,6)],l=[1,1,1,.97,.9,.82,.73][Math.min(o.length,6)],c=new Map(o.map((u,f)=>[u.id,f])),h=s/t*Xt;r.forEach(u=>{if(u.placement&&Number.isFinite(u.placement.angle)&&Number.isFinite(u.placement.y)){const v=yn(u.placement.y,1.55,7.4),m=Ei(v)+Ai.worldSize/2+.24;i.set(u.id,{angle:vs(u.placement.angle,Xt),y:v,radius:m,station:s,scale:1});return}if(!a)return;const f=c.get(u.id)??0,d=a[Math.min(f,a.length-1)],g=_E(d.y-Ai.worldSize/2-.12,d.y+Ai.worldSize/2+.12)+.26;i.set(u.id,{angle:h+d.off,y:d.y,radius:g,station:s,scale:l})})}),i}class iT{constructor({parent:t,renderer:n}){this.parent=t,this.renderer=n,this.group=new fn,this.group.name="photo-ornaments",this.parent.add(this.group),this.cards=new Map,this.leaving=[],this.heldIds=new Set,this.activeStation=0,this.stationCount=8,this.glowTexture=Nd(256),this.selectionTexture=iv(),this.selectedId=null,this.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),this.planeGeometry=new xn(Ai.worldSize,Ai.worldSize),this._targetColor=new Ht}makeCard(t,n){const i=C0(t.image,{video:t.kind==="video"}),r=new Sd(i);r.colorSpace=un,r.anisotropy=this.anisotropy,r.minFilter=ur,r.magFilter=fi;const s=new In({map:r,side:Mr,alphaTest:.45,toneMapped:!0}),o=new se(this.planeGeometry,s);o.userData.photoId=t.id,o.castShadow=!1;const a=new Gi({map:this.glowTexture,color:"#ffc878",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),l=new fr(a);l.scale.set(.82,.92,1),l.position.set(0,0,-.06),l.renderOrder=2;const c=new Gi({map:this.selectionTexture,color:"#ffe2a6",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),h=new fr(c);h.scale.set(.78,.78,1),h.position.set(0,0,-.02),h.renderOrder=3;const u=new fn;return u.rotation.order="YXZ",u.add(l),u.add(o),u.add(h),this.group.add(u),{photoId:t.id,group:u,mesh:o,glow:l,ring:h,material:s,glowMaterial:a,ringMaterial:c,texture:r,canvas:i,image:t.image,caption:t.caption,kind:t.kind||"photo",station:n.station,phase:Math.random()*Xt,reveal:0,targetReveal:1,activeAmount:0,hold:!1,flash:0,current:{angle:n.angle,y:n.y-.34,radius:n.radius},target:{...n},color:new Ht(.7,.76,.88)}}redrawCard(t,n){t.canvas=C0(n.image,{video:n.kind==="video"}),t.texture.image=t.canvas,t.texture.needsUpdate=!0,t.caption=n.caption,t.image=n.image,t.kind=n.kind||"photo"}setPhotos(t,n){this.stationCount=n;const i=nT(t,n),r=new Set(t.map(s=>s.id));for(const[s,o]of[...this.cards.entries()])r.has(s)||(this.cards.delete(s),this.heldIds.delete(s),o.hold=!1,o.targetReveal=0,this.leaving.push(o));for(const s of t){const o=i.get(s.id);if(!o)continue;let a=this.cards.get(s.id);if(!a){a=this.makeCard(s,o),this.cards.set(s.id,a),a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1;continue}(s.caption!==a.caption||s.image!==a.image||(s.kind||"photo")!==(a.kind||"photo"))&&this.redrawCard(a,s),a.target={...o},a.station=o.station,a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1}}hold(t){this.heldIds.add(t);const n=this.cards.get(t);n&&(n.hold=!0,n.targetReveal=0,n.reveal=0,n.flash=0,n.group.visible=!1)}release(t){this.heldIds.delete(t);const n=this.cards.get(t);n&&(n.hold=!1,n.targetReveal=1,n.flash=1)}setCardPlacement(t,n){if(!t||!t.placement)return;const i=this.cards.get(t.id);if(!i||!Number.isFinite(t.placement.angle)||!Number.isFinite(t.placement.y))return;this.stationCount=n;const r=yn(t.placement.y,1.55,7.4),s=Ei(r)+Ai.worldSize/2+.24;i.target={angle:vs(t.placement.angle,Xt),y:r,radius:s,station:t.station,scale:1},i.station=t.station}setActiveStation(t){this.activeStation=t}setSelectedPhoto(t){this.selectedId=t&&this.cards.has(t)?t:null}getCardForPhoto(t){return this.cards.get(t)||null}getInteractiveMeshes(){const t=[];for(const n of this.cards.values())!n.hold&&n.group.visible&&t.push(n.mesh);return t}update(t,n){const i=1-Math.exp(-4.5*t);for(const r of this.cards.values()){r.current.angle=ev(r.current.angle,r.target.angle,5.5,t),r.current.y=ai(r.current.y,r.target.y,5.5,t),r.current.radius=ai(r.current.radius,r.target.radius,5.5,t),r.reveal=ai(r.reveal,r.hold?0:1,6.5,t),r.flash=ai(r.flash,0,4.5,t),r.layoutScale=ai(r.layoutScale??1,r.target.scale??1,6,t);const s=r.station===this.activeStation,o=r.photoId===this.selectedId&&!r.hold&&r.reveal>.6;r.activeAmount=ai(r.activeAmount,s?1:0,5,t);const{angle:a,y:l,radius:c}=r.current,h=Math.sin(n*(s?1.15:.7)+r.phase)*(.02+r.activeAmount*.014),u=1+Math.sin(n*1.55+r.phase)*(.012+r.activeAmount*.014),f=Math.max(1e-4,r.reveal*r.layoutScale*(.955+r.activeAmount*.05+r.flash*.3+(o?.035:0))*u);r.group.position.set(Math.sin(a)*c,l+h,Math.cos(a)*c),r.group.rotation.y=a,r.group.rotation.x=Math.sin(n*.55+r.phase)*.022,r.group.rotation.z=Math.sin(n*.32+r.phase*1.6)*.075,r.group.scale.setScalar(f),r.group.visible=r.reveal>.004||r.flash>.02;const d=s||o;this._targetColor.copy(d?tT:eT),r.color.lerp(this._targetColor,i),r.material.color.copy(r.color);const g=d?.1+r.flash*.35+(o?.07:0)+Math.sin(n*1.3+r.phase)*.018:0;r.glowMaterial.opacity=ai(r.glowMaterial.opacity,g,4,t);const v=o?.79+Math.sin(n*4.1+r.phase)*.11:0;r.ringMaterial.opacity=ai(r.ringMaterial.opacity,v,7,t),r.ring.scale.setScalar(.76+(o?Math.sin(n*3.2+r.phase)*.018:0))}for(let r=this.leaving.length-1;r>=0;r-=1){const s=this.leaving[r];s.reveal=ai(s.reveal,0,8,t),s.group.scale.setScalar(Math.max(1e-4,s.reveal)),s.glowMaterial.opacity=ai(s.glowMaterial.opacity,0,8,t),s.reveal<.025&&(this.disposeCard(s),this.leaving.splice(r,1))}}disposeCard(t){t.group.removeFromParent(),t.material.dispose(),t.texture.dispose(),t.glowMaterial.dispose(),t.ringMaterial.dispose()}}const rT=["#ffe6b0","#ffbf7a","#ffe19a","#ffa86d","#ffffff"],sT=["#ffe0ec","#ff9cc4","#ffc9ae","#ffe6b8","#ffffff"],oT=["#eefdff","#b4efff","#8dceff","#ffffff","#d2e5ff"],aT=["#b8ffe0","#8ee6ff","#c2b2ff","#ffffff","#86ffc0"],lT=["#ffe3b8","#ffa257","#ff6c48","#ffd078","#ffffff"],cT=["#ffa7dc","#ffe59c","#9ceaFF","#b6ffd6","#ddc8ff","#ffffff"],hT=["#ffffff","#edf4ff","#ced9ff","#fff4df"],uT=["#efe2ff","#c2adff","#9b9cff","#8fdcff","#ffffff"],fT=["#fff4c2","#ffe08c","#ffd0a6","#b2f7d5","#a5dcff","#ffa9d6","#ffffff"],Qs={headTexture:"glow",headOpacity:.95,heads:[{offset:0,color:"#fff5df",size:.95}],trails:[{offset:0,color:"#fff2d2",opacity:.88,width:.19,length:2.45}],trailLengthSpread:.9,trailWidthSpread:.07,duration:{base:1.05,spread:.35},start:{distance:6.2,distanceSpread:2.6,height:5.4,heightSpread:2.8,depth:.8,depthSpread:1.6},path:{lift:.55,liftSpread:.2,sway:.35,swaySpread:.15,wiggle:0,wiggleSpread:.2,waves:1},flash:{color:"#ffe6b4",scale:.45,life:.6},burst:{count:28,colors:rT,size:.16,life:.95,lifeSpread:.2,gravity:2.2,speedMin:.9,speedMax:2.2,spread:.25,upBias:.5},ring:null,sparks:null};function Di(e){return{...Qs,...e,duration:{...Qs.duration,...e.duration||{}},start:{...Qs.start,...e.start||{}},path:{...Qs.path,...e.path||{}},flash:{...Qs.flash,...e.flash||{}},burst:{...Qs.burst,...e.burst||{}}}}const oo=Object.freeze([Di({id:"gilded",label:"金辉"}),Di({id:"rose",label:"玫瑰双尾",headTexture:"glow",heads:[{offset:0,color:"#ffe9f1",size:.9}],trails:[{offset:-.14,color:"#ff9cc4",opacity:.8,width:.13,length:2.25},{offset:.14,color:"#ffd0ae",opacity:.8,width:.13,length:2.25}],path:{sway:.42},burst:{count:34,colors:sT,life:1.05},flash:{color:"#ffc3d7"}}),Di({id:"ice",label:"冰晶长尾",headTexture:"star",heads:[{offset:0,color:"#f2fdff",size:1}],trails:[{offset:0,color:"#a9e8ff",opacity:.75,width:.12,length:3.55},{offset:.06,color:"#ffffff",opacity:.5,width:.05,length:3.95}],duration:{base:1.25,spread:.3},start:{distance:7,height:6.8},path:{lift:.8,liftSpread:.25,sway:.22},burst:{count:36,colors:oT,life:1.25,gravity:1.2,size:.13},flash:{color:"#c9f4ff"},sparks:{count:4,colors:["#ffffff","#b4efff","#8dceff"],sizeMin:.035,sizeMax:.075,backMin:.5,backMax:1.4,lateral:.14,opacity:.5}}),Di({id:"twins",label:"双生星",heads:[{offset:-.2,color:"#ffe3a6",size:.8},{offset:.2,color:"#b9ecff",size:.8}],trails:[{offset:-.2,color:"#ffdca0",opacity:.85,width:.13,length:2.35},{offset:.2,color:"#9bdcff",opacity:.85,width:.13,length:2.35}],path:{lift:.65,sway:.3},burst:{count:34,colors:["#ffe3a6","#b9ecff","#ffffff","#ffd3a1"],life:1},flash:{color:"#fff0d0"}}),Di({id:"aurora",label:"极光螺旋",heads:[{offset:0,color:"#effff8",size:.9}],trails:[{offset:-.16,color:"#7dffc8",opacity:.8,width:.1,length:2.85},{offset:0,color:"#7fdcff",opacity:.8,width:.1,length:2.85},{offset:.16,color:"#b7a4ff",opacity:.8,width:.1,length:2.85}],path:{lift:.7,sway:.5,wiggle:.4,waves:2},duration:{base:1.1,spread:.25},burst:{count:38,colors:aT,life:1.05},flash:{color:"#b7ffe3"}}),Di({id:"ember",label:"红宝余烬",heads:[{offset:0,color:"#ffe3c2",size:1}],trails:[{offset:0,color:"#ff8150",opacity:.9,width:.22,length:2}],path:{lift:.45,sway:.3},burst:{count:40,colors:lT,gravity:3,speedMin:1.15,speedMax:2.6,life:1},flash:{color:"#ffb07a"},sparks:{count:6,colors:["#ffd58c","#ff9a54","#ff6c48","#ffe0b0"],sizeMin:.05,sizeMax:.13,backMin:.3,backMax:1.5,lateral:.12,opacity:.6}}),Di({id:"prism",label:"幻彩棱镜",heads:[{offset:0,color:"#ffffff",size:.85}],trails:[{offset:-.14,color:"#ff9ed6",opacity:.72,width:.08,length:2.55},{offset:0,color:"#ffe18e",opacity:.72,width:.08,length:2.55},{offset:.14,color:"#8fe6ff",opacity:.72,width:.08,length:2.55}],path:{lift:.6,sway:.4,wiggle:.2,waves:2},duration:{base:.9,spread:.25},burst:{count:36,colors:cT,life:1},flash:{color:"#fff5d6"}}),Di({id:"silver",label:"银丝月环",headTexture:"star",heads:[{offset:0,color:"#ffffff",size:.92}],trails:[{offset:0,color:"#dfe9ff",opacity:.8,width:.15,length:2.9}],path:{lift:.7,sway:.25},duration:{base:1.15,spread:.3},burst:{count:32,colors:hT,life:1.05,gravity:1.8},flash:{color:"#eef5ff"},ring:{color:"#e8f2ff",scale:.78,opacity:.7,spin:1.6}}),Di({id:"violet",label:"紫罗兰旋涡",heads:[{offset:0,color:"#f0e2ff",size:.92}],trails:[{offset:-.16,color:"#c8a6ff",opacity:.8,width:.14,length:2.9},{offset:.16,color:"#8ea0ff",opacity:.8,width:.14,length:2.9}],path:{lift:.75,sway:.45,wiggle:.35,waves:2},duration:{base:1.2,spread:.25},burst:{count:36,colors:uT,life:1.1,gravity:1.5},flash:{color:"#e5d4ff"}}),Di({id:"stardust",label:"星屑花火",headTexture:"star",heads:[{offset:0,color:"#fff4c8",size:.9}],trails:[{offset:0,color:"#ffd79a",opacity:.8,width:.14,length:2.4}],path:{lift:.55,sway:.35},burst:{count:52,colors:fT,size:.13,life:1.1,gravity:1.8,speedMin:1,speedMax:2.8,spread:.27},flash:{color:"#fff2c4",scale:.6,life:.7},sparks:{count:8,colors:["#fff1b8","#b2f7d5","#a5dcff","#ffa9d6"],sizeMin:.04,sizeMax:.115,backMin:.45,backMax:1.9,lateral:.24,opacity:.72}})]);oo.length;function dT(e=Math.random){let t=[],n=-1;function i(){t=Array.from({length:oo.length},(r,s)=>s);for(let r=t.length-1;r>0;r-=1){const s=Math.floor(e()*(r+1));[t[r],t[s]]=[t[s],t[r]]}if(t.length>1&&t[t.length-1]===n){const r=Math.floor(e()*(t.length-1));[t[t.length-1],t[r]]=[t[r],t[t.length-1]]}}return{next(){return t.length===0&&i(),n=t.pop(),n},reset(){t=[],n=-1}}}function su(e,t,n){return e+(t-e)*n}function P0(e){return e[Math.floor(Math.random()*e.length)]}class pT{constructor({scene:t,camera:n,getTarget:i,onImpact:r}){this.scene=t,this.camera=n,this.getTarget=i,this.onImpact=r||(()=>{}),this.group=new fn,this.group.name="photo-meteors",this.scene.add(this.group),this.queued=[],this.meteors=[],this.bursts=[],this.styles=oo,this.styleBag=dT(),this.glowTexture=Nd(128),this.streakTexture=rv(),this.starTexture=yE(),this.ringTexture=iv(),this.streakGeometry=new xn(1,1),this._target=new D,this._head=new D,this._previous=new D,this._direction=new D,this._flightDir=new D,this._flightUp=new D,this._toCamera=new D,this._right=new D,this._up=new D,this._normal=new D,this._basis=new me,this._trailCenter=new D}launch({photoId:t,delay:n=0,side:i=1,styleIndex:r}){const s=oo.length,o=Number.isInteger(r)?(r%s+s)%s:this.styleBag.next();this.queued.push({photoId:t,delay:Math.max(0,n),side:i>=0?1:-1,styleIndex:o})}_targetFor(t){const n=this.getTarget(t);return n?(this._target.copy(n),this._target):null}_spawn(t){const n=this._targetFor(t.photoId);if(!n){this.onImpact(t.photoId);return}const i=oo[t.styleIndex]||oo[0],r=t.side,s=new D(n.x+r*(i.start.distance+Math.random()*i.start.distanceSpread),n.y+i.start.height+Math.random()*i.start.heightSpread,n.z+i.start.depth+Math.random()*i.start.depthSpread),o=i.heads.map(h=>{const u=(h.texture||i.headTexture)==="star",f=new Gi({map:u?this.starTexture:this.glowTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),d=new fr(f);return d.scale.setScalar(h.size),d.renderOrder=20,d.position.copy(s),this.group.add(d),{sprite:d,material:f,offset:h.offset||0,scale:h.size}}),a=i.trails.map(h=>{const u=h.length+Math.random()*i.trailLengthSpread,f=Math.max(.02,h.width+Math.random()*i.trailWidthSpread),d=new In({map:this.streakTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,side:wn}),g=new se(this.streakGeometry,d);return g.renderOrder=19,this.group.add(g),{mesh:g,material:d,offset:h.offset||0,length:u,width:f,opacity:h.opacity}});let l=null;if(i.ring){const h=new Gi({map:this.ringTexture,color:i.ring.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),u=new fr(h);u.scale.setScalar(i.ring.scale),u.renderOrder=18,u.position.copy(s),this.group.add(u),l={sprite:u,material:h,spec:i.ring}}const c=[];if(i.sparks)for(let h=0;h<i.sparks.count;h+=1){const u=new Gi({map:this.glowTexture,color:P0(i.sparks.colors),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),f=new fr(u),d=su(i.sparks.sizeMin,i.sparks.sizeMax,Math.random());f.scale.setScalar(d),f.renderOrder=18,f.position.copy(s),this.group.add(f),c.push({sprite:f,material:u,size:d,phase:Math.random()*Math.PI*2,lateral:(Math.random()*2-1)*i.sparks.lateral,back:su(i.sparks.backMin,i.sparks.backMax,Math.random())})}this.meteors.push({photoId:t.photoId,style:i,styleId:i.id,side:r,start:s,base:s.clone(),heads:o,trails:a,ring:l,sparks:c,age:0,duration:Math.max(.4,i.duration.base+Math.random()*i.duration.spread),lift:i.path.lift+Math.random()*i.path.liftSpread,sway:i.path.sway+Math.random()*i.path.swaySpread,wiggle:i.path.wiggle+Math.random()*i.path.wiggleSpread,waves:i.path.waves||1,heading:new D(n.x-s.x,n.y-s.y,n.z-s.z)})}_alignTrails(t,n,i,r){const s=this._right.copy(i);if(s.lengthSq()<1e-8&&s.copy(t.heading),s.lengthSq()<1e-8)return;s.normalize();const o=this._toCamera.copy(this.camera.position).sub(n);o.lengthSq()<1e-8&&o.set(0,0,1),o.normalize();const a=this._up.crossVectors(o,s);a.lengthSq()<1e-8&&a.set(0,1,0),a.normalize();const l=this._normal.crossVectors(s,a).normalize();this._basis.makeBasis(s,a,l),this._flightDir.copy(s),this._flightUp.copy(a);for(const c of t.trails)this._trailCenter.copy(n).addScaledVector(a,c.offset*r).addScaledVector(s,-c.length*.43),c.mesh.position.copy(this._trailCenter),c.mesh.quaternion.setFromRotationMatrix(this._basis),c.mesh.scale.set(c.length,c.width,1)}_burst(t,n){const i=n.flash,r=n.burst,s=new Gi({map:this.glowTexture,color:i.color,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),o=new fr(s);o.position.copy(t),o.scale.setScalar(i.scale),o.renderOrder=22,this.group.add(o);const a=r.count,l=new Float32Array(a*3),c=new Float32Array(a*3),h=[];for(let g=0;g<a;g+=1){l[g*3]=t.x+(Math.random()-.5)*r.spread,l[g*3+1]=t.y+(Math.random()-.5)*r.spread,l[g*3+2]=t.z+(Math.random()-.5)*r.spread;const v=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),p=su(r.speedMin,r.speedMax,Math.random());h.push(new D(Math.sin(m)*Math.cos(v)*p,Math.cos(m)*p*.9+r.upBias,Math.sin(m)*Math.sin(v)*p));const S=new Ht(P0(r.colors));c[g*3]=S.r,c[g*3+1]=S.g,c[g*3+2]=S.b}const u=new Fe;u.setAttribute("position",new ve(l,3)),u.setAttribute("color",new ve(c,3));const f=new O1({size:r.size,map:this.glowTexture,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,depthTest:!0,blending:Ae,sizeAttenuation:!0,fog:!1}),d=new li(u,f);d.renderOrder=21,d.frustumCulled=!1,this.group.add(d),this.bursts.push({flash:o,flashAge:0,flashLife:i.life,flashScale:i.scale,points:d,velocities:h,age:0,life:r.life+Math.random()*r.lifeSpread,gravity:r.gravity})}_disposeMeteor(t){for(const n of t.heads)n.sprite.removeFromParent(),n.material.dispose();for(const n of t.trails)n.mesh.removeFromParent(),n.material.dispose();t.ring&&(t.ring.sprite.removeFromParent(),t.ring.material.dispose());for(const n of t.sparks)n.sprite.removeFromParent(),n.material.dispose()}_disposeBurst(t){t.flash.removeFromParent(),t.points.removeFromParent(),t.flash.material.dispose(),t.points.geometry&&t.points.geometry.dispose(),t.points.material.dispose()}update(t){for(let n=this.queued.length-1;n>=0;n-=1){const i=this.queued[n];i.delay-=t,i.delay<=0&&(this.queued.splice(n,1),this._spawn(i))}for(let n=this.meteors.length-1;n>=0;n-=1){const i=this.meteors[n];i.age+=t;const r=yn(i.age/i.duration,0,1),s=i.style,o=this._targetFor(i.photoId);if(!o){this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1);continue}const a=1-Math.pow(1-r,2.15);this._previous.copy(i.base),this._head.lerpVectors(i.start,o,a);const l=Math.sin(Math.PI*r),c=l*Math.sin(Math.PI*r*i.waves)*i.wiggle;this._head.y+=l*i.lift+c*.18,this._head.x+=l*i.sway*i.side+c*.55*i.side,i.base.copy(this._head),r>.04?(this._direction.copy(this._head).sub(this._previous),this._direction.lengthSq()<1e-7&&this._direction.copy(i.heading)):this._direction.copy(i.heading);const h=Math.pow(1-r,.85);this._alignTrails(i,this._head,this._direction,h);for(const g of i.heads)g.sprite.position.copy(this._head).addScaledVector(this._flightUp,g.offset*h);if(i.ring&&(i.ring.sprite.position.copy(this._head),i.ring.material.rotation+=i.ring.spec.spin*t),i.sparks.length>0)for(const g of i.sparks)g.sprite.position.copy(this._head).addScaledVector(this._flightDir,-g.back*h).addScaledVector(this._flightUp,g.lateral*h);const u=r>.94?1-(r-.94)/.06:1,d=yn(r/.14,0,1)*u;for(const g of i.heads)g.material.opacity=d*s.headOpacity,g.sprite.scale.setScalar(g.scale*(.8+(1-a)*.35));for(const g of i.trails)g.material.opacity=d*g.opacity;i.ring&&(i.ring.material.opacity=d*i.ring.spec.opacity,i.ring.sprite.scale.setScalar(i.ring.spec.scale*(.94+.08*Math.sin(i.age*5.2))));for(const g of i.sparks){const v=.62+.38*Math.sin(i.age*12+g.phase);g.material.opacity=d*s.sparks.opacity*v,g.sprite.scale.setScalar(g.size*(.8+.25*v))}r>=1&&(this._burst(o,s),this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1))}for(let n=this.bursts.length-1;n>=0;n-=1){const i=this.bursts[n];i.age+=t,i.flashAge+=t;const r=i.points.geometry.attributes.position,s=r.array;for(let l=0;l<i.velocities.length;l+=1){const c=i.velocities[l];c.y-=i.gravity*t,s[l*3]+=c.x*t,s[l*3+1]+=c.y*t,s[l*3+2]+=c.z*t}r.needsUpdate=!0;const o=yn(i.age/i.life,0,1);i.points.material.opacity=.95*Math.pow(1-o,1.5);const a=yn(i.flashAge/i.flashLife,0,1);i.flash.scale.setScalar(i.flashScale*(1+4.8*(1-Math.pow(1-a,2)))),i.flash.material.opacity=.95*Math.pow(1-a,1.8),o>=1&&a>=1&&(this._disposeBurst(i),this.bursts.splice(n,1))}}}const mT=`
  varying vec3 vDir;
  void main() {
    // World-space direction so the whole sky dome (including the Milky Way
    // band painted in the fragment shader) drifts with the slow celestial turn.
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vDir = normalize(worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,gT=`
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
`,L0=`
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
`,vT=`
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
`,_T=`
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
`,xT=`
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
`,yT=`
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
`,MT=`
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
`,ST=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * uOpacity * (0.65 + 0.35 * vAlpha);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), alpha);
  }
`,bT=`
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
`,wT=`
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = pow(smoothstep(1.0, 0.0, d), 2.4) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42), alpha);
  }
`;function ou(e,t,{radiusMin:n,radiusMax:i,milkyWay:r=!1,bright:s=!1}={}){const o=new Float32Array(e*3),a=new Float32Array(e*3),l=new Float32Array(e),c=new Float32Array(e),h=[[.78,.87,1],[1,.97,.9],[1,.86,.68],[.72,.82,1],[1,.78,.86],[.66,.95,.94]],u=new D(.52,.62,.58).normalize(),f=new D(1,0,0).projectOnPlane(u).normalize(),d=new D().crossVectors(u,f).normalize();for(let v=0;v<e;v+=1){let m,p,S;if(r){const C=t()*Xt,R=(t()+t()+t()-1.5)*.16,w=new D().addScaledVector(f,Math.cos(C)).addScaledVector(d,Math.sin(C)).addScaledVector(u,R).normalize();w.y<.03&&(w.y=Math.abs(w.y)+.03),w.normalize(),m=w.x,p=w.y,S=w.z}else{const C=t()*Xt,R=t()*1.05-.05,w=Math.asin(Math.max(-1,Math.min(1,R))),_=Math.cos(w);m=Math.cos(C)*_,p=Math.sin(w),S=Math.sin(C)*_}const b=n+t()*(i-n);o[v*3]=m*b,o[v*3+1]=p*b,o[v*3+2]=S*b;const x=h[Math.floor(t()*h.length)],L=t();a[v*3]=x[0]*(.8+L*.2),a[v*3+1]=x[1],a[v*3+2]=x[2];const A=t();s?l[v]=5.5+t()*6.5:r?l[v]=.7+A*1.1:l[v]=.8+Math.pow(A,2.8)*2.4,c[v]=t()}const g=new Fe;return g.setAttribute("position",new ve(o,3)),g.setAttribute("color",new ve(a,3)),g.setAttribute("aSize",new ve(l,1)),g.setAttribute("aPhase",new ve(c,1)),g}function ql(e,t,n){const i=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e),o=new Float32Array(e),a=[[.8,.88,1],[1,.96,.86],[1,.84,.62],[.68,.82,1],[.95,.75,.88],[.66,.95,.9],[.82,.72,1]];for(let c=0;c<e;c+=1){let h,u,f,d;if(n==="ground")h=(t()*2-1)*13,f=-8+t()*19,u=.055+t()*.08,d=.5+Math.pow(t(),2.2)*1.2;else if(n==="swirl-a"){const m=t()*Xt,p=4.8+t()*4.8;h=Math.cos(m)*p,f=Math.sin(m)*p,u=5.7+(t()*2-1)*1+Math.sin(m*3+.8)*.5,d=.45+Math.pow(t(),2)*1.25}else if(n==="swirl-b"){const m=t()*Xt,p=5.4+t()*5.2;h=Math.cos(m)*p,f=Math.sin(m)*p*1.05,u=7+(t()*2-1)*1.2+Math.sin(m*2+2.1)*.65,d=.4+Math.pow(t(),2.2)*1.15}else h=(t()*2-1)*13,u=.8+t()*11.8,f=-11+t()*20,d=.55+Math.pow(t(),2.4)*1.6;i[c*3]=h,i[c*3+1]=u,i[c*3+2]=f;const g=a[Math.floor(t()*a.length)],v=n==="ground"?.86:1;r[c*3]=g[0]*v,r[c*3+1]=g[1]*v,r[c*3+2]=g[2]*v,s[c]=d,o[c]=t()}const l=new Fe;return l.setAttribute("position",new ve(i,3)),l.setAttribute("color",new ve(r,3)),l.setAttribute("aSize",new ve(s,1)),l.setAttribute("aPhase",new ve(o,1)),l}function I0(e,t,n=0){const i=new xn(70,14,96,12),r=new Ve({vertexShader:xT,fragmentShader:yT,uniforms:{uTime:{value:0},uSeed:{value:e},uOpacity:{value:t}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,side:wn,fog:!1}),s=new se(i,r);return s.renderOrder=-700+n,s.frustumCulled=!1,s}function ET(e){const t=new In({map:e,color:16777215,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,toneMapped:!0}),n=new xn(11,.62),i=new se(n,t);return i.renderOrder=-650,i.frustumCulled=!1,i}function TT(e){const t=new fn;t.name="environment",e.add(t);const n=Ud(1592639710),i=new fn;i.name="celestial-drift",t.add(i);const r=new bs(120,48,32),s=new Ve({vertexShader:mT,fragmentShader:gT,uniforms:{uTime:{value:0},uTop:{value:new Ht("#02040f")},uMid:{value:new Ht("#07142c")},uHorizon:{value:new Ht("#1d2f4c")},uGlow:{value:new Ht("#594878")}},side:En,depthWrite:!1,fog:!1}),o=new se(r,s);o.renderOrder=-1e3,o.frustumCulled=!1,i.add(o);const a=new Ve({vertexShader:L0,fragmentShader:vT,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),l=new Ve({vertexShader:L0,fragmentShader:_T,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),c=ou(3600,n,{radiusMin:62,radiusMax:82}),h=new li(c,a);h.renderOrder=-900,h.frustumCulled=!1,i.add(h);const u=ou(2200,n,{radiusMin:66,radiusMax:84,milkyWay:!0}),f=new li(u,a);f.renderOrder=-895,f.frustumCulled=!1,i.add(f);const d=ou(64,n,{radiusMin:60,radiusMax:78,bright:!0}),g=new li(d,l);g.renderOrder=-890,g.frustumCulled=!1,i.add(g);const v=new li(ql(780,n,"near"),a);v.renderOrder=-880,v.frustumCulled=!1,t.add(v);const m=new li(ql(560,n,"ground"),a);m.renderOrder=25,m.frustumCulled=!1,t.add(m);const p=new fn;p.name="galaxy-swirl";const S=new li(ql(420,n,"swirl-a"),a);S.rotation.set(.36,0,.14),S.frustumCulled=!1;const b=new li(ql(380,n,"swirl-b"),a);b.rotation.set(-.26,.4,-.18),b.frustumCulled=!1,p.add(S,b),t.add(p);const x=TE(512),L=new Gi({map:x,color:16777215,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),A=new fr(L);A.position.set(.5,6.3,-19),A.scale.set(30,21,1),A.renderOrder=-985,i.add(A);const C=I0(1.7,.13,0);C.position.set(-5,18,-52),t.add(C);const R=I0(4.2,.075,6);R.position.set(11,22,-66),R.scale.set(1.25,1.2,1),R.rotation.z=-.06,t.add(R);const w=new v3,_=w.load("./textures/milkyway-eso.jpg",void 0,void 0,()=>{});_.colorSpace=un,_.anisotropy=4;const I=new se(new xn(148,74),new In({map:_,color:"#a9beff",transparent:!0,opacity:.42,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,toneMapped:!1}));I.position.set(0,19,-88),I.renderOrder=-996,I.frustumCulled=!1,t.add(I);const N=w.load("./textures/aurora-fjord.png",void 0,void 0,()=>{});N.colorSpace=un,N.anisotropy=4;const B=new se(new xn(120,33),new In({map:N,color:"#b4caff",transparent:!0,opacity:.48,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,toneMapped:!1}));B.position.set(0,8.6,-70),B.renderOrder=-984,B.frustumCulled=!1,t.add(B);const W=CE(512,128),O=new In({map:W,color:"#b4c8e9",transparent:!0,opacity:.19,depthWrite:!1,depthTest:!0,fog:!1,blending:gs}),H=O.clone();H.color.set("#a8c0e6"),H.opacity=.13;const X=new se(new xn(96,10),O);X.position.set(0,2.1,-35),X.renderOrder=-812,t.add(X);const z=new se(new xn(64,5.6),H);z.position.set(0,1,-24),z.renderOrder=-806,t.add(z);const et=rv(),ot=[0,1].map(Ct=>{const _t=ET(et);return _t.visible=!1,t.add(_t),{mesh:_t,startAt:2.5+Ct*6+n()*3,duration:1+n()*.45,nextDelay:6+n()*7,active:!1,origin:new D,direction:new D}}),at=SE(),xt=1500,yt=new Float32Array(xt*3),kt=new Float32Array(xt),At=new Float32Array(xt),j=new Float32Array(xt);for(let Ct=0;Ct<xt;Ct+=1)yt[Ct*3]=(n()*2-1)*20,yt[Ct*3+1]=n()*19,yt[Ct*3+2]=-14+n()*25,kt[Ct]=.024+Math.pow(n(),1.7)*.055,At[Ct]=.6+n()*1.25,j[Ct]=n();const Z=new Fe;Z.setAttribute("position",new ve(yt,3)),Z.setAttribute("aSize",new ve(kt,1)),Z.setAttribute("aSpeed",new ve(At,1)),Z.setAttribute("aPhase",new ve(j,1));const pt=new Ve({vertexShader:MT,fragmentShader:ST,uniforms:{uTime:{value:0},uViewScale:{value:1200},uOpacity:{value:.88},uMap:{value:at}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),Lt=new li(Z,pt);Lt.renderOrder=30,Lt.frustumCulled=!1,t.add(Lt);const Et=170,Zt=new Float32Array(Et*3),le=new Float32Array(Et),U=new Float32Array(Et),it=new Float32Array(Et);for(let Ct=0;Ct<Et;Ct+=1){const _t=n()*Xt,T=.8+n()*4.6;Zt[Ct*3]=Math.cos(_t)*T,Zt[Ct*3+1]=n()*8.5,Zt[Ct*3+2]=Math.sin(_t)*T,le[Ct]=.025+n()*.045,U[Ct]=.07+n()*.2,it[Ct]=n()}const J=new Fe;J.setAttribute("position",new ve(Zt,3)),J.setAttribute("aSize",new ve(le,1)),J.setAttribute("aSpeed",new ve(U,1)),J.setAttribute("aPhase",new ve(it,1));const tt=new Ve({vertexShader:bT,fragmentShader:wT,uniforms:{uTime:{value:0},uViewScale:{value:1200}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),Q=new li(J,tt);Q.renderOrder=20,Q.frustumCulled=!1,t.add(Q);const mt=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1;function lt(Ct,_t){s.uniforms.uTime.value=_t,a.uniforms.uTime.value=_t,l.uniforms.uTime.value=_t,C.material.uniforms.uTime.value=_t,R.material.uniforms.uTime.value=_t,pt.uniforms.uTime.value=_t,tt.uniforms.uTime.value=_t,C.position.x=-5+Math.sin(_t*.035)*2.2,R.position.x=11+Math.sin(_t*.027+1.8)*2.4,C.material.uniforms.uOpacity.value=.125+Math.sin(_t*.11+.4)*.018,R.material.uniforms.uOpacity.value=.07+Math.sin(_t*.09+1.7)*.012,i.rotation.y=_t*(mt?3e-4:.0022),v.rotation.y=-_t*(mt?15e-5:.001),v.position.x=Math.sin(_t*.033)*.55,A.position.x=.5+Math.sin(_t*.024)*1.5,L.rotation=Math.sin(_t*.02)*.1,p.rotation.y=_t*.022,L.opacity=.34+Math.sin(_t*.21)*.04,X.position.x=Math.sin(_t*.021)*1.8,z.position.x=Math.sin(_t*.028+1.4)*1.3,O.opacity=.19+Math.sin(_t*.13)*.018,H.opacity=.13+Math.sin(_t*.17+1.1)*.014;for(const T of ot){if(!T.active){if(_t>=T.startAt){T.active=!0,T.startedAt=_t,T.mesh.visible=!0;const K=n()>.3,Ut=K?-15-n()*5:17+n()*5,dt=10+n()*9;T.origin.set(Ut,dt,-46-n()*8);const Dt=K?1:-1;T.direction.set(Dt,-(.34+n()*.35),0).normalize(),T.mesh.rotation.z=Math.atan2(T.direction.y,T.direction.x)}continue}const G=(_t-T.startedAt)/T.duration;if(G>=1){T.active=!1,T.mesh.visible=!1,T.startAt=_t+T.nextDelay+n()*6;continue}const $=17+(T.duration-1)*16;T.mesh.position.copy(T.origin).addScaledVector(T.direction,$*G);const st=Math.sin(Math.PI*Math.min(1,Math.max(0,G)));T.mesh.material.opacity=Math.pow(st,1.2)*.95}}function vt(Ct,_t,T){const y=Ct/(2*Math.tan(vd.degToRad(_t)/2));pt.uniforms.uViewScale.value=y*T,tt.uniforms.uViewScale.value=y*T,a.uniforms.uPixelRatio.value=T,l.uniforms.uPixelRatio.value=T}return{root:t,update:lt,setViewport:vt}}function AT(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=Math.PI*2,i=t.createRadialGradient(258,466,10,258,466,195);i.addColorStop(0,"rgba(2, 5, 15, 0.52)"),i.addColorStop(.55,"rgba(2, 5, 15, 0.22)"),i.addColorStop(1,"rgba(2, 5, 15, 0)"),t.fillStyle=i,t.beginPath(),t.ellipse(258,466,198,30,0,0,n),t.fill();const r=t.createLinearGradient(80,150,390,470);r.addColorStop(0,"#73543b"),r.addColorStop(.35,"#39261f"),r.addColorStop(.75,"#20161b"),r.addColorStop(1,"#11121b"),t.fillStyle=r,t.strokeStyle=r,t.lineCap="round",t.lineJoin="round";const s=t.createLinearGradient(280,185,415,330);s.addColorStop(0,"#d6b98f"),s.addColorStop(.45,"#9e6d45"),s.addColorStop(1,"rgba(44, 28, 24, 0)");const o=(l,c,h,u,f)=>{t.strokeStyle=r,t.lineWidth=f,t.beginPath(),t.moveTo(l,c),t.quadraticCurveTo((l+h)/2-5,(c+u)/2,h,u),t.stroke(),t.fillStyle="#1b1419",t.beginPath(),t.ellipse(h+3,u+2,f*.62,f*.38,.12,0,n),t.fill()};o(172,340,148,452,17),o(205,350,204,458,15),o(286,345,297,457,16),o(260,350,266,460,14),t.fillStyle=r,t.strokeStyle=r,t.beginPath(),t.ellipse(226,312,109,55,-.08,0,n),t.fill(),t.beginPath(),t.ellipse(130,300,17,12,-.45,0,n),t.fill(),t.beginPath(),t.moveTo(292,285),t.quadraticCurveTo(318,230,352,205),t.quadraticCurveTo(374,187,395,208),t.quadraticCurveTo(408,238,390,276),t.quadraticCurveTo(370,308,334,343),t.quadraticCurveTo(306,352,279,341),t.closePath(),t.fill(),t.save(),t.globalAlpha=.38,t.strokeStyle=s,t.lineWidth=4,t.beginPath(),t.moveTo(294,284),t.quadraticCurveTo(318,230,352,205),t.stroke(),t.restore(),t.fillStyle=r,t.strokeStyle=r,t.beginPath(),t.ellipse(384,219,44,29,.34,0,n),t.fill(),t.beginPath(),t.ellipse(419,242,29,18,.3,0,n),t.fill(),t.beginPath(),t.moveTo(349,204),t.quadraticCurveTo(332,172,324,160),t.quadraticCurveTo(348,170,371,195),t.closePath(),t.fill(),t.fillStyle="rgba(255, 225, 170, 0.92)",t.beginPath(),t.ellipse(386,213,3.2,2.7,.3,0,n),t.fill(),t.fillStyle="#140e12",t.beginPath(),t.ellipse(443,245,5.2,4.1,.2,0,n),t.fill(),t.strokeStyle="#cbb28b",t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(255, 210, 140, 0.25)",t.shadowBlur=7;const a=(l,c)=>{t.lineWidth=c[0],t.beginPath(),t.moveTo(l[0][0],l[0][1]);for(let h=1;h<l.length;h+=1){const[u,f]=l[h-1],[d,g]=l[h];t.quadraticCurveTo(u+(d-u)*.45-4,f+(g-f)*.45,d,g),c[h]&&h<l.length-1&&(t.lineWidth=c[h],t.stroke(),t.beginPath(),t.moveTo(d,g))}t.stroke()};return a([[365,197],[340,158],[322,118],[310,82]],[9,8,6,4]),a([[345,166],[326,158],[303,148],[289,137]],[7,6,4,2]),a([[333,146],[348,122],[354,103]],[6,4,2]),a([[321,120],[300,106],[289,92]],[5,4,2]),t.strokeStyle="#b59b7d",a([[389,196],[397,156],[412,116],[430,83]],[8,7,5,3]),a([[397,161],[418,146],[438,131]],[6,4,2]),a([[410,122],[396,101],[389,82]],[5,4,2]),a([[423,106],[444,100],[457,88]],[4,3,1.8]),t.shadowBlur=0,t.strokeStyle="#8f2835",t.lineWidth=8,t.beginPath(),t.moveTo(326,253),t.quadraticCurveTo(354,279,381,283),t.stroke(),t.fillStyle="#f4cc7a",t.beginPath(),t.arc(354,274,9.5,0,n),t.fill(),t.fillStyle="#9a6b2e",t.beginPath(),t.arc(354,274,2.2,0,n),t.fill(),e}function D0({x:e=0,y:t=0,z:n=0,scale:i=1,flip:r=!1}){const s=AT(),o=new Sd(s);o.colorSpace=un,o.anisotropy=4;const a=new In({map:o,transparent:!0,alphaTest:.12,depthWrite:!1,fog:!1,toneMapped:!0,side:wn}),l=new se(new xn(3.05,3.05),a);return l.position.set(e,t+1.42*i,n),l.scale.set(i*(r?-1:1),i,1),l.rotation.y=r?.12:-.1,l.renderOrder=4,l.name="reindeer",l}function CT(e){const t=D0({x:-4.95,y:0,z:-1.45,scale:.88,flip:!1}),n=D0({x:5.05,y:0,z:-.65,scale:.92,flip:!0});return e.add(t,n),{group:e,reindeer:[t,n]}}const _c=4,Bd=6,ov=10,uo=ov*Bd;function nl(e,t){const n=new Array(t).fill(0);for(const i of e)Number.isInteger(i.station)&&i.station>=0&&i.station<t&&(n[i.station]+=1);return n}function av(e,t){if(e.length>=uo)return null;const n=nl(e,t);let i=-1,r=1/0;for(let s=0;s<t;s+=1)n[s]<Bd&&n[s]<r&&(i=s,r=n[s]);return i!==-1?{station:i,stationCount:t}:t<ov?{station:t,stationCount:t+1}:null}function RT(e){return!!e&&Number.isFinite(e.angle)&&Number.isFinite(e.y)}function lv(e,t){if(!Number.isFinite(e)||!Number.isInteger(t)||t<=0)return 0;const n=Xt/t;return(Math.round(e/n)%t+t)%t}function cv(e,t,n){if(RT(e.placement))return{photo:{...e,station:lv(e.placement.angle,n),placement:{angle:e.placement.angle,y:e.placement.y}},stationCount:n};const i=nl(t,n),r=e.station;if(Number.isInteger(r)&&r>=0&&r<n&&i[r]<Bd)return{photo:{...e,station:r},stationCount:n};const s=av(t,n);return s?{photo:{...e,station:s.station},stationCount:s.stationCount}:null}function hv(e,t){let n=t;for(;n>_c&&!e.some(r=>r.station===n-1);)n-=1;return n}function uv(e,t,n){if(e.length===0)return-1;const i=nl(e,t),r=Number.isInteger(n)?n:0;for(let s=0;s<t;s+=1){const o=((r+s)%t+t)%t;if(i[o]>0)return o}return-1}function PT(e,t,n){if(!Number.isFinite(e)||!Array.isArray(t)||t.length===0||!n)return e;const i=1e-5;let r=null;for(const s of t){if(!Number.isFinite(s))continue;const a=((-s-e)%Xt+Xt)%Xt;if(a<=i)continue;const l=n>0?a-Xt:a;(r===null||(n>0?l>r:l<r))&&(r=l)}return r===null?e:e+r}function LT(e,t){if(!Number.isFinite(e)||!Array.isArray(t))return e;let n=e,i=1/0;for(const r of t){if(!Number.isFinite(r))continue;let o=((-r-e)%Xt+Xt)%Xt;o>Math.PI&&(o-=Xt),Math.abs(o)<i&&(i=Math.abs(o),n=e+o)}return n}function IT(e,t,n){const i=[];if(Array.isArray(e))for(const s of e)Number.isFinite(s)&&i.push(s);const r=t instanceof Set?t:new Set(t||[]);if(Number.isInteger(n)&&n>0)for(let s=0;s<n;s+=1)r.has(s)||i.push(s/n*Xt);return i}const DT=.72,UT=4,U0=2.2,NT=.6;function N0(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}class FT{constructor(t,{onStationChange:n,onPhotoClick:i,onPhotoMove:r,onZoomChange:s}={}){this.container=t,this.onStationChange=n||(()=>{}),this.onPhotoClick=i||(()=>{}),this.onPhotoMove=r||(()=>{}),this.onZoomChange=s||(()=>{}),this.stationCount=8,this.stationIndex=0,this.targetRotation=0,this.currentRotation=0,this.receivingUntil=0,this.receivingPhotoId=null,this.targetScale=1,this.currentScale=1,this.panTargetY=0,this.currentPanY=0,this.baseWorldHeight=11.6,this.rotationDirty=!1,this.lastRotationInput=0,this.inputEnabled=!1,this.width=1,this.height=1,this.pixelRatio=1,this.time=0,this.reducedMotion=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1,this.pointers=new Map,this.drag=null,this.pinch=null,this.raycaster=new w3,this.pointerNdc=new rt,this._pickPosition=new D,this._pickNormal=new D,this._pickToCamera=new D,this._pickProjected=new D,this._pickQuaternion=new Go,this.renderer=new aE({antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor("#030613",1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=c1,this.renderer.toneMapping=ld,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=un,this.renderer.domElement.id="scene-canvas",this.renderer.domElement.setAttribute("aria-label","星夜圣诞树三维场景"),this.renderer.domElement.setAttribute("role","img"),this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new wy,this.scene.fog=new yd("#030816",.012),this.camera=new Hn(40,1,.1,300),this.cameraTarget=new D(0,4.55,0),this.baseCameraPosition=new D(0,5.35,15),this.baseCameraTargetY=4.55,this.camera.position.copy(this.baseCameraPosition),this.camera.lookAt(this.cameraTarget),this.hemisphereLight=new _3("#93b9ff","#1a1630",.5),this.scene.add(this.hemisphereLight);const o=new M3("#b9d1ff",1.32);o.position.set(-8,17,11),o.target.position.set(0,3.2,0),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-9,o.shadow.camera.right=9,o.shadow.camera.top=11,o.shadow.camera.bottom=-4,o.shadow.camera.near=1,o.shadow.camera.far=45,o.shadow.bias=-5e-4,o.shadow.normalBias=.025,this.scene.add(o),this.scene.add(o.target),this.environment=TT(this.scene);const a=AE(1024,512),l=new Mf(this.renderer);this.scene.environment=l.fromEquirectangular(a).texture,this.scene.environmentIntensity=.72,l.dispose(),a.dispose();const c=bE(512);c.wrapS=hr,c.wrapT=hr,c.repeat.set(9,9),c.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const h=wE(512);h.wrapS=hr,h.wrapT=hr,h.repeat.set(9,9),h.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const u=new zr({color:"#eef4ff",map:c,normalMap:h,normalScale:new rt(.22,.22),roughness:.86,metalness:0}),f=new se(new bd(95,72),u);f.rotation.x=-Math.PI/2,f.position.y=0,f.receiveShadow=!0,this.scene.add(f);const d=h.clone();d.needsUpdate=!0,d.repeat.set(2,1);const g=new zr({color:"#d3e0f5",normalMap:d,normalScale:new rt(.18,.18),roughness:.86,metalness:0}),v=new bs(1,24,14),m=[{position:[-5.2,-.02,.4],scale:[1.9,.26,1],rotation:.3},{position:[5.3,-.02,-.2],scale:[1.7,.22,1.05],rotation:-.2},{position:[-4.5,-.02,3.14],scale:[1.05,.16,.7],rotation:.6},{position:[4.4,-.02,2.9],scale:[1.15,.18,.68],rotation:-.4},{position:[.3,-.02,-3.7],scale:[2.4,.32,1],rotation:.1}];for(const C of m){const R=new se(v,g);R.position.set(...C.position),R.scale.set(...C.scale),R.rotation.y=C.rotation,R.receiveShadow=!0,R.castShadow=!1,this.scene.add(R)}const p=new In({map:A0(512),color:"#ffd29a",transparent:!0,opacity:.15,blending:Ae,depthWrite:!1,depthTest:!0,fog:!1}),S=new se(new xn(18,18),p);S.rotation.x=-Math.PI/2,S.position.y=.025,S.renderOrder=1,this.scene.add(S);const b=new In({map:A0(512),color:"#97b9ff",transparent:!0,opacity:.085,blending:Ae,depthWrite:!1,depthTest:!0,fog:!1}),x=new se(new xn(17,12),b);x.rotation.x=-Math.PI/2,x.position.set(4.4,.027,-.6),x.renderOrder=1,this.scene.add(x),this.tree=new VE,this.scene.add(this.tree.root),CT(this.scene),this.ornaments=new iT({parent:this.tree.rotationGroup,renderer:this.renderer}),this.meteorFX=new pT({scene:this.scene,camera:this.camera,getTarget:C=>this.getPhotoStarWorldPosition(C),onImpact:C=>this.ornaments.release(C)}),this.placementSurface=this._buildPlacementSurface();const L=new pi(1,1,{type:Hi,samples:4});this.composer=new dE(this.renderer,L),this.composer.addPass(new pE(this.scene,this.camera)),this.bloomPass=new Ao(new rt(1,1),.5,.64,.82),this.composer.addPass(this.bloomPass),this.composer.addPass(new gE),this._onPointerDown=this.handlePointerDown.bind(this),this._onPointerMove=this.handlePointerMove.bind(this),this._onPointerUp=this.handlePointerUp.bind(this),this._onPointerCancel=this.handlePointerCancel.bind(this),this._onWheel=this.handleWheel.bind(this),this._onResize=this.resize.bind(this);const A=this.renderer.domElement;A.addEventListener("pointerdown",this._onPointerDown),A.addEventListener("pointermove",this._onPointerMove),A.addEventListener("pointerup",this._onPointerUp),A.addEventListener("pointercancel",this._onPointerCancel),A.addEventListener("contextmenu",C=>C.preventDefault()),A.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("resize",this._onResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.resize(),this._syncStation(!0)}applyPhotos(t,n){this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex),this._syncStation(!0)}movePhotoCard(t){this.ornaments.setCardPlacement(t,this.stationCount)}syncPhotoCards(t,n){this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex)}getStationIndex(){const t=Xt/this.stationCount;return vs(Math.round(-this.targetRotation/t),this.stationCount)}_syncStation(t=!1){const n=this.getStationIndex();(t||n!==this.stationIndex)&&(this.stationIndex=n,this.ornaments.setActiveStation(n),this.onStationChange(n,this.stationCount))}goToStation(t,{immediate:n=!1}={}){this._cancelReceiving();const i=vs(Math.round(t),this.stationCount),r=Xt/this.stationCount,s=-i*r,o=s+Xt*Math.round((this.currentRotation-s)/Xt);this.targetRotation=o,n&&(this.currentRotation=o),this.rotationDirty=!1,this._syncStation(!0)}stepStation(t){this.goToStation(this.getStationIndex()+t)}getPhotoAngles(){const t=[];for(const n of this.ornaments.cards.values()){if(n.hold||n.targetReveal<=.5)continue;const i=n.target?.angle;Number.isFinite(i)&&t.push(i)}return t}getRotationStops(){const t=new Set;for(const n of this.ornaments.cards.values())Number.isInteger(n.station)&&t.add(n.station);return IT(this.getPhotoAngles(),t,this.stationCount)}_photoAtRotation(t){let n=null,i=1e-5;for(const r of this.ornaments.cards.values()){if(r.hold||r.targetReveal<=.5)continue;const s=r.target?.angle;if(!Number.isFinite(s))continue;let o=((-s-t)%Xt+Xt)%Xt;o>Math.PI&&(o-=Xt),Math.abs(o)<i&&(i=Math.abs(o),n=r)}return n}_activatePhotoAtRotation(t){const n=this._photoAtRotation(t);if(!n){this._syncStation(!0);return}this.stationIndex=n.station,this.ornaments.setActiveStation(n.station),this.onStationChange(n.station,this.stationCount)}stepPhoto(t){this._cancelReceiving();const n=this.getRotationStops();if(n.length===0)return!1;const i=PT(this.targetRotation,n,t);return!Number.isFinite(i)||Math.abs(i-this.targetRotation)<1e-7?!1:(this.targetRotation=i,this.rotationDirty=!1,this.lastRotationInput=performance.now(),this._activatePhotoAtRotation(i),!0)}snapToNearestStop(){this._cancelReceiving();const t=this.getRotationStops();if(t.length===0){this.goToStation(this.getStationIndex());return}this.targetRotation=LT(this.targetRotation,t),this.rotationDirty=!1,this._activatePhotoAtRotation(this.targetRotation)}rotateBy(t){!Number.isFinite(t)||t===0||(this._cancelReceiving(),this.targetRotation+=t,this.rotationDirty=!1,this._syncStation())}beginReceiveRotation(t,{duration:n=1.9}={}){const r=this.ornaments.getCardForPhoto(t)?.target?.angle;if(!Number.isFinite(r))return!1;const s=-r,o=s+Xt*Math.round((this.currentRotation-s)/Xt);return this.targetRotation=o,this.rotationDirty=!1,this.receivingPhotoId=t,this.receivingUntil=performance.now()+n*1e3,this.reducedMotion&&(this.currentRotation=o,this.receivingUntil=0),this._activatePhotoAtRotation(o),!0}_cancelReceiving(){this.receivingUntil=0,this.receivingPhotoId=null}getPhotoStarWorldPosition(t){const n=this.ornaments.getCardForPhoto(t);return n?(this._photoTarget||(this._photoTarget=new D),n.mesh.getWorldPosition(this._photoTarget),this._photoTarget):null}_buildPlacementSurface(){const t=Ai.worldSize/2+.24,n=[];for(let o=1.55;o<=7.401;o+=.1){const a=Math.max(.16,Ei(o)+t);n.push(new rt(a,o))}const i=new Ad(n,72),r=new In({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1,side:wn}),s=new se(i,r);return s.name="photo-placement-surface",s.position.y=this.tree.root.position.y,s.renderOrder=-1,this.scene.add(s),s}placementAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.raycaster.intersectObject(this.placementSurface,!1);if(r.length===0)return null;const s=r[0].point,o=this.tree.root;let a=Math.atan2(s.x-o.position.x,s.z-o.position.z)-this.currentRotation;a=vs(a,Xt);const l=s.y-o.position.y;return{angle:a,y:l}}pickCenteredPhoto({currentId:t=null,hysteresis:n=.75,facingMin:i=.3}={}){const r=[];for(const o of this.ornaments.cards.values())o.hold||!o.group.visible||o.reveal<.35||(o.mesh.updateWorldMatrix(!0,!1),o.mesh.getWorldPosition(this._pickPosition),o.mesh.getWorldQuaternion(this._pickQuaternion),this._pickNormal.set(0,0,1).applyQuaternion(this._pickQuaternion),this._pickToCamera.copy(this.camera.position).sub(this._pickPosition).normalize(),!(this._pickNormal.dot(this._pickToCamera)<i)&&(this._pickProjected.copy(this._pickPosition).project(this.camera),!(this._pickProjected.z<-1||this._pickProjected.z>1)&&(Math.abs(this._pickProjected.x)>.92||Math.abs(this._pickProjected.y)>.9||r.push({id:o.photoId,distanceSq:this._pickProjected.x**2+this._pickProjected.y**2}))));if(r.length===0)return null;r.sort((o,a)=>o.distanceSq-a.distanceSq);const s=r[0];if(t&&s.id!==t){const o=r.find(a=>a.id===t);if(o&&s.distanceSq>o.distanceSq*n)return t}return s.id}setSelectedPhoto(t){this.ornaments.setSelectedPhoto(t)}launchPhotoMeteors(t,{startDelay:n=.35,stagger:i=.22,side:r=-1}={}){if(typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const s=[...new Set(t)].filter(o=>this.ornaments.getCardForPhoto(o));s.forEach(o=>this.ornaments.hold(o)),s.forEach((o,a)=>{this.meteorFX.launch({photoId:o,delay:n+a*i,side:r>=0?1:-1})})}setScaleTarget(t){const n=yn(t,DT,UT);Math.abs(n-this.targetScale)<5e-4||(this.targetScale=n,this.onZoomChange(this.targetScale))}zoomBy(t){!Number.isFinite(t)||t<=0||this.setScaleTarget(this.targetScale*t)}resetZoom(){this.setScaleTarget(1),this.panTargetY=0}_visibleWorldHeight(){return this.baseWorldHeight/Math.max(.5,this.currentScale)}panByWorld(t){Number.isFinite(t)&&(this.panTargetY=yn(this.panTargetY+t,-U0,U0))}panByNormalized(t,n=NT){Number.isFinite(t)&&this.panByWorld(t*this._visibleWorldHeight()*n)}panByPixels(t){!Number.isFinite(t)||this.height<=0||this.panByWorld(t/this.height*this._visibleWorldHeight())}_applyZoomCamera(){const t=Math.max(.01,this.currentScale),n=this.cameraTarget,i=this.baseCameraPosition;this.camera.position.set(n.x+(i.x-n.x)/t,n.y+(i.y-n.y)/t,n.z+(i.z-n.z)/t),this.camera.lookAt(n)}_applyAmbientCamera(t){if(this.reducedMotion)return;const n=this.cameraTarget,i=Math.sin(t*.042)*.026,r=this.camera.position.x-n.x,s=this.camera.position.z-n.z,o=Math.cos(i),a=Math.sin(i);this.camera.position.x=n.x+r*o-s*a,this.camera.position.z=n.z+r*a+s*o,this.camera.position.y+=Math.sin(t*.034+.8)*.06,this.camera.lookAt(n)}_activePhotoFocusY(){let t=1/0,n=-1/0;for(const i of this.ornaments.cards.values()){if(i.station!==this.stationIndex)continue;const r=i.target?.y??i.current.y;r<t&&(t=r),r>n&&(n=r)}return Number.isFinite(t)?(t+n)/2:this.baseCameraTargetY}setInputEnabled(t){this.inputEnabled=!!t,this.inputEnabled||(this.pointers.clear(),this.drag=null,this.pinch=null),this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"}pickPhotoAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.ornaments.getInteractiveMeshes();if(r.length===0)return null;const s=this.raycaster.intersectObjects(r,!1);return s.length>0?s[0].object.userData.photoId:null}handlePointerDown(t){if(this.inputEnabled&&!(t.pointerType==="mouse"&&t.button!==0)){if(this.renderer.domElement.setPointerCapture?.(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1){const n=this.pickPhotoAt(t.clientX,t.clientY);this.drag={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,distance:0,rotated:!1,axis:null,photoId:n,photoMoved:!1,photoPlacement:null},this.pinch=null,this.renderer.domElement.style.cursor="grabbing"}else if(this.pointers.size===2){this._finishPhotoDrag(this.drag),this.drag=null;const[n,i]=[...this.pointers.values()];this.pinch={startDistance:N0(n,i),startScale:this.targetScale}}else this.drag=null,this.pinch=null;t.preventDefault()}}handlePointerMove(t){const n=this.pointers.get(t.pointerId);if(!n){if(!this.inputEnabled)return;if(t.pointerType==="mouse"){const i=this.pickPhotoAt(t.clientX,t.clientY);this.renderer.domElement.style.cursor=i?"pointer":"grab"}return}if(n.x=t.clientX,n.y=t.clientY,this.pointers.size===2&&this.pinch){const[i,r]=[...this.pointers.values()],s=N0(i,r);this.pinch.startDistance>0&&this.setScaleTarget(this.pinch.startScale*(s/this.pinch.startDistance));return}if(this.pointers.size===1&&this.drag&&this.drag.pointerId===t.pointerId){const i=t.clientX-this.drag.lastX,r=t.clientY-this.drag.lastY;this.drag.lastX=t.clientX,this.drag.lastY=t.clientY;const s=t.clientX-this.drag.startX,o=t.clientY-this.drag.startY;if(this.drag.distance=Math.hypot(s,o),this.drag.photoId){if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis="photo",this.drag.rotated=!0,this.drag.photoMoved=!0}const a=this.placementAt(t.clientX,t.clientY);a&&(this.drag.photoPlacement=a,this.onPhotoMove(this.drag.photoId,a,!1));return}if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis=Math.abs(s)>=Math.abs(o)?"rotate":"pan",this.drag.rotated=!0}this.drag.axis==="rotate"?this.rotateBy(i*.0068):this.panByPixels(r)}}_finishPhotoDrag(t){t&&t.photoId&&t.photoMoved&&t.photoPlacement&&this.onPhotoMove(t.photoId,t.photoPlacement,!0)}handlePointerUp(t){if(!this.pointers.has(t.pointerId))return;const n=this.drag;if(this.pointers.delete(t.pointerId),this.renderer.domElement.releasePointerCapture?.(t.pointerId),this.pointers.size===0){this._finishPhotoDrag(n),this.drag=null,this.pinch=null;const i=this.renderer.domElement;if(n&&n.pointerId===t.pointerId&&!n.rotated&&n.distance<6&&this.inputEnabled){const r=this.pickPhotoAt(t.clientX,t.clientY);r&&this.onPhotoClick(r)}i.style.cursor=this.inputEnabled?"grab":"default"}else this.drag=null,this.pinch=null}handlePointerCancel(t){this.pointers.has(t.pointerId)&&(this._finishPhotoDrag(this.drag),this.pointers.delete(t.pointerId),this.drag=null,this.pinch=null,this.pointers.size===0&&(this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"))}handleWheel(t){this.inputEnabled&&(t.preventDefault(),this.zoomBy(Math.exp(-t.deltaY*9e-4)))}update(t,n,i){const r=yn(t,0,.05);this.time=n;const s=i<this.receivingUntil;this.currentRotation=ev(this.currentRotation,this.targetRotation,s?2.9:28,r),this.tree.rotationGroup.rotation.y=this.currentRotation,this.currentScale=ai(this.currentScale,this.targetScale,14,r),this.currentPanY=ai(this.currentPanY,this.panTargetY,12,r),this.cameraTarget.set(0,this.baseCameraTargetY+this.currentPanY,0),this._applyZoomCamera(),this._applyAmbientCamera(n),this.tree.update(r,n,this.camera),this.ornaments.update(r,n),this.meteorFX.update(r),this.environment.update(r,n)}render(){this.composer.render()}resize(){const t=Math.max(1,this.container.clientWidth||window.innerWidth),n=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&n===this.height&&this.pixelRatio===Math.min(window.devicePixelRatio||1,2))return;this.width=t,this.height=n,this.pixelRatio=Math.min(window.devicePixelRatio||1,2);const i=t/n,r=i<.9?46:40,s=Math.tan(vd.degToRad(r)/2),o=i<.9?11.8:11.6,a=i<.9?9.2:9.8,l=o/(2*s),c=a/(2*s*Math.max(.3,i)),h=Math.max(l,c);this.baseWorldHeight=2*h*s,this.camera.fov=r,this.camera.aspect=i,this.baseCameraPosition.set(0,i<.9?5.9:5.35,h),this.baseCameraTargetY=i<.9?4.6:4.55,this.cameraTarget.set(0,this.baseCameraTargetY,0),this._applyZoomCamera(),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(t,n,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(t,n),this.environment.setViewport(n,r,this.pixelRatio),this.tree.setViewport(n,r,this.pixelRatio)}}var ws=typeof self<"u"?self:{};function ss(){throw Error("Invalid UTF8")}function F0(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let $l,au;const OT=typeof TextDecoder<"u";let BT;const kT=typeof TextEncoder<"u";function fv(e){if(kT)e=(BT||(BT=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let r=0;r<e.length;r++){var t=e.charCodeAt(r);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&r<e.length){const s=e.charCodeAt(++r);if(s>=56320&&s<=57343){t=1024*(t-55296)+s-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}r--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var kd,xc;t:{for(var O0=["CLOSURE_FLAGS"],lu=ws,cu=0;cu<O0.length;cu++)if((lu=lu[O0[cu]])==null){xc=null;break t}xc=lu}var qa,B0=xc&&xc[610401301];kd=B0!=null&&B0;const k0=ws.navigator;function wf(e){return!!kd&&!!qa&&qa.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function ci(e){var t;return(t=ws.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function Fr(){return!!kd&&!!qa&&qa.brands.length>0}function hu(){return Fr()?wf("Chromium"):(ci("Chrome")||ci("CriOS"))&&!(!Fr()&&ci("Edge"))||ci("Silk")}function zd(e){return zd[" "](e),e}qa=k0&&k0.userAgentData||null,zd[" "]=function(){};var zT=!Fr()&&(ci("Trident")||ci("MSIE"));!ci("Android")||hu(),hu(),ci("Safari")&&(hu()||!Fr()&&ci("Coast")||!Fr()&&ci("Opera")||!Fr()&&ci("Edge")||(Fr()?wf("Microsoft Edge"):ci("Edg/"))||Fr()&&wf("Opera"));var dv={},wa=null;function VT(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let r=0;return(function(s,o){function a(c){for(;l<s.length;){const h=s.charAt(l++),u=wa[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}pv();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),f=a(64);if(f===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),f!=64&&o(u<<6&192|f))}})(e,(function(s){i[r++]=s})),r!==n?i.subarray(0,r):i}function pv(){if(!wa){wa={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));dv[n]=i;for(let r=0;r<i.length;r++){const s=i[r];wa[s]===void 0&&(wa[s]=r)}}}}var mv=typeof Uint8Array<"u",gv=!zT&&typeof btoa=="function";function z0(e){if(!gv){var t;t===void 0&&(t=0),pv(),t=dv[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let l=0,c=0;for(;l<e.length-2;l+=3){var r=e[l],s=e[l+1],o=e[l+2],a=t[r>>2];r=t[(3&r)<<4|s>>4],s=t[(15&s)<<2|o>>6],o=t[63&o],n[c++]=a+r+s+o}switch(a=0,o=i,e.length-l){case 2:o=t[(15&(a=e[l+1]))<<2]||i;case 1:e=e[l],n[c]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}const V0=/[-_.]/g,GT={"-":"+",_:"/",".":"="};function HT(e){return GT[e]||""}function vv(e){if(!gv)return VT(e);V0.test(e)&&(e=e.replace(V0,HT)),e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function il(e){return mv&&e!=null&&e instanceof Uint8Array}var Co={};function Es(){return WT||(WT=new vr(null,Co))}function Vd(e){_v(Co);var t=e.g;return(t=t==null||il(t)?t:typeof t=="string"?vv(t):null)==null?t:e.g=t}var vr=class{h(){return new Uint8Array(Vd(this)||0)}constructor(e,t){if(_v(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let WT,XT;function _v(e){if(e!==Co)throw Error("illegal external caller")}function xv(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Ef(e){return xv(e=Error(e),"warning"),e}var Bc=typeof Symbol=="function"&&typeof Symbol()=="symbol",YT=new Set;function rl(e,t,n=!1,i=!1){return e=typeof Symbol=="function"&&typeof Symbol()=="symbol"?i&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t,n&&YT.add(e),e}var qT=rl("jas",void 0,!0,!0),G0=rl(void 0,"0di"),uu=rl(void 0,"2ex"),va=rl(void 0,"1oa",!0),Ro=rl(void 0,Symbol(),!0);const Wt=Bc?qT:"Ga",yv={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Mv=Object.defineProperties;function kc(e,t){Bc||Wt in e||Mv(e,yv),e[Wt]|=t}function en(e,t){Bc||Wt in e||Mv(e,yv),e[Wt]=t}function Yo(e){return kc(e,34),e}function $T(e,t){en(t,-30975&(0|e))}function Tf(e,t){en(t,-30941&(34|e))}function Gd(){return typeof BigInt=="function"}function Dn(e){return Array.prototype.slice.call(e)}var Hd,sl={},Sv={};function H0(e){return!(!e||typeof e!="object"||e.Ia!==Sv)}function Wd(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function Xd(e,t){if(e!=null){if(typeof e=="string")e=e?new vr(e,Co):Es();else if(e.constructor!==vr)if(il(e))e=e.length?new vr(new Uint8Array(e),Co):Es();else{if(!t)throw Error();e=void 0}}return e}function yc(e){return!(!Array.isArray(e)||e.length)&&!!(1&(0|e[Wt]))}const W0=[];function $r(e){if(2&e)throw Error()}en(W0,55),Hd=Object.freeze(W0);class Mc{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){const t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new Mc(this.g,this.h,this.m)}}function Yd(e){return Ro?e[Ro]:void 0}var jT=Object.freeze({});function zc(e){return e.Qa=!0,e}var KT=zc((e=>typeof e=="number")),X0=zc((e=>typeof e=="string")),ZT=zc((e=>typeof e=="boolean")),Vc=typeof ws.BigInt=="function"&&typeof ws.BigInt(0)=="bigint",Af=zc((e=>Vc?e>=QT&&e<=e4:e[0]==="-"?Y0(e,JT):Y0(e,t4)));const JT=Number.MIN_SAFE_INTEGER.toString(),QT=Vc?BigInt(Number.MIN_SAFE_INTEGER):void 0,t4=Number.MAX_SAFE_INTEGER.toString(),e4=Vc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Y0(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],r=t[n];if(i>r)return!1;if(i<r)return!0}}const n4=typeof Uint8Array.prototype.slice=="function";let bv,Te=0,Ye=0;function q0(e){const t=e>>>0;Te=t,Ye=(e-t)/4294967296>>>0}function Po(e){if(e<0){q0(-e);const[t,n]=Kd(Te,Ye);Te=t>>>0,Ye=n>>>0}else q0(e)}function qd(e){const t=bv||(bv=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Ye=0,Te=t.getUint32(0,!0)}function $d(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:$a(e,t)}function jd(e,t){const n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=$d(e,t))=="number"?n?-e:e:n?"-"+e:e}function $a(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Gd()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+$0(n)+$0(e));return n}function $0(e){return e=String(e),"0000000".slice(e.length)+e}function Gc(e){if(e.length<16)Po(Number(e));else if(Gd())e=BigInt(e),Te=Number(e&BigInt(4294967295))>>>0,Ye=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Ye=Te=0;const n=e.length;for(let i=t,r=(n-t)%6+t;r<=n;i=r,r+=6){const s=Number(e.slice(i,r));Ye*=1e6,Te=1e6*Te+s,Te>=4294967296&&(Ye+=Math.trunc(Te/4294967296),Ye>>>=0,Te>>>=0)}if(t){const[i,r]=Kd(Te,Ye);Te=i,Ye=r}}}function Kd(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}const Zd=typeof BigInt=="function"?BigInt.asIntN:void 0,i4=typeof BigInt=="function"?BigInt.asUintN:void 0,fo=Number.isSafeInteger,Hc=Number.isFinite,Sc=Math.trunc;function jr(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function wv(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const r4=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Wc(e){switch(typeof e){case"bigint":return!0;case"number":return Hc(e);case"string":return r4.test(e);default:return!1}}function qo(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Hc(e)?0|e:void 0}function Ev(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Hc(e)?e>>>0:void 0}function j0(e){if(e[0]==="-")return!1;const t=e.length;return t<20||t===20&&Number(e.substring(0,6))<184467}function Jd(e){return e=Sc(e),fo(e)||(Po(e),e=jd(Te,Ye)),e}function Qd(e){var t=Sc(Number(e));if(fo(t))return String(t);if((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),t=e.length,!(e[0]==="-"?t<20||t===20&&Number(e.substring(0,7))>-922337:t<19||t===19&&Number(e.substring(0,6))<922337))if(Gc(e),e=Te,2147483648&(t=Ye))if(Gd())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Kd(e,t);e="-"+$a(n,i)}else e=$a(e,t);return e}function bc(e){return e==null?e:typeof e=="bigint"?(Af(e)?e=Number(e):(e=Zd(64,e),e=Af(e)?Number(e):String(e)),e):Wc(e)?typeof e=="number"?Jd(e):Qd(e):void 0}function s4(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(i4(64,e));if(Wc(e)){if(t==="string")return t=Sc(Number(e)),fo(t)&&t>=0?e=String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),j0(e)||(Gc(e),e=$a(Te,Ye))),e;if(t==="number")return(e=Sc(e))>=0&&fo(e)?e:(function(n){if(n<0){Po(n);var i=$a(Te,Ye);return n=Number(i),fo(n)?n:i}return j0(i=String(n))?i:(Po(n),$d(Te,Ye))})(e)}}function Tv(e){if(typeof e!="string")throw Error();return e}function $o(e){if(e!=null&&typeof e!="string")throw Error();return e}function Lo(e){return e==null||typeof e=="string"?e:void 0}function tp(e,t,n,i){if(e!=null&&typeof e=="object"&&e.W===sl)return e;if(!Array.isArray(e))return n?2&i?((e=t[G0])||(Yo((e=new t).u),e=t[G0]=e),t=e):t=new t:t=void 0,t;let r=n=0|e[Wt];return r===0&&(r|=32&i),r|=2&i,r!==n&&en(e,r),new t(e)}function o4(e,t,n){if(t)t:{if(!Wc(t=e))throw Ef("int64");switch(typeof t){case"string":t=Qd(t);break t;case"bigint":if(e=t=Zd(64,t),X0(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(KT(e)&&!Number.isSafeInteger(e))throw Error(String(e));t=Vc?BigInt(t):ZT(t)?t?"1":"0":X0(t)?t.trim()||"0":String(t);break t;default:t=Jd(t)}}else t=bc(e);return typeof(n=(e=t)==null?n?0:void 0:e)=="string"&&fo(t=+n)?t:n}const a4={};let l4=(function(){try{return zd(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class fu{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const c4=l4?(Object.setPrototypeOf(fu.prototype,Map.prototype),Object.defineProperties(fu.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),fu):class extends Map{constructor(){super()}};function K0(e){return e}function du(e){if(2&e.L)throw Error("Cannot mutate an immutable Map")}var mi=class extends c4{constructor(e,t,n=K0,i=K0){super();let r=0|e[Wt];r|=64,en(e,r),this.L=r,this.S=t,this.R=n,this.Y=this.S?h4:i;for(let s=0;s<e.length;s++){const o=e[s],a=n(o[0],!1,!0);let l=o[1];t?l===void 0&&(l=null):l=i(o[1],!1,!0,void 0,void 0,r),super.set(a,l)}}na(e=Z0){if(this.size!==0)return this.X(e)}X(e=Z0){const t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){du(this),super.clear()}delete(e){return du(this),super.delete(this.R(e,!0,!1))}entries(){var e=this.ma();return new Mc(e,u4,this)}keys(){return this.Ha()}values(){var e=this.ma();return new Mc(e,mi.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return du(this),(e=this.R(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Y(t,!0,!0,this.S,!1,this.L))}Na(e){const t=this.R(e[0],!1,!0);e=e[1],e=this.S?e===void 0?null:e:this.Y(e,!1,!0,void 0,!1,this.L),super.set(t,e)}has(e){return super.has(this.R(e,!1,!1))}get(e){e=this.R(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.S;return n?((n=this.Y(t,!1,!0,n,this.ra,this.L))!==t&&super.set(e,n),n):t}}ma(){return Array.from(super.keys())}Ha(){return super.keys()}[Symbol.iterator](){return this.entries()}};function h4(e,t,n,i,r,s){return e=tp(e,i,n,s),r&&(e=Yc(e)),e}function Z0(e){return e}function u4(e){return[e,this.get(e)]}let f4,Av,d4;function J0(){return f4||(f4=new mi(Yo([]),void 0,void 0,void 0,a4))}function ep(e,t,n,i,r){if(e!=null){if(Array.isArray(e))e=yc(e)?void 0:r&&2&(0|e[Wt])?e:np(e,t,n,i!==void 0,r);else if(Wd(e)){const s={};for(let o in e)s[o]=ep(e[o],t,n,i,r);e=s}else e=t(e,i);return e}}function np(e,t,n,i,r){const s=i||n?0|e[Wt]:0,o=i?!!(32&s):void 0;i=Dn(e);for(let a=0;a<i.length;a++)i[a]=ep(i[a],t,n,o,r);return n&&((e=Yd(e))&&(i[Ro]=Dn(e)),n(s,i)),i}function p4(e){return ep(e,Cv,void 0,void 0,!1)}function Cv(e){return e.W===sl?e.toJSON():e instanceof mi?e.na(p4):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"bigint":return Af(t)?Number(t):String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(yc(t))return}else{if(il(t))return z0(t);if(t instanceof vr){const n=t.g;return n==null?"":typeof n=="string"?n:t.g=z0(n)}if(t instanceof mi)return t.na()}}return t})(e)}function Rv(e){return np(e,Cv,void 0,void 0,!1)}function Vr(e,t,n){return e=Pv(e,t[0],t[1],n?1:2),t!==Av&&n&&kc(e,16384),e}function Pv(e,t,n,i){if(e==null){var r=96;n?(e=[n],r|=512):e=[],t&&(r=-33521665&r|(1023&t)<<15)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(r=0|e[Wt]))throw Error("farr");if(64&r)return e;if(i===1||i===2||(r|=64),n&&(r|=512,n!==e[0]))throw Error("mid");t:{if(i=(n=e).length){const s=i-1;if(Wd(n[s])){if((t=s-(512&(r|=256)?0:-1))>=1024)throw Error("pvtlmt");r=-33521665&r|(1023&t)<<15;break t}}if(t){if((t=Math.max(t,i-(512&r?0:-1)))>1024)throw Error("spvt");r=-33521665&r|(1023&t)<<15}}}return en(e,r),e}function Cf(e,t,n=Tf){if(e!=null){if(mv&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=0|e[Wt];return 2&i?e:(t&&(t=i===0||!!(32&i)&&!(64&i||!(16&i))),t?(en(e,-12293&(34|i)),e):np(e,Cf,4&i?Tf:n,!0,!0))}return e.W===sl?e=2&(i=0|(n=e.u)[Wt])?e:new e.constructor(Xc(n,i,!0)):e instanceof mi&&!(2&e.L)&&(n=Yo(e.X(Cf)),e=new mi(n,e.S,e.R,e.Y)),e}}function Xc(e,t,n){const i=n||2&t?Tf:$T,r=!!(32&t);return e=(function(s,o,a){const l=Dn(s);var c=l.length;const h=256&o?l[c-1]:void 0;for(c+=h?-1:0,o=512&o?1:0;o<c;o++)l[o]=a(l[o]);if(h){o=l[o]={};for(const u in h)o[u]=a(h[u])}return(s=Yd(s))&&(l[Ro]=Dn(s)),l})(e,t,(s=>Cf(s,r,i))),kc(e,32|(n?2:0)),e}function Yc(e){const t=e.u,n=0|t[Wt];return 2&n?new e.constructor(Xc(t,n,!1)):e}function Io(e,t){return wr(e=e.u,0|e[Wt],t)}function wr(e,t,n,i){if(n===-1)return null;var r=n+(512&t?0:-1);const s=e.length-1;return r>=s&&256&t?e[s][n]:i&&256&t&&(t=e[s][n])!=null?(e[r]!=null&&uu!=null&&((r=(e=XT??(XT={}))[uu]||0)>=4||(e[uu]=r+1,xv(e=Error(),"incident"),(function(o){ws.setTimeout((()=>{throw o}),0)})(e))),t):r<=s?e[r]:void 0}function Re(e,t,n){const i=e.u;let r=0|i[Wt];return $r(r),He(i,r,t,n),e}function He(e,t,n,i){const r=512&t?0:-1,s=n+r;var o=e.length-1;return s>=o&&256&t?(e[o][n]=i,t):s<=o?(e[s]=i,256&t&&n in(e=e[o])&&delete e[n],t):(i!==void 0&&(n>=(o=t>>15&1023||536870912)?i!=null&&(e[o+r]={[n]:i},en(e,t|=256)):e[s]=i),t)}function sc(e,t){let n=0|(e=e.u)[Wt];const i=wr(e,n,t),r=jr(i);return r!=null&&r!==i&&He(e,n,t,r),r}function Lv(e){let t=0|(e=e.u)[Wt];const n=wr(e,t,1),i=Xd(n,!0);return i!=null&&i!==n&&He(e,t,1,i),i}function ps(){return jT===void 0?2:4}function ms(e,t,n,i,r){const s=e.u,o=2&(e=0|s[Wt])?1:i;r=!!r;let a=0|(i=ip(s,e,t))[Wt];if(!(4&a)){4&a&&(i=Dn(i),a=_r(a,e),e=He(s,e,t,i));let l=0,c=0;for(;l<i.length;l++){const h=n(i[l]);h!=null&&(i[c++]=h)}c<l&&(i.length=c),a=rp(a,e),n=-4097&(20|a),a=n&=-8193,en(i,a),2&a&&Object.freeze(i)}return o===1||o===4&&32&a?pr(a)||(r=a,a|=2,a!==r&&en(i,a),Object.freeze(i)):(o===2&&pr(a)&&(i=Dn(i),a=_r(a,e),a=Gr(a,e,r),en(i,a),e=He(s,e,t,i)),pr(a)||(t=a,a=Gr(a,e,r),a!==t&&en(i,a))),i}function ip(e,t,n,i){return e=wr(e,t,n,i),Array.isArray(e)?e:Hd}function rp(e,t){return e===0&&(e=_r(e,t)),1|e}function pr(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function Iv(e){e=Dn(e);for(let t=0;t<e.length;t++){const n=e[t]=Dn(e[t]);Array.isArray(n[1])&&(n[1]=Yo(n[1]))}return e}function Rf(e,t,n,i){let r=0|(e=e.u)[Wt];$r(r),He(e,r,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function jo(e,t,n,i,r){$r(t);var s=!(!(64&t)&&16384&t);const o=(r=ip(e,t,n,r))!==Hd;if(s||!o){let a=s=o?0|r[Wt]:0;(!o||2&a||pr(a)||4&a&&!(32&a))&&(r=Dn(r),a=_r(a,t),t=He(e,t,n,r)),a=-13&rp(a,t),a=Gr(i?-17&a:16|a,t,!0),a!==s&&en(r,a)}return r}function pu(e,t){var n=M2;return op(sp(e=e.u),e,0|e[Wt],n)===t?t:-1}function sp(e){if(Bc)return e[va]??(e[va]=new Map);if(va in e)return e[va];const t=new Map;return Object.defineProperty(e,va,{value:t}),t}function Dv(e,t,n,i){const r=sp(e),s=op(r,e,t,n);return s!==i&&(s&&(t=He(e,t,s)),r.set(n,i)),t}function op(e,t,n,i){let r=e.get(i);if(r!=null)return r;r=0;for(let s=0;s<i.length;s++){const o=i[s];wr(t,n,o)!=null&&(r!==0&&(n=He(t,n,r)),r=o)}return e.set(i,r),r}function ap(e,t,n,i){let r,s=0|e[Wt];if((i=wr(e,s,n,i))!=null&&i.W===sl)return(t=Yc(i))!==i&&He(e,s,n,t),t.u;if(Array.isArray(i)){const o=0|i[Wt];r=2&o?Vr(Xc(i,o,!1),t,!0):64&o?i:Vr(r,t,!0)}else r=Vr(void 0,t,!0);return r!==i&&He(e,s,n,r),r}function Uv(e,t,n,i){let r=0|(e=e.u)[Wt];return(t=tp(i=wr(e,r,n,i),t,!1,r))!==i&&t!=null&&He(e,r,n,t),t}function ue(e,t,n,i=!1){if((t=Uv(e,t,n,i))==null)return t;if(!(2&(i=0|(e=e.u)[Wt]))){const r=Yc(t);r!==t&&He(e,i,n,t=r)}return t}function Nv(e,t,n,i,r,s,o){e=e.u;var a=!!(2&t);const l=a?1:r;s=!!s,o&&(o=!a);var c=0|(r=ip(e,t,i))[Wt];if(!(a=!!(4&c))){var h=r,u=t;const f=!!(2&(c=rp(c,t)));f&&(u|=2);let d=!f,g=!0,v=0,m=0;for(;v<h.length;v++){const p=tp(h[v],n,!1,u);if(p instanceof n){if(!f){const S=!!(2&(0|p.u[Wt]));d&&(d=!S),g&&(g=S)}h[m++]=p}}m<v&&(h.length=m),c|=4,c=g?16|c:-17&c,en(h,c=d?8|c:-9&c),f&&Object.freeze(h)}if(o&&!(8&c||!r.length&&(l===1||l===4&&32&c))){for(pr(c)&&(r=Dn(r),c=_r(c,t),t=He(e,t,i,r)),n=r,o=c,h=0;h<n.length;h++)(c=n[h])!==(u=Yc(c))&&(n[h]=u);o|=8,en(n,o=n.length?-17&o:16|o),c=o}return l===1||l===4&&32&c?pr(c)||(t=c,(c|=!r.length||16&c&&(!a||32&c)?2:2048)!==t&&en(r,c),Object.freeze(r)):(l===2&&pr(c)&&(en(r=Dn(r),c=Gr(c=_r(c,t),t,s)),t=He(e,t,i,r)),pr(c)||(i=c,(c=Gr(c,t,s))!==i&&en(r,c))),r}function Sr(e,t,n){const i=0|e.u[Wt];return Nv(e,i,t,n,ps(),!1,!(2&i))}function Yt(e,t,n,i){return i==null&&(i=void 0),Re(e,n,i)}function Pa(e,t,n,i){i==null&&(i=void 0);t:{let r=0|(e=e.u)[Wt];if($r(r),i==null){const s=sp(e);if(op(s,e,r,n)!==t)break t;s.set(n,0)}else r=Dv(e,r,n,t);He(e,r,t,i)}}function _r(e,t){return-2049&(e=32|(2&t?2|e:-3&e))}function Gr(e,t,n){return 32&t&&n||(e&=-33),e}function wc(e,t,n,i){const r=0|e.u[Wt];$r(r),e=Nv(e,r,n,t,2,!0),i=i??new n,e.push(i),e[Wt]=2&(0|i.u[Wt])?-9&e[Wt]:-17&e[Wt]}function di(e,t){return qo(Io(e,t))}function gi(e,t){return Lo(Io(e,t))}function Ke(e,t){return sc(e,t)??0}function ja(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);Re(e,t,n)}function $i(e,t,n){if(n!=null){if(typeof n!="number"||!Hc(n))throw Ef("int32");n|=0}Re(e,t,n)}function zt(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);Re(e,t,n)}function Ec(e,t,n){{const o=e.u;let a=0|o[Wt];if($r(a),n==null)He(o,a,t);else{var i=e=0|n[Wt],r=pr(e),s=r||Object.isFrozen(n);for(r||(e=0),s||(n=Dn(n),i=0,e=Gr(e=_r(e,a),a,!0),s=!1),e|=21,r=0;r<n.length;r++){const l=n[r],c=Tv(l);Object.is(l,c)||(s&&(n=Dn(n),i=0,e=Gr(e=_r(e,a),a,!0),s=!1),n[r]=c)}e!==i&&(s&&(n=Dn(n),e=Gr(e=_r(e,a),a,!0)),en(n,e)),He(o,a,t,n)}}}function qc(e,t,n){$r(0|e.u[Wt]),ms(e,t,Lo,2,!0).push(Tv(n))}function Fv(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function lp(){return Error("Failed to read varint, encoding is invalid.")}function Ov(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function cp(e){if(typeof e=="string")return{buffer:vv(e),N:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),N:!1};if(e.constructor===Uint8Array)return{buffer:e,N:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),N:!1};if(e.constructor===vr)return{buffer:Vd(e)||new Uint8Array(0),N:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),N:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function hp(e,t){let n,i=0,r=0,s=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<s,s+=7;while(s<32&&128&n);for(s>32&&(r|=(127&n)>>4),s=3;s<32&&128&n;s+=7)n=o[a++],r|=(127&n)<<s;if(_s(e,a),n<128)return t(i>>>0,r>>>0);throw lp()}function up(e){let t=0,n=e.g;const i=n+10,r=e.h;for(;n<i;){const s=r[n++];if(t|=s,(128&s)==0)return _s(e,n),!!(127&t)}throw lp()}function Hr(e){const t=e.h;let n=e.g,i=t[n++],r=127&i;if(128&i&&(i=t[n++],r|=(127&i)<<7,128&i&&(i=t[n++],r|=(127&i)<<14,128&i&&(i=t[n++],r|=(127&i)<<21,128&i&&(i=t[n++],r|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw lp();return _s(e,n),r}function br(e){return Hr(e)>>>0}function Pf(e){var t=e.h;const n=e.g,i=t[n],r=t[n+1],s=t[n+2];return t=t[n+3],_s(e,e.g+4),(i<<0|r<<8|s<<16|t<<24)>>>0}function Lf(e){var t=Pf(e);e=2*(t>>31)+1;const n=t>>>23&255;return t&=8388607,n==255?t?NaN:e*(1/0):n==0?1401298464324817e-60*e*t:e*Math.pow(2,n-150)*(t+8388608)}function m4(e){return Hr(e)}function mu(e,t,{ba:n=!1}={}){e.ba=n,t&&(t=cp(t),e.h=t.buffer,e.m=t.N,e.j=0,e.l=e.h.length,e.g=e.j)}function _s(e,t){if(e.g=t,t>e.l)throw Ov(e.l,t)}function Bv(e,t){if(t<0)throw Error(`Tried to read a negative byte length: ${t}`);const n=e.g,i=n+t;if(i>e.l)throw Ov(t,e.l-n);return e.g=i,n}function kv(e,t){if(t==0)return Es();var n=Bv(e,t);return e.ba&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):n4?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Es():new vr(n,Co)}mi.prototype.toJSON=void 0,mi.prototype.Ia=Sv;var Q0=[];function zv(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=br(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5))throw Fv(n,e.l);if(t<1)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function oc(e){switch(e.h){case 0:e.h!=0?oc(e):up(e.g);break;case 1:_s(e=e.g,e.g+8);break;case 2:if(e.h!=2)oc(e);else{var t=br(e.g);_s(e=e.g,e.g+t)}break;case 5:_s(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!zv(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}oc(e)}break;default:throw Fv(e.h,e.l)}}function ol(e,t,n){const i=e.g.l,r=br(e.g),s=e.g.g+r;let o=s-i;if(o<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),o=s-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${r} bytes, instead read ${r-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=s,e.g.l=i,t}function fp(e){var t=br(e.g),n=Bv(e=e.g,t);if(e=e.h,OT){var i,r=e;(i=au)||(i=au=new TextDecoder("utf-8",{fatal:!0})),t=n+t,r=n===0&&t===r.length?r:r.subarray(n,t);try{var s=i.decode(r)}catch(a){if($l===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),$l=!0}catch{$l=!1}}throw!$l&&(au=void 0),a}}else{t=(s=n)+t,n=[];let a,l=null;for(;s<t;){var o=e[s++];o<128?n.push(o):o<224?s>=t?ss():(a=e[s++],o<194||(192&a)!=128?(s--,ss()):n.push((31&o)<<6|63&a)):o<240?s>=t-1?ss():(a=e[s++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[s++]))!=128?(s--,ss()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?s>=t-2?ss():(a=e[s++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[s++]))!=128||(192&(r=e[s++]))!=128?(s--,ss()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&r,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):ss(),n.length>=8192&&(l=F0(l,n),n.length=0)}s=F0(l,n)}return s}function Vv(e){const t=br(e.g);return kv(e.g,t)}function $c(e,t,n){var i=br(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var jl=[];function g4(e){return e}let po;function Ci(e,t,n){t.g?t.m(e,t.g,t.h,n):t.m(e,t.h,n)}var Ft=class{constructor(e,t){this.u=Pv(e,t)}toJSON(){const e=!po;try{return e&&(po=Rv),Gv(this)}finally{e&&(po=void 0)}}l(){var e=J4;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){const e=this.u;return new this.constructor(Xc(e,0|e[Wt],!1))}N(){return!!(2&(0|this.u[Wt]))}};function Gv(e){var t=e.u;{t=(e=po(t))!==t;let c=e.length;if(c){var n=e[c-1],i=Wd(n);i?c--:n=void 0;var r=e;if(i){t:{var s,o=n,a=!1;if(o)for(let h in o)isNaN(+h)?(s??(s={}))[h]=o[h]:(i=o[h],Array.isArray(i)&&(yc(i)||H0(i)&&i.size===0)&&(i=null),i==null&&(a=!0),i!=null&&((s??(s={}))[h]=i));if(a||(s=o),s)for(let h in s){a=s;break t}a=null}o=a==null?n!=null:a!==n}for(;c>0&&((s=r[c-1])==null||yc(s)||H0(s)&&s.size===0);c--)var l=!0;(r!==e||o||l)&&(t?(l||o||a)&&(r.length=c):r=Array.prototype.slice.call(r,0,c),a&&r.push(a)),l=r}else l=e}return l}function tg(e){return e?/^\d+$/.test(e)?(Gc(e),new If(Te,Ye)):null:v4||(v4=new If(0,0))}Ft.prototype.W=sl,Ft.prototype.toString=function(){try{return po=g4,Gv(this).toString()}finally{po=void 0}};var If=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let v4;function eg(e){return e?/^-?\d+$/.test(e)?(Gc(e),new Df(Te,Ye)):null:_4||(_4=new Df(0,0))}var Df=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let _4;function mo(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Ko(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function jc(e,t){if(t>=0)Ko(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Ka(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Do(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Kn(e,t,n){Ko(e.g,8*t+n)}function dp(e,t){return Kn(e,t,2),t=e.g.end(),Do(e,t),t.push(e.h),t}function pp(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Kc(e,t,n){Kn(e,t,2),Ko(e.g,n.length),Do(e,e.g.end()),Do(e,n)}function Tc(e,t,n,i){n!=null&&(t=dp(e,t),i(n,e),pp(e,t))}function Ri(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var mp=Ri(),Hv=Ri(),gp=Ri(),vp=Ri(),Wv=Ri(),Xv=Ri(),_p=Ri(),Yv=Ri(),qv=Ri(),Zo=class{constructor(e,t,n){this.g=e,this.h=t,e=mp,this.l=!!e&&n===e||!1}};function Zc(e,t){return new Zo(e,t,mp)}function $v(e,t,n,i,r){Tc(e,n,Jv(t,i),r)}const x4=Zc((function(e,t,n,i,r){return e.h===2&&(ol(e,ap(t,i,n),r),!0)}),$v),y4=Zc((function(e,t,n,i,r){return e.h===2&&(ol(e,ap(t,i,n,!0),r),!0)}),$v);var Jc=Symbol(),xp=Symbol(),ng=Symbol(),ig=Symbol();let jv,Kv;function Cs(e,t,n,i){var r=i[e];if(r)return r;(r={}).Pa=i,r.V=(function(u){switch(typeof u){case"boolean":return Av||(Av=[0,void 0,!0]);case"number":return u>0?void 0:u===0?d4||(d4=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var s=i[1];let o=1;s&&s.constructor===Object&&(r.ga=s,typeof(s=i[++o])=="function"&&(r.la=!0,jv??(jv=s),Kv??(Kv=i[o+1]),s=i[o+=2]));const a={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)a[s[l]]=s;s=i[++o]}for(l=1;s!==void 0;){let u;typeof s=="number"&&(l+=s,s=i[++o]);var c=void 0;if(s instanceof Zo?u=s:(u=x4,o--),u?.l){s=i[++o],c=i;var h=o;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=i[++o])=="number"&&s<0&&(h-=s,s=i[++o]);l<h;l++){const f=a[l];c?n(r,l,u,c,f):t(r,l,u,f)}}return i[e]=r}function Zv(e){return Array.isArray(e)?e[0]instanceof Zo?e:[y4,e]:[e,void 0]}function Jv(e,t){return e instanceof Ft?e.u:Array.isArray(e)?Vr(e,t,!1):void 0}function yp(e,t,n,i){const r=n.g;e[t]=i?(s,o,a)=>r(s,o,a,i):r}function Mp(e,t,n,i,r){const s=n.g;let o,a;e[t]=(l,c,h)=>s(l,c,h,a||(a=Cs(xp,yp,Mp,i).V),o||(o=Sp(i)),r)}function Sp(e){let t=e[ng];if(t!=null)return t;const n=Cs(xp,yp,Mp,e);return t=n.la?(i,r)=>jv(i,r,n):(i,r)=>{const s=0|i[Wt];for(;zv(r)&&r.h!=4;){var o=r.m,a=n[o];if(a==null){var l=n.ga;l&&(l=l[o])&&(l=M4(l))!=null&&(a=n[o]=l)}a!=null&&a(r,i,o)||(o=(a=r).l,oc(a),a.fa?a=void 0:(l=a.g.g-o,a.g.g=o,a=kv(a.g,l)),o=i,a&&((l=o[Ro])?l.push(a):o[Ro]=[a]))}return 16384&s&&Yo(i),!0},e[ng]=t}function M4(e){const t=(e=Zv(e))[0].g;if(e=e[1]){const n=Sp(e),i=Cs(xp,yp,Mp,e).V;return(r,s,o)=>t(r,s,o,i,n)}return t}function Qc(e,t,n){e[t]=n.h}function th(e,t,n,i){let r,s;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,s||(s=Cs(Jc,Qc,th,i).V),r||(r=Qv(i)))}function Qv(e){let t=e[ig];if(!t){const n=Cs(Jc,Qc,th,e);t=(i,r)=>t2(i,r,n),e[ig]=t}return t}function t2(e,t,n){for(var i=0|e[Wt],r=512&i?0:-1,s=e.length,o=512&i?1:0,a=s+(256&i?-1:0);o<a;o++){const l=e[o];if(l==null)continue;const c=o-r,h=rg(n,c);h&&h(t,l,c)}if(256&i){i=e[s-1];for(const l in i)r=+l,Number.isNaN(r)||(s=i[r])!=null&&(a=rg(n,r))&&a(t,s,r)}if(e=Yd(e))for(Do(t,t.g.end()),n=0;n<e.length;n++)Do(t,Vd(e[n])||new Uint8Array(0))}function rg(e,t){var n=e[t];if(n)return n;if((n=e.ga)&&(n=n[t])){var i=(n=Zv(n))[0].h;if(n=n[1]){const r=Qv(n),s=Cs(Jc,Qc,th,n).V;n=e.la?Kv(s,r):(o,a,l)=>i(o,a,l,s,r)}else n=i;return e[t]=n}}function Jo(e,t){if(Array.isArray(t)){var n=0|t[Wt];if(4&n)return t;for(var i=0,r=0;i<t.length;i++){const s=e(t[i]);s!=null&&(t[r++]=s)}return r<i&&(t.length=r),en(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}function An(e,t,n){return new Zo(e,t,n)}function Qo(e,t,n){return new Zo(e,t,n)}function Cn(e,t,n){He(e,0|e[Wt],t,n)}var S4=Zc((function(e,t,n,i,r){return e.h===2&&(e=ol(e,Vr([void 0,void 0],i,!0),r),$r(i=0|t[Wt]),(r=wr(t,i,n))instanceof mi?(2&r.L)!=0?((r=r.X()).push(e),He(t,i,n,r)):r.Na(e):Array.isArray(r)?(2&(0|r[Wt])&&He(t,i,n,r=Iv(r)),r.push(e)):He(t,i,n,[e]),!0)}),(function(e,t,n,i,r){if(t instanceof mi)t.forEach(((s,o)=>{Tc(e,n,Vr([o,s],i,!1),r)}));else if(Array.isArray(t))for(let s=0;s<t.length;s++){const o=t[s];Array.isArray(o)&&Tc(e,n,Vr(o,i,!1),r)}}));function e2(e,t,n){if(t=(function(i){if(i==null)return i;const r=typeof i;if(r==="bigint")return String(Zd(64,i));if(Wc(i)){if(r==="string")return Qd(i);if(r==="number")return Jd(i)}})(t),t!=null&&(typeof t=="string"&&eg(t),t!=null))switch(Kn(e,n,0),typeof t){case"number":e=e.g,Po(t),mo(e,Te,Ye);break;case"bigint":n=BigInt.asUintN(64,t),n=new Df(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),mo(e.g,n.h,n.g);break;default:n=eg(t),mo(e.g,n.h,n.g)}}function n2(e,t,n){(t=qo(t))!=null&&t!=null&&(Kn(e,n,0),jc(e.g,t))}function i2(e,t,n){(t=wv(t))!=null&&(Kn(e,n,0),e.g.g.push(t?1:0))}function r2(e,t,n){(t=Lo(t))!=null&&Kc(e,n,fv(t))}function s2(e,t,n,i,r){Tc(e,n,Jv(t,i),r)}function o2(e,t,n){(t=t==null||typeof t=="string"||il(t)||t instanceof vr?t:void 0)!=null&&Kc(e,n,cp(t).buffer)}function a2(e,t,n){return(e.h===5||e.h===2)&&(t=jo(t,0|t[Wt],n,!1,!1),e.h==2?$c(e,Lf,t):t.push(Lf(e.g)),!0)}var ar=An((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=Pf(i);const r=Pf(i);i=2*(r>>31)+1;const s=r>>>20&2047;return e=4294967296*(1048575&r)+e,Cn(t,n,s==2047?e?NaN:i*(1/0):s==0?5e-324*i*e:i*Math.pow(2,s-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=jr(t))!=null&&(Kn(e,n,1),e=e.g,(n=bv||(bv=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),Te=n.getUint32(0,!0),Ye=n.getUint32(4,!0),Ka(e,Te),Ka(e,Ye))}),Ri()),nn=An((function(e,t,n){return e.h===5&&(Cn(t,n,Lf(e.g)),!0)}),(function(e,t,n){(t=jr(t))!=null&&(Kn(e,n,5),e=e.g,qd(t),Ka(e,Te))}),_p),b4=Qo(a2,(function(e,t,n){if((t=Jo(jr,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(Kn(i,r,5),i=i.g,qd(s),Ka(i,Te))}}),_p),bp=Qo(a2,(function(e,t,n){if((t=Jo(jr,t))!=null&&t.length){Kn(e,n,2),Ko(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,qd(t[i]),Ka(n,Te)}}),_p),Wr=An((function(e,t,n){return e.h===0&&(Cn(t,n,hp(e.g,jd)),!0)}),e2,Xv),gu=An((function(e,t,n){return e.h===0&&(Cn(t,n,(e=hp(e.g,jd))===0?void 0:e),!0)}),e2,Xv),w4=An((function(e,t,n){return e.h===0&&(Cn(t,n,hp(e.g,$d)),!0)}),(function(e,t,n){if((t=s4(t))!=null&&(typeof t=="string"&&tg(t),t!=null))switch(Kn(e,n,0),typeof t){case"number":e=e.g,Po(t),mo(e,Te,Ye);break;case"bigint":n=BigInt.asUintN(64,t),n=new If(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),mo(e.g,n.h,n.g);break;default:n=tg(t),mo(e.g,n.h,n.g)}}),Ri()),$e=An((function(e,t,n){return e.h===0&&(Cn(t,n,Hr(e.g)),!0)}),n2,vp),eh=Qo((function(e,t,n){return(e.h===0||e.h===2)&&(t=jo(t,0|t[Wt],n,!1,!1),e.h==2?$c(e,Hr,t):t.push(Hr(e.g)),!0)}),(function(e,t,n){if((t=Jo(qo,t))!=null&&t.length){n=dp(e,n);for(let i=0;i<t.length;i++)jc(e.g,t[i]);pp(e,n)}}),vp),ao=An((function(e,t,n){return e.h===0&&(Cn(t,n,(e=Hr(e.g))===0?void 0:e),!0)}),n2,vp),Ne=An((function(e,t,n){return e.h===0&&(Cn(t,n,up(e.g)),!0)}),i2,Hv),go=An((function(e,t,n){return e.h===0&&(Cn(t,n,(e=up(e.g))===!1?void 0:e),!0)}),i2,Hv),gn=Qo((function(e,t,n){return e.h===2&&(e=fp(e),jo(t,0|t[Wt],n,!1).push(e),!0)}),(function(e,t,n){if((t=Jo(Lo,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&Kc(i,r,fv(s))}}),gp),Or=An((function(e,t,n){return e.h===2&&(Cn(t,n,(e=fp(e))===""?void 0:e),!0)}),r2,gp),_e=An((function(e,t,n){return e.h===2&&(Cn(t,n,fp(e)),!0)}),r2,gp),sn=(function(e,t,n=mp){return new Zo(e,t,n)})((function(e,t,n,i,r){return e.h===2&&(i=Vr(void 0,i,!0),jo(t,0|t[Wt],n,!0).push(i),ol(e,i,r),!0)}),(function(e,t,n,i,r){if(Array.isArray(t))for(let s=0;s<t.length;s++)s2(e,t[s],n,i,r)})),Se=Zc((function(e,t,n,i,r,s){return e.h===2&&(Dv(t,0|t[Wt],s,n),ol(e,t=ap(t,i,n),r),!0)}),s2),l2=An((function(e,t,n){return e.h===2&&(Cn(t,n,Vv(e)),!0)}),o2,Yv),E4=Qo((function(e,t,n){return(e.h===0||e.h===2)&&(t=jo(t,0|t[Wt],n,!1,!1),e.h==2?$c(e,br,t):t.push(br(e.g)),!0)}),(function(e,t,n){if((t=Jo(Ev,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(Kn(i,r,0),Ko(i.g,s))}}),Wv),T4=An((function(e,t,n){return e.h===0&&(Cn(t,n,(e=br(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=Ev(t))!=null&&t!=null&&(Kn(e,n,0),Ko(e.g,t))}),Wv),vi=An((function(e,t,n){return e.h===0&&(Cn(t,n,Hr(e.g)),!0)}),(function(e,t,n){(t=qo(t))!=null&&(t=parseInt(t,10),Kn(e,n,0),jc(e.g,t))}),qv);class A4{constructor(t,n){this.h=t,this.g=n,this.l=ue,this.m=Yt,this.defaultValue=void 0}}function Pi(e,t){return new A4(e,t)}function Kr(e,t){return(n,i)=>{if(jl.length){const s=jl.pop();s.o(i),mu(s.g,n,i),n=s}else n=new class{constructor(s,o){if(Q0.length){const a=Q0.pop();mu(a,s,o),s=a}else s=new class{constructor(a,l){this.h=null,this.m=!1,this.g=this.l=this.j=0,mu(this,a,l)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ba=!1}}(s,o);this.g=s,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({fa:s=!1}={}){this.fa=s}}(n,i);try{const s=new e,o=s.u;Sp(t)(o,n);var r=s}finally{n.g.clear(),n.m=-1,n.h=-1,jl.length<100&&jl.push(n)}return r}}function nh(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};t2(this.u,t,Cs(Jc,Qc,th,e)),Do(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,r=i.length;let s=0;for(let o=0;o<r;o++){const a=i[o];n.set(a,s),s+=a.length}return t.l=[n],n}}var sg=class extends Ft{constructor(e){super(e)}},og=[0,Or,An((function(e,t,n){return e.h===2&&(Cn(t,n,(e=Vv(e))===Es()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Ft){const i=t.Ra;return void(i&&(t=i(t),t!=null&&Kc(e,n,cp(t).buffer)))}if(Array.isArray(t))return}o2(e,t,n)}),Yv)];let vu,ag=globalThis.trustedTypes;function lg(e){vu===void 0&&(vu=(function(){let n=null;if(!ag)return n;try{const i=r=>r;n=ag.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})());var t=vu;return new class{constructor(n){this.g=n}toString(){return this.g+""}}(t?t.createScriptURL(e):e)}function C4(e,...t){if(t.length===0)return lg(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return lg(n)}var c2=[0,$e,vi,Ne,-1,eh,vi,-1],R4=class extends Ft{constructor(e){super(e)}},h2=[0,Ne,_e,Ne,vi,-1,Qo((function(e,t,n){return(e.h===0||e.h===2)&&(t=jo(t,0|t[Wt],n,!1,!1),e.h==2?$c(e,m4,t):t.push(Hr(e.g)),!0)}),(function(e,t,n){if((t=Jo(qo,t))!=null&&t.length){n=dp(e,n);for(let i=0;i<t.length;i++)jc(e.g,t[i]);pp(e,n)}}),qv),_e,-1,[0,Ne,-1],vi,Ne,-1],u2=[0,_e,-2],cg=class extends Ft{constructor(e){super(e)}},f2=[0],d2=[0,$e,Ne,1,Ne,-3],qn=class extends Ft{constructor(e){super(e,2)}},rn={};rn[336783863]=[0,_e,Ne,-1,$e,[0,[1,2,3,4,5,6,7,8],Se,f2,Se,h2,Se,u2,Se,d2,Se,c2,Se,[0,_e,-2],Se,[0,_e,vi],Se,[0,vi,_e]],[0,_e],Ne,[0,[1,3],[2,4],Se,[0,eh],-1,Se,[0,gn],-1,sn,[0,_e,-1]],_e];var hg=[0,gu,-1,go,-3,gu,eh,Or,ao,gu,-1,go,ao,go,-2,Or];function Zn(e,t){Rf(e,2,$o(t),"")}function Pe(e,t){qc(e,3,t)}function ce(e,t){qc(e,4,t)}var Tn=class extends Ft{constructor(e){super(e,500)}o(e){return Yt(this,0,7,e)}},La=[-1,{}],ug=[0,_e,1,La],fg=[0,_e,gn,La];function Jn(e,t){wc(e,1,Tn,t)}function De(e,t){qc(e,10,t)}function pe(e,t){qc(e,15,t)}var Nn=class extends Ft{constructor(e){super(e,500)}o(e){return Yt(this,0,1001,e)}},p2=[-500,sn,[-500,Or,-1,gn,-3,[-2,rn,Ne],sn,og,ao,-1,ug,fg,sn,[0,Or,go],Or,hg,ao,gn,987,gn],4,sn,[-500,_e,-1,[-1,{}],998,_e],sn,[-500,_e,gn,-1,[-2,{},Ne],997,gn,-1],ao,sn,[-500,_e,gn,La,998,gn],gn,ao,ug,fg,sn,[0,Or,-1,La],gn,-2,hg,Or,-1,go,[0,go,T4],978,La,sn,og];Nn.prototype.g=nh(p2);var P4=Kr(Nn,p2),L4=class extends Ft{constructor(e){super(e)}},m2=class extends Ft{constructor(e){super(e)}g(){return Sr(this,L4,1)}},g2=[0,sn,[0,$e,nn,_e,-1]],ih=Kr(m2,g2),I4=class extends Ft{constructor(e){super(e)}},D4=class extends Ft{constructor(e){super(e)}},_u=class extends Ft{constructor(e){super(e)}h(){return ue(this,I4,2)}g(){return Sr(this,D4,5)}},v2=Kr(class extends Ft{constructor(e){super(e)}},[0,gn,eh,bp,[0,vi,[0,$e,-3],[0,nn,-3],[0,$e,-1,[0,sn,[0,$e,-2]]],sn,[0,nn,-1,_e,nn]],_e,-1,Wr,sn,[0,$e,nn],gn,Wr]),_2=class extends Ft{constructor(e){super(e)}},vo=Kr(class extends Ft{constructor(e){super(e)}},[0,sn,[0,nn,-4]]),x2=class extends Ft{constructor(e){super(e)}},al=Kr(class extends Ft{constructor(e){super(e)}},[0,sn,[0,nn,-4]]),U4=class extends Ft{constructor(e){super(e)}},N4=[0,$e,-1,bp,vi],y2=class extends Ft{constructor(e){super(e)}};y2.prototype.g=nh([0,nn,-4,Wr]);var F4=class extends Ft{constructor(e){super(e)}},O4=Kr(class extends Ft{constructor(e){super(e)}},[0,sn,[0,1,$e,_e,g2],Wr]),dg=class extends Ft{constructor(e){super(e)}},B4=class extends Ft{constructor(e){super(e)}oa(){const e=Lv(this);return e??Es()}},k4=class extends Ft{constructor(e){super(e)}},M2=[1,2],z4=Kr(class extends Ft{constructor(e){super(e)}},[0,sn,[0,M2,Se,[0,bp],Se,[0,l2],$e,_e],Wr]),wp=class extends Ft{constructor(e){super(e)}},S2=[0,_e,$e,nn,gn,-1],pg=class extends Ft{constructor(e){super(e)}},V4=[0,Ne,-1],mg=class extends Ft{constructor(e){super(e)}},ac=[1,2,3,4,5],Ac=class extends Ft{constructor(e){super(e)}g(){return Lv(this)!=null}h(){return gi(this,2)!=null}},Oe=class extends Ft{constructor(e){super(e)}g(){return wv(Io(this,2))??!1}},b2=[0,l2,_e,[0,$e,Wr,-1],[0,w4,Wr]],Je=[0,b2,Ne,[0,ac,Se,d2,Se,h2,Se,c2,Se,f2,Se,u2],vi],rh=class extends Ft{constructor(e){super(e)}},Ep=[0,Je,nn,-1,$e],G4=Pi(502141897,rh);rn[502141897]=Ep;var H4=Kr(class extends Ft{constructor(e){super(e)}},[0,[0,vi,-1,b4,E4],N4]),w2=class extends Ft{constructor(e){super(e)}},E2=class extends Ft{constructor(e){super(e)}},Tp=[0,Je,nn,[0,Je],Ne],T2=[0,Je,Ep,Tp,nn,[0,[0,b2]]],W4=Pi(508968150,E2);rn[508968150]=T2,rn[508968149]=Tp;var A2=class extends Ft{constructor(e){super(e)}},X4=Pi(513916220,A2);rn[513916220]=[0,Je,T2,$e];var to=class extends Ft{constructor(e){super(e)}h(){return ue(this,wp,2)}g(){Re(this,2)}},C2=[0,Je,S2];rn[478825465]=C2;var Y4=class extends Ft{constructor(e){super(e)}},R2=class extends Ft{constructor(e){super(e)}},Ap=class extends Ft{constructor(e){super(e)}},Cp=class extends Ft{constructor(e){super(e)}},P2=class extends Ft{constructor(e){super(e)}},gg=[0,Je,[0,Je],C2,-1],L2=[0,Je,nn,$e],Rp=[0,Je,nn],I2=[0,Je,L2,Rp,nn],q4=Pi(479097054,P2);rn[479097054]=[0,Je,I2,gg],rn[463370452]=gg,rn[464864288]=L2;var $4=Pi(462713202,Cp);rn[462713202]=I2,rn[474472470]=Rp;var j4=class extends Ft{constructor(e){super(e)}},D2=class extends Ft{constructor(e){super(e)}},U2=class extends Ft{constructor(e){super(e)}},N2=class extends Ft{constructor(e){super(e)}},Pp=[0,Je,nn,-1,$e],Uf=[0,Je,nn,Ne];N2.prototype.g=nh([0,Je,Rp,[0,Je],Ep,Tp,Pp,Uf]);var F2=class extends Ft{constructor(e){super(e)}},K4=Pi(456383383,F2);rn[456383383]=[0,Je,S2];var O2=class extends Ft{constructor(e){super(e)}},Z4=Pi(476348187,O2);rn[476348187]=[0,Je,V4];var B2=class extends Ft{constructor(e){super(e)}},vg=class extends Ft{constructor(e){super(e)}},k2=[0,vi,-1],J4=Pi(458105876,class extends Ft{constructor(e){super(e)}g(){var e=this.u;const t=0|e[Wt],n=2&t;return e=(function(i,r,s){var o=vg;const a=2&r;let l=!1;if(s==null){if(a)return J0();s=[]}else if(s.constructor===mi){if((2&s.L)==0||a)return s;s=s.X()}else Array.isArray(s)?l=!!(2&(0|s[Wt])):s=[];if(a){if(!s.length)return J0();l||(l=!0,Yo(s))}else l&&(l=!1,s=Iv(s));return l||(64&(0|s[Wt])?s[Wt]&=-33:32&r&&kc(s,32)),He(i,r,2,o=new mi(s,o,o4,void 0)),o})(e,t,wr(e,t,2)),!n&&vg&&(e.ra=!0),e}});rn[458105876]=[0,k2,S4,[!0,Wr,[0,_e,-1,gn]]];var Lp=class extends Ft{constructor(e){super(e)}},z2=Pi(458105758,Lp);rn[458105758]=[0,Je,_e,k2];var V2=class extends Ft{constructor(e){super(e)}},Q4=Pi(443442058,V2);rn[443442058]=[0,Je,_e,$e,nn,gn,-1,Ne,nn],rn[514774813]=Pp;var G2=class extends Ft{constructor(e){super(e)}},tA=Pi(516587230,G2);function Nf(e,t){return t=t?t.clone():new wp,e.displayNamesLocale!==void 0?Re(t,1,$o(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Re(t,1),e.maxResults!==void 0?$i(t,2,e.maxResults):"maxResults"in e&&Re(t,2),e.scoreThreshold!==void 0?zt(t,3,e.scoreThreshold):"scoreThreshold"in e&&Re(t,3),e.categoryAllowlist!==void 0?Ec(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Re(t,4),e.categoryDenylist!==void 0?Ec(t,5,e.categoryDenylist):"categoryDenylist"in e&&Re(t,5),t}function Ip(e,t=-1,n=""){return{categories:e.map((i=>({index:di(i,1)??0??-1,score:Ke(i,2)??0,categoryName:gi(i,3)??""??"",displayName:gi(i,4)??""??""}))),headIndex:t,headName:n}}function H2(e){var t=ms(e,3,jr,ps()),n=ms(e,2,qo,ps()),i=ms(e,1,Lo,ps()),r=ms(e,9,Lo,ps());const s={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)s.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:r[o]??""});if((t=ue(e,_u,4)?.h())&&(s.boundingBox={originX:di(t,1)??0,originY:di(t,2)??0,width:di(t,3)??0,height:di(t,4)??0,angle:0}),ue(e,_u,4)?.g().length)for(const o of ue(e,_u,4).g())s.keypoints.push({x:sc(o,1)??0,y:sc(o,2)??0,score:sc(o,4)??0,label:gi(o,3)??""});return s}function sh(e){const t=[];for(const n of Sr(e,x2,1))t.push({x:Ke(n,1)??0,y:Ke(n,2)??0,z:Ke(n,3)??0,visibility:Ke(n,4)??0});return t}function Ia(e){const t=[];for(const n of Sr(e,_2,1))t.push({x:Ke(n,1)??0,y:Ke(n,2)??0,z:Ke(n,3)??0,visibility:Ke(n,4)??0});return t}function _g(e){return Array.from(e,(t=>t>127?t-256:t))}function xg(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,r=0;for(let s=0;s<e.length;s++)n+=e[s]*t[s],i+=e[s]*e[s],r+=t[s]*t[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}let Kl;rn[516587230]=[0,Je,Pp,Uf,nn],rn[518928384]=Uf;const eA=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function W2(){if(Kl===void 0)try{await WebAssembly.instantiate(eA),Kl=!0}catch{Kl=!1}return Kl}async function _a(e,t=C4``){const n=await W2()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var ls=class{};function X2(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function yg(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(r=>{i(r)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function Y2(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Gt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Mg(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,r]=Y2(t);return!e.l||i===e.i.canvas.width&&r===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=r),[i,r]}function Sg(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let r=0;r<t.length;r++)i[r]=e.i.stringToNewUTF8(t[r]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const r of i)e.i._free(r);e.i._free(t)}function Ui(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Ir(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(r,s,o)=>{s?(n(i,o),i=[]):i.push(r)}}ls.forVisionTasks=function(e){return _a("vision",e)},ls.forTextTasks=function(e){return _a("text",e)},ls.forGenAiExperimentalTasks=function(e){return _a("genai_experimental",e)},ls.forGenAiTasks=function(e){return _a("genai",e)},ls.forAudioTasks=function(e){return _a("audio",e)},ls.isSimdSupported=function(){return W2()};async function nA(e,t,n,i){return e=await(async(r,s,o,a,l)=>{if(s&&await yg(s),!self.ModuleFactory||o&&(await yg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((s=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new r(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r}),await e.o(i),e}function xu(e,t){const n=ue(e.baseOptions,Ac,1)||new Ac;typeof t=="string"?(Re(n,2,$o(t)),Re(n,1)):t instanceof Uint8Array&&(Re(n,1,Xd(t,!1)),Re(n,2)),Yt(e.baseOptions,0,1,n)}function bg(e){try{const t=e.G.length;if(t===1)throw Error(e.G[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.G.map((n=>n.message)).join(", "))}finally{e.G=[]}}function Rt(e,t){e.B=Math.max(e.B,t)}function oh(e,t){e.A=new Tn,Zn(e.A,"PassThroughCalculator"),Pe(e.A,"free_memory"),ce(e.A,"free_memory_unused_out"),De(t,"free_memory"),Jn(t,e.A)}function Uo(e,t){Pe(e.A,t),ce(e.A,t+"_unused_out")}function ah(e){e.g.addBoolToStream(!0,"free_memory",e.B)}var lc=class{constructor(e){this.g=e,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){const n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ue(this.baseOptions,Ac,1)?.g()||ue(this.baseOptions,Ac,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,r){let s=ue(i.baseOptions,mg,3);if(!s){var o=s=new mg,a=new cg;Pa(o,4,ac,a)}"delegate"in r&&(r.delegate==="GPU"?(r=s,o=new R4,Pa(r,2,ac,o)):(r=s,o=new cg,Pa(r,4,ac,o))),Yt(i.baseOptions,0,3,s)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),xu(this,"/model.dat"),this.m(),this.I()}));if(n.modelAssetBuffer instanceof Uint8Array)xu(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){const r=[];for(var s=0;;){const{done:o,value:a}=await i.read();if(o)break;r.push(a),s+=a.length}if(r.length===0)return new Uint8Array(0);if(r.length===1)return r[0];i=new Uint8Array(s),s=0;for(const o of r)i.set(o,s),s+=o.length;return i})(n.modelAssetBuffer).then((i=>{xu(this,i),this.m(),this.I()}))}return this.m(),this.I(),Promise.resolve()}I(){}da(){let e;if(this.g.da((t=>{e=P4(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.G.push(Error(i))})),this.g.La(),this.g.setGraph(e,t),this.A=void 0,bg(this)}finishProcessing(){this.g.finishProcessing(),bg(this)}close(){this.A=void 0,this.g.closeGraph()}};function xr(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}lc.prototype.close=lc.prototype.close,(function(e,t){e=e.split(".");var n,i=ws;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",lc);class iA{constructor(t,n,i,r){this.g=t,this.h=n,this.m=i,this.l=r}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function wg(e,t,n){const i=e.g;if(n=xr(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Eg(e,t){const n=e.g,i=xr(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const r=xr(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const s=xr(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.I),n.vertexAttribPointer(e.I,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new iA(n,i,r,s)}function Dp(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Up(e,t,n,i){return Dp(e,t),e.h||(e.m(),e.C()),n?(e.s||(e.s=Eg(e,!0)),n=e.s):(e.v||(e.v=Eg(e,!1)),n=e.v),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function lh(e,t,n){return Dp(e,t),e=xr(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function ch(e,t,n){Dp(e,t),e.A||(e.A=xr(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Np(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Fp=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=xr(e.createProgram(),"Failed to create WebGL program"),this.aa=wg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.Z=wg(this,this.G(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.I=e.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.aa),e.deleteShader(this.Z)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}};function lr(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Ff(e){var t=lr(e,1);if(!t){if(t=lr(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=No(e);var n=Op(e);if(ch(n,i,q2(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<t.length;++r,s+=4)t[r]=n[s]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function q2(e){let t=lr(e,2);if(!t){const n=No(e);t=j2(e);const i=Ff(e),r=$2(e);n.texImage2D(n.TEXTURE_2D,0,r,e.width,e.height,0,n.RED,n.FLOAT,i),Of(e)}return t}function No(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=xr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function $2(e){if(e=No(e),!Zl)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Zl=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Zl=e.R16F}return Zl}function Op(e){return e.l||(e.l=new Fp),e.l}function j2(e){const t=No(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=lr(e,2);return n||(n=lh(Op(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Of(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Zl,cn=class{constructor(e,t,n,i,r,s,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=r,this.width=s,this.height=o,this.j&&--Tg===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!lr(this,0)}ja(){return!!lr(this,1)}P(){return!!lr(this,2)}ia(){return(t=lr(e=this,0))||(t=Ff(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ha(){return Ff(this)}M(){return q2(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=No(this),r=Op(this);i.activeTexture(i.TEXTURE1),n=lh(r,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const s=$2(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ch(r,i,n),Up(r,i,!1,(()=>{j2(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Of(this)})),Np(r),Of(this)}}e.push(n)}return new cn(e,this.m,this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&No(this).deleteTexture(lr(this,2)),Tg=-1}};cn.prototype.close=cn.prototype.close,cn.prototype.clone=cn.prototype.clone,cn.prototype.getAsWebGLTexture=cn.prototype.M,cn.prototype.getAsFloat32Array=cn.prototype.ha,cn.prototype.getAsUint8Array=cn.prototype.ia,cn.prototype.hasWebGLTexture=cn.prototype.P,cn.prototype.hasFloat32Array=cn.prototype.ja,cn.prototype.hasUint8Array=cn.prototype.Fa;var Tg=250;function Bi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function K2(e){var t=Bi(e,0);if(!t){t=Fo(e);const n=hh(e),i=new Uint8Array(e.width*e.height*4);ch(n,t,cc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Np(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function cc(e){let t=Bi(e,2);if(!t){const n=Fo(e);t=hc(e);const i=Bi(e,1)||K2(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Ea(e)}return t}function Fo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=xr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function hh(e){return e.l||(e.l=new Fp),e.l}function hc(e){const t=Fo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Bi(e,2);return n||(n=lh(hh(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Ea(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Ag(e){const t=Fo(e);return Up(hh(e),t,!0,(()=>(function(n,i){const r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();const s=r.width,o=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}var hn=class{constructor(e,t,n,i,r,s,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=r,this.width=s,this.height=o,(this.j||this.m)&&--Cg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Bi(this,0)}ka(){return!!Bi(this,1)}P(){return!!Bi(this,2)}Ca(){return K2(this)}Ba(){var e=Bi(this,1);return e||(cc(this),hc(this),e=Ag(this),Ea(this),this.g.push(e),this.j=!0),e}M(){return cc(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){const i=Fo(this),r=hh(this);i.activeTexture(i.TEXTURE1),n=lh(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ch(r,i,n),Up(r,i,!1,(()=>{hc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ea(this)})),Np(r),Ea(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);cc(this),hc(this),n=Ag(this),Ea(this)}e.push(n)}return new hn(e,this.ka(),this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Bi(this,1).close(),this.m&&Fo(this).deleteTexture(Bi(this,2)),Cg=-1}};hn.prototype.close=hn.prototype.close,hn.prototype.clone=hn.prototype.clone,hn.prototype.getAsWebGLTexture=hn.prototype.M,hn.prototype.getAsImageBitmap=hn.prototype.Ba,hn.prototype.getAsImageData=hn.prototype.Ca,hn.prototype.hasWebGLTexture=hn.prototype.P,hn.prototype.hasImageBitmap=hn.prototype.ka,hn.prototype.hasImageData=hn.prototype.Ea;var Cg=250;function Li(...e){return e.map((([t,n])=>({start:t,end:n})))}const rA=(function(e){return class extends e{La(){this.i._registerModelResourcesGraphService()}}})((Rg=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:X2()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,r){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Gt(this,i||"input_audio",(s=>{Gt(this,r=r||"audio_header",(o=>{this.i._configureAudio(s,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}da(e){Ui(this,"__graph_config__",(t=>{e(t)})),Gt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,r){const s=4*e.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(e,this.g/4),Gt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,r)}))}addGpuBufferToStream(e,t,n){Gt(this,t,(i=>{const[r,s]=Mg(this,e,i);this.i._addBoundTextureToStream(i,r,s,n)}))}addBoolToStream(e,t,n){Gt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Gt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Gt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Gt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Gt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Gt(this,t,(i=>{Gt(this,e,(r=>{this.i._addStringToInputStream(r,i,n)}))}))}addStringRecordToStream(e,t,n){Gt(this,t,(i=>{Sg(this,Object.keys(e),(r=>{Sg(this,Object.values(e),(s=>{this.i._addFlatHashMapToInputStream(r,s,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Gt(this,n,(r=>{Gt(this,t,(s=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,s,r,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Gt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Gt(this,t,(i=>{const r=this.i._allocateBoolVector(e.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(r,s);this.i._addBoolVectorToInputStream(r,i,n)}))}addDoubleVectorToStream(e,t,n){Gt(this,t,(i=>{const r=this.i._allocateDoubleVector(e.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(r,s);this.i._addDoubleVectorToInputStream(r,i,n)}))}addFloatVectorToStream(e,t,n){Gt(this,t,(i=>{const r=this.i._allocateFloatVector(e.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(r,s);this.i._addFloatVectorToInputStream(r,i,n)}))}addIntVectorToStream(e,t,n){Gt(this,t,(i=>{const r=this.i._allocateIntVector(e.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(r,s);this.i._addIntVectorToInputStream(r,i,n)}))}addUintVectorToStream(e,t,n){Gt(this,t,(i=>{const r=this.i._allocateUintVector(e.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(r,s);this.i._addUintVectorToInputStream(r,i,n)}))}addStringVectorToStream(e,t,n){Gt(this,t,(i=>{const r=this.i._allocateStringVector(e.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Gt(this,s,(o=>{this.i._addStringVectorEntry(r,o)}));this.i._addStringVectorToInputStream(r,i,n)}))}addBoolToInputSidePacket(e,t){Gt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Gt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Gt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Gt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Gt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Gt(this,t,(n=>{Gt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Gt(this,n,(i=>{Gt(this,t,(r=>{const s=this.i._malloc(e.length);this.i.HEAPU8.set(e,s),this.i._addProtoToInputSidePacket(s,e.length,r,i),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(e,t){Gt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(i,r);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Gt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(i,r);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Gt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(i,r);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Gt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(i,r);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Gt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(i,r);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Gt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Gt(this,r,(s=>{this.i._addStringVectorEntry(i,s)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Ui(this,e,t),Gt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Ir(this,e,t),Gt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Ui(this,e,t),Gt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Ir(this,e,t),Gt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Ui(this,e,t),Gt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Ir(this,e,t),Gt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Ui(this,e,t),Gt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Ir(this,e,t),Gt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Ui(this,e,t),Gt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Ir(this,e,t),Gt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Ui(this,e,t),Gt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Ir(this,e,t),Gt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Ui(this,e,t),Gt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Ir(this,e,t),Gt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ui(this,e,((i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,r)})),Gt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Rg{get ea(){return this.i}qa(e,t,n){Gt(this,t,(i=>{const[r,s]=Mg(this,e,i);this.ea._addBoundTextureAsImageToStream(i,r,s,n)}))}U(e,t){Ui(this,e,t),Gt(this,e,(n=>{this.ea._attachImageListener(n)}))}ca(e,t){Ir(this,e,t),Gt(this,e,(n=>{this.ea._attachImageVectorListener(n)}))}}));var Rg,_i=class extends rA{};async function ae(e,t,n){return(async function(i,r,s,o){return nA(i,r,s,o)})(e,n.canvas??(X2()?void 0:document.createElement("canvas")),t,n)}function Z2(e,t,n,i){if(e.T){const s=new y2;if(n?.regionOfInterest){if(!e.pa)throw Error("This task doesn't support region-of-interest.");var r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");zt(s,1,(r.left+r.right)/2),zt(s,2,(r.top+r.bottom)/2),zt(s,4,r.right-r.left),zt(s,3,r.bottom-r.top)}else zt(s,1,.5),zt(s,2,.5),zt(s,4,1),zt(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(zt(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[o,a]=Y2(t);n=Ke(s,3)*a/o,r=Ke(s,4)*o/a,zt(s,4,n),zt(s,3,r)}}e.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",e.T,i)}e.g.qa(t,e.aa,i??performance.now()),e.finishProcessing()}function xi(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Z2(e,t,n,e.B+1)}function Zi(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Z2(e,t,n,i)}function Oo(e,t,n,i){var r=t.data;const s=t.width,o=s*(t=t.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==o)throw Error("Unsupported channel count: "+r.length/o);return e=new cn([r],n,!1,e.g.i.canvas,e.O,s,t),i?e.clone():e}var Un=class extends lc{constructor(e,t,n,i){super(e),this.g=e,this.aa=t,this.T=n,this.pa=i,this.O=new Fp}l(e,t=!0){if("runningMode"in e&&ja(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.O.close(),super.close()}};Un.prototype.close=Un.prototype.close;var ri=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Yt(e=this.h=new rh,0,1,t=new Oe),zt(this.h,2,.5),zt(this.h,3,.3)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&zt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&zt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}D(e,t){return this.j={detections:[]},xi(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Zi(this,e,n,t),this.j}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect_in"),pe(e,"detections");const t=new qn;Ci(t,G4,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect_in"),ce(n,"DETECTIONS:detections"),n.o(t),Jn(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=v2(s),this.j.detections.push(H2(i));Rt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ri.prototype.detectForVideo=ri.prototype.F,ri.prototype.detect=ri.prototype.D,ri.prototype.setOptions=ri.prototype.o,ri.createFromModelPath=async function(e,t){return ae(ri,e,{baseOptions:{modelAssetPath:t}})},ri.createFromModelBuffer=function(e,t){return ae(ri,e,{baseOptions:{modelAssetBuffer:t}})},ri.createFromOptions=function(e,t){return ae(ri,e,t)};var Bp=Li([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),kp=Li([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),zp=Li([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),J2=Li([474,475],[475,476],[476,477],[477,474]),Vp=Li([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Gp=Li([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Q2=Li([469,470],[470,471],[471,472],[472,469]),Hp=Li([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),t_=[...Bp,...kp,...zp,...Vp,...Gp,...Hp],e_=Li([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Pg(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Xe=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Yt(e=this.h=new E2,0,1,t=new Oe),this.v=new w2,Yt(this.h,0,3,this.v),this.s=new rh,Yt(this.h,0,2,this.s),$i(this.s,4,1),zt(this.s,2,.5),zt(this.v,2,.5),zt(this.h,4,.5)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return"numFaces"in e&&$i(this.s,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&zt(this.s,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&zt(this.v,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}D(e,t){return Pg(this),xi(this,e,t),this.j}F(e,t,n){return Pg(this),Zi(this,e,n,t),this.j}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"face_landmarks");const t=new qn;Ci(t,W4,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Jn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,r)=>{for(const s of i)i=al(s),this.j.faceLandmarks.push(sh(i));Rt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Rt(this,i)})),this.outputFaceBlendshapes&&(pe(e,"blendshapes"),ce(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,r)=>{if(this.outputFaceBlendshapes)for(const s of i)i=ih(s),this.j.faceBlendshapes.push(Ip(i.g()??[]));Rt(this,r)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Rt(this,i)}))),this.outputFacialTransformationMatrixes&&(pe(e,"face_geometry"),ce(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,r)=>{if(this.outputFacialTransformationMatrixes)for(const s of i)(i=ue(H4(s),U4,2))&&this.j.facialTransformationMatrixes.push({rows:di(i,1)??0??0,columns:di(i,2)??0??0,data:ms(i,3,jr,ps()).slice()??[]});Rt(this,r)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Xe.prototype.detectForVideo=Xe.prototype.F,Xe.prototype.detect=Xe.prototype.D,Xe.prototype.setOptions=Xe.prototype.o,Xe.createFromModelPath=function(e,t){return ae(Xe,e,{baseOptions:{modelAssetPath:t}})},Xe.createFromModelBuffer=function(e,t){return ae(Xe,e,{baseOptions:{modelAssetBuffer:t}})},Xe.createFromOptions=function(e,t){return ae(Xe,e,t)},Xe.FACE_LANDMARKS_LIPS=Bp,Xe.FACE_LANDMARKS_LEFT_EYE=kp,Xe.FACE_LANDMARKS_LEFT_EYEBROW=zp,Xe.FACE_LANDMARKS_LEFT_IRIS=J2,Xe.FACE_LANDMARKS_RIGHT_EYE=Vp,Xe.FACE_LANDMARKS_RIGHT_EYEBROW=Gp,Xe.FACE_LANDMARKS_RIGHT_IRIS=Q2,Xe.FACE_LANDMARKS_FACE_OVAL=Hp,Xe.FACE_LANDMARKS_CONTOURS=t_,Xe.FACE_LANDMARKS_TESSELATION=e_;var Ni=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect",!0),Yt(e=this.j=new A2,0,1,t=new Oe)}get baseOptions(){return ue(this.j,Oe,1)}set baseOptions(e){Yt(this.j,0,1,e)}o(e){return super.l(e)}Oa(e,t,n){const i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,xi(this,e,i??{}),!this.h)return this.s}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"stylized_image");const t=new qn;Ci(t,X4,this.j);const n=new Tn;Zn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Jn(e,n),this.g.U("stylized_image",((i,r)=>{var s=!this.h,o=i.data,a=i.width;const l=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*l){const c=new Uint8ClampedArray(4*l);for(let h=0;h<l;++h)c[4*h]=o[3*h],c[4*h+1]=o[3*h+1],c[4*h+2]=o[3*h+2],c[4*h+3]=255;o=new ImageData(c,a,i)}else{if(o.length!==4*l)throw Error("Unsupported channel count: "+o.length/l);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new hn([o],!1,!1,this.g.i.canvas,this.O,a,i),this.s=s=s?a.clone():a,this.h&&this.h(s),Rt(this,r)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ni.prototype.stylize=Ni.prototype.Oa,Ni.prototype.setOptions=Ni.prototype.o,Ni.createFromModelPath=function(e,t){return ae(Ni,e,{baseOptions:{modelAssetPath:t}})},Ni.createFromModelBuffer=function(e,t){return ae(Ni,e,{baseOptions:{modelAssetBuffer:t}})},Ni.createFromOptions=function(e,t){return ae(Ni,e,t)};var Wp=Li([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Lg(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Ig(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Dg(e,t=!0){const n=[];for(const r of e){var i=ih(r);e=[];for(const s of i.g())i=t&&di(s,1)!=null?di(s,1)??0:-1,e.push({score:Ke(s,2)??0,index:i,categoryName:gi(s,3)??""??"",displayName:gi(s,4)??""??""});n.push(e)}return n}var zn=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yt(e=this.j=new P2,0,1,t=new Oe),this.s=new Cp,Yt(this.j,0,2,this.s),this.C=new Ap,Yt(this.s,0,3,this.C),this.v=new R2,Yt(this.s,0,2,this.v),this.h=new Y4,Yt(this.j,0,3,this.h),zt(this.v,2,.5),zt(this.s,4,.5),zt(this.C,2,.5)}get baseOptions(){return ue(this.j,Oe,1)}set baseOptions(e){Yt(this.j,0,1,e)}o(e){if($i(this.v,3,e.numHands??1),"minHandDetectionConfidence"in e&&zt(this.v,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.s,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&zt(this.C,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new to,n=t,i=Nf(e.cannedGesturesClassifierOptions,ue(this.h,to,3)?.h());Yt(n,0,2,i),Yt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&ue(this.h,to,3)?.g();return e.customGesturesClassifierOptions?(Yt(n=t=new to,0,2,i=Nf(e.customGesturesClassifierOptions,ue(this.h,to,4)?.h())),Yt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&ue(this.h,to,4)?.g(),this.l(e)}Ja(e,t){return Lg(this),xi(this,e,t),Ig(this)}Ka(e,t,n){return Lg(this),Zi(this,e,n,t),Ig(this)}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"hand_gestures"),pe(e,"hand_landmarks"),pe(e,"world_hand_landmarks"),pe(e,"handedness");const t=new qn;Ci(t,q4,this.j);const n=new Tn;Zn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"HAND_GESTURES:hand_gestures"),ce(n,"LANDMARKS:hand_landmarks"),ce(n,"WORLD_LANDMARKS:world_hand_landmarks"),ce(n,"HANDEDNESS:handedness"),n.o(t),Jn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i){i=al(s);const o=[];for(const a of Sr(i,x2,1))o.push({x:Ke(a,1)??0,y:Ke(a,2)??0,z:Ke(a,3)??0,visibility:Ke(a,4)??0});this.landmarks.push(o)}Rt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i){i=vo(s);const o=[];for(const a of Sr(i,_2,1))o.push({x:Ke(a,1)??0,y:Ke(a,2)??0,z:Ke(a,3)??0,visibility:Ke(a,4)??0});this.worldLandmarks.push(o)}Rt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,r)=>{this.gestures.push(...Dg(i,!1)),Rt(this,r)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{this.handedness.push(...Dg(i)),Rt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Ug(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}zn.prototype.recognizeForVideo=zn.prototype.Ka,zn.prototype.recognize=zn.prototype.Ja,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return ae(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return ae(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return ae(zn,e,t)},zn.HAND_CONNECTIONS=Wp;var Ln=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yt(e=this.h=new Cp,0,1,t=new Oe),this.s=new Ap,Yt(this.h,0,3,this.s),this.j=new R2,Yt(this.h,0,2,this.j),$i(this.j,3,1),zt(this.j,2,.5),zt(this.s,2,.5),zt(this.h,4,.5)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return"numHands"in e&&$i(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&zt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&zt(this.s,2,e.minHandPresenceConfidence??.5),this.l(e)}D(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],xi(this,e,t),Ug(this)}F(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Zi(this,e,n,t),Ug(this)}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"hand_landmarks"),pe(e,"world_hand_landmarks"),pe(e,"handedness");const t=new qn;Ci(t,$4,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"LANDMARKS:hand_landmarks"),ce(n,"WORLD_LANDMARKS:world_hand_landmarks"),ce(n,"HANDEDNESS:handedness"),n.o(t),Jn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i)i=al(s),this.landmarks.push(sh(i));Rt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i)i=vo(s),this.worldLandmarks.push(Ia(i));Rt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{var s=this.handedness,o=s.push;const a=[];for(const l of i){i=ih(l);const c=[];for(const h of i.g())c.push({score:Ke(h,2)??0,index:di(h,1)??0??-1,categoryName:gi(h,3)??""??"",displayName:gi(h,4)??""??""});a.push(c)}o.call(s,...a),Rt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ln.prototype.detectForVideo=Ln.prototype.F,Ln.prototype.detect=Ln.prototype.D,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(e,t){return ae(Ln,e,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(e,t){return ae(Ln,e,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(e,t){return ae(Ln,e,t)},Ln.HAND_CONNECTIONS=Wp;var n_=Li([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Ng(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Fg(e){try{if(!e.C)return e.h;e.C(e.h)}finally{ah(e)}}function Jl(e,t){e=al(e),t.push(sh(e))}var Ue=class extends Un{constructor(e,t){super(new _i(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Yt(e=this.j=new N2,0,1,t=new Oe),this.J=new Ap,Yt(this.j,0,2,this.J),this.Z=new j4,Yt(this.j,0,3,this.Z),this.s=new rh,Yt(this.j,0,4,this.s),this.H=new w2,Yt(this.j,0,5,this.H),this.v=new D2,Yt(this.j,0,6,this.v),this.K=new U2,Yt(this.j,0,7,this.K),zt(this.s,2,.5),zt(this.s,3,.3),zt(this.H,2,.5),zt(this.v,2,.5),zt(this.v,3,.3),zt(this.K,2,.5),zt(this.J,2,.5)}get baseOptions(){return ue(this.j,Oe,1)}set baseOptions(e){Yt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&zt(this.s,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&zt(this.s,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&zt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&zt(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&zt(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&zt(this.K,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&zt(this.J,2,e.minHandLandmarksConfidence??.5),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:n,Ng(this),xi(this,e,i),Fg(this)}F(e,t,n,i){const r=typeof n!="function"?n:{};return this.C=typeof n=="function"?n:i,Ng(this),Zi(this,e,r,t),Fg(this)}m(){var e=new Nn;De(e,"input_frames_image"),pe(e,"pose_landmarks"),pe(e,"pose_world_landmarks"),pe(e,"face_landmarks"),pe(e,"left_hand_landmarks"),pe(e,"left_hand_world_landmarks"),pe(e,"right_hand_landmarks"),pe(e,"right_hand_world_landmarks");const t=new qn,n=new sg;Rf(n,1,$o("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(r,s){if(s!=null)if(Array.isArray(s))Re(r,2,Rv(s));else{if(!(typeof s=="string"||s instanceof vr||il(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Rf(r,2,Xd(s,!1),Es())}})(n,this.j.g());const i=new Tn;Zn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),wc(i,8,sg,n),Pe(i,"IMAGE:input_frames_image"),ce(i,"POSE_LANDMARKS:pose_landmarks"),ce(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ce(i,"FACE_LANDMARKS:face_landmarks"),ce(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ce(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ce(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ce(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Jn(e,i),oh(this,e),this.g.attachProtoListener("pose_landmarks",((r,s)=>{Jl(r,this.h.poseLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("pose_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("pose_world_landmarks",((r,s)=>{var o=this.h.poseWorldLandmarks;r=vo(r),o.push(Ia(r)),Rt(this,s)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(r=>{Rt(this,r)})),this.outputPoseSegmentationMasks&&(ce(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Uo(this,"pose_segmentation_mask"),this.g.U("pose_segmentation_mask",((r,s)=>{this.h.poseSegmentationMasks=[Oo(this,r,!0,!this.C)],Rt(this,s)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(r=>{this.h.poseSegmentationMasks=[],Rt(this,r)}))),this.g.attachProtoListener("face_landmarks",((r,s)=>{Jl(r,this.h.faceLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{Rt(this,r)})),this.outputFaceBlendshapes&&(pe(e,"extra_blendshapes"),ce(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((r,s)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(r=ih(r),o.push(Ip(r.g()??[]))),Rt(this,s)})),this.g.attachEmptyPacketListener("extra_blendshapes",(r=>{Rt(this,r)}))),this.g.attachProtoListener("left_hand_landmarks",((r,s)=>{Jl(r,this.h.leftHandLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("left_hand_world_landmarks",((r,s)=>{var o=this.h.leftHandWorldLandmarks;r=vo(r),o.push(Ia(r)),Rt(this,s)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("right_hand_landmarks",((r,s)=>{Jl(r,this.h.rightHandLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("right_hand_world_landmarks",((r,s)=>{var o=this.h.rightHandWorldLandmarks;r=vo(r),o.push(Ia(r)),Rt(this,s)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(r=>{Rt(this,r)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ue.prototype.detectForVideo=Ue.prototype.F,Ue.prototype.detect=Ue.prototype.D,Ue.prototype.setOptions=Ue.prototype.o,Ue.createFromModelPath=function(e,t){return ae(Ue,e,{baseOptions:{modelAssetPath:t}})},Ue.createFromModelBuffer=function(e,t){return ae(Ue,e,{baseOptions:{modelAssetBuffer:t}})},Ue.createFromOptions=function(e,t){return ae(Ue,e,t)},Ue.HAND_CONNECTIONS=Wp,Ue.POSE_CONNECTIONS=n_,Ue.FACE_LANDMARKS_LIPS=Bp,Ue.FACE_LANDMARKS_LEFT_EYE=kp,Ue.FACE_LANDMARKS_LEFT_EYEBROW=zp,Ue.FACE_LANDMARKS_LEFT_IRIS=J2,Ue.FACE_LANDMARKS_RIGHT_EYE=Vp,Ue.FACE_LANDMARKS_RIGHT_EYEBROW=Gp,Ue.FACE_LANDMARKS_RIGHT_IRIS=Q2,Ue.FACE_LANDMARKS_FACE_OVAL=Hp,Ue.FACE_LANDMARKS_CONTOURS=t_,Ue.FACE_LANDMARKS_TESSELATION=e_;var si=class extends Un{constructor(e,t){super(new _i(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Yt(e=this.h=new F2,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return Yt(this.h,0,2,Nf(e,ue(this.h,wp,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},xi(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Zi(this,e,n,t),this.j}m(){var e=new Nn;De(e,"input_image"),De(e,"norm_rect"),pe(e,"classifications");const t=new qn;Ci(t,K4,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Pe(n,"IMAGE:input_image"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"CLASSIFICATIONS:classifications"),n.o(t),Jn(e,n),this.g.attachProtoListener("classifications",((i,r)=>{this.j=(function(s){const o={classifications:Sr(s,F4,1).map((a=>Ip(ue(a,m2,4)?.g()??[],di(a,2)??0,gi(a,3)??"")))};return bc(Io(s,2))!=null&&(o.timestampMs=bc(Io(s,2))??0),o})(O4(i)),Rt(this,r)})),this.g.attachEmptyPacketListener("classifications",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};si.prototype.classifyForVideo=si.prototype.ta,si.prototype.classify=si.prototype.sa,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=function(e,t){return ae(si,e,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(e,t){return ae(si,e,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(e,t){return ae(si,e,t)};var Vn=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect",!0),this.h=new O2,this.embeddings={embeddings:[]},Yt(e=this.h,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){var t=this.h,n=ue(this.h,pg,2);return n=n?n.clone():new pg,e.l2Normalize!==void 0?ja(n,1,e.l2Normalize):"l2Normalize"in e&&Re(n,1),e.quantize!==void 0?ja(n,2,e.quantize):"quantize"in e&&Re(n,2),Yt(t,0,2,n),this.l(e)}za(e,t){return xi(this,e,t),this.embeddings}Aa(e,t,n){return Zi(this,e,n,t),this.embeddings}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"embeddings_out");const t=new qn;Ci(t,Z4,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"EMBEDDINGS:embeddings_out"),n.o(t),Jn(e,n),this.g.attachProtoListener("embeddings_out",((i,r)=>{i=z4(i),this.embeddings=(function(s){return{embeddings:Sr(s,k4,1).map((o=>{const a={headIndex:di(o,3)??0??-1,headName:gi(o,4)??""??""};if(Uv(o,dg,pu(o,1))!==void 0)o=ms(o=ue(o,dg,pu(o,1)),1,jr,ps()),a.floatEmbedding=o.slice();else{const l=new Uint8Array(0);a.quantizedEmbedding=ue(o,B4,pu(o,2))?.oa()?.h()??l}return a})),timestampMs:bc(Io(s,2))??0}})(i),Rt(this,r)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Vn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=xg(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=xg(_g(e.quantizedEmbedding),_g(t.quantizedEmbedding))}return e},Vn.prototype.embedForVideo=Vn.prototype.Aa,Vn.prototype.embed=Vn.prototype.za,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(e,t){return ae(Vn,e,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(e,t){return ae(Vn,e,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(e,t){return ae(Vn,e,t)};var Bf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function Og(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Bg(e){try{const t=new Bf(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{ah(e)}}Bf.prototype.close=Bf.prototype.close;var Pn=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Lp,this.v=new B2,Yt(this.h,0,3,this.v),Yt(e=this.h,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Re(this.h,2,$o(e.displayNamesLocale)):"displayNamesLocale"in e&&Re(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}I(){(function(e){const t=Sr(e.da(),Tn,1).filter((n=>(gi(n,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.s=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ue(t[0],qn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.s[Number(i)]=gi(n,1)??""}))})(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Og(this),xi(this,e,i),Bg(this)}Ma(e,t,n,i){const r=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Og(this),Zi(this,e,r,t),Bg(this)}Da(){return this.s}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect");const t=new qn;Ci(t,z2,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),n.o(t),Jn(e,n),oh(this,e),this.outputConfidenceMasks&&(pe(e,"confidence_masks"),ce(n,"CONFIDENCE_MASKS:confidence_masks"),Uo(this,"confidence_masks"),this.g.ca("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>Oo(this,s,!0,!this.j))),Rt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(pe(e,"category_mask"),ce(n,"CATEGORY_MASK:category_mask"),Uo(this,"category_mask"),this.g.U("category_mask",((i,r)=>{this.categoryMask=Oo(this,i,!1,!this.j),Rt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),pe(e,"quality_scores"),ce(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Rt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Pn.prototype.getLabels=Pn.prototype.Da,Pn.prototype.segmentForVideo=Pn.prototype.Ma,Pn.prototype.segment=Pn.prototype.segment,Pn.prototype.setOptions=Pn.prototype.o,Pn.createFromModelPath=function(e,t){return ae(Pn,e,{baseOptions:{modelAssetPath:t}})},Pn.createFromModelBuffer=function(e,t){return ae(Pn,e,{baseOptions:{modelAssetBuffer:t}})},Pn.createFromOptions=function(e,t){return ae(Pn,e,t)};var kf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};kf.prototype.close=kf.prototype.close;var sA=class extends Ft{constructor(e){super(e)}},eo=[0,$e,-2],Cc=[0,ar,-3,Ne,ar,-1],kg=[0,Cc],zg=[0,Cc,$e,-1],yu=class extends Ft{constructor(e){super(e)}},Vg=[0,ar,-1,Ne],oA=class extends Ft{constructor(e){super(e)}},Gg=class extends Ft{constructor(e){super(e)}},zf=[1,2,3,4,5,6,7,8,9,10,14,15],i_=class extends Ft{constructor(e){super(e)}};i_.prototype.g=nh([0,sn,[0,zf,Se,Cc,Se,[0,Cc,eo],Se,kg,Se,[0,kg,eo],Se,Vg,Se,[0,ar,-3,Ne,vi],Se,[0,ar,-3,Ne],Se,[0,_e,ar,-2,Ne,$e,Ne,-1,2,ar,eo],Se,zg,Se,[0,zg,eo],ar,eo,_e,Se,[0,ar,-3,Ne,eo,-1],Se,[0,sn,Vg]],_e,[0,_e,$e,-1,Ne]]);var Fi=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Lp,this.s=new B2,Yt(this.h,0,3,this.s),Yt(e=this.h,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const r=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.B+1,i=new i_;const s=new Gg;var o=new sA;if($i(o,1,255),Yt(s,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new yu;ja(a,3,!0),zt(a,1,t.keypoint.x),zt(a,2,t.keypoint.y),Pa(s,5,zf,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new oA,t.scribble))ja(t=new yu,3,!0),zt(t,1,a.x),zt(t,2,a.y),wc(o,1,yu,t);Pa(s,15,zf,o)}wc(i,1,Gg,s),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),xi(this,e,r);t:{try{const c=new kf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var l=c;break t}this.j(c)}finally{ah(this)}l=void 0}return l}m(){var e=new Nn;De(e,"image_in"),De(e,"roi_in"),De(e,"norm_rect_in");const t=new qn;Ci(t,z2,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"ROI:roi_in"),Pe(n,"NORM_RECT:norm_rect_in"),n.o(t),Jn(e,n),oh(this,e),this.outputConfidenceMasks&&(pe(e,"confidence_masks"),ce(n,"CONFIDENCE_MASKS:confidence_masks"),Uo(this,"confidence_masks"),this.g.ca("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>Oo(this,s,!0,!this.j))),Rt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(pe(e,"category_mask"),ce(n,"CATEGORY_MASK:category_mask"),Uo(this,"category_mask"),this.g.U("category_mask",((i,r)=>{this.categoryMask=Oo(this,i,!1,!this.j),Rt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),pe(e,"quality_scores"),ce(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Rt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fi.prototype.segment=Fi.prototype.segment,Fi.prototype.setOptions=Fi.prototype.o,Fi.createFromModelPath=function(e,t){return ae(Fi,e,{baseOptions:{modelAssetPath:t}})},Fi.createFromModelBuffer=function(e,t){return ae(Fi,e,{baseOptions:{modelAssetBuffer:t}})},Fi.createFromOptions=function(e,t){return ae(Fi,e,t)};var oi=class extends Un{constructor(e,t){super(new _i(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Yt(e=this.h=new V2,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Re(this.h,2,$o(e.displayNamesLocale)):"displayNamesLocale"in e&&Re(this.h,2),e.maxResults!==void 0?$i(this.h,3,e.maxResults):"maxResults"in e&&Re(this.h,3),e.scoreThreshold!==void 0?zt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Re(this.h,4),e.categoryAllowlist!==void 0?Ec(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Re(this.h,5),e.categoryDenylist!==void 0?Ec(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Re(this.h,6),this.l(e)}D(e,t){return this.j={detections:[]},xi(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Zi(this,e,n,t),this.j}m(){var e=new Nn;De(e,"input_frame_gpu"),De(e,"norm_rect"),pe(e,"detections");const t=new qn;Ci(t,Q4,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),Pe(n,"IMAGE:input_frame_gpu"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"DETECTIONS:detections"),n.o(t),Jn(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=v2(s),this.j.detections.push(H2(i));Rt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};oi.prototype.detectForVideo=oi.prototype.F,oi.prototype.detect=oi.prototype.D,oi.prototype.setOptions=oi.prototype.o,oi.createFromModelPath=async function(e,t){return ae(oi,e,{baseOptions:{modelAssetPath:t}})},oi.createFromModelBuffer=function(e,t){return ae(oi,e,{baseOptions:{modelAssetBuffer:t}})},oi.createFromOptions=function(e,t){return ae(oi,e,t)};var Vf=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function Hg(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Wg(e){try{const t=new Vf(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.s)return t;e.s(t)}finally{ah(e)}}Vf.prototype.close=Vf.prototype.close;var Gn=class extends Un{constructor(e,t){super(new _i(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Yt(e=this.h=new G2,0,1,t=new Oe),this.v=new U2,Yt(this.h,0,3,this.v),this.j=new D2,Yt(this.h,0,2,this.j),$i(this.j,4,1),zt(this.j,2,.5),zt(this.v,2,.5),zt(this.h,4,.5)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Yt(this.h,0,1,e)}o(e){return"numPoses"in e&&$i(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&zt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&zt(this.v,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:n,Hg(this),xi(this,e,i),Wg(this)}F(e,t,n,i){const r=typeof n!="function"?n:{};return this.s=typeof n=="function"?n:i,Hg(this),Zi(this,e,r,t),Wg(this)}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"normalized_landmarks"),pe(e,"world_landmarks"),pe(e,"segmentation_masks");const t=new qn;Ci(t,tA,this.h);const n=new Tn;Zn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"NORM_LANDMARKS:normalized_landmarks"),ce(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Jn(e,n),oh(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,r)=>{this.landmarks=[];for(const s of i)i=al(s),this.landmarks.push(sh(i));Rt(this,r)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Rt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,r)=>{this.worldLandmarks=[];for(const s of i)i=vo(s),this.worldLandmarks.push(Ia(i));Rt(this,r)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Rt(this,i)})),this.outputSegmentationMasks&&(ce(n,"SEGMENTATION_MASK:segmentation_masks"),Uo(this,"segmentation_masks"),this.g.ca("segmentation_masks",((i,r)=>{this.segmentationMasks=i.map((s=>Oo(this,s,!0,!this.s))),Rt(this,r)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Gn.prototype.detectForVideo=Gn.prototype.F,Gn.prototype.detect=Gn.prototype.D,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=function(e,t){return ae(Gn,e,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(e,t){return ae(Gn,e,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(e,t){return ae(Gn,e,t)},Gn.POSE_CONNECTIONS=n_;const r_=Object.freeze({rotateSensitivity:6,zoomRate:1.3,deadZoneX:.001,deadZoneY:.001,cursorSmoothing:.93,pointerJumpThreshold:.24,homeBand:.012,resetTravel:.02,resetRearm:.12,gestureRest:.16,poseDwell:.12,horizontalTiltEnter:.4,horizontalTiltExit:.55,fingerOpen:1.15,fingerFold:.95,okPinchEnter:.22,okIndexMax:1.2,okOtherFingerEnter:1.15,okHold:.15,waveAmplitude:.035,waveReversals:1,waveWindow:1.4,motionWindow:.14,motionTravelX:.018,motionTravelY:.018}),aA=[[6,8],[10,12],[14,16],[18,20]];function cr(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function _o(e){return e&&Number.isFinite(e.x)&&Number.isFinite(e.y)}function Xg(e){return{hasHand:!1,mode:"idle",rotate:0,pan:0,zoom:1,openness:0,pointerActive:!1,resetting:!1,paused:!1,oneFinger:!1,twoFinger:!1,ok:!1,okTriggered:!1,okHeld:0,waveTriggered:!1,hadHand:e}}function lA(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0];if(!_o(t))return null;let n=0,i=0;for(const[r,s]of aA){const o=e[r],a=e[s];if(!_o(o)||!_o(a))return null;const l=cr(t,o);l<1e-4||(n+=cr(t,a)/l,i+=1)}return i===0?null:n/i}function cA(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0],n=e[6],i=e[8];if(!_o(t)||!_o(n)||!_o(i))return null;const r=cr(t,n);return r<1e-4?null:cr(t,i)/r}class hA{constructor(t={}){this.options={...r_,...t},this.reset()}reset(){this.tracking=!1,this.cursorX=0,this.cursorY=0,this.lastX=0,this.lastY=0,this.okHoldSeconds=0,this.okLatched=!1,this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1,this.handHorizontal=!1,this.stillSeconds=0,this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,this.motionClock=0,this.motionHistory=[],this.intentX=!1,this.intentY=!1,this.zoomStillSeconds=0,this.zoomPoseType=0,this.sourceType=0}update(t,n=1/30){if(!Array.isArray(t)||t.length<21){const Z=this.tracking;return this.reset(),Xg(Z)}const i=lA(t),r=cA(t);if(i===null||r===null){const Z=this.tracking;return this.reset(),Xg(Z)}const s=Math.max(1/240,Math.min(.12,n));this.motionClock+=s;const o=t[0],a=cr(o,t[9]),l=a>1e-4?cr(t[4],t[8])/a:1/0,c=[[10,12],[14,16],[18,20]].map(([Z,pt])=>cr(o,t[Z])>1e-4?cr(o,t[pt])/cr(o,t[Z]):0),h=c.filter(Z=>Z>this.options.okOtherFingerEnter).length,u=l<this.options.okPinchEnter&&r<this.options.okIndexMax&&h>=2;this.okHoldSeconds=u?this.okHoldSeconds+s:0,u||(this.okLatched=!1);const f=u&&this.okHoldSeconds>=this.options.okHold&&!this.okLatched;f&&(this.okLatched=!0);const d=r>this.options.fingerOpen,g=c[0]>this.options.fingerOpen,v=c[0]<this.options.fingerFold,m=c[1]<this.options.fingerFold,p=c[2]<this.options.fingerFold,S=d&&v&&m&&p,b=d&&g&&m&&p,x=r<this.options.fingerFold&&v&&m&&p,L=S?1:x?2:0;this.handHorizontal=!1;const A=t[8],C=1-(A.x+t[12].x)/2,R=[o,t[5],t[9],t[13],t[17]],w=R.reduce((Z,pt)=>Z+pt.y,0)/R.length,_=1-A.x,I=w,N=this._updateWave(C,b&&!u,s);if(!this.tracking)return this.tracking=!0,this.cursorX=_,this.cursorY=I,this.lastX=_,this.lastY=I,this.motionHistory=[{t:this.motionClock,x:_,y:I}],this.zoomPoseType=L,this._result({mode:u?"ok":"idle",openness:i,okNow:u,okTriggered:f,oneFinger:S,twoFinger:b,waveTriggered:N});const B=this.options.cursorSmoothing;this.cursorX+=(_-this.cursorX)*B,this.cursorY+=(I-this.cursorY)*B;const W=this.cursorX-this.lastX,O=this.cursorY-this.lastY,H=Math.abs(W)>this.options.deadZoneX,X=Math.abs(O)>this.options.deadZoneY,z=H||X,et=Math.abs(W)>this.options.pointerJumpThreshold||Math.abs(O)>this.options.pointerJumpThreshold;this.motionHistory.push({t:this.motionClock,x:this.cursorX,y:this.cursorY});const ot=this.motionClock-this.options.motionWindow;for(;this.motionHistory.length>1&&this.motionHistory[0].t<ot;)this.motionHistory.shift();const at=this.motionHistory[0];this.intentX=Math.abs(this.cursorX-at.x)>=this.options.motionTravelX,this.intentY=Math.abs(this.cursorY-at.y)>=this.options.motionTravelY;let xt="idle",yt=0,kt=0,At=1;const j=this.intentX||this.intentY||this.xEngaged||this.yEngaged;if(u)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(et)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(z){this.stillSeconds=0;const Z=H&&(this.xEngaged||this.intentX),pt=X&&(this.yEngaged||this.intentY);this.xEngaged=Z,this.yEngaged=pt,Z&&(yt=W*this.options.rotateSensitivity),pt&&(kt=O-Math.sign(O)*this.options.deadZoneY),Z&&pt?xt="navigate":Z?xt="rotate":pt&&(xt="pan")}else this.stillSeconds+=s,this.rotateReturning&&this.stillSeconds>=this.options.resetRearm&&this._clearRotationSegment(),this.stillSeconds>=this.options.gestureRest&&(this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1);return L===0||L!==this.zoomPoseType||this.handHorizontal||u||et||j?this.zoomStillSeconds=0:(this.zoomStillSeconds+=s,this.zoomStillSeconds>=this.options.poseDwell&&(L===1?(At=Math.exp(this.options.zoomRate*s),xt="zoom-in"):(At=Math.exp(-this.options.zoomRate*s),xt="zoom-out"))),this.zoomPoseType=L,this.lastX=this.cursorX,this.lastY=this.cursorY,u&&(xt="ok",yt=0,kt=0,At=1,this._resetMotion(),this.stillSeconds=0,this.zoomStillSeconds=0),this._result({mode:xt,rotate:yt,pan:kt,zoom:At,openness:i,okNow:u,okTriggered:f,oneFinger:S,twoFinger:b,waveTriggered:N})}_updateWave(t,n,i){if(!n)return this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,!1;this.waveDirection!==0&&(this.waveElapsed+=i,this.waveElapsed>this.options.waveWindow&&(this.waveDirection=0,this.waveExtreme=t,this.waveReversals=0,this.waveElapsed=0)),this.waveExtreme===null&&(this.waveExtreme=t),this.waveDirection===0?(this.waveElapsed=0,t-this.waveExtreme>=this.options.waveAmplitude?(this.waveDirection=1,this.waveExtreme=t):this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t)):this.waveDirection===1?t>this.waveExtreme?this.waveExtreme=t:this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t,this.waveReversals+=1):t<this.waveExtreme?this.waveExtreme=t:t-this.waveExtreme>=this.options.waveAmplitude&&(this.waveDirection=1,this.waveExtreme=t,this.waveReversals+=1);const r=this.waveReversals>=this.options.waveReversals&&!this.waveLatched;return r&&(this.waveLatched=!0),this.waveTriggered=r,r}_rotateFromHorizontal(){if(this.rotateReturning)return this.lastSwipeOffset=this.swipeHomeX===null?0:this.cursorX-this.swipeHomeX,0;this.swipeHomeX===null&&(this.swipeHomeX=this.lastX,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0);const t=this.cursorX-this.swipeHomeX;let n=0;if(this.swipeDirection===0)Math.abs(t)>this.options.homeBand&&(this.swipeDirection=Math.sign(t),this.swipeExtreme=Math.abs(t),n=t*this.options.rotateSensitivity);else{const i=t*this.swipeDirection;i>this.swipeExtreme?(n=(i-this.swipeExtreme)*this.options.rotateSensitivity*this.swipeDirection,this.swipeExtreme=i):(this.swipeExtreme-i>=this.options.resetTravel||Math.abs(t)<=this.options.homeBand)&&(this.rotateReturning=!0)}return this.lastSwipeOffset=t,n}_clearRotationSegment(){this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1}_resetMotion(){this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this._clearRotationSegment()}_result({mode:t,rotate:n=0,pan:i=0,zoom:r=1,openness:s,okNow:o,okTriggered:a,oneFinger:l,twoFinger:c,waveTriggered:h=!1}){return{hasHand:!0,mode:t,rotate:n,pan:i,zoom:r,openness:s,pointerActive:!0,resetting:this.rotateReturning,paused:this.handHorizontal&&t==="idle",oneFinger:!!l,twoFinger:!!c,ok:o,okTriggered:a,okHeld:this.okHoldSeconds,waveTriggered:!!h,hadHand:!1}}}function uA(e){const t=Array.isArray(e?.landmarks)?e.landmarks:[],n=Array.isArray(e?.handedness)?e.handedness:Array.isArray(e?.handednesses)?e.handednesses:[];let i=null,r=-1/0;for(let s=0;s<t.length;s+=1){const o=Array.isArray(n[s])?n[s]:[];for(const a of o){if(!a||String(a.categoryName||"").toLowerCase()!=="right")continue;const l=Number.isFinite(a.score)?a.score:1;l>r&&(i=t[s],r=l)}}return i}const fA=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Mu=30,Su=55;function bu(e,t){const n=new Error(e);return n.code=t,n}function s_(e){if(!e)return"摄像头暂时无法使用，请稍后再试。";if(e.code==="gesture-model")return"手势模型没有加载成功，请刷新页面再试，或先用下方按钮和拖动来操作。";if(e.code==="camera-unsupported")return"这个浏览器不支持调用摄像头，请换用较新的 Edge 或 Chrome。";switch(e.name){case"NotAllowedError":case"PermissionDeniedError":case"SecurityError":return"摄像头权限没有开启。允许浏览器使用摄像头后再试一次。";case"NotFoundError":case"DevicesNotFoundError":return"没有找到可用的摄像头。";case"NotReadableError":case"TrackStartError":return"摄像头正被其他程序占用，关掉它后再试一次。";case"OverconstrainedError":return"摄像头不支持当前分辨率，换一个摄像头试试。";case"AbortError":return"摄像头启动被中断了，再试一次。";default:return"摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。"}}class dA{constructor({video:t,canvas:n,onFrame:i,onPhase:r,onVideoSize:s,onError:o}){this.video=t,this.canvas=n,this.ctx=n.getContext("2d"),this.onFrame=i||(()=>{}),this.onPhase=r||(()=>{}),this.onVideoSize=s||(()=>{}),this.onError=o||(()=>{}),this.mapper=new hA,this.running=!1,this.starting=!1,this.phase="idle",this.stream=null,this.model=null,this.vision=null,this.delegate=null,this.modelPromise=null,this.recovering=!1,this.startPromise=null,this.session=0,this.lastDetectAt=0,this.lastInferenceMs=0,this.detectIntervalMs=Mu,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.videoWidth=0,this.videoHeight=0,this.previewEnabled=!0,this.handedness="right",this._onVideoMetadata=this.handleVideoMetadata.bind(this),this.video.addEventListener("loadedmetadata",this._onVideoMetadata)}get active(){return this.running}handleVideoMetadata(){const t=this.video.videoWidth||640,n=this.video.videoHeight||480;t===this.videoWidth&&n===this.videoHeight||(this.videoWidth=t,this.videoHeight=n,this.canvas.width=t,this.canvas.height=n,this.onVideoSize(t,n))}async createModel(t){const n={baseOptions:{modelAssetPath:new URL("models/hand_landmarker.task",document.baseURI).href,delegate:t},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.6,minHandPresenceConfidence:.6,minTrackingConfidence:.6};return Ln.createFromOptions(this.vision,n)}prepareModel(){return this.model?Promise.resolve(this.model):this.modelPromise?this.modelPromise:(this.modelPromise=(async()=>{try{if(!this.vision){const t=new URL("mediapipe/wasm/",document.baseURI).href;this.vision=await ls.forVisionTasks(t)}try{this.model=await this.createModel("GPU"),this.delegate="GPU"}catch{this.model=await this.createModel("CPU"),this.delegate="CPU"}return this.model}catch(t){throw this.modelPromise=null,bu(t?.message||"gesture model failed","gesture-model")}})(),this.modelPromise)}async recoverToCpu(){if(this.recovering||this.delegate==="CPU"||!this.vision)return;this.recovering=!0;const t=this.session;try{const n=await this.createModel("CPU");if(t!==this.session){n.close?.();return}const i=this.model;this.model=n,this.delegate="CPU",i?.close?.(),this.mapper.reset(),this.lastDetectAt=0,this.detectIntervalMs=Su}catch(n){t===this.session&&this.onError(bu(n?.message||"gesture model failed","gesture-model"))}finally{this.recovering=!1}}async start(){if(this.running)return;if(this.starting&&this.startPromise)return this.startPromise;this.session+=1;const t=this.session;return this.starting=!0,this.phase="requesting",this.onPhase("requesting"),this.startPromise=(async()=>{let n=null;try{if(!navigator.mediaDevices?.getUserMedia)throw bu("getUserMedia unavailable","camera-unsupported");if(n=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),t!==this.session){n.getTracks().forEach(i=>i.stop());return}if(this.stream=n,this.video.srcObject=n,this.video.muted=!0,this.video.playsInline=!0,await this.video.play(),t!==this.session||(this.phase="loading",this.onPhase("loading"),await this.prepareModel(),t!==this.session))return;this.mapper.reset(),this.lastDetectAt=0,this.detectIntervalMs=this.delegate==="CPU"?Su:Mu,this.lastInferenceMs=0,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.running=!0,this.starting=!1,this.phase="active",this.onPhase("active")}catch(i){if(n?.getTracks?.().forEach(r=>r.stop()),this.stream===n&&(this.stream=null),this.video.srcObject===n&&(this.video.srcObject=null),t===this.session)throw this.starting=!1,this.phase="error",this.onPhase("error",i),i}finally{t===this.session&&(this.startPromise=null)}})(),this.startPromise}stop(){this.session+=1,this.running=!1,this.starting=!1,this.startPromise=null,this.phase="stopped",this.mapper.reset(),this.stream?.getTracks?.().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.clearOverlay(),this.onPhase("stopped")}clearOverlay(){!this.ctx||!this.canvas.width||!this.canvas.height||(this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.lastHandPresent=!1,this.hasDrawn=!1)}setPreviewEnabled(t){this.previewEnabled=!!t,this.previewEnabled||this.clearOverlay()}update(t){if(!this.running||this.recovering||!this.model)return;const n=this.video;if(n.readyState<2||n.videoWidth===0||t-this.lastDetectAt<this.detectIntervalMs||(this.lastDetectAt=t,n.currentTime===this.lastVideoTime))return;this.lastVideoTime=n.currentTime;let i;const r=performance.now();try{i=this.model.detectForVideo(n,t)}catch{this.delegate==="GPU"&&this.recoverToCpu();return}const s=performance.now()-r;this.lastInferenceMs=s;const o=this.delegate==="CPU"?Su:Mu,a=Math.max(o,s*(this.delegate==="CPU"?1.7:1.25));this.detectIntervalMs=Math.min(140,Math.max(o,a));const l=uA(i),c=this.lastMapAt?(t-this.lastMapAt)/1e3:1/30;this.lastMapAt=t;const h=this.mapper.update(l,c);this.previewEnabled&&this.drawPreview(l,h),this.onFrame(h,i)}drawPreview(t,n){const i=this.ctx,r=this.canvas.width,s=this.canvas.height;if(!i||!r||!s)return;if(!t){(this.lastHandPresent||this.hasDrawn)&&(i.clearRect(0,0,r,s),this.hasDrawn=!1),this.lastHandPresent=!1;return}this.hasDrawn=!0,this.lastHandPresent=!0,i.clearRect(0,0,r,s);const o=Math.max(1,r/640),a=h=>h.x*r,l=h=>h.y*s;i.save(),i.lineCap="round",i.lineJoin="round",i.shadowColor="rgba(255, 191, 94, 0.85)",i.shadowBlur=9*o,i.lineWidth=2.4*o;for(const[h,u]of fA){const f=t[h],d=t[u];!f||!d||(i.strokeStyle="rgba(255, 235, 199, 0.72)",i.beginPath(),i.moveTo(a(f),l(f)),i.lineTo(a(d),l(d)),i.stroke())}const c=n.mode==="ok"||n.mode==="zoom-in"?"#ffd27a":n.mode==="zoom-out"?"#ff9bc9":n.mode==="pan"?"#a8f2c8":n.mode==="rotate"?"#9fe8ff":"#ffe1ae";if(i.strokeStyle=c,i.lineWidth=2*o,i.shadowColor=c,t.forEach((h,u)=>{const f=(u===4||u===8?5.2:u===0?4.6:3.2)*o;i.beginPath(),i.arc(a(h),l(h),f,0,Math.PI*2),i.fillStyle=u===4||u===8?c:"rgba(255, 246, 230, 0.94)",i.fill()}),n.pointerActive){const h=t[8];i.strokeStyle=c,i.globalAlpha=.9,i.lineWidth=1.7*o,i.beginPath(),i.arc(a(h),l(h),12*o,0,Math.PI*2),i.stroke()}i.restore()}}const pA="starry-christmas-tree",mA=2,Bo="photos",ko="videos";let no=null;function Xp(){return no||(typeof indexedDB>"u"?Promise.reject(new Error("IndexedDB is not available")):(no=new Promise((e,t)=>{const n=indexedDB.open(pA,mA);n.onupgradeneeded=()=>{const i=n.result;i.objectStoreNames.contains(Bo)||i.createObjectStore(Bo,{keyPath:"id"}).createIndex("createdAt","createdAt"),i.objectStoreNames.contains(ko)||i.createObjectStore(ko,{keyPath:"id"})},n.onsuccess=()=>{const i=n.result;i.onversionchange=()=>{i.close(),no=null},e(i)},n.onerror=()=>t(n.error||new Error("Unable to open photo store")),n.onblocked=()=>t(new Error("Photo store is blocked"))}).catch(e=>{throw no=null,e}),no))}function o_(e,t,n){return Xp().then(i=>new Promise((r,s)=>{const o=i.transaction(t,e);let a;try{a=n(t.map(l=>o.objectStore(l)))}catch(l){s(l);return}o.oncomplete=()=>r(a),o.onerror=()=>s(o.error||new Error("Photo store error")),o.onabort=()=>s(o.error||new Error("Photo store aborted"))}))}async function gA(){let e=[];try{const t=await Xp();e=await new Promise((n,i)=>{const r=t.transaction(Bo,"readonly"),s=r.objectStore(Bo).getAll();s.onsuccess=()=>n(s.result||[]),s.onerror=()=>i(s.error||new Error("Unable to read photos")),r.onerror=()=>i(r.error||new Error("Photo store error"))})}catch{e=[]}return e.filter(t=>t&&typeof t.src=="string").sort((t,n)=>(t.createdAt||0)-(n.createdAt||0))}async function Yp(e){try{const t=await Xp(),n=await new Promise((i,r)=>{const s=t.transaction(ko,"readonly"),o=s.objectStore(ko).get(e);o.onsuccess=()=>i(o.result||null),o.onerror=()=>r(o.error||new Error("Unable to read video")),s.onerror=()=>r(s.error||new Error("Video store error"))});return n&&n.blob instanceof Blob?n.blob:null}catch{return null}}function vA(e){const t={id:e.id,caption:e.caption,src:e.src,station:e.station,createdAt:e.createdAt||Date.now(),kind:e.kind==="video"?"video":"photo"};return e.placement&&Number.isFinite(e.placement.angle)&&Number.isFinite(e.placement.y)&&(t.placement={angle:e.placement.angle,y:e.placement.y}),o_("readwrite",[Bo,ko],([n,i])=>(n.put(t),t.kind==="video"?e.videoBlob instanceof Blob&&i.put({id:t.id,type:e.videoBlob.type||"video/mp4",blob:e.videoBlob}):i.delete(t.id),t))}function qp(e){return o_("readwrite",[Bo,ko],([t,n])=>(t.delete(e),n.delete(e),!0))}var qe=Uint8Array,Wn=Uint16Array,$p=Int32Array,uh=new qe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fh=new qe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Gf=new qe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a_=function(e,t){for(var n=new Wn(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new $p(n[30]),i=1;i<30;++i)for(var s=n[i];s<n[i+1];++s)r[s]=s-n[i]<<5|i;return{b:n,r}},l_=a_(uh,2),c_=l_.b,Hf=l_.r;c_[28]=258,Hf[258]=28;var h_=a_(fh,0),_A=h_.b,Yg=h_.r,Wf=new Wn(32768);for(var Ie=0;Ie<32768;++Ie){var Dr=(Ie&43690)>>1|(Ie&21845)<<1;Dr=(Dr&52428)>>2|(Dr&13107)<<2,Dr=(Dr&61680)>>4|(Dr&3855)<<4,Wf[Ie]=((Dr&65280)>>8|(Dr&255)<<8)>>1}var Xi=(function(e,t,n){for(var i=e.length,r=0,s=new Wn(t);r<i;++r)e[r]&&++s[e[r]-1];var o=new Wn(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(n){a=new Wn(1<<t);var l=15-t;for(r=0;r<i;++r)if(e[r])for(var c=r<<4|e[r],h=t-e[r],u=o[e[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Wf[u]>>l]=c}else for(a=new Wn(i),r=0;r<i;++r)e[r]&&(a[r]=Wf[o[e[r]-1]++]>>15-e[r]);return a}),Xr=new qe(288);for(var Ie=0;Ie<144;++Ie)Xr[Ie]=8;for(var Ie=144;Ie<256;++Ie)Xr[Ie]=9;for(var Ie=256;Ie<280;++Ie)Xr[Ie]=7;for(var Ie=280;Ie<288;++Ie)Xr[Ie]=8;var Za=new qe(32);for(var Ie=0;Ie<32;++Ie)Za[Ie]=5;var xA=Xi(Xr,9,0),yA=Xi(Xr,9,1),MA=Xi(Za,5,0),SA=Xi(Za,5,1),wu=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},bi=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},Eu=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},jp=function(e){return(e+7)/8|0},ll=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new qe(e.subarray(t,n))},bA=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],tn=function(e,t,n){var i=new Error(t||bA[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,tn),!n)throw i;return i},u_=function(e,t,n,i){var r=e.length,s=i?i.length:0,o=r*8,a=!n,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!r||h&&!d)return a?new qe(0):n.subarray(0,t.b||0);a&&(n=new qe(r*3));var p=function(Zt){var le=n.length;if(Zt>le){var U=new qe(Math.max(le*2,Zt));U.set(n),n=U}};do{if(!d){h=bi(e,u,1);var S=bi(e,u+1,3);if(u+=3,S)if(S==1)d=yA,g=SA,v=9,m=5;else if(S==2){var A=bi(e,u,31)+257,C=bi(e,u+10,15)+4,R=A+bi(e,u+5,31)+1;u+=14;for(var w=new qe(R),_=new qe(19),I=0;I<C;++I)_[Gf[I]]=bi(e,u+I*3,7);u+=C*3;for(var N=wu(_),B=(1<<N)-1,W=Xi(_,N,1),I=0;I<R;){var O=W[bi(e,u,B)];u+=O&15;var b=O>>4;if(b<16)w[I++]=b;else{var H=0,X=0;for(b==16?(X=3+bi(e,u,3),u+=2,H=w[I-1]):b==17?(X=3+bi(e,u,7),u+=3):b==18&&(X=11+bi(e,u,127),u+=7);X--;)w[I++]=H}}var z=w.subarray(0,A),et=w.subarray(A);v=wu(z),m=wu(et),d=Xi(z,v,1),g=Xi(et,m,1)}else tn(1);else{var b=jp(u)+4,x=e[b-4]|e[b-3]<<8,L=b+x;if(L>r){l&&tn(0);break}c&&p(f+x),n.set(e.subarray(b,Math.min(L,b+n.length-f)),f),t.b=f+=x,t.p=u=L*8,t.f=h;continue}if(u>o){l&&tn(0);break}}c&&p(f+131072);for(var ot=(1<<v)-1,at=(1<<m)-1,xt=u;;xt=u){var H=d[Eu(e,u)&ot],yt=H>>4;if(u+=H&15,u>o){l&&tn(0);break}if(H||tn(2),yt<256)n[f++]=yt;else if(yt==256){xt=u,d=null;break}else{var kt=yt-254;if(yt>264){var I=yt-257,At=uh[I];kt=bi(e,u,(1<<At)-1)+c_[I],u+=At}var j=g[Eu(e,u)&at],Z=j>>4;j||tn(3),u+=j&15;var et=_A[Z];if(Z>3){var At=fh[Z];et+=Eu(e,u)&(1<<At)-1,u+=At}if(u>o){l&&tn(0);break}c&&p(f+131072);var pt=f+kt;if(f<et){var Lt=s-et,Et=Math.min(et,pt);for(Lt+f<0&&tn(3);f<Et;++f)n[f]=i[Lt+f]}for(;f<pt;++f)n[f]=n[f-et]}}t.l=d,t.p=xt,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<n.length));return f!=n.length&&a?ll(n,0,f):n.subarray(0,f)},rr=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8},xa=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8,e[i+2]|=n>>16},Tu=function(e,t){for(var n=[],i=0;i<e.length;++i)e[i]&&n.push({s:i,f:e[i]});var r=n.length,s=n.slice();if(r<=1){var o=r&&n[0].s,a=new qe(o+1);return a[o]=1,{t:a,l:1}}n.sort(function(A,C){return A.f-C.f}),n.push({s:-1,f:25001});var l=n[0],c=n[1],h=0,u=1,f=2;for(n[0]={s:-1,f:l.f+c.f,l,r:c};u!=r-1;)l=n[n[h].f<n[f].f?h++:f++],c=n[h!=u&&n[h].f<n[f].f?h++:f++],n[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var g=new Wn(d+1),v=Xf(n[u-1],g,0);if(v>t){var i=0,m=0,p=v-t,S=1<<p;for(s.sort(function(C,R){return g[R.s]-g[C.s]||C.f-R.f});i<r;++i){var b=s[i].s;if(g[b]>t)m+=S-(1<<v-g[b]),g[b]=t;else break}for(m>>=p;m>0;){var x=s[i].s;g[x]<t?m-=1<<t-g[x]++-1:++i}for(;i>=0&&m;--i){var L=s[i].s;g[L]==t&&(--g[L],++m)}v=t}return{t:new qe(g),l:v}},Xf=function(e,t,n){return e.s==-1?Math.max(Xf(e.l,t,n+1),Xf(e.r,t,n+1)):t[e.s]=n},qg=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Wn(++t),i=0,r=e[0],s=1,o=function(l){n[i++]=l},a=1;a<=t;++a)if(e[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=e[a]}return{c:n.subarray(0,i),n:t}},ya=function(e,t){for(var n=0,i=0;i<t.length;++i)n+=e[i]*t[i];return n},f_=function(e,t,n){var i=n.length,r=jp(t+2);e[r]=i,e[r+1]=i>>8,e[r+2]=e[r]^255,e[r+3]=e[r+1]^255;for(var s=0;s<i;++s)e[r+s+4]=n[s];return(r+4+i)*8},$g=function(e,t,n,i,r,s,o,a,l,c,h){rr(t,h++,n),++r[256];for(var u=Tu(r,15),f=u.t,d=u.l,g=Tu(s,15),v=g.t,m=g.l,p=qg(f),S=p.c,b=p.n,x=qg(v),L=x.c,A=x.n,C=new Wn(19),R=0;R<S.length;++R)++C[S[R]&31];for(var R=0;R<L.length;++R)++C[L[R]&31];for(var w=Tu(C,7),_=w.t,I=w.l,N=19;N>4&&!_[Gf[N-1]];--N);var B=c+5<<3,W=ya(r,Xr)+ya(s,Za)+o,O=ya(r,f)+ya(s,v)+o+14+3*N+ya(C,_)+2*C[16]+3*C[17]+7*C[18];if(l>=0&&B<=W&&B<=O)return f_(t,h,e.subarray(l,l+c));var H,X,z,et;if(rr(t,h,1+(O<W)),h+=2,O<W){H=Xi(f,d,0),X=f,z=Xi(v,m,0),et=v;var ot=Xi(_,I,0);rr(t,h,b-257),rr(t,h+5,A-1),rr(t,h+10,N-4),h+=14;for(var R=0;R<N;++R)rr(t,h+3*R,_[Gf[R]]);h+=3*N;for(var at=[S,L],xt=0;xt<2;++xt)for(var yt=at[xt],R=0;R<yt.length;++R){var kt=yt[R]&31;rr(t,h,ot[kt]),h+=_[kt],kt>15&&(rr(t,h,yt[R]>>5&127),h+=yt[R]>>12)}}else H=xA,X=Xr,z=MA,et=Za;for(var R=0;R<a;++R){var At=i[R];if(At>255){var kt=At>>18&31;xa(t,h,H[kt+257]),h+=X[kt+257],kt>7&&(rr(t,h,At>>23&31),h+=uh[kt]);var j=At&31;xa(t,h,z[j]),h+=et[j],j>3&&(xa(t,h,At>>5&8191),h+=fh[j])}else xa(t,h,H[At]),h+=X[At]}return xa(t,h,H[256]),h+X[256]},wA=new $p([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),EA=new qe(0),TA=function(e,t,n,i,r,s){var o=s.z==null?e.length:s.z,a=new qe(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,h=(s.r||0)&7,u=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var f=wA[t-1],d=f>>13,g=f&8191,v=(1<<n)-1,m=s.p||new Wn(32768),p=s.h||new Wn(v+1),S=Math.ceil(n/3),b=2*S,x=function(J){return(e[J]^e[J+1]<<S^e[J+2]<<b)&v},L=new $p(25e3),A=new Wn(288),C=new Wn(32),R=0,w=0,_=s.i||0,I=0,N=u;_+2<o;++_){var B=x(_),W=_&32767,O=p[B];if(m[W]=O,p[B]=W,u<=_){var H=o-_;if((R>7e3||I>24576)&&(H>423||!c)){h=$g(e,l,0,L,A,C,w,I,N,_-N,h),I=R=w=0,N=_;for(var X=0;X<286;++X)A[X]=0;for(var X=0;X<30;++X)C[X]=0}var z=2,et=0,ot=g,at=W-O&32767;if(H>2&&B==x(_-at))for(var xt=Math.min(d,H)-1,yt=Math.min(32767,_),kt=Math.min(258,H);at<=yt&&--ot&&W!=O;){if(e[_+z]==e[_+z-at]){for(var At=0;At<kt&&e[_+At]==e[_+At-at];++At);if(At>z){if(z=At,et=at,At>xt)break;for(var j=Math.min(at,At-2),Z=0,X=0;X<j;++X){var pt=_-at+X&32767,Lt=m[pt],Et=pt-Lt&32767;Et>Z&&(Z=Et,O=pt)}}}W=O,O=m[W],at+=W-O&32767}if(et){L[I++]=268435456|Hf[z]<<18|Yg[et];var Zt=Hf[z]&31,le=Yg[et]&31;w+=uh[Zt]+fh[le],++A[257+Zt],++C[le],u=_+z,++R}else L[I++]=e[_],++A[e[_]]}}for(_=Math.max(_,u);_<o;++_)L[I++]=e[_],++A[e[_]];h=$g(e,l,c,L,A,C,w,I,N,_-N,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=p,s.p=m,s.i=_)}else{for(var U=Math.max(o,u+c),_=u;_<U;_+=65535){var it=_+65535;it>=o&&(l[h/8|0]=c,it=o),h=f_(l,h+1,e.subarray(_,it))}s.i=o}return ll(a,0,i+jp(h)+r)},AA=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,i=9;--i;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),CA=function(){var e=-1;return{p:function(t){for(var n=e,i=0;i<t.length;++i)n=AA[n&255^t[i]]^n>>>8;e=n},d:function(){return~e}}},d_=function(){var e=1,t=0;return{p:function(n){for(var i=e,r=t,s=n.length|0,o=0;o!=s;){for(var a=Math.min(o+2655,s);o<a;++o)r+=i+=n[o];i=(i&65535)+15*(i>>16),r=(r&65535)+15*(r>>16)}e=i,t=r},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},p_=function(e,t,n,i,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new qe(s.length+e.length);o.set(s),o.set(e,s.length),e=o,r.w=s.length}return TA(e,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,r)},Kp=function(e,t){var n={};for(var i in e)n[i]=e[i];for(var i in t)n[i]=t[i];return n},ki=function(e,t){return e[t]|e[t+1]<<8},ui=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Da=function(e,t){return ui(e,t)+ui(e,t+4)*4294967296},je=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},Br=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256},RA=function(e,t){var n=t.level,i=n==0?0:n<6?1:n==9?3:2;if(e[0]=120,e[1]=i<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var r=d_();r.p(t.dictionary),je(e,2,r.d())}},PA=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&tn(6,"invalid zlib data"),(e[1]>>5&1)==1&&tn(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function LA(e,t){return p_(e,t||{},0,0)}function IA(e,t){return u_(e,{i:2},t&&t.out,t&&t.dictionary)}function DA(e,t){t||(t={});var n=d_();n.p(e);var i=p_(e,t,t.dictionary?6:2,4);return RA(i,t),je(i,i.length-4,n.d()),i}function UA(e,t){return u_(e.subarray(PA(e),-4),{i:2},t,t)}var m_=function(e,t,n,i){for(var r in e){var s=e[r],o=t+r,a=i;Array.isArray(s)&&(a=Kp(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?n[o]=[s,a]:(n[o+="/"]=[new qe(0),a],m_(s,o,n,i))}},jg=typeof TextEncoder<"u"&&new TextEncoder,Yf=typeof TextDecoder<"u"&&new TextDecoder,NA=0;try{Yf.decode(EA,{stream:!0}),NA=1}catch{}var FA=function(e){for(var t="",n=0;;){var i=e[n++],r=(i>127)+(i>223)+(i>239);if(n+r>e.length)return{s:t,r:ll(e,n-1)};r?r==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function Ja(e,t){var n;if(jg)return jg.encode(e);for(var i=e.length,r=new qe(e.length+(e.length>>1)),s=0,o=function(c){r[s++]=c},n=0;n<i;++n){if(s+5>r.length){var a=new qe(s+8+(i-n<<1));a.set(r),r=a}var l=e.charCodeAt(n);l<128||t?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++n)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return ll(r,0,s)}function Rc(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(Yf)return Yf.decode(e);var r=FA(e),s=r.s,n=r.r;return n.length&&tn(8),s}}var OA=function(e,t){return t+30+ki(e,t+26)+ki(e,t+28)},BA=function(e,t,n){return t?Rc(e):n?n(e):Rc(e,!0)},kA=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},zA=function(e,t,n){var i=ki(e,t+28),r=ki(e,t+30),s=BA(e.subarray(t+46,t+46+i),ki(e,t+8)&2048,n),o=t+46+i,a=VA(e,o,r,ui(e,t+20),ui(e,t+24),ui(e,t+42)),l=a[0],c=a[1],h=a[2];return[ki(e,t+10),kA(ui(e,t+12)),l,c,s,o+r+ki(e,t+32),ui(e,t+38),h]},VA=function(e,t,n,i,r,s){var o=i==4294967295,a=r==4294967295,l=s==4294967295,c=t+n,h=o+a+l;if(h){for(;t+4<c;t+=4+ki(e,t+2))if(ki(e,t)==1)return[o?Da(e,t+4+8*a):i,a?Da(e,t+4):r,l?Da(e,t+4+8*(a+o)):s,1]}return[i,r,s,0]},g_=function(e){var t=0;if(e)for(var n in e){var i=e[n].length;t+=i+4}return t>65535&&tn(9),t},qf=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},Kg=function(e,t,n,i,r,s,o,a){var l=i.length,c=a&&a.length,h=n.extra,u=n.size;h&&h[1]&&tn(9),je(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(s<0&&8),e[t++]=r&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&tn(10),je(e,t,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,s>=0){var g=qf(u,s,o);if(g){var v=new qe(g-4);h=Kp(h||{},{1:v}),Br(v,0,u),Br(v,8,s),o>=0&&(Br(v,16,o),o=4294967295),u=s=4294967295}je(e,t,n.crc),je(e,t+4,s),je(e,t+8,u)}je(e,t+12,l),je(e,t+14,g_(h)),t+=16,o>=0&&(je(e,t,c),je(e,t+6,n.attrs),je(e,t+10,o),t+=14),e.set(i,t),t+=l;for(var m in h){var p=h[m],S=p.length;je(e,t,+m),je(e,t+2,S),e.set(p,t+4),t+=4+S}return c&&(e.set(a,t),t+=c),t},GA=function(e,t){return e>65535||t>4294967295?98:22},HA=function(e,t,n,i,r,s){(i>65535||s>4294967295)&&(je(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,Br(e,t+24,i),Br(e,t+32,i),Br(e,t+40,r),Br(e,t+48,s),je(e,t+56,117853008),Br(e,t+64,t+n),e[t+72]=1,i=65535,r=s=4294967295,t+=76),je(e,t,101010256),je(e,t+8,i),je(e,t+10,i),je(e,t+12,r),je(e,t+16,s)};function WA(e,t){t||(t={});var n=Object.create(null),i=[];m_(e,"",n,t);var r=0,s=0;for(var o in n){var a=n[o],l=a[0],c=a[1],h=c.level==0?0:8,u=Ja(o),f=u.length,d=c.comment,g=d&&Ja(d),v=g?g.length:0,m=g_(c.extra);f>65535&&tn(11),v>65535&&tn(15);var p=h?LA(l,c):l,S=p.length,b=CA();b.p(l),i.push(Kp(c,{size:l.length,crc:b.d(),c:p,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:r,compression:h}));var x=30+f+m+qf(l.length,S,-1)+S;s+=x+46+f+m+qf(l.length,S,r)+v,r+=x}for(var L=new qe(s+GA(i.length,r)),A=r,C=s-r,R=0;R<i.length;++R){var u=i[R];L.set(u.c,Kg(L,u.o,u,u.f,u.u,u.c.length,-1)),r=Kg(L,r,u,u.f,u.u,u.c.length,u.o,u.m)}return HA(L,r,0,i.length,C,A),L}function XA(e,t){for(var n=Object.create(null),i=e.length,r=i-22;ui(e,r)!=101010256;--r)(r<0||i-r>65558)&&tn(13);var s=ki(e,r+8),o=ui(e,r+16);if(ui(e,r-20)==117853008){var a=Da(e,r-12);ui(e,a)==101075792&&(s=ui(e,a+32),o=Da(e,a+48))}if(!s)return n;for(var l=t&&t.filter,c=t&&t.filenameDecoder,h=0;h<s;++h){var u=zA(e,o,c),f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=u[5],S=u[6],b=u[7],x=OA(e,b);o=p,(o>i||x+g>i||f==8&&v>g*1032)&&tn(13),(!l||l({name:m,compression:f,mtime:d,attrs:S,size:g,originalSize:v}))&&(f?f==8?n[m]=IA(e.subarray(x,x+g),{out:new qe(v)}):tn(14,"unknown compression type "+f):n[m]=ll(e,x,x+g))}return n}const v_="starry-christmas-gift",__=1,YA=".xmasgift",x_=60,$f=180*1024*1024,y_=200*1024*1024;function lo(e,t){return typeof e=="string"?e.trim().slice(0,t):""}function M_(e={}){return{title:lo(e.title,40),from:lo(e.from,24),to:lo(e.to,24),message:lo(e.message,180)}}function qA(e){if(typeof e!="string")throw new Error("照片数据不完整");const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(e);if(!t)throw new Error("照片不是可打包的数据");const n=t[1]||"image/jpeg";if(!t[2])return{bytes:Ja(decodeURIComponent(t[3])),mime:n};let i;try{i=atob(t[3])}catch{throw new Error("照片数据损坏")}const r=new Uint8Array(i.length);for(let s=0;s<i.length;s+=1)r[s]=i.charCodeAt(s);return{bytes:r,mime:n}}function $A(e,t="image/jpeg"){let n="";for(let r=0;r<e.length;r+=32768)n+=String.fromCharCode.apply(null,e.subarray(r,r+32768));return`data:${t};base64,${btoa(n)}`}function S_(e,t){return(typeof e=="string"?e.trim().slice(0,100):"")||`gift-photo-${t+1}`}function jA({photos:e,stationCount:t,meta:n={},videoBytes:i=new Map,maxPhotos:r=x_}){if(!Array.isArray(e))throw new Error("没有可打包的回忆");if(e.length>r)throw new Error(`一棵树最多打包 ${r} 段回忆`);const s={},o=[];let a=0;if(e.forEach((c,h)=>{if(!c||typeof c.src!="string")throw new Error("有一段回忆缺少图片数据");const u=qA(c.src),f=`media/${h}.cover`;s[f]=u.bytes,a+=u.bytes.byteLength;const d={id:S_(c.id,h),caption:lo(c.caption,40),kind:c.kind==="video"?"video":"photo",station:Number.isInteger(c.station)?c.station:0,createdAt:Number.isFinite(c.createdAt)?c.createdAt:Date.now(),cover:f,coverType:u.mime};if(c.placement&&Number.isFinite(c.placement.angle)&&Number.isFinite(c.placement.y)&&(d.placement={angle:c.placement.angle,y:c.placement.y}),d.kind==="video"){const g=i.get(c.id)||i.get(String(c.id));if(!g||!g.bytes||g.bytes.byteLength===0)throw new Error(`视频「${d.caption||"未命名"}」没有找到原文件`);const v=`media/${h}.video`;s[v]=g.bytes,d.video=v,d.videoType=typeof g.type=="string"&&g.type?g.type:"video/mp4",a+=g.bytes.byteLength}o.push(d)}),a>$f){const c=Math.round($f/1024/1024);throw new Error(`礼物媒体超过 ${c} MB，请减少视频数量或换小一点的视频`)}const l={format:v_,version:__,exportedAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:M_(n),photos:o};return s["gift.json"]=Ja(JSON.stringify(l)),WA(s,{level:0})}function KA(e,{maxPhotos:t=x_}={}){if(!(e instanceof Uint8Array)||e.byteLength===0)throw new Error("礼物文件是空的");if(e.byteLength>y_)throw new Error("礼物文件太大，无法在这台设备上打开");let n;try{n=XA(e,{filter:l=>l.name==="gift.json"||/^media\/\d+\.(cover|video)$/.test(l.name)})}catch{throw new Error("这不是一份有效的星夜礼物文件")}const i=n["gift.json"];if(!i)throw new Error("礼物文件里没有树的信息");let r;try{r=JSON.parse(Rc(i))}catch{throw new Error("礼物文件的信息损坏了")}if(!r||r.format!==v_)throw new Error("这不是星夜的礼物文件");if(r.version!==__)throw new Error("这份礼物来自更新或更旧的版本，暂时打不开");if(!Array.isArray(r.photos))throw new Error("礼物里的回忆列表损坏了");if(r.photos.length>t)throw new Error(`礼物里超过了 ${t} 段回忆`);const s=Number.isInteger(r.stationCount)?Math.max(1,Math.min(10,r.stationCount)):4,o=[];let a=0;if(r.photos.forEach((l,c)=>{if(!l||typeof l!="object")throw new Error("礼物里的回忆不完整");const h=l.kind==="video"?"video":"photo",u=`media/${c}.cover`,f=n[u];if(!f||f.byteLength===0)throw new Error(`第 ${c+1} 段回忆缺少图片`);a+=f.byteLength;const d=$A(f,typeof l.coverType=="string"&&l.coverType.startsWith("image/")?l.coverType:"image/jpeg"),g={id:S_(l.id,c),caption:lo(l.caption,40),kind:h,station:Number.isInteger(l.station)&&l.station>=0?l.station:0,createdAt:Number.isFinite(l.createdAt)?l.createdAt:Date.now(),src:d};if(l.placement&&Number.isFinite(l.placement.angle)&&Number.isFinite(l.placement.y)&&(g.placement={angle:l.placement.angle,y:Math.max(1.55,Math.min(7.4,l.placement.y))}),h==="video"){const v=n[`media/${c}.video`];if(!v||v.byteLength===0)throw new Error(`第 ${c+1} 段视频缺少文件`);a+=v.byteLength,g.videoBlob=new Blob([v],{type:typeof l.videoType=="string"&&l.videoType.startsWith("video/")?l.videoType:"video/mp4"})}o.push(g)}),a>$f)throw new Error("礼物里的媒体太大，无法打开");return{meta:M_(r.gift),stationCount:s,photos:o}}function ZA(e={}){const t=s=>typeof s=="string"?s.replace(/[<>:"/\\|?*\u0000-\u001f]/g,"").trim():"",n=t(e.to).slice(0,16),i=t(e.title).slice(0,20)||"星夜礼物",r=new Date().toISOString().slice(0,10);return`${n?`给${n}-`:""}${i}-${r}${YA}`}const b_="starry-christmas-link-gift",w_=1,JA="https://yukiapi.site/upload",E_="https://yukiapi.site/file/",jf=60,Zg=256*1024*1024,T_=12e4;class ze extends Error{constructor(t,n=0){super(t),this.name="LinkGiftError",this.status=n}}function QA(e){const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(e||"");if(!t||!t[2])throw new ze("这张封面没有可上传的数据");return{mime:t[1]||"image/jpeg",base64:t[3]}}function A_(e){const t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i+=1)n[i]=t.charCodeAt(i);return n}function C_(e){let t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode.apply(null,e.subarray(i,i+32768));return btoa(t)}function tC(e,t){return`data:${t||"image/jpeg"};base64,${C_(e)}`}function eC(e){return e==="image/png"?"png":e==="image/webp"?"webp":e==="image/gif"?"gif":"jpg"}function nC(e,t){const n=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(e||"");let i=0;if(n)if(n[2]){const r=n[3].endsWith("==")?2:n[3].endsWith("=")?1:0;i=Math.max(0,Math.floor(n[3].length*3/4)-r)}else i=n[3].length;return i+(t instanceof Blob?t.size:0)}async function Jg(e,t,n=18e4){const i=new FormData;i.append("file",e,t);let r;try{r=await fetch(JA,{method:"POST",body:i,signal:AbortSignal.timeout(n)})}catch(a){throw a?.name==="TimeoutError"||a?.name==="AbortError"?new ze("上传媒体超时了，请换个小一点的照片/视频或稍后重试"):new ze("连不上媒体托管服务，请检查网络后再试")}const s=await r.text();let o=null;try{o=s?JSON.parse(s):null}catch{o=null}if(!r.ok||!o||o.success!==!0||!o.uid){if(r.status===429)throw new ze("媒体上传太快被暂时限流，请等一分钟再试");const a=o&&o.message;throw new ze(typeof a=="string"&&a?`媒体托管服务：${a}`:`媒体托管服务返回 ${r.status}`,r.status)}return`${E_}${encodeURIComponent(o.uid)}`}async function iC({src:e,kind:t,videoBlob:n,id:i="media",onProgress:r}){const s=QA(e);r&&r("cover");const o=await Jg(new Blob([A_(s.base64)],{type:s.mime}),`starry-${i}.${eC(s.mime)}`);let a=null;if(t==="video"){if(!(n instanceof Blob)||n.size===0)throw new ze("视频原文件不在内存里，无法上传");r&&r("video"),a=await Jg(n,`starry-${i}.${n.type?.includes("webm")?"webm":"mp4"}`)}return{coverUrl:o,videoUrl:a,videoType:a?n?.type||"video/mp4":null}}function rC({photos:e,stationCount:t,meta:n={}}){if(!Array.isArray(e))throw new ze("没有可分享的回忆");if(e.length>jf)throw new ze(`一棵树最多分享 ${jf} 段回忆`);return{format:b_,version:w_,createdAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:{title:typeof n.title=="string"?n.title.trim().slice(0,40):"",from:typeof n.from=="string"?n.from.trim().slice(0,24):"",to:typeof n.to=="string"?n.to.trim().slice(0,24):"",message:typeof n.message=="string"?n.message.trim().slice(0,180):""},photos:e.map(i=>{if(!i.linkMedia||!i.linkMedia.coverUrl)throw new ze("有一段回忆还没有上传到媒体托管服务");const r={id:typeof i.id=="string"?i.id.slice(0,100):"",caption:typeof i.caption=="string"?i.caption.trim().slice(0,40):"",kind:i.kind==="video"?"video":"photo",station:Number.isInteger(i.station)&&i.station>=0?i.station:0,createdAt:Number.isFinite(i.createdAt)?i.createdAt:Date.now(),coverUrl:i.linkMedia.coverUrl,videoUrl:i.kind==="video"?i.linkMedia.videoUrl:null,videoType:i.kind==="video"?i.linkMedia.videoType||"video/mp4":null};if(i.placement&&Number.isFinite(i.placement.angle)&&Number.isFinite(i.placement.y)&&(r.placement={angle:i.placement.angle,y:i.placement.y}),r.kind==="video"&&!r.videoUrl)throw new ze("有一段视频缺少原文件地址");return r})}}function sC(e){return C_(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function oC(e){const t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4);return A_(t)}function aC(e){const t=JSON.stringify(e);if(t.length>1e5)throw new ze("这棵树的信息太长，无法装进一条链接");const n=DA(Ja(t),{level:9}),i=sC(n);if(i.length>T_)throw new ze("这棵树的信息太长，无法装进一条链接");return i}function lC(e){if(typeof e!="string"||!e||e.length>T_||!/^[A-Za-z0-9_-]+$/.test(e))throw new ze("这条礼物链接的格式不正确");let t;try{const n=Rc(UA(oC(e)));t=JSON.parse(n)}catch{throw new ze("这条礼物链接已经损坏，请向发送者重新要一条")}if(!t||t.format!==b_)throw new ze("这条网址不是星夜礼物的链接");if(t.version!==w_)throw new ze("这份礼物的版本和当前页面不一致");if(!Array.isArray(t.photos))throw new ze("礼物里的回忆列表损坏了");if(t.photos.length>jf)throw new ze("礼物里的回忆数量超出了限制");return t}function cC(e){if(typeof e!="string"||!e.startsWith(E_))throw new ze("礼物里的媒体地址不受支持");return e}async function Qg(e){let t;try{t=await fetch(cC(e),{signal:AbortSignal.timeout(18e4)})}catch(n){throw n instanceof ze?n:new ze("下载礼物媒体失败，请检查网络后再试")}if(!t.ok)throw new ze(`礼物媒体下载失败（${t.status}）`);return{bytes:new Uint8Array(await t.arrayBuffer()),type:t.headers.get("content-type")||"application/octet-stream"}}async function hC(e,{onProgress:t}={}){const n=lC(e),i=[],r=n.photos.length;for(let s=0;s<r;s+=1){const o=n.photos[s];if(!o||typeof o!="object")throw new ze("礼物里的回忆不完整");t&&t(s,r);const a=await Qg(o.coverUrl),l=o.coverUrl.match(/\.(png|webp|gif)(?:\?|$)/i)?.[1]==="png"?"image/png":a.type.startsWith("image/")?a.type:"image/jpeg",c=tC(a.bytes,l),h=o.kind==="video"?"video":"photo";let u=null;if(h==="video"){const d=await Qg(o.videoUrl),g=o.videoType||d.type||"video/mp4";u=new Blob([d.bytes],{type:g.startsWith("video/")?g:"video/mp4"})}const f={id:typeof o.id=="string"&&o.id?o.id.slice(0,100):`link-photo-${s+1}`,caption:typeof o.caption=="string"?o.caption.slice(0,40):"",kind:h,station:Number.isInteger(o.station)&&o.station>=0?o.station:0,createdAt:Number.isFinite(o.createdAt)?o.createdAt:Date.now(),src:c,videoBlob:u,linkMedia:{coverUrl:o.coverUrl,videoUrl:h==="video"?o.videoUrl:null,videoType:h==="video"?o.videoType||"video/mp4":null}};o.placement&&Number.isFinite(o.placement.angle)&&Number.isFinite(o.placement.y)&&(f.placement={angle:o.placement.angle,y:Math.max(1.55,Math.min(7.4,o.placement.y))}),i.push(f)}return t&&t(r,r),{meta:n.gift||{},stationCount:Number.isInteger(n.stationCount)?n.stationCount:4,photos:i,manifest:n}}function R_(e,t=window.location.origin,n=window.location.pathname){return`${t}${n}#t=${e}`}function P_(e=window.location.hash){try{return new URLSearchParams(String(e||"").replace(/^#/,"")).get("t")||""}catch{return""}}const gt=e=>document.querySelector(e),P={stage:gt("#stage"),boot:gt("#boot"),entrance:gt("#entrance"),entranceError:gt("#entrance-error"),enterCamera:gt("#enter-camera"),enterBrowse:gt("#enter-browse"),enterGift:gt("#enter-gift"),btnUpload:gt("#btn-upload"),btnGift:gt("#btn-gift"),btnMusic:gt("#btn-music"),bgMusic:gt("#bg-music"),btnManage:gt("#btn-manage"),btnFullscreen:gt("#btn-fullscreen"),fileInput:gt("#file-input"),photoCount:gt("#photo-count"),stageHint:gt("#stage-hint"),prevStation:gt("#prev-station"),nextStation:gt("#next-station"),zoomOut:gt("#zoom-out"),zoomIn:gt("#zoom-in"),zoomReadout:gt("#zoom-readout"),cameraPanel:gt("#camera-panel"),cameraIdle:gt("#camera-idle"),cameraLoading:gt("#camera-loading"),cameraLoadingTitle:gt("#camera-loading-title"),cameraLoadingText:gt("#camera-loading-text"),cameraLive:gt("#camera-live"),camStatus:gt("#cam-status"),camMedia:gt("#cam-media"),camVideo:gt("#cam-video"),camCanvas:gt("#cam-canvas"),cameraError:gt("#camera-error"),cameraErrorText:gt("#camera-error-text"),startCamera:gt("#start-camera"),stopCamera:gt("#stop-camera"),retryCamera:gt("#retry-camera"),dismissCameraError:gt("#dismiss-camera-error"),gestureSelection:gt("#gesture-selection"),gestureThumb:gt("#gesture-thumb"),gestureSelectionLabel:gt("#gesture-selection-label"),gestureSelectionHint:gt("#gesture-selection-hint"),gestureSelectionStop:gt("#gesture-selection-stop"),lightbox:gt("#lightbox"),lightboxViewport:gt(".lb-media-viewport"),lightboxImg:gt("#lightbox-img"),lightboxVideo:gt("#lightbox-video"),lightboxCaption:gt("#lightbox-caption"),lightboxCount:gt("#lightbox-count"),lightboxStation:gt("#lightbox-station"),lightboxClose:gt("#lightbox-close"),lightboxPrev:gt("#lightbox-prev"),lightboxNext:gt("#lightbox-next"),lightboxDelete:gt("#lightbox-delete"),manageModal:gt("#manage-modal"),manageList:gt("#manage-list"),manageSummary:gt("#manage-summary"),manageClose:gt("#manage-close"),manageCancel:gt("#manage-cancel"),manageSelectAll:gt("#manage-select-all"),manageDelete:gt("#manage-delete"),giftModal:gt("#gift-modal"),giftClose:gt("#gift-close"),giftCancel:gt("#gift-cancel"),giftSummary:gt("#gift-summary"),giftExport:gt("#gift-export"),giftExportStatus:gt("#gift-export-status"),giftImport:gt("#gift-import"),giftFileInput:gt("#gift-file-input"),giftName:gt("#gift-name"),giftTo:gt("#gift-to"),giftFrom:gt("#gift-from"),giftMessage:gt("#gift-message"),giftNote:gt("#gift-note"),giftCloudCreate:gt("#gift-cloud-create"),giftCloudNew:gt("#gift-cloud-new"),giftCloudResult:gt("#gift-cloud-result"),giftCloudStatus:gt("#gift-cloud-status"),giftLink:gt("#gift-link"),giftCopy:gt("#gift-copy"),dropOverlay:gt("#drop-overlay"),toast:gt("#toast"),fatal:gt("#fatal"),fatalText:gt("#fatal-text")},M={photos:[],stationCount:4,activeStation:0,uiStationCount:0,entranceOpen:!0,cameraPhase:"idle",cameraError:null,lightboxPhotoId:null,lightboxReturnFocus:null,lightboxVideoToken:0,lightboxZoom:1,lightboxPanX:0,lightboxPanY:0,lightboxDrag:null,gestureRotationAccum:0,gestureRotationSign:0,gestureCooldownUntil:0,manageSelection:new Set,manageOpen:!1,giftOpen:!1,giftBusy:!1,giftMeta:null,cloud:null,cloudBusy:!1,cloudPending:!1,treeReplacing:!1,uploadBusy:!1,persistFailed:!1,musicEnabled:!0,hintDismissed:!1,gestureLabel:"",selectedPhotoId:null,debug:new URLSearchParams(window.location.search).has("debug")};let ne=null,Yn=null,t1=null,Kf=null,Yr=null,xo=null,xs=null,Ua=0,e1=!1;const uC=4,fC=450,Pc=Xt/16,Zf="starry-night-gift-meta-v1";function Qn(e){return M.photos.find(t=>t.id===e)||null}function xe(e,t=3400){P.toast&&(window.clearTimeout(t1),P.toast.textContent=e,P.toast.classList.add("is-visible"),t1=window.setTimeout(()=>{P.toast.classList.remove("is-visible")},t))}function vn(){M.hintDismissed||(M.hintDismissed=!0,P.stageHint.classList.add("is-hidden"),window.clearTimeout(Kf))}function dC(){window.clearTimeout(Kf),!M.hintDismissed&&(Kf=window.setTimeout(()=>vn(),12e3))}function L_(){const e=M.photos.length;P.photoCount.textContent=`${e} 颗回忆星`,Qp()}function I_(e){const t=Math.round(e*100);P.zoomReadout.textContent=`${t}%`,P.zoomReadout.classList.toggle("is-custom",t!==100),P.zoomReadout.setAttribute("aria-label",`当前视图放大 ${t}%，点击恢复 100%`)}const Au=.22,D_="starry-night-music-v1";let Jf=0;function pC(){try{return window.localStorage.getItem(D_)!=="off"}catch{return!0}}function U_(){try{window.localStorage.setItem(D_,M.musicEnabled?"on":"off")}catch{}}function Zp(){if(!P.btnMusic)return;const e=M.musicEnabled;P.btnMusic.classList.toggle("is-on",e),P.btnMusic.classList.toggle("is-off",!e),P.btnMusic.setAttribute("aria-pressed",String(e)),P.btnMusic.setAttribute("aria-label",`背景音乐：${e?"开":"关"}`),P.btnMusic.title=e?"关闭背景音乐":"开启背景音乐"}function Qf(e,t=900,n=null){const i=P.bgMusic;if(!i)return;const r=++Jf,s=i.volume,o=performance.now(),a=l=>{if(r!==Jf)return;const c=t<=0?1:Math.min(1,(l-o)/t),h=c*c*(3-2*c);i.volume=yn(s+(e-s)*h,0,1),c<1?window.requestAnimationFrame(a):n&&n()};window.requestAnimationFrame(a)}async function dh({force:e=!1}={}){const t=P.bgMusic;if(!t||!M.musicEnabled||M.entranceOpen&&!e)return!1;if(!t.paused)return t.volume<Au-.02&&Qf(Au,500),!0;Jf+=1,t.volume=0;try{await t.play()}catch{return!1}return!M.musicEnabled||M.entranceOpen&&!e?(t.pause(),!1):(Qf(Au,1400),!0)}function mC(){const e=P.bgMusic;if(e){if(e.paused){e.volume=0;return}Qf(0,650,()=>{M.musicEnabled||e.pause()})}}async function N_(){M.musicEnabled=!M.musicEnabled,U_(),Zp(),M.musicEnabled?await dh({force:!0})?xe("背景音乐已开启",2200):xe("浏览器暂时不允许播放，点一下页面任意位置就会继续。",3200):(mC(),xe("背景音乐已关闭",2200))}function gC(){P.bgMusic&&(M.musicEnabled=!1,U_(),Zp(),xe("背景音乐没有加载成功，已切换为静音。",3800))}function n1(){M.musicEnabled&&dh({force:!0}).catch(()=>{})}function F_(e,t){L_(),M.lightboxPhotoId&&$_()}function vC(e,t){M.activeStation=e,M.stationCount=t,F_()}function _C(e){I_(e)}function xC(e){sm(e)}function i1(e,t,n){if(!ne||!t)return;const i=Qn(e);if(!i||!Number.isFinite(t.angle)||!Number.isFinite(t.y))return;const r=vs(t.angle,Xt),s=yn(t.y,1.55,7.4);i.placement={angle:r,y:s},i.station=lv(r,M.stationCount),ne.movePhotoCard(i),n&&!i.sample&&ph(i).then(o=>{o||(M.persistFailed=!0,xe("新位置没保存成功，刷新后这段回忆会回到原处"))})}function Er(){ne&&ne.setInputEnabled(!M.entranceOpen&&!M.lightboxPhotoId&&!M.manageOpen&&!M.giftOpen)}function td(){const e=M.photos.length,t=M.manageSelection.size;P.manageSummary.textContent=e===0?"现在还没有回忆星，回到树上添加照片或视频吧。":t>0?`已选 ${t} / ${e} 段回忆`:`共 ${e} 段回忆，勾选后可以一起取下`,P.manageDelete.disabled=t===0,P.manageDelete.textContent=t>0?`取下所选 (${t})`:"取下所选",P.manageSelectAll.disabled=e===0,P.manageSelectAll.textContent=e>0&&t===e?"取消全选":"全选"}function O_(){for(const t of[...M.manageSelection])Qn(t)||M.manageSelection.delete(t);if(P.manageList.replaceChildren(),M.photos.length===0){const t=document.createElement("p");t.className="manage-empty",t.textContent="树上的回忆星都被取下来了，重新添加一段回忆吧。",P.manageList.append(t),td();return}const e=document.createDocumentFragment();for(const t of M.photos){const n=document.createElement("label");n.className="manage-item",n.dataset.photoId=t.id;const i=document.createElement("input");i.type="checkbox",i.className="manage-check",i.checked=M.manageSelection.has(t.id),i.setAttribute("aria-label",`选择：${t.caption||"我们的回忆"}`);const r=document.createElement("span");r.className="manage-thumb";const s=document.createElement("img");s.src=t.src,s.alt="",s.loading="lazy",s.decoding="async",r.append(s);const o=document.createElement("span");o.className="manage-badge",o.textContent=t.kind==="video"?"视频":"照片",r.append(o);const a=document.createElement("span");a.className="manage-copy";const l=document.createElement("strong");l.textContent=t.caption||"我们的回忆";const c=document.createElement("small");c.textContent=t.kind==="video"?"视频回忆":"照片回忆",a.append(l,c),n.append(i,r,a),n.classList.toggle("is-selected",i.checked),e.append(n)}P.manageList.append(e),td()}function B_(){M.entranceOpen||(M.lightboxPhotoId&&ji({restoreFocus:!1}),M.manageOpen=!0,M.manageSelection.clear(),O_(),P.manageModal.classList.add("is-open"),P.manageModal.setAttribute("aria-hidden","false"),Er(),or(),window.requestAnimationFrame(()=>{P.manageClose.focus({preventScroll:!0})}))}function yr({restoreFocus:e=!0}={}){M.manageOpen&&(M.manageOpen=!1,M.manageSelection.clear(),P.manageModal.classList.remove("is-open"),P.manageModal.setAttribute("aria-hidden","true"),Er(),e&&P.btnManage&&document.contains(P.btnManage)&&P.btnManage.focus({preventScroll:!0}))}function yC(){try{const e=window.localStorage.getItem(Zf);if(!e)return null;const t=JSON.parse(e);if(!t||typeof t!="object")return null;const n={title:typeof t.title=="string"?t.title.trim().slice(0,40):"",from:typeof t.from=="string"?t.from.trim().slice(0,24):"",to:typeof t.to=="string"?t.to.trim().slice(0,24):"",message:typeof t.message=="string"?t.message.trim().slice(0,180):""};return n.title||n.from||n.to||n.message?n:null}catch{return null}}function Jp(e){try{e?window.localStorage.setItem(Zf,JSON.stringify(e)):window.localStorage.removeItem(Zf)}catch{}}function k_(){M.giftMeta=null,Jp(null),Qp()}function Qp(){if(!P.giftNote)return;const e=M.giftMeta;if(!e||M.photos.length===0||!e.title&&!e.from&&!e.to&&!e.message){P.giftNote.replaceChildren(),P.giftNote.classList.add("is-hidden");return}const t=e.from||e.to?`${e.from||"一位朋友"} 送给 ${e.to||"你"}`:e.title||"星夜礼物",n=e.message||(e.from||e.to?e.title:"");P.giftNote.replaceChildren();const i=document.createElement("strong");if(i.textContent=t,P.giftNote.append(i),n){const r=document.createElement("span");r.textContent=n,P.giftNote.append(r)}P.giftNote.classList.remove("is-hidden")}function MC(){const e=M.giftMeta||{};P.giftName.value=e.title||"",P.giftTo.value=e.to||"",P.giftFrom.value=e.from||"",P.giftMessage.value=e.message||"";const t=M.photos.length;P.giftSummary.textContent=t===0?"这棵树现在还没有回忆。先挂上照片或视频，再回来把它包成礼物吧。":`当前有 ${t} 段回忆：照片、视频原文件、位置和标题都会装进礼物文件。`,P.giftExport.textContent=t>0?`保存礼物文件 (${t} 段回忆)`:"保存礼物文件",P.giftExportStatus.textContent="",_n()}function ys(e,t=null){M.giftBusy=e,P.giftExport.disabled=e,P.giftImport.disabled=e,t!==null&&(P.giftExportStatus.textContent=t),_n()}function ed(){M.entranceOpen||(M.lightboxPhotoId&&ji({restoreFocus:!1}),M.manageOpen&&yr({restoreFocus:!1}),M.giftOpen=!0,M.cloudMessage="",MC(),P.giftModal.classList.add("is-open"),P.giftModal.setAttribute("aria-hidden","false"),Er(),or(),window.requestAnimationFrame(()=>{P.giftClose.focus({preventScroll:!0})}))}function yo({restoreFocus:e=!0}={}){M.giftOpen&&(M.giftBusy||(M.giftOpen=!1,P.giftModal.classList.remove("is-open"),P.giftModal.setAttribute("aria-hidden","true"),Er(),e&&P.btnGift&&document.contains(P.btnGift)&&P.btnGift.focus({preventScroll:!0})))}function z_(){return{title:P.giftName.value.trim().slice(0,40),from:P.giftFrom.value.trim().slice(0,24),to:P.giftTo.value.trim().slice(0,24),message:P.giftMessage.value.trim().slice(0,180)}}async function V_(){if(M.giftBusy)return;if(M.photos.length===0){P.giftExportStatus.textContent="这棵树还是空的，先挂几张照片或视频再送出去吧。";return}const e=M.giftOpen?z_():M.giftMeta||{title:"星夜礼物"};ys(!0,"正在把照片、视频和祝福装进礼物…");try{const t=new Map;for(const a of M.photos){if(a.kind!=="video")continue;let l=a.videoBlob;if(l instanceof Blob||(l=await Yp(a.id)),!(l instanceof Blob))throw new Error(`视频「${a.caption||"未命名"}」没有找到原文件`);t.set(a.id,{bytes:new Uint8Array(await l.arrayBuffer()),type:l.type||"video/mp4"})}const n=jA({photos:M.photos,stationCount:M.stationCount,meta:e,videoBytes:t}),i=ZA(e),r=new Blob([n],{type:"application/zip"}),s=URL.createObjectURL(r),o=document.createElement("a");o.href=s,o.download=i,o.style.display="none",document.body.append(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),6e4),M.giftMeta=e,Jp(e),Qp(),P.giftExportStatus.textContent=`已保存礼物文件（${M.photos.length} 段回忆）。把它发给${e.to||"对方"}吧。`,xe(`礼物文件已保存 · ${M.photos.length} 段回忆`,4200)}catch(t){const n=t?.message||"礼物打包失败";P.giftExportStatus.textContent=n,xe(n,4600)}finally{ys(!1)}}function G_(){M.giftBusy||(P.giftFileInput.value="",P.giftFileInput.click())}async function tm(e){const t=[];let n=0;for(const r of e.photos){if(t.length>=uo){n+=1;continue}try{const s=await Fc(r.src),o={...r,image:s,sample:!1,kind:r.kind==="video"?"video":"photo",caption:Oc(r.caption||"")||"我们的回忆"};o.kind==="video"&&r.videoBlob instanceof Blob&&(o.videoBlob=r.videoBlob),t.push(o)}catch{n+=1}}if(t.length===0&&e.photos.length>0)throw new Error("礼物里的图片都读不出来，当前这棵树没有改变");M.treeReplacing=!0,M.lightboxPhotoId&&ji({restoreFocus:!1}),M.manageOpen&&yr({restoreFocus:!1});for(const r of M.photos)r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null),r.sample||await qp(r.id).catch(()=>{});M.photos=[],M.selectedPhotoId=null,ne?.setSelectedPhoto(null),Qa(),M.stationCount=Math.max(_c,Math.min(10,Number.isInteger(e.stationCount)?e.stationCount:_c));const i=new Set;for(const r of t){(!r.id||i.has(r.id))&&(r.id=sv("gift")),i.add(r.id);const s=cv(r,M.photos,M.stationCount);if(!s){n+=1;continue}M.photos.push(s.photo),M.stationCount=s.stationCount,await ph(s.photo)||(M.persistFailed=!0)}return M.giftMeta=e.meta&&(e.meta.title||e.meta.from||e.meta.to||e.meta.message)?{...e.meta}:null,Jp(M.giftMeta),hl({focusStation:0,animated:!1}),M.treeReplacing=!1,{added:M.photos.length,failed:n}}async function H_(){const e=P.giftFileInput.files?.[0];if(!(!e||M.giftBusy)){ys(!0,"正在读取礼物文件…");try{if(e.size>y_)throw new Error("礼物文件太大，无法在这台设备上打开");const t=new Uint8Array(await e.arrayBuffer()),n=KA(t);if(M.photos.length>0&&!window.confirm(`收下这份礼物会替换树上现有的 ${M.photos.length} 段回忆。

如果现有的树也要留着，请先取消并保存一份自己的礼物文件。

继续收下吗？`)){P.giftExportStatus.textContent="已取消，当前这棵树没有改变。";return}cl({updateUrl:!0}),P.giftExportStatus.textContent=`正在把 ${n.photos.length} 段回忆挂上树…`;const i=await tm(n);ys(!1),yo({restoreFocus:!1});const r=n.meta.message||n.meta.title;xe(i.failed>0?`礼物收下了，但有 ${i.failed} 段回忆没能读取`:r?`收到礼物：${r}`:"礼物收下了，星星都挂好了",5200)}catch(t){const n=t?.message||"礼物文件打不开";P.giftExportStatus.textContent=n,ys(!1),xe(n,4600)}finally{M.giftBusy=!1,P.giftExport.disabled=!1,P.giftImport.disabled=!1,P.giftFileInput.value=""}}}function em(e){try{const t=new URL(window.location.href);t.searchParams.delete("tree"),t.hash=e?`t=${e}`:"",window.history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function cl({updateUrl:e=!1}={}){M.cloud=null,M.cloudPending=!1,M.cloudMessage="",e&&em(""),_n()}function _n(){if(!P.giftCloudCreate)return;const e=!!(M.cloud&&M.cloud.code);P.giftCloudResult.classList.toggle("is-hidden",!e),P.giftCloudNew.classList.add("is-hidden"),P.giftCloudCreate.textContent=e?"重新生成并复制礼物链接":"生成并复制礼物链接";const t=!!(M.giftBusy||M.cloudBusy);P.giftCloudCreate.disabled=t,P.giftCloudNew.disabled=!0,P.giftCopy.disabled=!e||t,e&&(P.giftLink.value=R_(M.cloud.code)),M.cloudBusy?P.giftCloudStatus.textContent=M.cloudMessage||"正在把照片和视频上传到礼物链接…":M.cloudMessage?P.giftCloudStatus.textContent=M.cloudMessage:e?P.giftCloudStatus.textContent="这是一条礼物快照链接：对方打开即可观看；对方添加照片或视频后，可以再生成一条新链接发回来。":P.giftCloudStatus.textContent=""}async function W_(){if(!M.cloud||!M.cloud.code)return!1;const e=R_(M.cloud.code);let t=!1;try{navigator.clipboard&&navigator.clipboard.writeText&&(await Promise.race([navigator.clipboard.writeText(e),new Promise((n,i)=>window.setTimeout(()=>i(new Error("clipboard timeout")),1200))]),t=!0)}catch{t=!1}if(!t)try{P.giftLink.focus({preventScroll:!0}),P.giftLink.select(),t=document.execCommand("copy")}catch{t=!1}return t}async function r1(e){if(e.videoBlob instanceof Blob)return e.videoBlob;const t=await Yp(e.id);return t instanceof Blob&&(e.videoBlob=t),t instanceof Blob?t:null}function nm(){!M.cloud||!M.cloud.code||(M.cloudMessage="这棵树有新改动。再点「重新生成并复制礼物链接」，对方才能打开看到更新后的树。",M.giftOpen&&_n())}async function nd(){if(M.giftBusy||M.cloudBusy)return;if(M.photos.length===0){M.cloudMessage="树上还没有回忆，先挂上照片或视频再生成链接。",_n();return}const e=M.giftOpen?z_():M.giftMeta||{title:"星夜礼物"};ys(!0),M.cloudBusy=!0,M.cloudMessage="正在准备礼物链接…",_n();try{let t=0;for(const s of M.photos){const o=s.kind==="video"?await r1(s):null;if(s.kind==="video"&&!o)throw new Error(`视频「${s.caption||"未命名"}」没有找到原文件`);t+=nC(s.src,o)}if(t>Zg){const s=Math.round(Zg/1024/1024);throw new Error(`一条礼物链接最多装 ${s} MB 的照片和视频（这棵树约 ${(t/1024/1024).toFixed(1)} MB）。更大的视频请用「保存礼物文件」。`)}for(let s=0;s<M.photos.length;s+=1){const o=M.photos[s];if(o.linkMedia&&o.linkMedia.coverUrl&&(o.kind!=="video"||o.linkMedia.videoUrl))continue;M.cloudMessage=`正在上传 ${s+1} / ${M.photos.length} 段回忆…`,_n();const l=o.kind==="video"?await r1(o):null;o.linkMedia=await iC({src:o.src,kind:o.kind,videoBlob:l,id:`${o.id||"memory"}-${s}`,onProgress:c=>{M.cloudMessage=`正在上传 ${s+1} / ${M.photos.length} 段回忆 · ${c==="video"?"视频原文件":"封面"}…`,_n()}})}const n=rC({photos:M.photos.map(s=>({...s,linkMedia:s.linkMedia})),stationCount:M.stationCount,meta:e}),i=aC(n);M.cloud={code:i},em(i),M.cloudMessage="正在生成并复制链接…",_n();const r=await W_();M.cloudMessage=`${r?"礼物链接已复制。":"请点上面的输入框或「复制链接」手动复制。"}对方打开就能看到这棵树；对方可以继续添加照片或视频，再重新生成一条新链接发回来。链接里的媒体由第三方匿名文件托管保存，请只发给信任的人。`,xe(r?"在线礼物链接已复制":"在线礼物链接已生成",4200)}catch(t){M.cloudMessage=t?.message||"生成礼物链接失败",xe(M.cloudMessage,5400)}finally{M.cloudBusy=!1,ys(!1),_n()}}async function s1(){const e=P_();if(!e)return!1;xe("正在打开礼物链接…",1e4);try{const t=await hC(e);return M.photos.length>0&&!window.confirm(`打开这条礼物链接会替换当前浏览器里的 ${M.photos.length} 段回忆。

如果原来的树也要留着，请先取消并保存一份自己的礼物文件。

继续打开吗？`)?(M.cloudMessage="已取消，当前这棵树没有改变。",_n(),!1):(cl({updateUrl:!1}),await tm(t),M.cloud={code:e},em(e),M.cloudMessage="礼物链接已打开。想继续添加就点「添加回忆」；加完后点礼物图标，再「重新生成并复制礼物链接」发出去。",_n(),M.entranceOpen&&zo(),xe("礼物链接已打开，可以继续添加照片或视频",4400),!0)}catch(t){return M.cloudMessage=t?.message||"这份礼物链接打不开",_n(),xe(`礼物链接打不开：${M.cloudMessage}`,5600),!1}}function X_(){const e=new Set(M.manageSelection);if(e.size===0)return;M.lightboxPhotoId&&ji({restoreFocus:!1});for(const i of e){const r=Qn(i);r&&(r.sample||qp(i).catch(()=>{}),r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null))}M.photos=M.photos.filter(i=>!e.has(i.id)),M.stationCount=hv(M.photos,M.stationCount),M.photos.length===0?(k_(),cl({updateUrl:!0})):nm(),M.manageSelection.clear(),M.selectedPhotoId&&e.has(M.selectedPhotoId)&&(M.selectedPhotoId=null,ne.setSelectedPhoto(null),Qa());let t=yn(M.activeStation,0,M.stationCount-1);if(nl(M.photos,M.stationCount)[t]===0){const i=uv(M.photos,M.stationCount,t);t=i>=0?i:0}hl({focusStation:t,animated:!0}),yr({restoreFocus:!0}),xe(`已取下 ${e.size} 段回忆`)}function Y_(e){P.entranceError.textContent=e,P.entranceError.classList.remove("is-hidden")}function Lc(){P.entranceError.classList.add("is-hidden"),P.entranceError.textContent=""}function fs(e){const t=P.enterCamera.querySelector("span");P.enterCamera.disabled=e,P.enterBrowse.disabled=e,P.enterCamera.classList.toggle("is-busy",e),P.enterCamera.setAttribute("aria-busy",e?"true":"false"),t&&(t.textContent=e?"正在打开摄像头…":"开启手势 · 进入星海")}function zo(){M.entranceOpen&&(M.entranceOpen=!1,P.entrance.classList.add("is-closed"),P.entrance.setAttribute("aria-hidden","true"),document.body.classList.remove("entrance-open"),document.body.classList.add("ui-reveal"),window.setTimeout(()=>{P.entrance.hidden=!0},900),Er(),dC(),dh().catch(()=>{}))}function im(){return M.cameraPhase==="requesting"||M.cameraPhase==="loading"}async function SC(){if(M.lastCameraStart="entrance",M.cameraPhase==="active"){zo();return}if(!(im()||!Yn)){Lc(),fs(!0);try{await Yn.start()}catch(e){M.entranceOpen&&Y_(s_(e)),fs(!1)}}}async function id(){if(M.lastCameraStart="panel",!(im()||M.cameraPhase==="active"||!Yn))try{await Yn.start()}catch(e){M.cameraPhase!=="error"&&rd("error",e)}}const bC={idle:P.cameraIdle,loading:P.cameraLoading,live:P.cameraLive,error:P.cameraError};function io(e,t={}){P.cameraPanel.dataset.state=e;for(const[n,i]of Object.entries(bC))i.classList.toggle("is-hidden",n!==e);e==="loading"&&(t.title&&(P.cameraLoadingTitle.textContent=t.title),t.text&&(P.cameraLoadingText.textContent=t.text))}function Qa(){if(!(M.cameraPhase==="active"&&!M.entranceOpen&&!M.lightboxPhotoId)){P.gestureSelection.classList.add("is-hidden");return}P.gestureSelection.classList.remove("is-hidden");const t=M.selectedPhotoId?Qn(M.selectedPhotoId):null,n=M.photos.length===0;if(t){P.gestureThumb.hidden=!1,P.gestureThumb.getAttribute("src")!==t.src&&(P.gestureThumb.src=t.src),P.gestureThumb.alt="";const r=`已标记 · ${t.kind==="video"?"视频 · ":""}${t.caption||"我们的回忆"}`;P.gestureSelectionLabel.textContent!==r&&(P.gestureSelectionLabel.textContent=r);const s=t.kind==="video"?"比个 OK 播放这段视频":"比个 OK 打开这张照片";P.gestureSelectionHint.textContent!==s&&(P.gestureSelectionHint.textContent=s)}else{P.gestureThumb.hidden=!0,P.gestureSelectionLabel.textContent!=="手势后台运行中"&&(P.gestureSelectionLabel.textContent="手势后台运行中");const r=n?"先点右上角「添加回忆」，再用手势打开":"把想看的回忆星移到画面中央";P.gestureSelectionHint.textContent!==r&&(P.gestureSelectionHint.textContent=r)}}function wC(){if(!ne)return;if(!(M.cameraPhase==="active"&&!M.entranceOpen&&!M.lightboxPhotoId)){M.selectedPhotoId!==null&&(M.selectedPhotoId=null,ne.setSelectedPhoto(null)),Qa();return}const t=ne.pickCenteredPhoto({currentId:M.selectedPhotoId});t!==M.selectedPhotoId&&(M.selectedPhotoId=t,ne.setSelectedPhoto(t)),Qa()}function Ma(e){const t=!!e;P.cameraPanel.classList.toggle("is-background",t),P.cameraPanel.setAttribute("aria-hidden","false"),P.cameraPanel.setAttribute("aria-label",t?"摄像头预览，手势在后台识别":"摄像头手势控制"),document.body.classList.toggle("gesture-background",t),t||(M.selectedPhotoId!==null&&(M.selectedPhotoId=null,ne&&ne.setSelectedPhoto(null)),Qa())}function EC(){if(M.cameraPhase!=="active"||M.entranceOpen||M.lightboxPhotoId)return;const e=Qn(M.selectedPhotoId);if(!e){xe(M.photos.length===0?"先点右上角「添加回忆」，把第一颗回忆星挂上去":"先把想看的回忆星移到画面中央，再比 OK");return}sm(e.id,{fromGesture:!0})}function co(e){let t="idle",n="伸出手掌，开始互动";e.hasHand?e.mode==="ok"?(t="ok",n="OK · 正在打开标记的回忆"):e.mode==="zoom-in"?(t="zoom-in",n="一根手指 · 正在放大"):e.mode==="zoom-out"?(t="zoom-out",n="握拳 · 正在缩小"):e.mode==="navigate"?(t="navigate",n=M.lightboxPhotoId?"观看中 · 同时移动照片":"斜着移动 · 同时转动和上下移动"):e.mode==="rotate"?(t="rotate",n=M.lightboxPhotoId?e.twoFinger?"观看中 · 双指左右挥动退出":"观看中 · 左右移动照片":"左右移动 · 转动星夜"):e.mode==="pan"?(t="pan",n=M.lightboxPhotoId?"观看中 · 上下移动照片":"上下移动 · 移动画面"):e.pointerActive?n=M.lightboxPhotoId?"观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出":"左右移动转动 · 上下移动画面":n="左右移动转动 · 握拳缩小":e.hadHand&&(n="把手放回画面里"),P.cameraLive.dataset.gesture=t,n!==M.gestureLabel&&(M.gestureLabel=n,P.camStatus.textContent=n)}function rd(e,t){if(M.cameraPhase=e,e==="requesting"){Ma(!1),io("loading",{title:"正在唤醒摄像头…",text:"请在浏览器弹窗中允许使用摄像头"}),M.entranceOpen&&(Lc(),fs(!0));return}if(e==="loading"){Ma(!1),io("loading",{title:"正在准备手势识别…",text:"第一次打开会加载手势模型，请稍等片刻"}),M.entranceOpen&&fs(!0);return}if(e==="active"){M.cameraError=null,io("live"),Ma(!0),fs(!1),co({hasHand:!1,hadHand:!1,mode:"idle"}),M.entranceOpen&&(Lc(),zo()),xe(M.photos.length===0?"手势已在后台运行 · 先点右上角「添加回忆」":"手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开");return}if(e==="error"){const n=s_(t);M.cameraError=n,P.cameraErrorText.textContent=n,Ma(!1),io("error"),fs(!1),M.entranceOpen?Y_(n):xe(n,4600);return}e==="stopped"&&(Ma(!1),io("idle"),fs(!1),co({hasHand:!1,hadHand:!1,mode:"idle"}))}function or(){M.gestureRotationAccum=0,M.gestureRotationSign=0}function o1(e){if(M.manageOpen||M.giftOpen){or(),co(e);return}if(M.lightboxPhotoId){const t=M.lightboxZoom>1.0001;e.hasHand&&e.waveTriggered?(M.gestureCooldownUntil=performance.now()+fC,ji()):e.hasHand&&(e.mode==="zoom-in"||e.mode==="zoom-out")?q_(e.zoom):e.hasHand&&t&&(!e.twoFinger&&e.rotate!==0&&sd(-e.rotate/r_.rotateSensitivity,0),e.pan!==0&&sd(0,e.pan)),or(),co(e);return}if((!e.hasHand||e.resetting||e.paused||performance.now()<M.gestureCooldownUntil)&&or(),!e.hasHand||performance.now()<M.gestureCooldownUntil){co(e);return}if(!M.entranceOpen&&e.hasHand)if(e.okTriggered)or(),EC();else{const t=e.rotate!==0,n=e.pan!==0;t&&(or(),ne.rotateBy(e.rotate)),n&&(or(),ne.panByNormalized(e.pan,1)),!t&&!n&&e.zoom!==1&&(e.mode==="zoom-in"||e.mode==="zoom-out")&&ne.zoomBy(e.zoom)}else(!e.hasHand||M.entranceOpen)&&or();co(e)}async function TC(){M.photos=[],M.stationCount=_c;const e=await gA();for(const t of e){if(M.photos.length>=uo)break;if(!t||!t.src||M.photos.some(o=>o.id===t.id))continue;let n;try{n=await Fc(t.src)}catch{continue}const i=t.kind==="video"?"video":"photo",r={id:t.id,src:t.src,caption:Oc(t.caption||"")||"我们的回忆",sample:!1,kind:i,station:t.station,placement:t.placement,createdAt:t.createdAt||Date.now(),image:n};i==="video"&&t.videoBlob instanceof Blob&&(r.videoBlob=t.videoBlob);const s=cv(r,M.photos,M.stationCount);s&&(M.photos.push(s.photo),M.stationCount=s.stationCount)}}function hl({focusStation:e=null,animated:t=!0}={}){ne.applyPhotos(M.photos,M.stationCount,{focusStation:e,immediate:!t,preserveStation:!0}),L_()}async function ph(e){if(!e||e.sample)return!0;try{return await vA({id:e.id,caption:e.caption,src:e.src,kind:e.kind==="video"?"video":"photo",station:e.station,placement:e.placement,videoBlob:e.kind==="video"?e.videoBlob:null,createdAt:e.createdAt}),M.cloud&&M.cloud.code&&!M.treeReplacing&&nm(),!0}catch{return!1}}async function rm(e){const t=Array.from(e||[]);if(t.length===0)return;if(M.uploadBusy){xe("正在把回忆藏进星星，稍等一下…");return}const n=t.filter(f=>YE(f));if(n.length===0){xe("这些文件不是图片或视频，换 JPG / PNG / WebP / MP4 / WebM 试试。");return}const i=Math.max(0,uo-M.photos.length);if(i===0){xe(`星海里已经藏满 ${uo} 段回忆啦，点开一颗星星可以把它取下来。`,4600);return}M.uploadBusy=!0,M.persistFailed=!1,P.btnUpload.disabled=!0;let r=n,s=0;r.length>i&&(s=r.length-i,r=r.slice(0,i));const o=[];let a=0,l="";for(const f of r){if(M.photos.length>=uo){s+=1;continue}try{const d=await KE(f),g=await Fc(d.src);let v=av(M.photos,M.stationCount);if(!v){s+=1;continue}M.photos.length===0&&v.station===ne.getStationIndex()&&M.stationCount>1&&(v={station:(v.station+1)%M.stationCount,stationCount:v.stationCount});const m={id:sv("memory"),src:d.src,caption:d.caption,sample:!1,kind:d.kind==="video"?"video":"photo",station:v.station,createdAt:d.createdAt,image:g};m.kind==="video"&&(m.videoBlob=d.videoBlob),M.photos.push(m),M.stationCount=v.stationCount,o.push(m),await ph(m)||(M.persistFailed=!0)}catch(d){a+=1,!l&&d?.message&&(l=d.message)}}if(M.uploadBusy=!1,P.btnUpload.disabled=!1,o.length===0){l?xe(`${l}。试试 JPG / PNG / WebP / MP4 / WebM 格式。`,4600):xe("这些回忆没有添加成功，再试一次吧。");return}M.lightboxPhotoId&&ji(),M.entranceOpen&&(Lc(),zo()),hl({focusStation:o[0].station,animated:!0}),ne.beginReceiveRotation(o[0].id,{duration:1.9});const c=o.map(f=>f.id);ne.launchPhotoMeteors(c,{startDelay:.3,stagger:c.length>8?.14:.22});const h=[];a>0&&h.push(`${a} 项读取失败${l?`（${l}）`:""}`),s>0&&h.push(`${s} 项超出容量未添加`),M.persistFailed&&h.push("浏览器没有保存成功，刷新后需要重新添加");let u=o.length===1?"流星划过 · 回忆正落进星星里":`流星划过 · ${o.length} 段回忆正落进星星里`;h.length>0&&(u+=`（${h.join("，")}）`),xe(u,4600)}function Rs(){if(window.clearTimeout(Yr),Yr=null,!xo)return;const e=Qn(xo);if(xo=null,!e)return;const t=(P.lightboxCaption.value.trim()||"我们的回忆").slice(0,bf);e.caption=t,M.lightboxPhotoId===e.id&&(P.lightboxCaption.value=t,P.lightboxImg.alt=t,e.kind==="video"&&P.lightboxVideo.setAttribute("aria-label",t||"视频")),ne&&ne.syncPhotoCards(M.photos,M.stationCount),e.sample||ph(e).then(n=>{n||xe("标题改好了，但浏览器没有保存成功。",3e3)})}function mh(){const e=M.lightboxZoom,t=e>1.0001;if(t&&P.lightboxViewport){const{width:i,height:r}=P.lightboxViewport.getBoundingClientRect(),s=Math.max(0,i*(e-1)/2),o=Math.max(0,r*(e-1)/2);M.lightboxPanX=yn(M.lightboxPanX,-s,s),M.lightboxPanY=yn(M.lightboxPanY,-o,o)}else M.lightboxPanX=0,M.lightboxPanY=0;const n=t?`translate3d(${M.lightboxPanX.toFixed(2)}px, ${M.lightboxPanY.toFixed(2)}px, 0) scale(${e})`:"";P.lightboxImg&&(P.lightboxImg.style.transform=n),P.lightboxVideo&&(P.lightboxVideo.style.transform=n),P.lightboxViewport?.classList.toggle("is-zoomed",t)}function gh(){M.lightboxZoom=1,M.lightboxPanX=0,M.lightboxPanY=0,M.lightboxDrag=null,P.lightboxViewport?.classList.remove("is-panning"),mh()}function q_(e){!M.lightboxPhotoId||!Number.isFinite(e)||e<=0||(M.lightboxZoom=yn(M.lightboxZoom*e,1,uC),mh())}function sd(e,t){if(!M.lightboxPhotoId||M.lightboxZoom<=1.0001||!Number.isFinite(e)||!Number.isFinite(t))return;const n=P.lightboxViewport?.getBoundingClientRect();n&&(M.lightboxPanX+=e*n.width,M.lightboxPanY+=t*n.height,mh())}function AC(e){if(!(!M.lightboxPhotoId||M.lightboxZoom<=1.0001)&&!(e.pointerType==="mouse"&&e.button!==0)){M.lightboxDrag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,panX:M.lightboxPanX,panY:M.lightboxPanY},P.lightboxViewport?.classList.add("is-panning");try{P.lightboxImg.setPointerCapture(e.pointerId)}catch{}e.preventDefault()}}function CC(e){const t=M.lightboxDrag;!t||t.pointerId!==e.pointerId||(M.lightboxPanX=t.panX+e.clientX-t.startX,M.lightboxPanY=t.panY+e.clientY-t.startY,mh(),e.preventDefault())}function a1(e){const t=M.lightboxDrag;if(!(!t||t.pointerId!==e.pointerId)){M.lightboxDrag=null,P.lightboxViewport?.classList.remove("is-panning");try{P.lightboxImg.releasePointerCapture(e.pointerId)}catch{}}}function $_(){if(!M.lightboxPhotoId)return;const e=Qn(M.lightboxPhotoId);if(!e)return;const t=M.photos.findIndex(i=>i.id===e.id);P.lightboxCount.textContent=`${t+1} / ${M.photos.length}`,P.lightboxStation.textContent=e.kind==="video"?"视频回忆":"照片回忆";const n=M.photos.length<=1;P.lightboxPrev.disabled=n,P.lightboxNext.disabled=n}function vh({clearSource:e=!1}={}){const t=P.lightboxVideo;t&&(t.pause(),e&&(t.getAttribute("src")&&(t.removeAttribute("src"),t.removeAttribute("poster"),t.load()),t.dataset.photoId="",t.hidden=!0))}function od(e){P.lightboxVideo.hidden=!0,P.lightboxImg.hidden=!1,P.lightboxImg.src!==e.src&&(P.lightboxImg.src=e.src),P.lightboxImg.alt=e.caption||"视频封面"}async function RC(e){const t=++M.lightboxVideoToken;vh({clearSource:!0}),P.lightboxImg.hidden=!0,P.lightboxVideo.hidden=!1,P.lightboxVideo.dataset.photoId=e.id,P.lightboxVideo.poster=e.src;try{let n=e.videoBlob;if(n instanceof Blob||(n=await Yp(e.id),n instanceof Blob&&(e.videoBlob=n)),t!==M.lightboxVideoToken||M.lightboxPhotoId!==e.id)return;if(!(n instanceof Blob)){od(e),xe("这段视频的文件没有找到，只能先看封面。",3600);return}e.videoUrl||(e.videoUrl=URL.createObjectURL(n)),P.lightboxVideo.src=e.videoUrl,P.lightboxVideo.load();const i=P.lightboxVideo.play?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{t===M.lightboxVideoToken&&M.lightboxPhotoId===e.id&&(od(e),xe("这段视频暂时无法播放，只能看到封面。",3600))}}function j_(){if(!M.lightboxPhotoId)return;const e=Qn(M.lightboxPhotoId);e&&(e.kind==="video"?(P.lightbox.setAttribute("aria-label","查看视频"),P.lightboxVideo.setAttribute("aria-label",e.caption||"视频"),RC(e)):(M.lightboxVideoToken+=1,vh({clearSource:!0}),P.lightbox.setAttribute("aria-label","查看照片"),P.lightboxVideo.setAttribute("aria-label","视频"),P.lightboxImg.hidden=!1,P.lightboxImg.src!==e.src&&(P.lightboxImg.src=e.src),P.lightboxImg.alt=e.caption||"照片"),P.lightboxCaption.value=e.caption||"我们的回忆",P.lightboxCaption.title="点击可以修改回忆标题",$_())}function sm(e,{fromGesture:t=!1}={}){!Qn(e)||M.entranceOpen||(M.manageOpen&&yr({restoreFocus:!1}),Rs(),M.lightboxPhotoId=e,gh(),M.lightboxReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,j_(),window.clearTimeout(xs),P.lightbox.classList.toggle("from-gesture",t),P.lightbox.classList.add("is-open"),t&&(xs=window.setTimeout(()=>{P.lightbox.classList.remove("from-gesture"),xs=null},700)),P.lightbox.setAttribute("aria-hidden","false"),Er(),vn(),window.requestAnimationFrame(()=>{P.lightboxClose.focus({preventScroll:!0})}))}function ji({restoreFocus:e=!0,skipCaption:t=!1}={}){if(M.lightboxPhotoId){if(t||Rs(),window.clearTimeout(Yr),Yr=null,xo=null,M.lightboxPhotoId=null,M.lightboxVideoToken+=1,gh(),vh({clearSource:!0}),P.lightboxImg.hidden=!1,window.clearTimeout(xs),xs=null,P.lightbox.classList.remove("is-open","from-gesture"),P.lightbox.setAttribute("aria-hidden","true"),document.activeElement===P.lightboxCaption&&P.lightboxCaption.blur(),Er(),e&&M.lightboxReturnFocus&&document.contains(M.lightboxReturnFocus)){const n=M.lightboxReturnFocus;typeof n.focus=="function"&&n.focus({preventScroll:!0})}M.lightboxReturnFocus=null}}function tl(e){if(!M.lightboxPhotoId)return;Rs();const t=M.photos.findIndex(i=>i.id===M.lightboxPhotoId);if(t<0||M.photos.length===0)return;const n=(t+e+M.photos.length)%M.photos.length;M.lightboxPhotoId=M.photos[n].id,gh(),j_(),P.lightboxCaption.blur(),Qn(M.lightboxPhotoId)?.kind==="video"&&P.lightboxClose.focus({preventScroll:!0})}function K_(){const e=M.lightboxPhotoId;if(!e)return;const t=Qn(e);if(!t)return;window.clearTimeout(Yr),Yr=null,xo=null,M.photos=M.photos.filter(r=>r.id!==e),t.sample||qp(e).catch(()=>{}),M.stationCount=hv(M.photos,M.stationCount),M.lightboxPhotoId=null,M.lightboxVideoToken+=1,gh(),vh({clearSource:!0}),t.videoUrl&&(URL.revokeObjectURL(t.videoUrl),t.videoUrl=null),window.clearTimeout(xs),xs=null,P.lightbox.classList.remove("is-open","from-gesture"),P.lightbox.setAttribute("aria-hidden","true"),document.activeElement===P.lightboxCaption&&P.lightboxCaption.blur(),Er();let n=yn(M.activeStation,0,M.stationCount-1);if(nl(M.photos,M.stationCount)[n]===0){const r=uv(M.photos,M.stationCount,n);n=r>=0?r:0}M.photos.length===0&&(k_(),cl({updateUrl:!0})),hl({focusStation:n,animated:!0}),M.photos.length>0&&nm(),xe(M.photos.length===0?"回忆已取下，可以随时添上新的回忆星":"这段回忆已从星星里取回")}function PC(){const e=Qn(M.lightboxPhotoId);e&&(xo=e.id,window.clearTimeout(Yr),Yr=window.setTimeout(()=>Rs(),420))}function LC(e){e.key==="Enter"&&(e.preventDefault(),P.lightboxCaption.blur(),Rs())}function IC(){P.prevStation.addEventListener("click",()=>{ne.rotateBy(Pc),vn()}),P.nextStation.addEventListener("click",()=>{ne.rotateBy(-Pc),vn()}),P.zoomOut.addEventListener("click",()=>{ne.zoomBy(1/1.16),vn()}),P.zoomIn.addEventListener("click",()=>{ne.zoomBy(1.16),vn()}),P.zoomReadout.addEventListener("click",()=>{ne.resetZoom(),vn()}),P.btnUpload.addEventListener("click",()=>{P.fileInput.click()}),P.fileInput.addEventListener("change",()=>{const e=P.fileInput.files;e&&e.length>0&&rm(e),P.fileInput.value=""}),P.enterCamera.addEventListener("click",SC),P.enterBrowse.addEventListener("click",()=>{im()||zo()}),P.startCamera.addEventListener("click",id),P.retryCamera.addEventListener("click",id),P.stopCamera.addEventListener("click",()=>Yn?.stop()),P.gestureSelectionStop.addEventListener("click",()=>Yn?.stop()),P.dismissCameraError.addEventListener("click",()=>{M.cameraPhase="idle",M.cameraError=null,io("idle")}),P.btnManage.addEventListener("click",B_),P.manageClose.addEventListener("click",()=>yr()),P.manageCancel.addEventListener("click",()=>yr()),P.manageDelete.addEventListener("click",X_),P.manageSelectAll.addEventListener("click",()=>{const e=M.photos.length>0&&M.manageSelection.size===M.photos.length;M.manageSelection=e?new Set:new Set(M.photos.map(t=>t.id)),O_()}),P.manageList.addEventListener("change",e=>{const t=e.target instanceof HTMLElement?e.target.closest(".manage-check"):null;if(!t)return;const n=t.closest(".manage-item"),i=n?.dataset.photoId;i&&(t.checked?M.manageSelection.add(i):M.manageSelection.delete(i),n.classList.toggle("is-selected",t.checked),td())}),P.manageModal.addEventListener("click",e=>{e.target===P.manageModal&&yr()}),P.btnGift.addEventListener("click",ed),P.enterGift.addEventListener("click",()=>{M.entranceOpen&&zo(),ed()}),P.giftClose.addEventListener("click",()=>yo()),P.giftCancel.addEventListener("click",()=>yo()),P.giftModal.addEventListener("click",e=>{e.target===P.giftModal&&yo()}),P.giftExport.addEventListener("click",V_),P.giftImport.addEventListener("click",G_),P.giftFileInput.addEventListener("change",H_),P.giftCloudCreate.addEventListener("click",()=>nd()),P.giftCloudNew.addEventListener("click",()=>nd()),P.giftCopy.addEventListener("click",async()=>{const e=await W_();M.cloud&&(M.cloudMessage=e?"链接已复制。这是当前树的快照；对方添加后需要再生成一条新链接发回来。":"浏览器没有允许自动复制，请点上面的输入框手动复制。",_n())}),P.btnMusic.addEventListener("click",N_),P.bgMusic?.addEventListener("error",gC),document.addEventListener("pointerdown",n1,{passive:!0}),document.addEventListener("keydown",n1),P.btnFullscreen.addEventListener("click",Z_),document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;P.btnFullscreen.title=e?"退出全屏":"全屏",P.btnFullscreen.setAttribute("aria-label",e?"退出全屏":"切换全屏")}),P.lightboxClose.addEventListener("click",()=>ji()),P.lightboxPrev.addEventListener("click",()=>tl(-1)),P.lightboxNext.addEventListener("click",()=>tl(1)),P.lightboxDelete.addEventListener("click",K_),P.lightboxCaption.addEventListener("input",PC),P.lightboxCaption.addEventListener("keydown",LC),P.lightboxCaption.addEventListener("blur",Rs),P.lightboxImg.addEventListener("pointerdown",AC),P.lightboxImg.addEventListener("pointermove",CC),P.lightboxImg.addEventListener("pointerup",a1),P.lightboxImg.addEventListener("pointercancel",a1),P.lightboxVideo.addEventListener("error",()=>{if(!P.lightboxVideo.getAttribute("src")||P.lightboxVideo.hidden)return;const e=Qn(M.lightboxPhotoId);!e||e.kind!=="video"||(M.lightboxVideoToken+=1,od(e),xe("这段视频在当前浏览器里播放不了，只能看到封面。",3600))}),P.lightbox.addEventListener("click",e=>{e.target===P.lightbox&&ji()}),P.stage.addEventListener("pointerdown",vn,!0),P.stage.addEventListener("wheel",vn,{capture:!0,passive:!0}),window.addEventListener("keydown",DC),window.addEventListener("dragenter",NC),window.addEventListener("dragover",FC),window.addEventListener("dragleave",OC),window.addEventListener("drop",BC),window.addEventListener("beforeunload",()=>Yn?.stop())}function DC(e){const t=e.target,n=t instanceof HTMLElement&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable||t===P.lightboxVideo);if(M.giftOpen){e.key==="Escape"&&(e.preventDefault(),yo());return}if(M.manageOpen){e.key==="Escape"&&(e.preventDefault(),yr());return}if(M.lightboxPhotoId){if(e.key==="Escape"){e.preventDefault(),ji();return}if(n)return;if(e.key==="c"||e.key==="C"){if(e.repeat)return;M.cameraPhase==="active"&&Yn?.stop();return}e.key==="ArrowLeft"?(e.preventDefault(),tl(-1)):e.key==="ArrowRight"&&(e.preventDefault(),tl(1));return}if(!(M.entranceOpen||n)&&!(e.ctrlKey||e.metaKey||e.altKey))if(e.key==="ArrowLeft")e.preventDefault(),ne.rotateBy(Pc),vn();else if(e.key==="ArrowRight")e.preventDefault(),ne.rotateBy(-Pc),vn();else if(e.key==="+"||e.key==="="){if(e.repeat)return;e.preventDefault(),ne.zoomBy(1.16),vn()}else if(e.key==="-"||e.key==="_"){if(e.repeat)return;e.preventDefault(),ne.zoomBy(1/1.16),vn()}else if(e.key==="ArrowUp")e.preventDefault(),ne.panByWorld(-.38),vn();else if(e.key==="ArrowDown")e.preventDefault(),ne.panByWorld(.38),vn();else if(e.key==="0")UC();else if(e.key==="u"||e.key==="U")e.repeat||P.fileInput.click();else if(e.key==="c"||e.key==="C"){if(e.repeat)return;M.cameraPhase==="active"?Yn?.stop():id()}else(e.key==="f"||e.key==="F")&&(e.repeat||Z_())}function UC(){ne.resetZoom(),vn()}async function Z_(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{xe("当前浏览器没有允许进入全屏。")}}function om(e){const t=e.dataTransfer?.types;return!!t&&Array.from(t).includes("Files")}function NC(e){om(e)&&(e.preventDefault(),Ua+=1,document.body.classList.add("is-dragging"))}function FC(e){om(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))}function OC(e){om(e)&&(Ua=Math.max(0,Ua-1),Ua===0&&document.body.classList.remove("is-dragging"))}function BC(e){e.dataTransfer&&(e.preventDefault(),Ua=0,document.body.classList.remove("is-dragging"),!(M.giftOpen||M.manageOpen)&&e.dataTransfer.files&&e.dataTransfer.files.length>0&&rm(e.dataTransfer.files))}function kC(e){console.error(e),P.boot&&(P.boot.classList.add("is-done"),P.boot.hidden=!0),P.fatal.classList.remove("is-hidden"),e&&/webgl|context/i.test(String(e.message))&&(P.fatalText.textContent="这个浏览器无法启动 3D 场景。请换用较新的 Edge、Chrome 或 Safari，并确认已开启硬件加速。")}function zC(){if(e1)return;e1=!0;let e=performance.now();const t=n=>{window.requestAnimationFrame(t);const i=Math.min(.05,Math.max(0,(n-e)/1e3));e=n,Yn?.update(n),ne.update(i,n/1e3,n),ne.render(),wC()};window.requestAnimationFrame(t)}async function VC(){M.musicEnabled=pC(),Zp(),await TC();const e=P_();M.giftMeta=yC(),M.cloud=null;const t=M.stationCount;ne=new FT(P.stage,{onStationChange:vC,onPhotoClick:xC,onPhotoMove:i1,onZoomChange:_C}),Yn=new dA({video:P.camVideo,canvas:P.camCanvas,onFrame:o1,onPhase:rd,onVideoSize:(n,i)=>{P.camMedia.style.aspectRatio=`${n} / ${i}`},onError:n=>{rd("error",n)}}),Yn.setPreviewEnabled(!1),IC(),M.stationCount=t,ne.applyPhotos(M.photos,t,{focusStation:0,immediate:!0,preserveStation:!1}),M.activeStation=ne.stationIndex,M.stationCount=ne.stationCount,M.uiStationCount=0,F_(M.stationCount,M.activeStation),I_(ne.targetScale),Er(),zC(),_n(),window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{P.boot.classList.add("is-done"),window.setTimeout(()=>{P.boot.hidden=!0},900)})}),M.debug&&(window.__xmas={stage:ne,camera:Yn,state:M,dom:P,refreshPhotos:hl,handleFiles:rm,openLightbox:sm,closeLightbox:ji,navigateLightbox:tl,removeCurrentPhoto:K_,finalizeCaption:Rs,openManageModal:B_,closeManageModal:yr,deleteSelectedPhotos:X_,openGiftModal:ed,closeGiftModal:yo,exportGift:V_,pickGiftFile:G_,handleGiftFileInput:H_,replaceTreeWithGift:tm,handleCloudCreate:nd,hydrateCloudFromUrl:s1,clearCloudState:cl,updateCloudUi:_n,toggleMusic:N_,startMusicIfEnabled:dh,zoomLightboxBy:q_,panLightboxByNormalized:sd,handleGestureFrame:o1,handlePhotoMove:i1}),e&&window.setTimeout(()=>{s1().catch(()=>{})},80)}VC().catch(kC);
