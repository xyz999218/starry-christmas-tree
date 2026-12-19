(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ld="180",ex=0,um=1,nx=2,r1=1,s1=2,or=3,Mr=0,bn=1,Pn=2,mr=0,zr=1,Ce=2,fm=3,dm=4,ix=5,us=100,rx=101,sx=102,ox=103,ax=104,lx=200,cx=201,hx=202,ux=203,Ru=204,Pu=205,fx=206,dx=207,px=208,mx=209,gx=210,vx=211,_x=212,xx=213,yx=214,Lu=0,Iu=1,Du=2,So=3,Uu=4,Nu=5,Fu=6,Ou=7,o1=0,Mx=1,Sx=2,Vr=0,a1=1,l1=2,c1=3,cd=4,h1=5,u1=6,f1=7,d1=300,bo=301,wo=302,fc=303,Bu=304,Dc=306,ur=1e3,ms=1001,ku=1002,Xn=1003,bx=1004,pl=1005,hi=1006,bh=1007,fr=1008,qi=1009,p1=1010,m1=1011,Fa=1012,hd=1013,Ss=1014,Gi=1015,Wi=1016,ud=1017,fd=1018,Oa=1020,g1=35902,v1=35899,_1=1021,x1=1022,Ti=1023,Ba=1026,ka=1027,dd=1028,pd=1029,y1=1030,md=1031,gd=1033,tc=33776,ec=33777,nc=33778,ic=33779,zu=35840,Vu=35841,Gu=35842,Hu=35843,Wu=36196,Xu=37492,Yu=37496,qu=37808,$u=37809,ju=37810,Ku=37811,Zu=37812,Ju=37813,Qu=37814,tf=37815,ef=37816,nf=37817,rf=37818,sf=37819,of=37820,af=37821,lf=36492,cf=36494,hf=36495,uf=36283,ff=36284,df=36285,pf=36286,wx=3200,Ex=3201,M1=0,Tx=1,Fr="",gn="srgb",Eo="srgb-linear",dc="linear",ye="srgb",Is=7680,pm=519,Ax=512,Cx=513,Rx=514,S1=515,Px=516,Lx=517,Ix=518,Dx=519,mf=35044,mm="300 es",Hi=2e3,pc=2001;class Go{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gm=1234567;const Aa=Math.PI/180,za=180/Math.PI;function Xi(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function vd(e,t){return(e%t+t)%t}function Ux(e,t,n,i,r){return i+(e-t)*(r-i)/(n-t)}function Nx(e,t,n){return e!==t?(n-e)/(t-e):0}function Ca(e,t,n){return(1-n)*e+n*t}function Fx(e,t,n,i){return Ca(e,t,1-Math.exp(-n*i))}function Ox(e,t=1){return t-Math.abs(vd(e,t*2)-t)}function Bx(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function kx(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function zx(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Vx(e,t){return e+Math.random()*(t-e)}function Gx(e){return e*(.5-Math.random())}function Hx(e){e!==void 0&&(gm=e);let t=gm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wx(e){return e*Aa}function Xx(e){return e*za}function Yx(e){return(e&e-1)===0&&e!==0}function qx(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function $x(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function jx(e,t,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":e.set(a*h,l*u,l*f,a*c);break;case"YZY":e.set(l*f,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*f,a*h,a*c);break;case"XZX":e.set(a*h,l*g,l*d,a*c);break;case"YXY":e.set(l*d,a*h,l*g,a*c);break;case"ZYZ":e.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Me(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const _d={DEG2RAD:Aa,RAD2DEG:za,generateUUID:Xi,clamp:re,euclideanModulo:vd,mapLinear:Ux,inverseLerp:Nx,lerp:Ca,damp:Fx,pingpong:Ox,smoothstep:Bx,smootherstep:kx,randInt:zx,randFloat:Vx,randFloatSpread:Gx,seededRandom:Hx,degToRad:Wx,radToDeg:Xx,isPowerOfTwo:Yx,ceilPowerOfTwo:qx,floorPowerOfTwo:$x,setQuaternionFromProperEuler:jx,normalize:Me,denormalize:wi};class st{constructor(t=0,n=0){st.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ho{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=d,t[n+2]=g,t[n+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),A=Math.atan2(C,p*S);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}const y=a*S;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[n]=a*g+h*u+l*d-c*f,t[n+1]=l*g+h*f+c*u-a*d,t[n+2]=c*g+h*d+a*f-l*u,t[n+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*r+n*this._y,this._z=d*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,n=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(vm.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(vm.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wh=new D,vm=new Ho;class ne{constructor(t,n,i,r,s,o,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],S=r[1],M=r[4],y=r[7],C=r[2],A=r[5],R=r[8];return s[0]=o*v+a*S+l*C,s[3]=o*m+a*M+l*A,s[6]=o*p+a*y+l*R,s[1]=c*v+h*S+u*C,s[4]=c*m+h*M+u*A,s[7]=c*p+h*y+u*R,s[2]=f*v+d*S+g*C,s[5]=f*m+d*M+g*A,s[8]=f*p+d*y+g*R,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=n*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(a*i-r*o)*v,t[3]=f*v,t[4]=(h*n-r*l)*v,t[5]=(r*s-a*n)*v,t[6]=d*v,t[7]=(i*l-c*n)*v,t[8]=(o*n-i*s)*v,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Eh.makeScale(t,n)),this}rotate(t){return this.premultiply(Eh.makeRotation(-t)),this}translate(t,n){return this.premultiply(Eh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Eh=new ne;function b1(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Va(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Kx(){const e=Va("canvas");return e.style.display="block",e}const _m={};function Ga(e){e in _m||(_m[e]=!0,console.warn(e))}function Zx(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const xm=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jx(){const e={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fr?dc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ga("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ga("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Eo]:{primaries:t,whitePoint:i,transfer:dc,toXYZ:xm,fromXYZ:ym,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:xm,fromXYZ:ym,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),e}const he=Jx();function gr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function uo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let Ds;class Qx{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=Va("canvas")),Ds.width=t.width,Ds.height=t.height;const r=Ds.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Va("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gr(n[i]/255)*255):n[i]=gr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ty=0;class xd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Th(r[o].image)):s.push(Th(r[o]))}else s=Th(r);i.url=s}return n||(t.images[this.uuid]=i),i}}function Th(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Qx.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ey=0;const Ah=new D;class fn extends Go{constructor(t=fn.DEFAULT_IMAGE,n=fn.DEFAULT_MAPPING,i=ms,r=ms,s=hi,o=fr,a=Ti,l=qi,c=fn.DEFAULT_ANISOTROPY,h=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Xi(),this.name="",this.source=new xd(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==d1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ur:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case ku:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ur:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case ku:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=d1;fn.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,n=0,i=0,r=1){we.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,y=(d+1)/2,C=(p+1)/2,A=(h+f)/4,R=(u+v)/4,P=(g+m)/4;return M>y&&M>C?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=R/i):y>C?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=P/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=R/s,r=P/s),this.set(i,r,s,n),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ny extends Go{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new we(0,0,t,n),this.scissorTest=!1,this.viewport=new we(0,0,t,n);const r={width:t,height:n,depth:i.depth},s=new fn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},t.textures[n].image);this.textures[n].source=new xd(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends ny{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class w1 extends fn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class iy extends fn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As{constructor(t=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(xi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(xi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=xi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(s,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),gl.subVectors(this.max,na),Us.subVectors(t.a,na),Ns.subVectors(t.b,na),Fs.subVectors(t.c,na),Tr.subVectors(Ns,Us),Ar.subVectors(Fs,Ns),es.subVectors(Us,Fs);let n=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-es.z,es.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,es.z,0,-es.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-es.y,es.x,0];return!Ch(n,Us,Ns,Fs,gl)||(n=[1,0,0,0,1,0,0,0,1],!Ch(n,Us,Ns,Fs,gl))?!1:(vl.crossVectors(Tr,Ar),n=[vl.x,vl.y,vl.z],Ch(n,Us,Ns,Fs,gl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const tr=[new D,new D,new D,new D,new D,new D,new D,new D],xi=new D,ml=new As,Us=new D,Ns=new D,Fs=new D,Tr=new D,Ar=new D,es=new D,na=new D,gl=new D,vl=new D,ns=new D;function Ch(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){ns.fromArray(e,s);const a=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),l=t.dot(ns),c=n.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ry=new As,ia=new D,Rh=new D;class Cs{constructor(t=new D,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):ry.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);const n=ia.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ia,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Rh)),this.expandByPoint(ia.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const er=new D,Ph=new D,_l=new D,Cr=new D,Lh=new D,xl=new D,Ih=new D;class Uc{constructor(t=new D,n=new D(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,er)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=er.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(er.copy(this.origin).addScaledVector(this.direction,n),er.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Ph.copy(t).add(n).multiplyScalar(.5),_l.copy(n).sub(t).normalize(),Cr.copy(this.origin).sub(Ph);const s=t.distanceTo(n)*.5,o=-this.direction.dot(_l),a=Cr.dot(this.direction),l=-Cr.dot(_l),c=Cr.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ph).addScaledVector(_l,f),d}intersectSphere(t,n){er.subVectors(t.center,this.origin);const i=er.dot(this.direction),r=er.dot(er)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,er)!==null}intersectTriangle(t,n,i,r,s){Lh.subVectors(n,t),xl.subVectors(i,t),Ih.crossVectors(Lh,xl);let o=this.direction.dot(Ih),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cr.subVectors(this.origin,t);const l=a*this.direction.dot(xl.crossVectors(Cr,xl));if(l<0)return null;const c=a*this.direction.dot(Lh.cross(Cr));if(c<0||l+c>o)return null;const h=-a*Cr.dot(Ih);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,n,i,r,s,o,a,l,c,h,u,f,d,g,v,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,v,m)}set(t,n,i,r,s,o,a,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,r=1/Os.setFromMatrixColumn(t,0).length(),s=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=d+g*c,n[5]=f-v*c,n[9]=-a*l,n[2]=v-f*c,n[6]=g+d*c,n[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;n[0]=f+v*a,n[4]=g*a-d,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=d*a-g,n[6]=v+f*a,n[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;n[0]=f-v*a,n[4]=-o*u,n[8]=g+d*a,n[1]=d+g*a,n[5]=o*h,n[9]=v-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;n[0]=l*h,n[4]=g*c-d,n[8]=f*c+v,n[1]=l*u,n[5]=v*c+f,n[9]=d*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;n[0]=l*h,n[4]=v-f*u,n[8]=g*u+d,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*u+g,n[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=f*u+v,n[5]=o*h,n[9]=d*u-g,n[2]=g*u-d,n[6]=a*h,n[10]=v*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sy,t,oy)}lookAt(t,n,i){const r=this.elements;return Bn.subVectors(t,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Rr.crossVectors(i,Bn),Rr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Rr.crossVectors(i,Bn)),Rr.normalize(),yl.crossVectors(Bn,Rr),r[0]=Rr.x,r[4]=yl.x,r[8]=Bn.x,r[1]=Rr.y,r[5]=yl.y,r[9]=Bn.y,r[2]=Rr.z,r[6]=yl.z,r[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],S=i[3],M=i[7],y=i[11],C=i[15],A=r[0],R=r[4],P=r[8],w=r[12],_=r[1],I=r[5],N=r[9],B=r[13],H=r[2],O=r[6],W=r[10],X=r[14],k=r[3],Q=r[7],rt=r[11],ot=r[15];return s[0]=o*A+a*_+l*H+c*k,s[4]=o*R+a*I+l*O+c*Q,s[8]=o*P+a*N+l*W+c*rt,s[12]=o*w+a*B+l*X+c*ot,s[1]=h*A+u*_+f*H+d*k,s[5]=h*R+u*I+f*O+d*Q,s[9]=h*P+u*N+f*W+d*rt,s[13]=h*w+u*B+f*X+d*ot,s[2]=g*A+v*_+m*H+p*k,s[6]=g*R+v*I+m*O+p*Q,s[10]=g*P+v*N+m*W+p*rt,s[14]=g*w+v*B+m*X+p*ot,s[3]=S*A+M*_+y*H+C*k,s[7]=S*R+M*I+y*O+C*Q,s[11]=S*P+M*N+y*W+C*rt,s[15]=S*w+M*B+y*X+C*ot,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+v*(+n*l*d-n*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+n*c*u-n*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-n*l*u+n*a*f+r*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,C=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,A=n*S+i*M+r*y+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=S*R,t[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*R,t[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*R,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*R,t[4]=M*R,t[5]=(h*m*s-g*f*s+g*r*d-n*m*d-h*r*p+n*f*p)*R,t[6]=(g*l*s-o*m*s-g*r*c+n*m*c+o*r*p-n*l*p)*R,t[7]=(o*f*s-h*l*s+h*r*c-n*f*c-o*r*d+n*l*d)*R,t[8]=y*R,t[9]=(g*u*s-h*v*s-g*i*d+n*v*d+h*i*p-n*u*p)*R,t[10]=(o*v*s-g*a*s+g*i*c-n*v*c-o*i*p+n*a*p)*R,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*d-n*a*d)*R,t[12]=C*R,t[13]=(h*v*r-g*u*r+g*i*f-n*v*f-h*i*m+n*u*m)*R,t[14]=(g*a*r-o*v*r-g*i*l+n*v*l+o*i*m-n*a*m)*R,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*f+n*a*f)*R,this}scale(t){const n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,S=l*c,M=l*h,y=l*u,C=i.x,A=i.y,R=i.z;return r[0]=(1-(v+p))*C,r[1]=(d+y)*C,r[2]=(g-M)*C,r[3]=0,r[4]=(d-y)*A,r[5]=(1-(f+p))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(g+M)*R,r[9]=(m-S)*R,r[10]=(1-(f+v))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){const r=this.elements;let s=Os.set(r[0],r[1],r[2]).length();const o=Os.set(r[4],r[5],r[6]).length(),a=Os.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],yi.copy(this);const c=1/s,h=1/o,u=1/a;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,n.setFromRotationMatrix(yi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=Hi,l=!1){const c=this.elements,h=2*s/(n-t),u=2*s/(i-r),f=(n+t)/(n-t),d=(i+r)/(i-r);let g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===Hi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===pc)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=Hi,l=!1){const c=this.elements,h=2/(n-t),u=2/(i-r),f=-(n+t)/(n-t),d=-(i+r)/(i-r);let g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===Hi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===pc)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Os=new D,yi=new me,sy=new D(0,0,0),oy=new D(1,1,1),Rr=new D,yl=new D,Bn=new D,Mm=new me,Sm=new Ho;class $i{constructor(t=0,n=0,i=0,r=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Mm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class yd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ay=0;const bm=new D,Bs=new Ho,nr=new me,Ml=new D,ra=new D,ly=new D,cy=new Ho,wm=new D(1,0,0),Em=new D(0,1,0),Tm=new D(0,0,1),Am={type:"added"},hy={type:"removed"},ks={type:"childadded",child:null},Dh={type:"childremoved",child:null};class Ze extends Go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new D,n=new $i,i=new Ho,r=new D(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new ne}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Bs.setFromAxisAngle(t,n),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,n){return Bs.setFromAxisAngle(t,n),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(wm,t)}rotateY(t){return this.rotateOnAxis(Em,t)}rotateZ(t){return this.rotateOnAxis(Tm,t)}translateOnAxis(t,n){return bm.copy(t).applyQuaternion(this.quaternion),this.position.add(bm.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(wm,t)}translateY(t){return this.translateOnAxis(Em,t)}translateZ(t){return this.translateOnAxis(Tm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ml.copy(t):Ml.set(t,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(ra,Ml,this.up):nr.lookAt(Ml,ra,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(nr),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Am),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(hy),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nr.multiply(t.parent.matrixWorld)),t.applyMatrix4(nr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Am),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,ly),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,cy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ze.DEFAULT_UP=new D(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new D,ir=new D,Uh=new D,rr=new D,zs=new D,Vs=new D,Cm=new D,Nh=new D,Fh=new D,Oh=new D,Bh=new we,kh=new we,zh=new we;class li{constructor(t=new D,n=new D,i=new D){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),Mi.subVectors(t,n),r.cross(Mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){Mi.subVectors(r,n),ir.subVectors(i,n),Uh.subVectors(t,n);const o=Mi.dot(Mi),a=Mi.dot(ir),l=Mi.dot(Uh),c=ir.dot(ir),h=ir.dot(Uh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return Bh.setScalar(0),kh.setScalar(0),zh.setScalar(0),Bh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Bh,s.x),o.addScaledVector(kh,s.y),o.addScaledVector(zh,s.z),o}static isFrontFacing(t,n,i,r){return Mi.subVectors(i,n),ir.subVectors(t,n),Mi.cross(ir).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Mi.cross(ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return li.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return li.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,r=this.b,s=this.c;let o,a;zs.subVectors(r,i),Vs.subVectors(s,i),Nh.subVectors(t,i);const l=zs.dot(Nh),c=Vs.dot(Nh);if(l<=0&&c<=0)return n.copy(i);Fh.subVectors(t,r);const h=zs.dot(Fh),u=Vs.dot(Fh);if(h>=0&&u<=h)return n.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(zs,o);Oh.subVectors(t,s);const d=zs.dot(Oh),g=Vs.dot(Oh);if(g>=0&&d<=g)return n.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Vs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Cm.subVectors(s,r),a=(u-h)/(u-h+(d-g)),n.copy(r).addScaledVector(Cm,a);const p=1/(m+v+f);return o=v*p,a=f*p,n.copy(i).addScaledVector(zs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const E1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function Vh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Gt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=he.workingColorSpace){if(t=vd(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Vh(o,s,t+1/3),this.g=Vh(o,s,t),this.b=Vh(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,n=gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=gn){const i=E1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return he.workingToColorSpace(pn.copy(this),t),Math.round(re(pn.r*255,0,255))*65536+Math.round(re(pn.g*255,0,255))*256+Math.round(re(pn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(pn.copy(this),n);const i=pn.r,r=pn.g,s=pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(pn.copy(this),n),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=gn){he.workingToColorSpace(pn.copy(this),t);const n=pn.r,i=pn.g,r=pn.b;return t!==gn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(Pr),this.setHSL(Pr.h+t,Pr.s+n,Pr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Pr),t.getHSL(Sl);const i=Ca(Pr.h,Sl.h,n),r=Ca(Pr.s,Sl.s,n),s=Ca(Pr.l,Sl.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Gt;Gt.NAMES=E1;let uy=0;class jr extends Go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=zr,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Pu,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(i.blending=this.blending),this.side!==Mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ru&&(i.blendSrc=this.blendSrc),this.blendDst!==Pu&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ci extends jr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=o1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new D,bl=new st;let fy=0;class ve{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fy++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=mf,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)bl.fromBufferAttribute(this,n),bl.applyMatrix3(t),this.setXY(n,bl.x,bl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix3(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix4(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyNormalMatrix(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.transformDirection(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=wi(n,this.array)),n}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=wi(n,this.array)),n}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=wi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=wi(n,this.array)),n}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mf&&(t.usage=this.usage),t}}class T1 extends ve{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class A1 extends ve{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class de extends ve{constructor(t,n,i){super(new Float32Array(t),n,i)}}let dy=0;const ei=new me,Gh=new Ze,Gs=new D,kn=new As,sa=new As,ln=new D;class Fe extends Go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b1(t)?A1:T1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ne().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,n,i){return ei.makeTranslation(t,n,i),this.applyMatrix4(ei),this}scale(t,n,i){return ei.makeScale(t,n,i),this.applyMatrix4(ei),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(i,3))}else{const i=Math.min(t.length,n.count);for(let r=0;r<i;r++){const s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(kn.min,sa.min),kn.expandByPoint(ln),ln.addVectors(kn.max,sa.max),kn.expandByPoint(ln)):(kn.expandByPoint(sa.min),kn.expandByPoint(sa.max))}kn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)ln.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ln));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),ln.add(Gs)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;const c=new D,h=new D,u=new D,f=new st,d=new st,g=new st,v=new D,m=new D;function p(P,w,_){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,_),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(v),a[w].add(v),a[_].add(v),l[P].add(m),l[w].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,w=S.length;P<w;++P){const _=S[P],I=_.start,N=_.count;for(let B=I,H=I+N;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new D,y=new D,C=new D,A=new D;function R(P){C.fromBufferAttribute(r,P),A.copy(C);const w=a[P];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),y.crossVectors(A,w);const I=y.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,w=S.length;P<w;++P){const _=S[P],I=_.start,N=_.count;for(let B=I,H=I+N;B<H;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,v),o.fromBufferAttribute(n,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)ln.fromBufferAttribute(t,n),ln.normalize(),t.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Fe,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rm=new me,is=new Uc,wl=new Cs,Pm=new D,El=new D,Tl=new D,Al=new D,Hh=new D,Cl=new D,Lm=new D,Rl=new D;class le extends Ze{constructor(t=new Fe,n=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Cl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Hh.fromBufferAttribute(u,t),o?Cl.addScaledVector(Hh,h):Cl.addScaledVector(Hh.sub(n),h))}n.add(Cl)}return n}raycast(t,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),is.copy(t.ray).recast(t.near),!(wl.containsPoint(is.origin)===!1&&(is.intersectSphere(wl,Pm)===null||is.origin.distanceToSquared(Pm)>(t.far-t.near)**2))&&(Rm.copy(s).invert(),is.copy(t.ray).applyMatrix4(Rm),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,is)))}_computeIntersections(t,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,C=M;y<C;y+=3){const A=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);r=Pl(this,p,t,i,c,h,u,A,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);r=Pl(this,o,t,i,c,h,u,S,M,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,C=M;y<C;y+=3){const A=y,R=y+1,P=y+2;r=Pl(this,p,t,i,c,h,u,A,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const S=m,M=m+1,y=m+2;r=Pl(this,o,t,i,c,h,u,S,M,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function py(e,t,n,i,r,s,o,a){let l;if(t.side===bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Mr,a),l===null)return null;Rl.copy(a),Rl.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(Rl);return c<n.near||c>n.far?null:{distance:c,point:Rl.clone(),object:e}}function Pl(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,El),e.getVertexPosition(l,Tl),e.getVertexPosition(c,Al);const h=py(e,t,n,i,El,Tl,Al,Lm);if(h){const u=new D;li.getBarycoord(Lm,El,Tl,Al,u),r&&(h.uv=li.getInterpolatedAttribute(r,a,l,c,u,new st)),s&&(h.uv1=li.getInterpolatedAttribute(s,a,l,c,u,new st)),o&&(h.normal=li.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};li.getNormal(El,Tl,Al,f.normal),h.face=f,h.barycoord=u}return h}class Wo extends Fe{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,n,t,o,s,0),g("z","y","x",1,-1,i,n,-t,o,s,1),g("x","z","y",1,1,t,i,n,r,o,2),g("x","z","y",1,-1,t,i,-n,r,o,3),g("x","y","z",1,-1,t,n,i,r,s,4),g("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(v,m,p,S,M,y,C,A,R,P,w){const _=y/R,I=C/P,N=y/2,B=C/2,H=A/2,O=R+1,W=P+1;let X=0,k=0;const Q=new D;for(let rt=0;rt<W;rt++){const ot=rt*I-B;for(let xt=0;xt<O;xt++){const gt=xt*_-N;Q[v]=gt*S,Q[m]=ot*M,Q[p]=H,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(xt/R),u.push(1-rt/P),X+=1}}for(let rt=0;rt<P;rt++)for(let ot=0;ot<R;ot++){const xt=f+ot+O*rt,gt=f+ot+O*(rt+1),Lt=f+(ot+1)+O*(rt+1),bt=f+(ot+1)+O*rt;l.push(xt,gt,bt),l.push(gt,Lt,bt),k+=6}a.addGroup(d,k,w),d+=k,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function To(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function Sn(e){const t={};for(let n=0;n<e.length;n++){const i=To(e[n]);for(const r in i)t[r]=i[r]}return t}function my(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function C1(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Ha={clone:To,merge:Sn};var gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends jr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gy,this.fragmentShader=vy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=To(t.uniforms),this.uniformsGroups=my(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class R1 extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new D,Im=new st,Dm=new st;class Hn extends R1{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z)}getViewSize(t,n){return this.getViewBounds(t,Im,Dm),n.subVectors(Dm,Im)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Hs=-90,Ws=1;class _y extends Ze{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Hn(Hs,Ws,t,n);r.layers=this.layers,this.add(r);const s=new Hn(Hs,Ws,t,n);s.layers=this.layers,this.add(s);const o=new Hn(Hs,Ws,t,n);o.layers=this.layers,this.add(o);const a=new Hn(Hs,Ws,t,n);a.layers=this.layers,this.add(a);const l=new Hn(Hs,Ws,t,n);l.layers=this.layers,this.add(l);const c=new Hn(Hs,Ws,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class P1 extends fn{constructor(t=[],n=bo,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xy extends di{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new P1(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wo(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:mr});s.uniforms.tEquirect.value=n;const o=new le(r,s),a=n.minFilter;return n.minFilter===fr&&(n.minFilter=hi),new _y(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}}class un extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yy={type:"move"};class Wh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=n.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new un;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class Md{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=n}clone(){return new Md(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class My extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Sy{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mn=new D;class mc{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyMatrix4(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyNormalMatrix(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.transformDirection(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=wi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=wi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=wi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=wi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ve(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new mc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ui extends jr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xs;const oa=new D,Ys=new D,qs=new D,$s=new st,aa=new st,L1=new me,Ll=new D,la=new D,Il=new D,Um=new st,Xh=new st,Nm=new st;class Ai extends Ze{constructor(t=new ui){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new Fe;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sy(n,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new mc(i,3,0,!1)),Xs.setAttribute("uv",new mc(i,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new st(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),L1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-qs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Dl(Ll.set(-.5,-.5,0),qs,o,Ys,r,s),Dl(la.set(.5,-.5,0),qs,o,Ys,r,s),Dl(Il.set(.5,.5,0),qs,o,Ys,r,s),Um.set(0,0),Xh.set(1,0),Nm.set(1,1);let a=t.ray.intersectTriangle(Ll,la,Il,!1,oa);if(a===null&&(Dl(la.set(-.5,.5,0),qs,o,Ys,r,s),Xh.set(0,1),a=t.ray.intersectTriangle(Ll,Il,la,!1,oa),a===null))return;const l=t.ray.origin.distanceTo(oa);l<t.near||l>t.far||n.push({distance:l,point:oa.clone(),uv:li.getInterpolation(oa,Ll,la,Il,Um,Xh,Nm,new st),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Dl(e,t,n,i,r,s){$s.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(aa.x=s*$s.x-r*$s.y,aa.y=r*$s.x+s*$s.y):aa.copy($s),e.copy(t),e.x+=aa.x,e.y+=aa.y,e.applyMatrix4(L1)}class by extends fn{constructor(t=null,n=1,i=1,r,s,o,a,l,c=Xn,h=Xn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fm extends ve{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const js=new me,Om=new me,Ul=[],Bm=new As,wy=new me,ca=new le,ha=new Cs;class ua extends le{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Fm(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,wy)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new As),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,js),Bm.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Bm)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,js),ha.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(ha)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,n){const i=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),t.ray.intersectsSphere(ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,js),Om.multiplyMatrices(i,js),ca.matrixWorld=Om,ca.raycast(t,Ul);for(let o=0,a=Ul.length;o<a;o++){const l=Ul[o];l.instanceId=s,l.object=this,n.push(l)}Ul.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Fm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new by(new Float32Array(r*this.count),r,this.count,dd,Gi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yh=new D,Ey=new D,Ty=new ne;class ls{constructor(t=new D(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const r=Yh.subVectors(i,n).cross(Ey.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Yh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Ty.getNormalMatrix(t),r=this.coplanarPoint(Yh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new Cs,Ay=new st(.5,.5),Nl=new D;class Sd{constructor(t=new ls,n=new ls,i=new ls,r=new ls,s=new ls,o=new ls){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Hi,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],S=s[12],M=s[13],y=s[14],C=s[15];if(r[0].setComponents(c-o,d-h,p-g,C-S).normalize(),r[1].setComponents(c+o,d+h,p+g,C+S).normalize(),r[2].setComponents(c+a,d+u,p+v,C+M).normalize(),r[3].setComponents(c-a,d-u,p-v,C-M).normalize(),i)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,d-f,p-m,C-y).normalize();else if(r[4].setComponents(c-l,d-f,p-m,C-y).normalize(),n===Hi)r[5].setComponents(c+l,d+f,p+m,C+y).normalize();else if(n===pc)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);const n=Ay.distanceTo(t.center);return rs.radius=.7071067811865476+n,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){const n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Nl.x=r.normal.x>0?t.max.x:t.min.x,Nl.y=r.normal.y>0?t.max.y:t.min.y,Nl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class I1 extends jr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gc=new D,vc=new D,km=new me,fa=new Uc,Fl=new Cs,qh=new D,zm=new D;class Cy extends Ze{constructor(t=new Fe,n=new I1){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)gc.fromBufferAttribute(n,r-1),vc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=gc.distanceTo(vc);t.setAttribute("lineDistance",new de(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(r),Fl.radius+=s,t.ray.intersectsSphere(Fl)===!1)return;km.copy(r).invert(),fa.copy(t.ray).applyMatrix4(km);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),S=h.getX(v+1),M=Ol(this,t,fa,l,p,S,v);M&&n.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=Ol(this,t,fa,l,v,m,g-1);p&&n.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=Ol(this,t,fa,l,v,v+1,v);p&&n.push(p)}if(this.isLineLoop){const v=Ol(this,t,fa,l,g-1,d,g-1);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ol(e,t,n,i,r,s,o){const a=e.geometry.attributes.position;if(gc.fromBufferAttribute(a,r),vc.fromBufferAttribute(a,s),n.distanceSqToSegment(gc,vc,qh,zm)>i)return;qh.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(qh);if(!(c<t.near||c>t.far))return{distance:c,point:zm.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}class D1 extends jr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vm=new me,gf=new Uc,Bl=new Cs,kl=new D;class oi extends Ze{constructor(t=new Fe,n=new D1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(r),Bl.radius+=s,t.ray.intersectsSphere(Bl)===!1)return;Vm.copy(r).invert(),gf.copy(t.ray).applyMatrix4(Vm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);kl.fromBufferAttribute(u,m),Gm(kl,m,l,r,t,n,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)kl.fromBufferAttribute(u,g),Gm(kl,g,l,r,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Gm(e,t,n,i,r,s,o){const a=gf.distanceSqToPoint(e);if(a<n){const l=new D;gf.closestPointToPoint(e,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class U1 extends fn{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class N1 extends fn{constructor(t,n,i=Ss,r,s,o,a=Xn,l=Xn,c,h=Ba,u=1){if(h!==Ba&&h!==ka)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class F1 extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class bd extends Fe{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new D,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=n;u++,f+=3){const d=i+u/n*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wd extends Fe{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(s.slice(),3)),this.setAttribute("uv",new de(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new D,y=new D,C=new D;for(let A=0;A<n.length;A+=3)d(n[A+0],M),d(n[A+1],y),d(n[A+2],C),l(M,y,C,S)}function l(S,M,y,C){const A=C+1,R=[];for(let P=0;P<=A;P++){R[P]=[];const w=S.clone().lerp(y,P/A),_=M.clone().lerp(y,P/A),I=A-P;for(let N=0;N<=I;N++)N===0&&P===A?R[P][N]=w:R[P][N]=w.clone().lerp(_,N/I)}for(let P=0;P<A;P++)for(let w=0;w<2*(A-P)-1;w++){const _=Math.floor(w/2);w%2===0?(f(R[P][_+1]),f(R[P+1][_]),f(R[P][_])):(f(R[P][_+1]),f(R[P+1][_+1]),f(R[P+1][_]))}}function c(S){const M=new D;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(S),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function h(){const S=new D;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];const y=m(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(y,1-C)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const M=o[S+0],y=o[S+2],C=o[S+4],A=Math.max(M,y,C),R=Math.min(M,y,C);A>.9&&R<.1&&(M<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function d(S,M){const y=S*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){const S=new D,M=new D,y=new D,C=new D,A=new st,R=new st,P=new st;for(let w=0,_=0;w<s.length;w+=9,_+=6){S.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),A.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),P.set(o[_+4],o[_+5]),C.copy(S).add(M).add(y).divideScalar(3);const I=m(C);v(A,_+0,S,I),v(R,_+2,M,I),v(P,_+4,y,I)}}function v(S,M,y,C){C<0&&S.x===1&&(o[M]=S.x-1),y.x===0&&y.z===0&&(o[M]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wd(t.vertices,t.indices,t.radius,t.details)}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,n){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new st:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){const i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new me;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(re(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(re(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ed extends Zi{constructor(t=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new st){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ry extends Ed{constructor(t,n,i,r,s,o){super(t,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Td(){let e=0,t=0,n=0,i=0;function r(s,o,a,l){e=s,t=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return e+t*s+n*o+i*a}}}const zl=new D,$h=new Td,jh=new Td,Kh=new Td;class Py extends Zi{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new D){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(zl.subVectors(r[0],r[1]).add(r[0]),c=zl);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(zl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=zl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$h.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),jh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Kh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),jh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set($h.calc(l),jh.calc(l),Kh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hm(e,t,n,i,r){const s=(i-t)*.5,o=(r-n)*.5,a=e*e,l=e*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*e+n}function Ly(e,t){const n=1-e;return n*n*t}function Iy(e,t){return 2*(1-e)*e*t}function Dy(e,t){return e*e*t}function Ra(e,t,n,i){return Ly(e,t)+Iy(e,n)+Dy(e,i)}function Uy(e,t){const n=1-e;return n*n*n*t}function Ny(e,t){const n=1-e;return 3*n*n*e*t}function Fy(e,t){return 3*(1-e)*e*e*t}function Oy(e,t){return e*e*e*t}function Pa(e,t,n,i,r){return Uy(e,t)+Ny(e,n)+Fy(e,i)+Oy(e,r)}class O1 extends Zi{constructor(t=new st,n=new st,i=new st,r=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new st){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(t,r.x,s.x,o.x,a.x),Pa(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class By extends Zi{constructor(t=new D,n=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new D){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Pa(t,r.x,s.x,o.x,a.x),Pa(t,r.y,s.y,o.y,a.y),Pa(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class B1 extends Zi{constructor(t=new st,n=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new st){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new st){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ky extends Zi{constructor(t=new D,n=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new D){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new D){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k1 extends Zi{constructor(t=new st,n=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new st){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(t,r.x,s.x,o.x),Ra(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zy extends Zi{constructor(t=new D,n=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new D){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(t,r.x,s.x,o.x),Ra(t,r.y,s.y,o.y),Ra(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z1 extends Zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new st){const i=n,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Hm(a,l.x,c.x,h.x,u.x),Hm(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new st().fromArray(r))}return this}}var vf=Object.freeze({__proto__:null,ArcCurve:Ry,CatmullRomCurve3:Py,CubicBezierCurve:O1,CubicBezierCurve3:By,EllipseCurve:Ed,LineCurve:B1,LineCurve3:ky,QuadraticBezierCurve:k1,QuadraticBezierCurve3:zy,SplineCurve:z1});class Vy extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vf[i](n,t))}return this}getPoint(t,n){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(new vf[r.type]().fromJSON(r))}return this}}class Wm extends Vy{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const i=new B1(this.currentPoint.clone(),new st(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,r){const s=new k1(this.currentPoint.clone(),new st(t,n),new st(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,n,i,r,s,o){const a=new O1(this.currentPoint.clone(),new st(t,n),new st(i,r),new st(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),i=new z1(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,n+l,i,r,s,o),this}absarc(t,n,i,r,s,o){return this.absellipse(t,n,i,i,r,s,o),this}ellipse(t,n,i,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,r,s,o,a,l),this}absellipse(t,n,i,r,s,o,a,l){const c=new Ed(t,n,i,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nc extends Wm{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(new Wm().fromJSON(r))}return this}}function Gy(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let s=V1(e,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=qy(e,t,s,n)),e.length>80*n){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=n;f<r;f+=n){const d=e[f],g=e[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Wa(s,o,n,a,l,c,0),o}function V1(e,t,n,i,r){let s;if(r===rM(e,t,n,i)>0)for(let o=t;o<n;o+=i)s=Xm(o/i|0,e[o],e[o+1],s);else for(let o=n-i;o>=t;o-=i)s=Xm(o/i|0,e[o],e[o+1],s);return s&&Ao(s,s.next)&&(Ya(s),s=s.next),s}function bs(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Ao(n,n.next)||Ge(n.prev,n,n.next)===0)){if(Ya(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Wa(e,t,n,i,r,s,o){if(!e)return;!o&&s&&Jy(e,i,r,s);let a=e;for(;e.prev!==e.next;){const l=e.prev,c=e.next;if(s?Wy(e,i,r,s):Hy(e)){t.push(l.i,e.i,c.i),Ya(e),e=c.next,a=c.next;continue}if(e=c,e===a){o?o===1?(e=Xy(bs(e),t),Wa(e,t,n,i,r,s,2)):o===2&&Yy(e,t,n,i,r,s):Wa(bs(e),t,n,i,r,s,1);break}}}function Hy(e){const t=e.prev,n=e,i=e.next;if(Ge(t,n,i)>=0)return!1;const r=t.x,s=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ba(r,a,s,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wy(e,t,n,i){const r=e.prev,s=e,o=e.next;if(Ge(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=_f(d,g,t,n,i),S=_f(v,m,t,n,i);let M=e.prevZ,y=e.nextZ;for(;M&&M.z>=p&&y&&y.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&ba(a,h,l,u,c,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ba(a,h,l,u,c,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&ba(a,h,l,u,c,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ba(a,h,l,u,c,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xy(e,t){let n=e;do{const i=n.prev,r=n.next.next;!Ao(i,r)&&H1(i,n,n.next,r)&&Xa(i,r)&&Xa(r,i)&&(t.push(i.i,n.i,r.i),Ya(n),Ya(n.next),n=e=r),n=n.next}while(n!==e);return bs(n)}function Yy(e,t,n,i,r,s){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eM(o,a)){let l=W1(o,a);o=bs(o,o.next),l=bs(l,l.next),Wa(o,t,n,i,r,s,0),Wa(l,t,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==e)}function qy(e,t,n,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,l=s<o-1?t[s+1]*i:e.length,c=V1(e,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(tM(c))}r.sort($y);for(let s=0;s<r.length;s++)n=jy(r[s],n);return n}function $y(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){const i=(e.next.y-e.y)/(e.next.x-e.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}return n}function jy(e,t){const n=Ky(e,t);if(!n)return t;const i=W1(n,e);return bs(i,i.next),bs(n,n.next)}function Ky(e,t){let n=t;const i=e.x,r=e.y;let s=-1/0,o;if(Ao(e,n))return n;do{if(Ao(e,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,o=n.x<n.next.x?n:n.next,u===i))return o}n=n.next}while(n!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&G1(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);Xa(n,e)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&Zy(o,n)))&&(o=n,h=u)}n=n.next}while(n!==a);return o}function Zy(e,t){return Ge(e.prev,e,t.prev)<0&&Ge(t.next,e,e.next)<0}function Jy(e,t,n,i){let r=e;do r.z===0&&(r.z=_f(r.x,r.y,t,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==e);r.prevZ.nextZ=null,r.prevZ=null,Qy(r)}function Qy(e){let t,n=1;do{let i=e,r;e=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:e=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(t>1);return e}function _f(e,t,n,i,r){return e=(e-n)*r|0,t=(t-i)*r|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function tM(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function G1(e,t,n,i,r,s,o,a){return(r-o)*(t-a)>=(e-o)*(s-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function ba(e,t,n,i,r,s,o,a){return!(e===o&&t===a)&&G1(e,t,n,i,r,s,o,a)}function eM(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!nM(e,t)&&(Xa(e,t)&&Xa(t,e)&&iM(e,t)&&(Ge(e.prev,e,t.prev)||Ge(e,t.prev,t))||Ao(e,t)&&Ge(e.prev,e,e.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ao(e,t){return e.x===t.x&&e.y===t.y}function H1(e,t,n,i){const r=Gl(Ge(e,t,n)),s=Gl(Ge(e,t,i)),o=Gl(Ge(n,i,e)),a=Gl(Ge(n,i,t));return!!(r!==s&&o!==a||r===0&&Vl(e,n,t)||s===0&&Vl(e,i,t)||o===0&&Vl(n,e,i)||a===0&&Vl(n,t,i))}function Vl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Gl(e){return e>0?1:e<0?-1:0}function nM(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&H1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Xa(e,t){return Ge(e.prev,e,e.next)<0?Ge(e,t,e.next)>=0&&Ge(e,e.prev,t)>=0:Ge(e,t,e.prev)<0||Ge(e,e.next,t)<0}function iM(e,t){let n=e,i=!1;const r=(e.x+t.x)/2,s=(e.y+t.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function W1(e,t){const n=xf(e.i,e.x,e.y),i=xf(t.i,t.x,t.y),r=e.next,s=t.prev;return e.next=t,t.prev=e,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Xm(e,t,n,i){const r=xf(e,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ya(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rM(e,t,n,i){let r=0;for(let s=t,o=n-i;s<n;s+=i)r+=(e[o]-e[s])*(e[s+1]+e[o+1]),o=s;return r}class sM{static triangulate(t,n,i=2){return Gy(t,n,i)}}class so{static area(t){const n=t.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return so.area(t)<0}static triangulateShape(t,n){const i=[],r=[],s=[];Ym(t),qm(i,t);let o=t.length;n.forEach(Ym);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,qm(i,n[l]);const a=sM.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ym(e){const t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function qm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class nl extends Fe{constructor(t=new Nc([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new de(r,3)),this.setAttribute("uv",new de(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1;let f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:d-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const p=n.extrudePath,S=n.UVGenerator!==void 0?n.UVGenerator:oM;let M,y=!1,C,A,R,P;p&&(M=p.getSpacedPoints(h),y=!0,f=!1,C=p.computeFrenetFrames(h,!1),A=new D,R=new D,P=new D),f||(m=0,d=0,g=0,v=0);const w=a.extractPoints(c);let _=w.shape;const I=w.holes;if(!so.isClockWise(_)){_=_.reverse();for(let tt=0,J=I.length;tt<J;tt++){const et=I[tt];so.isClockWise(et)&&(I[tt]=et.reverse())}}function B(tt){const et=10000000000000001e-36;let nt=tt[0];for(let pt=1;pt<=tt.length;pt++){const lt=pt%tt.length,_t=tt[lt],Jt=_t.x-nt.x,wt=_t.y-nt.y,T=Jt*Jt+wt*wt,x=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(nt.x),Math.abs(nt.y)),G=et*x*x;if(T<=G){tt.splice(lt,1),pt--;continue}nt=_t}}B(_),I.forEach(B);const H=I.length,O=_;for(let tt=0;tt<H;tt++){const J=I[tt];_=_.concat(J)}function W(tt,J,et){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(J,et)}const X=_.length;function k(tt,J,et){let nt,pt,lt;const _t=tt.x-J.x,Jt=tt.y-J.y,wt=et.x-tt.x,T=et.y-tt.y,x=_t*_t+Jt*Jt,G=_t*T-Jt*wt;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(x),at=Math.sqrt(wt*wt+T*T),Z=J.x-Jt/$,Dt=J.y+_t/$,mt=et.x-T/at,Ut=et.y+wt/at,Nt=((mt-Z)*T-(Ut-Dt)*wt)/(_t*T-Jt*wt);nt=Z+_t*Nt-tt.x,pt=Dt+Jt*Nt-tt.y;const ct=nt*nt+pt*pt;if(ct<=2)return new st(nt,pt);lt=Math.sqrt(ct/2)}else{let $=!1;_t>Number.EPSILON?wt>Number.EPSILON&&($=!0):_t<-Number.EPSILON?wt<-Number.EPSILON&&($=!0):Math.sign(Jt)===Math.sign(T)&&($=!0),$?(nt=-Jt,pt=_t,lt=Math.sqrt(x)):(nt=_t,pt=Jt,lt=Math.sqrt(x/2))}return new st(nt/lt,pt/lt)}const Q=[];for(let tt=0,J=O.length,et=J-1,nt=tt+1;tt<J;tt++,et++,nt++)et===J&&(et=0),nt===J&&(nt=0),Q[tt]=k(O[tt],O[et],O[nt]);const rt=[];let ot,xt=Q.concat();for(let tt=0,J=H;tt<J;tt++){const et=I[tt];ot=[];for(let nt=0,pt=et.length,lt=pt-1,_t=nt+1;nt<pt;nt++,lt++,_t++)lt===pt&&(lt=0),_t===pt&&(_t=0),ot[nt]=k(et[nt],et[lt],et[_t]);rt.push(ot),xt=xt.concat(ot)}let gt;if(m===0)gt=so.triangulateShape(O,I);else{const tt=[],J=[];for(let et=0;et<m;et++){const nt=et/m,pt=d*Math.cos(nt*Math.PI/2),lt=g*Math.sin(nt*Math.PI/2)+v;for(let _t=0,Jt=O.length;_t<Jt;_t++){const wt=W(O[_t],Q[_t],lt);Ct(wt.x,wt.y,-pt),nt===0&&tt.push(wt)}for(let _t=0,Jt=H;_t<Jt;_t++){const wt=I[_t];ot=rt[_t];const T=[];for(let x=0,G=wt.length;x<G;x++){const $=W(wt[x],ot[x],lt);Ct($.x,$.y,-pt),nt===0&&T.push($)}nt===0&&J.push(T)}}gt=so.triangulateShape(tt,J)}const Lt=gt.length,bt=g+v;for(let tt=0;tt<X;tt++){const J=f?W(_[tt],xt[tt],bt):_[tt];y?(R.copy(C.normals[0]).multiplyScalar(J.x),A.copy(C.binormals[0]).multiplyScalar(J.y),P.copy(M[0]).add(R).add(A),Ct(P.x,P.y,P.z)):Ct(J.x,J.y,0)}for(let tt=1;tt<=h;tt++)for(let J=0;J<X;J++){const et=f?W(_[J],xt[J],bt):_[J];y?(R.copy(C.normals[tt]).multiplyScalar(et.x),A.copy(C.binormals[tt]).multiplyScalar(et.y),P.copy(M[tt]).add(R).add(A),Ct(P.x,P.y,P.z)):Ct(et.x,et.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const J=tt/m,et=d*Math.cos(J*Math.PI/2),nt=g*Math.sin(J*Math.PI/2)+v;for(let pt=0,lt=O.length;pt<lt;pt++){const _t=W(O[pt],Q[pt],nt);Ct(_t.x,_t.y,u+et)}for(let pt=0,lt=I.length;pt<lt;pt++){const _t=I[pt];ot=rt[pt];for(let Jt=0,wt=_t.length;Jt<wt;Jt++){const T=W(_t[Jt],ot[Jt],nt);y?Ct(T.x,T.y+M[h-1].y,M[h-1].x+et):Ct(T.x,T.y,u+et)}}}j(),K();function j(){const tt=r.length/3;if(f){let J=0,et=X*J;for(let nt=0;nt<Lt;nt++){const pt=gt[nt];Tt(pt[2]+et,pt[1]+et,pt[0]+et)}J=h+m*2,et=X*J;for(let nt=0;nt<Lt;nt++){const pt=gt[nt];Tt(pt[0]+et,pt[1]+et,pt[2]+et)}}else{for(let J=0;J<Lt;J++){const et=gt[J];Tt(et[2],et[1],et[0])}for(let J=0;J<Lt;J++){const et=gt[J];Tt(et[0]+X*h,et[1]+X*h,et[2]+X*h)}}i.addGroup(tt,r.length/3-tt,0)}function K(){const tt=r.length/3;let J=0;ut(O,J),J+=O.length;for(let et=0,nt=I.length;et<nt;et++){const pt=I[et];ut(pt,J),J+=pt.length}i.addGroup(tt,r.length/3-tt,1)}function ut(tt,J){let et=tt.length;for(;--et>=0;){const nt=et;let pt=et-1;pt<0&&(pt=tt.length-1);for(let lt=0,_t=h+m*2;lt<_t;lt++){const Jt=X*lt,wt=X*(lt+1),T=J+nt+Jt,x=J+pt+Jt,G=J+pt+wt,$=J+nt+wt;$t(T,x,G,$)}}}function Ct(tt,J,et){l.push(tt),l.push(J),l.push(et)}function Tt(tt,J,et){te(tt),te(J),te(et);const nt=r.length/3,pt=S.generateTopUV(i,r,nt-3,nt-2,nt-1);U(pt[0]),U(pt[1]),U(pt[2])}function $t(tt,J,et,nt){te(tt),te(J),te(nt),te(J),te(et),te(nt);const pt=r.length/3,lt=S.generateSideWallUV(i,r,pt-6,pt-3,pt-2,pt-1);U(lt[0]),U(lt[1]),U(lt[3]),U(lt[1]),U(lt[2]),U(lt[3])}function te(tt){r.push(l[tt*3+0]),r.push(l[tt*3+1]),r.push(l[tt*3+2])}function U(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return aM(n,i,t)}static fromJSON(t,n){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=n[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new vf[r.type]().fromJSON(r)),new nl(i,t.options)}}const oM={generateTopUV:function(e,t,n,i,r){const s=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new st(s,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(e,t,n,i,r,s){const o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-u),new st(f,1-g),new st(v,1-p)]:[new st(a,1-l),new st(h,1-u),new st(d,1-g),new st(m,1-p)]}};function aM(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){const s=e[i];n.shapes.push(s.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class Ad extends Fe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=re(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/n,u=new D,f=new st,d=new D,g=new D,v=new D;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let S=0;S<=n;S++){const M=i+S*h*r,y=Math.sin(M),C=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*C,o.push(u.x,u.y,u.z),f.x=S/n,f.y=A/(t.length-1),a.push(f.x,f.y);const R=l[3*A+0]*y,P=l[3*A+1],w=l[3*A+0]*C;c.push(R,P,w)}}for(let S=0;S<n;S++)for(let M=0;M<t.length-1;M++){const y=M+S*t.length,C=y,A=y+t.length,R=y+t.length+1,P=y+1;s.push(C,A,P),s.push(R,P,A)}this.setIndex(s),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ad(t.points,t.segments,t.phiStart,t.phiLength)}}class Cd extends wd{constructor(t=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Cd(t.radius,t.detail)}}class qn extends Fe{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};const s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=n/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*f-o;for(let M=0;M<c;M++){const y=M*u-s;g.push(y,-S,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const M=S+c*p,y=S+c*(p+1),C=S+1+c*(p+1),A=S+1+c*p;d.push(M,y,A),d.push(y,C,A)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ws extends Fe{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const S=[],M=p/i;let y=0;p===0&&o===0?y=.5/n:p===i&&l===Math.PI&&(y=-.5/n);for(let C=0;C<=n;C++){const A=C/n;u.x=-t*Math.cos(r+A*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(r+A*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+y,1-M),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<n;S++){const M=h[p][S+1],y=h[p][S],C=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&d.push(M,y,A),(p!==i-1||l<Math.PI)&&d.push(y,C,A)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class lM extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gr extends jr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=M1,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yf extends Gr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class cM extends jr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hM extends jr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Zh={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class uM{constructor(t,n,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const fM=new uM;class Rd{constructor(t){this.manager=t!==void 0?t:fM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){const i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Rd.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ks=new WeakMap;class dM extends Rd{constructor(t){super(t)}load(t,n,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Zh.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){n&&n(o),s.manager.itemEnd(t)},0);else{let u=Ks.get(o);u===void 0&&(u=[],Ks.set(o,u)),u.push({onLoad:n,onError:r})}return o}const a=Va("img");function l(){h(),n&&n(this);const u=Ks.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Ks.delete(this),s.manager.itemEnd(t)}function c(u){h(),r&&r(u),Zh.remove(`image:${t}`);const f=Ks.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Ks.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zh.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class pM extends Rd{constructor(t){super(t)}load(t,n,i,r){const s=new fn,o=new dM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}}class Pd extends Ze{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class mM extends Pd{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const Jh=new me,$m=new D,jm=new D;class X1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sd,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,i=this.matrix;$m.setFromMatrixPosition(t.matrixWorld),n.position.copy($m),jm.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(jm),n.updateMatrixWorld(),Jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Km=new me,da=new D,Qh=new D;class gM extends X1{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,n=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),da.setFromMatrixPosition(t.matrixWorld),i.position.copy(da),Qh.copy(i.position),Qh.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Qh),i.updateMatrixWorld(),r.makeTranslation(-da.x,-da.y,-da.z),Km.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Km,i.coordinateSystem,i.reversedDepth)}}class pa extends Pd{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new gM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ld extends R1{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class vM extends X1{constructor(){super(new Ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _M extends Pd{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new vM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xM extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class yM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}const Zm=new me;class MM{constructor(t,n,i=0,r=1/0){this.ray=new Uc(t,n),this.near=i,this.far=r,this.camera=null,this.layers=new yd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Zm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zm),this}intersectObject(t,n=!0,i=[]){return Mf(t,this,i,n),i.sort(Jm),i}intersectObjects(t,n=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Mf(t[r],this,i,n);return i.sort(Jm),i}}function Jm(e,t){return e.distance-t.distance}function Mf(e,t,n,i){let r=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(r=!1),r===!0&&i===!0){const s=e.children;for(let o=0,a=s.length;o<a;o++)Mf(s[o],t,n,!0)}}function Qm(e,t,n,i){const r=SM(i);switch(n){case _1:return e*t;case dd:return e*t/r.components*r.byteLength;case pd:return e*t/r.components*r.byteLength;case y1:return e*t*2/r.components*r.byteLength;case md:return e*t*2/r.components*r.byteLength;case x1:return e*t*3/r.components*r.byteLength;case Ti:return e*t*4/r.components*r.byteLength;case gd:return e*t*4/r.components*r.byteLength;case tc:case ec:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nc:case ic:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vu:case Hu:return Math.max(e,16)*Math.max(t,8)/4;case zu:case Gu:return Math.max(e,8)*Math.max(t,8)/2;case Wu:case Xu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Yu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $u:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ju:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ku:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ju:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Qu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ef:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case sf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case of:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case af:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case lf:case cf:case hf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case uf:case ff:return Math.ceil(e/4)*Math.ceil(t/4)*8;case df:case pf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function SM(e){switch(e){case qi:case p1:return{byteLength:1,components:1};case Fa:case m1:case Wi:return{byteLength:2,components:1};case ud:case fd:return{byteLength:2,components:4};case Ss:case hd:case Gi:return{byteLength:4,components:1};case g1:case v1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ld}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ld);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Y1(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function bM(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var wM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EM=`#ifdef USE_ALPHAHASH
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
#endif`,TM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,RM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,PM=`#ifdef USE_AOMAP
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
#endif`,LM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IM=`#ifdef USE_BATCHING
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
#endif`,DM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,NM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,OM=`#ifdef USE_IRIDESCENCE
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
#endif`,BM=`#ifdef USE_BUMPMAP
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
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,WM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,XM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,YM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qM=`#define PI 3.141592653589793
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
} // validated`,$M=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jM=`vec3 transformedNormal = objectNormal;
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
#endif`,KM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t3="gl_FragColor = linearToOutputTexel( gl_FragColor );",e3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n3=`#ifdef USE_ENVMAP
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
#endif`,i3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r3=`#ifdef USE_ENVMAP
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
#endif`,s3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o3=`#ifdef USE_ENVMAP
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
#endif`,a3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u3=`#ifdef USE_GRADIENTMAP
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
}`,f3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m3=`uniform bool receiveShadow;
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
#endif`,g3=`#ifdef USE_ENVMAP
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
#endif`,v3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M3=`PhysicalMaterial material;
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
#endif`,S3=`struct PhysicalMaterial {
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
}`,b3=`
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
#endif`,w3=`#if defined( RE_IndirectDiffuse )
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
#endif`,E3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D3=`#if defined( USE_POINTS_UV )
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
#endif`,U3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k3=`#ifdef USE_MORPHTARGETS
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
#endif`,z3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y3=`#ifdef USE_NORMALMAP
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
#endif`,q3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lS=`float getShadowMask() {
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
}`,cS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hS=`#ifdef USE_SKINNING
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
#endif`,uS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fS=`#ifdef USE_SKINNING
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
#endif`,dS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vS=`#ifdef USE_TRANSMISSION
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
#endif`,_S=`#ifdef USE_TRANSMISSION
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wS=`uniform sampler2D t2D;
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`#include <common>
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
}`,PS=`#if DEPTH_PACKING == 3200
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
}`,LS=`#define DISTANCE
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
}`,IS=`#define DISTANCE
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,US=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`uniform float scale;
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
}`,FS=`uniform vec3 diffuse;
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
}`,OS=`#include <common>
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
}`,BS=`uniform vec3 diffuse;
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
}`,kS=`#define LAMBERT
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
}`,zS=`#define LAMBERT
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
}`,VS=`#define MATCAP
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
}`,GS=`#define MATCAP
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
}`,HS=`#define NORMAL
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
}`,WS=`#define NORMAL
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
}`,XS=`#define PHONG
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
}`,YS=`#define PHONG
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
}`,qS=`#define STANDARD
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
}`,$S=`#define STANDARD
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
}`,jS=`#define TOON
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
}`,KS=`#define TOON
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
}`,ZS=`uniform float size;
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
}`,JS=`uniform vec3 diffuse;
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
}`,QS=`#include <common>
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
}`,tb=`uniform vec3 color;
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
}`,eb=`uniform float rotation;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:wM,alphahash_pars_fragment:EM,alphamap_fragment:TM,alphamap_pars_fragment:AM,alphatest_fragment:CM,alphatest_pars_fragment:RM,aomap_fragment:PM,aomap_pars_fragment:LM,batching_pars_vertex:IM,batching_vertex:DM,begin_vertex:UM,beginnormal_vertex:NM,bsdfs:FM,iridescence_fragment:OM,bumpmap_pars_fragment:BM,clipping_planes_fragment:kM,clipping_planes_pars_fragment:zM,clipping_planes_pars_vertex:VM,clipping_planes_vertex:GM,color_fragment:HM,color_pars_fragment:WM,color_pars_vertex:XM,color_vertex:YM,common:qM,cube_uv_reflection_fragment:$M,defaultnormal_vertex:jM,displacementmap_pars_vertex:KM,displacementmap_vertex:ZM,emissivemap_fragment:JM,emissivemap_pars_fragment:QM,colorspace_fragment:t3,colorspace_pars_fragment:e3,envmap_fragment:n3,envmap_common_pars_fragment:i3,envmap_pars_fragment:r3,envmap_pars_vertex:s3,envmap_physical_pars_fragment:g3,envmap_vertex:o3,fog_vertex:a3,fog_pars_vertex:l3,fog_fragment:c3,fog_pars_fragment:h3,gradientmap_pars_fragment:u3,lightmap_pars_fragment:f3,lights_lambert_fragment:d3,lights_lambert_pars_fragment:p3,lights_pars_begin:m3,lights_toon_fragment:v3,lights_toon_pars_fragment:_3,lights_phong_fragment:x3,lights_phong_pars_fragment:y3,lights_physical_fragment:M3,lights_physical_pars_fragment:S3,lights_fragment_begin:b3,lights_fragment_maps:w3,lights_fragment_end:E3,logdepthbuf_fragment:T3,logdepthbuf_pars_fragment:A3,logdepthbuf_pars_vertex:C3,logdepthbuf_vertex:R3,map_fragment:P3,map_pars_fragment:L3,map_particle_fragment:I3,map_particle_pars_fragment:D3,metalnessmap_fragment:U3,metalnessmap_pars_fragment:N3,morphinstance_vertex:F3,morphcolor_vertex:O3,morphnormal_vertex:B3,morphtarget_pars_vertex:k3,morphtarget_vertex:z3,normal_fragment_begin:V3,normal_fragment_maps:G3,normal_pars_fragment:H3,normal_pars_vertex:W3,normal_vertex:X3,normalmap_pars_fragment:Y3,clearcoat_normal_fragment_begin:q3,clearcoat_normal_fragment_maps:$3,clearcoat_pars_fragment:j3,iridescence_pars_fragment:K3,opaque_fragment:Z3,packing:J3,premultiplied_alpha_fragment:Q3,project_vertex:tS,dithering_fragment:eS,dithering_pars_fragment:nS,roughnessmap_fragment:iS,roughnessmap_pars_fragment:rS,shadowmap_pars_fragment:sS,shadowmap_pars_vertex:oS,shadowmap_vertex:aS,shadowmask_pars_fragment:lS,skinbase_vertex:cS,skinning_pars_vertex:hS,skinning_vertex:uS,skinnormal_vertex:fS,specularmap_fragment:dS,specularmap_pars_fragment:pS,tonemapping_fragment:mS,tonemapping_pars_fragment:gS,transmission_fragment:vS,transmission_pars_fragment:_S,uv_pars_fragment:xS,uv_pars_vertex:yS,uv_vertex:MS,worldpos_vertex:SS,background_vert:bS,background_frag:wS,backgroundCube_vert:ES,backgroundCube_frag:TS,cube_vert:AS,cube_frag:CS,depth_vert:RS,depth_frag:PS,distanceRGBA_vert:LS,distanceRGBA_frag:IS,equirect_vert:DS,equirect_frag:US,linedashed_vert:NS,linedashed_frag:FS,meshbasic_vert:OS,meshbasic_frag:BS,meshlambert_vert:kS,meshlambert_frag:zS,meshmatcap_vert:VS,meshmatcap_frag:GS,meshnormal_vert:HS,meshnormal_frag:WS,meshphong_vert:XS,meshphong_frag:YS,meshphysical_vert:qS,meshphysical_frag:$S,meshtoon_vert:jS,meshtoon_frag:KS,points_vert:ZS,points_frag:JS,shadow_vert:QS,shadow_frag:tb,sprite_vert:eb,sprite_frag:nb},Mt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ki={basic:{uniforms:Sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Sn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Sn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Sn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Sn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Sn([Mt.points,Mt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Sn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Sn([Mt.common,Mt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Sn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Sn([Mt.sprite,Mt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Sn([Mt.common,Mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Sn([Mt.lights,Mt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ki.physical={uniforms:Sn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Hl={r:0,b:0,g:0},ss=new $i,ib=new me;function rb(e,t,n,i,r,s,o){const a=new Gt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?n:t).get(y)),y}function v(M){let y=!1;const C=g(M);C===null?p(a,l):C&&C.isColor&&(p(C,1),y=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(M,y){const C=g(y);C&&(C.isCubeTexture||C.mapping===Dc)?(h===void 0&&(h=new le(new Wo(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:To(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ss.copy(y.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ib.makeRotationFromEuler(ss)),h.material.toneMapped=he.getTransfer(C.colorSpace)!==ye,(u!==C||f!==C.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new le(new qn(2,2),new Ve({name:"BackgroundMaterial",uniforms:To(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(C.colorSpace)!==ye,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=C,f=C.version,d=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Hl,C1(e)),i.buffers.color.setClear(Hl.r,Hl.g,Hl.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m,dispose:S}}function sb(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(_,I,N,B,H){let O=!1;const W=u(B,N,I);s!==W&&(s=W,c(s.object)),O=d(_,B,N,H),O&&g(_,B,N,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(_,I,N,B),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function c(_){return e.bindVertexArray(_)}function h(_){return e.deleteVertexArray(_)}function u(_,I,N){const B=N.wireframe===!0;let H=i[_.id];H===void 0&&(H={},i[_.id]=H);let O=H[I.id];O===void 0&&(O={},H[I.id]=O);let W=O[B];return W===void 0&&(W=f(l()),O[B]=W),W}function f(_){const I=[],N=[],B=[];for(let H=0;H<n;H++)I[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,I,N,B){const H=s.attributes,O=I.attributes;let W=0;const X=N.getAttributes();for(const k in X)if(X[k].location>=0){const rt=H[k];let ot=O[k];if(ot===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor)),rt===void 0||rt.attribute!==ot||ot&&rt.data!==ot.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function g(_,I,N,B){const H={},O=I.attributes;let W=0;const X=N.getAttributes();for(const k in X)if(X[k].location>=0){let rt=O[k];rt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor));const ot={};ot.attribute=rt,rt&&rt.data&&(ot.data=rt.data),H[k]=ot,W++}s.attributes=H,s.attributesNum=W,s.index=B}function v(){const _=s.newAttributes;for(let I=0,N=_.length;I<N;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){const N=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;N[_]=1,B[_]===0&&(e.enableVertexAttribArray(_),B[_]=1),H[_]!==I&&(e.vertexAttribDivisor(_,I),H[_]=I)}function S(){const _=s.newAttributes,I=s.enabledAttributes;for(let N=0,B=I.length;N<B;N++)I[N]!==_[N]&&(e.disableVertexAttribArray(N),I[N]=0)}function M(_,I,N,B,H,O,W){W===!0?e.vertexAttribIPointer(_,I,N,H,O):e.vertexAttribPointer(_,I,N,B,H,O)}function y(_,I,N,B){v();const H=B.attributes,O=N.getAttributes(),W=I.defaultAttributeValues;for(const X in O){const k=O[X];if(k.location>=0){let Q=H[X];if(Q===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){const rt=Q.normalized,ot=Q.itemSize,xt=t.get(Q);if(xt===void 0)continue;const gt=xt.buffer,Lt=xt.type,bt=xt.bytesPerElement,j=Lt===e.INT||Lt===e.UNSIGNED_INT||Q.gpuType===hd;if(Q.isInterleavedBufferAttribute){const K=Q.data,ut=K.stride,Ct=Q.offset;if(K.isInstancedInterleavedBuffer){for(let Tt=0;Tt<k.locationSize;Tt++)p(k.location+Tt,K.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)m(k.location+Tt);e.bindBuffer(e.ARRAY_BUFFER,gt);for(let Tt=0;Tt<k.locationSize;Tt++)M(k.location+Tt,ot/k.locationSize,Lt,rt,ut*bt,(Ct+ot/k.locationSize*Tt)*bt,j)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,Q.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<k.locationSize;K++)m(k.location+K);e.bindBuffer(e.ARRAY_BUFFER,gt);for(let K=0;K<k.locationSize;K++)M(k.location+K,ot/k.locationSize,Lt,rt,ot*bt,ot/k.locationSize*K*bt,j)}}else if(W!==void 0){const rt=W[X];if(rt!==void 0)switch(rt.length){case 2:e.vertexAttrib2fv(k.location,rt);break;case 3:e.vertexAttrib3fv(k.location,rt);break;case 4:e.vertexAttrib4fv(k.location,rt);break;default:e.vertexAttrib1fv(k.location,rt)}}}}S()}function C(){P();for(const _ in i){const I=i[_];for(const N in I){const B=I[N];for(const H in B)h(B[H].object),delete B[H];delete I[N]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;const I=i[_.id];for(const N in I){const B=I[N];for(const H in B)h(B[H].object),delete B[H];delete I[N]}delete i[_.id]}function R(_){for(const I in i){const N=i[I];if(N[_.id]===void 0)continue;const B=N[_.id];for(const H in B)h(B[H].object),delete B[H];delete N[_.id]}}function P(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function ob(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];n.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ab(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Ti&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==qi&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gi&&!P)}function l(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function lb(e){const t=this;let n=null,i=0,r=!1,s=!1;const o=new ls,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const S=s?0:i,M=S*4;let y=p.clippingState||null;l.value=y,y=h(g,f,M,d);for(let C=0;C!==M;++C)y[C]=n[C];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function cb(e){let t=new WeakMap;function n(o,a){return a===fc?o.mapping=bo:a===Bu&&(o.mapping=wo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===fc||a===Bu)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new xy(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const oo=4,t0=[.125,.215,.35,.446,.526,.582],fs=20,tu=new Ld,e0=new Gt;let eu=null,nu=0,iu=0,ru=!1;const cs=(1+Math.sqrt(5))/2,Zs=1/cs,n0=[new D(-cs,Zs,0),new D(cs,Zs,0),new D(-Zs,0,cs),new D(Zs,0,cs),new D(0,cs,-Zs),new D(0,cs,Zs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],hb=new D;class Sf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=hb}=s;eu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eu,nu,iu),this._renderer.xr.enabled=ru,t.scissorTest=!1,Wl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===bo||t.mapping===wo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Wi,format:Ti,colorSpace:Eo,depthBuffer:!1},r=i0(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i0(t,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ub(s)),this._blurMaterial=fb(s,t,n)}return r}_compileMaterial(t){const n=new le(this._lodPlanes[0],t);this._renderer.compile(n,tu)}_sceneToCubeUV(t,n,i,r,s){const l=new Hn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(e0),u.toneMapping=Vr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new Ci({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new le(new Wo,v);let p=!1;const S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,p=!0):(v.color.copy(e0),p=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const C=this._cubeSize;Wl(r,y*C,M>2?C:0,C,C),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===bo||t.mapping===wo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=r0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Wl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,tu)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=n0[(r-s-1)%n0.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new le(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*fs-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):fs;m>fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);const p=[];let S=0;for(let R=0;R<fs;++R){const P=R/v,w=Math.exp(-P*P/2);p.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const y=this._sizeLods[r],C=3*y*(r>M-oo?r-M+oo:0),A=4*(this._cubeSize-y);Wl(n,C,A,3*y,2*y),l.setRenderTarget(n),l.render(u,tu)}}function ub(e){const t=[],n=[],i=[];let r=e;const s=e-oo+1+t0.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>e-oo?l=t0[o-e+oo-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,P=A>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];S.set(w,v*g*A),M.set(f,m*g*A);const _=[A,A,A,A,A,A];y.set(_,p*g*A)}const C=new Fe;C.setAttribute("position",new ve(S,v)),C.setAttribute("uv",new ve(M,m)),C.setAttribute("faceIndex",new ve(y,p)),t.push(C),r>oo&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function i0(e,t,n){const i=new di(e,t,n);return i.texture.mapping=Dc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wl(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function fb(e,t,n){const i=new Float32Array(fs),r=new D(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Id(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function r0(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function s0(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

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
	`}function db(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===fc||l===Bu,h=l===bo||l===wo;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new Sf(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(n===null&&(n=new Sf(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function pb(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Ga("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function mb(e,t,n,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],e.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const S=d.array;v=d.version;for(let M=0,y=S.length;M<y;M+=3){const C=S[M+0],A=S[M+1],R=S[M+2];f.push(C,A,A,R,R,C)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,y=S.length/3-1;M<y;M+=3){const C=M+0,A=M+1,R=M+2;f.push(C,A,A,R,R,C)}}else return;const m=new(b1(f)?A1:T1)(f,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function gb(e,t,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){e.drawElements(i,d,s,f*o),n.update(d,i,1)}function c(f,d,g){g!==0&&(e.drawElementsInstanced(i,d,s,f*o,g),n.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];n.update(m,i,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*v[S];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vb(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function _b(e,t,n){const i=new WeakMap,r=new we;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let _=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let C=a.attributes.position.count*y,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*A*4*u),P=new w1(R,C,A,u);P.type=Gi,P.needsUpdate=!0;const w=y*4;for(let I=0;I<u;I++){const N=p[I],B=S[I],H=M[I],O=C*A*4*I;for(let W=0;W<N.count;W++){const X=W*w;g===!0&&(r.fromBufferAttribute(N,W),R[O+X+0]=r.x,R[O+X+1]=r.y,R[O+X+2]=r.z,R[O+X+3]=0),v===!0&&(r.fromBufferAttribute(B,W),R[O+X+4]=r.x,R[O+X+5]=r.y,R[O+X+6]=r.z,R[O+X+7]=0),m===!0&&(r.fromBufferAttribute(H,W),R[O+X+8]=r.x,R[O+X+9]=r.y,R[O+X+10]=r.z,R[O+X+11]=H.itemSize===4?r.w:1)}}f={count:u,texture:P,size:new st(C,A)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function xb(e,t,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const q1=new fn,o0=new N1(1,1),$1=new w1,j1=new iy,K1=new P1,a0=[],l0=[],c0=new Float32Array(16),h0=new Float32Array(9),u0=new Float32Array(4);function Xo(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let s=a0[r];if(s===void 0&&(s=new Float32Array(r),a0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function on(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Fc(e,t){let n=l0[t];n===void 0&&(n=new Int32Array(t),l0[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function yb(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Mb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(on(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function Sb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(on(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function bb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(on(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function wb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(on(n,i))return;u0.set(i),e.uniformMatrix2fv(this.addr,!1,u0),an(n,i)}}function Eb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(on(n,i))return;h0.set(i),e.uniformMatrix3fv(this.addr,!1,h0),an(n,i)}}function Tb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(on(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(on(n,i))return;c0.set(i),e.uniformMatrix4fv(this.addr,!1,c0),an(n,i)}}function Ab(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(on(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function Rb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(on(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function Pb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(on(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function Lb(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ib(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(on(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function Db(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(on(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function Ub(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(on(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function Nb(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(o0.compareFunction=S1,s=o0):s=q1,n.setTexture2D(t||s,r)}function Fb(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||j1,r)}function Ob(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||K1,r)}function Bb(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||$1,r)}function kb(e){switch(e){case 5126:return yb;case 35664:return Mb;case 35665:return Sb;case 35666:return bb;case 35674:return wb;case 35675:return Eb;case 35676:return Tb;case 5124:case 35670:return Ab;case 35667:case 35671:return Cb;case 35668:case 35672:return Rb;case 35669:case 35673:return Pb;case 5125:return Lb;case 36294:return Ib;case 36295:return Db;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Nb;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Ob;case 36289:case 36303:case 36311:case 36292:return Bb}}function zb(e,t){e.uniform1fv(this.addr,t)}function Vb(e,t){const n=Xo(t,this.size,2);e.uniform2fv(this.addr,n)}function Gb(e,t){const n=Xo(t,this.size,3);e.uniform3fv(this.addr,n)}function Hb(e,t){const n=Xo(t,this.size,4);e.uniform4fv(this.addr,n)}function Wb(e,t){const n=Xo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Xb(e,t){const n=Xo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Yb(e,t){const n=Xo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function qb(e,t){e.uniform1iv(this.addr,t)}function $b(e,t){e.uniform2iv(this.addr,t)}function jb(e,t){e.uniform3iv(this.addr,t)}function Kb(e,t){e.uniform4iv(this.addr,t)}function Zb(e,t){e.uniform1uiv(this.addr,t)}function Jb(e,t){e.uniform2uiv(this.addr,t)}function Qb(e,t){e.uniform3uiv(this.addr,t)}function tw(e,t){e.uniform4uiv(this.addr,t)}function ew(e,t,n){const i=this.cache,r=t.length,s=Fc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||q1,s[o])}function nw(e,t,n){const i=this.cache,r=t.length,s=Fc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||j1,s[o])}function iw(e,t,n){const i=this.cache,r=t.length,s=Fc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||K1,s[o])}function rw(e,t,n){const i=this.cache,r=t.length,s=Fc(n,r);on(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||$1,s[o])}function sw(e){switch(e){case 5126:return zb;case 35664:return Vb;case 35665:return Gb;case 35666:return Hb;case 35674:return Wb;case 35675:return Xb;case 35676:return Yb;case 5124:case 35670:return qb;case 35667:case 35671:return $b;case 35668:case 35672:return jb;case 35669:case 35673:return Kb;case 5125:return Zb;case 36294:return Jb;case 36295:return Qb;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return ew;case 35679:case 36299:case 36307:return nw;case 35680:case 36300:case 36308:case 36293:return iw;case 36289:case 36303:case 36311:case 36292:return rw}}class ow{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=kb(n.type)}}class aw{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=sw(n.type)}}class lw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,n[a.id],i)}}}const su=/(\w+)(\])?(\[|\.)?/g;function f0(e,t){e.seq.push(t),e.map[t.id]=t}function cw(e,t,n){const i=e.name,r=i.length;for(su.lastIndex=0;;){const s=su.exec(i),o=su.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){f0(n,c===void 0?new ow(a,e,t):new aw(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new lw(a),f0(n,u)),n=u}}}class rc{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);cw(s,o,this)}}setValue(t,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in n&&i.push(o)}return i}}function d0(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const hw=37297;let uw=0;function fw(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const p0=new ne;function dw(e){he._getMatrix(p0,he.workingColorSpace,e);const t=`mat3( ${p0.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case dc:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function m0(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+fw(e.getShaderSource(t),a)}else return s}function pw(e,t){const n=dw(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function mw(e,t){let n;switch(t){case a1:n="Linear";break;case l1:n="Reinhard";break;case c1:n="Cineon";break;case cd:n="ACESFilmic";break;case u1:n="AgX";break;case f1:n="Neutral";break;case h1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Xl=new D;function gw(){he.getLuminanceCoefficients(Xl);const e=Xl.x.toFixed(4),t=Xl.y.toFixed(4),n=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vw(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function _w(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function xw(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=e.getActiveAttrib(t,r),o=s.name;let a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function wa(e){return e!==""}function g0(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function v0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(e){return e.replace(yw,Sw)}const Mw=new Map;function Sw(e,t){let n=ie[t];if(n===void 0){const i=Mw.get(t);if(i!==void 0)n=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return bf(n)}const bw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(e){return e.replace(bw,ww)}function ww(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function x0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Ew(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===r1?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===s1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===or&&(t="SHADOWMAP_TYPE_VSM"),t}function Tw(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case bo:case wo:t="ENVMAP_TYPE_CUBE";break;case Dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Aw(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case wo:t="ENVMAP_MODE_REFRACTION";break}return t}function Cw(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case o1:t="ENVMAP_BLENDING_MULTIPLY";break;case Mx:t="ENVMAP_BLENDING_MIX";break;case Sx:t="ENVMAP_BLENDING_ADD";break}return t}function Rw(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Pw(e,t,n,i){const r=e.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Ew(n),c=Tw(n),h=Aw(n),u=Cw(n),f=Rw(n),d=vw(n),g=_w(s),v=r.createProgram();let m,p,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(wa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(wa).join(`
`),p.length>0&&(p+=`
`)):(m=[x0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),p=[x0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Vr?"#define TONE_MAPPING":"",n.toneMapping!==Vr?ie.tonemapping_pars_fragment:"",n.toneMapping!==Vr?mw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,pw("linearToOutputTexel",n.outputColorSpace),gw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(wa).join(`
`)),o=bf(o),o=g0(o,n),o=v0(o,n),a=bf(a),a=g0(a,n),a=v0(a,n),o=_0(o),a=_0(a),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+o,y=S+p+a,C=d0(r,r.VERTEX_SHADER,M),A=d0(r,r.FRAGMENT_SHADER,y);r.attachShader(v,C),r.attachShader(v,A),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(I){if(e.debug.checkShaderErrors){const N=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(C)||"",H=r.getShaderInfoLog(A)||"",O=N.trim(),W=B.trim(),X=H.trim();let k=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,v,C,A);else{const rt=m0(r,C,"vertex"),ot=m0(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+rt+`
`+ot)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(W===""||X==="")&&(Q=!1);Q&&(I.diagnostics={runnable:k,programLog:O,vertexShader:{log:W,prefix:m},fragmentShader:{log:X,prefix:p}})}r.deleteShader(C),r.deleteShader(A),P=new rc(r,v),w=xw(r,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,hw)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}let Lw=0;class Iw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Dw(t),n.set(t,i)),i}}class Dw{constructor(t){this.id=Lw++,this.code=t,this.usedTimes=0}}function Uw(e,t,n,i,r,s,o){const a=new yd,l=new Iw,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,_,I,N,B){const H=N.fog,O=B.geometry,W=w.isMeshStandardMaterial?N.environment:null,X=(w.isMeshStandardMaterial?n:t).get(w.envMap||W),k=X&&X.mapping===Dc?X.image.height:null,Q=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ot=rt!==void 0?rt.length:0;let xt=0;O.morphAttributes.position!==void 0&&(xt=1),O.morphAttributes.normal!==void 0&&(xt=2),O.morphAttributes.color!==void 0&&(xt=3);let gt,Lt,bt,j;if(Q){const ge=ki[Q];gt=ge.vertexShader,Lt=ge.fragmentShader}else gt=w.vertexShader,Lt=w.fragmentShader,l.update(w),bt=l.getVertexShaderID(w),j=l.getFragmentShaderID(w);const K=e.getRenderTarget(),ut=e.state.buffers.depth.getReversed(),Ct=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,$t=!!w.map,te=!!w.matcap,U=!!X,tt=!!w.aoMap,J=!!w.lightMap,et=!!w.bumpMap,nt=!!w.normalMap,pt=!!w.displacementMap,lt=!!w.emissiveMap,_t=!!w.metalnessMap,Jt=!!w.roughnessMap,wt=w.anisotropy>0,T=w.clearcoat>0,x=w.dispersion>0,G=w.iridescence>0,$=w.sheen>0,at=w.transmission>0,Z=wt&&!!w.anisotropyMap,Dt=T&&!!w.clearcoatMap,mt=T&&!!w.clearcoatNormalMap,Ut=T&&!!w.clearcoatRoughnessMap,Nt=G&&!!w.iridescenceMap,ct=G&&!!w.iridescenceThicknessMap,At=$&&!!w.sheenColorMap,Kt=$&&!!w.sheenRoughnessMap,zt=!!w.specularMap,St=!!w.specularColorMap,ee=!!w.specularIntensityMap,F=at&&!!w.transmissionMap,dt=at&&!!w.thicknessMap,yt=!!w.gradientMap,It=!!w.alphaMap,ht=w.alphaTest>0,it=!!w.alphaHash,Bt=!!w.extensions;let Qt=Vr;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qt=e.toneMapping);const Ae={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:gt,fragmentShader:Lt,defines:w.defines,customVertexShaderID:bt,customFragmentShaderID:j,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&B.instanceColor!==null,instancingMorph:Ct&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?e.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Eo,alphaToCoverage:!!w.alphaToCoverage,map:$t,matcap:te,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:k,aoMap:tt,lightMap:J,bumpMap:et,normalMap:nt,displacementMap:f&&pt,emissiveMap:lt,normalMapObjectSpace:nt&&w.normalMapType===Tx,normalMapTangentSpace:nt&&w.normalMapType===M1,metalnessMap:_t,roughnessMap:Jt,anisotropy:wt,anisotropyMap:Z,clearcoat:T,clearcoatMap:Dt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ut,dispersion:x,iridescence:G,iridescenceMap:Nt,iridescenceThicknessMap:ct,sheen:$,sheenColorMap:At,sheenRoughnessMap:Kt,specularMap:zt,specularColorMap:St,specularIntensityMap:ee,transmission:at,transmissionMap:F,thicknessMap:dt,gradientMap:yt,opaque:w.transparent===!1&&w.blending===zr&&w.alphaToCoverage===!1,alphaMap:It,alphaTest:ht,alphaHash:it,combine:w.combine,mapUv:$t&&v(w.map.channel),aoMapUv:tt&&v(w.aoMap.channel),lightMapUv:J&&v(w.lightMap.channel),bumpMapUv:et&&v(w.bumpMap.channel),normalMapUv:nt&&v(w.normalMap.channel),displacementMapUv:pt&&v(w.displacementMap.channel),emissiveMapUv:lt&&v(w.emissiveMap.channel),metalnessMapUv:_t&&v(w.metalnessMap.channel),roughnessMapUv:Jt&&v(w.roughnessMap.channel),anisotropyMapUv:Z&&v(w.anisotropyMap.channel),clearcoatMapUv:Dt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:At&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&v(w.sheenRoughnessMap.channel),specularMapUv:zt&&v(w.specularMap.channel),specularColorMapUv:St&&v(w.specularColorMap.channel),specularIntensityMapUv:ee&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:dt&&v(w.thicknessMap.channel),alphaMapUv:It&&v(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(nt||wt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&($t||It),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qt,decodeVideoTexture:$t&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===ye,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pn,flipSided:w.side===bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)_.push(I),_.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(S(_,w),M(_,w),_.push(e.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const _=g[w.type];let I;if(_){const N=ki[_];I=Ha.clone(N.uniforms)}else I=w.uniforms;return I}function C(w,_){let I;for(let N=0,B=h.length;N<B;N++){const H=h[N];if(H.cacheKey===_){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Pw(e,_,w,s),h.push(I)),I}function A(w){if(--w.usedTimes===0){const _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function Nw(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function Fw(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function y0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function M0(){const e=[];let t=0;const n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,f,d,g,v,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):n.push(p)}function l(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):n.unshift(p)}function c(u,f){n.length>1&&n.sort(u||Fw),i.length>1&&i.sort(f||y0),r.length>1&&r.sort(f||y0)}function h(){for(let u=t,f=e.length;u<f;u++){const d=e[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Ow(){let e=new WeakMap;function t(i,r){const s=e.get(i);let o;return s===void 0?(o=new M0,e.set(i,[o])):r>=s.length?(o=new M0,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Bw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new D,color:new Gt};break;case"SpotLight":n={position:new D,direction:new D,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":n={color:new Gt,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function kw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let zw=0;function Vw(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Gw(e){const t=new Bw,n=kw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new me,o=new me;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,S=0,M=0,y=0,C=0,A=0,R=0;c.sort(Vw);for(let w=0,_=c.length;w<_;w++){const I=c[w],N=I.color,B=I.intensity,H=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],B);R++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,k=n.get(I);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=I.shadow.matrix,S++}i.directional[d]=W,d++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[v]=W;const X=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,X.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=X.matrix,I.castShadow){const k=n.get(I);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=O,y++}v++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=W,m++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const X=I.shadow,k=n.get(I);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=W,g++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(B),W.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=R,i.version=zw++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(M.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function S0(e){const t=new Gw(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Hw(e){let t=new WeakMap;function n(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new S0(e),t.set(r,[a])):s>=o.length?(a=new S0(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const Ww=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xw=`uniform sampler2D shadow_pass;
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
}`;function Yw(e,t,n){let i=new Sd;const r=new st,s=new st,o=new we,a=new cM({depthPacking:Ex}),l=new hM,c={},h=n.maxTextureSize,u={[Mr]:bn,[bn]:Mr,[Pn]:Pn},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Ww,fragmentShader:Xw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=r1;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=e.getRenderTarget(),_=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),N=e.state;N.setBlending(mr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==or&&this.type===or,H=p===or&&this.type!==or;for(let O=0,W=A.length;O<W;O++){const X=A[O],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const Q=k.getFrameExtents();if(r.multiply(Q),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,k.mapSize.y=s.y)),k.map===null||B===!0||H===!0){const ot=this.type!==or?{minFilter:Xn,magFilter:Xn}:{};k.map!==null&&k.map.dispose(),k.map=new di(r.x,r.y,ot),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();const rt=k.getViewportCount();for(let ot=0;ot<rt;ot++){const xt=k.getViewport(ot);o.set(s.x*xt.x,s.y*xt.y,s.x*xt.z,s.y*xt.w),N.viewport(o),k.updateMatrices(X,ot),i=k.getFrustum(),y(R,P,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===or&&S(k,P),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(w,_,I)};function S(A,R){const P=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(R,null,P,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(R,null,P,d,v,null)}function M(A,R,P,w){let _=null;const I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)_=I;else if(_=P.isPointLight===!0?l:a,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=_.uuid,B=R.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let O=H[B];O===void 0&&(O=_.clone(),H[B]=O,R.addEventListener("dispose",C)),_=O}if(_.visible=R.visible,_.wireframe=R.wireframe,w===or?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=e.properties.get(_);N.light=P}return _}function y(A,R,P,w,_){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===or)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const B=t.update(A),H=A.material;if(Array.isArray(H)){const O=B.groups;for(let W=0,X=O.length;W<X;W++){const k=O[W],Q=H[k.materialIndex];if(Q&&Q.visible){const rt=M(A,Q,w,_);A.onBeforeShadow(e,A,R,P,B,rt,k),e.renderBufferDirect(P,null,B,rt,A,k),A.onAfterShadow(e,A,R,P,B,rt,k)}}}else if(H.visible){const O=M(A,H,w,_);A.onBeforeShadow(e,A,R,P,B,O,null),e.renderBufferDirect(P,null,B,O,A,null),A.onAfterShadow(e,A,R,P,B,O,null)}}const N=A.children;for(let B=0,H=N.length;B<H;B++)y(N[B],R,P,w,_)}function C(A){A.target.removeEventListener("dispose",C);for(const P in c){const w=c[P],_=A.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const qw={[Lu]:Iu,[Du]:Fu,[Uu]:Ou,[So]:Nu,[Iu]:Lu,[Fu]:Du,[Ou]:Uu,[Nu]:So};function $w(e,t){function n(){let F=!1;const dt=new we;let yt=null;const It=new we(0,0,0,0);return{setMask:function(ht){yt!==ht&&!F&&(e.colorMask(ht,ht,ht,ht),yt=ht)},setLocked:function(ht){F=ht},setClear:function(ht,it,Bt,Qt,Ae){Ae===!0&&(ht*=Qt,it*=Qt,Bt*=Qt),dt.set(ht,it,Bt,Qt),It.equals(dt)===!1&&(e.clearColor(ht,it,Bt,Qt),It.copy(dt))},reset:function(){F=!1,yt=null,It.set(-1,0,0,0)}}}function i(){let F=!1,dt=!1,yt=null,It=null,ht=null;return{setReversed:function(it){if(dt!==it){const Bt=t.get("EXT_clip_control");it?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),dt=it;const Qt=ht;ht=null,this.setClear(Qt)}},getReversed:function(){return dt},setTest:function(it){it?K(e.DEPTH_TEST):ut(e.DEPTH_TEST)},setMask:function(it){yt!==it&&!F&&(e.depthMask(it),yt=it)},setFunc:function(it){if(dt&&(it=qw[it]),It!==it){switch(it){case Lu:e.depthFunc(e.NEVER);break;case Iu:e.depthFunc(e.ALWAYS);break;case Du:e.depthFunc(e.LESS);break;case So:e.depthFunc(e.LEQUAL);break;case Uu:e.depthFunc(e.EQUAL);break;case Nu:e.depthFunc(e.GEQUAL);break;case Fu:e.depthFunc(e.GREATER);break;case Ou:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}It=it}},setLocked:function(it){F=it},setClear:function(it){ht!==it&&(dt&&(it=1-it),e.clearDepth(it),ht=it)},reset:function(){F=!1,yt=null,It=null,ht=null,dt=!1}}}function r(){let F=!1,dt=null,yt=null,It=null,ht=null,it=null,Bt=null,Qt=null,Ae=null;return{setTest:function(ge){F||(ge?K(e.STENCIL_TEST):ut(e.STENCIL_TEST))},setMask:function(ge){dt!==ge&&!F&&(e.stencilMask(ge),dt=ge)},setFunc:function(ge,Qi,Ui){(yt!==ge||It!==Qi||ht!==Ui)&&(e.stencilFunc(ge,Qi,Ui),yt=ge,It=Qi,ht=Ui)},setOp:function(ge,Qi,Ui){(it!==ge||Bt!==Qi||Qt!==Ui)&&(e.stencilOp(ge,Qi,Ui),it=ge,Bt=Qi,Qt=Ui)},setLocked:function(ge){F=ge},setClear:function(ge){Ae!==ge&&(e.clearStencil(ge),Ae=ge)},reset:function(){F=!1,dt=null,yt=null,It=null,ht=null,it=null,Bt=null,Qt=null,Ae=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,M=null,y=null,C=null,A=null,R=new Gt(0,0,0),P=0,w=!1,_=null,I=null,N=null,B=null,H=null;const O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,X=0;const k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=X>=2);let Q=null,rt={};const ot=e.getParameter(e.SCISSOR_BOX),xt=e.getParameter(e.VIEWPORT),gt=new we().fromArray(ot),Lt=new we().fromArray(xt);function bt(F,dt,yt,It){const ht=new Uint8Array(4),it=e.createTexture();e.bindTexture(F,it),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Bt=0;Bt<yt;Bt++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(dt,0,e.RGBA,1,1,It,0,e.RGBA,e.UNSIGNED_BYTE,ht):e.texImage2D(dt+Bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ht);return it}const j={};j[e.TEXTURE_2D]=bt(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=bt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=bt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=bt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(e.DEPTH_TEST),o.setFunc(So),et(!1),nt(um),K(e.CULL_FACE),tt(mr);function K(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function ut(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function Ct(F,dt){return u[F]!==dt?(e.bindFramebuffer(F,dt),u[F]=dt,F===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=dt),F===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=dt),!0):!1}function Tt(F,dt){let yt=d,It=!1;if(F){yt=f.get(dt),yt===void 0&&(yt=[],f.set(dt,yt));const ht=F.textures;if(yt.length!==ht.length||yt[0]!==e.COLOR_ATTACHMENT0){for(let it=0,Bt=ht.length;it<Bt;it++)yt[it]=e.COLOR_ATTACHMENT0+it;yt.length=ht.length,It=!0}}else yt[0]!==e.BACK&&(yt[0]=e.BACK,It=!0);It&&e.drawBuffers(yt)}function $t(F){return g!==F?(e.useProgram(F),g=F,!0):!1}const te={[us]:e.FUNC_ADD,[rx]:e.FUNC_SUBTRACT,[sx]:e.FUNC_REVERSE_SUBTRACT};te[ox]=e.MIN,te[ax]=e.MAX;const U={[lx]:e.ZERO,[cx]:e.ONE,[hx]:e.SRC_COLOR,[Ru]:e.SRC_ALPHA,[gx]:e.SRC_ALPHA_SATURATE,[px]:e.DST_COLOR,[fx]:e.DST_ALPHA,[ux]:e.ONE_MINUS_SRC_COLOR,[Pu]:e.ONE_MINUS_SRC_ALPHA,[mx]:e.ONE_MINUS_DST_COLOR,[dx]:e.ONE_MINUS_DST_ALPHA,[vx]:e.CONSTANT_COLOR,[_x]:e.ONE_MINUS_CONSTANT_COLOR,[xx]:e.CONSTANT_ALPHA,[yx]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(F,dt,yt,It,ht,it,Bt,Qt,Ae,ge){if(F===mr){v===!0&&(ut(e.BLEND),v=!1);return}if(v===!1&&(K(e.BLEND),v=!0),F!==ix){if(F!==m||ge!==w){if((p!==us||y!==us)&&(e.blendEquation(e.FUNC_ADD),p=us,y=us),ge)switch(F){case zr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ce:e.blendFunc(e.ONE,e.ONE);break;case fm:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case dm:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case zr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ce:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case fm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,M=null,C=null,A=null,R.set(0,0,0),P=0,m=F,w=ge}return}ht=ht||dt,it=it||yt,Bt=Bt||It,(dt!==p||ht!==y)&&(e.blendEquationSeparate(te[dt],te[ht]),p=dt,y=ht),(yt!==S||It!==M||it!==C||Bt!==A)&&(e.blendFuncSeparate(U[yt],U[It],U[it],U[Bt]),S=yt,M=It,C=it,A=Bt),(Qt.equals(R)===!1||Ae!==P)&&(e.blendColor(Qt.r,Qt.g,Qt.b,Ae),R.copy(Qt),P=Ae),m=F,w=!1}function J(F,dt){F.side===Pn?ut(e.CULL_FACE):K(e.CULL_FACE);let yt=F.side===bn;dt&&(yt=!yt),et(yt),F.blending===zr&&F.transparent===!1?tt(mr):tt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const It=F.stencilWrite;a.setTest(It),It&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(e.SAMPLE_ALPHA_TO_COVERAGE):ut(e.SAMPLE_ALPHA_TO_COVERAGE)}function et(F){_!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),_=F)}function nt(F){F!==ex?(K(e.CULL_FACE),F!==I&&(F===um?e.cullFace(e.BACK):F===nx?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ut(e.CULL_FACE),I=F}function pt(F){F!==N&&(W&&e.lineWidth(F),N=F)}function lt(F,dt,yt){F?(K(e.POLYGON_OFFSET_FILL),(B!==dt||H!==yt)&&(e.polygonOffset(dt,yt),B=dt,H=yt)):ut(e.POLYGON_OFFSET_FILL)}function _t(F){F?K(e.SCISSOR_TEST):ut(e.SCISSOR_TEST)}function Jt(F){F===void 0&&(F=e.TEXTURE0+O-1),Q!==F&&(e.activeTexture(F),Q=F)}function wt(F,dt,yt){yt===void 0&&(Q===null?yt=e.TEXTURE0+O-1:yt=Q);let It=rt[yt];It===void 0&&(It={type:void 0,texture:void 0},rt[yt]=It),(It.type!==F||It.texture!==dt)&&(Q!==yt&&(e.activeTexture(yt),Q=yt),e.bindTexture(F,dt||j[F]),It.type=F,It.texture=dt)}function T(){const F=rt[Q];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function x(){try{e.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{e.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{e.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{e.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{e.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{e.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{e.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{e.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{e.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(F){gt.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),gt.copy(F))}function Kt(F){Lt.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),Lt.copy(F))}function zt(F,dt){let yt=c.get(dt);yt===void 0&&(yt=new WeakMap,c.set(dt,yt));let It=yt.get(F);It===void 0&&(It=e.getUniformBlockIndex(dt,F.name),yt.set(F,It))}function St(F,dt){const It=c.get(dt).get(F);l.get(dt)!==It&&(e.uniformBlockBinding(dt,It,F.__bindingPointIndex),l.set(dt,It))}function ee(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Q=null,rt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,M=null,y=null,C=null,A=null,R=new Gt(0,0,0),P=0,w=!1,_=null,I=null,N=null,B=null,H=null,gt.set(0,0,e.canvas.width,e.canvas.height),Lt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ut,bindFramebuffer:Ct,drawBuffers:Tt,useProgram:$t,setBlending:tt,setMaterial:J,setFlipSided:et,setCullFace:nt,setLineWidth:pt,setPolygonOffset:lt,setScissorTest:_t,activeTexture:Jt,bindTexture:wt,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:G,texImage2D:Nt,texImage3D:ct,updateUBOMapping:zt,uniformBlockBinding:St,texStorage2D:mt,texStorage3D:Ut,texSubImage2D:$,texSubImage3D:at,compressedTexSubImage2D:Z,compressedTexSubImage3D:Dt,scissor:At,viewport:Kt,reset:ee}}function jw(e,t,n,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return d?new OffscreenCanvas(T,x):Va("canvas")}function v(T,x,G){let $=1;const at=wt(T);if((at.width>G||at.height>G)&&($=G/Math.max(at.width,at.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor($*at.width),Dt=Math.floor($*at.height);u===void 0&&(u=g(Z,Dt));const mt=x?g(Z,Dt):u;return mt.width=Z,mt.height=Dt,mt.getContext("2d").drawImage(T,0,0,Z,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Z+"x"+Dt+")."),mt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){e.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(T,x,G,$,at=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=x;if(x===e.RED&&(G===e.FLOAT&&(Z=e.R32F),G===e.HALF_FLOAT&&(Z=e.R16F),G===e.UNSIGNED_BYTE&&(Z=e.R8)),x===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.R8UI),G===e.UNSIGNED_SHORT&&(Z=e.R16UI),G===e.UNSIGNED_INT&&(Z=e.R32UI),G===e.BYTE&&(Z=e.R8I),G===e.SHORT&&(Z=e.R16I),G===e.INT&&(Z=e.R32I)),x===e.RG&&(G===e.FLOAT&&(Z=e.RG32F),G===e.HALF_FLOAT&&(Z=e.RG16F),G===e.UNSIGNED_BYTE&&(Z=e.RG8)),x===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RG8UI),G===e.UNSIGNED_SHORT&&(Z=e.RG16UI),G===e.UNSIGNED_INT&&(Z=e.RG32UI),G===e.BYTE&&(Z=e.RG8I),G===e.SHORT&&(Z=e.RG16I),G===e.INT&&(Z=e.RG32I)),x===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),G===e.UNSIGNED_INT&&(Z=e.RGB32UI),G===e.BYTE&&(Z=e.RGB8I),G===e.SHORT&&(Z=e.RGB16I),G===e.INT&&(Z=e.RGB32I)),x===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),G===e.UNSIGNED_INT&&(Z=e.RGBA32UI),G===e.BYTE&&(Z=e.RGBA8I),G===e.SHORT&&(Z=e.RGBA16I),G===e.INT&&(Z=e.RGBA32I)),x===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),x===e.RGBA){const Dt=at?dc:he.getTransfer($);G===e.FLOAT&&(Z=e.RGBA32F),G===e.HALF_FLOAT&&(Z=e.RGBA16F),G===e.UNSIGNED_BYTE&&(Z=Dt===ye?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(T,x){let G;return T?x===null||x===Ss||x===Oa?G=e.DEPTH24_STENCIL8:x===Gi?G=e.DEPTH32F_STENCIL8:x===Fa&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ss||x===Oa?G=e.DEPTH_COMPONENT24:x===Gi?G=e.DEPTH_COMPONENT32F:x===Fa&&(G=e.DEPTH_COMPONENT16),G}function C(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xn&&T.minFilter!==hi?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){const x=T.target;x.removeEventListener("dispose",A),P(x),x.isVideoTexture&&h.delete(x)}function R(T){const x=T.target;x.removeEventListener("dispose",R),_(x)}function P(T){const x=i.get(T);if(x.__webglInit===void 0)return;const G=T.source,$=f.get(G);if($){const at=$[x.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(T),Object.keys($).length===0&&f.delete(G)}i.remove(T)}function w(T){const x=i.get(T);e.deleteTexture(x.__webglTexture);const G=T.source,$=f.get(G);delete $[x.__cacheKey],o.memory.textures--}function _(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let at=0;at<x.__webglFramebuffer[$].length;at++)e.deleteFramebuffer(x.__webglFramebuffer[$][at]);else e.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)e.deleteFramebuffer(x.__webglFramebuffer[$]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const G=T.textures;for(let $=0,at=G.length;$<at;$++){const Z=i.get(G[$]);Z.__webglTexture&&(e.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[$])}i.remove(T)}let I=0;function N(){I=0}function B(){const T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T}function H(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function O(T,x){const G=i.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,T,x);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+x)}function W(T,x){const G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){j(G,T,x);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+x)}function X(T,x){const G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){j(G,T,x);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+x)}function k(T,x){const G=i.get(T);if(T.version>0&&G.__version!==T.version){K(G,T,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+x)}const Q={[ur]:e.REPEAT,[ms]:e.CLAMP_TO_EDGE,[ku]:e.MIRRORED_REPEAT},rt={[Xn]:e.NEAREST,[bx]:e.NEAREST_MIPMAP_NEAREST,[pl]:e.NEAREST_MIPMAP_LINEAR,[hi]:e.LINEAR,[bh]:e.LINEAR_MIPMAP_NEAREST,[fr]:e.LINEAR_MIPMAP_LINEAR},ot={[Ax]:e.NEVER,[Dx]:e.ALWAYS,[Cx]:e.LESS,[S1]:e.LEQUAL,[Rx]:e.EQUAL,[Ix]:e.GEQUAL,[Px]:e.GREATER,[Lx]:e.NOTEQUAL};function xt(T,x){if(x.type===Gi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===hi||x.magFilter===bh||x.magFilter===pl||x.magFilter===fr||x.minFilter===hi||x.minFilter===bh||x.minFilter===pl||x.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,Q[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Q[x.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Q[x.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,rt[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,rt[x.minFilter]),x.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Xn||x.minFilter!==pl&&x.minFilter!==fr||x.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function gt(T,x){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));const $=x.source;let at=f.get($);at===void 0&&(at={},f.set($,at));const Z=H(x);if(Z!==T.__cacheKey){at[Z]===void 0&&(at[Z]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,G=!0),at[Z].usedTimes++;const Dt=at[T.__cacheKey];Dt!==void 0&&(at[T.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(x)),T.__cacheKey=Z,T.__webglTexture=at[Z].texture}return G}function Lt(T,x,G){return Math.floor(Math.floor(T/G)/x)}function bt(T,x,G,$){const Z=T.updateRanges;if(Z.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,G,$,x.data);else{Z.sort((ct,At)=>ct.start-At.start);let Dt=0;for(let ct=1;ct<Z.length;ct++){const At=Z[Dt],Kt=Z[ct],zt=At.start+At.count,St=Lt(Kt.start,x.width,4),ee=Lt(At.start,x.width,4);Kt.start<=zt+1&&St===ee&&Lt(Kt.start+Kt.count-1,x.width,4)===St?At.count=Math.max(At.count,Kt.start+Kt.count-At.start):(++Dt,Z[Dt]=Kt)}Z.length=Dt+1;const mt=e.getParameter(e.UNPACK_ROW_LENGTH),Ut=e.getParameter(e.UNPACK_SKIP_PIXELS),Nt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let ct=0,At=Z.length;ct<At;ct++){const Kt=Z[ct],zt=Math.floor(Kt.start/4),St=Math.ceil(Kt.count/4),ee=zt%x.width,F=Math.floor(zt/x.width),dt=St,yt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(e.UNPACK_SKIP_ROWS,F),n.texSubImage2D(e.TEXTURE_2D,0,ee,F,dt,yt,G,$,x.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,mt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(e.UNPACK_SKIP_ROWS,Nt)}}function j(T,x,G){let $=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=e.TEXTURE_3D);const at=gt(T,x),Z=x.source;n.bindTexture($,T.__webglTexture,e.TEXTURE0+G);const Dt=i.get(Z);if(Z.version!==Dt.__version||at===!0){n.activeTexture(e.TEXTURE0+G);const mt=he.getPrimaries(he.workingColorSpace),Ut=x.colorSpace===Fr?null:he.getPrimaries(x.colorSpace),Nt=x.colorSpace===Fr||mt===Ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ct=v(x.image,!1,r.maxTextureSize);ct=Jt(x,ct);const At=s.convert(x.format,x.colorSpace),Kt=s.convert(x.type);let zt=M(x.internalFormat,At,Kt,x.colorSpace,x.isVideoTexture);xt($,x);let St;const ee=x.mipmaps,F=x.isVideoTexture!==!0,dt=Dt.__version===void 0||at===!0,yt=Z.dataReady,It=C(x,ct);if(x.isDepthTexture)zt=y(x.format===ka,x.type),dt&&(F?n.texStorage2D(e.TEXTURE_2D,1,zt,ct.width,ct.height):n.texImage2D(e.TEXTURE_2D,0,zt,ct.width,ct.height,0,At,Kt,null));else if(x.isDataTexture)if(ee.length>0){F&&dt&&n.texStorage2D(e.TEXTURE_2D,It,zt,ee[0].width,ee[0].height);for(let ht=0,it=ee.length;ht<it;ht++)St=ee[ht],F?yt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,St.width,St.height,At,Kt,St.data):n.texImage2D(e.TEXTURE_2D,ht,zt,St.width,St.height,0,At,Kt,St.data);x.generateMipmaps=!1}else F?(dt&&n.texStorage2D(e.TEXTURE_2D,It,zt,ct.width,ct.height),yt&&bt(x,ct,At,Kt)):n.texImage2D(e.TEXTURE_2D,0,zt,ct.width,ct.height,0,At,Kt,ct.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){F&&dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,zt,ee[0].width,ee[0].height,ct.depth);for(let ht=0,it=ee.length;ht<it;ht++)if(St=ee[ht],x.format!==Ti)if(At!==null)if(F){if(yt)if(x.layerUpdates.size>0){const Bt=Qm(St.width,St.height,x.format,x.type);for(const Qt of x.layerUpdates){const Ae=St.data.subarray(Qt*Bt/St.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/St.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,Qt,St.width,St.height,1,At,Ae)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,ct.depth,At,St.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ht,zt,St.width,St.height,ct.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?yt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,ct.depth,At,Kt,St.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ht,zt,St.width,St.height,ct.depth,0,At,Kt,St.data)}else{F&&dt&&n.texStorage2D(e.TEXTURE_2D,It,zt,ee[0].width,ee[0].height);for(let ht=0,it=ee.length;ht<it;ht++)St=ee[ht],x.format!==Ti?At!==null?F?yt&&n.compressedTexSubImage2D(e.TEXTURE_2D,ht,0,0,St.width,St.height,At,St.data):n.compressedTexImage2D(e.TEXTURE_2D,ht,zt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?yt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,St.width,St.height,At,Kt,St.data):n.texImage2D(e.TEXTURE_2D,ht,zt,St.width,St.height,0,At,Kt,St.data)}else if(x.isDataArrayTexture)if(F){if(dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,It,zt,ct.width,ct.height,ct.depth),yt)if(x.layerUpdates.size>0){const ht=Qm(ct.width,ct.height,x.format,x.type);for(const it of x.layerUpdates){const Bt=ct.data.subarray(it*ht/ct.data.BYTES_PER_ELEMENT,(it+1)*ht/ct.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,At,Kt,Bt)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Kt,ct.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,zt,ct.width,ct.height,ct.depth,0,At,Kt,ct.data);else if(x.isData3DTexture)F?(dt&&n.texStorage3D(e.TEXTURE_3D,It,zt,ct.width,ct.height,ct.depth),yt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Kt,ct.data)):n.texImage3D(e.TEXTURE_3D,0,zt,ct.width,ct.height,ct.depth,0,At,Kt,ct.data);else if(x.isFramebufferTexture){if(dt)if(F)n.texStorage2D(e.TEXTURE_2D,It,zt,ct.width,ct.height);else{let ht=ct.width,it=ct.height;for(let Bt=0;Bt<It;Bt++)n.texImage2D(e.TEXTURE_2D,Bt,zt,ht,it,0,At,Kt,null),ht>>=1,it>>=1}}else if(ee.length>0){if(F&&dt){const ht=wt(ee[0]);n.texStorage2D(e.TEXTURE_2D,It,zt,ht.width,ht.height)}for(let ht=0,it=ee.length;ht<it;ht++)St=ee[ht],F?yt&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,At,Kt,St):n.texImage2D(e.TEXTURE_2D,ht,zt,At,Kt,St);x.generateMipmaps=!1}else if(F){if(dt){const ht=wt(ct);n.texStorage2D(e.TEXTURE_2D,It,zt,ht.width,ht.height)}yt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,At,Kt,ct)}else n.texImage2D(e.TEXTURE_2D,0,zt,At,Kt,ct);m(x)&&p($),Dt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function K(T,x,G){if(x.image.length!==6)return;const $=gt(T,x),at=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+G);const Z=i.get(at);if(at.version!==Z.__version||$===!0){n.activeTexture(e.TEXTURE0+G);const Dt=he.getPrimaries(he.workingColorSpace),mt=x.colorSpace===Fr?null:he.getPrimaries(x.colorSpace),Ut=x.colorSpace===Fr||Dt===mt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Nt=x.isCompressedTexture||x.image[0].isCompressedTexture,ct=x.image[0]&&x.image[0].isDataTexture,At=[];for(let it=0;it<6;it++)!Nt&&!ct?At[it]=v(x.image[it],!0,r.maxCubemapSize):At[it]=ct?x.image[it].image:x.image[it],At[it]=Jt(x,At[it]);const Kt=At[0],zt=s.convert(x.format,x.colorSpace),St=s.convert(x.type),ee=M(x.internalFormat,zt,St,x.colorSpace),F=x.isVideoTexture!==!0,dt=Z.__version===void 0||$===!0,yt=at.dataReady;let It=C(x,Kt);xt(e.TEXTURE_CUBE_MAP,x);let ht;if(Nt){F&&dt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,It,ee,Kt.width,Kt.height);for(let it=0;it<6;it++){ht=At[it].mipmaps;for(let Bt=0;Bt<ht.length;Bt++){const Qt=ht[Bt];x.format!==Ti?zt!==null?F?yt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,0,0,Qt.width,Qt.height,zt,Qt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,ee,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,0,0,Qt.width,Qt.height,zt,St,Qt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt,ee,Qt.width,Qt.height,0,zt,St,Qt.data)}}}else{if(ht=x.mipmaps,F&&dt){ht.length>0&&It++;const it=wt(At[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,It,ee,it.width,it.height)}for(let it=0;it<6;it++)if(ct){F?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,At[it].width,At[it].height,zt,St,At[it].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ee,At[it].width,At[it].height,0,zt,St,At[it].data);for(let Bt=0;Bt<ht.length;Bt++){const Ae=ht[Bt].image[it].image;F?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,0,0,Ae.width,Ae.height,zt,St,Ae.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,ee,Ae.width,Ae.height,0,zt,St,Ae.data)}}else{F?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,zt,St,At[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ee,zt,St,At[it]);for(let Bt=0;Bt<ht.length;Bt++){const Qt=ht[Bt];F?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,0,0,zt,St,Qt.image[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Bt+1,ee,zt,St,Qt.image[it])}}}m(x)&&p(e.TEXTURE_CUBE_MAP),Z.__version=at.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ut(T,x,G,$,at,Z){const Dt=s.convert(G.format,G.colorSpace),mt=s.convert(G.type),Ut=M(G.internalFormat,Dt,mt,G.colorSpace),Nt=i.get(x),ct=i.get(G);if(ct.__renderTarget=x,!Nt.__hasExternalTextures){const At=Math.max(1,x.width>>Z),Kt=Math.max(1,x.height>>Z);at===e.TEXTURE_3D||at===e.TEXTURE_2D_ARRAY?n.texImage3D(at,Z,Ut,At,Kt,x.depth,0,Dt,mt,null):n.texImage2D(at,Z,Ut,At,Kt,0,Dt,mt,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),lt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,at,ct.__webglTexture,0,pt(x)):(at===e.TEXTURE_2D||at>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,at,ct.__webglTexture,Z),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(T,x,G){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){const $=x.depthTexture,at=$&&$.isDepthTexture?$.type:null,Z=y(x.stencilBuffer,at),Dt=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,mt=pt(x);lt(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt,Z,x.width,x.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,mt,Z,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Z,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Dt,e.RENDERBUFFER,T)}else{const $=x.textures;for(let at=0;at<$.length;at++){const Z=$[at],Dt=s.convert(Z.format,Z.colorSpace),mt=s.convert(Z.type),Ut=M(Z.internalFormat,Dt,mt,Z.colorSpace),Nt=pt(x);G&&lt(x)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Nt,Ut,x.width,x.height):lt(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Nt,Ut,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Ut,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Tt(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);const at=$.__webglTexture,Z=pt(x);if(x.depthTexture.format===Ba)lt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,at,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,at,0);else if(x.depthTexture.format===ka)lt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,at,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function $t(T){const x=i.get(T),G=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const at=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",at)};$.addEventListener("dispose",at),x.__depthDisposeCallback=at}x.__boundDepthTexture=$}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const $=T.texture.mipmaps;$&&$.length>0?Tt(x.__webglFramebuffer[0],T):Tt(x.__webglFramebuffer,T)}else if(G){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=e.createRenderbuffer(),Ct(x.__webglDepthbuffer[$],T,!1);else{const at=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,at,e.RENDERBUFFER,Z)}}else{const $=T.texture.mipmaps;if($&&$.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Ct(x.__webglDepthbuffer,T,!1);else{const at=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,at,e.RENDERBUFFER,Z)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function te(T,x,G){const $=i.get(T);x!==void 0&&ut($.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&$t(T)}function U(T){const x=T.texture,G=i.get(T),$=i.get(x);T.addEventListener("dispose",R);const at=T.textures,Z=T.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=x.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let Ut=0;Ut<x.mipmaps.length;Ut++)G.__webglFramebuffer[mt][Ut]=e.createFramebuffer()}else G.__webglFramebuffer[mt]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<x.mipmaps.length;mt++)G.__webglFramebuffer[mt]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Dt)for(let mt=0,Ut=at.length;mt<Ut;mt++){const Nt=i.get(at[mt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=e.createTexture(),o.memory.textures++)}if(T.samples>0&&lt(T)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<at.length;mt++){const Ut=at[mt];G.__webglColorRenderbuffer[mt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const Nt=s.convert(Ut.format,Ut.colorSpace),ct=s.convert(Ut.type),At=M(Ut.internalFormat,Nt,ct,Ut.colorSpace,T.isXRRenderTarget===!0),Kt=pt(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Kt,At,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Ct(G.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Z){n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),xt(e.TEXTURE_CUBE_MAP,x);for(let mt=0;mt<6;mt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ut=0;Ut<x.mipmaps.length;Ut++)ut(G.__webglFramebuffer[mt][Ut],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ut);else ut(G.__webglFramebuffer[mt],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(x)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Dt){for(let mt=0,Ut=at.length;mt<Ut;mt++){const Nt=at[mt],ct=i.get(Nt);let At=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(At=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(At,ct.__webglTexture),xt(At,Nt),ut(G.__webglFramebuffer,T,Nt,e.COLOR_ATTACHMENT0+mt,At,0),m(Nt)&&p(At)}n.unbindTexture()}else{let mt=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(mt,$.__webglTexture),xt(mt,x),x.mipmaps&&x.mipmaps.length>0)for(let Ut=0;Ut<x.mipmaps.length;Ut++)ut(G.__webglFramebuffer[Ut],T,x,e.COLOR_ATTACHMENT0,mt,Ut);else ut(G.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,mt,0);m(x)&&p(mt),n.unbindTexture()}T.depthBuffer&&$t(T)}function tt(T){const x=T.textures;for(let G=0,$=x.length;G<$;G++){const at=x[G];if(m(at)){const Z=S(T),Dt=i.get(at).__webglTexture;n.bindTexture(Z,Dt),p(Z),n.unbindTexture()}}}const J=[],et=[];function nt(T){if(T.samples>0){if(lt(T)===!1){const x=T.textures,G=T.width,$=T.height;let at=e.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Dt=i.get(T),mt=x.length>1;if(mt)for(let Nt=0;Nt<x.length;Nt++)n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Ut=T.texture.mipmaps;Ut&&Ut.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<x.length;Nt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(at|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(at|=e.STENCIL_BUFFER_BIT)),mt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const ct=i.get(x[Nt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ct,0)}e.blitFramebuffer(0,0,G,$,0,0,G,$,at,e.NEAREST),l===!0&&(J.length=0,et.length=0,J.push(e.COLOR_ATTACHMENT0+Nt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(J.push(Z),et.push(Z),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,et)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,J))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),mt)for(let Nt=0;Nt<x.length;Nt++){n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const ct=i.get(x[Nt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.TEXTURE_2D,ct,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function pt(T){return Math.min(r.maxSamples,T.samples)}function lt(T){const x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _t(T){const x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Jt(T,x){const G=T.colorSpace,$=T.format,at=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==Eo&&G!==Fr&&(he.getTransfer(G)===ye?($!==Ti||at!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),x}function wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=te,this.setupRenderTarget=U,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=lt}function Kw(e,t){function n(i,r=Fr){let s;const o=he.getTransfer(r);if(i===qi)return e.UNSIGNED_BYTE;if(i===ud)return e.UNSIGNED_SHORT_4_4_4_4;if(i===fd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===g1)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===v1)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===p1)return e.BYTE;if(i===m1)return e.SHORT;if(i===Fa)return e.UNSIGNED_SHORT;if(i===hd)return e.INT;if(i===Ss)return e.UNSIGNED_INT;if(i===Gi)return e.FLOAT;if(i===Wi)return e.HALF_FLOAT;if(i===_1)return e.ALPHA;if(i===x1)return e.RGB;if(i===Ti)return e.RGBA;if(i===Ba)return e.DEPTH_COMPONENT;if(i===ka)return e.DEPTH_STENCIL;if(i===dd)return e.RED;if(i===pd)return e.RED_INTEGER;if(i===y1)return e.RG;if(i===md)return e.RG_INTEGER;if(i===gd)return e.RGBA_INTEGER;if(i===tc||i===ec||i===nc||i===ic)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zu||i===Vu||i===Gu||i===Hu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wu||i===Xu||i===Yu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wu||i===Xu)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qu||i===$u||i===ju||i===Ku||i===Zu||i===Ju||i===Qu||i===tf||i===ef||i===nf||i===rf||i===sf||i===of||i===af)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$u)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ju)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ku)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ju)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qu)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ef)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sf)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===of)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===af)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lf||i===cf||i===hf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===lf)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uf||i===ff||i===df||i===pf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===uf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ff)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===df)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const Zw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`;class Qw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new F1(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Ve({vertexShader:Zw,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new le(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tE extends Go{constructor(t,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Qw,p={},S=n.getContextAttributes();let M=null,y=null;const C=[],A=[],R=new st;let P=null;const w=new Hn;w.viewport=new we;const _=new Hn;_.viewport=new we;const I=[w,_],N=new xM;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let K=C[j];return K===void 0&&(K=new Wh,C[j]=K),K.getTargetRaySpace()},this.getControllerGrip=function(j){let K=C[j];return K===void 0&&(K=new Wh,C[j]=K),K.getGripSpace()},this.getHand=function(j){let K=C[j];return K===void 0&&(K=new Wh,C[j]=K),K.getHandSpace()};function O(j){const K=A.indexOf(j.inputSource);if(K===-1)return;const ut=C[K];ut!==void 0&&(ut.update(j.inputSource,j.frame,c||o),ut.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",X);for(let j=0;j<C.length;j++){const K=A[j];K!==null&&(A[j]=null,C[j].disconnect(K))}B=null,H=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(M),d=null,f=null,u=null,r=null,y=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",W),r.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Ct=null,Tt=null;S.depth&&(Tt=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ut=S.stencil?ka:Ba,Ct=S.stencil?Oa:Ss);const $t={colorFormat:n.RGBA8,depthFormat:Tt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer($t),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new di(f.textureWidth,f.textureHeight,{format:Ti,type:qi,depthTexture:new N1(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,ut),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new di(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),bt.setContext(r),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(j){for(let K=0;K<j.removed.length;K++){const ut=j.removed[K],Ct=A.indexOf(ut);Ct>=0&&(A[Ct]=null,C[Ct].disconnect(ut))}for(let K=0;K<j.added.length;K++){const ut=j.added[K];let Ct=A.indexOf(ut);if(Ct===-1){for(let $t=0;$t<C.length;$t++)if($t>=A.length){A.push(ut),Ct=$t;break}else if(A[$t]===null){A[$t]=ut,Ct=$t;break}if(Ct===-1)break}const Tt=C[Ct];Tt&&Tt.connect(ut)}}const k=new D,Q=new D;function rt(j,K,ut){k.setFromMatrixPosition(K.matrixWorld),Q.setFromMatrixPosition(ut.matrixWorld);const Ct=k.distanceTo(Q),Tt=K.projectionMatrix.elements,$t=ut.projectionMatrix.elements,te=Tt[14]/(Tt[10]-1),U=Tt[14]/(Tt[10]+1),tt=(Tt[9]+1)/Tt[5],J=(Tt[9]-1)/Tt[5],et=(Tt[8]-1)/Tt[0],nt=($t[8]+1)/$t[0],pt=te*et,lt=te*nt,_t=Ct/(-et+nt),Jt=_t*-et;if(K.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Jt),j.translateZ(_t),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Tt[10]===-1)j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const wt=te+_t,T=U+_t,x=pt-Jt,G=lt+(Ct-Jt),$=tt*U/T*wt,at=J*U/T*wt;j.projectionMatrix.makePerspective(x,G,$,at,wt,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ot(j,K){K===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(K.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let K=j.near,ut=j.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),N.near=_.near=w.near=K,N.far=_.far=w.far=ut,(B!==N.near||H!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=j.layers.mask|6,w.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;const Ct=j.parent,Tt=N.cameras;ot(N,Ct);for(let $t=0;$t<Tt.length;$t++)ot(Tt[$t],Ct);Tt.length===2?rt(N,w,_):N.projectionMatrix.copy(w.projectionMatrix),xt(j,N,Ct)};function xt(j,K,ut){ut===null?j.matrix.copy(K.matrixWorld):(j.matrix.copy(ut.matrixWorld),j.matrix.invert(),j.matrix.multiply(K.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=za*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return p[j]};let gt=null;function Lt(j,K){if(h=K.getViewerPose(c||o),g=K,h!==null){const ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ct=!1;ut.length!==N.cameras.length&&(N.cameras.length=0,Ct=!0);for(let U=0;U<ut.length;U++){const tt=ut[U];let J=null;if(d!==null)J=d.getViewport(tt);else{const nt=u.getViewSubImage(f,tt);J=nt.viewport,U===0&&(t.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(y))}let et=I[U];et===void 0&&(et=new Hn,et.layers.enable(U),et.viewport=new we,I[U]=et),et.matrix.fromArray(tt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(tt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(J.x,J.y,J.width,J.height),U===0&&(N.matrix.copy(et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ct===!0&&N.cameras.push(et)}const Tt=r.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const U=u.getDepthInformation(ut[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<ut.length;U++){const tt=ut[U].camera;if(tt){let J=p[tt];J||(J=new F1,p[tt]=J);const et=u.getCameraImage(tt);J.sourceTexture=et}}}}for(let ut=0;ut<C.length;ut++){const Ct=A[ut],Tt=C[ut];Ct!==null&&Tt!==void 0&&Tt.update(Ct,K,c||o)}gt&&gt(j,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const bt=new Y1;bt.setAnimationLoop(Lt),this.setAnimationLoop=function(j){gt=j},this.dispose=function(){}}}const os=new $i,eE=new me;function nE(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,C1(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,y=S.envMapRotation;M&&(m.envMap.value=M,os.copy(y),os.x*=-1,os.y*=-1,os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(eE.makeRotationFromEuler(os)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function iE(e,t,n,i){let r={},s={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const y=M.program;i.uniformBlockBinding(S,y)}function c(S,M){let y=r[S.id];y===void 0&&(g(S),y=h(S),r[S.id]=y,S.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(S,C);const A=t.render.frame;s[S.id]!==A&&(f(S),s[S.id]=A)}function h(S){const M=u();S.__bindingPointIndex=M;const y=e.createBuffer(),C=S.__size,A=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,C,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=r[S.id],y=S.uniforms,C=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let A=0,R=y.length;A<R;A++){const P=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,_=P.length;w<_;w++){const I=P[w];if(d(I,A,w,C)===!0){const N=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let H=0;for(let O=0;O<B.length;O++){const W=B[O],X=v(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,N+H,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,H),H+=X.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(S,M,y,C){const A=S.value,R=M+"_"+y;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{const P=C[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(S){const M=S.uniforms;let y=0;const C=16;for(let R=0,P=M.length;R<P;R++){const w=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,I=w.length;_<I;_++){const N=w[_],B=Array.isArray(N.value)?N.value:[N.value];for(let H=0,O=B.length;H<O;H++){const W=B[H],X=v(W),k=y%C,Q=k%X.boundary,rt=k+Q;y+=Q,rt!==0&&C-rt<X.storage&&(y+=C-rt),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=X.storage}}}const A=y%C;return A>0&&(y+=C-A),S.__size=y,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),e.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const S in r)e.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class rE{constructor(t={}){const{canvas:n=Kx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let C=!1;this._outputColorSpace=gn;let A=0,R=0,P=null,w=-1,_=null;const I=new we,N=new we;let B=null;const H=new Gt(0);let O=0,W=n.width,X=n.height,k=1,Q=null,rt=null;const ot=new we(0,0,W,X),xt=new we(0,0,W,X);let gt=!1;const Lt=new Sd;let bt=!1,j=!1;const K=new me,ut=new D,Ct=new we,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function te(){return P===null?k:1}let U=i;function tt(E,z){return n.getContext(E,z)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ld}`),n.addEventListener("webglcontextlost",yt,!1),n.addEventListener("webglcontextrestored",It,!1),n.addEventListener("webglcontextcreationerror",ht,!1),U===null){const z="webgl2";if(U=tt(z,E),U===null)throw tt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,et,nt,pt,lt,_t,Jt,wt,T,x,G,$,at,Z,Dt,mt,Ut,Nt,ct,At,Kt,zt,St,ee;function F(){J=new pb(U),J.init(),zt=new Kw(U,J),et=new ab(U,J,t,zt),nt=new $w(U,J),et.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),pt=new vb(U),lt=new Nw,_t=new jw(U,J,nt,lt,et,zt,pt),Jt=new cb(y),wt=new db(y),T=new bM(U),St=new sb(U,T),x=new mb(U,T,pt,St),G=new xb(U,x,T,pt),ct=new _b(U,et,_t),mt=new lb(lt),$=new Uw(y,Jt,wt,J,et,St,mt),at=new nE(y,lt),Z=new Ow,Dt=new Hw(J),Nt=new rb(y,Jt,wt,nt,G,d,l),Ut=new Yw(y,G,et),ee=new iE(U,pt,et,nt),At=new ob(U,J,pt),Kt=new gb(U,J,pt),pt.programs=$.programs,y.capabilities=et,y.extensions=J,y.properties=lt,y.renderLists=Z,y.shadowMap=Ut,y.state=nt,y.info=pt}F();const dt=new tE(y,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(W,X,!1))},this.getSize=function(E){return E.set(W,X)},this.setSize=function(E,z,Y=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,X=z,n.width=Math.floor(E*k),n.height=Math.floor(z*k),Y===!0&&(n.style.width=E+"px",n.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(W*k,X*k).floor()},this.setDrawingBufferSize=function(E,z,Y){W=E,X=z,k=Y,n.width=Math.floor(E*Y),n.height=Math.floor(z*Y),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ot)},this.setViewport=function(E,z,Y,q){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,z,Y,q),nt.viewport(I.copy(ot).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(xt)},this.setScissor=function(E,z,Y,q){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,z,Y,q),nt.scissor(N.copy(xt).multiplyScalar(k).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(E){nt.setScissorTest(gt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let q=0;if(E){let V=!1;if(P!==null){const ft=P.texture.format;V=ft===gd||ft===md||ft===pd}if(V){const ft=P.texture.type,Et=ft===qi||ft===Ss||ft===Fa||ft===Oa||ft===ud||ft===fd,Ft=Nt.getClearColor(),Pt=Nt.getClearAlpha(),jt=Ft.r,Zt=Ft.g,Xt=Ft.b;Et?(g[0]=jt,g[1]=Zt,g[2]=Xt,g[3]=Pt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=jt,v[1]=Zt,v[2]=Xt,v[3]=Pt,U.clearBufferiv(U.COLOR,0,v))}else q|=U.COLOR_BUFFER_BIT}z&&(q|=U.DEPTH_BUFFER_BIT),Y&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",yt,!1),n.removeEventListener("webglcontextrestored",It,!1),n.removeEventListener("webglcontextcreationerror",ht,!1),Nt.dispose(),Z.dispose(),Dt.dispose(),lt.dispose(),Jt.dispose(),wt.dispose(),G.dispose(),St.dispose(),ee.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ui),dt.removeEventListener("sessionend",sm),Qr.stop()};function yt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=pt.autoReset,z=Ut.enabled,Y=Ut.autoUpdate,q=Ut.needsUpdate,V=Ut.type;F(),pt.autoReset=E,Ut.enabled=z,Ut.autoUpdate=Y,Ut.needsUpdate=q,Ut.type=V}function ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function it(E){const z=E.target;z.removeEventListener("dispose",it),Bt(z)}function Bt(E){Qt(E),lt.remove(E)}function Qt(E){const z=lt.get(E).programs;z!==void 0&&(z.forEach(function(Y){$.releaseProgram(Y)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,q,V,ft){z===null&&(z=Tt);const Et=V.isMesh&&V.matrixWorld.determinant()<0,Ft=j_(E,z,Y,q,V);nt.setMaterial(q,Et);let Pt=Y.index,jt=1;if(q.wireframe===!0){if(Pt=x.getWireframeAttribute(Y),Pt===void 0)return;jt=2}const Zt=Y.drawRange,Xt=Y.attributes.position;let oe=Zt.start*jt,be=(Zt.start+Zt.count)*jt;ft!==null&&(oe=Math.max(oe,ft.start*jt),be=Math.min(be,(ft.start+ft.count)*jt)),Pt!==null?(oe=Math.max(oe,0),be=Math.min(be,Pt.count)):Xt!=null&&(oe=Math.max(oe,0),be=Math.min(be,Xt.count));const We=be-oe;if(We<0||We===1/0)return;St.setup(V,q,Ft,Y,Pt);let Le,Ee=At;if(Pt!==null&&(Le=T.get(Pt),Ee=Kt,Ee.setIndex(Le)),V.isMesh)q.wireframe===!0?(nt.setLineWidth(q.wireframeLinewidth*te()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(V.isLine){let qt=q.linewidth;qt===void 0&&(qt=1),nt.setLineWidth(qt*te()),V.isLineSegments?Ee.setMode(U.LINES):V.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else V.isPoints?Ee.setMode(U.POINTS):V.isSprite&&Ee.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ga("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Ee.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qt=V._multiDrawStarts,Be=V._multiDrawCounts,fe=V._multiDrawCount,Fn=Pt?T.get(Pt).bytesPerElement:1,Ls=lt.get(q).currentProgram.getUniforms();for(let On=0;On<fe;On++)Ls.setValue(U,"_gl_DrawID",On),Ee.render(qt[On]/Fn,Be[On])}else if(V.isInstancedMesh)Ee.renderInstances(oe,We,V.count);else if(Y.isInstancedBufferGeometry){const qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Be=Math.min(Y.instanceCount,qt);Ee.renderInstances(oe,We,Be)}else Ee.render(oe,We)};function Ae(E,z,Y){E.transparent===!0&&E.side===Pn&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,dl(E,z,Y),E.side=Mr,E.needsUpdate=!0,dl(E,z,Y),E.side=Pn):dl(E,z,Y)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),p=Dt.get(Y),p.init(z),M.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const q=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ft=V.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){const Ft=ft[Et];Ae(Ft,Y,V),q.add(Ft)}else Ae(ft,Y,V),q.add(ft)}),p=M.pop(),q},this.compileAsync=function(E,z,Y=null){const q=this.compile(E,z,Y);return new Promise(V=>{function ft(){if(q.forEach(function(Et){lt.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){V(E);return}setTimeout(ft,10)}J.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ge=null;function Qi(E){ge&&ge(E)}function Ui(){Qr.stop()}function sm(){Qr.start()}const Qr=new Y1;Qr.setAnimationLoop(Qi),typeof self<"u"&&Qr.setContext(self),this.setAnimationLoop=function(E){ge=E,dt.setAnimationLoop(E),E===null?Qr.stop():Qr.start()},dt.addEventListener("sessionstart",Ui),dt.addEventListener("sessionend",sm),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(z),z=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,P),p=Dt.get(E,M.length),p.init(z),M.push(p),K.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Lt.setFromProjectionMatrix(K,Hi,z.reversedDepth),j=this.localClippingEnabled,bt=mt.init(this.clippingPlanes,j),m=Z.get(E,S.length),m.init(),S.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&Mh(ft,z,-1/0,y.sortObjects)}Mh(E,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,rt),$t=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,$t&&Nt.addToRenderList(m,E),this.info.render.frame++,bt===!0&&mt.beginShadows();const Y=p.state.shadowsArray;Ut.render(Y,E,z),bt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,V=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ft=z.cameras;if(V.length>0)for(let Et=0,Ft=ft.length;Et<Ft;Et++){const Pt=ft[Et];am(q,V,E,Pt)}$t&&Nt.render(E);for(let Et=0,Ft=ft.length;Et<Ft;Et++){const Pt=ft[Et];om(m,E,Pt,Pt.viewport)}}else V.length>0&&am(q,V,E,z),$t&&Nt.render(E),om(m,E,z);P!==null&&R===0&&(_t.updateMultisampleRenderTarget(P),_t.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,z),St.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],bt===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Mh(E,z,Y,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Lt.intersectsSprite(E)){q&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);const Et=G.update(E),Ft=E.material;Ft.visible&&m.push(E,Et,Ft,Y,Ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Lt.intersectsObject(E))){const Et=G.update(E),Ft=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ct.copy(Et.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(Ft)){const Pt=Et.groups;for(let jt=0,Zt=Pt.length;jt<Zt;jt++){const Xt=Pt[jt],oe=Ft[Xt.materialIndex];oe&&oe.visible&&m.push(E,Et,oe,Y,Ct.z,Xt)}}else Ft.visible&&m.push(E,Et,Ft,Y,Ct.z,null)}}const ft=E.children;for(let Et=0,Ft=ft.length;Et<Ft;Et++)Mh(ft[Et],z,Y,q)}function om(E,z,Y,q){const V=E.opaque,ft=E.transmissive,Et=E.transparent;p.setupLightsView(Y),bt===!0&&mt.setGlobalState(y.clippingPlanes,Y),q&&nt.viewport(I.copy(q)),V.length>0&&fl(V,z,Y),ft.length>0&&fl(ft,z,Y),Et.length>0&&fl(Et,z,Y),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function am(E,z,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new di(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Wi:qi,minFilter:fr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const ft=p.state.transmissionRenderTarget[q.id],Et=q.viewport||I;ft.setSize(Et.z*y.transmissionResolutionScale,Et.w*y.transmissionResolutionScale);const Ft=y.getRenderTarget(),Pt=y.getActiveCubeFace(),jt=y.getActiveMipmapLevel();y.setRenderTarget(ft),y.getClearColor(H),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),$t&&Nt.render(Y);const Zt=y.toneMapping;y.toneMapping=Vr;const Xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),bt===!0&&mt.setGlobalState(y.clippingPlanes,q),fl(E,Y,q),_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft),J.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let be=0,We=z.length;be<We;be++){const Le=z[be],Ee=Le.object,qt=Le.geometry,Be=Le.material,fe=Le.group;if(Be.side===Pn&&Ee.layers.test(q.layers)){const Fn=Be.side;Be.side=bn,Be.needsUpdate=!0,lm(Ee,Y,q,qt,Be,fe),Be.side=Fn,Be.needsUpdate=!0,oe=!0}}oe===!0&&(_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft))}y.setRenderTarget(Ft,Pt,jt),y.setClearColor(H,O),Xt!==void 0&&(q.viewport=Xt),y.toneMapping=Zt}function fl(E,z,Y){const q=z.isScene===!0?z.overrideMaterial:null;for(let V=0,ft=E.length;V<ft;V++){const Et=E[V],Ft=Et.object,Pt=Et.geometry,jt=Et.group;let Zt=Et.material;Zt.allowOverride===!0&&q!==null&&(Zt=q),Ft.layers.test(Y.layers)&&lm(Ft,z,Y,Pt,Zt,jt)}}function lm(E,z,Y,q,V,ft){E.onBeforeRender(y,z,Y,q,V,ft),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,z,Y,q,E,ft),V.transparent===!0&&V.side===Pn&&V.forceSinglePass===!1?(V.side=bn,V.needsUpdate=!0,y.renderBufferDirect(Y,z,q,V,E,ft),V.side=Mr,V.needsUpdate=!0,y.renderBufferDirect(Y,z,q,V,E,ft),V.side=Pn):y.renderBufferDirect(Y,z,q,V,E,ft),E.onAfterRender(y,z,Y,q,V,ft)}function dl(E,z,Y){z.isScene!==!0&&(z=Tt);const q=lt.get(E),V=p.state.lights,ft=p.state.shadowsArray,Et=V.state.version,Ft=$.getParameters(E,V.state,ft,z,Y),Pt=$.getProgramCacheKey(Ft);let jt=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?wt:Jt).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",it),jt=new Map,q.programs=jt);let Zt=jt.get(Pt);if(Zt!==void 0){if(q.currentProgram===Zt&&q.lightsStateVersion===Et)return hm(E,Ft),Zt}else Ft.uniforms=$.getUniforms(E),E.onBeforeCompile(Ft,y),Zt=$.acquireProgram(Ft,Pt),jt.set(Pt,Zt),q.uniforms=Ft.uniforms;const Xt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=mt.uniform),hm(E,Ft),q.needsLights=Z_(E),q.lightsStateVersion=Et,q.needsLights&&(Xt.ambientLightColor.value=V.state.ambient,Xt.lightProbe.value=V.state.probe,Xt.directionalLights.value=V.state.directional,Xt.directionalLightShadows.value=V.state.directionalShadow,Xt.spotLights.value=V.state.spot,Xt.spotLightShadows.value=V.state.spotShadow,Xt.rectAreaLights.value=V.state.rectArea,Xt.ltc_1.value=V.state.rectAreaLTC1,Xt.ltc_2.value=V.state.rectAreaLTC2,Xt.pointLights.value=V.state.point,Xt.pointLightShadows.value=V.state.pointShadow,Xt.hemisphereLights.value=V.state.hemi,Xt.directionalShadowMap.value=V.state.directionalShadowMap,Xt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xt.spotShadowMap.value=V.state.spotShadowMap,Xt.spotLightMatrix.value=V.state.spotLightMatrix,Xt.spotLightMap.value=V.state.spotLightMap,Xt.pointShadowMap.value=V.state.pointShadowMap,Xt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Zt,q.uniformsList=null,Zt}function cm(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=rc.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function hm(E,z){const Y=lt.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function j_(E,z,Y,q,V){z.isScene!==!0&&(z=Tt),_t.resetTextureUnits();const ft=z.fog,Et=q.isMeshStandardMaterial?z.environment:null,Ft=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Eo,Pt=(q.isMeshStandardMaterial?wt:Jt).get(q.envMap||Et),jt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Zt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Xt=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,be=!!Y.morphAttributes.color;let We=Vr;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(We=y.toneMapping);const Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=Le!==void 0?Le.length:0,qt=lt.get(q),Be=p.state.lights;if(bt===!0&&(j===!0||E!==_)){const yn=E===_&&q.id===w;mt.setState(q,E,yn)}let fe=!1;q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Be.state.version||qt.outputColorSpace!==Ft||V.isBatchedMesh&&qt.batching===!1||!V.isBatchedMesh&&qt.batching===!0||V.isBatchedMesh&&qt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&qt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&qt.instancing===!1||!V.isInstancedMesh&&qt.instancing===!0||V.isSkinnedMesh&&qt.skinning===!1||!V.isSkinnedMesh&&qt.skinning===!0||V.isInstancedMesh&&qt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&qt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&qt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&qt.instancingMorph===!1&&V.morphTexture!==null||qt.envMap!==Pt||q.fog===!0&&qt.fog!==ft||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==mt.numPlanes||qt.numIntersection!==mt.numIntersection)||qt.vertexAlphas!==jt||qt.vertexTangents!==Zt||qt.morphTargets!==Xt||qt.morphNormals!==oe||qt.morphColors!==be||qt.toneMapping!==We||qt.morphTargetsCount!==Ee)&&(fe=!0):(fe=!0,qt.__version=q.version);let Fn=qt.currentProgram;fe===!0&&(Fn=dl(q,z,V));let Ls=!1,On=!1,ea=!1;const ke=Fn.getUniforms(),Qn=qt.uniforms;if(nt.useProgram(Fn.program)&&(Ls=!0,On=!0,ea=!0),q.id!==w&&(w=q.id,On=!0),Ls||_!==E){nt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ke.setValue(U,"projectionMatrix",E.projectionMatrix),ke.setValue(U,"viewMatrix",E.matrixWorldInverse);const An=ke.map.cameraPosition;An!==void 0&&An.setValue(U,ut.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&ke.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ke.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,On=!0,ea=!0)}if(V.isSkinnedMesh){ke.setOptional(U,V,"bindMatrix"),ke.setOptional(U,V,"bindMatrixInverse");const yn=V.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),ke.setValue(U,"boneTexture",yn.boneTexture,_t))}V.isBatchedMesh&&(ke.setOptional(U,V,"batchingTexture"),ke.setValue(U,"batchingTexture",V._matricesTexture,_t),ke.setOptional(U,V,"batchingIdTexture"),ke.setValue(U,"batchingIdTexture",V._indirectTexture,_t),ke.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ke.setValue(U,"batchingColorTexture",V._colorsTexture,_t));const ti=Y.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ct.update(V,Y,Fn),(On||qt.receiveShadow!==V.receiveShadow)&&(qt.receiveShadow=V.receiveShadow,ke.setValue(U,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Qn.envMap.value=Pt,Qn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Qn.envMapIntensity.value=z.environmentIntensity),On&&(ke.setValue(U,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&K_(Qn,ea),ft&&q.fog===!0&&at.refreshFogUniforms(Qn,ft),at.refreshMaterialUniforms(Qn,q,k,X,p.state.transmissionRenderTarget[E.id]),rc.upload(U,cm(qt),Qn,_t)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(rc.upload(U,cm(qt),Qn,_t),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ke.setValue(U,"center",V.center),ke.setValue(U,"modelViewMatrix",V.modelViewMatrix),ke.setValue(U,"normalMatrix",V.normalMatrix),ke.setValue(U,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const yn=q.uniformsGroups;for(let An=0,Sh=yn.length;An<Sh;An++){const ts=yn[An];ee.update(ts,Fn),ee.bind(ts,Fn)}}return Fn}function K_(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Z_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,z,Y){const q=lt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=z,lt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const Y=lt.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};const J_=U.createFramebuffer();this.setRenderTarget=function(E,z=0,Y=0){P=E,A=z,R=Y;let q=!0,V=null,ft=!1,Et=!1;if(E){const Pt=lt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)_t.setupRenderTarget(E);else if(Pt.__hasExternalTextures)_t.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xt=E.depthTexture;if(Pt.__boundDepthTexture!==Xt){if(Xt!==null&&lt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(E)}}const jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Et=!0);const Zt=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?V=Zt[z][Y]:V=Zt[z],ft=!0):E.samples>0&&_t.useMultisampledRTT(E)===!1?V=lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?V=Zt[Y]:V=Zt,I.copy(E.viewport),N.copy(E.scissor),B=E.scissorTest}else I.copy(ot).multiplyScalar(k).floor(),N.copy(xt).multiplyScalar(k).floor(),B=gt;if(Y!==0&&(V=J_),nt.bindFramebuffer(U.FRAMEBUFFER,V)&&q&&nt.drawBuffers(E,V),nt.viewport(I),nt.scissor(N),nt.setScissorTest(B),ft){const Pt=lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,Y)}else if(Et){const Pt=z;for(let jt=0;jt<E.textures.length;jt++){const Zt=lt.get(E.textures[jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+jt,Zt.__webglTexture,Y,Pt)}}else if(E!==null&&Y!==0){const Pt=lt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(E,z,Y,q,V,ft,Et,Ft=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){nt.bindFramebuffer(U.FRAMEBUFFER,Pt);try{const jt=E.textures[Ft],Zt=jt.format,Xt=jt.type;if(!et.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&Y>=0&&Y<=E.height-V&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(z,Y,q,V,zt.convert(Zt),zt.convert(Xt),ft))}finally{const jt=P!==null?lt.get(P).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,q,V,ft,Et,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt)if(z>=0&&z<=E.width-q&&Y>=0&&Y<=E.height-V){nt.bindFramebuffer(U.FRAMEBUFFER,Pt);const jt=E.textures[Ft],Zt=jt.format,Xt=jt.type;if(!et.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,oe),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(z,Y,q,V,zt.convert(Zt),zt.convert(Xt),0);const be=P!==null?lt.get(P).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,be);const We=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Zx(U,We,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,oe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.deleteBuffer(oe),U.deleteSync(We),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){const q=Math.pow(2,-Y),V=Math.floor(E.image.width*q),ft=Math.floor(E.image.height*q),Et=z!==null?z.x:0,Ft=z!==null?z.y:0;_t.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Et,Ft,V,ft),nt.unbindTexture()};const Q_=U.createFramebuffer(),tx=U.createFramebuffer();this.copyTextureToTexture=function(E,z,Y=null,q=null,V=0,ft=null){ft===null&&(V!==0?(Ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=V,V=0):ft=0);let Et,Ft,Pt,jt,Zt,Xt,oe,be,We;const Le=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(Y!==null)Et=Y.max.x-Y.min.x,Ft=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,jt=Y.min.x,Zt=Y.min.y,Xt=Y.isBox3?Y.min.z:0;else{const ti=Math.pow(2,-V);Et=Math.floor(Le.width*ti),Ft=Math.floor(Le.height*ti),E.isDataArrayTexture?Pt=Le.depth:E.isData3DTexture?Pt=Math.floor(Le.depth*ti):Pt=1,jt=0,Zt=0,Xt=0}q!==null?(oe=q.x,be=q.y,We=q.z):(oe=0,be=0,We=0);const Ee=zt.convert(z.format),qt=zt.convert(z.type);let Be;z.isData3DTexture?(_t.setTexture3D(z,0),Be=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_t.setTexture2DArray(z,0),Be=U.TEXTURE_2D_ARRAY):(_t.setTexture2D(z,0),Be=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const fe=U.getParameter(U.UNPACK_ROW_LENGTH),Fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ls=U.getParameter(U.UNPACK_SKIP_PIXELS),On=U.getParameter(U.UNPACK_SKIP_ROWS),ea=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);const ke=E.isDataArrayTexture||E.isData3DTexture,Qn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const ti=lt.get(E),yn=lt.get(z),An=lt.get(ti.__renderTarget),Sh=lt.get(yn.__renderTarget);nt.bindFramebuffer(U.READ_FRAMEBUFFER,An.__webglFramebuffer),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sh.__webglFramebuffer);for(let ts=0;ts<Pt;ts++)ke&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,V,Xt+ts),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(z).__webglTexture,ft,We+ts)),U.blitFramebuffer(jt,Zt,Et,Ft,oe,be,Et,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||lt.has(E)){const ti=lt.get(E),yn=lt.get(z);nt.bindFramebuffer(U.READ_FRAMEBUFFER,Q_),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,tx);for(let An=0;An<Pt;An++)ke?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ti.__webglTexture,V,Xt+An):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ti.__webglTexture,V),Qn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,ft,We+An):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,ft),V!==0?U.blitFramebuffer(jt,Zt,Et,Ft,oe,be,Et,Ft,U.COLOR_BUFFER_BIT,U.NEAREST):Qn?U.copyTexSubImage3D(Be,ft,oe,be,We+An,jt,Zt,Et,Ft):U.copyTexSubImage2D(Be,ft,oe,be,jt,Zt,Et,Ft);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Be,ft,oe,be,We,Et,Ft,Pt,Ee,qt,Le.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Be,ft,oe,be,We,Et,Ft,Pt,Ee,Le.data):U.texSubImage3D(Be,ft,oe,be,We,Et,Ft,Pt,Ee,qt,Le):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,oe,be,Et,Ft,Ee,qt,Le.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,oe,be,Le.width,Le.height,Ee,Le.data):U.texSubImage2D(U.TEXTURE_2D,ft,oe,be,Et,Ft,Ee,qt,Le);U.pixelStorei(U.UNPACK_ROW_LENGTH,fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ls),U.pixelStorei(U.UNPACK_SKIP_ROWS,On),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ea),ft===0&&z.generateMipmaps&&U.generateMipmap(Be),nt.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&_t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?_t.setTextureCube(E,0):E.isData3DTexture?_t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_t.setTexture2DArray(E,0):_t.setTexture2D(E,0),nt.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,nt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}}const sc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sE=new Ld(-1,1,1,-1,0,1);class oE extends Fe{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const aE=new oE;class Dd{constructor(t){this._mesh=new le(aE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class lE extends Yo{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ha.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Dd(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class b0 extends Yo{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class cE extends Yo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class hE{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new st);this._width=i.width,this._height=i.height,n=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lE(sc),this.copyPass.material.blending=mr,this.clock=new yM}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}b0!==void 0&&(o instanceof b0?i=!0:o instanceof cE&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class uE extends Yo{constructor(t,n,i=null,r=null,s=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,n,i){const r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}}const fE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Co extends Yo{constructor(t,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new di(s,o,{type:Wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new di(s,o,{type:Wi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new di(s,o,{type:Wi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=fE;this.highPassUniforms=Ha.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ha.clone(sc.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:sc.vertexShader,fragmentShader:sc.fragmentShader,blending:Ce,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new Ci,this._fsQuad=new Dd(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new st(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,n,i,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Co.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Co.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}}Co.BlurDirectionX=new st(1,0);Co.BlurDirectionY=new st(0,1);const Yl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class dE extends Yo{constructor(){super(),this.uniforms=Ha.clone(Yl.uniforms),this.material=new lM({name:Yl.name,uniforms:this.uniforms,vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader}),this._fsQuad=new Dd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===a1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===l1?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===c1?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===u1?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===f1?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===h1&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ma=new D;function ni(e,t,n,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ma.copy(t),ma[i]=0,ma.normalize();const c=.5*o/(o+a),h=1-ma.angleTo(e)/l;return Math.sign(ma[n])===1?h*c:a/(o+a)+c+c*(1-h)}class Ur extends Wo{constructor(t=1,n=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,n/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,h=new D(t,n,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new D,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[S+0]=ni(v,c,"z","y",s,i),d[S+1]=1-ni(v,c,"y","z",s,n);break;case 1:v.set(-1,0,0),d[S+0]=1-ni(v,c,"z","y",s,i),d[S+1]=1-ni(v,c,"y","z",s,n);break;case 2:v.set(0,1,0),d[S+0]=1-ni(v,c,"x","z",s,t),d[S+1]=ni(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[S+0]=1-ni(v,c,"x","z",s,t),d[S+1]=1-ni(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[S+0]=1-ni(v,c,"x","y",s,t),d[S+1]=1-ni(v,c,"y","x",s,n);break;case 5:v.set(0,0,-1),d[S+0]=ni(v,c,"x","y",s,t),d[S+1]=1-ni(v,c,"y","x",s,n);break}}static fromJSON(t){return new Ur(t.width,t.height,t.depth,t.segments,t.radius)}}const qa=[{baseY:1.35,height:2.05,radius:3.15,lobes:7,phase:.25,twist:.055},{baseY:2.3,height:1.95,radius:2.68,lobes:8,phase:1.15,twist:-.05},{baseY:3.25,height:1.85,radius:2.22,lobes:7,phase:2.05,twist:.06},{baseY:4.2,height:1.75,radius:1.78,lobes:6,phase:.62,twist:-.055},{baseY:5.1,height:1.65,radius:1.36,lobes:6,phase:1.75,twist:.06},{baseY:5.98,height:1.5,radius:.96,lobes:5,phase:2.6,twist:-.06},{baseY:6.8,height:1.3,radius:.58,lobes:5,phase:.95,twist:.07}].map(e=>({...e,topY:e.baseY+e.height})),ds=qa[qa.length-1].topY,pE=.92;function Z1(e,t){if(t<e.baseY||t>e.topY)return 0;const n=(e.topY-t)/e.height;return e.radius*Math.pow(Math.max(0,n),pE)}function Ei(e){let t=0;for(const n of qa){const i=Z1(n,e);i>t&&(t=i)}return t}function mE(e,t){t<e&&([e,t]=[t,e]);let n=0;for(const i of qa){if(t<i.baseY||e>i.topY)continue;const r=Math.max(e,i.baseY),s=Z1(i,r);s>n&&(n=s)}return n}const Yt=Math.PI*2;function Oc(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const xn=(e,t,n)=>Math.min(n,Math.max(t,e)),_s=(e,t)=>(e%t+t)%t,bi=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function gE(e,t){let n=_s(t-e+Math.PI,Yt)-Math.PI;return n===-Math.PI&&(n=Math.PI),n}function J1(e,t,n,i){return e+gE(e,t)*(1-Math.exp(-n*i))}function Dn(e,t){const n=document.createElement("canvas");return n.width=e,n.height=t,n}function Un(e,{srgb:t=!0}={}){const n=new U1(e);return t&&(n.colorSpace=gn),n.minFilter=fr,n.magFilter=hi,n.generateMipmaps=!0,n}function dr(e,t,n=1){const i=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453123;return i-Math.floor(i)}function Q1(e,t,n=1){const i=Math.floor(e),r=Math.floor(t),s=e-i,o=t-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=dr(i,r,n),h=dr(i+1,r,n),u=dr(i,r+1,n),f=dr(i+1,r+1,n);return(c+(h-c)*a)*(1-l)+(u+(f-u)*a)*l}function Nr(e,t,n=1,i=4){let r=0,s=.5,o=0;for(let a=0;a<i;a+=1)r+=s*Q1(e,t,n+a*13.17),o+=s,e=e*2.07+11.3,t=t*2.07+7.9,s*=.5;return r/o}function _c(e,t,n=1,i=6,r=4){let s=0,o=0;for(let a=0;a<i;a+=1){const l=1+Math.floor(dr(a,1,n)*r),c=1+Math.floor(dr(a,2,n)*r),h=dr(a,3,n)*Math.PI*2,u=1/(1+a*.24);s+=Math.sin((e*l+t*c)*Math.PI*2+h)*u,o+=u}return s/o}function Bc(e=256){const t=Dn(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,0.95)"),r.addColorStop(.28,"rgba(255,255,255,0.58)"),r.addColorStop(.55,"rgba(255,255,255,0.16)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),Un(t)}function vE(e=256){const t=Dn(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.08,"rgba(255,255,255,0.8)"),r.addColorStop(.22,"rgba(190,215,255,0.18)"),r.addColorStop(1,"rgba(160,190,255,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),n.globalCompositeOperation="lighter";function s(o,a,l,c){n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(-a,0,a,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(-a,0),n.quadraticCurveTo(0,-l,a,0),n.quadraticCurveTo(0,l,-a,0),n.fill(),n.restore()}return s(0,i*.98,i*.07,.95),s(Math.PI/2,i*.98,i*.07,.95),s(Math.PI/4,i*.42,i*.035,.5),s(-Math.PI/4,i*.42,i*.035,.5),Un(t)}function tv(e=256){const t=Dn(e,e),n=t.getContext("2d"),i=e/2,r=e*.415;n.save(),n.translate(i,i),n.lineCap="round",n.strokeStyle="rgba(255,255,255,0.96)",n.shadowColor="rgba(255,224,170,0.95)",n.shadowBlur=e*.035,n.lineWidth=e*.013;for(let s=0;s<4;s+=1){const o=s*(Math.PI/2)+.22;n.beginPath(),n.arc(0,0,r,o,o+Math.PI/2-.44),n.stroke()}n.fillStyle="rgba(255,255,255,0.98)";for(let s=0;s<4;s+=1){const o=s*(Math.PI/2),a=Math.cos(o)*r,l=Math.sin(o)*r;n.save(),n.translate(a,l),n.rotate(o),n.beginPath(),n.moveTo(e*.022,0),n.lineTo(0,e*.011),n.lineTo(-e*.022,0),n.lineTo(0,-e*.011),n.closePath(),n.fill(),n.restore()}return n.restore(),Un(t)}function _E(e=512){const t=Dn(e,e),n=t.getContext("2d"),i=e/2;n.globalCompositeOperation="lighter";const r=n.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,232,170,0.95)"),r.addColorStop(.12,"rgba(255,214,125,0.45)"),r.addColorStop(.36,"rgba(255,196,96,0.1)"),r.addColorStop(1,"rgba(255,180,70,0)"),n.fillStyle=r,n.fillRect(0,0,e,e);for(let s=0;s<16;s+=1){const o=s/16*Math.PI*2,a=s%2===0,l=a?i*.96:i*.58,c=a?i*.045:i*.03;n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(0,0,l,0);h.addColorStop(0,"rgba(255,240,200,0.7)"),h.addColorStop(.35,"rgba(255,216,140,0.28)"),h.addColorStop(1,"rgba(255,200,100,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(0,-c),n.quadraticCurveTo(l*.5,-c*.2,l,0),n.quadraticCurveTo(l*.5,c*.2,0,c),n.closePath(),n.fill(),n.restore()}return Un(t)}function xE(e=768){const t=Dn(e,e),n=t.getContext("2d"),i=e/2,r=e*.315,s=n.createImageData(e,e),o=s.data,a=[[-.34,-.08,.34,.37,-.3,.74],[-.1,-.33,.23,.18,.2,.58],[.15,-.28,.24,.16,-.1,.56],[.34,-.08,.16,.29,.22,.54],[.42,.2,.13,.19,.38,.43],[-.2,.16,.2,.21,.45,.45],[.09,.38,.22,.18,.1,.4],[-.55,.23,.16,.24,-.35,.38],[.54,.01,.09,.14,.15,.34]].map(([S,M,y,C,A,R])=>({mx:S,my:M,rx:y,ry:C,weight:R,cos:Math.cos(A),sin:Math.sin(A)})),l=[-.4,-.46,.79],c=Math.hypot(...l),[h,u,f]=l.map(S=>S/c);for(let S=0;S<e;S+=1){const M=(S+.5-i)/r;for(let y=0;y<e;y+=1){const C=(y+.5-i)/r,A=C*C+M*M;if(A>1)continue;const R=Math.sqrt(A),P=Math.sqrt(Math.max(0,1-A)),w=(S*e+y)*4,_=C+(Nr(C*3+3.7,M*3+1.9,21,3)-.5)*.16,I=M+(Nr(C*3+8.1,M*3+5.6,24,3)-.5)*.16;let N=0;for(const tt of a){const J=_-tt.mx,et=I-tt.my,nt=(J*tt.cos+et*tt.sin)/tt.rx,pt=(-J*tt.sin+et*tt.cos)/tt.ry;N+=tt.weight*Math.exp(-1.55*(nt*nt+pt*pt))}N=Math.min(1,N*1.24),N=N*N*(3-2*N);const B=Nr(C*7.5+4.2,M*7.5+9.4,33,4),H=Nr(C*26+1.7,M*26+2.8,41,3),O=Nr(C*64+8.3,M*64+4.1,47,2),W=[232,227,214],X=[104,114,129],k=.94+(B-.5)*.2+(H-.5)*.14+(O-.5)*.09,Q=N*.76;let rt=(W[0]*(1-Q)+X[0]*Q)*k,ot=(W[1]*(1-Q)+X[1]*Q)*k,xt=(W[2]*(1-Q)+X[2]*Q)*k;const gt=C+.045,Lt=M-.37,bt=Math.hypot(gt,Lt);if(bt>.025&&bt<1.1){const tt=Math.atan2(Lt,gt),J=Math.pow(Math.max(0,Math.sin(tt*25+Math.sin(tt*5.2)*.8)),24)*Math.exp(-bt*2.8)*.36;rt+=220*J,ot+=215*J,xt+=196*J}const j=C-.23,K=M-.12,ut=Math.hypot(j,K);if(ut>.018&&ut<.6){const tt=Math.atan2(K,j),J=Math.pow(Math.max(0,Math.sin(tt*13+1.3)),16)*Math.exp(-ut*5.2)*.17;rt+=220*J,ot+=210*J,xt+=180*J}const Ct=Math.pow(Nr(C*42+3.1,M*42+7.7,57,2),7)*.38;rt+=150*Ct,ot+=150*Ct,xt+=145*Ct;const Tt=Math.max(0,C*h+M*u+P*f),te=(.29+.69*Math.pow(Tt,.57))*(.84+.16*P)+.035,U=Math.max(0,Math.min(1,(1-R)*r/1.35+.5));o[w]=Math.min(255,rt*te),o[w+1]=Math.min(255,ot*te),o[w+2]=Math.min(255,xt*te),o[w+3]=Math.round(U*255)}}n.putImageData(s,0,0);const d=Oc(168935646);n.save(),n.globalCompositeOperation="source-atop";for(let S=0;S<125;S+=1){const M=d()*Math.PI*2,y=Math.sqrt(d())*r*.93,C=i+Math.cos(M)*y,A=i+Math.sin(M)*y,R=r*(.007+Math.pow(d(),2.2)*.05),P=C-R*.16,w=A-R*.18,_=n.createRadialGradient(P,w,R*.05,C,A,R);_.addColorStop(0,"rgba(26,32,44,0.26)"),_.addColorStop(.58,"rgba(35,41,52,0.11)"),_.addColorStop(.82,"rgba(255,247,227,0.17)"),_.addColorStop(1,"rgba(255,247,227,0)"),n.fillStyle=_,n.beginPath(),n.ellipse(C,A,R,R*(.72+d()*.36),d()*Math.PI,0,Math.PI*2),n.fill()}const g=i-.045*r,v=i+.37*r;for(let S=0;S<30;S+=1){const M=S/30*Math.PI*2+(d()-.5)*.2,y=r*(.25+d()*.72);n.strokeStyle=`rgba(255,248,226,${.015+d()*.02})`,n.lineWidth=Math.max(1,r*(.0025+d()*.012)),n.beginPath(),n.moveTo(g,v),n.lineTo(g+Math.cos(M)*y,v+Math.sin(M)*y),n.stroke()}let m=n.createRadialGradient(g,v,0,g,v,r*.055);m.addColorStop(0,"rgba(255,249,229,0.62)"),m.addColorStop(.25,"rgba(255,247,224,0.25)"),m.addColorStop(1,"rgba(255,245,215,0)"),n.fillStyle=m,n.beginPath(),n.arc(g,v,r*.055,0,Math.PI*2),n.fill(),n.restore(),n.globalCompositeOperation="destination-over";const p=n.createRadialGradient(i,i,r*.82,i,i,e*.5);return p.addColorStop(0,"rgba(194,214,255,0.32)"),p.addColorStop(.38,"rgba(138,170,245,0.16)"),p.addColorStop(.72,"rgba(100,130,225,0.05)"),p.addColorStop(1,"rgba(80,100,200,0)"),n.fillStyle=p,n.fillRect(0,0,e,e),n.globalCompositeOperation="source-over",Un(t)}function yE(e=128){const t=Dn(e,e),n=t.getContext("2d"),i=e/2;n.translate(i,i),n.lineCap="round",n.shadowColor="rgba(210,230,255,0.95)",n.shadowBlur=e*.055;const r=e*.36;for(let o=0;o<6;o+=1){n.save(),n.rotate(o/6*Math.PI*2),n.strokeStyle="rgba(250,253,255,0.97)",n.lineWidth=Math.max(1.4,e*.034),n.beginPath(),n.moveTo(0,0),n.lineTo(r,0),n.stroke(),n.lineWidth=Math.max(1,e*.023);for(const[a,l,c]of[[.42,.24,.92],[.66,.2,.86],[.84,.12,.78]])for(const h of[-1,1])n.beginPath(),n.moveTo(r*a,0),n.lineTo(r*(a+Math.cos(c)*l),h*r*Math.sin(c)*l),n.stroke();n.restore()}const s=n.createRadialGradient(0,0,0,0,0,e*.13);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.36,"rgba(240,248,255,0.85)"),s.addColorStop(1,"rgba(220,236,255,0)"),n.fillStyle=s,n.beginPath(),n.arc(0,0,e*.13,0,Math.PI*2),n.fill(),n.shadowBlur=0,Un(t)}function ME(e=512){const t=Dn(e,e),n=t.getContext("2d"),i=n.createImageData(e,e),r=i.data,s=Math.PI*2,o=73;for(let l=0;l<e;l+=1){const c=l/e;for(let h=0;h<e;h+=1){const u=h/e,f=Math.sin(u*s*3+Math.sin(c*s*2)*.8)*.5+Math.sin(c*s*4+Math.sin(u*s*3)*.6)*.34,d=_c(u,c,o,6,4)*.55,g=_c(u,c,o+9,6,17)*.5,v=dr(h,l,o+37);let m=171+f*3+d*30+g*18;v>.9965&&(m+=(v-.9965)*9e3);const p=(l*e+h)*4;r[p]=Math.max(0,Math.min(255,m*.87)),r[p+1]=Math.max(0,Math.min(255,m*.95)),r[p+2]=Math.max(0,Math.min(255,m*1.1)),r[p+3]=255}}n.putImageData(i,0,0);const a=Oc(98629031);for(let l=0;l<1100;l+=1){const c=a()*e,h=a()*e,u=.35+Math.pow(a(),3)*1.6;n.fillStyle=`rgba(238,247,255,${.3+a()*.58})`,n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n.fill()}return Un(t)}function SE(e=512){const t=Dn(e,e),n=t.getContext("2d"),i=new Float32Array(e*e),r=Math.PI*2,s=61,o=(h,u)=>{const f=Math.sin(h*r*2+Math.sin(u*r*1.5)*.9)*.2+Math.sin(u*r*1.3+Math.sin(h*r*2)*.7)*.12,d=_c(h,u,s,6,4)*.78,g=_c(h,u,s+3,4,13)*.18;return f+d+g};for(let h=0;h<e;h+=1)for(let u=0;u<e;u+=1)i[h*e+u]=o(u/e,h/e);const a=n.createImageData(e,e),l=a.data,c=24;for(let h=0;h<e;h+=1){const u=(h-1+e)%e,f=(h+1)%e;for(let d=0;d<e;d+=1){const g=(d-1+e)%e,v=(d+1)%e,m=(i[h*e+v]-i[h*e+g])*c,p=(i[f*e+d]-i[u*e+d])*c;let S=-m,M=p,y=1;const C=Math.hypot(S,M,y);S/=C,M/=C,y/=C;const A=(h*e+d)*4;l[A]=Math.round((S*.5+.5)*255),l[A+1]=Math.round((M*.5+.5)*255),l[A+2]=Math.round((y*.5+.5)*255),l[A+3]=255}}return n.putImageData(a,0,0),Un(t,{srgb:!1})}function bE(e=256){const t=Dn(e,e),n=t.getContext("2d"),i=n.createImageData(e,e),r=i.data;for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){const l=(dr(a,o,19)-.5)*62,c=Math.sin(a*.55+Math.sin(o*.08)*2.2)*9+Math.sin(o*.31+a*.09)*7,h=(Q1(a*.045,o*.045,23)-.5)*44,u=Math.max(0,Math.min(255,128+l+c+h)),f=(o*e+a)*4;r[f]=u,r[f+1]=u,r[f+2]=u,r[f+3]=255}n.putImageData(i,0,0);const s=Un(t,{srgb:!1});return s.wrapS=ur,s.wrapT=ur,s}function ev(e=512,t=64){const n=Dn(e,t),i=n.getContext("2d"),r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.35,"rgba(180,215,255,0.22)"),r.addColorStop(.78,"rgba(240,247,255,0.85)"),r.addColorStop(.93,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.ellipse(e/2,t/2,e/2,t*.22,0,0,Math.PI*2),i.fill();const s=i.createRadialGradient(e*.93,t/2,0,e*.93,t/2,t*.8);return s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.45,"rgba(200,225,255,0.2)"),s.addColorStop(1,"rgba(180,210,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),Un(n)}function wE(e=512){const t=Dn(e,e),n=t.getContext("2d");n.clearRect(0,0,e,e),n.globalCompositeOperation="lighter";const i=[{x:.5,y:.48,r:.46,color:"rgba(86, 72, 214, 0.5)"},{x:.32,y:.5,r:.34,color:"rgba(34, 158, 178, 0.36)"},{x:.68,y:.46,r:.33,color:"rgba(190, 82, 178, 0.31)"},{x:.56,y:.33,r:.29,color:"rgba(52, 104, 250, 0.32)"},{x:.43,y:.64,r:.36,color:"rgba(132, 72, 218, 0.24)"},{x:.5,y:.5,r:.2,color:"rgba(255, 188, 114, 0.12)"}];for(const r of i){const s=e*r.x,o=e*r.y,a=e*r.r,l=n.createRadialGradient(s,o,0,s,o,a);l.addColorStop(0,r.color),l.addColorStop(.45,r.color.replace(/[\d.]+\)$/,"0.18)")),l.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=l,n.fillRect(0,0,e,e)}for(let r=0;r<260;r+=1){const s=r*2.399963%(Math.PI*2),o=e*(.08+r*37%100/100*.38),a=e*.5+Math.cos(s)*o,l=e*.5+Math.sin(s)*o*.72,c=.5+r*7%5*.32;n.fillStyle=`rgba(255, 248, 232, ${.18+r*11%5*.06})`,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}return n.globalCompositeOperation="source-over",Un(t)}function w0(e=512){const t=Dn(e,e),n=t.getContext("2d"),i=e/2,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"rgba(255,255,255,0.75)"),r.addColorStop(.22,"rgba(255,244,220,0.4)"),r.addColorStop(.55,"rgba(255,225,180,0.1)"),r.addColorStop(1,"rgba(255,210,150,0)"),n.fillStyle=r,n.fillRect(0,0,e,e),Un(t)}function EE(e=1024,t=512){const n=Dn(e,t),i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#070c1d"),r.addColorStop(.28,"#152752"),r.addColorStop(.46,"#493b76"),r.addColorStop(.53,"#885e88"),r.addColorStop(.63,"#3f5c8e"),r.addColorStop(.8,"#8ba7ce"),r.addColorStop(1,"#52709b"),i.fillStyle=r,i.fillRect(0,0,e,t),i.globalCompositeOperation="lighter";const s=[[.13,.33,.09,"rgba(255,224,168,0.78)"],[.31,.45,.12,"rgba(255,126,110,0.4)"],[.47,.25,.11,"rgba(138,188,255,0.42)"],[.62,.42,.13,"rgba(255,196,98,0.42)"],[.74,.36,.09,"rgba(126,226,255,0.4)"],[.86,.48,.14,"rgba(184,130,255,0.36)"],[.58,.16,.06,"rgba(230,238,255,0.72)"]];for(const[a,l,c,h]of s){const u=a*e,f=l*t,d=c*t,g=i.createRadialGradient(u,f,0,u,f,d);g.addColorStop(0,h),g.addColorStop(.45,h.replace(/[\d.]+\)$/,"0.18)")),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-d,f-d,d*2,d*2)}i.globalCompositeOperation="source-over";const o=Un(n);return o.mapping=fc,o}function TE(e=512,t=128){const n=Dn(e,t),i=n.getContext("2d"),r=i.createImageData(e,t),s=r.data;for(let o=0;o<t;o+=1){const a=o/(t-1),l=Math.pow(Math.sin(Math.PI*Math.min(1,a*1.04)),1.4)*(1-.36*Math.max(0,a-.68)/.32);for(let c=0;c<e;c+=1){const h=c/(e-1),u=Nr(h*5.2+.8,a*2.6+1.4,83,4),f=Nr(h*13+4.1,a*6.2+.7,89,2),d=Math.pow(Math.max(0,Math.min(1,(u-.25)*1.6)),1.3)*(.58+f*.6),g=Math.min(1,h/.12)*Math.min(1,(1-h)/.12),v=Math.max(0,Math.min(1,g*l*d*.92)),m=(o*e+c)*4;s[m]=188,s[m+1]=207,s[m+2]=237,s[m+3]=Math.round(v*255)}}return i.putImageData(r,0,0),Un(n)}const AE=`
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
`,CE=`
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
`,RE=`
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
`,PE=`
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
`,LE=["#ffd166","#fff1dc","#ff8a7a","#ff7fb2","#5bc7ff","#a78bfa","#55e0b2","#ffb057"],IE={white:"#edf5ff",blue:"#bfe0ff",ice:"#9ad7ff",gold:"#ffe0a0",warm:"#ffefd2",violet:"#d1bfff",pink:"#ffbad8",mint:"#a8f2da"};function DE(e=.66,t=.29){const n=new Nc;for(let i=0;i<10;i+=1){const r=i%2===0?e:t,s=-Math.PI/2+i*Math.PI/5,o=Math.cos(s)*r,a=Math.sin(s)*r;i===0?n.moveTo(o,a):n.lineTo(o,a)}return n.closePath(),n}function UE(){const e=new un;e.name="star-topper";const t=new nl(DE(),{depth:.16,bevelEnabled:!0,bevelSegments:2,bevelSize:.035,bevelThickness:.035,curveSegments:1});t.center();const n=new Gr({color:"#ffe4a3",emissive:"#ffae42",emissiveIntensity:.55,metalness:.25,roughness:.2}),i=new le(t,n);i.scale.setScalar(.95),i.castShadow=!1,e.add(i);const r=_E(512),s=new Ci({map:r,color:"#ffe4ad",transparent:!0,opacity:.06,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1,side:Pn}),o=new le(new qn(2.8,2.8),s);o.position.z=-.3,o.renderOrder=8,e.add(o);const a=Bc(256),l=new ui({map:a,color:"#ffd58a",transparent:!0,opacity:.055,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),c=new Ai(l);c.scale.setScalar(1.85),c.position.z=.12,c.renderOrder=7,e.add(c);const h=new ui({map:a,color:"#fff8e6",transparent:!0,opacity:.1,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),u=new Ai(h);return u.scale.setScalar(.72),u.position.z=.25,u.renderOrder=9,e.add(u),{group:e,star:i,rays:o,halo:c,core:u}}let ou=null,ga=null,va=null;function NE(){if(ga)return ga;const e=new Nc;return e.moveTo(.012,0),e.bezierCurveTo(-.005,.1,.045,.165,.125,.15),e.bezierCurveTo(.195,.135,.245,.06,.235,.005),e.bezierCurveTo(.225,-.06,.16,-.125,.09,-.11),e.bezierCurveTo(.045,-.1,.015,-.055,.012,0),ga=new nl(e,{depth:.026,bevelEnabled:!0,bevelSegments:2,bevelSize:.006,bevelThickness:.005,curveSegments:16}),ga.translate(0,0,-.013),ga}function FE(){if(va)return va;const e=new Nc;return e.moveTo(-.042,0),e.lineTo(.042,0),e.lineTo(.058,-.285),e.lineTo(0,-.24),e.lineTo(-.058,-.285),e.closePath(),va=new nl(e,{depth:.013,bevelEnabled:!0,bevelSegments:1,bevelSize:.004,bevelThickness:.004,curveSegments:2}),va.translate(0,0,-.0065),va}function OE({width:e,height:t,depth:n,color:i,ribbonColor:r,position:s,rotation:o=0}){const a=new un;a.position.set(s[0],s[1],s[2]),a.rotation.y=o,ou||(ou=bE(256));const l=ou,c=new yf({color:i,roughness:.62,metalness:.02,clearcoat:.12,clearcoatRoughness:.55,sheen:.32,sheenRoughness:.6,sheenColor:new Gt("#f0dfc6"),bumpMap:l,bumpScale:.024}),h=new yf({color:r,roughness:.28,metalness:.3,clearcoat:.55,clearcoatRoughness:.2,sheen:.35,sheenRoughness:.45,sheenColor:new Gt("#fff0d4"),side:Pn}),u=Math.min(e,t,n)*.05,f=new le(new Ur(e,t,n,4,u),c);f.position.y=t/2,f.castShadow=!0,f.receiveShadow=!0,a.add(f);const d=new le(new Ur(e*.975,.018,n*.975,3,.0072),new Gr({color:"#cbdbf0",roughness:.9,metalness:0}));d.position.y=t+.001,d.receiveShadow=!0,d.castShadow=!1,a.add(d);const g=Math.min(e,n)*.105,m=t+.016,p=new le(new Ur(g,.02,n+.03,2,.007),h);p.position.y=m,a.add(p);const S=new le(new Ur(e+.03,.02,g,2,.007),h);S.position.y=m,a.add(S);const M=new le(new Ur(g,t+.015,.018,2,.006),h);M.position.set(0,t/2,n/2+.006),a.add(M);const y=M.clone();y.position.z=-n/2-.006,a.add(y);const C=new le(new Ur(.018,t+.015,g,2,.006),h);C.position.set(e/2+.006,t/2,0),a.add(C);const A=C.clone();A.position.x=-e/2-.006,a.add(A);const R=new un;R.position.y=m+.023;const P=Math.min(e,n)*.94,w=NE();for(const N of[-1,1])for(let B=0;B<2;B+=1){const H=new le(w,h),O=B===0?1:.78;H.scale.set(N*P*O,P*O*(B===0?.98:.82),B===0?1:.86),H.position.set(N*P*.012,P*(.014+B*.035),B===0?0:-.015),H.rotation.set(B===0?-.07:.1,N*(B===0?.28:.58),N*(B===0?.1:-.23)),R.add(H)}const _=new le(new ws(P*.055,12,9),h);_.scale.set(1,.78,.78),_.position.y=P*.028,R.add(_),a.add(R);const I=FE();for(const N of[-1,1]){const B=new le(I,h);B.scale.set(P*1.08,P,1),B.position.set(N*P*.04,m+.022,.015),B.rotation.set(-Math.PI/2+.09,0,N*.2),a.add(B)}return a}function ql(e,t,n){const i=Math.cos(e.lobes*n+e.phase*1.65),r=Math.cos((e.lobes*2+1)*n+e.phase*.7),s=1+.115*i*Math.pow(t,1.8)+.032*r*Math.pow(t,1.15),o=n+e.twist*t,a=e.radius*Math.pow(t,.92)*s,l=e.baseY+e.height*(1-t)-.16*Math.pow(t,3)*(.55+.45*i);return{x:Math.cos(o)*a,y:l,z:Math.sin(o)*a,lobe:i}}function BE(e){const t=new un;t.name="tree-decorations";const n=new Ze,i=new Gt,r=new ws(1,20,14),s=new yf({color:16777215,roughness:.11,metalness:.28,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:.94}),o=[["#d8bd8c",.17],["#c8cbd0",.14],["#9d7b47",.12],["#7e2638",.18],["#1d6050",.14],["#263f70",.15],["#713b63",.06],["#694793",.04]],a=()=>{let _=e();for(const[I,N]of o)if(_-=N,_<=0)return I;return o[0][0]},l=58,c=new ua(r,s,l);c.name="glass-baubles";for(let _=0;_<l;_+=1){const I=1.65+Math.pow(e(),.86)*(ds-2.15),N=e()*Yt,B=Ei(I)*1.05+.055+e()*.055,H=.035+Math.pow(e(),1.8)*.055;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(e()*.5,e()*Yt,e()*.5),n.scale.set(H,H*(1+e()*.16),H),n.updateMatrix(),c.setMatrixAt(_,n.matrix),i.set(a()),c.setColorAt(_,i)}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.frustumCulled=!1,t.add(c);const h=18,u=new ua(r,s,h);u.name="glass-drops";const f=["#d1b17a","#c6ccd4","#d8c4a0","#a88b62","#e6dcc4"];for(let _=0;_<h;_+=1){const I=1.95+e()*(ds-2.45),N=e()*Yt,B=Ei(I)*1.06+.06,H=.026+e()*.022;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(0,N,(e()-.5)*.25),n.scale.set(H,H*(1.9+e()*.8),H),n.updateMatrix(),u.setMatrixAt(_,n.matrix),i.set(f[Math.floor(e()*f.length)]),u.setColorAt(_,i)}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.frustumCulled=!1,t.add(u);const d=new Cd(1,0),g=new Gr({color:"#ffd891",metalness:.55,roughness:.17,emissive:"#ffb35a",emissiveIntensity:.46}),v=22,m=new ua(d,g,v);m.name="gold-star-ornaments";for(let _=0;_<v;_+=1){const I=1.95+e()*(ds-2.65),N=e()*Yt,B=Ei(I)*1.075+.07,H=.036+e()*.035;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(e()*Yt,e()*Yt,e()*Yt),n.scale.set(H,H*1.35,H),n.updateMatrix(),m.setMatrixAt(_,n.matrix)}m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,t.add(m);const p=new Gr({color:"#c3e0ff",emissive:"#70a9e6",emissiveIntensity:.32,metalness:.2,roughness:.06,transparent:!0,opacity:.72,depthWrite:!1}),S=22,M=new ua(d,p,S);M.name="crystal-sparks";for(let _=0;_<S;_+=1){const I=1.95+e()*(ds-2.65),N=e()*Yt,B=Ei(I)*1.075+.06,H=.024+e()*.02;n.position.set(Math.cos(N)*B,I,Math.sin(N)*B),n.rotation.set(e()*.6,e()*Yt,e()*.6),n.scale.set(H,H*(1.65+e()*.7),H),n.updateMatrix(),M.setMatrixAt(_,n.matrix)}M.instanceMatrix.needsUpdate=!0,M.frustumCulled=!1,t.add(M);const y=new ws(1,9,7),C=new Gr({color:"#d9b673",metalness:.68,roughness:.23,emissive:"#9b6724",emissiveIntensity:.24}),A=[78,62],R=A[0]+A[1],P=new ua(y,C,R);P.name="gold-bead-garland";let w=0;for(let _=0;_<A.length;_+=1){const I=A[_],N=_===0?.55:3.35;for(let B=0;B<I;B+=1){const H=(B+.4)/I,O=1.72+H*(ds-2.02),W=N+H*Yt*(2.25+_*.18)+Math.sin(H*Yt*1.2+N)*.09,X=Ei(O)*1.075+.032,k=.012+e()*.012;n.position.set(Math.cos(W)*X,O,Math.sin(W)*X),n.rotation.set(0,0,0),n.scale.setScalar(k),n.updateMatrix(),P.setMatrixAt(w,n.matrix),w+=1}}return P.instanceMatrix.needsUpdate=!0,P.frustumCulled=!1,t.add(P),t}class kE{constructor({quality:t="high"}={}){this.quality=t,this.root=new un,this.root.name="starlight-christmas-tree",this.root.position.y=.04,this.rotationGroup=new un,this.rotationGroup.name="rotating-star-tree",this.root.add(this.rotationGroup),this.lightUniforms=null,this.dustUniforms=null;const n=Oc(133061137),i=O=>new Gt(IE[O]),r=[],s=[],o=[],a=[],l=(O,W,X,k,Q)=>{r.push(O,W,X),s.push(k.r,k.g,k.b),o.push(Q),a.push(n())},c=O=>{const W=n();let X=0;for(const[k,Q]of O)if(X+=Q,W<=X)return i(k);return i(O[O.length-1][0])},h=[["white",.28],["gold",.27],["ice",.16],["violet",.15],["pink",.14]],u=[["white",.32],["ice",.22],["violet",.2],["gold",.26]],f=[["white",.37],["blue",.17],["violet",.17],["gold",.24],["warm",.05]],d=[["white",.38],["blue",.16],["violet",.14],["gold",.24],["warm",.08]],g=[["white",.38],["blue",.2],["ice",.16],["violet",.12],["gold",.14]],v=[["gold",.5],["warm",.32],["white",.18]];for(const O of qa){for(let rt=0;rt<180;rt+=1){const ot=rt/180*Yt+(n()-.5)*.035,xt=.975+n()*.02,gt=ql(O,xt,ot),Lt=n()>.9;l(gt.x,gt.y+(n()-.5)*.04,gt.z,c(h),(Lt?.06:.026)+n()*(Lt?.035:.028))}const X=150;for(let rt=0;rt<X;rt+=1){const ot=n()*Yt,xt=.73+n()*.08,gt=ql(O,xt,ot);l(gt.x,gt.y,gt.z,c(u),.018+n()*.03+(n()>.92?.022:0))}const k=110;for(let rt=0;rt<k;rt+=1){const ot=n()*Yt,xt=.46+n()*.1,gt=ql(O,xt,ot);l(gt.x,gt.y,gt.z,c(f),.014+n()*.024)}const Q=420;for(let rt=0;rt<Q;rt+=1){const ot=n()*Yt,xt=.1+Math.pow(n(),.78)*.9,gt=ql(O,xt,ot);l(gt.x*(.96+n()*.08),gt.y+(n()-.5)*.1,gt.z*(.96+n()*.08),c(d),.009+Math.pow(n(),1.8)*.028)}}for(let O=0;O<2600;O+=1){const W=1.4+n()*6.65,k=Ei(W)*(.06+.9*Math.sqrt(n())),Q=n()*Yt;l(Math.cos(Q)*k,W,Math.sin(Q)*k,c(g),.008+Math.pow(n(),1.8)*.026)}for(let O=0;O<260;O+=1){const W=.38+n()*1.4,X=n()*Yt,k=.05+Math.pow(n(),1.6)*.3;l(Math.cos(X)*k,W,Math.sin(X)*k,c(v),.02+Math.pow(n(),1.5)*.045)}const m=new Fe;m.setAttribute("position",new de(r,3)),m.setAttribute("color",new de(s,3)),m.setAttribute("aSize",new de(o,1)),m.setAttribute("aPhase",new de(a,1)),this.dustUniforms={uTime:{value:0},uViewScale:{value:1200}};const p=new Ve({vertexShader:RE,fragmentShader:PE,uniforms:this.dustUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),S=new oi(m,p);S.name="tree-star-dust",S.renderOrder=4,S.frustumCulled=!1,this.rotationGroup.add(S);const M=[],y=[],C=[],A=[],R=LE.map(O=>new Gt(O)),P=4,w=118;for(let O=0;O<P;O+=1){for(let rt=0;rt<w;rt+=1){const ot=(rt+.35)/w,xt=1.48+ot*6.35,gt=O/P*Yt+ot*Yt*3.35+Math.sin(ot*8.5+O)*.1,Lt=Ei(xt)*1.1+.05;M.push(Math.cos(gt)*Lt,xt,Math.sin(gt)*Lt);const bt=R[(rt*3+O*2+Math.floor(ot*5))%R.length];y.push(bt.r,bt.g,bt.b),C.push(.072+n()*.072),A.push(n())}const W=[];for(let rt=0;rt<=130;rt+=1){const ot=rt/130,xt=1.48+ot*6.35,gt=O/P*Yt+ot*Yt*3.35+Math.sin(ot*8.5+O)*.1,Lt=Ei(xt)*1.1+.045;W.push(new D(Math.cos(gt)*Lt,xt,Math.sin(gt)*Lt))}const X=new Fe().setFromPoints(W),k=new I1({color:"#d6b777",transparent:!0,opacity:.075,depthWrite:!1,blending:Ce,fog:!1}),Q=new Cy(X,k);Q.renderOrder=2,this.rotationGroup.add(Q)}const _=new Fe;_.setAttribute("position",new de(M,3)),_.setAttribute("color",new de(y,3)),_.setAttribute("aSize",new de(C,1)),_.setAttribute("aPhase",new de(A,1)),this.lightUniforms={uTime:{value:0},uViewScale:{value:1200}};const I=new Ve({vertexShader:AE,fragmentShader:CE,uniforms:this.lightUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),N=new oi(_,I);N.name="fairy-lights",N.renderOrder=6,N.frustumCulled=!1,this.rotationGroup.add(N),this.decorations=BE(n),this.rotationGroup.add(this.decorations);const B=[{width:.9,height:.62,depth:.82,color:"#8f2435",ribbonColor:"#e3c182",position:[-2.35,.1,2.2],rotation:.25},{width:.7,height:.48,depth:.7,color:"#145244",ribbonColor:"#d4b578",position:[2.15,.08,1.9],rotation:-.32},{width:.8,height:.55,depth:.64,color:"#243866",ribbonColor:"#d6d2cb",position:[-3,.04,.35],rotation:.72},{width:.66,height:.44,depth:.68,color:"#9c7135",ribbonColor:"#7c1f2c",position:[2.8,.06,.1],rotation:-.58},{width:.56,height:.36,depth:.54,color:"#7d2130",ribbonColor:"#dcc7a0",position:[.6,.04,2.65],rotation:.18}];for(const O of B)this.root.add(OE(O));const H=UE();this.starPivot=new un,this.starPivot.position.set(0,ds+.5,0),this.starPivot.add(H.group),this.root.add(this.starPivot),this.star=H.star,this.starRays=H.rays,this.starHalo=H.halo,this.starCore=H.core,this.starLight=new pa("#ffbf66",9.5,16,2),this.starLight.position.set(0,ds+.48,1.1),this.root.add(this.starLight),this.partyLights=[new pa("#ff7760",20,18,2),new pa("#66d8ff",17,18,2),new pa("#b287ff",14,18,2),new pa("#ffd27a",17,18,2)],this.partyLights[0].position.set(-4.4,4.3,4),this.partyLights[1].position.set(4.5,5.5,3.2),this.partyLights[2].position.set(-3.4,6.6,-.6),this.partyLights[3].position.set(.6,2.6,5),this.partyLights.forEach(O=>this.root.add(O))}setViewport(t,n,i){const r=t/(2*Math.tan(_d.degToRad(n)/2))*i;this.lightUniforms&&(this.lightUniforms.uViewScale.value=r),this.dustUniforms&&(this.dustUniforms.uViewScale.value=r)}update(t,n,i){this.lightUniforms&&(this.lightUniforms.uTime.value=n),this.dustUniforms&&(this.dustUniforms.uTime.value=n),i&&this.starPivot.quaternion.copy(i.quaternion);const r=1+Math.sin(n*1.35)*.035;this.star.scale.setScalar(.95*r),this.star.rotation.z=Math.sin(n*.6)*.075,this.starRays.rotation.z=n*.055;const s=this.starRays.material;s.opacity=.055+Math.sin(n*1.1)*.01,this.starHalo.material.opacity=.05+Math.sin(n*1.35+.4)*.01,this.starHalo.scale.setScalar(1.85+Math.sin(n*1.35)*.05),this.starCore.material.opacity=.1+Math.sin(n*2.1)*.02,this.starLight.intensity=9.5+Math.sin(n*1.6)*2.2,this.partyLights[0].intensity=19+Math.sin(n*1.3)*4.5,this.partyLights[1].intensity=16+Math.sin(n*1.05+1.6)*4,this.partyLights[2].intensity=13+Math.sin(n*.9+3.1)*3.2,this.partyLights[3].intensity=16+Math.sin(n*1.5+4.2)*4}}const wf=14,zE=30*1024*1024,VE=120*1024*1024,Ri={worldSize:.48,canvasSize:640,outerRadius:296,innerRadius:154},GE=/\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i,HE=/\.(mp4|m4v|webm|mov|ogv)$/i;function Ud(e){return e?typeof e.type=="string"&&e.type.startsWith("image/")?!0:GE.test(e.name||""):!1}function Nd(e){return e?typeof e.type=="string"&&e.type.startsWith("video/")?!0:HE.test(e.name||""):!1}function WE(e){return Ud(e)||Nd(e)}function nv(e="photo"){return globalThis.crypto?.randomUUID?`${e}-${globalThis.crypto.randomUUID()}`:`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function kc(e){return new Promise((t,n)=>{const i=new Image;i.decoding="async",i.onload=()=>t(i),i.onerror=()=>n(new Error("图片无法读取")),i.src=e})}function zc(e){let t=String(e||"").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();return!t||/^(img|dsc|dcim|pxl|screenshot|wx camera|mmexport|mvimg)[\s-]*\d+/i.test(t)?"藏在星星里的回忆":(t.length>wf&&(t=`${t.slice(0,wf-1)}…`),t)}async function XE(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!Ud(e))throw new Error("这不是一张图片");if(e.size>zE)throw new Error("图片有点大（超过 30 MB）");const n=URL.createObjectURL(e);try{const i=await kc(n),r=i.naturalWidth||i.width,s=i.naturalHeight||i.height,o=Math.min(r,s),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.drawImage(i,(r-o)/2,(s-o)/2,o,o,0,0,a,a),{kind:"photo",src:l.toDataURL("image/jpeg",.88),caption:zc(e.name),createdAt:Date.now()}}finally{URL.revokeObjectURL(n)}}function au(e,t,n){return new Promise((i,r)=>{let s=0;const o=()=>{e.removeEventListener(t,a),e.removeEventListener("error",l),window.clearTimeout(s)},a=()=>{o(),i()},l=()=>{o(),r(new Error("视频无法读取"))};e.addEventListener(t,a,{once:!0}),e.addEventListener("error",l,{once:!0}),s=window.setTimeout(()=>{o(),r(new Error("视频读取超时"))},n)})}function YE(e,t,n,i,r){const s=Math.min(n,i);e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(n-s)/2,(i-s)/2,s,s,0,0,r,r)}async function qE(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!Nd(e))throw new Error("这不是一段视频");if(e.size>VE)throw new Error("视频有点大（超过 120 MB）");const n=URL.createObjectURL(e),i=document.createElement("video");i.preload="auto",i.muted=!0,i.playsInline=!0,i.src=n;try{i.readyState<2&&await au(i,"loadeddata",18e3),i.readyState<2&&await au(i,"loadeddata",8e3);const r=Number.isFinite(i.duration)&&i.duration>.2?i.duration:0,s=r>0?Math.min(1.5,Math.max(.05,r*.12)):0;if(i.readyState>=1&&s>0)try{const h=au(i,"seeked",2500).catch(()=>{});i.currentTime=s,await h}catch{}if(!i.videoWidth||!i.videoHeight)throw new Error("视频画面无法读取");const o=Math.min(i.videoWidth,i.videoHeight),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return YE(c,i,i.videoWidth,i.videoHeight,a),{kind:"video",src:l.toDataURL("image/jpeg",.88),caption:zc(e.name),createdAt:Date.now(),videoBlob:e}}finally{i.pause(),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(n)}}async function $E(e){if(Nd(e))return qE(e);if(Ud(e))return XE(e);throw new Error("这不是图片或视频")}function Js(e,t,n,i,r,s=5,o=-Math.PI/2){e.beginPath();for(let a=0;a<s*2;a+=1){const l=a%2===0?i:r,c=o+a*Math.PI/s,h=t+Math.cos(c)*l,u=n+Math.sin(c)*l;a===0?e.moveTo(h,u):e.lineTo(h,u)}e.closePath()}function Qs(e,t,n,i,r="rgba(255,247,224,0.95)"){e.save(),e.translate(t,n),e.fillStyle=r;for(let s=0;s<4;s+=1)e.rotate(Math.PI/4),e.beginPath(),e.ellipse(0,-i*.58,i*.1,i*.58,0,0,Math.PI*2),e.fill();e.beginPath(),e.arc(0,0,i*.2,0,Math.PI*2),e.fill(),e.restore()}function jE(e,t){const n=Ri.canvasSize,i=n/2,r=n/2,s=Ri.outerRadius,o=Ri.innerRadius;e.save(),e.shadowColor="rgba(255, 206, 128, 0.75)",e.shadowBlur=32,Js(e,i,r,s+4,o+2),e.fillStyle="rgba(255, 225, 172, 0.55)",e.fill(),e.restore();const a=e.createLinearGradient(80,40,580,610);a.addColorStop(0,"#fff9ec"),a.addColorStop(.42,"#ffe5ae"),a.addColorStop(.74,"#e7b468"),a.addColorStop(1,"#fff2d2"),e.save(),e.shadowColor="rgba(255, 192, 104, 0.55)",e.shadowBlur=18,Js(e,i,r,s,o),e.fillStyle=a,e.fill(),e.restore();const l=s-24,c=o-12,h=t.naturalWidth||t.width,u=t.naturalHeight||t.height,f=Math.min(h,u);e.save(),Js(e,i,r,l,c),e.clip(),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(h-f)/2,(u-f)/2,f,f,0,0,n,n);const d=e.createLinearGradient(0,40,0,610);d.addColorStop(0,"rgba(255, 236, 196, 0.16)"),d.addColorStop(.45,"rgba(255, 255, 255, 0)"),d.addColorStop(1,"rgba(34, 34, 92, 0.16)"),e.fillStyle=d,e.fillRect(0,0,n,n),e.restore(),e.save(),e.lineJoin="round",e.strokeStyle="rgba(255, 246, 224, 0.95)",e.lineWidth=7,Js(e,i,r,l,c),e.stroke(),e.strokeStyle="rgba(130, 84, 35, 0.5)",e.lineWidth=2,Js(e,i,r,l+5,c+3),e.stroke(),e.restore(),e.save(),e.strokeStyle="rgba(255, 250, 235, 0.75)",e.lineWidth=2.5,Js(e,i,r,s-5,o-2),e.stroke(),e.restore(),Qs(e,320,22,17,"rgba(255, 249, 230, 0.95)"),Qs(e,88,214,12,"rgba(255, 231, 175, 0.85)"),Qs(e,558,238,13,"rgba(210, 234, 255, 0.9)"),Qs(e,610,430,9,"rgba(255, 238, 200, 0.8)"),Qs(e,152,552,10,"rgba(255, 219, 170, 0.8)"),Qs(e,452,604,8,"rgba(206, 230, 255, 0.8)")}function KE(e){e.save();const i=e.createRadialGradient(308,302,4,320,320,54);i.addColorStop(0,"rgba(255, 246, 224, 0.38)"),i.addColorStop(1,"rgba(6, 10, 24, 0.78)"),e.fillStyle=i,e.beginPath(),e.arc(320,320,50,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255, 238, 196, 0.9)",e.lineWidth=3.5,e.stroke(),e.fillStyle="rgba(255, 250, 237, 0.97)",e.beginPath(),e.moveTo(308,297),e.lineTo(347,320),e.lineTo(308,343),e.closePath(),e.fill(),e.restore()}function E0(e,{video:t=!1}={}){const{canvasSize:n}=Ri,i=document.createElement("canvas");i.width=n,i.height=n;const r=i.getContext("2d");return r.clearRect(0,0,n,n),jE(r,e),t&&KE(r),i}const ZE={1:[{off:0,y:4.35}],2:[{off:-.35,y:3.3},{off:.34,y:5}],3:[{off:-.37,y:3.15},{off:.02,y:5.15},{off:.38,y:3.6}],4:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:-.22,y:5.05},{off:.22,y:5.15}],5:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:0,y:4.2},{off:-.22,y:5.05},{off:.22,y:5.15}],6:[{off:-.42,y:3},{off:.42,y:3.15},{off:-.23,y:4.05},{off:.23,y:4.2},{off:-.34,y:5.2},{off:.34,y:5.3}]},T0=[{off:0,y:4.85},{off:0,y:3.55},{off:0,y:4.35},{off:0,y:5.05},{off:0,y:3.85},{off:0,y:4.65},{off:0,y:5.2},{off:0,y:3.3},{off:0,y:4.5},{off:0,y:3.95}],JE=new Gt(1,1,1),QE=new Gt(.7,.76,.88);function tT(e,t){const n=Array.from({length:t},()=>[]);for(const r of e)Number.isInteger(r.station)&&r.station>=0&&r.station<t&&n[r.station].push(r);const i=new Map;return n.forEach((r,s)=>{if(r.length===0)return;const o=r.filter(h=>!(h.placement&&Number.isFinite(h.placement.angle)&&Number.isFinite(h.placement.y))),a=o.length===0?null:o.length===1?[T0[s%T0.length]]:ZE[Math.min(o.length,6)],l=new Map(o.map((h,u)=>[h.id,u])),c=s/t*Yt;r.forEach(h=>{if(h.placement&&Number.isFinite(h.placement.angle)&&Number.isFinite(h.placement.y)){const g=xn(h.placement.y,1.55,7.4),v=Ei(g)+Ri.worldSize/2+.24;i.set(h.id,{angle:_s(h.placement.angle,Yt),y:g,radius:v,station:s});return}if(!a)return;const u=l.get(h.id)??0,f=a[Math.min(u,a.length-1)],d=mE(f.y-Ri.worldSize/2-.12,f.y+Ri.worldSize/2+.12)+.26;i.set(h.id,{angle:c+f.off,y:f.y,radius:d,station:s})})}),i}class eT{constructor({parent:t,renderer:n}){this.parent=t,this.renderer=n,this.group=new un,this.group.name="photo-ornaments",this.parent.add(this.group),this.cards=new Map,this.leaving=[],this.heldIds=new Set,this.activeStation=0,this.stationCount=8,this.glowTexture=Bc(256),this.selectionTexture=tv(),this.selectedId=null,this.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),this.planeGeometry=new qn(Ri.worldSize,Ri.worldSize),this._targetColor=new Gt}makeCard(t,n){const i=E0(t.image,{video:t.kind==="video"}),r=new U1(i);r.colorSpace=gn,r.anisotropy=this.anisotropy,r.minFilter=fr,r.magFilter=hi;const s=new Ci({map:r,side:Mr,alphaTest:.45,toneMapped:!0}),o=new le(this.planeGeometry,s);o.userData.photoId=t.id,o.castShadow=!1;const a=new ui({map:this.glowTexture,color:"#ffc878",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),l=new Ai(a);l.scale.set(.82,.92,1),l.position.set(0,0,-.06),l.renderOrder=2;const c=new ui({map:this.selectionTexture,color:"#ffe2a6",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),h=new Ai(c);h.scale.set(.78,.78,1),h.position.set(0,0,-.02),h.renderOrder=3;const u=new un;return u.rotation.order="YXZ",u.add(l),u.add(o),u.add(h),this.group.add(u),{photoId:t.id,group:u,mesh:o,glow:l,ring:h,material:s,glowMaterial:a,ringMaterial:c,texture:r,canvas:i,image:t.image,caption:t.caption,kind:t.kind||"photo",station:n.station,phase:Math.random()*Yt,reveal:0,targetReveal:1,activeAmount:0,hold:!1,flash:0,current:{angle:n.angle,y:n.y-.34,radius:n.radius},target:{...n},color:new Gt(.7,.76,.88)}}redrawCard(t,n){t.canvas=E0(n.image,{video:n.kind==="video"}),t.texture.image=t.canvas,t.texture.needsUpdate=!0,t.caption=n.caption,t.image=n.image,t.kind=n.kind||"photo"}setPhotos(t,n){this.stationCount=n;const i=tT(t,n),r=new Set(t.map(s=>s.id));for(const[s,o]of[...this.cards.entries()])r.has(s)||(this.cards.delete(s),this.heldIds.delete(s),o.hold=!1,o.targetReveal=0,this.leaving.push(o));for(const s of t){const o=i.get(s.id);if(!o)continue;let a=this.cards.get(s.id);if(!a){a=this.makeCard(s,o),this.cards.set(s.id,a),a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1;continue}(s.caption!==a.caption||s.image!==a.image||(s.kind||"photo")!==(a.kind||"photo"))&&this.redrawCard(a,s),a.target={...o},a.station=o.station,a.hold=this.heldIds.has(s.id),a.targetReveal=a.hold?0:1}}hold(t){this.heldIds.add(t);const n=this.cards.get(t);n&&(n.hold=!0,n.targetReveal=0,n.reveal=0,n.flash=0,n.group.visible=!1)}release(t){this.heldIds.delete(t);const n=this.cards.get(t);n&&(n.hold=!1,n.targetReveal=1,n.flash=1)}setCardPlacement(t,n){if(!t||!t.placement)return;const i=this.cards.get(t.id);if(!i||!Number.isFinite(t.placement.angle)||!Number.isFinite(t.placement.y))return;this.stationCount=n;const r=xn(t.placement.y,1.55,7.4),s=Ei(r)+Ri.worldSize/2+.24;i.target={angle:_s(t.placement.angle,Yt),y:r,radius:s,station:t.station},i.station=t.station}setActiveStation(t){this.activeStation=t}setSelectedPhoto(t){this.selectedId=t&&this.cards.has(t)?t:null}getCardForPhoto(t){return this.cards.get(t)||null}getInteractiveMeshes(){const t=[];for(const n of this.cards.values())!n.hold&&n.group.visible&&t.push(n.mesh);return t}update(t,n){const i=1-Math.exp(-4.5*t);for(const r of this.cards.values()){r.current.angle=J1(r.current.angle,r.target.angle,5.5,t),r.current.y=bi(r.current.y,r.target.y,5.5,t),r.current.radius=bi(r.current.radius,r.target.radius,5.5,t),r.reveal=bi(r.reveal,r.hold?0:1,6.5,t),r.flash=bi(r.flash,0,4.5,t);const s=r.station===this.activeStation,o=r.photoId===this.selectedId&&!r.hold&&r.reveal>.6;r.activeAmount=bi(r.activeAmount,s?1:0,5,t);const{angle:a,y:l,radius:c}=r.current,h=Math.sin(n*(s?1.15:.7)+r.phase)*(.02+r.activeAmount*.014),u=1+Math.sin(n*1.55+r.phase)*(.012+r.activeAmount*.014),f=Math.max(1e-4,r.reveal*(.955+r.activeAmount*.05+r.flash*.3+(o?.035:0))*u);r.group.position.set(Math.sin(a)*c,l+h,Math.cos(a)*c),r.group.rotation.y=a,r.group.rotation.x=Math.sin(n*.55+r.phase)*.022,r.group.rotation.z=Math.sin(n*.32+r.phase*1.6)*.075,r.group.scale.setScalar(f),r.group.visible=r.reveal>.004||r.flash>.02;const d=s||o;this._targetColor.copy(d?JE:QE),r.color.lerp(this._targetColor,i),r.material.color.copy(r.color);const g=d?.1+r.flash*.35+(o?.07:0)+Math.sin(n*1.3+r.phase)*.018:0;r.glowMaterial.opacity=bi(r.glowMaterial.opacity,g,4,t);const v=o?.79+Math.sin(n*4.1+r.phase)*.11:0;r.ringMaterial.opacity=bi(r.ringMaterial.opacity,v,7,t),r.ring.scale.setScalar(.76+(o?Math.sin(n*3.2+r.phase)*.018:0))}for(let r=this.leaving.length-1;r>=0;r-=1){const s=this.leaving[r];s.reveal=bi(s.reveal,0,8,t),s.group.scale.setScalar(Math.max(1e-4,s.reveal)),s.glowMaterial.opacity=bi(s.glowMaterial.opacity,0,8,t),s.reveal<.025&&(this.disposeCard(s),this.leaving.splice(r,1))}}disposeCard(t){t.group.removeFromParent(),t.material.dispose(),t.texture.dispose(),t.glowMaterial.dispose(),t.ringMaterial.dispose()}}const nT=["#ffe6b0","#ffbf7a","#ffe19a","#ffa86d","#ffffff"],iT=["#ffe0ec","#ff9cc4","#ffc9ae","#ffe6b8","#ffffff"],rT=["#eefdff","#b4efff","#8dceff","#ffffff","#d2e5ff"],sT=["#b8ffe0","#8ee6ff","#c2b2ff","#ffffff","#86ffc0"],oT=["#ffe3b8","#ffa257","#ff6c48","#ffd078","#ffffff"],aT=["#ffa7dc","#ffe59c","#9ceaFF","#b6ffd6","#ddc8ff","#ffffff"],lT=["#ffffff","#edf4ff","#ced9ff","#fff4df"],cT=["#efe2ff","#c2adff","#9b9cff","#8fdcff","#ffffff"],hT=["#fff4c2","#ffe08c","#ffd0a6","#b2f7d5","#a5dcff","#ffa9d6","#ffffff"],to={headTexture:"glow",headOpacity:.95,heads:[{offset:0,color:"#fff5df",size:.95}],trails:[{offset:0,color:"#fff2d2",opacity:.88,width:.19,length:2.45}],trailLengthSpread:.9,trailWidthSpread:.07,duration:{base:1.05,spread:.35},start:{distance:6.2,distanceSpread:2.6,height:5.4,heightSpread:2.8,depth:.8,depthSpread:1.6},path:{lift:.55,liftSpread:.2,sway:.35,swaySpread:.15,wiggle:0,wiggleSpread:.2,waves:1},flash:{color:"#ffe6b4",scale:.45,life:.6},burst:{count:28,colors:nT,size:.16,life:.95,lifeSpread:.2,gravity:2.2,speedMin:.9,speedMax:2.2,spread:.25,upBias:.5},ring:null,sparks:null};function Ni(e){return{...to,...e,duration:{...to.duration,...e.duration||{}},start:{...to.start,...e.start||{}},path:{...to.path,...e.path||{}},flash:{...to.flash,...e.flash||{}},burst:{...to.burst,...e.burst||{}}}}const ao=Object.freeze([Ni({id:"gilded",label:"金辉"}),Ni({id:"rose",label:"玫瑰双尾",headTexture:"glow",heads:[{offset:0,color:"#ffe9f1",size:.9}],trails:[{offset:-.14,color:"#ff9cc4",opacity:.8,width:.13,length:2.25},{offset:.14,color:"#ffd0ae",opacity:.8,width:.13,length:2.25}],path:{sway:.42},burst:{count:34,colors:iT,life:1.05},flash:{color:"#ffc3d7"}}),Ni({id:"ice",label:"冰晶长尾",headTexture:"star",heads:[{offset:0,color:"#f2fdff",size:1}],trails:[{offset:0,color:"#a9e8ff",opacity:.75,width:.12,length:3.55},{offset:.06,color:"#ffffff",opacity:.5,width:.05,length:3.95}],duration:{base:1.25,spread:.3},start:{distance:7,height:6.8},path:{lift:.8,liftSpread:.25,sway:.22},burst:{count:36,colors:rT,life:1.25,gravity:1.2,size:.13},flash:{color:"#c9f4ff"},sparks:{count:4,colors:["#ffffff","#b4efff","#8dceff"],sizeMin:.035,sizeMax:.075,backMin:.5,backMax:1.4,lateral:.14,opacity:.5}}),Ni({id:"twins",label:"双生星",heads:[{offset:-.2,color:"#ffe3a6",size:.8},{offset:.2,color:"#b9ecff",size:.8}],trails:[{offset:-.2,color:"#ffdca0",opacity:.85,width:.13,length:2.35},{offset:.2,color:"#9bdcff",opacity:.85,width:.13,length:2.35}],path:{lift:.65,sway:.3},burst:{count:34,colors:["#ffe3a6","#b9ecff","#ffffff","#ffd3a1"],life:1},flash:{color:"#fff0d0"}}),Ni({id:"aurora",label:"极光螺旋",heads:[{offset:0,color:"#effff8",size:.9}],trails:[{offset:-.16,color:"#7dffc8",opacity:.8,width:.1,length:2.85},{offset:0,color:"#7fdcff",opacity:.8,width:.1,length:2.85},{offset:.16,color:"#b7a4ff",opacity:.8,width:.1,length:2.85}],path:{lift:.7,sway:.5,wiggle:.4,waves:2},duration:{base:1.1,spread:.25},burst:{count:38,colors:sT,life:1.05},flash:{color:"#b7ffe3"}}),Ni({id:"ember",label:"红宝余烬",heads:[{offset:0,color:"#ffe3c2",size:1}],trails:[{offset:0,color:"#ff8150",opacity:.9,width:.22,length:2}],path:{lift:.45,sway:.3},burst:{count:40,colors:oT,gravity:3,speedMin:1.15,speedMax:2.6,life:1},flash:{color:"#ffb07a"},sparks:{count:6,colors:["#ffd58c","#ff9a54","#ff6c48","#ffe0b0"],sizeMin:.05,sizeMax:.13,backMin:.3,backMax:1.5,lateral:.12,opacity:.6}}),Ni({id:"prism",label:"幻彩棱镜",heads:[{offset:0,color:"#ffffff",size:.85}],trails:[{offset:-.14,color:"#ff9ed6",opacity:.72,width:.08,length:2.55},{offset:0,color:"#ffe18e",opacity:.72,width:.08,length:2.55},{offset:.14,color:"#8fe6ff",opacity:.72,width:.08,length:2.55}],path:{lift:.6,sway:.4,wiggle:.2,waves:2},duration:{base:.9,spread:.25},burst:{count:36,colors:aT,life:1},flash:{color:"#fff5d6"}}),Ni({id:"silver",label:"银丝月环",headTexture:"star",heads:[{offset:0,color:"#ffffff",size:.92}],trails:[{offset:0,color:"#dfe9ff",opacity:.8,width:.15,length:2.9}],path:{lift:.7,sway:.25},duration:{base:1.15,spread:.3},burst:{count:32,colors:lT,life:1.05,gravity:1.8},flash:{color:"#eef5ff"},ring:{color:"#e8f2ff",scale:.78,opacity:.7,spin:1.6}}),Ni({id:"violet",label:"紫罗兰旋涡",heads:[{offset:0,color:"#f0e2ff",size:.92}],trails:[{offset:-.16,color:"#c8a6ff",opacity:.8,width:.14,length:2.9},{offset:.16,color:"#8ea0ff",opacity:.8,width:.14,length:2.9}],path:{lift:.75,sway:.45,wiggle:.35,waves:2},duration:{base:1.2,spread:.25},burst:{count:36,colors:cT,life:1.1,gravity:1.5},flash:{color:"#e5d4ff"}}),Ni({id:"stardust",label:"星屑花火",headTexture:"star",heads:[{offset:0,color:"#fff4c8",size:.9}],trails:[{offset:0,color:"#ffd79a",opacity:.8,width:.14,length:2.4}],path:{lift:.55,sway:.35},burst:{count:52,colors:hT,size:.13,life:1.1,gravity:1.8,speedMin:1,speedMax:2.8,spread:.27},flash:{color:"#fff2c4",scale:.6,life:.7},sparks:{count:8,colors:["#fff1b8","#b2f7d5","#a5dcff","#ffa9d6"],sizeMin:.04,sizeMax:.115,backMin:.45,backMax:1.9,lateral:.24,opacity:.72}})]);ao.length;function uT(e=Math.random){let t=[],n=-1;function i(){t=Array.from({length:ao.length},(r,s)=>s);for(let r=t.length-1;r>0;r-=1){const s=Math.floor(e()*(r+1));[t[r],t[s]]=[t[s],t[r]]}if(t.length>1&&t[t.length-1]===n){const r=Math.floor(e()*(t.length-1));[t[t.length-1],t[r]]=[t[r],t[t.length-1]]}}return{next(){return t.length===0&&i(),n=t.pop(),n},reset(){t=[],n=-1}}}function lu(e,t,n){return e+(t-e)*n}function A0(e){return e[Math.floor(Math.random()*e.length)]}class fT{constructor({scene:t,camera:n,getTarget:i,onImpact:r}){this.scene=t,this.camera=n,this.getTarget=i,this.onImpact=r||(()=>{}),this.group=new un,this.group.name="photo-meteors",this.scene.add(this.group),this.queued=[],this.meteors=[],this.bursts=[],this.styles=ao,this.styleBag=uT(),this.glowTexture=Bc(128),this.streakTexture=ev(),this.starTexture=vE(),this.ringTexture=tv(),this.streakGeometry=new qn(1,1),this._target=new D,this._head=new D,this._previous=new D,this._direction=new D,this._flightDir=new D,this._flightUp=new D,this._toCamera=new D,this._right=new D,this._up=new D,this._normal=new D,this._basis=new me,this._trailCenter=new D}launch({photoId:t,delay:n=0,side:i=1,styleIndex:r}){const s=ao.length,o=Number.isInteger(r)?(r%s+s)%s:this.styleBag.next();this.queued.push({photoId:t,delay:Math.max(0,n),side:i>=0?1:-1,styleIndex:o})}_targetFor(t){const n=this.getTarget(t);return n?(this._target.copy(n),this._target):null}_spawn(t){const n=this._targetFor(t.photoId);if(!n){this.onImpact(t.photoId);return}const i=ao[t.styleIndex]||ao[0],r=t.side,s=new D(n.x+r*(i.start.distance+Math.random()*i.start.distanceSpread),n.y+i.start.height+Math.random()*i.start.heightSpread,n.z+i.start.depth+Math.random()*i.start.depthSpread),o=i.heads.map(h=>{const u=(h.texture||i.headTexture)==="star",f=new ui({map:u?this.starTexture:this.glowTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),d=new Ai(f);return d.scale.setScalar(h.size),d.renderOrder=20,d.position.copy(s),this.group.add(d),{sprite:d,material:f,offset:h.offset||0,scale:h.size}}),a=i.trails.map(h=>{const u=h.length+Math.random()*i.trailLengthSpread,f=Math.max(.02,h.width+Math.random()*i.trailWidthSpread),d=new Ci({map:this.streakTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1,side:Pn}),g=new le(this.streakGeometry,d);return g.renderOrder=19,this.group.add(g),{mesh:g,material:d,offset:h.offset||0,length:u,width:f,opacity:h.opacity}});let l=null;if(i.ring){const h=new ui({map:this.ringTexture,color:i.ring.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),u=new Ai(h);u.scale.setScalar(i.ring.scale),u.renderOrder=18,u.position.copy(s),this.group.add(u),l={sprite:u,material:h,spec:i.ring}}const c=[];if(i.sparks)for(let h=0;h<i.sparks.count;h+=1){const u=new ui({map:this.glowTexture,color:A0(i.sparks.colors),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),f=new Ai(u),d=lu(i.sparks.sizeMin,i.sparks.sizeMax,Math.random());f.scale.setScalar(d),f.renderOrder=18,f.position.copy(s),this.group.add(f),c.push({sprite:f,material:u,size:d,phase:Math.random()*Math.PI*2,lateral:(Math.random()*2-1)*i.sparks.lateral,back:lu(i.sparks.backMin,i.sparks.backMax,Math.random())})}this.meteors.push({photoId:t.photoId,style:i,styleId:i.id,side:r,start:s,base:s.clone(),heads:o,trails:a,ring:l,sparks:c,age:0,duration:Math.max(.4,i.duration.base+Math.random()*i.duration.spread),lift:i.path.lift+Math.random()*i.path.liftSpread,sway:i.path.sway+Math.random()*i.path.swaySpread,wiggle:i.path.wiggle+Math.random()*i.path.wiggleSpread,waves:i.path.waves||1,heading:new D(n.x-s.x,n.y-s.y,n.z-s.z)})}_alignTrails(t,n,i,r){const s=this._right.copy(i);if(s.lengthSq()<1e-8&&s.copy(t.heading),s.lengthSq()<1e-8)return;s.normalize();const o=this._toCamera.copy(this.camera.position).sub(n);o.lengthSq()<1e-8&&o.set(0,0,1),o.normalize();const a=this._up.crossVectors(o,s);a.lengthSq()<1e-8&&a.set(0,1,0),a.normalize();const l=this._normal.crossVectors(s,a).normalize();this._basis.makeBasis(s,a,l),this._flightDir.copy(s),this._flightUp.copy(a);for(const c of t.trails)this._trailCenter.copy(n).addScaledVector(a,c.offset*r).addScaledVector(s,-c.length*.43),c.mesh.position.copy(this._trailCenter),c.mesh.quaternion.setFromRotationMatrix(this._basis),c.mesh.scale.set(c.length,c.width,1)}_burst(t,n){const i=n.flash,r=n.burst,s=new ui({map:this.glowTexture,color:i.color,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),o=new Ai(s);o.position.copy(t),o.scale.setScalar(i.scale),o.renderOrder=22,this.group.add(o);const a=r.count,l=new Float32Array(a*3),c=new Float32Array(a*3),h=[];for(let g=0;g<a;g+=1){l[g*3]=t.x+(Math.random()-.5)*r.spread,l[g*3+1]=t.y+(Math.random()-.5)*r.spread,l[g*3+2]=t.z+(Math.random()-.5)*r.spread;const v=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),p=lu(r.speedMin,r.speedMax,Math.random());h.push(new D(Math.sin(m)*Math.cos(v)*p,Math.cos(m)*p*.9+r.upBias,Math.sin(m)*Math.sin(v)*p));const S=new Gt(A0(r.colors));c[g*3]=S.r,c[g*3+1]=S.g,c[g*3+2]=S.b}const u=new Fe;u.setAttribute("position",new ve(l,3)),u.setAttribute("color",new ve(c,3));const f=new D1({size:r.size,map:this.glowTexture,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,depthTest:!0,blending:Ce,sizeAttenuation:!0,fog:!1}),d=new oi(u,f);d.renderOrder=21,d.frustumCulled=!1,this.group.add(d),this.bursts.push({flash:o,flashAge:0,flashLife:i.life,flashScale:i.scale,points:d,velocities:h,age:0,life:r.life+Math.random()*r.lifeSpread,gravity:r.gravity})}_disposeMeteor(t){for(const n of t.heads)n.sprite.removeFromParent(),n.material.dispose();for(const n of t.trails)n.mesh.removeFromParent(),n.material.dispose();t.ring&&(t.ring.sprite.removeFromParent(),t.ring.material.dispose());for(const n of t.sparks)n.sprite.removeFromParent(),n.material.dispose()}_disposeBurst(t){t.flash.removeFromParent(),t.points.removeFromParent(),t.flash.material.dispose(),t.points.geometry&&t.points.geometry.dispose(),t.points.material.dispose()}update(t){for(let n=this.queued.length-1;n>=0;n-=1){const i=this.queued[n];i.delay-=t,i.delay<=0&&(this.queued.splice(n,1),this._spawn(i))}for(let n=this.meteors.length-1;n>=0;n-=1){const i=this.meteors[n];i.age+=t;const r=xn(i.age/i.duration,0,1),s=i.style,o=this._targetFor(i.photoId);if(!o){this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1);continue}const a=1-Math.pow(1-r,2.15);this._previous.copy(i.base),this._head.lerpVectors(i.start,o,a);const l=Math.sin(Math.PI*r),c=l*Math.sin(Math.PI*r*i.waves)*i.wiggle;this._head.y+=l*i.lift+c*.18,this._head.x+=l*i.sway*i.side+c*.55*i.side,i.base.copy(this._head),r>.04?(this._direction.copy(this._head).sub(this._previous),this._direction.lengthSq()<1e-7&&this._direction.copy(i.heading)):this._direction.copy(i.heading);const h=Math.pow(1-r,.85);this._alignTrails(i,this._head,this._direction,h);for(const g of i.heads)g.sprite.position.copy(this._head).addScaledVector(this._flightUp,g.offset*h);if(i.ring&&(i.ring.sprite.position.copy(this._head),i.ring.material.rotation+=i.ring.spec.spin*t),i.sparks.length>0)for(const g of i.sparks)g.sprite.position.copy(this._head).addScaledVector(this._flightDir,-g.back*h).addScaledVector(this._flightUp,g.lateral*h);const u=r>.94?1-(r-.94)/.06:1,d=xn(r/.14,0,1)*u;for(const g of i.heads)g.material.opacity=d*s.headOpacity,g.sprite.scale.setScalar(g.scale*(.8+(1-a)*.35));for(const g of i.trails)g.material.opacity=d*g.opacity;i.ring&&(i.ring.material.opacity=d*i.ring.spec.opacity,i.ring.sprite.scale.setScalar(i.ring.spec.scale*(.94+.08*Math.sin(i.age*5.2))));for(const g of i.sparks){const v=.62+.38*Math.sin(i.age*12+g.phase);g.material.opacity=d*s.sparks.opacity*v,g.sprite.scale.setScalar(g.size*(.8+.25*v))}r>=1&&(this._burst(o,s),this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1))}for(let n=this.bursts.length-1;n>=0;n-=1){const i=this.bursts[n];i.age+=t,i.flashAge+=t;const r=i.points.geometry.attributes.position,s=r.array;for(let l=0;l<i.velocities.length;l+=1){const c=i.velocities[l];c.y-=i.gravity*t,s[l*3]+=c.x*t,s[l*3+1]+=c.y*t,s[l*3+2]+=c.z*t}r.needsUpdate=!0;const o=xn(i.age/i.life,0,1);i.points.material.opacity=.95*Math.pow(1-o,1.5);const a=xn(i.flashAge/i.flashLife,0,1);i.flash.scale.setScalar(i.flashScale*(1+4.8*(1-Math.pow(1-a,2)))),i.flash.material.opacity=.95*Math.pow(1-a,1.8),o>=1&&a>=1&&(this._disposeBurst(i),this.bursts.splice(n,1))}}}const dT=`
  varying vec3 vDir;
  void main() {
    // World-space direction so the whole sky dome (including the Milky Way
    // band painted in the fragment shader) drifts with the slow celestial turn.
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vDir = normalize(worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,pT=`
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
`,C0=`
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
`,mT=`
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
`,gT=`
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
`,vT=`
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
`,_T=`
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
`,xT=`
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
`,yT=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * uOpacity * (0.65 + 0.35 * vAlpha);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), alpha);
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
    p.y = mod(position.y + uTime * aSpeed, 8.5) + 0.8;
    p.x += sin(uTime * 0.38 + aPhase * 6.2831853) * 1.0;
    p.z += cos(uTime * 0.3 + aPhase * 5.3) * 0.75;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.6 + aPhase * 9.0);
    vAlpha = 0.18 + 0.7 * twinkle;
    gl_PointSize = aSize * uViewScale * (0.8 + twinkle * 0.6) / max(1.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,ST=`
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = pow(smoothstep(1.0, 0.0, d), 2.4) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42), alpha);
  }
`;function cu(e,t,{radiusMin:n,radiusMax:i,milkyWay:r=!1,bright:s=!1}={}){const o=new Float32Array(e*3),a=new Float32Array(e*3),l=new Float32Array(e),c=new Float32Array(e),h=[[.78,.87,1],[1,.97,.9],[1,.86,.68],[.72,.82,1],[1,.78,.86],[.66,.95,.94]],u=new D(.52,.62,.58).normalize(),f=new D(1,0,0).projectOnPlane(u).normalize(),d=new D().crossVectors(u,f).normalize();for(let v=0;v<e;v+=1){let m,p,S;if(r){const R=t()*Yt,P=(t()+t()+t()-1.5)*.16,w=new D().addScaledVector(f,Math.cos(R)).addScaledVector(d,Math.sin(R)).addScaledVector(u,P).normalize();w.y<.03&&(w.y=Math.abs(w.y)+.03),w.normalize(),m=w.x,p=w.y,S=w.z}else{const R=t()*Yt,P=t()*1.05-.05,w=Math.asin(Math.max(-1,Math.min(1,P))),_=Math.cos(w);m=Math.cos(R)*_,p=Math.sin(w),S=Math.sin(R)*_}const M=n+t()*(i-n);o[v*3]=m*M,o[v*3+1]=p*M,o[v*3+2]=S*M;const y=h[Math.floor(t()*h.length)],C=t();a[v*3]=y[0]*(.8+C*.2),a[v*3+1]=y[1],a[v*3+2]=y[2];const A=t();s?l[v]=5.5+t()*6.5:r?l[v]=.7+A*1.1:l[v]=.8+Math.pow(A,2.8)*2.4,c[v]=t()}const g=new Fe;return g.setAttribute("position",new ve(o,3)),g.setAttribute("color",new ve(a,3)),g.setAttribute("aSize",new ve(l,1)),g.setAttribute("aPhase",new ve(c,1)),g}function $l(e,t,n){const i=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e),o=new Float32Array(e),a=[[.8,.88,1],[1,.96,.86],[1,.84,.62],[.68,.82,1],[.95,.75,.88],[.66,.95,.9],[.82,.72,1]];for(let c=0;c<e;c+=1){let h,u,f,d;if(n==="ground")h=(t()*2-1)*13,f=-8+t()*19,u=.055+t()*.08,d=.5+Math.pow(t(),2.2)*1.2;else if(n==="swirl-a"){const m=t()*Yt,p=4.8+t()*4.8;h=Math.cos(m)*p,f=Math.sin(m)*p,u=5.7+(t()*2-1)*1+Math.sin(m*3+.8)*.5,d=.45+Math.pow(t(),2)*1.25}else if(n==="swirl-b"){const m=t()*Yt,p=5.4+t()*5.2;h=Math.cos(m)*p,f=Math.sin(m)*p*1.05,u=7+(t()*2-1)*1.2+Math.sin(m*2+2.1)*.65,d=.4+Math.pow(t(),2.2)*1.15}else h=(t()*2-1)*13,u=.8+t()*11.8,f=-11+t()*20,d=.55+Math.pow(t(),2.4)*1.6;i[c*3]=h,i[c*3+1]=u,i[c*3+2]=f;const g=a[Math.floor(t()*a.length)],v=n==="ground"?.86:1;r[c*3]=g[0]*v,r[c*3+1]=g[1]*v,r[c*3+2]=g[2]*v,s[c]=d,o[c]=t()}const l=new Fe;return l.setAttribute("position",new ve(i,3)),l.setAttribute("color",new ve(r,3)),l.setAttribute("aSize",new ve(s,1)),l.setAttribute("aPhase",new ve(o,1)),l}function R0(e,t,n=0){const i=new qn(70,14,96,12),r=new Ve({vertexShader:vT,fragmentShader:_T,uniforms:{uTime:{value:0},uSeed:{value:e},uOpacity:{value:t}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ce,side:Pn,fog:!1}),s=new le(i,r);return s.renderOrder=-700+n,s.frustumCulled=!1,s}function bT(e){const t=new Ci({map:e,color:16777215,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1,toneMapped:!0}),n=new qn(11,.62),i=new le(n,t);return i.renderOrder=-650,i.frustumCulled=!1,i}function wT(e){const t=new un;t.name="environment",e.add(t);const n=Oc(1592639710),i=new un;i.name="celestial-drift",t.add(i);const r=new ws(120,48,32),s=new Ve({vertexShader:dT,fragmentShader:pT,uniforms:{uTime:{value:0},uTop:{value:new Gt("#02040f")},uMid:{value:new Gt("#07142c")},uHorizon:{value:new Gt("#1d2f4c")},uGlow:{value:new Gt("#594878")}},side:bn,depthWrite:!1,fog:!1}),o=new le(r,s);o.renderOrder=-1e3,o.frustumCulled=!1,i.add(o);const a=new Ve({vertexShader:C0,fragmentShader:mT,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),l=new Ve({vertexShader:C0,fragmentShader:gT,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),c=cu(3600,n,{radiusMin:62,radiusMax:82}),h=new oi(c,a);h.renderOrder=-900,h.frustumCulled=!1,i.add(h);const u=cu(2200,n,{radiusMin:66,radiusMax:84,milkyWay:!0}),f=new oi(u,a);f.renderOrder=-895,f.frustumCulled=!1,i.add(f);const d=cu(64,n,{radiusMin:60,radiusMax:78,bright:!0}),g=new oi(d,l);g.renderOrder=-890,g.frustumCulled=!1,i.add(g);const v=new oi($l(780,n,"near"),a);v.renderOrder=-880,v.frustumCulled=!1,t.add(v);const m=new oi($l(560,n,"ground"),a);m.renderOrder=25,m.frustumCulled=!1,t.add(m);const p=new un;p.name="galaxy-swirl";const S=new oi($l(420,n,"swirl-a"),a);S.rotation.set(.36,0,.14),S.frustumCulled=!1;const M=new oi($l(380,n,"swirl-b"),a);M.rotation.set(-.26,.4,-.18),M.frustumCulled=!1,p.add(S,M),t.add(p);const y=wE(512),C=new ui({map:y,color:16777215,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),A=new Ai(C);A.position.set(.5,6.3,-19),A.scale.set(30,21,1),A.renderOrder=-985,i.add(A);const R=R0(1.7,.13,0);R.position.set(-5,18,-52),t.add(R);const P=R0(4.2,.075,6);P.position.set(11,22,-66),P.scale.set(1.25,1.2,1),P.rotation.z=-.06,t.add(P);const w=Bc(256),_=new ui({map:w,color:"#9ebfff",transparent:!0,opacity:.27,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),I=new Ai(_);I.position.set(10.1,14,-54.6),I.scale.setScalar(18.5),I.renderOrder=-950,i.add(I);const N=xE(320),B=new ui({map:N,color:16777215,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:zr,fog:!1,toneMapped:!0}),H=new Ai(B);H.position.set(10.1,14,-54.5),H.scale.setScalar(7.8),H.renderOrder=-640,i.add(H),new pM().load("./textures/moon-disc.png",wt=>{wt.colorSpace=gn,wt.anisotropy=4,B.map=wt,B.needsUpdate=!0},void 0,()=>{});const O=TE(512,128),W=new Ci({map:O,color:"#b4c8e9",transparent:!0,opacity:.19,depthWrite:!1,depthTest:!0,fog:!1,blending:zr}),X=W.clone();X.color.set("#a8c0e6"),X.opacity=.13;const k=new le(new qn(96,10),W);k.position.set(0,2.1,-35),k.renderOrder=-812,t.add(k);const Q=new le(new qn(64,5.6),X);Q.position.set(0,1,-24),Q.renderOrder=-806,t.add(Q);const rt=ev(),ot=[0,1].map(wt=>{const T=bT(rt);return T.visible=!1,t.add(T),{mesh:T,startAt:2.5+wt*6+n()*3,duration:1+n()*.45,nextDelay:6+n()*7,active:!1,origin:new D,direction:new D}}),xt=yE(),gt=1500,Lt=new Float32Array(gt*3),bt=new Float32Array(gt),j=new Float32Array(gt),K=new Float32Array(gt);for(let wt=0;wt<gt;wt+=1)Lt[wt*3]=(n()*2-1)*20,Lt[wt*3+1]=n()*19,Lt[wt*3+2]=-14+n()*25,bt[wt]=.024+Math.pow(n(),1.7)*.055,j[wt]=.6+n()*1.25,K[wt]=n();const ut=new Fe;ut.setAttribute("position",new ve(Lt,3)),ut.setAttribute("aSize",new ve(bt,1)),ut.setAttribute("aSpeed",new ve(j,1)),ut.setAttribute("aPhase",new ve(K,1));const Ct=new Ve({vertexShader:xT,fragmentShader:yT,uniforms:{uTime:{value:0},uViewScale:{value:1200},uOpacity:{value:.88},uMap:{value:xt}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),Tt=new oi(ut,Ct);Tt.renderOrder=30,Tt.frustumCulled=!1,t.add(Tt);const $t=170,te=new Float32Array($t*3),U=new Float32Array($t),tt=new Float32Array($t),J=new Float32Array($t);for(let wt=0;wt<$t;wt+=1){const T=n()*Yt,x=.8+n()*4.6;te[wt*3]=Math.cos(T)*x,te[wt*3+1]=n()*8.5,te[wt*3+2]=Math.sin(T)*x,U[wt]=.025+n()*.045,tt[wt]=.07+n()*.2,J[wt]=n()}const et=new Fe;et.setAttribute("position",new ve(te,3)),et.setAttribute("aSize",new ve(U,1)),et.setAttribute("aSpeed",new ve(tt,1)),et.setAttribute("aPhase",new ve(J,1));const nt=new Ve({vertexShader:MT,fragmentShader:ST,uniforms:{uTime:{value:0},uViewScale:{value:1200}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ce,fog:!1}),pt=new oi(et,nt);pt.renderOrder=20,pt.frustumCulled=!1,t.add(pt);const lt=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1;function _t(wt,T){s.uniforms.uTime.value=T,a.uniforms.uTime.value=T,l.uniforms.uTime.value=T,R.material.uniforms.uTime.value=T,P.material.uniforms.uTime.value=T,Ct.uniforms.uTime.value=T,nt.uniforms.uTime.value=T,R.position.x=-5+Math.sin(T*.035)*2.2,P.position.x=11+Math.sin(T*.027+1.8)*2.4,R.material.uniforms.uOpacity.value=.125+Math.sin(T*.11+.4)*.018,P.material.uniforms.uOpacity.value=.07+Math.sin(T*.09+1.7)*.012,i.rotation.y=T*(lt?3e-4:.0022),v.rotation.y=-T*(lt?15e-5:.001),v.position.x=Math.sin(T*.033)*.55,A.position.x=.5+Math.sin(T*.024)*1.5,C.rotation=Math.sin(T*.02)*.1,p.rotation.y=T*.022,C.opacity=.34+Math.sin(T*.21)*.04,_.opacity=.24+Math.sin(T*.12+.4)*.03,k.position.x=Math.sin(T*.021)*1.8,Q.position.x=Math.sin(T*.028+1.4)*1.3,W.opacity=.19+Math.sin(T*.13)*.018,X.opacity=.13+Math.sin(T*.17+1.1)*.014;for(const x of ot){if(!x.active){if(T>=x.startAt){x.active=!0,x.startedAt=T,x.mesh.visible=!0;const Dt=n()>.3,mt=Dt?-15-n()*5:17+n()*5,Ut=10+n()*9;x.origin.set(mt,Ut,-46-n()*8);const Nt=Dt?1:-1;x.direction.set(Nt,-(.34+n()*.35),0).normalize(),x.mesh.rotation.z=Math.atan2(x.direction.y,x.direction.x)}continue}const $=(T-x.startedAt)/x.duration;if($>=1){x.active=!1,x.mesh.visible=!1,x.startAt=T+x.nextDelay+n()*6;continue}const at=17+(x.duration-1)*16;x.mesh.position.copy(x.origin).addScaledVector(x.direction,at*$);const Z=Math.sin(Math.PI*Math.min(1,Math.max(0,$)));x.mesh.material.opacity=Math.pow(Z,1.2)*.95}}function Jt(wt,T,x){const G=wt/(2*Math.tan(_d.degToRad(T)/2));Ct.uniforms.uViewScale.value=G*x,nt.uniforms.uViewScale.value=G*x,a.uniforms.uPixelRatio.value=x,l.uniforms.uPixelRatio.value=x}return{root:t,update:_t,setViewport:Jt,moon:H}}const xc=4,Fd=6,iv=10,fo=iv*Fd;function il(e,t){const n=new Array(t).fill(0);for(const i of e)Number.isInteger(i.station)&&i.station>=0&&i.station<t&&(n[i.station]+=1);return n}function rv(e,t){if(e.length>=fo)return null;const n=il(e,t);let i=-1,r=1/0;for(let s=0;s<t;s+=1)n[s]<Fd&&n[s]<r&&(i=s,r=n[s]);return i!==-1?{station:i,stationCount:t}:t<iv?{station:t,stationCount:t+1}:null}function ET(e){return!!e&&Number.isFinite(e.angle)&&Number.isFinite(e.y)}function sv(e,t){if(!Number.isFinite(e)||!Number.isInteger(t)||t<=0)return 0;const n=Yt/t;return(Math.round(e/n)%t+t)%t}function ov(e,t,n){if(ET(e.placement))return{photo:{...e,station:sv(e.placement.angle,n),placement:{angle:e.placement.angle,y:e.placement.y}},stationCount:n};const i=il(t,n),r=e.station;if(Number.isInteger(r)&&r>=0&&r<n&&i[r]<Fd)return{photo:{...e,station:r},stationCount:n};const s=rv(t,n);return s?{photo:{...e,station:s.station},stationCount:s.stationCount}:null}function av(e,t){let n=t;for(;n>xc&&!e.some(r=>r.station===n-1);)n-=1;return n}function lv(e,t,n){if(e.length===0)return-1;const i=il(e,t),r=Number.isInteger(n)?n:0;for(let s=0;s<t;s+=1){const o=((r+s)%t+t)%t;if(i[o]>0)return o}return-1}function TT(e,t,n){if(!Number.isFinite(e)||!Array.isArray(t)||t.length===0||!n)return e;const i=1e-5;let r=null;for(const s of t){if(!Number.isFinite(s))continue;const a=((-s-e)%Yt+Yt)%Yt;if(a<=i)continue;const l=n>0?a-Yt:a;(r===null||(n>0?l>r:l<r))&&(r=l)}return r===null?e:e+r}function AT(e,t){if(!Number.isFinite(e)||!Array.isArray(t))return e;let n=e,i=1/0;for(const r of t){if(!Number.isFinite(r))continue;let o=((-r-e)%Yt+Yt)%Yt;o>Math.PI&&(o-=Yt),Math.abs(o)<i&&(i=Math.abs(o),n=e+o)}return n}function CT(e,t,n){const i=[];if(Array.isArray(e))for(const s of e)Number.isFinite(s)&&i.push(s);const r=t instanceof Set?t:new Set(t||[]);if(Number.isInteger(n)&&n>0)for(let s=0;s<n;s+=1)r.has(s)||i.push(s/n*Yt);return i}const RT=.72,PT=4,P0=2.2,LT=.6;function L0(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}class IT{constructor(t,{onStationChange:n,onPhotoClick:i,onPhotoMove:r,onZoomChange:s}={}){this.container=t,this.onStationChange=n||(()=>{}),this.onPhotoClick=i||(()=>{}),this.onPhotoMove=r||(()=>{}),this.onZoomChange=s||(()=>{}),this.stationCount=8,this.stationIndex=0,this.targetRotation=0,this.currentRotation=0,this.targetScale=1,this.currentScale=1,this.panTargetY=0,this.currentPanY=0,this.baseWorldHeight=11.6,this.rotationDirty=!1,this.lastRotationInput=0,this.inputEnabled=!1,this.width=1,this.height=1,this.pixelRatio=1,this.time=0,this.reducedMotion=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)").matches:!1,this.pointers=new Map,this.drag=null,this.pinch=null,this.raycaster=new MM,this.pointerNdc=new st,this._pickPosition=new D,this._pickNormal=new D,this._pickToCamera=new D,this._pickProjected=new D,this._pickQuaternion=new Ho,this.renderer=new rE({antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor("#030613",1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=s1,this.renderer.toneMapping=cd,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=gn,this.renderer.domElement.id="scene-canvas",this.renderer.domElement.setAttribute("aria-label","星夜圣诞树三维场景"),this.renderer.domElement.setAttribute("role","img"),this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new My,this.scene.fog=new Md("#030816",.012),this.camera=new Hn(40,1,.1,300),this.cameraTarget=new D(0,4.55,0),this.baseCameraPosition=new D(0,5.35,15),this.baseCameraTargetY=4.55,this.camera.position.copy(this.baseCameraPosition),this.camera.lookAt(this.cameraTarget),this.hemisphereLight=new mM("#93b9ff","#1a1630",.5),this.scene.add(this.hemisphereLight);const o=new _M("#b9d1ff",1.32);o.position.set(-8,17,11),o.target.position.set(0,3.2,0),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-9,o.shadow.camera.right=9,o.shadow.camera.top=11,o.shadow.camera.bottom=-4,o.shadow.camera.near=1,o.shadow.camera.far=45,o.shadow.bias=-5e-4,o.shadow.normalBias=.025,this.scene.add(o),this.scene.add(o.target),this.environment=wT(this.scene);const a=EE(1024,512),l=new Sf(this.renderer);this.scene.environment=l.fromEquirectangular(a).texture,this.scene.environmentIntensity=.72,l.dispose(),a.dispose();const c=ME(512);c.wrapS=ur,c.wrapT=ur,c.repeat.set(9,9),c.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const h=SE(512);h.wrapS=ur,h.wrapT=ur,h.repeat.set(9,9),h.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const u=new Gr({color:"#eef4ff",map:c,normalMap:h,normalScale:new st(.22,.22),roughness:.86,metalness:0}),f=new le(new bd(95,72),u);f.rotation.x=-Math.PI/2,f.position.y=0,f.receiveShadow=!0,this.scene.add(f);const d=h.clone();d.needsUpdate=!0,d.repeat.set(2,1);const g=new Gr({color:"#d3e0f5",normalMap:d,normalScale:new st(.18,.18),roughness:.86,metalness:0}),v=new ws(1,24,14),m=[{position:[-5.2,-.02,.4],scale:[1.9,.26,1],rotation:.3},{position:[5.3,-.02,-.2],scale:[1.7,.22,1.05],rotation:-.2},{position:[-4.5,-.02,3.14],scale:[1.05,.16,.7],rotation:.6},{position:[4.4,-.02,2.9],scale:[1.15,.18,.68],rotation:-.4},{position:[.3,-.02,-3.7],scale:[2.4,.32,1],rotation:.1}];for(const R of m){const P=new le(v,g);P.position.set(...R.position),P.scale.set(...R.scale),P.rotation.y=R.rotation,P.receiveShadow=!0,P.castShadow=!1,this.scene.add(P)}const p=new Ci({map:w0(512),color:"#ffd29a",transparent:!0,opacity:.15,blending:Ce,depthWrite:!1,depthTest:!0,fog:!1}),S=new le(new qn(18,18),p);S.rotation.x=-Math.PI/2,S.position.y=.025,S.renderOrder=1,this.scene.add(S);const M=new Ci({map:w0(512),color:"#97b9ff",transparent:!0,opacity:.085,blending:Ce,depthWrite:!1,depthTest:!0,fog:!1}),y=new le(new qn(17,12),M);y.rotation.x=-Math.PI/2,y.position.set(4.4,.027,-.6),y.renderOrder=1,this.scene.add(y),this.tree=new kE,this.scene.add(this.tree.root),this.ornaments=new eT({parent:this.tree.rotationGroup,renderer:this.renderer}),this.meteorFX=new fT({scene:this.scene,camera:this.camera,getTarget:R=>this.getPhotoStarWorldPosition(R),onImpact:R=>this.ornaments.release(R)}),this.placementSurface=this._buildPlacementSurface();const C=new di(1,1,{type:Wi,samples:4});this.composer=new hE(this.renderer,C),this.composer.addPass(new uE(this.scene,this.camera)),this.bloomPass=new Co(new st(1,1),.5,.64,.82),this.composer.addPass(this.bloomPass),this.composer.addPass(new dE),this._onPointerDown=this.handlePointerDown.bind(this),this._onPointerMove=this.handlePointerMove.bind(this),this._onPointerUp=this.handlePointerUp.bind(this),this._onPointerCancel=this.handlePointerCancel.bind(this),this._onWheel=this.handleWheel.bind(this),this._onResize=this.resize.bind(this);const A=this.renderer.domElement;A.addEventListener("pointerdown",this._onPointerDown),A.addEventListener("pointermove",this._onPointerMove),A.addEventListener("pointerup",this._onPointerUp),A.addEventListener("pointercancel",this._onPointerCancel),A.addEventListener("contextmenu",R=>R.preventDefault()),A.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("resize",this._onResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.resize(),this._syncStation(!0)}applyPhotos(t,n){this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex),this._syncStation(!0)}movePhotoCard(t){this.ornaments.setCardPlacement(t,this.stationCount)}syncPhotoCards(t,n){this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex)}getStationIndex(){const t=Yt/this.stationCount;return _s(Math.round(-this.targetRotation/t),this.stationCount)}_syncStation(t=!1){const n=this.getStationIndex();(t||n!==this.stationIndex)&&(this.stationIndex=n,this.ornaments.setActiveStation(n),this.onStationChange(n,this.stationCount))}goToStation(t,{immediate:n=!1}={}){const i=_s(Math.round(t),this.stationCount),r=Yt/this.stationCount,s=-i*r,o=s+Yt*Math.round((this.currentRotation-s)/Yt);this.targetRotation=o,n&&(this.currentRotation=o),this.rotationDirty=!1,this._syncStation(!0)}stepStation(t){this.goToStation(this.getStationIndex()+t)}getPhotoAngles(){const t=[];for(const n of this.ornaments.cards.values()){if(n.hold||n.targetReveal<=.5)continue;const i=n.target?.angle;Number.isFinite(i)&&t.push(i)}return t}getRotationStops(){const t=new Set;for(const n of this.ornaments.cards.values())Number.isInteger(n.station)&&t.add(n.station);return CT(this.getPhotoAngles(),t,this.stationCount)}_photoAtRotation(t){let n=null,i=1e-5;for(const r of this.ornaments.cards.values()){if(r.hold||r.targetReveal<=.5)continue;const s=r.target?.angle;if(!Number.isFinite(s))continue;let o=((-s-t)%Yt+Yt)%Yt;o>Math.PI&&(o-=Yt),Math.abs(o)<i&&(i=Math.abs(o),n=r)}return n}_activatePhotoAtRotation(t){const n=this._photoAtRotation(t);if(!n){this._syncStation(!0);return}this.stationIndex=n.station,this.ornaments.setActiveStation(n.station),this.onStationChange(n.station,this.stationCount)}stepPhoto(t){const n=this.getRotationStops();if(n.length===0)return!1;const i=TT(this.targetRotation,n,t);return!Number.isFinite(i)||Math.abs(i-this.targetRotation)<1e-7?!1:(this.targetRotation=i,this.rotationDirty=!1,this.lastRotationInput=performance.now(),this._activatePhotoAtRotation(i),!0)}snapToNearestStop(){const t=this.getRotationStops();if(t.length===0){this.goToStation(this.getStationIndex());return}this.targetRotation=AT(this.targetRotation,t),this.rotationDirty=!1,this._activatePhotoAtRotation(this.targetRotation)}rotateBy(t){!Number.isFinite(t)||t===0||(this.targetRotation+=t,this.rotationDirty=!1,this._syncStation())}getPhotoStarWorldPosition(t){const n=this.ornaments.getCardForPhoto(t);return n?(this._photoTarget||(this._photoTarget=new D),n.mesh.getWorldPosition(this._photoTarget),this._photoTarget):null}_buildPlacementSurface(){const t=Ri.worldSize/2+.24,n=[];for(let o=1.55;o<=7.401;o+=.1){const a=Math.max(.16,Ei(o)+t);n.push(new st(a,o))}const i=new Ad(n,72),r=new Ci({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1,side:Pn}),s=new le(i,r);return s.name="photo-placement-surface",s.position.y=this.tree.root.position.y,s.renderOrder=-1,this.scene.add(s),s}placementAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.raycaster.intersectObject(this.placementSurface,!1);if(r.length===0)return null;const s=r[0].point,o=this.tree.root;let a=Math.atan2(s.x-o.position.x,s.z-o.position.z)-this.currentRotation;a=_s(a,Yt);const l=s.y-o.position.y;return{angle:a,y:l}}pickCenteredPhoto({currentId:t=null,hysteresis:n=.75,facingMin:i=.3}={}){const r=[];for(const o of this.ornaments.cards.values())o.hold||!o.group.visible||o.reveal<.35||(o.mesh.updateWorldMatrix(!0,!1),o.mesh.getWorldPosition(this._pickPosition),o.mesh.getWorldQuaternion(this._pickQuaternion),this._pickNormal.set(0,0,1).applyQuaternion(this._pickQuaternion),this._pickToCamera.copy(this.camera.position).sub(this._pickPosition).normalize(),!(this._pickNormal.dot(this._pickToCamera)<i)&&(this._pickProjected.copy(this._pickPosition).project(this.camera),!(this._pickProjected.z<-1||this._pickProjected.z>1)&&(Math.abs(this._pickProjected.x)>.92||Math.abs(this._pickProjected.y)>.9||r.push({id:o.photoId,distanceSq:this._pickProjected.x**2+this._pickProjected.y**2}))));if(r.length===0)return null;r.sort((o,a)=>o.distanceSq-a.distanceSq);const s=r[0];if(t&&s.id!==t){const o=r.find(a=>a.id===t);if(o&&s.distanceSq>o.distanceSq*n)return t}return s.id}setSelectedPhoto(t){this.ornaments.setSelectedPhoto(t)}launchPhotoMeteors(t,{startDelay:n=.25,stagger:i=.22}={}){if(typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const r=[...new Set(t)].filter(s=>this.ornaments.getCardForPhoto(s));r.forEach(s=>this.ornaments.hold(s)),r.forEach((s,o)=>{this.meteorFX.launch({photoId:s,delay:n+o*i,side:o%2===0?1:-1})})}setScaleTarget(t){const n=xn(t,RT,PT);Math.abs(n-this.targetScale)<5e-4||(this.targetScale=n,this.onZoomChange(this.targetScale))}zoomBy(t){!Number.isFinite(t)||t<=0||this.setScaleTarget(this.targetScale*t)}resetZoom(){this.setScaleTarget(1),this.panTargetY=0}_visibleWorldHeight(){return this.baseWorldHeight/Math.max(.5,this.currentScale)}panByWorld(t){Number.isFinite(t)&&(this.panTargetY=xn(this.panTargetY+t,-P0,P0))}panByNormalized(t,n=LT){Number.isFinite(t)&&this.panByWorld(t*this._visibleWorldHeight()*n)}panByPixels(t){!Number.isFinite(t)||this.height<=0||this.panByWorld(t/this.height*this._visibleWorldHeight())}_applyZoomCamera(){const t=Math.max(.01,this.currentScale),n=this.cameraTarget,i=this.baseCameraPosition;this.camera.position.set(n.x+(i.x-n.x)/t,n.y+(i.y-n.y)/t,n.z+(i.z-n.z)/t),this.camera.lookAt(n)}_applyAmbientCamera(t){if(this.reducedMotion)return;const n=this.cameraTarget,i=Math.sin(t*.042)*.026,r=this.camera.position.x-n.x,s=this.camera.position.z-n.z,o=Math.cos(i),a=Math.sin(i);this.camera.position.x=n.x+r*o-s*a,this.camera.position.z=n.z+r*a+s*o,this.camera.position.y+=Math.sin(t*.034+.8)*.06,this.camera.lookAt(n)}_activePhotoFocusY(){let t=1/0,n=-1/0;for(const i of this.ornaments.cards.values()){if(i.station!==this.stationIndex)continue;const r=i.target?.y??i.current.y;r<t&&(t=r),r>n&&(n=r)}return Number.isFinite(t)?(t+n)/2:this.baseCameraTargetY}setInputEnabled(t){this.inputEnabled=!!t,this.inputEnabled||(this.pointers.clear(),this.drag=null,this.pinch=null),this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"}pickPhotoAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=this.ornaments.getInteractiveMeshes();if(r.length===0)return null;const s=this.raycaster.intersectObjects(r,!1);return s.length>0?s[0].object.userData.photoId:null}handlePointerDown(t){if(this.inputEnabled&&!(t.pointerType==="mouse"&&t.button!==0)){if(this.renderer.domElement.setPointerCapture?.(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1){const n=this.pickPhotoAt(t.clientX,t.clientY);this.drag={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,distance:0,rotated:!1,axis:null,photoId:n,photoMoved:!1,photoPlacement:null},this.pinch=null,this.renderer.domElement.style.cursor="grabbing"}else if(this.pointers.size===2){this._finishPhotoDrag(this.drag),this.drag=null;const[n,i]=[...this.pointers.values()];this.pinch={startDistance:L0(n,i),startScale:this.targetScale}}else this.drag=null,this.pinch=null;t.preventDefault()}}handlePointerMove(t){const n=this.pointers.get(t.pointerId);if(!n){if(!this.inputEnabled)return;if(t.pointerType==="mouse"){const i=this.pickPhotoAt(t.clientX,t.clientY);this.renderer.domElement.style.cursor=i?"pointer":"grab"}return}if(n.x=t.clientX,n.y=t.clientY,this.pointers.size===2&&this.pinch){const[i,r]=[...this.pointers.values()],s=L0(i,r);this.pinch.startDistance>0&&this.setScaleTarget(this.pinch.startScale*(s/this.pinch.startDistance));return}if(this.pointers.size===1&&this.drag&&this.drag.pointerId===t.pointerId){const i=t.clientX-this.drag.lastX,r=t.clientY-this.drag.lastY;this.drag.lastX=t.clientX,this.drag.lastY=t.clientY;const s=t.clientX-this.drag.startX,o=t.clientY-this.drag.startY;if(this.drag.distance=Math.hypot(s,o),this.drag.photoId){if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis="photo",this.drag.rotated=!0,this.drag.photoMoved=!0}const a=this.placementAt(t.clientX,t.clientY);a&&(this.drag.photoPlacement=a,this.onPhotoMove(this.drag.photoId,a,!1));return}if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis=Math.abs(s)>=Math.abs(o)?"rotate":"pan",this.drag.rotated=!0}this.drag.axis==="rotate"?this.rotateBy(i*.0068):this.panByPixels(r)}}_finishPhotoDrag(t){t&&t.photoId&&t.photoMoved&&t.photoPlacement&&this.onPhotoMove(t.photoId,t.photoPlacement,!0)}handlePointerUp(t){if(!this.pointers.has(t.pointerId))return;const n=this.drag;if(this.pointers.delete(t.pointerId),this.renderer.domElement.releasePointerCapture?.(t.pointerId),this.pointers.size===0){this._finishPhotoDrag(n),this.drag=null,this.pinch=null;const i=this.renderer.domElement;if(n&&n.pointerId===t.pointerId&&!n.rotated&&n.distance<6&&this.inputEnabled){const r=this.pickPhotoAt(t.clientX,t.clientY);r&&this.onPhotoClick(r)}i.style.cursor=this.inputEnabled?"grab":"default"}else this.drag=null,this.pinch=null}handlePointerCancel(t){this.pointers.has(t.pointerId)&&(this._finishPhotoDrag(this.drag),this.pointers.delete(t.pointerId),this.drag=null,this.pinch=null,this.pointers.size===0&&(this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"))}handleWheel(t){this.inputEnabled&&(t.preventDefault(),this.zoomBy(Math.exp(-t.deltaY*9e-4)))}update(t,n,i){const r=xn(t,0,.05);this.time=n,this.currentRotation=J1(this.currentRotation,this.targetRotation,28,r),this.tree.rotationGroup.rotation.y=this.currentRotation,this.currentScale=bi(this.currentScale,this.targetScale,14,r),this.currentPanY=bi(this.currentPanY,this.panTargetY,12,r),this.cameraTarget.set(0,this.baseCameraTargetY+this.currentPanY,0),this._applyZoomCamera(),this._applyAmbientCamera(n),this.tree.update(r,n,this.camera),this.ornaments.update(r,n),this.meteorFX.update(r),this.environment.update(r,n)}render(){this.composer.render()}resize(){const t=Math.max(1,this.container.clientWidth||window.innerWidth),n=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&n===this.height&&this.pixelRatio===Math.min(window.devicePixelRatio||1,2))return;this.width=t,this.height=n,this.pixelRatio=Math.min(window.devicePixelRatio||1,2);const i=t/n,r=i<.9?46:40,s=Math.tan(_d.degToRad(r)/2),o=i<.9?11.8:11.6,a=i<.9?9.2:9.8,l=o/(2*s),c=a/(2*s*Math.max(.3,i)),h=Math.max(l,c);this.baseWorldHeight=2*h*s,this.camera.fov=r,this.camera.aspect=i,this.baseCameraPosition.set(0,i<.9?5.9:5.35,h),this.baseCameraTargetY=i<.9?4.6:4.55,this.cameraTarget.set(0,this.baseCameraTargetY,0),this._applyZoomCamera(),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(t,n,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(t,n),this.environment.setViewport(n,r,this.pixelRatio),this.tree.setViewport(n,r,this.pixelRatio)}}var Es=typeof self<"u"?self:{};function as(){throw Error("Invalid UTF8")}function I0(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let jl,hu;const DT=typeof TextDecoder<"u";let UT;const NT=typeof TextEncoder<"u";function cv(e){if(NT)e=(UT||(UT=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let r=0;r<e.length;r++){var t=e.charCodeAt(r);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&r<e.length){const s=e.charCodeAt(++r);if(s>=56320&&s<=57343){t=1024*(t-55296)+s-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}r--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var Od,yc;t:{for(var D0=["CLOSURE_FLAGS"],uu=Es,fu=0;fu<D0.length;fu++)if((uu=uu[D0[fu]])==null){yc=null;break t}yc=uu}var $a,U0=yc&&yc[610401301];Od=U0!=null&&U0;const N0=Es.navigator;function Ef(e){return!!Od&&!!$a&&$a.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function ai(e){var t;return(t=Es.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function Or(){return!!Od&&!!$a&&$a.brands.length>0}function du(){return Or()?Ef("Chromium"):(ai("Chrome")||ai("CriOS"))&&!(!Or()&&ai("Edge"))||ai("Silk")}function Bd(e){return Bd[" "](e),e}$a=N0&&N0.userAgentData||null,Bd[" "]=function(){};var FT=!Or()&&(ai("Trident")||ai("MSIE"));!ai("Android")||du(),du(),ai("Safari")&&(du()||!Or()&&ai("Coast")||!Or()&&ai("Opera")||!Or()&&ai("Edge")||(Or()?Ef("Microsoft Edge"):ai("Edg/"))||Or()&&Ef("Opera"));var hv={},Ea=null;function OT(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let r=0;return(function(s,o){function a(c){for(;l<s.length;){const h=s.charAt(l++),u=Ea[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}uv();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),f=a(64);if(f===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),f!=64&&o(u<<6&192|f))}})(e,(function(s){i[r++]=s})),r!==n?i.subarray(0,r):i}function uv(){if(!Ea){Ea={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));hv[n]=i;for(let r=0;r<i.length;r++){const s=i[r];Ea[s]===void 0&&(Ea[s]=r)}}}}var fv=typeof Uint8Array<"u",dv=!FT&&typeof btoa=="function";function F0(e){if(!dv){var t;t===void 0&&(t=0),uv(),t=hv[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let l=0,c=0;for(;l<e.length-2;l+=3){var r=e[l],s=e[l+1],o=e[l+2],a=t[r>>2];r=t[(3&r)<<4|s>>4],s=t[(15&s)<<2|o>>6],o=t[63&o],n[c++]=a+r+s+o}switch(a=0,o=i,e.length-l){case 2:o=t[(15&(a=e[l+1]))<<2]||i;case 1:e=e[l],n[c]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}const O0=/[-_.]/g,BT={"-":"+",_:"/",".":"="};function kT(e){return BT[e]||""}function pv(e){if(!dv)return OT(e);O0.test(e)&&(e=e.replace(O0,kT)),e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function rl(e){return fv&&e!=null&&e instanceof Uint8Array}var Ro={};function Ts(){return zT||(zT=new vr(null,Ro))}function kd(e){mv(Ro);var t=e.g;return(t=t==null||rl(t)?t:typeof t=="string"?pv(t):null)==null?t:e.g=t}var vr=class{h(){return new Uint8Array(kd(this)||0)}constructor(e,t){if(mv(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let zT,VT;function mv(e){if(e!==Ro)throw Error("illegal external caller")}function gv(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Tf(e){return gv(e=Error(e),"warning"),e}var Vc=typeof Symbol=="function"&&typeof Symbol()=="symbol",GT=new Set;function sl(e,t,n=!1,i=!1){return e=typeof Symbol=="function"&&typeof Symbol()=="symbol"?i&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t,n&&GT.add(e),e}var HT=sl("jas",void 0,!0,!0),B0=sl(void 0,"0di"),pu=sl(void 0,"2ex"),_a=sl(void 0,"1oa",!0),Po=sl(void 0,Symbol(),!0);const Ht=Vc?HT:"Ga",vv={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},_v=Object.defineProperties;function Gc(e,t){Vc||Ht in e||_v(e,vv),e[Ht]|=t}function en(e,t){Vc||Ht in e||_v(e,vv),e[Ht]=t}function qo(e){return Gc(e,34),e}function WT(e,t){en(t,-30975&(0|e))}function Af(e,t){en(t,-30941&(34|e))}function zd(){return typeof BigInt=="function"}function Ln(e){return Array.prototype.slice.call(e)}var Vd,ol={},xv={};function k0(e){return!(!e||typeof e!="object"||e.Ia!==xv)}function Gd(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function Hd(e,t){if(e!=null){if(typeof e=="string")e=e?new vr(e,Ro):Ts();else if(e.constructor!==vr)if(rl(e))e=e.length?new vr(new Uint8Array(e),Ro):Ts();else{if(!t)throw Error();e=void 0}}return e}function Mc(e){return!(!Array.isArray(e)||e.length)&&!!(1&(0|e[Ht]))}const z0=[];function Kr(e){if(2&e)throw Error()}en(z0,55),Vd=Object.freeze(z0);class Sc{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){const t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new Sc(this.g,this.h,this.m)}}function Wd(e){return Po?e[Po]:void 0}var XT=Object.freeze({});function Hc(e){return e.Qa=!0,e}var YT=Hc((e=>typeof e=="number")),V0=Hc((e=>typeof e=="string")),qT=Hc((e=>typeof e=="boolean")),Wc=typeof Es.BigInt=="function"&&typeof Es.BigInt(0)=="bigint",Cf=Hc((e=>Wc?e>=jT&&e<=ZT:e[0]==="-"?G0(e,$T):G0(e,KT)));const $T=Number.MIN_SAFE_INTEGER.toString(),jT=Wc?BigInt(Number.MIN_SAFE_INTEGER):void 0,KT=Number.MAX_SAFE_INTEGER.toString(),ZT=Wc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function G0(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],r=t[n];if(i>r)return!1;if(i<r)return!0}}const JT=typeof Uint8Array.prototype.slice=="function";let yv,Te=0,Ye=0;function H0(e){const t=e>>>0;Te=t,Ye=(e-t)/4294967296>>>0}function Lo(e){if(e<0){H0(-e);const[t,n]=$d(Te,Ye);Te=t>>>0,Ye=n>>>0}else H0(e)}function Xd(e){const t=yv||(yv=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Ye=0,Te=t.getUint32(0,!0)}function Yd(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:ja(e,t)}function qd(e,t){const n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=Yd(e,t))=="number"?n?-e:e:n?"-"+e:e}function ja(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else zd()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+W0(n)+W0(e));return n}function W0(e){return e=String(e),"0000000".slice(e.length)+e}function Xc(e){if(e.length<16)Lo(Number(e));else if(zd())e=BigInt(e),Te=Number(e&BigInt(4294967295))>>>0,Ye=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Ye=Te=0;const n=e.length;for(let i=t,r=(n-t)%6+t;r<=n;i=r,r+=6){const s=Number(e.slice(i,r));Ye*=1e6,Te=1e6*Te+s,Te>=4294967296&&(Ye+=Math.trunc(Te/4294967296),Ye>>>=0,Te>>>=0)}if(t){const[i,r]=$d(Te,Ye);Te=i,Ye=r}}}function $d(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}const jd=typeof BigInt=="function"?BigInt.asIntN:void 0,QT=typeof BigInt=="function"?BigInt.asUintN:void 0,po=Number.isSafeInteger,Yc=Number.isFinite,bc=Math.trunc;function Zr(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Mv(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const tA=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function qc(e){switch(typeof e){case"bigint":return!0;case"number":return Yc(e);case"string":return tA.test(e);default:return!1}}function $o(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Yc(e)?0|e:void 0}function Sv(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Yc(e)?e>>>0:void 0}function X0(e){if(e[0]==="-")return!1;const t=e.length;return t<20||t===20&&Number(e.substring(0,6))<184467}function Kd(e){return e=bc(e),po(e)||(Lo(e),e=qd(Te,Ye)),e}function Zd(e){var t=bc(Number(e));if(po(t))return String(t);if((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),t=e.length,!(e[0]==="-"?t<20||t===20&&Number(e.substring(0,7))>-922337:t<19||t===19&&Number(e.substring(0,6))<922337))if(Xc(e),e=Te,2147483648&(t=Ye))if(zd())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=$d(e,t);e="-"+ja(n,i)}else e=ja(e,t);return e}function wc(e){return e==null?e:typeof e=="bigint"?(Cf(e)?e=Number(e):(e=jd(64,e),e=Cf(e)?Number(e):String(e)),e):qc(e)?typeof e=="number"?Kd(e):Zd(e):void 0}function eA(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(QT(64,e));if(qc(e)){if(t==="string")return t=bc(Number(e)),po(t)&&t>=0?e=String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),X0(e)||(Xc(e),e=ja(Te,Ye))),e;if(t==="number")return(e=bc(e))>=0&&po(e)?e:(function(n){if(n<0){Lo(n);var i=ja(Te,Ye);return n=Number(i),po(n)?n:i}return X0(i=String(n))?i:(Lo(n),Yd(Te,Ye))})(e)}}function bv(e){if(typeof e!="string")throw Error();return e}function jo(e){if(e!=null&&typeof e!="string")throw Error();return e}function Io(e){return e==null||typeof e=="string"?e:void 0}function Jd(e,t,n,i){if(e!=null&&typeof e=="object"&&e.W===ol)return e;if(!Array.isArray(e))return n?2&i?((e=t[B0])||(qo((e=new t).u),e=t[B0]=e),t=e):t=new t:t=void 0,t;let r=n=0|e[Ht];return r===0&&(r|=32&i),r|=2&i,r!==n&&en(e,r),new t(e)}function nA(e,t,n){if(t)t:{if(!qc(t=e))throw Tf("int64");switch(typeof t){case"string":t=Zd(t);break t;case"bigint":if(e=t=jd(64,t),V0(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(YT(e)&&!Number.isSafeInteger(e))throw Error(String(e));t=Wc?BigInt(t):qT(t)?t?"1":"0":V0(t)?t.trim()||"0":String(t);break t;default:t=Kd(t)}}else t=wc(e);return typeof(n=(e=t)==null?n?0:void 0:e)=="string"&&po(t=+n)?t:n}const iA={};let rA=(function(){try{return Bd(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class mu{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const sA=rA?(Object.setPrototypeOf(mu.prototype,Map.prototype),Object.defineProperties(mu.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),mu):class extends Map{constructor(){super()}};function Y0(e){return e}function gu(e){if(2&e.L)throw Error("Cannot mutate an immutable Map")}var pi=class extends sA{constructor(e,t,n=Y0,i=Y0){super();let r=0|e[Ht];r|=64,en(e,r),this.L=r,this.S=t,this.R=n,this.Y=this.S?oA:i;for(let s=0;s<e.length;s++){const o=e[s],a=n(o[0],!1,!0);let l=o[1];t?l===void 0&&(l=null):l=i(o[1],!1,!0,void 0,void 0,r),super.set(a,l)}}na(e=q0){if(this.size!==0)return this.X(e)}X(e=q0){const t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){gu(this),super.clear()}delete(e){return gu(this),super.delete(this.R(e,!0,!1))}entries(){var e=this.ma();return new Sc(e,aA,this)}keys(){return this.Ha()}values(){var e=this.ma();return new Sc(e,pi.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return gu(this),(e=this.R(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Y(t,!0,!0,this.S,!1,this.L))}Na(e){const t=this.R(e[0],!1,!0);e=e[1],e=this.S?e===void 0?null:e:this.Y(e,!1,!0,void 0,!1,this.L),super.set(t,e)}has(e){return super.has(this.R(e,!1,!1))}get(e){e=this.R(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.S;return n?((n=this.Y(t,!1,!0,n,this.ra,this.L))!==t&&super.set(e,n),n):t}}ma(){return Array.from(super.keys())}Ha(){return super.keys()}[Symbol.iterator](){return this.entries()}};function oA(e,t,n,i,r,s){return e=Jd(e,i,n,s),r&&(e=jc(e)),e}function q0(e){return e}function aA(e){return[e,this.get(e)]}let lA,wv,cA;function $0(){return lA||(lA=new pi(qo([]),void 0,void 0,void 0,iA))}function Qd(e,t,n,i,r){if(e!=null){if(Array.isArray(e))e=Mc(e)?void 0:r&&2&(0|e[Ht])?e:tp(e,t,n,i!==void 0,r);else if(Gd(e)){const s={};for(let o in e)s[o]=Qd(e[o],t,n,i,r);e=s}else e=t(e,i);return e}}function tp(e,t,n,i,r){const s=i||n?0|e[Ht]:0,o=i?!!(32&s):void 0;i=Ln(e);for(let a=0;a<i.length;a++)i[a]=Qd(i[a],t,n,o,r);return n&&((e=Wd(e))&&(i[Po]=Ln(e)),n(s,i)),i}function hA(e){return Qd(e,Ev,void 0,void 0,!1)}function Ev(e){return e.W===ol?e.toJSON():e instanceof pi?e.na(hA):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"bigint":return Cf(t)?Number(t):String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(Mc(t))return}else{if(rl(t))return F0(t);if(t instanceof vr){const n=t.g;return n==null?"":typeof n=="string"?n:t.g=F0(n)}if(t instanceof pi)return t.na()}}return t})(e)}function Tv(e){return tp(e,Ev,void 0,void 0,!1)}function Hr(e,t,n){return e=Av(e,t[0],t[1],n?1:2),t!==wv&&n&&Gc(e,16384),e}function Av(e,t,n,i){if(e==null){var r=96;n?(e=[n],r|=512):e=[],t&&(r=-33521665&r|(1023&t)<<15)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(r=0|e[Ht]))throw Error("farr");if(64&r)return e;if(i===1||i===2||(r|=64),n&&(r|=512,n!==e[0]))throw Error("mid");t:{if(i=(n=e).length){const s=i-1;if(Gd(n[s])){if((t=s-(512&(r|=256)?0:-1))>=1024)throw Error("pvtlmt");r=-33521665&r|(1023&t)<<15;break t}}if(t){if((t=Math.max(t,i-(512&r?0:-1)))>1024)throw Error("spvt");r=-33521665&r|(1023&t)<<15}}}return en(e,r),e}function Rf(e,t,n=Af){if(e!=null){if(fv&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=0|e[Ht];return 2&i?e:(t&&(t=i===0||!!(32&i)&&!(64&i||!(16&i))),t?(en(e,-12293&(34|i)),e):tp(e,Rf,4&i?Af:n,!0,!0))}return e.W===ol?e=2&(i=0|(n=e.u)[Ht])?e:new e.constructor($c(n,i,!0)):e instanceof pi&&!(2&e.L)&&(n=qo(e.X(Rf)),e=new pi(n,e.S,e.R,e.Y)),e}}function $c(e,t,n){const i=n||2&t?Af:WT,r=!!(32&t);return e=(function(s,o,a){const l=Ln(s);var c=l.length;const h=256&o?l[c-1]:void 0;for(c+=h?-1:0,o=512&o?1:0;o<c;o++)l[o]=a(l[o]);if(h){o=l[o]={};for(const u in h)o[u]=a(h[u])}return(s=Wd(s))&&(l[Po]=Ln(s)),l})(e,t,(s=>Rf(s,r,i))),Gc(e,32|(n?2:0)),e}function jc(e){const t=e.u,n=0|t[Ht];return 2&n?new e.constructor($c(t,n,!1)):e}function Do(e,t){return wr(e=e.u,0|e[Ht],t)}function wr(e,t,n,i){if(n===-1)return null;var r=n+(512&t?0:-1);const s=e.length-1;return r>=s&&256&t?e[s][n]:i&&256&t&&(t=e[s][n])!=null?(e[r]!=null&&pu!=null&&((r=(e=VT??(VT={}))[pu]||0)>=4||(e[pu]=r+1,gv(e=Error(),"incident"),(function(o){Es.setTimeout((()=>{throw o}),0)})(e))),t):r<=s?e[r]:void 0}function Re(e,t,n){const i=e.u;let r=0|i[Ht];return Kr(r),He(i,r,t,n),e}function He(e,t,n,i){const r=512&t?0:-1,s=n+r;var o=e.length-1;return s>=o&&256&t?(e[o][n]=i,t):s<=o?(e[s]=i,256&t&&n in(e=e[o])&&delete e[n],t):(i!==void 0&&(n>=(o=t>>15&1023||536870912)?i!=null&&(e[o+r]={[n]:i},en(e,t|=256)):e[s]=i),t)}function oc(e,t){let n=0|(e=e.u)[Ht];const i=wr(e,n,t),r=Zr(i);return r!=null&&r!==i&&He(e,n,t,r),r}function Cv(e){let t=0|(e=e.u)[Ht];const n=wr(e,t,1),i=Hd(n,!0);return i!=null&&i!==n&&He(e,t,1,i),i}function gs(){return XT===void 0?2:4}function vs(e,t,n,i,r){const s=e.u,o=2&(e=0|s[Ht])?1:i;r=!!r;let a=0|(i=ep(s,e,t))[Ht];if(!(4&a)){4&a&&(i=Ln(i),a=_r(a,e),e=He(s,e,t,i));let l=0,c=0;for(;l<i.length;l++){const h=n(i[l]);h!=null&&(i[c++]=h)}c<l&&(i.length=c),a=np(a,e),n=-4097&(20|a),a=n&=-8193,en(i,a),2&a&&Object.freeze(i)}return o===1||o===4&&32&a?pr(a)||(r=a,a|=2,a!==r&&en(i,a),Object.freeze(i)):(o===2&&pr(a)&&(i=Ln(i),a=_r(a,e),a=Wr(a,e,r),en(i,a),e=He(s,e,t,i)),pr(a)||(t=a,a=Wr(a,e,r),a!==t&&en(i,a))),i}function ep(e,t,n,i){return e=wr(e,t,n,i),Array.isArray(e)?e:Vd}function np(e,t){return e===0&&(e=_r(e,t)),1|e}function pr(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function Rv(e){e=Ln(e);for(let t=0;t<e.length;t++){const n=e[t]=Ln(e[t]);Array.isArray(n[1])&&(n[1]=qo(n[1]))}return e}function Pf(e,t,n,i){let r=0|(e=e.u)[Ht];Kr(r),He(e,r,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Ko(e,t,n,i,r){Kr(t);var s=!(!(64&t)&&16384&t);const o=(r=ep(e,t,n,r))!==Vd;if(s||!o){let a=s=o?0|r[Ht]:0;(!o||2&a||pr(a)||4&a&&!(32&a))&&(r=Ln(r),a=_r(a,t),t=He(e,t,n,r)),a=-13&np(a,t),a=Wr(i?-17&a:16|a,t,!0),a!==s&&en(r,a)}return r}function vu(e,t){var n=_2;return rp(ip(e=e.u),e,0|e[Ht],n)===t?t:-1}function ip(e){if(Vc)return e[_a]??(e[_a]=new Map);if(_a in e)return e[_a];const t=new Map;return Object.defineProperty(e,_a,{value:t}),t}function Pv(e,t,n,i){const r=ip(e),s=rp(r,e,t,n);return s!==i&&(s&&(t=He(e,t,s)),r.set(n,i)),t}function rp(e,t,n,i){let r=e.get(i);if(r!=null)return r;r=0;for(let s=0;s<i.length;s++){const o=i[s];wr(t,n,o)!=null&&(r!==0&&(n=He(t,n,r)),r=o)}return e.set(i,r),r}function sp(e,t,n,i){let r,s=0|e[Ht];if((i=wr(e,s,n,i))!=null&&i.W===ol)return(t=jc(i))!==i&&He(e,s,n,t),t.u;if(Array.isArray(i)){const o=0|i[Ht];r=2&o?Hr($c(i,o,!1),t,!0):64&o?i:Hr(r,t,!0)}else r=Hr(void 0,t,!0);return r!==i&&He(e,s,n,r),r}function Lv(e,t,n,i){let r=0|(e=e.u)[Ht];return(t=Jd(i=wr(e,r,n,i),t,!1,r))!==i&&t!=null&&He(e,r,n,t),t}function ue(e,t,n,i=!1){if((t=Lv(e,t,n,i))==null)return t;if(!(2&(i=0|(e=e.u)[Ht]))){const r=jc(t);r!==t&&He(e,i,n,t=r)}return t}function Iv(e,t,n,i,r,s,o){e=e.u;var a=!!(2&t);const l=a?1:r;s=!!s,o&&(o=!a);var c=0|(r=ep(e,t,i))[Ht];if(!(a=!!(4&c))){var h=r,u=t;const f=!!(2&(c=np(c,t)));f&&(u|=2);let d=!f,g=!0,v=0,m=0;for(;v<h.length;v++){const p=Jd(h[v],n,!1,u);if(p instanceof n){if(!f){const S=!!(2&(0|p.u[Ht]));d&&(d=!S),g&&(g=S)}h[m++]=p}}m<v&&(h.length=m),c|=4,c=g?16|c:-17&c,en(h,c=d?8|c:-9&c),f&&Object.freeze(h)}if(o&&!(8&c||!r.length&&(l===1||l===4&&32&c))){for(pr(c)&&(r=Ln(r),c=_r(c,t),t=He(e,t,i,r)),n=r,o=c,h=0;h<n.length;h++)(c=n[h])!==(u=jc(c))&&(n[h]=u);o|=8,en(n,o=n.length?-17&o:16|o),c=o}return l===1||l===4&&32&c?pr(c)||(t=c,(c|=!r.length||16&c&&(!a||32&c)?2:2048)!==t&&en(r,c),Object.freeze(r)):(l===2&&pr(c)&&(en(r=Ln(r),c=Wr(c=_r(c,t),t,s)),t=He(e,t,i,r)),pr(c)||(i=c,(c=Wr(c,t,s))!==i&&en(r,c))),r}function Sr(e,t,n){const i=0|e.u[Ht];return Iv(e,i,t,n,gs(),!1,!(2&i))}function Wt(e,t,n,i){return i==null&&(i=void 0),Re(e,n,i)}function La(e,t,n,i){i==null&&(i=void 0);t:{let r=0|(e=e.u)[Ht];if(Kr(r),i==null){const s=ip(e);if(rp(s,e,r,n)!==t)break t;s.set(n,0)}else r=Pv(e,r,n,t);He(e,r,t,i)}}function _r(e,t){return-2049&(e=32|(2&t?2|e:-3&e))}function Wr(e,t,n){return 32&t&&n||(e&=-33),e}function Ec(e,t,n,i){const r=0|e.u[Ht];Kr(r),e=Iv(e,r,n,t,2,!0),i=i??new n,e.push(i),e[Ht]=2&(0|i.u[Ht])?-9&e[Ht]:-17&e[Ht]}function fi(e,t){return $o(Do(e,t))}function mi(e,t){return Io(Do(e,t))}function Ke(e,t){return oc(e,t)??0}function Ka(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);Re(e,t,n)}function ji(e,t,n){if(n!=null){if(typeof n!="number"||!Yc(n))throw Tf("int32");n|=0}Re(e,t,n)}function kt(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);Re(e,t,n)}function Tc(e,t,n){{const o=e.u;let a=0|o[Ht];if(Kr(a),n==null)He(o,a,t);else{var i=e=0|n[Ht],r=pr(e),s=r||Object.isFrozen(n);for(r||(e=0),s||(n=Ln(n),i=0,e=Wr(e=_r(e,a),a,!0),s=!1),e|=21,r=0;r<n.length;r++){const l=n[r],c=bv(l);Object.is(l,c)||(s&&(n=Ln(n),i=0,e=Wr(e=_r(e,a),a,!0),s=!1),n[r]=c)}e!==i&&(s&&(n=Ln(n),e=Wr(e=_r(e,a),a,!0)),en(n,e)),He(o,a,t,n)}}}function Kc(e,t,n){Kr(0|e.u[Ht]),vs(e,t,Io,2,!0).push(bv(n))}function Dv(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function op(){return Error("Failed to read varint, encoding is invalid.")}function Uv(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function ap(e){if(typeof e=="string")return{buffer:pv(e),N:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),N:!1};if(e.constructor===Uint8Array)return{buffer:e,N:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),N:!1};if(e.constructor===vr)return{buffer:kd(e)||new Uint8Array(0),N:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),N:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function lp(e,t){let n,i=0,r=0,s=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<s,s+=7;while(s<32&&128&n);for(s>32&&(r|=(127&n)>>4),s=3;s<32&&128&n;s+=7)n=o[a++],r|=(127&n)<<s;if(xs(e,a),n<128)return t(i>>>0,r>>>0);throw op()}function cp(e){let t=0,n=e.g;const i=n+10,r=e.h;for(;n<i;){const s=r[n++];if(t|=s,(128&s)==0)return xs(e,n),!!(127&t)}throw op()}function Xr(e){const t=e.h;let n=e.g,i=t[n++],r=127&i;if(128&i&&(i=t[n++],r|=(127&i)<<7,128&i&&(i=t[n++],r|=(127&i)<<14,128&i&&(i=t[n++],r|=(127&i)<<21,128&i&&(i=t[n++],r|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw op();return xs(e,n),r}function br(e){return Xr(e)>>>0}function Lf(e){var t=e.h;const n=e.g,i=t[n],r=t[n+1],s=t[n+2];return t=t[n+3],xs(e,e.g+4),(i<<0|r<<8|s<<16|t<<24)>>>0}function If(e){var t=Lf(e);e=2*(t>>31)+1;const n=t>>>23&255;return t&=8388607,n==255?t?NaN:e*(1/0):n==0?1401298464324817e-60*e*t:e*Math.pow(2,n-150)*(t+8388608)}function uA(e){return Xr(e)}function _u(e,t,{ba:n=!1}={}){e.ba=n,t&&(t=ap(t),e.h=t.buffer,e.m=t.N,e.j=0,e.l=e.h.length,e.g=e.j)}function xs(e,t){if(e.g=t,t>e.l)throw Uv(e.l,t)}function Nv(e,t){if(t<0)throw Error(`Tried to read a negative byte length: ${t}`);const n=e.g,i=n+t;if(i>e.l)throw Uv(t,e.l-n);return e.g=i,n}function Fv(e,t){if(t==0)return Ts();var n=Nv(e,t);return e.ba&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):JT?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Ts():new vr(n,Ro)}pi.prototype.toJSON=void 0,pi.prototype.Ia=xv;var j0=[];function Ov(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=br(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5))throw Dv(n,e.l);if(t<1)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function ac(e){switch(e.h){case 0:e.h!=0?ac(e):cp(e.g);break;case 1:xs(e=e.g,e.g+8);break;case 2:if(e.h!=2)ac(e);else{var t=br(e.g);xs(e=e.g,e.g+t)}break;case 5:xs(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!Ov(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}ac(e)}break;default:throw Dv(e.h,e.l)}}function al(e,t,n){const i=e.g.l,r=br(e.g),s=e.g.g+r;let o=s-i;if(o<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),o=s-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${r} bytes, instead read ${r-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=s,e.g.l=i,t}function hp(e){var t=br(e.g),n=Nv(e=e.g,t);if(e=e.h,DT){var i,r=e;(i=hu)||(i=hu=new TextDecoder("utf-8",{fatal:!0})),t=n+t,r=n===0&&t===r.length?r:r.subarray(n,t);try{var s=i.decode(r)}catch(a){if(jl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),jl=!0}catch{jl=!1}}throw!jl&&(hu=void 0),a}}else{t=(s=n)+t,n=[];let a,l=null;for(;s<t;){var o=e[s++];o<128?n.push(o):o<224?s>=t?as():(a=e[s++],o<194||(192&a)!=128?(s--,as()):n.push((31&o)<<6|63&a)):o<240?s>=t-1?as():(a=e[s++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[s++]))!=128?(s--,as()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?s>=t-2?as():(a=e[s++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[s++]))!=128||(192&(r=e[s++]))!=128?(s--,as()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&r,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):as(),n.length>=8192&&(l=I0(l,n),n.length=0)}s=I0(l,n)}return s}function Bv(e){const t=br(e.g);return Fv(e.g,t)}function Zc(e,t,n){var i=br(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Kl=[];function fA(e){return e}let mo;function Pi(e,t,n){t.g?t.m(e,t.g,t.h,n):t.m(e,t.h,n)}var Ot=class{constructor(e,t){this.u=Av(e,t)}toJSON(){const e=!mo;try{return e&&(mo=Tv),kv(this)}finally{e&&(mo=void 0)}}l(){var e=$A;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){const e=this.u;return new this.constructor($c(e,0|e[Ht],!1))}N(){return!!(2&(0|this.u[Ht]))}};function kv(e){var t=e.u;{t=(e=mo(t))!==t;let c=e.length;if(c){var n=e[c-1],i=Gd(n);i?c--:n=void 0;var r=e;if(i){t:{var s,o=n,a=!1;if(o)for(let h in o)isNaN(+h)?(s??(s={}))[h]=o[h]:(i=o[h],Array.isArray(i)&&(Mc(i)||k0(i)&&i.size===0)&&(i=null),i==null&&(a=!0),i!=null&&((s??(s={}))[h]=i));if(a||(s=o),s)for(let h in s){a=s;break t}a=null}o=a==null?n!=null:a!==n}for(;c>0&&((s=r[c-1])==null||Mc(s)||k0(s)&&s.size===0);c--)var l=!0;(r!==e||o||l)&&(t?(l||o||a)&&(r.length=c):r=Array.prototype.slice.call(r,0,c),a&&r.push(a)),l=r}else l=e}return l}function K0(e){return e?/^\d+$/.test(e)?(Xc(e),new Df(Te,Ye)):null:dA||(dA=new Df(0,0))}Ot.prototype.W=ol,Ot.prototype.toString=function(){try{return mo=fA,kv(this).toString()}finally{mo=void 0}};var Df=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let dA;function Z0(e){return e?/^-?\d+$/.test(e)?(Xc(e),new Uf(Te,Ye)):null:pA||(pA=new Uf(0,0))}var Uf=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let pA;function go(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Zo(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Jc(e,t){if(t>=0)Zo(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Za(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Uo(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function jn(e,t,n){Zo(e.g,8*t+n)}function up(e,t){return jn(e,t,2),t=e.g.end(),Uo(e,t),t.push(e.h),t}function fp(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Qc(e,t,n){jn(e,t,2),Zo(e.g,n.length),Uo(e,e.g.end()),Uo(e,n)}function Ac(e,t,n,i){n!=null&&(t=up(e,t),i(n,e),fp(e,t))}function Li(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var dp=Li(),zv=Li(),pp=Li(),mp=Li(),Vv=Li(),Gv=Li(),gp=Li(),Hv=Li(),Wv=Li(),Jo=class{constructor(e,t,n){this.g=e,this.h=t,e=dp,this.l=!!e&&n===e||!1}};function th(e,t){return new Jo(e,t,dp)}function Xv(e,t,n,i,r){Ac(e,n,jv(t,i),r)}const mA=th((function(e,t,n,i,r){return e.h===2&&(al(e,sp(t,i,n),r),!0)}),Xv),gA=th((function(e,t,n,i,r){return e.h===2&&(al(e,sp(t,i,n,!0),r),!0)}),Xv);var eh=Symbol(),vp=Symbol(),J0=Symbol(),Q0=Symbol();let Yv,qv;function Rs(e,t,n,i){var r=i[e];if(r)return r;(r={}).Pa=i,r.V=(function(u){switch(typeof u){case"boolean":return wv||(wv=[0,void 0,!0]);case"number":return u>0?void 0:u===0?cA||(cA=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var s=i[1];let o=1;s&&s.constructor===Object&&(r.ga=s,typeof(s=i[++o])=="function"&&(r.la=!0,Yv??(Yv=s),qv??(qv=i[o+1]),s=i[o+=2]));const a={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)a[s[l]]=s;s=i[++o]}for(l=1;s!==void 0;){let u;typeof s=="number"&&(l+=s,s=i[++o]);var c=void 0;if(s instanceof Jo?u=s:(u=mA,o--),u?.l){s=i[++o],c=i;var h=o;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=i[++o])=="number"&&s<0&&(h-=s,s=i[++o]);l<h;l++){const f=a[l];c?n(r,l,u,c,f):t(r,l,u,f)}}return i[e]=r}function $v(e){return Array.isArray(e)?e[0]instanceof Jo?e:[gA,e]:[e,void 0]}function jv(e,t){return e instanceof Ot?e.u:Array.isArray(e)?Hr(e,t,!1):void 0}function _p(e,t,n,i){const r=n.g;e[t]=i?(s,o,a)=>r(s,o,a,i):r}function xp(e,t,n,i,r){const s=n.g;let o,a;e[t]=(l,c,h)=>s(l,c,h,a||(a=Rs(vp,_p,xp,i).V),o||(o=yp(i)),r)}function yp(e){let t=e[J0];if(t!=null)return t;const n=Rs(vp,_p,xp,e);return t=n.la?(i,r)=>Yv(i,r,n):(i,r)=>{const s=0|i[Ht];for(;Ov(r)&&r.h!=4;){var o=r.m,a=n[o];if(a==null){var l=n.ga;l&&(l=l[o])&&(l=vA(l))!=null&&(a=n[o]=l)}a!=null&&a(r,i,o)||(o=(a=r).l,ac(a),a.fa?a=void 0:(l=a.g.g-o,a.g.g=o,a=Fv(a.g,l)),o=i,a&&((l=o[Po])?l.push(a):o[Po]=[a]))}return 16384&s&&qo(i),!0},e[J0]=t}function vA(e){const t=(e=$v(e))[0].g;if(e=e[1]){const n=yp(e),i=Rs(vp,_p,xp,e).V;return(r,s,o)=>t(r,s,o,i,n)}return t}function nh(e,t,n){e[t]=n.h}function ih(e,t,n,i){let r,s;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,s||(s=Rs(eh,nh,ih,i).V),r||(r=Kv(i)))}function Kv(e){let t=e[Q0];if(!t){const n=Rs(eh,nh,ih,e);t=(i,r)=>Zv(i,r,n),e[Q0]=t}return t}function Zv(e,t,n){for(var i=0|e[Ht],r=512&i?0:-1,s=e.length,o=512&i?1:0,a=s+(256&i?-1:0);o<a;o++){const l=e[o];if(l==null)continue;const c=o-r,h=tg(n,c);h&&h(t,l,c)}if(256&i){i=e[s-1];for(const l in i)r=+l,Number.isNaN(r)||(s=i[r])!=null&&(a=tg(n,r))&&a(t,s,r)}if(e=Wd(e))for(Uo(t,t.g.end()),n=0;n<e.length;n++)Uo(t,kd(e[n])||new Uint8Array(0))}function tg(e,t){var n=e[t];if(n)return n;if((n=e.ga)&&(n=n[t])){var i=(n=$v(n))[0].h;if(n=n[1]){const r=Kv(n),s=Rs(eh,nh,ih,n).V;n=e.la?qv(s,r):(o,a,l)=>i(o,a,l,s,r)}else n=i;return e[t]=n}}function Qo(e,t){if(Array.isArray(t)){var n=0|t[Ht];if(4&n)return t;for(var i=0,r=0;i<t.length;i++){const s=e(t[i]);s!=null&&(t[r++]=s)}return r<i&&(t.length=r),en(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}function En(e,t,n){return new Jo(e,t,n)}function ta(e,t,n){return new Jo(e,t,n)}function Tn(e,t,n){He(e,0|e[Ht],t,n)}var _A=th((function(e,t,n,i,r){return e.h===2&&(e=al(e,Hr([void 0,void 0],i,!0),r),Kr(i=0|t[Ht]),(r=wr(t,i,n))instanceof pi?(2&r.L)!=0?((r=r.X()).push(e),He(t,i,n,r)):r.Na(e):Array.isArray(r)?(2&(0|r[Ht])&&He(t,i,n,r=Rv(r)),r.push(e)):He(t,i,n,[e]),!0)}),(function(e,t,n,i,r){if(t instanceof pi)t.forEach(((s,o)=>{Ac(e,n,Hr([o,s],i,!1),r)}));else if(Array.isArray(t))for(let s=0;s<t.length;s++){const o=t[s];Array.isArray(o)&&Ac(e,n,Hr(o,i,!1),r)}}));function Jv(e,t,n){if(t=(function(i){if(i==null)return i;const r=typeof i;if(r==="bigint")return String(jd(64,i));if(qc(i)){if(r==="string")return Zd(i);if(r==="number")return Kd(i)}})(t),t!=null&&(typeof t=="string"&&Z0(t),t!=null))switch(jn(e,n,0),typeof t){case"number":e=e.g,Lo(t),go(e,Te,Ye);break;case"bigint":n=BigInt.asUintN(64,t),n=new Uf(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),go(e.g,n.h,n.g);break;default:n=Z0(t),go(e.g,n.h,n.g)}}function Qv(e,t,n){(t=$o(t))!=null&&t!=null&&(jn(e,n,0),Jc(e.g,t))}function t2(e,t,n){(t=Mv(t))!=null&&(jn(e,n,0),e.g.g.push(t?1:0))}function e2(e,t,n){(t=Io(t))!=null&&Qc(e,n,cv(t))}function n2(e,t,n,i,r){Ac(e,n,jv(t,i),r)}function i2(e,t,n){(t=t==null||typeof t=="string"||rl(t)||t instanceof vr?t:void 0)!=null&&Qc(e,n,ap(t).buffer)}function r2(e,t,n){return(e.h===5||e.h===2)&&(t=Ko(t,0|t[Ht],n,!1,!1),e.h==2?Zc(e,If,t):t.push(If(e.g)),!0)}var lr=En((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=Lf(i);const r=Lf(i);i=2*(r>>31)+1;const s=r>>>20&2047;return e=4294967296*(1048575&r)+e,Tn(t,n,s==2047?e?NaN:i*(1/0):s==0?5e-324*i*e:i*Math.pow(2,s-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=Zr(t))!=null&&(jn(e,n,1),e=e.g,(n=yv||(yv=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),Te=n.getUint32(0,!0),Ye=n.getUint32(4,!0),Za(e,Te),Za(e,Ye))}),Li()),nn=En((function(e,t,n){return e.h===5&&(Tn(t,n,If(e.g)),!0)}),(function(e,t,n){(t=Zr(t))!=null&&(jn(e,n,5),e=e.g,Xd(t),Za(e,Te))}),gp),xA=ta(r2,(function(e,t,n){if((t=Qo(Zr,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(jn(i,r,5),i=i.g,Xd(s),Za(i,Te))}}),gp),Mp=ta(r2,(function(e,t,n){if((t=Qo(Zr,t))!=null&&t.length){jn(e,n,2),Zo(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Xd(t[i]),Za(n,Te)}}),gp),Yr=En((function(e,t,n){return e.h===0&&(Tn(t,n,lp(e.g,qd)),!0)}),Jv,Gv),xu=En((function(e,t,n){return e.h===0&&(Tn(t,n,(e=lp(e.g,qd))===0?void 0:e),!0)}),Jv,Gv),yA=En((function(e,t,n){return e.h===0&&(Tn(t,n,lp(e.g,Yd)),!0)}),(function(e,t,n){if((t=eA(t))!=null&&(typeof t=="string"&&K0(t),t!=null))switch(jn(e,n,0),typeof t){case"number":e=e.g,Lo(t),go(e,Te,Ye);break;case"bigint":n=BigInt.asUintN(64,t),n=new Df(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),go(e.g,n.h,n.g);break;default:n=K0(t),go(e.g,n.h,n.g)}}),Li()),$e=En((function(e,t,n){return e.h===0&&(Tn(t,n,Xr(e.g)),!0)}),Qv,mp),rh=ta((function(e,t,n){return(e.h===0||e.h===2)&&(t=Ko(t,0|t[Ht],n,!1,!1),e.h==2?Zc(e,Xr,t):t.push(Xr(e.g)),!0)}),(function(e,t,n){if((t=Qo($o,t))!=null&&t.length){n=up(e,n);for(let i=0;i<t.length;i++)Jc(e.g,t[i]);fp(e,n)}}),mp),lo=En((function(e,t,n){return e.h===0&&(Tn(t,n,(e=Xr(e.g))===0?void 0:e),!0)}),Qv,mp),Ne=En((function(e,t,n){return e.h===0&&(Tn(t,n,cp(e.g)),!0)}),t2,zv),vo=En((function(e,t,n){return e.h===0&&(Tn(t,n,(e=cp(e.g))===!1?void 0:e),!0)}),t2,zv),mn=ta((function(e,t,n){return e.h===2&&(e=hp(e),Ko(t,0|t[Ht],n,!1).push(e),!0)}),(function(e,t,n){if((t=Qo(Io,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&Qc(i,r,cv(s))}}),pp),Br=En((function(e,t,n){return e.h===2&&(Tn(t,n,(e=hp(e))===""?void 0:e),!0)}),e2,pp),_e=En((function(e,t,n){return e.h===2&&(Tn(t,n,hp(e)),!0)}),e2,pp),sn=(function(e,t,n=dp){return new Jo(e,t,n)})((function(e,t,n,i,r){return e.h===2&&(i=Hr(void 0,i,!0),Ko(t,0|t[Ht],n,!0).push(i),al(e,i,r),!0)}),(function(e,t,n,i,r){if(Array.isArray(t))for(let s=0;s<t.length;s++)n2(e,t[s],n,i,r)})),Se=th((function(e,t,n,i,r,s){return e.h===2&&(Pv(t,0|t[Ht],s,n),al(e,t=sp(t,i,n),r),!0)}),n2),s2=En((function(e,t,n){return e.h===2&&(Tn(t,n,Bv(e)),!0)}),i2,Hv),MA=ta((function(e,t,n){return(e.h===0||e.h===2)&&(t=Ko(t,0|t[Ht],n,!1,!1),e.h==2?Zc(e,br,t):t.push(br(e.g)),!0)}),(function(e,t,n){if((t=Qo(Sv,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(jn(i,r,0),Zo(i.g,s))}}),Vv),SA=En((function(e,t,n){return e.h===0&&(Tn(t,n,(e=br(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=Sv(t))!=null&&t!=null&&(jn(e,n,0),Zo(e.g,t))}),Vv),gi=En((function(e,t,n){return e.h===0&&(Tn(t,n,Xr(e.g)),!0)}),(function(e,t,n){(t=$o(t))!=null&&(t=parseInt(t,10),jn(e,n,0),Jc(e.g,t))}),Wv);class bA{constructor(t,n){this.h=t,this.g=n,this.l=ue,this.m=Wt,this.defaultValue=void 0}}function Ii(e,t){return new bA(e,t)}function Jr(e,t){return(n,i)=>{if(Kl.length){const s=Kl.pop();s.o(i),_u(s.g,n,i),n=s}else n=new class{constructor(s,o){if(j0.length){const a=j0.pop();_u(a,s,o),s=a}else s=new class{constructor(a,l){this.h=null,this.m=!1,this.g=this.l=this.j=0,_u(this,a,l)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ba=!1}}(s,o);this.g=s,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({fa:s=!1}={}){this.fa=s}}(n,i);try{const s=new e,o=s.u;yp(t)(o,n);var r=s}finally{n.g.clear(),n.m=-1,n.h=-1,Kl.length<100&&Kl.push(n)}return r}}function sh(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};Zv(this.u,t,Rs(eh,nh,ih,e)),Uo(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,r=i.length;let s=0;for(let o=0;o<r;o++){const a=i[o];n.set(a,s),s+=a.length}return t.l=[n],n}}var eg=class extends Ot{constructor(e){super(e)}},ng=[0,Br,En((function(e,t,n){return e.h===2&&(Tn(t,n,(e=Bv(e))===Ts()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Ot){const i=t.Ra;return void(i&&(t=i(t),t!=null&&Qc(e,n,ap(t).buffer)))}if(Array.isArray(t))return}i2(e,t,n)}),Hv)];let yu,ig=globalThis.trustedTypes;function rg(e){yu===void 0&&(yu=(function(){let n=null;if(!ig)return n;try{const i=r=>r;n=ig.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})());var t=yu;return new class{constructor(n){this.g=n}toString(){return this.g+""}}(t?t.createScriptURL(e):e)}function wA(e,...t){if(t.length===0)return rg(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return rg(n)}var o2=[0,$e,gi,Ne,-1,rh,gi,-1],EA=class extends Ot{constructor(e){super(e)}},a2=[0,Ne,_e,Ne,gi,-1,ta((function(e,t,n){return(e.h===0||e.h===2)&&(t=Ko(t,0|t[Ht],n,!1,!1),e.h==2?Zc(e,uA,t):t.push(Xr(e.g)),!0)}),(function(e,t,n){if((t=Qo($o,t))!=null&&t.length){n=up(e,n);for(let i=0;i<t.length;i++)Jc(e.g,t[i]);fp(e,n)}}),Wv),_e,-1,[0,Ne,-1],gi,Ne,-1],l2=[0,_e,-2],sg=class extends Ot{constructor(e){super(e)}},c2=[0],h2=[0,$e,Ne,1,Ne,-3],$n=class extends Ot{constructor(e){super(e,2)}},rn={};rn[336783863]=[0,_e,Ne,-1,$e,[0,[1,2,3,4,5,6,7,8],Se,c2,Se,a2,Se,l2,Se,h2,Se,o2,Se,[0,_e,-2],Se,[0,_e,gi],Se,[0,gi,_e]],[0,_e],Ne,[0,[1,3],[2,4],Se,[0,rh],-1,Se,[0,mn],-1,sn,[0,_e,-1]],_e];var og=[0,xu,-1,vo,-3,xu,rh,Br,lo,xu,-1,vo,lo,vo,-2,Br];function Kn(e,t){Pf(e,2,jo(t),"")}function Pe(e,t){Kc(e,3,t)}function ce(e,t){Kc(e,4,t)}var wn=class extends Ot{constructor(e){super(e,500)}o(e){return Wt(this,0,7,e)}},Ia=[-1,{}],ag=[0,_e,1,Ia],lg=[0,_e,mn,Ia];function Zn(e,t){Ec(e,1,wn,t)}function De(e,t){Kc(e,10,t)}function pe(e,t){Kc(e,15,t)}var Nn=class extends Ot{constructor(e){super(e,500)}o(e){return Wt(this,0,1001,e)}},u2=[-500,sn,[-500,Br,-1,mn,-3,[-2,rn,Ne],sn,ng,lo,-1,ag,lg,sn,[0,Br,vo],Br,og,lo,mn,987,mn],4,sn,[-500,_e,-1,[-1,{}],998,_e],sn,[-500,_e,mn,-1,[-2,{},Ne],997,mn,-1],lo,sn,[-500,_e,mn,Ia,998,mn],mn,lo,ag,lg,sn,[0,Br,-1,Ia],mn,-2,og,Br,-1,vo,[0,vo,SA],978,Ia,sn,ng];Nn.prototype.g=sh(u2);var TA=Jr(Nn,u2),AA=class extends Ot{constructor(e){super(e)}},f2=class extends Ot{constructor(e){super(e)}g(){return Sr(this,AA,1)}},d2=[0,sn,[0,$e,nn,_e,-1]],oh=Jr(f2,d2),CA=class extends Ot{constructor(e){super(e)}},RA=class extends Ot{constructor(e){super(e)}},Mu=class extends Ot{constructor(e){super(e)}h(){return ue(this,CA,2)}g(){return Sr(this,RA,5)}},p2=Jr(class extends Ot{constructor(e){super(e)}},[0,mn,rh,Mp,[0,gi,[0,$e,-3],[0,nn,-3],[0,$e,-1,[0,sn,[0,$e,-2]]],sn,[0,nn,-1,_e,nn]],_e,-1,Yr,sn,[0,$e,nn],mn,Yr]),m2=class extends Ot{constructor(e){super(e)}},_o=Jr(class extends Ot{constructor(e){super(e)}},[0,sn,[0,nn,-4]]),g2=class extends Ot{constructor(e){super(e)}},ll=Jr(class extends Ot{constructor(e){super(e)}},[0,sn,[0,nn,-4]]),PA=class extends Ot{constructor(e){super(e)}},LA=[0,$e,-1,Mp,gi],v2=class extends Ot{constructor(e){super(e)}};v2.prototype.g=sh([0,nn,-4,Yr]);var IA=class extends Ot{constructor(e){super(e)}},DA=Jr(class extends Ot{constructor(e){super(e)}},[0,sn,[0,1,$e,_e,d2],Yr]),cg=class extends Ot{constructor(e){super(e)}},UA=class extends Ot{constructor(e){super(e)}oa(){const e=Cv(this);return e??Ts()}},NA=class extends Ot{constructor(e){super(e)}},_2=[1,2],FA=Jr(class extends Ot{constructor(e){super(e)}},[0,sn,[0,_2,Se,[0,Mp],Se,[0,s2],$e,_e],Yr]),Sp=class extends Ot{constructor(e){super(e)}},x2=[0,_e,$e,nn,mn,-1],hg=class extends Ot{constructor(e){super(e)}},OA=[0,Ne,-1],ug=class extends Ot{constructor(e){super(e)}},lc=[1,2,3,4,5],Cc=class extends Ot{constructor(e){super(e)}g(){return Cv(this)!=null}h(){return mi(this,2)!=null}},Oe=class extends Ot{constructor(e){super(e)}g(){return Mv(Do(this,2))??!1}},y2=[0,s2,_e,[0,$e,Yr,-1],[0,yA,Yr]],Je=[0,y2,Ne,[0,lc,Se,h2,Se,a2,Se,o2,Se,c2,Se,l2],gi],ah=class extends Ot{constructor(e){super(e)}},bp=[0,Je,nn,-1,$e],BA=Ii(502141897,ah);rn[502141897]=bp;var kA=Jr(class extends Ot{constructor(e){super(e)}},[0,[0,gi,-1,xA,MA],LA]),M2=class extends Ot{constructor(e){super(e)}},S2=class extends Ot{constructor(e){super(e)}},wp=[0,Je,nn,[0,Je],Ne],b2=[0,Je,bp,wp,nn,[0,[0,y2]]],zA=Ii(508968150,S2);rn[508968150]=b2,rn[508968149]=wp;var w2=class extends Ot{constructor(e){super(e)}},VA=Ii(513916220,w2);rn[513916220]=[0,Je,b2,$e];var eo=class extends Ot{constructor(e){super(e)}h(){return ue(this,Sp,2)}g(){Re(this,2)}},E2=[0,Je,x2];rn[478825465]=E2;var GA=class extends Ot{constructor(e){super(e)}},T2=class extends Ot{constructor(e){super(e)}},Ep=class extends Ot{constructor(e){super(e)}},Tp=class extends Ot{constructor(e){super(e)}},A2=class extends Ot{constructor(e){super(e)}},fg=[0,Je,[0,Je],E2,-1],C2=[0,Je,nn,$e],Ap=[0,Je,nn],R2=[0,Je,C2,Ap,nn],HA=Ii(479097054,A2);rn[479097054]=[0,Je,R2,fg],rn[463370452]=fg,rn[464864288]=C2;var WA=Ii(462713202,Tp);rn[462713202]=R2,rn[474472470]=Ap;var XA=class extends Ot{constructor(e){super(e)}},P2=class extends Ot{constructor(e){super(e)}},L2=class extends Ot{constructor(e){super(e)}},I2=class extends Ot{constructor(e){super(e)}},Cp=[0,Je,nn,-1,$e],Nf=[0,Je,nn,Ne];I2.prototype.g=sh([0,Je,Ap,[0,Je],bp,wp,Cp,Nf]);var D2=class extends Ot{constructor(e){super(e)}},YA=Ii(456383383,D2);rn[456383383]=[0,Je,x2];var U2=class extends Ot{constructor(e){super(e)}},qA=Ii(476348187,U2);rn[476348187]=[0,Je,OA];var N2=class extends Ot{constructor(e){super(e)}},dg=class extends Ot{constructor(e){super(e)}},F2=[0,gi,-1],$A=Ii(458105876,class extends Ot{constructor(e){super(e)}g(){var e=this.u;const t=0|e[Ht],n=2&t;return e=(function(i,r,s){var o=dg;const a=2&r;let l=!1;if(s==null){if(a)return $0();s=[]}else if(s.constructor===pi){if((2&s.L)==0||a)return s;s=s.X()}else Array.isArray(s)?l=!!(2&(0|s[Ht])):s=[];if(a){if(!s.length)return $0();l||(l=!0,qo(s))}else l&&(l=!1,s=Rv(s));return l||(64&(0|s[Ht])?s[Ht]&=-33:32&r&&Gc(s,32)),He(i,r,2,o=new pi(s,o,nA,void 0)),o})(e,t,wr(e,t,2)),!n&&dg&&(e.ra=!0),e}});rn[458105876]=[0,F2,_A,[!0,Yr,[0,_e,-1,mn]]];var Rp=class extends Ot{constructor(e){super(e)}},O2=Ii(458105758,Rp);rn[458105758]=[0,Je,_e,F2];var B2=class extends Ot{constructor(e){super(e)}},jA=Ii(443442058,B2);rn[443442058]=[0,Je,_e,$e,nn,mn,-1,Ne,nn],rn[514774813]=Cp;var k2=class extends Ot{constructor(e){super(e)}},KA=Ii(516587230,k2);function Ff(e,t){return t=t?t.clone():new Sp,e.displayNamesLocale!==void 0?Re(t,1,jo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Re(t,1),e.maxResults!==void 0?ji(t,2,e.maxResults):"maxResults"in e&&Re(t,2),e.scoreThreshold!==void 0?kt(t,3,e.scoreThreshold):"scoreThreshold"in e&&Re(t,3),e.categoryAllowlist!==void 0?Tc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Re(t,4),e.categoryDenylist!==void 0?Tc(t,5,e.categoryDenylist):"categoryDenylist"in e&&Re(t,5),t}function Pp(e,t=-1,n=""){return{categories:e.map((i=>({index:fi(i,1)??0??-1,score:Ke(i,2)??0,categoryName:mi(i,3)??""??"",displayName:mi(i,4)??""??""}))),headIndex:t,headName:n}}function z2(e){var t=vs(e,3,Zr,gs()),n=vs(e,2,$o,gs()),i=vs(e,1,Io,gs()),r=vs(e,9,Io,gs());const s={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)s.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:r[o]??""});if((t=ue(e,Mu,4)?.h())&&(s.boundingBox={originX:fi(t,1)??0,originY:fi(t,2)??0,width:fi(t,3)??0,height:fi(t,4)??0,angle:0}),ue(e,Mu,4)?.g().length)for(const o of ue(e,Mu,4).g())s.keypoints.push({x:oc(o,1)??0,y:oc(o,2)??0,score:oc(o,4)??0,label:mi(o,3)??""});return s}function lh(e){const t=[];for(const n of Sr(e,g2,1))t.push({x:Ke(n,1)??0,y:Ke(n,2)??0,z:Ke(n,3)??0,visibility:Ke(n,4)??0});return t}function Da(e){const t=[];for(const n of Sr(e,m2,1))t.push({x:Ke(n,1)??0,y:Ke(n,2)??0,z:Ke(n,3)??0,visibility:Ke(n,4)??0});return t}function pg(e){return Array.from(e,(t=>t>127?t-256:t))}function mg(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,r=0;for(let s=0;s<e.length;s++)n+=e[s]*t[s],i+=e[s]*e[s],r+=t[s]*t[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}let Zl;rn[516587230]=[0,Je,Cp,Nf,nn],rn[518928384]=Nf;const ZA=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function V2(){if(Zl===void 0)try{await WebAssembly.instantiate(ZA),Zl=!0}catch{Zl=!1}return Zl}async function xa(e,t=wA``){const n=await V2()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var hs=class{};function G2(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function gg(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(r=>{i(r)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function H2(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Vt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function vg(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,r]=H2(t);return!e.l||i===e.i.canvas.width&&r===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=r),[i,r]}function _g(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let r=0;r<t.length;r++)i[r]=e.i.stringToNewUTF8(t[r]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const r of i)e.i._free(r);e.i._free(t)}function Fi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Ir(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(r,s,o)=>{s?(n(i,o),i=[]):i.push(r)}}hs.forVisionTasks=function(e){return xa("vision",e)},hs.forTextTasks=function(e){return xa("text",e)},hs.forGenAiExperimentalTasks=function(e){return xa("genai_experimental",e)},hs.forGenAiTasks=function(e){return xa("genai",e)},hs.forAudioTasks=function(e){return xa("audio",e)},hs.isSimdSupported=function(){return V2()};async function JA(e,t,n,i){return e=await(async(r,s,o,a,l)=>{if(s&&await gg(s),!self.ModuleFactory||o&&(await gg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((s=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new r(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r}),await e.o(i),e}function Su(e,t){const n=ue(e.baseOptions,Cc,1)||new Cc;typeof t=="string"?(Re(n,2,jo(t)),Re(n,1)):t instanceof Uint8Array&&(Re(n,1,Hd(t,!1)),Re(n,2)),Wt(e.baseOptions,0,1,n)}function xg(e){try{const t=e.G.length;if(t===1)throw Error(e.G[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.G.map((n=>n.message)).join(", "))}finally{e.G=[]}}function Rt(e,t){e.B=Math.max(e.B,t)}function ch(e,t){e.A=new wn,Kn(e.A,"PassThroughCalculator"),Pe(e.A,"free_memory"),ce(e.A,"free_memory_unused_out"),De(t,"free_memory"),Zn(t,e.A)}function No(e,t){Pe(e.A,t),ce(e.A,t+"_unused_out")}function hh(e){e.g.addBoolToStream(!0,"free_memory",e.B)}var cc=class{constructor(e){this.g=e,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){const n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ue(this.baseOptions,Cc,1)?.g()||ue(this.baseOptions,Cc,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,r){let s=ue(i.baseOptions,ug,3);if(!s){var o=s=new ug,a=new sg;La(o,4,lc,a)}"delegate"in r&&(r.delegate==="GPU"?(r=s,o=new EA,La(r,2,lc,o)):(r=s,o=new sg,La(r,4,lc,o))),Wt(i.baseOptions,0,3,s)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Su(this,"/model.dat"),this.m(),this.I()}));if(n.modelAssetBuffer instanceof Uint8Array)Su(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){const r=[];for(var s=0;;){const{done:o,value:a}=await i.read();if(o)break;r.push(a),s+=a.length}if(r.length===0)return new Uint8Array(0);if(r.length===1)return r[0];i=new Uint8Array(s),s=0;for(const o of r)i.set(o,s),s+=o.length;return i})(n.modelAssetBuffer).then((i=>{Su(this,i),this.m(),this.I()}))}return this.m(),this.I(),Promise.resolve()}I(){}da(){let e;if(this.g.da((t=>{e=TA(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.G.push(Error(i))})),this.g.La(),this.g.setGraph(e,t),this.A=void 0,xg(this)}finishProcessing(){this.g.finishProcessing(),xg(this)}close(){this.A=void 0,this.g.closeGraph()}};function xr(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}cc.prototype.close=cc.prototype.close,(function(e,t){e=e.split(".");var n,i=Es;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",cc);class QA{constructor(t,n,i,r){this.g=t,this.h=n,this.m=i,this.l=r}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function yg(e,t,n){const i=e.g;if(n=xr(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Mg(e,t){const n=e.g,i=xr(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const r=xr(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const s=xr(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.I),n.vertexAttribPointer(e.I,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new QA(n,i,r,s)}function Lp(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Ip(e,t,n,i){return Lp(e,t),e.h||(e.m(),e.C()),n?(e.s||(e.s=Mg(e,!0)),n=e.s):(e.v||(e.v=Mg(e,!1)),n=e.v),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function uh(e,t,n){return Lp(e,t),e=xr(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function fh(e,t,n){Lp(e,t),e.A||(e.A=xr(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Dp(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Up=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=xr(e.createProgram(),"Failed to create WebGL program"),this.aa=yg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.Z=yg(this,this.G(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.I=e.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.aa),e.deleteShader(this.Z)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}};function cr(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Of(e){var t=cr(e,1);if(!t){if(t=cr(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=Fo(e);var n=Np(e);if(fh(n,i,W2(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<t.length;++r,s+=4)t[r]=n[s]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function W2(e){let t=cr(e,2);if(!t){const n=Fo(e);t=Y2(e);const i=Of(e),r=X2(e);n.texImage2D(n.TEXTURE_2D,0,r,e.width,e.height,0,n.RED,n.FLOAT,i),Bf(e)}return t}function Fo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=xr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function X2(e){if(e=Fo(e),!Jl)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Jl=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Jl=e.R16F}return Jl}function Np(e){return e.l||(e.l=new Up),e.l}function Y2(e){const t=Fo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=cr(e,2);return n||(n=uh(Np(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Bf(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Jl,cn=class{constructor(e,t,n,i,r,s,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=r,this.width=s,this.height=o,this.j&&--Sg===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!cr(this,0)}ja(){return!!cr(this,1)}P(){return!!cr(this,2)}ia(){return(t=cr(e=this,0))||(t=Of(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ha(){return Of(this)}M(){return W2(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Fo(this),r=Np(this);i.activeTexture(i.TEXTURE1),n=uh(r,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const s=X2(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),fh(r,i,n),Ip(r,i,!1,(()=>{Y2(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Bf(this)})),Dp(r),Bf(this)}}e.push(n)}return new cn(e,this.m,this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Fo(this).deleteTexture(cr(this,2)),Sg=-1}};cn.prototype.close=cn.prototype.close,cn.prototype.clone=cn.prototype.clone,cn.prototype.getAsWebGLTexture=cn.prototype.M,cn.prototype.getAsFloat32Array=cn.prototype.ha,cn.prototype.getAsUint8Array=cn.prototype.ia,cn.prototype.hasWebGLTexture=cn.prototype.P,cn.prototype.hasFloat32Array=cn.prototype.ja,cn.prototype.hasUint8Array=cn.prototype.Fa;var Sg=250;function zi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function q2(e){var t=zi(e,0);if(!t){t=Oo(e);const n=dh(e),i=new Uint8Array(e.width*e.height*4);fh(n,t,hc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Dp(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function hc(e){let t=zi(e,2);if(!t){const n=Oo(e);t=uc(e);const i=zi(e,1)||q2(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Ta(e)}return t}function Oo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=xr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function dh(e){return e.l||(e.l=new Up),e.l}function uc(e){const t=Oo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=zi(e,2);return n||(n=uh(dh(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Ta(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function bg(e){const t=Oo(e);return Ip(dh(e),t,!0,(()=>(function(n,i){const r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();const s=r.width,o=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}var hn=class{constructor(e,t,n,i,r,s,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=r,this.width=s,this.height=o,(this.j||this.m)&&--wg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!zi(this,0)}ka(){return!!zi(this,1)}P(){return!!zi(this,2)}Ca(){return q2(this)}Ba(){var e=zi(this,1);return e||(hc(this),uc(this),e=bg(this),Ta(this),this.g.push(e),this.j=!0),e}M(){return hc(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){const i=Oo(this),r=dh(this);i.activeTexture(i.TEXTURE1),n=uh(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),fh(r,i,n),Ip(r,i,!1,(()=>{uc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ta(this)})),Dp(r),Ta(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);hc(this),uc(this),n=bg(this),Ta(this)}e.push(n)}return new hn(e,this.ka(),this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&zi(this,1).close(),this.m&&Oo(this).deleteTexture(zi(this,2)),wg=-1}};hn.prototype.close=hn.prototype.close,hn.prototype.clone=hn.prototype.clone,hn.prototype.getAsWebGLTexture=hn.prototype.M,hn.prototype.getAsImageBitmap=hn.prototype.Ba,hn.prototype.getAsImageData=hn.prototype.Ca,hn.prototype.hasWebGLTexture=hn.prototype.P,hn.prototype.hasImageBitmap=hn.prototype.ka,hn.prototype.hasImageData=hn.prototype.Ea;var wg=250;function Di(...e){return e.map((([t,n])=>({start:t,end:n})))}const t4=(function(e){return class extends e{La(){this.i._registerModelResourcesGraphService()}}})((Eg=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:G2()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,r){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Vt(this,i||"input_audio",(s=>{Vt(this,r=r||"audio_header",(o=>{this.i._configureAudio(s,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}da(e){Fi(this,"__graph_config__",(t=>{e(t)})),Vt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,r){const s=4*e.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(e,this.g/4),Vt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,r)}))}addGpuBufferToStream(e,t,n){Vt(this,t,(i=>{const[r,s]=vg(this,e,i);this.i._addBoundTextureToStream(i,r,s,n)}))}addBoolToStream(e,t,n){Vt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Vt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Vt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Vt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Vt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Vt(this,t,(i=>{Vt(this,e,(r=>{this.i._addStringToInputStream(r,i,n)}))}))}addStringRecordToStream(e,t,n){Vt(this,t,(i=>{_g(this,Object.keys(e),(r=>{_g(this,Object.values(e),(s=>{this.i._addFlatHashMapToInputStream(r,s,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Vt(this,n,(r=>{Vt(this,t,(s=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,s,r,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Vt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Vt(this,t,(i=>{const r=this.i._allocateBoolVector(e.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(r,s);this.i._addBoolVectorToInputStream(r,i,n)}))}addDoubleVectorToStream(e,t,n){Vt(this,t,(i=>{const r=this.i._allocateDoubleVector(e.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(r,s);this.i._addDoubleVectorToInputStream(r,i,n)}))}addFloatVectorToStream(e,t,n){Vt(this,t,(i=>{const r=this.i._allocateFloatVector(e.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(r,s);this.i._addFloatVectorToInputStream(r,i,n)}))}addIntVectorToStream(e,t,n){Vt(this,t,(i=>{const r=this.i._allocateIntVector(e.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(r,s);this.i._addIntVectorToInputStream(r,i,n)}))}addUintVectorToStream(e,t,n){Vt(this,t,(i=>{const r=this.i._allocateUintVector(e.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(r,s);this.i._addUintVectorToInputStream(r,i,n)}))}addStringVectorToStream(e,t,n){Vt(this,t,(i=>{const r=this.i._allocateStringVector(e.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Vt(this,s,(o=>{this.i._addStringVectorEntry(r,o)}));this.i._addStringVectorToInputStream(r,i,n)}))}addBoolToInputSidePacket(e,t){Vt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Vt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Vt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Vt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Vt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Vt(this,t,(n=>{Vt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Vt(this,n,(i=>{Vt(this,t,(r=>{const s=this.i._malloc(e.length);this.i.HEAPU8.set(e,s),this.i._addProtoToInputSidePacket(s,e.length,r,i),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(e,t){Vt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(i,r);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Vt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(i,r);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Vt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(i,r);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Vt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(i,r);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Vt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(i,r);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Vt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Vt(this,r,(s=>{this.i._addStringVectorEntry(i,s)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Fi(this,e,t),Vt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Ir(this,e,t),Vt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Fi(this,e,t),Vt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Ir(this,e,t),Vt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Fi(this,e,t),Vt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Ir(this,e,t),Vt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Fi(this,e,t),Vt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Ir(this,e,t),Vt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Fi(this,e,t),Vt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Ir(this,e,t),Vt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Fi(this,e,t),Vt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Ir(this,e,t),Vt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Fi(this,e,t),Vt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Ir(this,e,t),Vt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Fi(this,e,((i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,r)})),Vt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Eg{get ea(){return this.i}qa(e,t,n){Vt(this,t,(i=>{const[r,s]=vg(this,e,i);this.ea._addBoundTextureAsImageToStream(i,r,s,n)}))}U(e,t){Fi(this,e,t),Vt(this,e,(n=>{this.ea._attachImageListener(n)}))}ca(e,t){Ir(this,e,t),Vt(this,e,(n=>{this.ea._attachImageVectorListener(n)}))}}));var Eg,vi=class extends t4{};async function ae(e,t,n){return(async function(i,r,s,o){return JA(i,r,s,o)})(e,n.canvas??(G2()?void 0:document.createElement("canvas")),t,n)}function $2(e,t,n,i){if(e.T){const s=new v2;if(n?.regionOfInterest){if(!e.pa)throw Error("This task doesn't support region-of-interest.");var r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");kt(s,1,(r.left+r.right)/2),kt(s,2,(r.top+r.bottom)/2),kt(s,4,r.right-r.left),kt(s,3,r.bottom-r.top)}else kt(s,1,.5),kt(s,2,.5),kt(s,4,1),kt(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(kt(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[o,a]=H2(t);n=Ke(s,3)*a/o,r=Ke(s,4)*o/a,kt(s,4,n),kt(s,3,r)}}e.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",e.T,i)}e.g.qa(t,e.aa,i??performance.now()),e.finishProcessing()}function _i(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");$2(e,t,n,e.B+1)}function Ji(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");$2(e,t,n,i)}function Bo(e,t,n,i){var r=t.data;const s=t.width,o=s*(t=t.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==o)throw Error("Unsupported channel count: "+r.length/o);return e=new cn([r],n,!1,e.g.i.canvas,e.O,s,t),i?e.clone():e}var In=class extends cc{constructor(e,t,n,i){super(e),this.g=e,this.aa=t,this.T=n,this.pa=i,this.O=new Up}l(e,t=!0){if("runningMode"in e&&Ka(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.O.close(),super.close()}};In.prototype.close=In.prototype.close;var ii=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Wt(e=this.h=new ah,0,1,t=new Oe),kt(this.h,2,.5),kt(this.h,3,.3)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&kt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&kt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}D(e,t){return this.j={detections:[]},_i(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Ji(this,e,n,t),this.j}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect_in"),pe(e,"detections");const t=new $n;Pi(t,BA,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect_in"),ce(n,"DETECTIONS:detections"),n.o(t),Zn(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=p2(s),this.j.detections.push(z2(i));Rt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ii.prototype.detectForVideo=ii.prototype.F,ii.prototype.detect=ii.prototype.D,ii.prototype.setOptions=ii.prototype.o,ii.createFromModelPath=async function(e,t){return ae(ii,e,{baseOptions:{modelAssetPath:t}})},ii.createFromModelBuffer=function(e,t){return ae(ii,e,{baseOptions:{modelAssetBuffer:t}})},ii.createFromOptions=function(e,t){return ae(ii,e,t)};var Fp=Di([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Op=Di([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Bp=Di([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),j2=Di([474,475],[475,476],[476,477],[477,474]),kp=Di([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),zp=Di([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),K2=Di([469,470],[470,471],[471,472],[472,469]),Vp=Di([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Z2=[...Fp,...Op,...Bp,...kp,...zp,...Vp],J2=Di([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Tg(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Xe=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Wt(e=this.h=new S2,0,1,t=new Oe),this.v=new M2,Wt(this.h,0,3,this.v),this.s=new ah,Wt(this.h,0,2,this.s),ji(this.s,4,1),kt(this.s,2,.5),kt(this.v,2,.5),kt(this.h,4,.5)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numFaces"in e&&ji(this.s,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&kt(this.s,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&kt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&kt(this.v,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}D(e,t){return Tg(this),_i(this,e,t),this.j}F(e,t,n){return Tg(this),Ji(this,e,n,t),this.j}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"face_landmarks");const t=new $n;Pi(t,zA,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Zn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,r)=>{for(const s of i)i=ll(s),this.j.faceLandmarks.push(lh(i));Rt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Rt(this,i)})),this.outputFaceBlendshapes&&(pe(e,"blendshapes"),ce(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,r)=>{if(this.outputFaceBlendshapes)for(const s of i)i=oh(s),this.j.faceBlendshapes.push(Pp(i.g()??[]));Rt(this,r)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Rt(this,i)}))),this.outputFacialTransformationMatrixes&&(pe(e,"face_geometry"),ce(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,r)=>{if(this.outputFacialTransformationMatrixes)for(const s of i)(i=ue(kA(s),PA,2))&&this.j.facialTransformationMatrixes.push({rows:fi(i,1)??0??0,columns:fi(i,2)??0??0,data:vs(i,3,Zr,gs()).slice()??[]});Rt(this,r)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Xe.prototype.detectForVideo=Xe.prototype.F,Xe.prototype.detect=Xe.prototype.D,Xe.prototype.setOptions=Xe.prototype.o,Xe.createFromModelPath=function(e,t){return ae(Xe,e,{baseOptions:{modelAssetPath:t}})},Xe.createFromModelBuffer=function(e,t){return ae(Xe,e,{baseOptions:{modelAssetBuffer:t}})},Xe.createFromOptions=function(e,t){return ae(Xe,e,t)},Xe.FACE_LANDMARKS_LIPS=Fp,Xe.FACE_LANDMARKS_LEFT_EYE=Op,Xe.FACE_LANDMARKS_LEFT_EYEBROW=Bp,Xe.FACE_LANDMARKS_LEFT_IRIS=j2,Xe.FACE_LANDMARKS_RIGHT_EYE=kp,Xe.FACE_LANDMARKS_RIGHT_EYEBROW=zp,Xe.FACE_LANDMARKS_RIGHT_IRIS=K2,Xe.FACE_LANDMARKS_FACE_OVAL=Vp,Xe.FACE_LANDMARKS_CONTOURS=Z2,Xe.FACE_LANDMARKS_TESSELATION=J2;var Oi=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!0),Wt(e=this.j=new w2,0,1,t=new Oe)}get baseOptions(){return ue(this.j,Oe,1)}set baseOptions(e){Wt(this.j,0,1,e)}o(e){return super.l(e)}Oa(e,t,n){const i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,_i(this,e,i??{}),!this.h)return this.s}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"stylized_image");const t=new $n;Pi(t,VA,this.j);const n=new wn;Kn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Zn(e,n),this.g.U("stylized_image",((i,r)=>{var s=!this.h,o=i.data,a=i.width;const l=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*l){const c=new Uint8ClampedArray(4*l);for(let h=0;h<l;++h)c[4*h]=o[3*h],c[4*h+1]=o[3*h+1],c[4*h+2]=o[3*h+2],c[4*h+3]=255;o=new ImageData(c,a,i)}else{if(o.length!==4*l)throw Error("Unsupported channel count: "+o.length/l);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new hn([o],!1,!1,this.g.i.canvas,this.O,a,i),this.s=s=s?a.clone():a,this.h&&this.h(s),Rt(this,r)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Oi.prototype.stylize=Oi.prototype.Oa,Oi.prototype.setOptions=Oi.prototype.o,Oi.createFromModelPath=function(e,t){return ae(Oi,e,{baseOptions:{modelAssetPath:t}})},Oi.createFromModelBuffer=function(e,t){return ae(Oi,e,{baseOptions:{modelAssetBuffer:t}})},Oi.createFromOptions=function(e,t){return ae(Oi,e,t)};var Gp=Di([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Ag(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Cg(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Rg(e,t=!0){const n=[];for(const r of e){var i=oh(r);e=[];for(const s of i.g())i=t&&fi(s,1)!=null?fi(s,1)??0:-1,e.push({score:Ke(s,2)??0,index:i,categoryName:mi(s,3)??""??"",displayName:mi(s,4)??""??""});n.push(e)}return n}var zn=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Wt(e=this.j=new A2,0,1,t=new Oe),this.s=new Tp,Wt(this.j,0,2,this.s),this.C=new Ep,Wt(this.s,0,3,this.C),this.v=new T2,Wt(this.s,0,2,this.v),this.h=new GA,Wt(this.j,0,3,this.h),kt(this.v,2,.5),kt(this.s,4,.5),kt(this.C,2,.5)}get baseOptions(){return ue(this.j,Oe,1)}set baseOptions(e){Wt(this.j,0,1,e)}o(e){if(ji(this.v,3,e.numHands??1),"minHandDetectionConfidence"in e&&kt(this.v,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&kt(this.s,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&kt(this.C,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new eo,n=t,i=Ff(e.cannedGesturesClassifierOptions,ue(this.h,eo,3)?.h());Wt(n,0,2,i),Wt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&ue(this.h,eo,3)?.g();return e.customGesturesClassifierOptions?(Wt(n=t=new eo,0,2,i=Ff(e.customGesturesClassifierOptions,ue(this.h,eo,4)?.h())),Wt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&ue(this.h,eo,4)?.g(),this.l(e)}Ja(e,t){return Ag(this),_i(this,e,t),Cg(this)}Ka(e,t,n){return Ag(this),Ji(this,e,n,t),Cg(this)}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"hand_gestures"),pe(e,"hand_landmarks"),pe(e,"world_hand_landmarks"),pe(e,"handedness");const t=new $n;Pi(t,HA,this.j);const n=new wn;Kn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"HAND_GESTURES:hand_gestures"),ce(n,"LANDMARKS:hand_landmarks"),ce(n,"WORLD_LANDMARKS:world_hand_landmarks"),ce(n,"HANDEDNESS:handedness"),n.o(t),Zn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i){i=ll(s);const o=[];for(const a of Sr(i,g2,1))o.push({x:Ke(a,1)??0,y:Ke(a,2)??0,z:Ke(a,3)??0,visibility:Ke(a,4)??0});this.landmarks.push(o)}Rt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i){i=_o(s);const o=[];for(const a of Sr(i,m2,1))o.push({x:Ke(a,1)??0,y:Ke(a,2)??0,z:Ke(a,3)??0,visibility:Ke(a,4)??0});this.worldLandmarks.push(o)}Rt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,r)=>{this.gestures.push(...Rg(i,!1)),Rt(this,r)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{this.handedness.push(...Rg(i)),Rt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Pg(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}zn.prototype.recognizeForVideo=zn.prototype.Ka,zn.prototype.recognize=zn.prototype.Ja,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return ae(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return ae(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return ae(zn,e,t)},zn.HAND_CONNECTIONS=Gp;var Rn=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Wt(e=this.h=new Tp,0,1,t=new Oe),this.s=new Ep,Wt(this.h,0,3,this.s),this.j=new T2,Wt(this.h,0,2,this.j),ji(this.j,3,1),kt(this.j,2,.5),kt(this.s,2,.5),kt(this.h,4,.5)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numHands"in e&&ji(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&kt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&kt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&kt(this.s,2,e.minHandPresenceConfidence??.5),this.l(e)}D(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],_i(this,e,t),Pg(this)}F(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ji(this,e,n,t),Pg(this)}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"hand_landmarks"),pe(e,"world_hand_landmarks"),pe(e,"handedness");const t=new $n;Pi(t,WA,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"LANDMARKS:hand_landmarks"),ce(n,"WORLD_LANDMARKS:world_hand_landmarks"),ce(n,"HANDEDNESS:handedness"),n.o(t),Zn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i)i=ll(s),this.landmarks.push(lh(i));Rt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i)i=_o(s),this.worldLandmarks.push(Da(i));Rt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{var s=this.handedness,o=s.push;const a=[];for(const l of i){i=oh(l);const c=[];for(const h of i.g())c.push({score:Ke(h,2)??0,index:fi(h,1)??0??-1,categoryName:mi(h,3)??""??"",displayName:mi(h,4)??""??""});a.push(c)}o.call(s,...a),Rt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Rn.prototype.detectForVideo=Rn.prototype.F,Rn.prototype.detect=Rn.prototype.D,Rn.prototype.setOptions=Rn.prototype.o,Rn.createFromModelPath=function(e,t){return ae(Rn,e,{baseOptions:{modelAssetPath:t}})},Rn.createFromModelBuffer=function(e,t){return ae(Rn,e,{baseOptions:{modelAssetBuffer:t}})},Rn.createFromOptions=function(e,t){return ae(Rn,e,t)},Rn.HAND_CONNECTIONS=Gp;var Q2=Di([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Lg(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Ig(e){try{if(!e.C)return e.h;e.C(e.h)}finally{hh(e)}}function Ql(e,t){e=ll(e),t.push(lh(e))}var Ue=class extends In{constructor(e,t){super(new vi(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Wt(e=this.j=new I2,0,1,t=new Oe),this.J=new Ep,Wt(this.j,0,2,this.J),this.Z=new XA,Wt(this.j,0,3,this.Z),this.s=new ah,Wt(this.j,0,4,this.s),this.H=new M2,Wt(this.j,0,5,this.H),this.v=new P2,Wt(this.j,0,6,this.v),this.K=new L2,Wt(this.j,0,7,this.K),kt(this.s,2,.5),kt(this.s,3,.3),kt(this.H,2,.5),kt(this.v,2,.5),kt(this.v,3,.3),kt(this.K,2,.5),kt(this.J,2,.5)}get baseOptions(){return ue(this.j,Oe,1)}set baseOptions(e){Wt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&kt(this.s,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&kt(this.s,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&kt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&kt(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&kt(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&kt(this.K,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&kt(this.J,2,e.minHandLandmarksConfidence??.5),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:n,Lg(this),_i(this,e,i),Ig(this)}F(e,t,n,i){const r=typeof n!="function"?n:{};return this.C=typeof n=="function"?n:i,Lg(this),Ji(this,e,r,t),Ig(this)}m(){var e=new Nn;De(e,"input_frames_image"),pe(e,"pose_landmarks"),pe(e,"pose_world_landmarks"),pe(e,"face_landmarks"),pe(e,"left_hand_landmarks"),pe(e,"left_hand_world_landmarks"),pe(e,"right_hand_landmarks"),pe(e,"right_hand_world_landmarks");const t=new $n,n=new eg;Pf(n,1,jo("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(r,s){if(s!=null)if(Array.isArray(s))Re(r,2,Tv(s));else{if(!(typeof s=="string"||s instanceof vr||rl(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Pf(r,2,Hd(s,!1),Ts())}})(n,this.j.g());const i=new wn;Kn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Ec(i,8,eg,n),Pe(i,"IMAGE:input_frames_image"),ce(i,"POSE_LANDMARKS:pose_landmarks"),ce(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ce(i,"FACE_LANDMARKS:face_landmarks"),ce(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ce(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ce(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ce(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Zn(e,i),ch(this,e),this.g.attachProtoListener("pose_landmarks",((r,s)=>{Ql(r,this.h.poseLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("pose_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("pose_world_landmarks",((r,s)=>{var o=this.h.poseWorldLandmarks;r=_o(r),o.push(Da(r)),Rt(this,s)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(r=>{Rt(this,r)})),this.outputPoseSegmentationMasks&&(ce(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),No(this,"pose_segmentation_mask"),this.g.U("pose_segmentation_mask",((r,s)=>{this.h.poseSegmentationMasks=[Bo(this,r,!0,!this.C)],Rt(this,s)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(r=>{this.h.poseSegmentationMasks=[],Rt(this,r)}))),this.g.attachProtoListener("face_landmarks",((r,s)=>{Ql(r,this.h.faceLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{Rt(this,r)})),this.outputFaceBlendshapes&&(pe(e,"extra_blendshapes"),ce(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((r,s)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(r=oh(r),o.push(Pp(r.g()??[]))),Rt(this,s)})),this.g.attachEmptyPacketListener("extra_blendshapes",(r=>{Rt(this,r)}))),this.g.attachProtoListener("left_hand_landmarks",((r,s)=>{Ql(r,this.h.leftHandLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("left_hand_world_landmarks",((r,s)=>{var o=this.h.leftHandWorldLandmarks;r=_o(r),o.push(Da(r)),Rt(this,s)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("right_hand_landmarks",((r,s)=>{Ql(r,this.h.rightHandLandmarks),Rt(this,s)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(r=>{Rt(this,r)})),this.g.attachProtoListener("right_hand_world_landmarks",((r,s)=>{var o=this.h.rightHandWorldLandmarks;r=_o(r),o.push(Da(r)),Rt(this,s)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(r=>{Rt(this,r)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ue.prototype.detectForVideo=Ue.prototype.F,Ue.prototype.detect=Ue.prototype.D,Ue.prototype.setOptions=Ue.prototype.o,Ue.createFromModelPath=function(e,t){return ae(Ue,e,{baseOptions:{modelAssetPath:t}})},Ue.createFromModelBuffer=function(e,t){return ae(Ue,e,{baseOptions:{modelAssetBuffer:t}})},Ue.createFromOptions=function(e,t){return ae(Ue,e,t)},Ue.HAND_CONNECTIONS=Gp,Ue.POSE_CONNECTIONS=Q2,Ue.FACE_LANDMARKS_LIPS=Fp,Ue.FACE_LANDMARKS_LEFT_EYE=Op,Ue.FACE_LANDMARKS_LEFT_EYEBROW=Bp,Ue.FACE_LANDMARKS_LEFT_IRIS=j2,Ue.FACE_LANDMARKS_RIGHT_EYE=kp,Ue.FACE_LANDMARKS_RIGHT_EYEBROW=zp,Ue.FACE_LANDMARKS_RIGHT_IRIS=K2,Ue.FACE_LANDMARKS_FACE_OVAL=Vp,Ue.FACE_LANDMARKS_CONTOURS=Z2,Ue.FACE_LANDMARKS_TESSELATION=J2;var ri=class extends In{constructor(e,t){super(new vi(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Wt(e=this.h=new D2,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return Wt(this.h,0,2,Ff(e,ue(this.h,Sp,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},_i(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Ji(this,e,n,t),this.j}m(){var e=new Nn;De(e,"input_image"),De(e,"norm_rect"),pe(e,"classifications");const t=new $n;Pi(t,YA,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Pe(n,"IMAGE:input_image"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"CLASSIFICATIONS:classifications"),n.o(t),Zn(e,n),this.g.attachProtoListener("classifications",((i,r)=>{this.j=(function(s){const o={classifications:Sr(s,IA,1).map((a=>Pp(ue(a,f2,4)?.g()??[],fi(a,2)??0,mi(a,3)??"")))};return wc(Do(s,2))!=null&&(o.timestampMs=wc(Do(s,2))??0),o})(DA(i)),Rt(this,r)})),this.g.attachEmptyPacketListener("classifications",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ri.prototype.classifyForVideo=ri.prototype.ta,ri.prototype.classify=ri.prototype.sa,ri.prototype.setOptions=ri.prototype.o,ri.createFromModelPath=function(e,t){return ae(ri,e,{baseOptions:{modelAssetPath:t}})},ri.createFromModelBuffer=function(e,t){return ae(ri,e,{baseOptions:{modelAssetBuffer:t}})},ri.createFromOptions=function(e,t){return ae(ri,e,t)};var Vn=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!0),this.h=new U2,this.embeddings={embeddings:[]},Wt(e=this.h,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){var t=this.h,n=ue(this.h,hg,2);return n=n?n.clone():new hg,e.l2Normalize!==void 0?Ka(n,1,e.l2Normalize):"l2Normalize"in e&&Re(n,1),e.quantize!==void 0?Ka(n,2,e.quantize):"quantize"in e&&Re(n,2),Wt(t,0,2,n),this.l(e)}za(e,t){return _i(this,e,t),this.embeddings}Aa(e,t,n){return Ji(this,e,n,t),this.embeddings}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"embeddings_out");const t=new $n;Pi(t,qA,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"EMBEDDINGS:embeddings_out"),n.o(t),Zn(e,n),this.g.attachProtoListener("embeddings_out",((i,r)=>{i=FA(i),this.embeddings=(function(s){return{embeddings:Sr(s,NA,1).map((o=>{const a={headIndex:fi(o,3)??0??-1,headName:mi(o,4)??""??""};if(Lv(o,cg,vu(o,1))!==void 0)o=vs(o=ue(o,cg,vu(o,1)),1,Zr,gs()),a.floatEmbedding=o.slice();else{const l=new Uint8Array(0);a.quantizedEmbedding=ue(o,UA,vu(o,2))?.oa()?.h()??l}return a})),timestampMs:wc(Do(s,2))??0}})(i),Rt(this,r)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Vn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=mg(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=mg(pg(e.quantizedEmbedding),pg(t.quantizedEmbedding))}return e},Vn.prototype.embedForVideo=Vn.prototype.Aa,Vn.prototype.embed=Vn.prototype.za,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(e,t){return ae(Vn,e,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(e,t){return ae(Vn,e,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(e,t){return ae(Vn,e,t)};var kf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function Dg(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Ug(e){try{const t=new kf(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{hh(e)}}kf.prototype.close=kf.prototype.close;var Cn=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Rp,this.v=new N2,Wt(this.h,0,3,this.v),Wt(e=this.h,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Re(this.h,2,jo(e.displayNamesLocale)):"displayNamesLocale"in e&&Re(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}I(){(function(e){const t=Sr(e.da(),wn,1).filter((n=>(mi(n,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.s=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ue(t[0],$n,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.s[Number(i)]=mi(n,1)??""}))})(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Dg(this),_i(this,e,i),Ug(this)}Ma(e,t,n,i){const r=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Dg(this),Ji(this,e,r,t),Ug(this)}Da(){return this.s}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect");const t=new $n;Pi(t,O2,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),n.o(t),Zn(e,n),ch(this,e),this.outputConfidenceMasks&&(pe(e,"confidence_masks"),ce(n,"CONFIDENCE_MASKS:confidence_masks"),No(this,"confidence_masks"),this.g.ca("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>Bo(this,s,!0,!this.j))),Rt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(pe(e,"category_mask"),ce(n,"CATEGORY_MASK:category_mask"),No(this,"category_mask"),this.g.U("category_mask",((i,r)=>{this.categoryMask=Bo(this,i,!1,!this.j),Rt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),pe(e,"quality_scores"),ce(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Rt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Cn.prototype.getLabels=Cn.prototype.Da,Cn.prototype.segmentForVideo=Cn.prototype.Ma,Cn.prototype.segment=Cn.prototype.segment,Cn.prototype.setOptions=Cn.prototype.o,Cn.createFromModelPath=function(e,t){return ae(Cn,e,{baseOptions:{modelAssetPath:t}})},Cn.createFromModelBuffer=function(e,t){return ae(Cn,e,{baseOptions:{modelAssetBuffer:t}})},Cn.createFromOptions=function(e,t){return ae(Cn,e,t)};var zf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};zf.prototype.close=zf.prototype.close;var e4=class extends Ot{constructor(e){super(e)}},no=[0,$e,-2],Rc=[0,lr,-3,Ne,lr,-1],Ng=[0,Rc],Fg=[0,Rc,$e,-1],bu=class extends Ot{constructor(e){super(e)}},Og=[0,lr,-1,Ne],n4=class extends Ot{constructor(e){super(e)}},Bg=class extends Ot{constructor(e){super(e)}},Vf=[1,2,3,4,5,6,7,8,9,10,14,15],t_=class extends Ot{constructor(e){super(e)}};t_.prototype.g=sh([0,sn,[0,Vf,Se,Rc,Se,[0,Rc,no],Se,Ng,Se,[0,Ng,no],Se,Og,Se,[0,lr,-3,Ne,gi],Se,[0,lr,-3,Ne],Se,[0,_e,lr,-2,Ne,$e,Ne,-1,2,lr,no],Se,Fg,Se,[0,Fg,no],lr,no,_e,Se,[0,lr,-3,Ne,no,-1],Se,[0,sn,Og]],_e,[0,_e,$e,-1,Ne]]);var Bi=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Rp,this.s=new N2,Wt(this.h,0,3,this.s),Wt(e=this.h,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const r=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.B+1,i=new t_;const s=new Bg;var o=new e4;if(ji(o,1,255),Wt(s,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new bu;Ka(a,3,!0),kt(a,1,t.keypoint.x),kt(a,2,t.keypoint.y),La(s,5,Vf,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new n4,t.scribble))Ka(t=new bu,3,!0),kt(t,1,a.x),kt(t,2,a.y),Ec(o,1,bu,t);La(s,15,Vf,o)}Ec(i,1,Bg,s),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),_i(this,e,r);t:{try{const c=new zf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var l=c;break t}this.j(c)}finally{hh(this)}l=void 0}return l}m(){var e=new Nn;De(e,"image_in"),De(e,"roi_in"),De(e,"norm_rect_in");const t=new $n;Pi(t,O2,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"ROI:roi_in"),Pe(n,"NORM_RECT:norm_rect_in"),n.o(t),Zn(e,n),ch(this,e),this.outputConfidenceMasks&&(pe(e,"confidence_masks"),ce(n,"CONFIDENCE_MASKS:confidence_masks"),No(this,"confidence_masks"),this.g.ca("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>Bo(this,s,!0,!this.j))),Rt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(pe(e,"category_mask"),ce(n,"CATEGORY_MASK:category_mask"),No(this,"category_mask"),this.g.U("category_mask",((i,r)=>{this.categoryMask=Bo(this,i,!1,!this.j),Rt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),pe(e,"quality_scores"),ce(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Rt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Bi.prototype.segment=Bi.prototype.segment,Bi.prototype.setOptions=Bi.prototype.o,Bi.createFromModelPath=function(e,t){return ae(Bi,e,{baseOptions:{modelAssetPath:t}})},Bi.createFromModelBuffer=function(e,t){return ae(Bi,e,{baseOptions:{modelAssetBuffer:t}})},Bi.createFromOptions=function(e,t){return ae(Bi,e,t)};var si=class extends In{constructor(e,t){super(new vi(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Wt(e=this.h=new B2,0,1,t=new Oe)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Re(this.h,2,jo(e.displayNamesLocale)):"displayNamesLocale"in e&&Re(this.h,2),e.maxResults!==void 0?ji(this.h,3,e.maxResults):"maxResults"in e&&Re(this.h,3),e.scoreThreshold!==void 0?kt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Re(this.h,4),e.categoryAllowlist!==void 0?Tc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Re(this.h,5),e.categoryDenylist!==void 0?Tc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Re(this.h,6),this.l(e)}D(e,t){return this.j={detections:[]},_i(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Ji(this,e,n,t),this.j}m(){var e=new Nn;De(e,"input_frame_gpu"),De(e,"norm_rect"),pe(e,"detections");const t=new $n;Pi(t,jA,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),Pe(n,"IMAGE:input_frame_gpu"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"DETECTIONS:detections"),n.o(t),Zn(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=p2(s),this.j.detections.push(z2(i));Rt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};si.prototype.detectForVideo=si.prototype.F,si.prototype.detect=si.prototype.D,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=async function(e,t){return ae(si,e,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(e,t){return ae(si,e,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(e,t){return ae(si,e,t)};var Gf=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function kg(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function zg(e){try{const t=new Gf(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.s)return t;e.s(t)}finally{hh(e)}}Gf.prototype.close=Gf.prototype.close;var Gn=class extends In{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Wt(e=this.h=new k2,0,1,t=new Oe),this.v=new L2,Wt(this.h,0,3,this.v),this.j=new P2,Wt(this.h,0,2,this.j),ji(this.j,4,1),kt(this.j,2,.5),kt(this.v,2,.5),kt(this.h,4,.5)}get baseOptions(){return ue(this.h,Oe,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numPoses"in e&&ji(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&kt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&kt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&kt(this.v,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:n,kg(this),_i(this,e,i),zg(this)}F(e,t,n,i){const r=typeof n!="function"?n:{};return this.s=typeof n=="function"?n:i,kg(this),Ji(this,e,r,t),zg(this)}m(){var e=new Nn;De(e,"image_in"),De(e,"norm_rect"),pe(e,"normalized_landmarks"),pe(e,"world_landmarks"),pe(e,"segmentation_masks");const t=new $n;Pi(t,KA,this.h);const n=new wn;Kn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),ce(n,"NORM_LANDMARKS:normalized_landmarks"),ce(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Zn(e,n),ch(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,r)=>{this.landmarks=[];for(const s of i)i=ll(s),this.landmarks.push(lh(i));Rt(this,r)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Rt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,r)=>{this.worldLandmarks=[];for(const s of i)i=_o(s),this.worldLandmarks.push(Da(i));Rt(this,r)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Rt(this,i)})),this.outputSegmentationMasks&&(ce(n,"SEGMENTATION_MASK:segmentation_masks"),No(this,"segmentation_masks"),this.g.ca("segmentation_masks",((i,r)=>{this.segmentationMasks=i.map((s=>Bo(this,s,!0,!this.s))),Rt(this,r)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Gn.prototype.detectForVideo=Gn.prototype.F,Gn.prototype.detect=Gn.prototype.D,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=function(e,t){return ae(Gn,e,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(e,t){return ae(Gn,e,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(e,t){return ae(Gn,e,t)},Gn.POSE_CONNECTIONS=Q2;const e_=Object.freeze({rotateSensitivity:6,zoomRate:1.3,deadZoneX:.001,deadZoneY:.001,cursorSmoothing:.93,pointerJumpThreshold:.24,homeBand:.012,resetTravel:.02,resetRearm:.16,gestureRest:.2,poseDwell:.16,horizontalTiltEnter:.4,horizontalTiltExit:.55,fingerOpen:1.15,fingerFold:.95,okPinchEnter:.22,okIndexMax:1.2,okOtherFingerEnter:1.15,okHold:.18,waveAmplitude:.035,waveReversals:1,waveWindow:1.4,motionWindow:.18,motionTravelX:.022,motionTravelY:.022}),i4=[[6,8],[10,12],[14,16],[18,20]];function hr(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function xo(e){return e&&Number.isFinite(e.x)&&Number.isFinite(e.y)}function Vg(e){return{hasHand:!1,mode:"idle",rotate:0,pan:0,zoom:1,openness:0,pointerActive:!1,resetting:!1,paused:!1,oneFinger:!1,twoFinger:!1,ok:!1,okTriggered:!1,okHeld:0,waveTriggered:!1,hadHand:e}}function r4(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0];if(!xo(t))return null;let n=0,i=0;for(const[r,s]of i4){const o=e[r],a=e[s];if(!xo(o)||!xo(a))return null;const l=hr(t,o);l<1e-4||(n+=hr(t,a)/l,i+=1)}return i===0?null:n/i}function s4(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0],n=e[6],i=e[8];if(!xo(t)||!xo(n)||!xo(i))return null;const r=hr(t,n);return r<1e-4?null:hr(t,i)/r}class o4{constructor(t={}){this.options={...e_,...t},this.reset()}reset(){this.tracking=!1,this.cursorX=0,this.cursorY=0,this.lastX=0,this.lastY=0,this.okHoldSeconds=0,this.okLatched=!1,this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1,this.handHorizontal=!1,this.stillSeconds=0,this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,this.motionClock=0,this.motionHistory=[],this.intentX=!1,this.intentY=!1,this.zoomStillSeconds=0,this.zoomPoseType=0,this.sourceType=0}update(t,n=1/30){if(!Array.isArray(t)||t.length<21){const K=this.tracking;return this.reset(),Vg(K)}const i=r4(t),r=s4(t);if(i===null||r===null){const K=this.tracking;return this.reset(),Vg(K)}const s=Math.max(1/240,Math.min(.12,n));this.motionClock+=s;const o=t[0],a=hr(o,t[9]),l=a>1e-4?hr(t[4],t[8])/a:1/0,c=[[10,12],[14,16],[18,20]].map(([K,ut])=>hr(o,t[K])>1e-4?hr(o,t[ut])/hr(o,t[K]):0),h=c.filter(K=>K>this.options.okOtherFingerEnter).length,u=l<this.options.okPinchEnter&&r<this.options.okIndexMax&&h>=2;this.okHoldSeconds=u?this.okHoldSeconds+s:0,u||(this.okLatched=!1);const f=u&&this.okHoldSeconds>=this.options.okHold&&!this.okLatched;f&&(this.okLatched=!0);const d=r>this.options.fingerOpen,g=c[0]>this.options.fingerOpen,v=c[0]<this.options.fingerFold,m=c[1]<this.options.fingerFold,p=c[2]<this.options.fingerFold,S=d&&v&&m&&p,M=d&&g&&m&&p,y=r<this.options.fingerFold&&v&&m&&p,C=S?1:y?2:0;this.handHorizontal=!1;const A=t[8],R=1-(A.x+t[12].x)/2,P=[o,t[5],t[9],t[13],t[17]],w=P.reduce((K,ut)=>K+ut.y,0)/P.length,_=1-A.x,I=w,N=this._updateWave(R,M&&!u,s);if(!this.tracking)return this.tracking=!0,this.cursorX=_,this.cursorY=I,this.lastX=_,this.lastY=I,this.motionHistory=[{t:this.motionClock,x:_,y:I}],this.zoomPoseType=C,this._result({mode:u?"ok":"idle",openness:i,okNow:u,okTriggered:f,oneFinger:S,twoFinger:M,waveTriggered:N});const B=this.options.cursorSmoothing;this.cursorX+=(_-this.cursorX)*B,this.cursorY+=(I-this.cursorY)*B;const H=this.cursorX-this.lastX,O=this.cursorY-this.lastY,W=Math.abs(H)>this.options.deadZoneX,X=Math.abs(O)>this.options.deadZoneY,k=W||X,Q=Math.abs(H)>this.options.pointerJumpThreshold||Math.abs(O)>this.options.pointerJumpThreshold;this.motionHistory.push({t:this.motionClock,x:this.cursorX,y:this.cursorY});const rt=this.motionClock-this.options.motionWindow;for(;this.motionHistory.length>1&&this.motionHistory[0].t<rt;)this.motionHistory.shift();const ot=this.motionHistory[0];this.intentX=Math.abs(this.cursorX-ot.x)>=this.options.motionTravelX,this.intentY=Math.abs(this.cursorY-ot.y)>=this.options.motionTravelY;let xt="idle",gt=0,Lt=0,bt=1;const j=this.intentX||this.intentY||this.xEngaged||this.yEngaged;if(u)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(Q)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(k){this.stillSeconds=0;const K=W&&(this.xEngaged||this.intentX),ut=X&&(this.yEngaged||this.intentY);this.xEngaged=K,this.yEngaged=ut,K&&(gt=H*this.options.rotateSensitivity),ut&&(Lt=O-Math.sign(O)*this.options.deadZoneY),K&&ut?xt="navigate":K?xt="rotate":ut&&(xt="pan")}else this.stillSeconds+=s,this.rotateReturning&&this.stillSeconds>=this.options.resetRearm&&this._clearRotationSegment(),this.stillSeconds>=this.options.gestureRest&&(this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1);return C===0||C!==this.zoomPoseType||this.handHorizontal||u||Q||j?this.zoomStillSeconds=0:(this.zoomStillSeconds+=s,this.zoomStillSeconds>=this.options.poseDwell&&(C===1?(bt=Math.exp(this.options.zoomRate*s),xt="zoom-in"):(bt=Math.exp(-this.options.zoomRate*s),xt="zoom-out"))),this.zoomPoseType=C,this.lastX=this.cursorX,this.lastY=this.cursorY,u&&(xt="ok",gt=0,Lt=0,bt=1,this._resetMotion(),this.stillSeconds=0,this.zoomStillSeconds=0),this._result({mode:xt,rotate:gt,pan:Lt,zoom:bt,openness:i,okNow:u,okTriggered:f,oneFinger:S,twoFinger:M,waveTriggered:N})}_updateWave(t,n,i){if(!n)return this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,!1;this.waveDirection!==0&&(this.waveElapsed+=i,this.waveElapsed>this.options.waveWindow&&(this.waveDirection=0,this.waveExtreme=t,this.waveReversals=0,this.waveElapsed=0)),this.waveExtreme===null&&(this.waveExtreme=t),this.waveDirection===0?(this.waveElapsed=0,t-this.waveExtreme>=this.options.waveAmplitude?(this.waveDirection=1,this.waveExtreme=t):this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t)):this.waveDirection===1?t>this.waveExtreme?this.waveExtreme=t:this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t,this.waveReversals+=1):t<this.waveExtreme?this.waveExtreme=t:t-this.waveExtreme>=this.options.waveAmplitude&&(this.waveDirection=1,this.waveExtreme=t,this.waveReversals+=1);const r=this.waveReversals>=this.options.waveReversals&&!this.waveLatched;return r&&(this.waveLatched=!0),this.waveTriggered=r,r}_rotateFromHorizontal(){if(this.rotateReturning)return this.lastSwipeOffset=this.swipeHomeX===null?0:this.cursorX-this.swipeHomeX,0;this.swipeHomeX===null&&(this.swipeHomeX=this.lastX,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0);const t=this.cursorX-this.swipeHomeX;let n=0;if(this.swipeDirection===0)Math.abs(t)>this.options.homeBand&&(this.swipeDirection=Math.sign(t),this.swipeExtreme=Math.abs(t),n=t*this.options.rotateSensitivity);else{const i=t*this.swipeDirection;i>this.swipeExtreme?(n=(i-this.swipeExtreme)*this.options.rotateSensitivity*this.swipeDirection,this.swipeExtreme=i):(this.swipeExtreme-i>=this.options.resetTravel||Math.abs(t)<=this.options.homeBand)&&(this.rotateReturning=!0)}return this.lastSwipeOffset=t,n}_clearRotationSegment(){this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1}_resetMotion(){this.pointerAxis=null,this.xEngaged=!1,this.yEngaged=!1,this._clearRotationSegment()}_result({mode:t,rotate:n=0,pan:i=0,zoom:r=1,openness:s,okNow:o,okTriggered:a,oneFinger:l,twoFinger:c,waveTriggered:h=!1}){return{hasHand:!0,mode:t,rotate:n,pan:i,zoom:r,openness:s,pointerActive:!0,resetting:this.rotateReturning,paused:this.handHorizontal&&t==="idle",oneFinger:!!l,twoFinger:!!c,ok:o,okTriggered:a,okHeld:this.okHoldSeconds,waveTriggered:!!h,hadHand:!1}}}function a4(e){const t=Array.isArray(e?.landmarks)?e.landmarks:[],n=Array.isArray(e?.handedness)?e.handedness:Array.isArray(e?.handednesses)?e.handednesses:[];let i=null,r=-1/0;for(let s=0;s<t.length;s+=1){const o=Array.isArray(n[s])?n[s]:[];for(const a of o){if(!a||String(a.categoryName||"").toLowerCase()!=="right")continue;const l=Number.isFinite(a.score)?a.score:1;l>r&&(i=t[s],r=l)}}return i}const l4=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],c4=16;function wu(e,t){const n=new Error(e);return n.code=t,n}function n_(e){if(!e)return"摄像头暂时无法使用，请稍后再试。";if(e.code==="gesture-model")return"手势模型没有加载成功，请刷新页面再试，或先用下方按钮和拖动来操作。";if(e.code==="camera-unsupported")return"这个浏览器不支持调用摄像头，请换用较新的 Edge 或 Chrome。";switch(e.name){case"NotAllowedError":case"PermissionDeniedError":case"SecurityError":return"摄像头权限没有开启。允许浏览器使用摄像头后再试一次。";case"NotFoundError":case"DevicesNotFoundError":return"没有找到可用的摄像头。";case"NotReadableError":case"TrackStartError":return"摄像头正被其他程序占用，关掉它后再试一次。";case"OverconstrainedError":return"摄像头不支持当前分辨率，换一个摄像头试试。";case"AbortError":return"摄像头启动被中断了，再试一次。";default:return"摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。"}}class h4{constructor({video:t,canvas:n,onFrame:i,onPhase:r,onVideoSize:s,onError:o}){this.video=t,this.canvas=n,this.ctx=n.getContext("2d"),this.onFrame=i||(()=>{}),this.onPhase=r||(()=>{}),this.onVideoSize=s||(()=>{}),this.onError=o||(()=>{}),this.mapper=new o4,this.running=!1,this.starting=!1,this.phase="idle",this.stream=null,this.model=null,this.vision=null,this.delegate=null,this.modelPromise=null,this.recovering=!1,this.startPromise=null,this.session=0,this.lastDetectAt=0,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.videoWidth=0,this.videoHeight=0,this.previewEnabled=!0,this.handedness="right",this._onVideoMetadata=this.handleVideoMetadata.bind(this),this.video.addEventListener("loadedmetadata",this._onVideoMetadata)}get active(){return this.running}handleVideoMetadata(){const t=this.video.videoWidth||640,n=this.video.videoHeight||480;t===this.videoWidth&&n===this.videoHeight||(this.videoWidth=t,this.videoHeight=n,this.canvas.width=t,this.canvas.height=n,this.onVideoSize(t,n))}async createModel(t){const n={baseOptions:{modelAssetPath:new URL("models/hand_landmarker.task",document.baseURI).href,delegate:t},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55};return Rn.createFromOptions(this.vision,n)}prepareModel(){return this.model?Promise.resolve(this.model):this.modelPromise?this.modelPromise:(this.modelPromise=(async()=>{try{if(!this.vision){const t=new URL("mediapipe/wasm/",document.baseURI).href;this.vision=await hs.forVisionTasks(t)}try{this.model=await this.createModel("GPU"),this.delegate="GPU"}catch{this.model=await this.createModel("CPU"),this.delegate="CPU"}return this.model}catch(t){throw this.modelPromise=null,wu(t?.message||"gesture model failed","gesture-model")}})(),this.modelPromise)}async recoverToCpu(){if(this.recovering||this.delegate==="CPU"||!this.vision)return;this.recovering=!0;const t=this.session;try{const n=await this.createModel("CPU");if(t!==this.session){n.close?.();return}const i=this.model;this.model=n,this.delegate="CPU",i?.close?.(),this.mapper.reset(),this.lastDetectAt=0}catch(n){t===this.session&&this.onError(wu(n?.message||"gesture model failed","gesture-model"))}finally{this.recovering=!1}}async start(){if(this.running)return;if(this.starting&&this.startPromise)return this.startPromise;this.session+=1;const t=this.session;return this.starting=!0,this.phase="requesting",this.onPhase("requesting"),this.startPromise=(async()=>{let n=null;try{if(!navigator.mediaDevices?.getUserMedia)throw wu("getUserMedia unavailable","camera-unsupported");if(n=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:60,max:60}}}),t!==this.session){n.getTracks().forEach(i=>i.stop());return}if(this.stream=n,this.video.srcObject=n,this.video.muted=!0,this.video.playsInline=!0,await this.video.play(),t!==this.session||(this.phase="loading",this.onPhase("loading"),await this.prepareModel(),t!==this.session))return;this.mapper.reset(),this.lastDetectAt=0,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.running=!0,this.starting=!1,this.phase="active",this.onPhase("active")}catch(i){if(n?.getTracks?.().forEach(r=>r.stop()),this.stream===n&&(this.stream=null),this.video.srcObject===n&&(this.video.srcObject=null),t===this.session)throw this.starting=!1,this.phase="error",this.onPhase("error",i),i}finally{t===this.session&&(this.startPromise=null)}})(),this.startPromise}stop(){this.session+=1,this.running=!1,this.starting=!1,this.startPromise=null,this.phase="stopped",this.mapper.reset(),this.stream?.getTracks?.().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.clearOverlay(),this.onPhase("stopped")}clearOverlay(){!this.ctx||!this.canvas.width||!this.canvas.height||(this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.lastHandPresent=!1,this.hasDrawn=!1)}setPreviewEnabled(t){this.previewEnabled=!!t,this.previewEnabled||this.clearOverlay()}update(t){if(!this.running||this.recovering||!this.model)return;const n=this.video;if(n.readyState<2||n.videoWidth===0||t-this.lastDetectAt<c4||(this.lastDetectAt=t,n.currentTime===this.lastVideoTime))return;this.lastVideoTime=n.currentTime;let i;try{i=this.model.detectForVideo(n,t)}catch{this.delegate==="GPU"&&this.recoverToCpu();return}const r=a4(i),s=this.lastMapAt?(t-this.lastMapAt)/1e3:1/30;this.lastMapAt=t;const o=this.mapper.update(r,s);this.previewEnabled&&this.drawPreview(r,o),this.onFrame(o,i)}drawPreview(t,n){const i=this.ctx,r=this.canvas.width,s=this.canvas.height;if(!i||!r||!s)return;if(!t){(this.lastHandPresent||this.hasDrawn)&&(i.clearRect(0,0,r,s),this.hasDrawn=!1),this.lastHandPresent=!1;return}this.hasDrawn=!0,this.lastHandPresent=!0,i.clearRect(0,0,r,s);const o=Math.max(1,r/640),a=h=>h.x*r,l=h=>h.y*s;i.save(),i.lineCap="round",i.lineJoin="round",i.shadowColor="rgba(255, 191, 94, 0.85)",i.shadowBlur=9*o,i.lineWidth=2.4*o;for(const[h,u]of l4){const f=t[h],d=t[u];!f||!d||(i.strokeStyle="rgba(255, 235, 199, 0.72)",i.beginPath(),i.moveTo(a(f),l(f)),i.lineTo(a(d),l(d)),i.stroke())}const c=n.mode==="ok"||n.mode==="zoom-in"?"#ffd27a":n.mode==="zoom-out"?"#ff9bc9":n.mode==="pan"?"#a8f2c8":n.mode==="rotate"?"#9fe8ff":"#ffe1ae";if(i.strokeStyle=c,i.lineWidth=2*o,i.shadowColor=c,t.forEach((h,u)=>{const f=(u===4||u===8?5.2:u===0?4.6:3.2)*o;i.beginPath(),i.arc(a(h),l(h),f,0,Math.PI*2),i.fillStyle=u===4||u===8?c:"rgba(255, 246, 230, 0.94)",i.fill()}),n.pointerActive){const h=t[8];i.strokeStyle=c,i.globalAlpha=.9,i.lineWidth=1.7*o,i.beginPath(),i.arc(a(h),l(h),12*o,0,Math.PI*2),i.stroke()}i.restore()}}const u4="starry-christmas-tree",f4=2,ko="photos",zo="videos";let io=null;function Hp(){return io||(typeof indexedDB>"u"?Promise.reject(new Error("IndexedDB is not available")):(io=new Promise((e,t)=>{const n=indexedDB.open(u4,f4);n.onupgradeneeded=()=>{const i=n.result;i.objectStoreNames.contains(ko)||i.createObjectStore(ko,{keyPath:"id"}).createIndex("createdAt","createdAt"),i.objectStoreNames.contains(zo)||i.createObjectStore(zo,{keyPath:"id"})},n.onsuccess=()=>{const i=n.result;i.onversionchange=()=>{i.close(),io=null},e(i)},n.onerror=()=>t(n.error||new Error("Unable to open photo store")),n.onblocked=()=>t(new Error("Photo store is blocked"))}).catch(e=>{throw io=null,e}),io))}function i_(e,t,n){return Hp().then(i=>new Promise((r,s)=>{const o=i.transaction(t,e);let a;try{a=n(t.map(l=>o.objectStore(l)))}catch(l){s(l);return}o.oncomplete=()=>r(a),o.onerror=()=>s(o.error||new Error("Photo store error")),o.onabort=()=>s(o.error||new Error("Photo store aborted"))}))}async function d4(){let e=[];try{const t=await Hp();e=await new Promise((n,i)=>{const r=t.transaction(ko,"readonly"),s=r.objectStore(ko).getAll();s.onsuccess=()=>n(s.result||[]),s.onerror=()=>i(s.error||new Error("Unable to read photos")),r.onerror=()=>i(r.error||new Error("Photo store error"))})}catch{e=[]}return e.filter(t=>t&&typeof t.src=="string").sort((t,n)=>(t.createdAt||0)-(n.createdAt||0))}async function Wp(e){try{const t=await Hp(),n=await new Promise((i,r)=>{const s=t.transaction(zo,"readonly"),o=s.objectStore(zo).get(e);o.onsuccess=()=>i(o.result||null),o.onerror=()=>r(o.error||new Error("Unable to read video")),s.onerror=()=>r(s.error||new Error("Video store error"))});return n&&n.blob instanceof Blob?n.blob:null}catch{return null}}function p4(e){const t={id:e.id,caption:e.caption,src:e.src,station:e.station,createdAt:e.createdAt||Date.now(),kind:e.kind==="video"?"video":"photo"};return e.placement&&Number.isFinite(e.placement.angle)&&Number.isFinite(e.placement.y)&&(t.placement={angle:e.placement.angle,y:e.placement.y}),i_("readwrite",[ko,zo],([n,i])=>(n.put(t),t.kind==="video"?e.videoBlob instanceof Blob&&i.put({id:t.id,type:e.videoBlob.type||"video/mp4",blob:e.videoBlob}):i.delete(t.id),t))}function Xp(e){return i_("readwrite",[ko,zo],([t,n])=>(t.delete(e),n.delete(e),!0))}var qe=Uint8Array,Wn=Uint16Array,Yp=Int32Array,ph=new qe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mh=new qe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Hf=new qe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),r_=function(e,t){for(var n=new Wn(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new Yp(n[30]),i=1;i<30;++i)for(var s=n[i];s<n[i+1];++s)r[s]=s-n[i]<<5|i;return{b:n,r}},s_=r_(ph,2),o_=s_.b,Wf=s_.r;o_[28]=258,Wf[258]=28;var a_=r_(mh,0),m4=a_.b,Gg=a_.r,Xf=new Wn(32768);for(var Ie=0;Ie<32768;++Ie){var Dr=(Ie&43690)>>1|(Ie&21845)<<1;Dr=(Dr&52428)>>2|(Dr&13107)<<2,Dr=(Dr&61680)>>4|(Dr&3855)<<4,Xf[Ie]=((Dr&65280)>>8|(Dr&255)<<8)>>1}var Yi=(function(e,t,n){for(var i=e.length,r=0,s=new Wn(t);r<i;++r)e[r]&&++s[e[r]-1];var o=new Wn(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(n){a=new Wn(1<<t);var l=15-t;for(r=0;r<i;++r)if(e[r])for(var c=r<<4|e[r],h=t-e[r],u=o[e[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Xf[u]>>l]=c}else for(a=new Wn(i),r=0;r<i;++r)e[r]&&(a[r]=Xf[o[e[r]-1]++]>>15-e[r]);return a}),qr=new qe(288);for(var Ie=0;Ie<144;++Ie)qr[Ie]=8;for(var Ie=144;Ie<256;++Ie)qr[Ie]=9;for(var Ie=256;Ie<280;++Ie)qr[Ie]=7;for(var Ie=280;Ie<288;++Ie)qr[Ie]=8;var Ja=new qe(32);for(var Ie=0;Ie<32;++Ie)Ja[Ie]=5;var g4=Yi(qr,9,0),v4=Yi(qr,9,1),_4=Yi(Ja,5,0),x4=Yi(Ja,5,1),Eu=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Si=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},Tu=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},qp=function(e){return(e+7)/8|0},cl=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new qe(e.subarray(t,n))},y4=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],tn=function(e,t,n){var i=new Error(t||y4[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,tn),!n)throw i;return i},l_=function(e,t,n,i){var r=e.length,s=i?i.length:0,o=r*8,a=!n,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n;if(!r||h&&!d)return a?new qe(0):n.subarray(0,t.b||0);a&&(n=new qe(r*3));var p=function($t){var te=n.length;if($t>te){var U=new qe(Math.max(te*2,$t));U.set(n),n=U}};do{if(!d){h=Si(e,u,1);var S=Si(e,u+1,3);if(u+=3,S)if(S==1)d=v4,g=x4,v=9,m=5;else if(S==2){var A=Si(e,u,31)+257,R=Si(e,u+10,15)+4,P=A+Si(e,u+5,31)+1;u+=14;for(var w=new qe(P),_=new qe(19),I=0;I<R;++I)_[Hf[I]]=Si(e,u+I*3,7);u+=R*3;for(var N=Eu(_),B=(1<<N)-1,H=Yi(_,N,1),I=0;I<P;){var O=H[Si(e,u,B)];u+=O&15;var M=O>>4;if(M<16)w[I++]=M;else{var W=0,X=0;for(M==16?(X=3+Si(e,u,3),u+=2,W=w[I-1]):M==17?(X=3+Si(e,u,7),u+=3):M==18&&(X=11+Si(e,u,127),u+=7);X--;)w[I++]=W}}var k=w.subarray(0,A),Q=w.subarray(A);v=Eu(k),m=Eu(Q),d=Yi(k,v,1),g=Yi(Q,m,1)}else tn(1);else{var M=qp(u)+4,y=e[M-4]|e[M-3]<<8,C=M+y;if(C>r){l&&tn(0);break}c&&p(f+y),n.set(e.subarray(M,Math.min(C,M+n.length-f)),f),t.b=f+=y,t.p=u=C*8,t.f=h;continue}if(u>o){l&&tn(0);break}}c&&p(f+131072);for(var rt=(1<<v)-1,ot=(1<<m)-1,xt=u;;xt=u){var W=d[Tu(e,u)&rt],gt=W>>4;if(u+=W&15,u>o){l&&tn(0);break}if(W||tn(2),gt<256)n[f++]=gt;else if(gt==256){xt=u,d=null;break}else{var Lt=gt-254;if(gt>264){var I=gt-257,bt=ph[I];Lt=Si(e,u,(1<<bt)-1)+o_[I],u+=bt}var j=g[Tu(e,u)&ot],K=j>>4;j||tn(3),u+=j&15;var Q=m4[K];if(K>3){var bt=mh[K];Q+=Tu(e,u)&(1<<bt)-1,u+=bt}if(u>o){l&&tn(0);break}c&&p(f+131072);var ut=f+Lt;if(f<Q){var Ct=s-Q,Tt=Math.min(Q,ut);for(Ct+f<0&&tn(3);f<Tt;++f)n[f]=i[Ct+f]}for(;f<ut;++f)n[f]=n[f-Q]}}t.l=d,t.p=xt,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h&&(c||f<n.length));return f!=n.length&&a?cl(n,0,f):n.subarray(0,f)},sr=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8},ya=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8,e[i+2]|=n>>16},Au=function(e,t){for(var n=[],i=0;i<e.length;++i)e[i]&&n.push({s:i,f:e[i]});var r=n.length,s=n.slice();if(r<=1){var o=r&&n[0].s,a=new qe(o+1);return a[o]=1,{t:a,l:1}}n.sort(function(A,R){return A.f-R.f}),n.push({s:-1,f:25001});var l=n[0],c=n[1],h=0,u=1,f=2;for(n[0]={s:-1,f:l.f+c.f,l,r:c};u!=r-1;)l=n[n[h].f<n[f].f?h++:f++],c=n[h!=u&&n[h].f<n[f].f?h++:f++],n[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var g=new Wn(d+1),v=Yf(n[u-1],g,0);if(v>t){var i=0,m=0,p=v-t,S=1<<p;for(s.sort(function(R,P){return g[P.s]-g[R.s]||R.f-P.f});i<r;++i){var M=s[i].s;if(g[M]>t)m+=S-(1<<v-g[M]),g[M]=t;else break}for(m>>=p;m>0;){var y=s[i].s;g[y]<t?m-=1<<t-g[y]++-1:++i}for(;i>=0&&m;--i){var C=s[i].s;g[C]==t&&(--g[C],++m)}v=t}return{t:new qe(g),l:v}},Yf=function(e,t,n){return e.s==-1?Math.max(Yf(e.l,t,n+1),Yf(e.r,t,n+1)):t[e.s]=n},Hg=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Wn(++t),i=0,r=e[0],s=1,o=function(l){n[i++]=l},a=1;a<=t;++a)if(e[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=e[a]}return{c:n.subarray(0,i),n:t}},Ma=function(e,t){for(var n=0,i=0;i<t.length;++i)n+=e[i]*t[i];return n},c_=function(e,t,n){var i=n.length,r=qp(t+2);e[r]=i,e[r+1]=i>>8,e[r+2]=e[r]^255,e[r+3]=e[r+1]^255;for(var s=0;s<i;++s)e[r+s+4]=n[s];return(r+4+i)*8},Wg=function(e,t,n,i,r,s,o,a,l,c,h){sr(t,h++,n),++r[256];for(var u=Au(r,15),f=u.t,d=u.l,g=Au(s,15),v=g.t,m=g.l,p=Hg(f),S=p.c,M=p.n,y=Hg(v),C=y.c,A=y.n,R=new Wn(19),P=0;P<S.length;++P)++R[S[P]&31];for(var P=0;P<C.length;++P)++R[C[P]&31];for(var w=Au(R,7),_=w.t,I=w.l,N=19;N>4&&!_[Hf[N-1]];--N);var B=c+5<<3,H=Ma(r,qr)+Ma(s,Ja)+o,O=Ma(r,f)+Ma(s,v)+o+14+3*N+Ma(R,_)+2*R[16]+3*R[17]+7*R[18];if(l>=0&&B<=H&&B<=O)return c_(t,h,e.subarray(l,l+c));var W,X,k,Q;if(sr(t,h,1+(O<H)),h+=2,O<H){W=Yi(f,d,0),X=f,k=Yi(v,m,0),Q=v;var rt=Yi(_,I,0);sr(t,h,M-257),sr(t,h+5,A-1),sr(t,h+10,N-4),h+=14;for(var P=0;P<N;++P)sr(t,h+3*P,_[Hf[P]]);h+=3*N;for(var ot=[S,C],xt=0;xt<2;++xt)for(var gt=ot[xt],P=0;P<gt.length;++P){var Lt=gt[P]&31;sr(t,h,rt[Lt]),h+=_[Lt],Lt>15&&(sr(t,h,gt[P]>>5&127),h+=gt[P]>>12)}}else W=g4,X=qr,k=_4,Q=Ja;for(var P=0;P<a;++P){var bt=i[P];if(bt>255){var Lt=bt>>18&31;ya(t,h,W[Lt+257]),h+=X[Lt+257],Lt>7&&(sr(t,h,bt>>23&31),h+=ph[Lt]);var j=bt&31;ya(t,h,k[j]),h+=Q[j],j>3&&(ya(t,h,bt>>5&8191),h+=mh[j])}else ya(t,h,W[bt]),h+=X[bt]}return ya(t,h,W[256]),h+X[256]},M4=new Yp([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),S4=new qe(0),b4=function(e,t,n,i,r,s){var o=s.z==null?e.length:s.z,a=new qe(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,h=(s.r||0)&7,u=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var f=M4[t-1],d=f>>13,g=f&8191,v=(1<<n)-1,m=s.p||new Wn(32768),p=s.h||new Wn(v+1),S=Math.ceil(n/3),M=2*S,y=function(J){return(e[J]^e[J+1]<<S^e[J+2]<<M)&v},C=new Yp(25e3),A=new Wn(288),R=new Wn(32),P=0,w=0,_=s.i||0,I=0,N=u;_+2<o;++_){var B=y(_),H=_&32767,O=p[B];if(m[H]=O,p[B]=H,u<=_){var W=o-_;if((P>7e3||I>24576)&&(W>423||!c)){h=Wg(e,l,0,C,A,R,w,I,N,_-N,h),I=P=w=0,N=_;for(var X=0;X<286;++X)A[X]=0;for(var X=0;X<30;++X)R[X]=0}var k=2,Q=0,rt=g,ot=H-O&32767;if(W>2&&B==y(_-ot))for(var xt=Math.min(d,W)-1,gt=Math.min(32767,_),Lt=Math.min(258,W);ot<=gt&&--rt&&H!=O;){if(e[_+k]==e[_+k-ot]){for(var bt=0;bt<Lt&&e[_+bt]==e[_+bt-ot];++bt);if(bt>k){if(k=bt,Q=ot,bt>xt)break;for(var j=Math.min(ot,bt-2),K=0,X=0;X<j;++X){var ut=_-ot+X&32767,Ct=m[ut],Tt=ut-Ct&32767;Tt>K&&(K=Tt,O=ut)}}}H=O,O=m[H],ot+=H-O&32767}if(Q){C[I++]=268435456|Wf[k]<<18|Gg[Q];var $t=Wf[k]&31,te=Gg[Q]&31;w+=ph[$t]+mh[te],++A[257+$t],++R[te],u=_+k,++P}else C[I++]=e[_],++A[e[_]]}}for(_=Math.max(_,u);_<o;++_)C[I++]=e[_],++A[e[_]];h=Wg(e,l,c,C,A,R,w,I,N,_-N,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=p,s.p=m,s.i=_)}else{for(var U=Math.max(o,u+c),_=u;_<U;_+=65535){var tt=_+65535;tt>=o&&(l[h/8|0]=c,tt=o),h=c_(l,h+1,e.subarray(_,tt))}s.i=o}return cl(a,0,i+qp(h)+r)},w4=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,i=9;--i;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),E4=function(){var e=-1;return{p:function(t){for(var n=e,i=0;i<t.length;++i)n=w4[n&255^t[i]]^n>>>8;e=n},d:function(){return~e}}},h_=function(){var e=1,t=0;return{p:function(n){for(var i=e,r=t,s=n.length|0,o=0;o!=s;){for(var a=Math.min(o+2655,s);o<a;++o)r+=i+=n[o];i=(i&65535)+15*(i>>16),r=(r&65535)+15*(r>>16)}e=i,t=r},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},u_=function(e,t,n,i,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new qe(s.length+e.length);o.set(s),o.set(e,s.length),e=o,r.w=s.length}return b4(e,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,r)},$p=function(e,t){var n={};for(var i in e)n[i]=e[i];for(var i in t)n[i]=t[i];return n},Vi=function(e,t){return e[t]|e[t+1]<<8},ci=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Ua=function(e,t){return ci(e,t)+ci(e,t+4)*4294967296},je=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},kr=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256},T4=function(e,t){var n=t.level,i=n==0?0:n<6?1:n==9?3:2;if(e[0]=120,e[1]=i<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var r=h_();r.p(t.dictionary),je(e,2,r.d())}},A4=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&tn(6,"invalid zlib data"),(e[1]>>5&1)==1&&tn(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function C4(e,t){return u_(e,t||{},0,0)}function R4(e,t){return l_(e,{i:2},t&&t.out,t&&t.dictionary)}function P4(e,t){t||(t={});var n=h_();n.p(e);var i=u_(e,t,t.dictionary?6:2,4);return T4(i,t),je(i,i.length-4,n.d()),i}function L4(e,t){return l_(e.subarray(A4(e),-4),{i:2},t,t)}var f_=function(e,t,n,i){for(var r in e){var s=e[r],o=t+r,a=i;Array.isArray(s)&&(a=$p(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?n[o]=[s,a]:(n[o+="/"]=[new qe(0),a],f_(s,o,n,i))}},Xg=typeof TextEncoder<"u"&&new TextEncoder,qf=typeof TextDecoder<"u"&&new TextDecoder,I4=0;try{qf.decode(S4,{stream:!0}),I4=1}catch{}var D4=function(e){for(var t="",n=0;;){var i=e[n++],r=(i>127)+(i>223)+(i>239);if(n+r>e.length)return{s:t,r:cl(e,n-1)};r?r==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function Qa(e,t){var n;if(Xg)return Xg.encode(e);for(var i=e.length,r=new qe(e.length+(e.length>>1)),s=0,o=function(c){r[s++]=c},n=0;n<i;++n){if(s+5>r.length){var a=new qe(s+8+(i-n<<1));a.set(r),r=a}var l=e.charCodeAt(n);l<128||t?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++n)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return cl(r,0,s)}function Pc(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(qf)return qf.decode(e);var r=D4(e),s=r.s,n=r.r;return n.length&&tn(8),s}}var U4=function(e,t){return t+30+Vi(e,t+26)+Vi(e,t+28)},N4=function(e,t,n){return t?Pc(e):n?n(e):Pc(e,!0)},F4=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},O4=function(e,t,n){var i=Vi(e,t+28),r=Vi(e,t+30),s=N4(e.subarray(t+46,t+46+i),Vi(e,t+8)&2048,n),o=t+46+i,a=B4(e,o,r,ci(e,t+20),ci(e,t+24),ci(e,t+42)),l=a[0],c=a[1],h=a[2];return[Vi(e,t+10),F4(ci(e,t+12)),l,c,s,o+r+Vi(e,t+32),ci(e,t+38),h]},B4=function(e,t,n,i,r,s){var o=i==4294967295,a=r==4294967295,l=s==4294967295,c=t+n,h=o+a+l;if(h){for(;t+4<c;t+=4+Vi(e,t+2))if(Vi(e,t)==1)return[o?Ua(e,t+4+8*a):i,a?Ua(e,t+4):r,l?Ua(e,t+4+8*(a+o)):s,1]}return[i,r,s,0]},d_=function(e){var t=0;if(e)for(var n in e){var i=e[n].length;t+=i+4}return t>65535&&tn(9),t},$f=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},Yg=function(e,t,n,i,r,s,o,a){var l=i.length,c=a&&a.length,h=n.extra,u=n.size;h&&h[1]&&tn(9),je(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(s<0&&8),e[t++]=r&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&tn(10),je(e,t,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,s>=0){var g=$f(u,s,o);if(g){var v=new qe(g-4);h=$p(h||{},{1:v}),kr(v,0,u),kr(v,8,s),o>=0&&(kr(v,16,o),o=4294967295),u=s=4294967295}je(e,t,n.crc),je(e,t+4,s),je(e,t+8,u)}je(e,t+12,l),je(e,t+14,d_(h)),t+=16,o>=0&&(je(e,t,c),je(e,t+6,n.attrs),je(e,t+10,o),t+=14),e.set(i,t),t+=l;for(var m in h){var p=h[m],S=p.length;je(e,t,+m),je(e,t+2,S),e.set(p,t+4),t+=4+S}return c&&(e.set(a,t),t+=c),t},k4=function(e,t){return e>65535||t>4294967295?98:22},z4=function(e,t,n,i,r,s){(i>65535||s>4294967295)&&(je(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,kr(e,t+24,i),kr(e,t+32,i),kr(e,t+40,r),kr(e,t+48,s),je(e,t+56,117853008),kr(e,t+64,t+n),e[t+72]=1,i=65535,r=s=4294967295,t+=76),je(e,t,101010256),je(e,t+8,i),je(e,t+10,i),je(e,t+12,r),je(e,t+16,s)};function V4(e,t){t||(t={});var n=Object.create(null),i=[];f_(e,"",n,t);var r=0,s=0;for(var o in n){var a=n[o],l=a[0],c=a[1],h=c.level==0?0:8,u=Qa(o),f=u.length,d=c.comment,g=d&&Qa(d),v=g?g.length:0,m=d_(c.extra);f>65535&&tn(11),v>65535&&tn(15);var p=h?C4(l,c):l,S=p.length,M=E4();M.p(l),i.push($p(c,{size:l.length,crc:M.d(),c:p,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:r,compression:h}));var y=30+f+m+$f(l.length,S,-1)+S;s+=y+46+f+m+$f(l.length,S,r)+v,r+=y}for(var C=new qe(s+k4(i.length,r)),A=r,R=s-r,P=0;P<i.length;++P){var u=i[P];C.set(u.c,Yg(C,u.o,u,u.f,u.u,u.c.length,-1)),r=Yg(C,r,u,u.f,u.u,u.c.length,u.o,u.m)}return z4(C,r,0,i.length,R,A),C}function G4(e,t){for(var n=Object.create(null),i=e.length,r=i-22;ci(e,r)!=101010256;--r)(r<0||i-r>65558)&&tn(13);var s=Vi(e,r+8),o=ci(e,r+16);if(ci(e,r-20)==117853008){var a=Ua(e,r-12);ci(e,a)==101075792&&(s=ci(e,a+32),o=Ua(e,a+48))}if(!s)return n;for(var l=t&&t.filter,c=t&&t.filenameDecoder,h=0;h<s;++h){var u=O4(e,o,c),f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=u[5],S=u[6],M=u[7],y=U4(e,M);o=p,(o>i||y+g>i||f==8&&v>g*1032)&&tn(13),(!l||l({name:m,compression:f,mtime:d,attrs:S,size:g,originalSize:v}))&&(f?f==8?n[m]=R4(e.subarray(y,y+g),{out:new qe(v)}):tn(14,"unknown compression type "+f):n[m]=cl(e,y,y+g))}return n}const p_="starry-christmas-gift",m_=1,H4=".xmasgift",g_=60,jf=180*1024*1024,v_=200*1024*1024;function co(e,t){return typeof e=="string"?e.trim().slice(0,t):""}function __(e={}){return{title:co(e.title,40),from:co(e.from,24),to:co(e.to,24),message:co(e.message,180)}}function W4(e){if(typeof e!="string")throw new Error("照片数据不完整");const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(e);if(!t)throw new Error("照片不是可打包的数据");const n=t[1]||"image/jpeg";if(!t[2])return{bytes:Qa(decodeURIComponent(t[3])),mime:n};let i;try{i=atob(t[3])}catch{throw new Error("照片数据损坏")}const r=new Uint8Array(i.length);for(let s=0;s<i.length;s+=1)r[s]=i.charCodeAt(s);return{bytes:r,mime:n}}function X4(e,t="image/jpeg"){let n="";for(let r=0;r<e.length;r+=32768)n+=String.fromCharCode.apply(null,e.subarray(r,r+32768));return`data:${t};base64,${btoa(n)}`}function x_(e,t){return(typeof e=="string"?e.trim().slice(0,100):"")||`gift-photo-${t+1}`}function Y4({photos:e,stationCount:t,meta:n={},videoBytes:i=new Map,maxPhotos:r=g_}){if(!Array.isArray(e))throw new Error("没有可打包的回忆");if(e.length>r)throw new Error(`一棵树最多打包 ${r} 段回忆`);const s={},o=[];let a=0;if(e.forEach((c,h)=>{if(!c||typeof c.src!="string")throw new Error("有一段回忆缺少图片数据");const u=W4(c.src),f=`media/${h}.cover`;s[f]=u.bytes,a+=u.bytes.byteLength;const d={id:x_(c.id,h),caption:co(c.caption,40),kind:c.kind==="video"?"video":"photo",station:Number.isInteger(c.station)?c.station:0,createdAt:Number.isFinite(c.createdAt)?c.createdAt:Date.now(),cover:f,coverType:u.mime};if(c.placement&&Number.isFinite(c.placement.angle)&&Number.isFinite(c.placement.y)&&(d.placement={angle:c.placement.angle,y:c.placement.y}),d.kind==="video"){const g=i.get(c.id)||i.get(String(c.id));if(!g||!g.bytes||g.bytes.byteLength===0)throw new Error(`视频「${d.caption||"未命名"}」没有找到原文件`);const v=`media/${h}.video`;s[v]=g.bytes,d.video=v,d.videoType=typeof g.type=="string"&&g.type?g.type:"video/mp4",a+=g.bytes.byteLength}o.push(d)}),a>jf){const c=Math.round(jf/1024/1024);throw new Error(`礼物媒体超过 ${c} MB，请减少视频数量或换小一点的视频`)}const l={format:p_,version:m_,exportedAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:__(n),photos:o};return s["gift.json"]=Qa(JSON.stringify(l)),V4(s,{level:0})}function q4(e,{maxPhotos:t=g_}={}){if(!(e instanceof Uint8Array)||e.byteLength===0)throw new Error("礼物文件是空的");if(e.byteLength>v_)throw new Error("礼物文件太大，无法在这台设备上打开");let n;try{n=G4(e,{filter:l=>l.name==="gift.json"||/^media\/\d+\.(cover|video)$/.test(l.name)})}catch{throw new Error("这不是一份有效的星夜礼物文件")}const i=n["gift.json"];if(!i)throw new Error("礼物文件里没有树的信息");let r;try{r=JSON.parse(Pc(i))}catch{throw new Error("礼物文件的信息损坏了")}if(!r||r.format!==p_)throw new Error("这不是星夜的礼物文件");if(r.version!==m_)throw new Error("这份礼物来自更新或更旧的版本，暂时打不开");if(!Array.isArray(r.photos))throw new Error("礼物里的回忆列表损坏了");if(r.photos.length>t)throw new Error(`礼物里超过了 ${t} 段回忆`);const s=Number.isInteger(r.stationCount)?Math.max(1,Math.min(10,r.stationCount)):4,o=[];let a=0;if(r.photos.forEach((l,c)=>{if(!l||typeof l!="object")throw new Error("礼物里的回忆不完整");const h=l.kind==="video"?"video":"photo",u=`media/${c}.cover`,f=n[u];if(!f||f.byteLength===0)throw new Error(`第 ${c+1} 段回忆缺少图片`);a+=f.byteLength;const d=X4(f,typeof l.coverType=="string"&&l.coverType.startsWith("image/")?l.coverType:"image/jpeg"),g={id:x_(l.id,c),caption:co(l.caption,40),kind:h,station:Number.isInteger(l.station)&&l.station>=0?l.station:0,createdAt:Number.isFinite(l.createdAt)?l.createdAt:Date.now(),src:d};if(l.placement&&Number.isFinite(l.placement.angle)&&Number.isFinite(l.placement.y)&&(g.placement={angle:l.placement.angle,y:Math.max(1.55,Math.min(7.4,l.placement.y))}),h==="video"){const v=n[`media/${c}.video`];if(!v||v.byteLength===0)throw new Error(`第 ${c+1} 段视频缺少文件`);a+=v.byteLength,g.videoBlob=new Blob([v],{type:typeof l.videoType=="string"&&l.videoType.startsWith("video/")?l.videoType:"video/mp4"})}o.push(g)}),a>jf)throw new Error("礼物里的媒体太大，无法打开");return{meta:__(r.gift),stationCount:s,photos:o}}function $4(e={}){const t=s=>typeof s=="string"?s.replace(/[<>:"/\\|?*\u0000-\u001f]/g,"").trim():"",n=t(e.to).slice(0,16),i=t(e.title).slice(0,20)||"星夜礼物",r=new Date().toISOString().slice(0,10);return`${n?`给${n}-`:""}${i}-${r}${H4}`}const y_="starry-christmas-link-gift",M_=1,j4="https://yukiapi.site/upload",S_="https://yukiapi.site/file/",Kf=60,qg=256*1024*1024,b_=12e4;class ze extends Error{constructor(t,n=0){super(t),this.name="LinkGiftError",this.status=n}}function K4(e){const t=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(e||"");if(!t||!t[2])throw new ze("这张封面没有可上传的数据");return{mime:t[1]||"image/jpeg",base64:t[3]}}function w_(e){const t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i+=1)n[i]=t.charCodeAt(i);return n}function E_(e){let t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode.apply(null,e.subarray(i,i+32768));return btoa(t)}function Z4(e,t){return`data:${t||"image/jpeg"};base64,${E_(e)}`}function J4(e){return e==="image/png"?"png":e==="image/webp"?"webp":e==="image/gif"?"gif":"jpg"}function Q4(e,t){const n=/^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(e||"");let i=0;if(n)if(n[2]){const r=n[3].endsWith("==")?2:n[3].endsWith("=")?1:0;i=Math.max(0,Math.floor(n[3].length*3/4)-r)}else i=n[3].length;return i+(t instanceof Blob?t.size:0)}async function $g(e,t,n=18e4){const i=new FormData;i.append("file",e,t);let r;try{r=await fetch(j4,{method:"POST",body:i,signal:AbortSignal.timeout(n)})}catch(a){throw a?.name==="TimeoutError"||a?.name==="AbortError"?new ze("上传媒体超时了，请换个小一点的照片/视频或稍后重试"):new ze("连不上媒体托管服务，请检查网络后再试")}const s=await r.text();let o=null;try{o=s?JSON.parse(s):null}catch{o=null}if(!r.ok||!o||o.success!==!0||!o.uid){if(r.status===429)throw new ze("媒体上传太快被暂时限流，请等一分钟再试");const a=o&&o.message;throw new ze(typeof a=="string"&&a?`媒体托管服务：${a}`:`媒体托管服务返回 ${r.status}`,r.status)}return`${S_}${encodeURIComponent(o.uid)}`}async function tC({src:e,kind:t,videoBlob:n,id:i="media",onProgress:r}){const s=K4(e);r&&r("cover");const o=await $g(new Blob([w_(s.base64)],{type:s.mime}),`starry-${i}.${J4(s.mime)}`);let a=null;if(t==="video"){if(!(n instanceof Blob)||n.size===0)throw new ze("视频原文件不在内存里，无法上传");r&&r("video"),a=await $g(n,`starry-${i}.${n.type?.includes("webm")?"webm":"mp4"}`)}return{coverUrl:o,videoUrl:a,videoType:a?n?.type||"video/mp4":null}}function eC({photos:e,stationCount:t,meta:n={}}){if(!Array.isArray(e))throw new ze("没有可分享的回忆");if(e.length>Kf)throw new ze(`一棵树最多分享 ${Kf} 段回忆`);return{format:y_,version:M_,createdAt:new Date().toISOString(),stationCount:Number.isInteger(t)&&t>0?t:4,gift:{title:typeof n.title=="string"?n.title.trim().slice(0,40):"",from:typeof n.from=="string"?n.from.trim().slice(0,24):"",to:typeof n.to=="string"?n.to.trim().slice(0,24):"",message:typeof n.message=="string"?n.message.trim().slice(0,180):""},photos:e.map(i=>{if(!i.linkMedia||!i.linkMedia.coverUrl)throw new ze("有一段回忆还没有上传到媒体托管服务");const r={id:typeof i.id=="string"?i.id.slice(0,100):"",caption:typeof i.caption=="string"?i.caption.trim().slice(0,40):"",kind:i.kind==="video"?"video":"photo",station:Number.isInteger(i.station)&&i.station>=0?i.station:0,createdAt:Number.isFinite(i.createdAt)?i.createdAt:Date.now(),coverUrl:i.linkMedia.coverUrl,videoUrl:i.kind==="video"?i.linkMedia.videoUrl:null,videoType:i.kind==="video"?i.linkMedia.videoType||"video/mp4":null};if(i.placement&&Number.isFinite(i.placement.angle)&&Number.isFinite(i.placement.y)&&(r.placement={angle:i.placement.angle,y:i.placement.y}),r.kind==="video"&&!r.videoUrl)throw new ze("有一段视频缺少原文件地址");return r})}}function nC(e){return E_(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function iC(e){const t=e.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-e.length%4)%4);return w_(t)}function rC(e){const t=JSON.stringify(e);if(t.length>1e5)throw new ze("这棵树的信息太长，无法装进一条链接");const n=P4(Qa(t),{level:9}),i=nC(n);if(i.length>b_)throw new ze("这棵树的信息太长，无法装进一条链接");return i}function sC(e){if(typeof e!="string"||!e||e.length>b_||!/^[A-Za-z0-9_-]+$/.test(e))throw new ze("这条礼物链接的格式不正确");let t;try{const n=Pc(L4(iC(e)));t=JSON.parse(n)}catch{throw new ze("这条礼物链接已经损坏，请向发送者重新要一条")}if(!t||t.format!==y_)throw new ze("这条网址不是星夜礼物的链接");if(t.version!==M_)throw new ze("这份礼物的版本和当前页面不一致");if(!Array.isArray(t.photos))throw new ze("礼物里的回忆列表损坏了");if(t.photos.length>Kf)throw new ze("礼物里的回忆数量超出了限制");return t}function oC(e){if(typeof e!="string"||!e.startsWith(S_))throw new ze("礼物里的媒体地址不受支持");return e}async function jg(e){let t;try{t=await fetch(oC(e),{signal:AbortSignal.timeout(18e4)})}catch(n){throw n instanceof ze?n:new ze("下载礼物媒体失败，请检查网络后再试")}if(!t.ok)throw new ze(`礼物媒体下载失败（${t.status}）`);return{bytes:new Uint8Array(await t.arrayBuffer()),type:t.headers.get("content-type")||"application/octet-stream"}}async function aC(e,{onProgress:t}={}){const n=sC(e),i=[],r=n.photos.length;for(let s=0;s<r;s+=1){const o=n.photos[s];if(!o||typeof o!="object")throw new ze("礼物里的回忆不完整");t&&t(s,r);const a=await jg(o.coverUrl),l=o.coverUrl.match(/\.(png|webp|gif)(?:\?|$)/i)?.[1]==="png"?"image/png":a.type.startsWith("image/")?a.type:"image/jpeg",c=Z4(a.bytes,l),h=o.kind==="video"?"video":"photo";let u=null;if(h==="video"){const d=await jg(o.videoUrl),g=o.videoType||d.type||"video/mp4";u=new Blob([d.bytes],{type:g.startsWith("video/")?g:"video/mp4"})}const f={id:typeof o.id=="string"&&o.id?o.id.slice(0,100):`link-photo-${s+1}`,caption:typeof o.caption=="string"?o.caption.slice(0,40):"",kind:h,station:Number.isInteger(o.station)&&o.station>=0?o.station:0,createdAt:Number.isFinite(o.createdAt)?o.createdAt:Date.now(),src:c,videoBlob:u,linkMedia:{coverUrl:o.coverUrl,videoUrl:h==="video"?o.videoUrl:null,videoType:h==="video"?o.videoType||"video/mp4":null}};o.placement&&Number.isFinite(o.placement.angle)&&Number.isFinite(o.placement.y)&&(f.placement={angle:o.placement.angle,y:Math.max(1.55,Math.min(7.4,o.placement.y))}),i.push(f)}return t&&t(r,r),{meta:n.gift||{},stationCount:Number.isInteger(n.stationCount)?n.stationCount:4,photos:i,manifest:n}}function T_(e,t=window.location.origin,n=window.location.pathname){return`${t}${n}#t=${e}`}function A_(e=window.location.hash){try{return new URLSearchParams(String(e||"").replace(/^#/,"")).get("t")||""}catch{return""}}const vt=e=>document.querySelector(e),L={stage:vt("#stage"),boot:vt("#boot"),entrance:vt("#entrance"),entranceError:vt("#entrance-error"),enterCamera:vt("#enter-camera"),enterBrowse:vt("#enter-browse"),enterGift:vt("#enter-gift"),btnUpload:vt("#btn-upload"),btnGift:vt("#btn-gift"),btnMusic:vt("#btn-music"),bgMusic:vt("#bg-music"),btnManage:vt("#btn-manage"),btnFullscreen:vt("#btn-fullscreen"),fileInput:vt("#file-input"),photoCount:vt("#photo-count"),stageHint:vt("#stage-hint"),prevStation:vt("#prev-station"),nextStation:vt("#next-station"),zoomOut:vt("#zoom-out"),zoomIn:vt("#zoom-in"),zoomReadout:vt("#zoom-readout"),cameraPanel:vt("#camera-panel"),cameraIdle:vt("#camera-idle"),cameraLoading:vt("#camera-loading"),cameraLoadingTitle:vt("#camera-loading-title"),cameraLoadingText:vt("#camera-loading-text"),cameraLive:vt("#camera-live"),camStatus:vt("#cam-status"),camMedia:vt("#cam-media"),camVideo:vt("#cam-video"),camCanvas:vt("#cam-canvas"),cameraError:vt("#camera-error"),cameraErrorText:vt("#camera-error-text"),startCamera:vt("#start-camera"),stopCamera:vt("#stop-camera"),retryCamera:vt("#retry-camera"),dismissCameraError:vt("#dismiss-camera-error"),gestureSelection:vt("#gesture-selection"),gestureThumb:vt("#gesture-thumb"),gestureSelectionLabel:vt("#gesture-selection-label"),gestureSelectionHint:vt("#gesture-selection-hint"),gestureSelectionStop:vt("#gesture-selection-stop"),lightbox:vt("#lightbox"),lightboxViewport:vt(".lb-media-viewport"),lightboxImg:vt("#lightbox-img"),lightboxVideo:vt("#lightbox-video"),lightboxCaption:vt("#lightbox-caption"),lightboxCount:vt("#lightbox-count"),lightboxStation:vt("#lightbox-station"),lightboxClose:vt("#lightbox-close"),lightboxPrev:vt("#lightbox-prev"),lightboxNext:vt("#lightbox-next"),lightboxDelete:vt("#lightbox-delete"),manageModal:vt("#manage-modal"),manageList:vt("#manage-list"),manageSummary:vt("#manage-summary"),manageClose:vt("#manage-close"),manageCancel:vt("#manage-cancel"),manageSelectAll:vt("#manage-select-all"),manageDelete:vt("#manage-delete"),giftModal:vt("#gift-modal"),giftClose:vt("#gift-close"),giftCancel:vt("#gift-cancel"),giftSummary:vt("#gift-summary"),giftExport:vt("#gift-export"),giftExportStatus:vt("#gift-export-status"),giftImport:vt("#gift-import"),giftFileInput:vt("#gift-file-input"),giftName:vt("#gift-name"),giftTo:vt("#gift-to"),giftFrom:vt("#gift-from"),giftMessage:vt("#gift-message"),giftNote:vt("#gift-note"),giftCloudCreate:vt("#gift-cloud-create"),giftCloudNew:vt("#gift-cloud-new"),giftCloudResult:vt("#gift-cloud-result"),giftCloudStatus:vt("#gift-cloud-status"),giftLink:vt("#gift-link"),giftCopy:vt("#gift-copy"),dropOverlay:vt("#drop-overlay"),toast:vt("#toast"),fatal:vt("#fatal"),fatalText:vt("#fatal-text")},b={photos:[],stationCount:4,activeStation:0,uiStationCount:0,entranceOpen:!0,cameraPhase:"idle",cameraError:null,lightboxPhotoId:null,lightboxReturnFocus:null,lightboxVideoToken:0,lightboxZoom:1,lightboxPanX:0,lightboxPanY:0,lightboxDrag:null,gestureRotationAccum:0,gestureRotationSign:0,gestureCooldownUntil:0,manageSelection:new Set,manageOpen:!1,giftOpen:!1,giftBusy:!1,giftMeta:null,cloud:null,cloudBusy:!1,cloudPending:!1,treeReplacing:!1,uploadBusy:!1,persistFailed:!1,musicEnabled:!0,hintDismissed:!1,gestureLabel:"",selectedPhotoId:null,debug:new URLSearchParams(window.location.search).has("debug")};let se=null,Yn=null,Kg=null,Zf=null,$r=null,yo=null,ys=null,Na=0,Zg=!1;const lC=4,cC=450,Lc=Yt/16,Jf="starry-night-gift-meta-v1";function Jn(e){return b.photos.find(t=>t.id===e)||null}function xe(e,t=3400){L.toast&&(window.clearTimeout(Kg),L.toast.textContent=e,L.toast.classList.add("is-visible"),Kg=window.setTimeout(()=>{L.toast.classList.remove("is-visible")},t))}function vn(){b.hintDismissed||(b.hintDismissed=!0,L.stageHint.classList.add("is-hidden"),window.clearTimeout(Zf))}function hC(){window.clearTimeout(Zf),!b.hintDismissed&&(Zf=window.setTimeout(()=>vn(),12e3))}function C_(){const e=b.photos.length;L.photoCount.textContent=`${e} 颗回忆星`,Zp()}function R_(e){const t=Math.round(e*100);L.zoomReadout.textContent=`${t}%`,L.zoomReadout.classList.toggle("is-custom",t!==100),L.zoomReadout.setAttribute("aria-label",`当前视图放大 ${t}%，点击恢复 100%`)}const Cu=.22,P_="starry-night-music-v1";let Qf=0;function uC(){try{return window.localStorage.getItem(P_)!=="off"}catch{return!0}}function L_(){try{window.localStorage.setItem(P_,b.musicEnabled?"on":"off")}catch{}}function jp(){if(!L.btnMusic)return;const e=b.musicEnabled;L.btnMusic.classList.toggle("is-on",e),L.btnMusic.classList.toggle("is-off",!e),L.btnMusic.setAttribute("aria-pressed",String(e)),L.btnMusic.setAttribute("aria-label",`背景音乐：${e?"开":"关"}`),L.btnMusic.title=e?"关闭背景音乐":"开启背景音乐"}function td(e,t=900,n=null){const i=L.bgMusic;if(!i)return;const r=++Qf,s=i.volume,o=performance.now(),a=l=>{if(r!==Qf)return;const c=t<=0?1:Math.min(1,(l-o)/t),h=c*c*(3-2*c);i.volume=xn(s+(e-s)*h,0,1),c<1?window.requestAnimationFrame(a):n&&n()};window.requestAnimationFrame(a)}async function gh({force:e=!1}={}){const t=L.bgMusic;if(!t||!b.musicEnabled||b.entranceOpen&&!e)return!1;if(!t.paused)return t.volume<Cu-.02&&td(Cu,500),!0;Qf+=1,t.volume=0;try{await t.play()}catch{return!1}return!b.musicEnabled||b.entranceOpen&&!e?(t.pause(),!1):(td(Cu,1400),!0)}function fC(){const e=L.bgMusic;if(e){if(e.paused){e.volume=0;return}td(0,650,()=>{b.musicEnabled||e.pause()})}}async function I_(){b.musicEnabled=!b.musicEnabled,L_(),jp(),b.musicEnabled?await gh({force:!0})?xe("背景音乐已开启",2200):xe("浏览器暂时不允许播放，点一下页面任意位置就会继续。",3200):(fC(),xe("背景音乐已关闭",2200))}function dC(){L.bgMusic&&(b.musicEnabled=!1,L_(),jp(),xe("背景音乐没有加载成功，已切换为静音。",3800))}function Jg(){b.musicEnabled&&gh({force:!0}).catch(()=>{})}function D_(e,t){C_(),b.lightboxPhotoId&&X_()}function pC(e,t){b.activeStation=e,b.stationCount=t,D_()}function mC(e){R_(e)}function gC(e){im(e)}function Qg(e,t,n){if(!se||!t)return;const i=Jn(e);if(!i||!Number.isFinite(t.angle)||!Number.isFinite(t.y))return;const r=_s(t.angle,Yt),s=xn(t.y,1.55,7.4);i.placement={angle:r,y:s},i.station=sv(r,b.stationCount),se.movePhotoCard(i),n&&!i.sample&&vh(i).then(o=>{o||(b.persistFailed=!0,xe("新位置没保存成功，刷新后这段回忆会回到原处"))})}function Er(){se&&se.setInputEnabled(!b.entranceOpen&&!b.lightboxPhotoId&&!b.manageOpen&&!b.giftOpen)}function ed(){const e=b.photos.length,t=b.manageSelection.size;L.manageSummary.textContent=e===0?"现在还没有回忆星，回到树上添加照片或视频吧。":t>0?`已选 ${t} / ${e} 段回忆`:`共 ${e} 段回忆，勾选后可以一起取下`,L.manageDelete.disabled=t===0,L.manageDelete.textContent=t>0?`取下所选 (${t})`:"取下所选",L.manageSelectAll.disabled=e===0,L.manageSelectAll.textContent=e>0&&t===e?"取消全选":"全选"}function U_(){for(const t of[...b.manageSelection])Jn(t)||b.manageSelection.delete(t);if(L.manageList.replaceChildren(),b.photos.length===0){const t=document.createElement("p");t.className="manage-empty",t.textContent="树上的回忆星都被取下来了，重新添加一段回忆吧。",L.manageList.append(t),ed();return}const e=document.createDocumentFragment();for(const t of b.photos){const n=document.createElement("label");n.className="manage-item",n.dataset.photoId=t.id;const i=document.createElement("input");i.type="checkbox",i.className="manage-check",i.checked=b.manageSelection.has(t.id),i.setAttribute("aria-label",`选择：${t.caption||"我们的回忆"}`);const r=document.createElement("span");r.className="manage-thumb";const s=document.createElement("img");s.src=t.src,s.alt="",s.loading="lazy",s.decoding="async",r.append(s);const o=document.createElement("span");o.className="manage-badge",o.textContent=t.kind==="video"?"视频":"照片",r.append(o);const a=document.createElement("span");a.className="manage-copy";const l=document.createElement("strong");l.textContent=t.caption||"我们的回忆";const c=document.createElement("small");c.textContent=t.kind==="video"?"视频回忆":"照片回忆",a.append(l,c),n.append(i,r,a),n.classList.toggle("is-selected",i.checked),e.append(n)}L.manageList.append(e),ed()}function N_(){b.entranceOpen||(b.lightboxPhotoId&&Ki({restoreFocus:!1}),b.manageOpen=!0,b.manageSelection.clear(),U_(),L.manageModal.classList.add("is-open"),L.manageModal.setAttribute("aria-hidden","false"),Er(),ar(),window.requestAnimationFrame(()=>{L.manageClose.focus({preventScroll:!0})}))}function yr({restoreFocus:e=!0}={}){b.manageOpen&&(b.manageOpen=!1,b.manageSelection.clear(),L.manageModal.classList.remove("is-open"),L.manageModal.setAttribute("aria-hidden","true"),Er(),e&&L.btnManage&&document.contains(L.btnManage)&&L.btnManage.focus({preventScroll:!0}))}function vC(){try{const e=window.localStorage.getItem(Jf);if(!e)return null;const t=JSON.parse(e);if(!t||typeof t!="object")return null;const n={title:typeof t.title=="string"?t.title.trim().slice(0,40):"",from:typeof t.from=="string"?t.from.trim().slice(0,24):"",to:typeof t.to=="string"?t.to.trim().slice(0,24):"",message:typeof t.message=="string"?t.message.trim().slice(0,180):""};return n.title||n.from||n.to||n.message?n:null}catch{return null}}function Kp(e){try{e?window.localStorage.setItem(Jf,JSON.stringify(e)):window.localStorage.removeItem(Jf)}catch{}}function F_(){b.giftMeta=null,Kp(null),Zp()}function Zp(){if(!L.giftNote)return;const e=b.giftMeta;if(!e||b.photos.length===0||!e.title&&!e.from&&!e.to&&!e.message){L.giftNote.replaceChildren(),L.giftNote.classList.add("is-hidden");return}const t=e.from||e.to?`${e.from||"一位朋友"} 送给 ${e.to||"你"}`:e.title||"星夜礼物",n=e.message||(e.from||e.to?e.title:"");L.giftNote.replaceChildren();const i=document.createElement("strong");if(i.textContent=t,L.giftNote.append(i),n){const r=document.createElement("span");r.textContent=n,L.giftNote.append(r)}L.giftNote.classList.remove("is-hidden")}function _C(){const e=b.giftMeta||{};L.giftName.value=e.title||"",L.giftTo.value=e.to||"",L.giftFrom.value=e.from||"",L.giftMessage.value=e.message||"";const t=b.photos.length;L.giftSummary.textContent=t===0?"这棵树现在还没有回忆。先挂上照片或视频，再回来把它包成礼物吧。":`当前有 ${t} 段回忆：照片、视频原文件、位置和标题都会装进礼物文件。`,L.giftExport.textContent=t>0?`保存礼物文件 (${t} 段回忆)`:"保存礼物文件",L.giftExportStatus.textContent="",_n()}function Ms(e,t=null){b.giftBusy=e,L.giftExport.disabled=e,L.giftImport.disabled=e,t!==null&&(L.giftExportStatus.textContent=t),_n()}function nd(){b.entranceOpen||(b.lightboxPhotoId&&Ki({restoreFocus:!1}),b.manageOpen&&yr({restoreFocus:!1}),b.giftOpen=!0,b.cloudMessage="",_C(),L.giftModal.classList.add("is-open"),L.giftModal.setAttribute("aria-hidden","false"),Er(),ar(),window.requestAnimationFrame(()=>{L.giftClose.focus({preventScroll:!0})}))}function Mo({restoreFocus:e=!0}={}){b.giftOpen&&(b.giftBusy||(b.giftOpen=!1,L.giftModal.classList.remove("is-open"),L.giftModal.setAttribute("aria-hidden","true"),Er(),e&&L.btnGift&&document.contains(L.btnGift)&&L.btnGift.focus({preventScroll:!0})))}function O_(){return{title:L.giftName.value.trim().slice(0,40),from:L.giftFrom.value.trim().slice(0,24),to:L.giftTo.value.trim().slice(0,24),message:L.giftMessage.value.trim().slice(0,180)}}async function B_(){if(b.giftBusy)return;if(b.photos.length===0){L.giftExportStatus.textContent="这棵树还是空的，先挂几张照片或视频再送出去吧。";return}const e=b.giftOpen?O_():b.giftMeta||{title:"星夜礼物"};Ms(!0,"正在把照片、视频和祝福装进礼物…");try{const t=new Map;for(const a of b.photos){if(a.kind!=="video")continue;let l=a.videoBlob;if(l instanceof Blob||(l=await Wp(a.id)),!(l instanceof Blob))throw new Error(`视频「${a.caption||"未命名"}」没有找到原文件`);t.set(a.id,{bytes:new Uint8Array(await l.arrayBuffer()),type:l.type||"video/mp4"})}const n=Y4({photos:b.photos,stationCount:b.stationCount,meta:e,videoBytes:t}),i=$4(e),r=new Blob([n],{type:"application/zip"}),s=URL.createObjectURL(r),o=document.createElement("a");o.href=s,o.download=i,o.style.display="none",document.body.append(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),6e4),b.giftMeta=e,Kp(e),Zp(),L.giftExportStatus.textContent=`已保存礼物文件（${b.photos.length} 段回忆）。把它发给${e.to||"对方"}吧。`,xe(`礼物文件已保存 · ${b.photos.length} 段回忆`,4200)}catch(t){const n=t?.message||"礼物打包失败";L.giftExportStatus.textContent=n,xe(n,4600)}finally{Ms(!1)}}function k_(){b.giftBusy||(L.giftFileInput.value="",L.giftFileInput.click())}async function Jp(e){const t=[];let n=0;for(const r of e.photos){if(t.length>=fo){n+=1;continue}try{const s=await kc(r.src),o={...r,image:s,sample:!1,kind:r.kind==="video"?"video":"photo",caption:zc(r.caption||"")||"我们的回忆"};o.kind==="video"&&r.videoBlob instanceof Blob&&(o.videoBlob=r.videoBlob),t.push(o)}catch{n+=1}}if(t.length===0&&e.photos.length>0)throw new Error("礼物里的图片都读不出来，当前这棵树没有改变");b.treeReplacing=!0,b.lightboxPhotoId&&Ki({restoreFocus:!1}),b.manageOpen&&yr({restoreFocus:!1});for(const r of b.photos)r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null),r.sample||await Xp(r.id).catch(()=>{});b.photos=[],b.selectedPhotoId=null,se?.setSelectedPhoto(null),tl(),b.stationCount=Math.max(xc,Math.min(10,Number.isInteger(e.stationCount)?e.stationCount:xc));const i=new Set;for(const r of t){(!r.id||i.has(r.id))&&(r.id=nv("gift")),i.add(r.id);const s=ov(r,b.photos,b.stationCount);if(!s){n+=1;continue}b.photos.push(s.photo),b.stationCount=s.stationCount,await vh(s.photo)||(b.persistFailed=!0)}return b.giftMeta=e.meta&&(e.meta.title||e.meta.from||e.meta.to||e.meta.message)?{...e.meta}:null,Kp(b.giftMeta),ul({focusStation:0,animated:!1}),b.treeReplacing=!1,{added:b.photos.length,failed:n}}async function z_(){const e=L.giftFileInput.files?.[0];if(!(!e||b.giftBusy)){Ms(!0,"正在读取礼物文件…");try{if(e.size>v_)throw new Error("礼物文件太大，无法在这台设备上打开");const t=new Uint8Array(await e.arrayBuffer()),n=q4(t);if(b.photos.length>0&&!window.confirm(`收下这份礼物会替换树上现有的 ${b.photos.length} 段回忆。

如果现有的树也要留着，请先取消并保存一份自己的礼物文件。

继续收下吗？`)){L.giftExportStatus.textContent="已取消，当前这棵树没有改变。";return}hl({updateUrl:!0}),L.giftExportStatus.textContent=`正在把 ${n.photos.length} 段回忆挂上树…`;const i=await Jp(n);Ms(!1),Mo({restoreFocus:!1});const r=n.meta.message||n.meta.title;xe(i.failed>0?`礼物收下了，但有 ${i.failed} 段回忆没能读取`:r?`收到礼物：${r}`:"礼物收下了，星星都挂好了",5200)}catch(t){const n=t?.message||"礼物文件打不开";L.giftExportStatus.textContent=n,Ms(!1),xe(n,4600)}finally{b.giftBusy=!1,L.giftExport.disabled=!1,L.giftImport.disabled=!1,L.giftFileInput.value=""}}}function Qp(e){try{const t=new URL(window.location.href);t.searchParams.delete("tree"),t.hash=e?`t=${e}`:"",window.history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function hl({updateUrl:e=!1}={}){b.cloud=null,b.cloudPending=!1,b.cloudMessage="",e&&Qp(""),_n()}function _n(){if(!L.giftCloudCreate)return;const e=!!(b.cloud&&b.cloud.code);L.giftCloudResult.classList.toggle("is-hidden",!e),L.giftCloudNew.classList.add("is-hidden"),L.giftCloudCreate.textContent=e?"重新生成并复制礼物链接":"生成并复制礼物链接";const t=!!(b.giftBusy||b.cloudBusy);L.giftCloudCreate.disabled=t,L.giftCloudNew.disabled=!0,L.giftCopy.disabled=!e||t,e&&(L.giftLink.value=T_(b.cloud.code)),b.cloudBusy?L.giftCloudStatus.textContent=b.cloudMessage||"正在把照片和视频上传到礼物链接…":b.cloudMessage?L.giftCloudStatus.textContent=b.cloudMessage:e?L.giftCloudStatus.textContent="这是一条礼物快照链接：对方打开即可观看；对方添加照片或视频后，可以再生成一条新链接发回来。":L.giftCloudStatus.textContent=""}async function V_(){if(!b.cloud||!b.cloud.code)return!1;const e=T_(b.cloud.code);let t=!1;try{navigator.clipboard&&navigator.clipboard.writeText&&(await Promise.race([navigator.clipboard.writeText(e),new Promise((n,i)=>window.setTimeout(()=>i(new Error("clipboard timeout")),1200))]),t=!0)}catch{t=!1}if(!t)try{L.giftLink.focus({preventScroll:!0}),L.giftLink.select(),t=document.execCommand("copy")}catch{t=!1}return t}async function t1(e){if(e.videoBlob instanceof Blob)return e.videoBlob;const t=await Wp(e.id);return t instanceof Blob&&(e.videoBlob=t),t instanceof Blob?t:null}function tm(){!b.cloud||!b.cloud.code||(b.cloudMessage="这棵树有新改动。再点「重新生成并复制礼物链接」，对方才能打开看到更新后的树。",b.giftOpen&&_n())}async function id(){if(b.giftBusy||b.cloudBusy)return;if(b.photos.length===0){b.cloudMessage="树上还没有回忆，先挂上照片或视频再生成链接。",_n();return}const e=b.giftOpen?O_():b.giftMeta||{title:"星夜礼物"};Ms(!0),b.cloudBusy=!0,b.cloudMessage="正在准备礼物链接…",_n();try{let t=0;for(const s of b.photos){const o=s.kind==="video"?await t1(s):null;if(s.kind==="video"&&!o)throw new Error(`视频「${s.caption||"未命名"}」没有找到原文件`);t+=Q4(s.src,o)}if(t>qg){const s=Math.round(qg/1024/1024);throw new Error(`一条礼物链接最多装 ${s} MB 的照片和视频（这棵树约 ${(t/1024/1024).toFixed(1)} MB）。更大的视频请用「保存礼物文件」。`)}for(let s=0;s<b.photos.length;s+=1){const o=b.photos[s];if(o.linkMedia&&o.linkMedia.coverUrl&&(o.kind!=="video"||o.linkMedia.videoUrl))continue;b.cloudMessage=`正在上传 ${s+1} / ${b.photos.length} 段回忆…`,_n();const l=o.kind==="video"?await t1(o):null;o.linkMedia=await tC({src:o.src,kind:o.kind,videoBlob:l,id:`${o.id||"memory"}-${s}`,onProgress:c=>{b.cloudMessage=`正在上传 ${s+1} / ${b.photos.length} 段回忆 · ${c==="video"?"视频原文件":"封面"}…`,_n()}})}const n=eC({photos:b.photos.map(s=>({...s,linkMedia:s.linkMedia})),stationCount:b.stationCount,meta:e}),i=rC(n);b.cloud={code:i},Qp(i),b.cloudMessage="正在生成并复制链接…",_n();const r=await V_();b.cloudMessage=`${r?"礼物链接已复制。":"请点上面的输入框或「复制链接」手动复制。"}对方打开就能看到这棵树；对方可以继续添加照片或视频，再重新生成一条新链接发回来。链接里的媒体由第三方匿名文件托管保存，请只发给信任的人。`,xe(r?"在线礼物链接已复制":"在线礼物链接已生成",4200)}catch(t){b.cloudMessage=t?.message||"生成礼物链接失败",xe(b.cloudMessage,5400)}finally{b.cloudBusy=!1,Ms(!1),_n()}}async function e1(){const e=A_();if(!e)return!1;xe("正在打开礼物链接…",1e4);try{const t=await aC(e);return b.photos.length>0&&!window.confirm(`打开这条礼物链接会替换当前浏览器里的 ${b.photos.length} 段回忆。

如果原来的树也要留着，请先取消并保存一份自己的礼物文件。

继续打开吗？`)?(b.cloudMessage="已取消，当前这棵树没有改变。",_n(),!1):(hl({updateUrl:!1}),await Jp(t),b.cloud={code:e},Qp(e),b.cloudMessage="礼物链接已打开。想继续添加就点「添加回忆」；加完后点礼物图标，再「重新生成并复制礼物链接」发出去。",_n(),b.entranceOpen&&Vo(),xe("礼物链接已打开，可以继续添加照片或视频",4400),!0)}catch(t){return b.cloudMessage=t?.message||"这份礼物链接打不开",_n(),xe(`礼物链接打不开：${b.cloudMessage}`,5600),!1}}function G_(){const e=new Set(b.manageSelection);if(e.size===0)return;b.lightboxPhotoId&&Ki({restoreFocus:!1});for(const i of e){const r=Jn(i);r&&(r.sample||Xp(i).catch(()=>{}),r.videoUrl&&(URL.revokeObjectURL(r.videoUrl),r.videoUrl=null))}b.photos=b.photos.filter(i=>!e.has(i.id)),b.stationCount=av(b.photos,b.stationCount),b.photos.length===0?(F_(),hl({updateUrl:!0})):tm(),b.manageSelection.clear(),b.selectedPhotoId&&e.has(b.selectedPhotoId)&&(b.selectedPhotoId=null,se.setSelectedPhoto(null),tl());let t=xn(b.activeStation,0,b.stationCount-1);if(il(b.photos,b.stationCount)[t]===0){const i=lv(b.photos,b.stationCount,t);t=i>=0?i:0}ul({focusStation:t,animated:!0}),yr({restoreFocus:!0}),xe(`已取下 ${e.size} 段回忆`)}function H_(e){L.entranceError.textContent=e,L.entranceError.classList.remove("is-hidden")}function Ic(){L.entranceError.classList.add("is-hidden"),L.entranceError.textContent=""}function ps(e){const t=L.enterCamera.querySelector("span");L.enterCamera.disabled=e,L.enterBrowse.disabled=e,L.enterCamera.classList.toggle("is-busy",e),L.enterCamera.setAttribute("aria-busy",e?"true":"false"),t&&(t.textContent=e?"正在打开摄像头…":"开启手势 · 进入星海")}function Vo(){b.entranceOpen&&(b.entranceOpen=!1,L.entrance.classList.add("is-closed"),L.entrance.setAttribute("aria-hidden","true"),document.body.classList.remove("entrance-open"),document.body.classList.add("ui-reveal"),window.setTimeout(()=>{L.entrance.hidden=!0},900),Er(),hC(),gh().catch(()=>{}))}function em(){return b.cameraPhase==="requesting"||b.cameraPhase==="loading"}async function xC(){if(b.lastCameraStart="entrance",b.cameraPhase==="active"){Vo();return}if(!(em()||!Yn)){Ic(),ps(!0);try{await Yn.start()}catch(e){b.entranceOpen&&H_(n_(e)),ps(!1)}}}async function rd(){if(b.lastCameraStart="panel",!(em()||b.cameraPhase==="active"||!Yn))try{await Yn.start()}catch(e){b.cameraPhase!=="error"&&sd("error",e)}}const yC={idle:L.cameraIdle,loading:L.cameraLoading,live:L.cameraLive,error:L.cameraError};function ro(e,t={}){L.cameraPanel.dataset.state=e;for(const[n,i]of Object.entries(yC))i.classList.toggle("is-hidden",n!==e);e==="loading"&&(t.title&&(L.cameraLoadingTitle.textContent=t.title),t.text&&(L.cameraLoadingText.textContent=t.text))}function tl(){if(!(b.cameraPhase==="active"&&!b.entranceOpen&&!b.lightboxPhotoId)){L.gestureSelection.classList.add("is-hidden");return}L.gestureSelection.classList.remove("is-hidden");const t=b.selectedPhotoId?Jn(b.selectedPhotoId):null,n=b.photos.length===0;if(t){L.gestureThumb.hidden=!1,L.gestureThumb.getAttribute("src")!==t.src&&(L.gestureThumb.src=t.src),L.gestureThumb.alt="";const r=`已标记 · ${t.kind==="video"?"视频 · ":""}${t.caption||"我们的回忆"}`;L.gestureSelectionLabel.textContent!==r&&(L.gestureSelectionLabel.textContent=r);const s=t.kind==="video"?"比个 OK 播放这段视频":"比个 OK 打开这张照片";L.gestureSelectionHint.textContent!==s&&(L.gestureSelectionHint.textContent=s)}else{L.gestureThumb.hidden=!0,L.gestureSelectionLabel.textContent!=="手势后台运行中"&&(L.gestureSelectionLabel.textContent="手势后台运行中");const r=n?"先点右上角「添加回忆」，再用手势打开":"把想看的回忆星移到画面中央";L.gestureSelectionHint.textContent!==r&&(L.gestureSelectionHint.textContent=r)}}function MC(){if(!se)return;if(!(b.cameraPhase==="active"&&!b.entranceOpen&&!b.lightboxPhotoId)){b.selectedPhotoId!==null&&(b.selectedPhotoId=null,se.setSelectedPhoto(null)),tl();return}const t=se.pickCenteredPhoto({currentId:b.selectedPhotoId});t!==b.selectedPhotoId&&(b.selectedPhotoId=t,se.setSelectedPhoto(t)),tl()}function Sa(e){const t=!!e;L.cameraPanel.classList.toggle("is-background",t),L.cameraPanel.setAttribute("aria-hidden","false"),L.cameraPanel.setAttribute("aria-label",t?"摄像头预览，手势在后台识别":"摄像头手势控制"),document.body.classList.toggle("gesture-background",t),t||(b.selectedPhotoId!==null&&(b.selectedPhotoId=null,se&&se.setSelectedPhoto(null)),tl())}function SC(){if(b.cameraPhase!=="active"||b.entranceOpen||b.lightboxPhotoId)return;const e=Jn(b.selectedPhotoId);if(!e){xe(b.photos.length===0?"先点右上角「添加回忆」，把第一颗回忆星挂上去":"先把想看的回忆星移到画面中央，再比 OK");return}im(e.id,{fromGesture:!0})}function ho(e){let t="idle",n="伸出手掌，开始互动";e.hasHand?e.mode==="ok"?(t="ok",n="OK · 正在打开标记的回忆"):e.mode==="zoom-in"?(t="zoom-in",n="一根手指 · 正在放大"):e.mode==="zoom-out"?(t="zoom-out",n="握拳 · 正在缩小"):e.mode==="navigate"?(t="navigate",n=b.lightboxPhotoId?"观看中 · 同时移动照片":"斜着移动 · 同时转动和上下移动"):e.mode==="rotate"?(t="rotate",n=b.lightboxPhotoId?e.twoFinger?"观看中 · 双指左右挥动退出":"观看中 · 左右移动照片":"左右移动 · 转动星夜"):e.mode==="pan"?(t="pan",n=b.lightboxPhotoId?"观看中 · 上下移动照片":"上下移动 · 移动画面"):e.pointerActive?n=b.lightboxPhotoId?"观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出":"左右移动转动 · 上下移动画面":n="左右移动转动 · 握拳缩小":e.hadHand&&(n="把手放回画面里"),L.cameraLive.dataset.gesture=t,n!==b.gestureLabel&&(b.gestureLabel=n,L.camStatus.textContent=n)}function sd(e,t){if(b.cameraPhase=e,e==="requesting"){Sa(!1),ro("loading",{title:"正在唤醒摄像头…",text:"请在浏览器弹窗中允许使用摄像头"}),b.entranceOpen&&(Ic(),ps(!0));return}if(e==="loading"){Sa(!1),ro("loading",{title:"正在准备手势识别…",text:"第一次打开会加载手势模型，请稍等片刻"}),b.entranceOpen&&ps(!0);return}if(e==="active"){b.cameraError=null,ro("live"),Sa(!0),ps(!1),ho({hasHand:!1,hadHand:!1,mode:"idle"}),b.entranceOpen&&(Ic(),Vo()),xe(b.photos.length===0?"手势已在后台运行 · 先点右上角「添加回忆」":"手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开");return}if(e==="error"){const n=n_(t);b.cameraError=n,L.cameraErrorText.textContent=n,Sa(!1),ro("error"),ps(!1),b.entranceOpen?H_(n):xe(n,4600);return}e==="stopped"&&(Sa(!1),ro("idle"),ps(!1),ho({hasHand:!1,hadHand:!1,mode:"idle"}))}function ar(){b.gestureRotationAccum=0,b.gestureRotationSign=0}function n1(e){if(b.manageOpen||b.giftOpen){ar(),ho(e);return}if(b.lightboxPhotoId){const t=b.lightboxZoom>1.0001;e.hasHand&&e.waveTriggered?(b.gestureCooldownUntil=performance.now()+cC,Ki()):e.hasHand&&(e.mode==="zoom-in"||e.mode==="zoom-out")?W_(e.zoom):e.hasHand&&t&&(!e.twoFinger&&e.rotate!==0&&od(-e.rotate/e_.rotateSensitivity,0),e.pan!==0&&od(0,e.pan)),ar(),ho(e);return}if((!e.hasHand||e.resetting||e.paused||performance.now()<b.gestureCooldownUntil)&&ar(),!e.hasHand||performance.now()<b.gestureCooldownUntil){ho(e);return}if(!b.entranceOpen&&e.hasHand)if(e.okTriggered)ar(),SC();else{const t=e.rotate!==0,n=e.pan!==0;t&&(ar(),se.rotateBy(e.rotate)),n&&(ar(),se.panByNormalized(e.pan,1)),!t&&!n&&e.zoom!==1&&(e.mode==="zoom-in"||e.mode==="zoom-out")&&se.zoomBy(e.zoom)}else(!e.hasHand||b.entranceOpen)&&ar();ho(e)}async function bC(){b.photos=[],b.stationCount=xc;const e=await d4();for(const t of e){if(b.photos.length>=fo)break;if(!t||!t.src||b.photos.some(o=>o.id===t.id))continue;let n;try{n=await kc(t.src)}catch{continue}const i=t.kind==="video"?"video":"photo",r={id:t.id,src:t.src,caption:zc(t.caption||"")||"我们的回忆",sample:!1,kind:i,station:t.station,placement:t.placement,createdAt:t.createdAt||Date.now(),image:n};i==="video"&&t.videoBlob instanceof Blob&&(r.videoBlob=t.videoBlob);const s=ov(r,b.photos,b.stationCount);s&&(b.photos.push(s.photo),b.stationCount=s.stationCount)}}function ul({focusStation:e=null,animated:t=!0}={}){se.applyPhotos(b.photos,b.stationCount,{focusStation:e,immediate:!t,preserveStation:!0}),C_()}async function vh(e){if(!e||e.sample)return!0;try{return await p4({id:e.id,caption:e.caption,src:e.src,kind:e.kind==="video"?"video":"photo",station:e.station,placement:e.placement,videoBlob:e.kind==="video"?e.videoBlob:null,createdAt:e.createdAt}),b.cloud&&b.cloud.code&&!b.treeReplacing&&tm(),!0}catch{return!1}}async function nm(e){const t=Array.from(e||[]);if(t.length===0)return;if(b.uploadBusy){xe("正在把回忆藏进星星，稍等一下…");return}const n=t.filter(f=>WE(f));if(n.length===0){xe("这些文件不是图片或视频，换 JPG / PNG / WebP / MP4 / WebM 试试。");return}const i=Math.max(0,fo-b.photos.length);if(i===0){xe(`星海里已经藏满 ${fo} 段回忆啦，点开一颗星星可以把它取下来。`,4600);return}b.uploadBusy=!0,b.persistFailed=!1,L.btnUpload.disabled=!0;let r=n,s=0;r.length>i&&(s=r.length-i,r=r.slice(0,i));const o=[];let a=0,l="";for(const f of r){if(b.photos.length>=fo){s+=1;continue}try{const d=await $E(f),g=await kc(d.src),v=rv(b.photos,b.stationCount);if(!v){s+=1;continue}const m={id:nv("memory"),src:d.src,caption:d.caption,sample:!1,kind:d.kind==="video"?"video":"photo",station:v.station,createdAt:d.createdAt,image:g};m.kind==="video"&&(m.videoBlob=d.videoBlob),b.photos.push(m),b.stationCount=v.stationCount,o.push(m),await vh(m)||(b.persistFailed=!0)}catch(d){a+=1,!l&&d?.message&&(l=d.message)}}if(b.uploadBusy=!1,L.btnUpload.disabled=!1,o.length===0){l?xe(`${l}。试试 JPG / PNG / WebP / MP4 / WebM 格式。`,4600):xe("这些回忆没有添加成功，再试一次吧。");return}b.lightboxPhotoId&&Ki(),b.entranceOpen&&(Ic(),Vo()),ul({focusStation:o[0].station,animated:!0});const c=o.map(f=>f.id);se.launchPhotoMeteors(c,{startDelay:.3,stagger:c.length>8?.14:.22});const h=[];a>0&&h.push(`${a} 项读取失败${l?`（${l}）`:""}`),s>0&&h.push(`${s} 项超出容量未添加`),b.persistFailed&&h.push("浏览器没有保存成功，刷新后需要重新添加");let u=o.length===1?"流星划过 · 回忆正落进星星里":`流星划过 · ${o.length} 段回忆正落进星星里`;h.length>0&&(u+=`（${h.join("，")}）`),xe(u,4600)}function Ps(){if(window.clearTimeout($r),$r=null,!yo)return;const e=Jn(yo);if(yo=null,!e)return;const t=(L.lightboxCaption.value.trim()||"我们的回忆").slice(0,wf);e.caption=t,b.lightboxPhotoId===e.id&&(L.lightboxCaption.value=t,L.lightboxImg.alt=t,e.kind==="video"&&L.lightboxVideo.setAttribute("aria-label",t||"视频")),se&&se.syncPhotoCards(b.photos,b.stationCount),e.sample||vh(e).then(n=>{n||xe("标题改好了，但浏览器没有保存成功。",3e3)})}function _h(){const e=b.lightboxZoom,t=e>1.0001;if(t&&L.lightboxViewport){const{width:i,height:r}=L.lightboxViewport.getBoundingClientRect(),s=Math.max(0,i*(e-1)/2),o=Math.max(0,r*(e-1)/2);b.lightboxPanX=xn(b.lightboxPanX,-s,s),b.lightboxPanY=xn(b.lightboxPanY,-o,o)}else b.lightboxPanX=0,b.lightboxPanY=0;const n=t?`translate3d(${b.lightboxPanX.toFixed(2)}px, ${b.lightboxPanY.toFixed(2)}px, 0) scale(${e})`:"";L.lightboxImg&&(L.lightboxImg.style.transform=n),L.lightboxVideo&&(L.lightboxVideo.style.transform=n),L.lightboxViewport?.classList.toggle("is-zoomed",t)}function xh(){b.lightboxZoom=1,b.lightboxPanX=0,b.lightboxPanY=0,b.lightboxDrag=null,L.lightboxViewport?.classList.remove("is-panning"),_h()}function W_(e){!b.lightboxPhotoId||!Number.isFinite(e)||e<=0||(b.lightboxZoom=xn(b.lightboxZoom*e,1,lC),_h())}function od(e,t){if(!b.lightboxPhotoId||b.lightboxZoom<=1.0001||!Number.isFinite(e)||!Number.isFinite(t))return;const n=L.lightboxViewport?.getBoundingClientRect();n&&(b.lightboxPanX+=e*n.width,b.lightboxPanY+=t*n.height,_h())}function wC(e){if(!(!b.lightboxPhotoId||b.lightboxZoom<=1.0001)&&!(e.pointerType==="mouse"&&e.button!==0)){b.lightboxDrag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,panX:b.lightboxPanX,panY:b.lightboxPanY},L.lightboxViewport?.classList.add("is-panning");try{L.lightboxImg.setPointerCapture(e.pointerId)}catch{}e.preventDefault()}}function EC(e){const t=b.lightboxDrag;!t||t.pointerId!==e.pointerId||(b.lightboxPanX=t.panX+e.clientX-t.startX,b.lightboxPanY=t.panY+e.clientY-t.startY,_h(),e.preventDefault())}function i1(e){const t=b.lightboxDrag;if(!(!t||t.pointerId!==e.pointerId)){b.lightboxDrag=null,L.lightboxViewport?.classList.remove("is-panning");try{L.lightboxImg.releasePointerCapture(e.pointerId)}catch{}}}function X_(){if(!b.lightboxPhotoId)return;const e=Jn(b.lightboxPhotoId);if(!e)return;const t=b.photos.findIndex(i=>i.id===e.id);L.lightboxCount.textContent=`${t+1} / ${b.photos.length}`,L.lightboxStation.textContent=e.kind==="video"?"视频回忆":"照片回忆";const n=b.photos.length<=1;L.lightboxPrev.disabled=n,L.lightboxNext.disabled=n}function yh({clearSource:e=!1}={}){const t=L.lightboxVideo;t&&(t.pause(),e&&(t.getAttribute("src")&&(t.removeAttribute("src"),t.removeAttribute("poster"),t.load()),t.dataset.photoId="",t.hidden=!0))}function ad(e){L.lightboxVideo.hidden=!0,L.lightboxImg.hidden=!1,L.lightboxImg.src!==e.src&&(L.lightboxImg.src=e.src),L.lightboxImg.alt=e.caption||"视频封面"}async function TC(e){const t=++b.lightboxVideoToken;yh({clearSource:!0}),L.lightboxImg.hidden=!0,L.lightboxVideo.hidden=!1,L.lightboxVideo.dataset.photoId=e.id,L.lightboxVideo.poster=e.src;try{let n=e.videoBlob;if(n instanceof Blob||(n=await Wp(e.id),n instanceof Blob&&(e.videoBlob=n)),t!==b.lightboxVideoToken||b.lightboxPhotoId!==e.id)return;if(!(n instanceof Blob)){ad(e),xe("这段视频的文件没有找到，只能先看封面。",3600);return}e.videoUrl||(e.videoUrl=URL.createObjectURL(n)),L.lightboxVideo.src=e.videoUrl,L.lightboxVideo.load();const i=L.lightboxVideo.play?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{t===b.lightboxVideoToken&&b.lightboxPhotoId===e.id&&(ad(e),xe("这段视频暂时无法播放，只能看到封面。",3600))}}function Y_(){if(!b.lightboxPhotoId)return;const e=Jn(b.lightboxPhotoId);e&&(e.kind==="video"?(L.lightbox.setAttribute("aria-label","查看视频"),L.lightboxVideo.setAttribute("aria-label",e.caption||"视频"),TC(e)):(b.lightboxVideoToken+=1,yh({clearSource:!0}),L.lightbox.setAttribute("aria-label","查看照片"),L.lightboxVideo.setAttribute("aria-label","视频"),L.lightboxImg.hidden=!1,L.lightboxImg.src!==e.src&&(L.lightboxImg.src=e.src),L.lightboxImg.alt=e.caption||"照片"),L.lightboxCaption.value=e.caption||"我们的回忆",L.lightboxCaption.title="点击可以修改回忆标题",X_())}function im(e,{fromGesture:t=!1}={}){!Jn(e)||b.entranceOpen||(b.manageOpen&&yr({restoreFocus:!1}),Ps(),b.lightboxPhotoId=e,xh(),b.lightboxReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,Y_(),window.clearTimeout(ys),L.lightbox.classList.toggle("from-gesture",t),L.lightbox.classList.add("is-open"),t&&(ys=window.setTimeout(()=>{L.lightbox.classList.remove("from-gesture"),ys=null},700)),L.lightbox.setAttribute("aria-hidden","false"),Er(),vn(),window.requestAnimationFrame(()=>{L.lightboxClose.focus({preventScroll:!0})}))}function Ki({restoreFocus:e=!0,skipCaption:t=!1}={}){if(b.lightboxPhotoId){if(t||Ps(),window.clearTimeout($r),$r=null,yo=null,b.lightboxPhotoId=null,b.lightboxVideoToken+=1,xh(),yh({clearSource:!0}),L.lightboxImg.hidden=!1,window.clearTimeout(ys),ys=null,L.lightbox.classList.remove("is-open","from-gesture"),L.lightbox.setAttribute("aria-hidden","true"),document.activeElement===L.lightboxCaption&&L.lightboxCaption.blur(),Er(),e&&b.lightboxReturnFocus&&document.contains(b.lightboxReturnFocus)){const n=b.lightboxReturnFocus;typeof n.focus=="function"&&n.focus({preventScroll:!0})}b.lightboxReturnFocus=null}}function el(e){if(!b.lightboxPhotoId)return;Ps();const t=b.photos.findIndex(i=>i.id===b.lightboxPhotoId);if(t<0||b.photos.length===0)return;const n=(t+e+b.photos.length)%b.photos.length;b.lightboxPhotoId=b.photos[n].id,xh(),Y_(),L.lightboxCaption.blur(),Jn(b.lightboxPhotoId)?.kind==="video"&&L.lightboxClose.focus({preventScroll:!0})}function q_(){const e=b.lightboxPhotoId;if(!e)return;const t=Jn(e);if(!t)return;window.clearTimeout($r),$r=null,yo=null,b.photos=b.photos.filter(r=>r.id!==e),t.sample||Xp(e).catch(()=>{}),b.stationCount=av(b.photos,b.stationCount),b.lightboxPhotoId=null,b.lightboxVideoToken+=1,xh(),yh({clearSource:!0}),t.videoUrl&&(URL.revokeObjectURL(t.videoUrl),t.videoUrl=null),window.clearTimeout(ys),ys=null,L.lightbox.classList.remove("is-open","from-gesture"),L.lightbox.setAttribute("aria-hidden","true"),document.activeElement===L.lightboxCaption&&L.lightboxCaption.blur(),Er();let n=xn(b.activeStation,0,b.stationCount-1);if(il(b.photos,b.stationCount)[n]===0){const r=lv(b.photos,b.stationCount,n);n=r>=0?r:0}b.photos.length===0&&(F_(),hl({updateUrl:!0})),ul({focusStation:n,animated:!0}),b.photos.length>0&&tm(),xe(b.photos.length===0?"回忆已取下，可以随时添上新的回忆星":"这段回忆已从星星里取回")}function AC(){const e=Jn(b.lightboxPhotoId);e&&(yo=e.id,window.clearTimeout($r),$r=window.setTimeout(()=>Ps(),420))}function CC(e){e.key==="Enter"&&(e.preventDefault(),L.lightboxCaption.blur(),Ps())}function RC(){L.prevStation.addEventListener("click",()=>{se.rotateBy(Lc),vn()}),L.nextStation.addEventListener("click",()=>{se.rotateBy(-Lc),vn()}),L.zoomOut.addEventListener("click",()=>{se.zoomBy(1/1.16),vn()}),L.zoomIn.addEventListener("click",()=>{se.zoomBy(1.16),vn()}),L.zoomReadout.addEventListener("click",()=>{se.resetZoom(),vn()}),L.btnUpload.addEventListener("click",()=>{L.fileInput.click()}),L.fileInput.addEventListener("change",()=>{const e=L.fileInput.files;e&&e.length>0&&nm(e),L.fileInput.value=""}),L.enterCamera.addEventListener("click",xC),L.enterBrowse.addEventListener("click",()=>{em()||Vo()}),L.startCamera.addEventListener("click",rd),L.retryCamera.addEventListener("click",rd),L.stopCamera.addEventListener("click",()=>Yn?.stop()),L.gestureSelectionStop.addEventListener("click",()=>Yn?.stop()),L.dismissCameraError.addEventListener("click",()=>{b.cameraPhase="idle",b.cameraError=null,ro("idle")}),L.btnManage.addEventListener("click",N_),L.manageClose.addEventListener("click",()=>yr()),L.manageCancel.addEventListener("click",()=>yr()),L.manageDelete.addEventListener("click",G_),L.manageSelectAll.addEventListener("click",()=>{const e=b.photos.length>0&&b.manageSelection.size===b.photos.length;b.manageSelection=e?new Set:new Set(b.photos.map(t=>t.id)),U_()}),L.manageList.addEventListener("change",e=>{const t=e.target instanceof HTMLElement?e.target.closest(".manage-check"):null;if(!t)return;const n=t.closest(".manage-item"),i=n?.dataset.photoId;i&&(t.checked?b.manageSelection.add(i):b.manageSelection.delete(i),n.classList.toggle("is-selected",t.checked),ed())}),L.manageModal.addEventListener("click",e=>{e.target===L.manageModal&&yr()}),L.btnGift.addEventListener("click",nd),L.enterGift.addEventListener("click",()=>{b.entranceOpen&&Vo(),nd()}),L.giftClose.addEventListener("click",()=>Mo()),L.giftCancel.addEventListener("click",()=>Mo()),L.giftModal.addEventListener("click",e=>{e.target===L.giftModal&&Mo()}),L.giftExport.addEventListener("click",B_),L.giftImport.addEventListener("click",k_),L.giftFileInput.addEventListener("change",z_),L.giftCloudCreate.addEventListener("click",()=>id()),L.giftCloudNew.addEventListener("click",()=>id()),L.giftCopy.addEventListener("click",async()=>{const e=await V_();b.cloud&&(b.cloudMessage=e?"链接已复制。这是当前树的快照；对方添加后需要再生成一条新链接发回来。":"浏览器没有允许自动复制，请点上面的输入框手动复制。",_n())}),L.btnMusic.addEventListener("click",I_),L.bgMusic?.addEventListener("error",dC),document.addEventListener("pointerdown",Jg,{passive:!0}),document.addEventListener("keydown",Jg),L.btnFullscreen.addEventListener("click",$_),document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;L.btnFullscreen.title=e?"退出全屏":"全屏",L.btnFullscreen.setAttribute("aria-label",e?"退出全屏":"切换全屏")}),L.lightboxClose.addEventListener("click",()=>Ki()),L.lightboxPrev.addEventListener("click",()=>el(-1)),L.lightboxNext.addEventListener("click",()=>el(1)),L.lightboxDelete.addEventListener("click",q_),L.lightboxCaption.addEventListener("input",AC),L.lightboxCaption.addEventListener("keydown",CC),L.lightboxCaption.addEventListener("blur",Ps),L.lightboxImg.addEventListener("pointerdown",wC),L.lightboxImg.addEventListener("pointermove",EC),L.lightboxImg.addEventListener("pointerup",i1),L.lightboxImg.addEventListener("pointercancel",i1),L.lightboxVideo.addEventListener("error",()=>{if(!L.lightboxVideo.getAttribute("src")||L.lightboxVideo.hidden)return;const e=Jn(b.lightboxPhotoId);!e||e.kind!=="video"||(b.lightboxVideoToken+=1,ad(e),xe("这段视频在当前浏览器里播放不了，只能看到封面。",3600))}),L.lightbox.addEventListener("click",e=>{e.target===L.lightbox&&Ki()}),L.stage.addEventListener("pointerdown",vn,!0),L.stage.addEventListener("wheel",vn,{capture:!0,passive:!0}),window.addEventListener("keydown",PC),window.addEventListener("dragenter",IC),window.addEventListener("dragover",DC),window.addEventListener("dragleave",UC),window.addEventListener("drop",NC),window.addEventListener("beforeunload",()=>Yn?.stop())}function PC(e){const t=e.target,n=t instanceof HTMLElement&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable||t===L.lightboxVideo);if(b.giftOpen){e.key==="Escape"&&(e.preventDefault(),Mo());return}if(b.manageOpen){e.key==="Escape"&&(e.preventDefault(),yr());return}if(b.lightboxPhotoId){if(e.key==="Escape"){e.preventDefault(),Ki();return}if(n)return;if(e.key==="c"||e.key==="C"){if(e.repeat)return;b.cameraPhase==="active"&&Yn?.stop();return}e.key==="ArrowLeft"?(e.preventDefault(),el(-1)):e.key==="ArrowRight"&&(e.preventDefault(),el(1));return}if(!(b.entranceOpen||n)&&!(e.ctrlKey||e.metaKey||e.altKey))if(e.key==="ArrowLeft")e.preventDefault(),se.rotateBy(Lc),vn();else if(e.key==="ArrowRight")e.preventDefault(),se.rotateBy(-Lc),vn();else if(e.key==="+"||e.key==="="){if(e.repeat)return;e.preventDefault(),se.zoomBy(1.16),vn()}else if(e.key==="-"||e.key==="_"){if(e.repeat)return;e.preventDefault(),se.zoomBy(1/1.16),vn()}else if(e.key==="ArrowUp")e.preventDefault(),se.panByWorld(-.38),vn();else if(e.key==="ArrowDown")e.preventDefault(),se.panByWorld(.38),vn();else if(e.key==="0")LC();else if(e.key==="u"||e.key==="U")e.repeat||L.fileInput.click();else if(e.key==="c"||e.key==="C"){if(e.repeat)return;b.cameraPhase==="active"?Yn?.stop():rd()}else(e.key==="f"||e.key==="F")&&(e.repeat||$_())}function LC(){se.resetZoom(),vn()}async function $_(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{xe("当前浏览器没有允许进入全屏。")}}function rm(e){const t=e.dataTransfer?.types;return!!t&&Array.from(t).includes("Files")}function IC(e){rm(e)&&(e.preventDefault(),Na+=1,document.body.classList.add("is-dragging"))}function DC(e){rm(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))}function UC(e){rm(e)&&(Na=Math.max(0,Na-1),Na===0&&document.body.classList.remove("is-dragging"))}function NC(e){e.dataTransfer&&(e.preventDefault(),Na=0,document.body.classList.remove("is-dragging"),!(b.giftOpen||b.manageOpen)&&e.dataTransfer.files&&e.dataTransfer.files.length>0&&nm(e.dataTransfer.files))}function FC(e){console.error(e),L.boot&&(L.boot.classList.add("is-done"),L.boot.hidden=!0),L.fatal.classList.remove("is-hidden"),e&&/webgl|context/i.test(String(e.message))&&(L.fatalText.textContent="这个浏览器无法启动 3D 场景。请换用较新的 Edge、Chrome 或 Safari，并确认已开启硬件加速。")}function OC(){if(Zg)return;Zg=!0;let e=performance.now();const t=n=>{window.requestAnimationFrame(t);const i=Math.min(.05,Math.max(0,(n-e)/1e3));e=n,Yn?.update(n),se.update(i,n/1e3,n),se.render(),MC()};window.requestAnimationFrame(t)}async function BC(){b.musicEnabled=uC(),jp(),await bC();const e=A_();b.giftMeta=vC(),b.cloud=null;const t=b.stationCount;se=new IT(L.stage,{onStationChange:pC,onPhotoClick:gC,onPhotoMove:Qg,onZoomChange:mC}),Yn=new h4({video:L.camVideo,canvas:L.camCanvas,onFrame:n1,onPhase:sd,onVideoSize:(n,i)=>{L.camMedia.style.aspectRatio=`${n} / ${i}`},onError:n=>{sd("error",n)}}),Yn.setPreviewEnabled(!1),RC(),b.stationCount=t,se.applyPhotos(b.photos,t,{focusStation:0,immediate:!0,preserveStation:!1}),b.activeStation=se.stationIndex,b.stationCount=se.stationCount,b.uiStationCount=0,D_(b.stationCount,b.activeStation),R_(se.targetScale),Er(),OC(),_n(),window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{L.boot.classList.add("is-done"),window.setTimeout(()=>{L.boot.hidden=!0},900)})}),b.debug&&(window.__xmas={stage:se,camera:Yn,state:b,dom:L,refreshPhotos:ul,handleFiles:nm,openLightbox:im,closeLightbox:Ki,navigateLightbox:el,removeCurrentPhoto:q_,finalizeCaption:Ps,openManageModal:N_,closeManageModal:yr,deleteSelectedPhotos:G_,openGiftModal:nd,closeGiftModal:Mo,exportGift:B_,pickGiftFile:k_,handleGiftFileInput:z_,replaceTreeWithGift:Jp,handleCloudCreate:id,hydrateCloudFromUrl:e1,clearCloudState:hl,updateCloudUi:_n,toggleMusic:I_,startMusicIfEnabled:gh,zoomLightboxBy:W_,panLightboxByNormalized:od,handleGestureFrame:n1,handlePhotoMove:Qg}),e&&window.setTimeout(()=>{e1().catch(()=>{})},80)}BC().catch(FC);
