(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qu="180",K_=0,Kd=1,Z_=2,I0=1,D0=2,ji=3,os=0,_n=1,Nn=2,es=0,ys=1,Ae=2,Zd=3,Jd=4,J_=5,Xs=100,Q_=101,t2=102,e2=103,n2=104,i2=200,s2=201,r2=202,o2=203,Nh=204,Fh=205,a2=206,l2=207,c2=208,h2=209,u2=210,f2=211,d2=212,p2=213,m2=214,Oh=0,Bh=1,kh=2,Zr=3,zh=4,Vh=5,Hh=6,Gh=7,U0=0,g2=1,_2=2,Ms=0,N0=1,F0=2,O0=3,tf=4,B0=5,k0=6,z0=7,V0=300,Jr=301,Qr=302,Pl=303,Wh=304,Kl=306,oa=1e3,js=1001,Xh=1002,Fn=1003,v2=1004,La=1005,Qn=1006,Nc=1007,Qi=1008,Oi=1009,H0=1010,G0=1011,aa=1012,ef=1013,er=1014,Ii=1015,Ni=1016,nf=1017,sf=1018,la=1020,W0=35902,X0=35899,Y0=1021,q0=1022,gi=1023,ca=1026,ha=1027,rf=1028,of=1029,j0=1030,af=1031,lf=1033,vl=33776,xl=33777,yl=33778,Ml=33779,Yh=35840,qh=35841,jh=35842,$h=35843,Kh=36196,Zh=37492,Jh=37496,Qh=37808,tu=37809,eu=37810,nu=37811,iu=37812,su=37813,ru=37814,ou=37815,au=37816,lu=37817,cu=37818,hu=37819,uu=37820,fu=37821,du=36492,pu=36494,mu=36495,gu=36283,_u=36284,vu=36285,xu=36286,x2=3200,y2=3201,$0=0,M2=1,_s="",mn="srgb",to="srgb-linear",Ll="linear",xe="srgb",ur=7680,Qd=519,S2=512,b2=513,E2=514,K0=515,w2=516,T2=517,A2=518,C2=519,yu=35044,tp="300 es",Di=2e3,Il=2001;class _o{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ep=1234567;const Zo=Math.PI/180,ua=180/Math.PI;function Fi(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function ie(e,t,n){return Math.max(t,Math.min(n,e))}function cf(e,t){return(e%t+t)%t}function R2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function P2(e,t,n){return e!==t?(n-e)/(t-e):0}function Jo(e,t,n){return(1-n)*e+n*t}function L2(e,t,n,i){return Jo(e,t,1-Math.exp(-n*i))}function I2(e,t=1){return t-Math.abs(cf(e,t*2)-t)}function D2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function U2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function N2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function F2(e,t){return e+Math.random()*(t-e)}function O2(e){return e*(.5-Math.random())}function B2(e){e!==void 0&&(ep=e);let t=ep+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function k2(e){return e*Zo}function z2(e){return e*ua}function V2(e){return(e&e-1)===0&&e!==0}function H2(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function G2(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function W2(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*g,l*f,a*c);break;case"YXY":e.set(l*f,a*h,l*g,a*c);break;case"ZYZ":e.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ye(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const hf={DEG2RAD:Zo,RAD2DEG:ua,generateUUID:Fi,clamp:ie,euclideanModulo:cf,mapLinear:R2,inverseLerp:P2,lerp:Jo,damp:L2,pingpong:I2,smoothstep:D2,smootherstep:U2,randInt:N2,randFloat:F2,randFloatSpread:O2,seededRandom:B2,degToRad:k2,radToDeg:z2,isPowerOfTwo:V2,ceilPowerOfTwo:H2,floorPowerOfTwo:G2,setQuaternionFromProperEuler:W2,normalize:ye,denormalize:mi};class ot{constructor(t=0,n=0){ot.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vo{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=g,t[n+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),T=Math.atan2(A,p*M);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}const v=a*M;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[n]=a*g+h*u+l*f-c*d,t[n+1]=l*g+h*d+c*u-a*f,t[n+2]=c*g+h*f+a*d-l*u,t[n+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,n=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(np.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(np.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fc=new R,np=new vo;class ee{constructor(t,n,i,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],y=s[4],v=s[7],A=s[2],T=s[5],C=s[8];return r[0]=o*_+a*M+l*A,r[3]=o*m+a*y+l*T,r[6]=o*p+a*v+l*C,r[1]=c*_+h*M+u*A,r[4]=c*m+h*y+u*T,r[7]=c*p+h*v+u*C,r[2]=d*_+f*M+g*A,r[5]=d*m+f*y+g*T,r[8]=d*p+f*v+g*C,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=n*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*n-s*l)*_,t[5]=(s*r-a*n)*_,t[6]=f*_,t[7]=(i*l-c*n)*_,t[8]=(o*n-i*r)*_,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Oc.makeScale(t,n)),this}rotate(t){return this.premultiply(Oc.makeRotation(-t)),this}translate(t,n){return this.premultiply(Oc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oc=new ee;function Z0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Dl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function X2(){const e=Dl("canvas");return e.style.display="block",e}const ip={};function fa(e){e in ip||(ip[e]=!0,console.warn(e))}function Y2(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const sp=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q2(){const e={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Ll:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[to]:{primaries:t,whitePoint:i,transfer:Ll,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),e}const ue=q2();function ns(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Gr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let fr;class j2{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Dl("canvas")),fr.width=t.width,fr.height=t.height;const s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Dl("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ns(n[i]/255)*255):n[i]=ns(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $2=0;class uf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$2++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bc(s[o].image)):r.push(Bc(s[o]))}else r=Bc(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function Bc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?j2.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let K2=0;const kc=new R;class un extends _o{constructor(t=un.DEFAULT_IMAGE,n=un.DEFAULT_MAPPING,i=js,s=js,r=Qn,o=Qi,a=gi,l=Oi,c=un.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=Fi(),this.name="",this.source=new uf(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==V0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case Xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case Xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=V0;un.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,n=0,i=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,v=(f+1)/2,A=(p+1)/2,T=(h+d)/4,C=(u+_)/4,D=(g+m)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=C/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=D/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=D/r),this.set(i,s,r,n),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this.w=ie(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this.w=ie(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Z2 extends _o{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new be(0,0,t,n),this.scissorTest=!1,this.viewport=new be(0,0,t,n);const s={width:t,height:n,depth:i.depth},r=new un(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},t.textures[n].image);this.textures[n].source=new uf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Z2{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class J0 extends un{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class J2 extends un{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rr{constructor(t=new R(1/0,1/0,1/0),n=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(hi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(hi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=hi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),Da.subVectors(this.max,Lo),dr.subVectors(t.a,Lo),pr.subVectors(t.b,Lo),mr.subVectors(t.c,Lo),hs.subVectors(pr,dr),us.subVectors(mr,pr),Ns.subVectors(dr,mr);let n=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ns.z,Ns.y,hs.z,0,-hs.x,us.z,0,-us.x,Ns.z,0,-Ns.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ns.y,Ns.x,0];return!zc(n,dr,pr,mr,Da)||(n=[1,0,0,0,1,0,0,0,1],!zc(n,dr,pr,mr,Da))?!1:(Ua.crossVectors(hs,us),n=[Ua.x,Ua.y,Ua.z],zc(n,dr,pr,mr,Da))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gi=[new R,new R,new R,new R,new R,new R,new R,new R],hi=new R,Ia=new rr,dr=new R,pr=new R,mr=new R,hs=new R,us=new R,Ns=new R,Lo=new R,Da=new R,Ua=new R,Fs=new R;function zc(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Fs.fromArray(e,r);const a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=n.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Q2=new rr,Io=new R,Vc=new R;class or{constructor(t=new R,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):Q2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Io.subVectors(t,this.center);const n=Io.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Io,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Io.copy(t.center).add(Vc)),this.expandByPoint(Io.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Wi=new R,Hc=new R,Na=new R,fs=new R,Gc=new R,Fa=new R,Wc=new R;class Zl{constructor(t=new R,n=new R(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Wi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,n),Wi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Hc.copy(t).add(n).multiplyScalar(.5),Na.copy(n).sub(t).normalize(),fs.copy(this.origin).sub(Hc);const r=t.distanceTo(n)*.5,o=-this.direction.dot(Na),a=fs.dot(this.direction),l=-fs.dot(Na),c=fs.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector(Na,d),f}intersectSphere(t,n){Wi.subVectors(t.center,this.origin);const i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,n,i,s,r){Gc.subVectors(n,t),Fa.subVectors(i,t),Wc.crossVectors(Gc,Fa);let o=this.direction.dot(Wc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,t);const l=a*this.direction.dot(Fa.crossVectors(fs,Fa));if(l<0)return null;const c=a*this.direction.dot(Gc.cross(fs));if(c<0||l+c>o)return null;const h=-a*fs.dot(Wc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,n,i,s,r,o,a,l,c,h,u,d,f,g,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,n,i,s,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+g*c,n[5]=d-_*c,n[9]=-a*l,n[2]=_-d*c,n[6]=g+f*c,n[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;n[0]=d+_*a,n[4]=g*a-f,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-g,n[6]=_+d*a,n[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;n[0]=d-_*a,n[4]=-o*u,n[8]=g+f*a,n[1]=f+g*a,n[5]=o*h,n[9]=_-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;n[0]=l*h,n[4]=g*c-f,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=f*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=_-d*u,n[8]=g*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=f*u+g,n[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=o*h,n[9]=f*u-g,n[2]=g*u-f,n[6]=a*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tv,t,ev)}lookAt(t,n,i){const s=this.elements;return Rn.subVectors(t,n),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ds.crossVectors(i,Rn),ds.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ds.crossVectors(i,Rn)),ds.normalize(),Oa.crossVectors(Rn,ds),s[0]=ds.x,s[4]=Oa.x,s[8]=Rn.x,s[1]=ds.y,s[5]=Oa.y,s[9]=Rn.y,s[2]=ds.z,s[6]=Oa.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],y=i[7],v=i[11],A=i[15],T=s[0],C=s[4],D=s[8],E=s[12],S=s[1],I=s[5],z=s[9],X=s[13],Q=s[2],B=s[6],H=s[10],q=s[14],V=s[3],st=s[7],at=s[11],ct=s[15];return r[0]=o*T+a*S+l*Q+c*V,r[4]=o*C+a*I+l*B+c*st,r[8]=o*D+a*z+l*H+c*at,r[12]=o*E+a*X+l*q+c*ct,r[1]=h*T+u*S+d*Q+f*V,r[5]=h*C+u*I+d*B+f*st,r[9]=h*D+u*z+d*H+f*at,r[13]=h*E+u*X+d*q+f*ct,r[2]=g*T+_*S+m*Q+p*V,r[6]=g*C+_*I+m*B+p*st,r[10]=g*D+_*z+m*H+p*at,r[14]=g*E+_*X+m*q+p*ct,r[3]=M*T+y*S+v*Q+A*V,r[7]=M*C+y*I+v*B+A*st,r[11]=M*D+y*z+v*H+A*at,r[15]=M*E+y*X+v*q+A*ct,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+n*l*f-n*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+n*c*u-n*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-n*l*u+n*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,T=n*M+i*y+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=M*C,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*C,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*C,t[4]=y*C,t[5]=(h*m*r-g*d*r+g*s*f-n*m*f-h*s*p+n*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+n*m*c+o*s*p-n*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-n*d*c-o*s*f+n*l*f)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*i*f+n*_*f+h*i*p-n*u*p)*C,t[10]=(o*_*r-g*a*r+g*i*c-n*_*c-o*i*p+n*a*p)*C,t[11]=(h*a*r-o*u*r-h*i*c+n*u*c+o*i*f-n*a*f)*C,t[12]=A*C,t[13]=(h*_*s-g*u*s+g*i*d-n*_*d-h*i*m+n*u*m)*C,t[14]=(g*a*s-o*_*s-g*i*l+n*_*l+o*i*m-n*a*m)*C,t[15]=(o*u*s-h*a*s+h*i*l-n*u*l-o*i*d+n*a*d)*C,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,M=l*c,y=l*h,v=l*u,A=i.x,T=i.y,C=i.z;return s[0]=(1-(_+p))*A,s[1]=(f+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+y)*C,s[9]=(m-M)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=gr.set(s[0],s[1],s[2]).length();const o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const c=1/r,h=1/o,u=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,n.setFromRotationMatrix(ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Di,l=!1){const c=this.elements,h=2*r/(n-t),u=2*r/(i-s),d=(n+t)/(n-t),f=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Di)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Il)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Di,l=!1){const c=this.elements,h=2/(n-t),u=2/(i-s),d=-(n+t)/(n-t),f=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Di)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Il)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const gr=new R,ui=new me,tv=new R(0,0,0),ev=new R(1,1,1),ds=new R,Oa=new R,Rn=new R,op=new me,ap=new vo;class Bi{constructor(t=0,n=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return op.makeRotationFromQuaternion(t),this.setFromRotationMatrix(op,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return ap.setFromEuler(this),this.setFromQuaternion(ap,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class ff{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nv=0;const lp=new R,_r=new vo,Xi=new me,Ba=new R,Do=new R,iv=new R,sv=new vo,cp=new R(1,0,0),hp=new R(0,1,0),up=new R(0,0,1),fp={type:"added"},rv={type:"removed"},vr={type:"childadded",child:null},Xc={type:"childremoved",child:null};class Ye extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new R,n=new Bi,i=new vo,s=new R(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return _r.setFromAxisAngle(t,n),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,n){return _r.setFromAxisAngle(t,n),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(cp,t)}rotateY(t){return this.rotateOnAxis(hp,t)}rotateZ(t){return this.rotateOnAxis(up,t)}translateOnAxis(t,n){return lp.copy(t).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(cp,t)}translateY(t){return this.translateOnAxis(hp,t)}translateZ(t){return this.translateOnAxis(up,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ba.copy(t):Ba.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Do,Ba,this.up):Xi.lookAt(Ba,Do,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Xi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fp),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(rv),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fp),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,iv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,sv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new R(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new R,Yi=new R,Yc=new R,qi=new R,xr=new R,yr=new R,dp=new R,qc=new R,jc=new R,$c=new R,Kc=new be,Zc=new be,Jc=new be;class Jn{constructor(t=new R,n=new R,i=new R){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),fi.subVectors(t,n),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){fi.subVectors(s,n),Yi.subVectors(i,n),Yc.subVectors(t,n);const o=fi.dot(fi),a=fi.dot(Yi),l=fi.dot(Yc),c=Yi.dot(Yi),h=Yi.dot(Yc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return Kc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Kc.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,i),Jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,n,i,s){return fi.subVectors(i,n),Yi.subVectors(t,n),fi.cross(Yi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),fi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Jn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return Jn.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;xr.subVectors(s,i),yr.subVectors(r,i),qc.subVectors(t,i);const l=xr.dot(qc),c=yr.dot(qc);if(l<=0&&c<=0)return n.copy(i);jc.subVectors(t,s);const h=xr.dot(jc),u=yr.dot(jc);if(h>=0&&u<=h)return n.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(xr,o);$c.subVectors(t,r);const f=xr.dot($c),g=yr.dot($c);if(g>=0&&f<=g)return n.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(yr,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return dp.subVectors(r,s),a=(u-h)/(u-h+(f-g)),n.copy(s).addScaledVector(dp,a);const p=1/(m+_+d);return o=_*p,a=d*p,n.copy(i).addScaledVector(xr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Qc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Ht{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ue.workingColorSpace){return this.r=t,this.g=n,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ue.workingColorSpace){if(t=cf(t,1),n=ie(n,0,1),i=ie(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Qc(o,r,t+1/3),this.g=Qc(o,r,t),this.b=Qc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,n=mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=mn){const i=Q0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ue.workingToColorSpace(an.copy(this),t),Math.round(ie(an.r*255,0,255))*65536+Math.round(ie(an.g*255,0,255))*256+Math.round(ie(an.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ue.workingColorSpace){ue.workingToColorSpace(an.copy(this),n);const i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ue.workingColorSpace){return ue.workingToColorSpace(an.copy(this),n),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=mn){ue.workingToColorSpace(an.copy(this),t);const n=an.r,i=an.g,s=an.b;return t!==mn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+n,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ps),t.getHSL(ka);const i=Jo(ps.h,ka.h,n),s=Jo(ps.s,ka.s,n),r=Jo(ps.l,ka.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Ht;Ht.NAMES=Q0;let ov=0;class Rs extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=ys,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Fh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nh&&(i.blendSrc=this.blendSrc),this.blendDst!==Fh&&(i.blendDst=this.blendDst),this.blendEquation!==Xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vi extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=U0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new R,za=new ot;let av=0;class _e{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:av++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)za.fromBufferAttribute(this,n),za.applyMatrix3(t),this.setXY(n,za.x,za.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix3(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix4(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyNormalMatrix(t),this.setXYZ(n,je.x,je.y,je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.transformDirection(t),this.setXYZ(n,je.x,je.y,je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=mi(n,this.array)),n}setX(t,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=mi(n,this.array)),n}setY(t,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=mi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=mi(n,this.array)),n}setW(t,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yu&&(t.usage=this.usage),t}}class tg extends _e{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class eg extends _e{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class le extends _e{constructor(t,n,i){super(new Float32Array(t),n,i)}}let lv=0;const Yn=new me,th=new Ye,Mr=new R,Pn=new rr,Uo=new rr,en=new R;class Le extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Z0(t)?eg:tg)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,n,i){return Yn.makeTranslation(t,n,i),this.applyMatrix4(Yn),this}scale(t,n,i){return Yn.makeScale(t,n,i),this.applyMatrix4(Yn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{const i=Math.min(t.length,n.count);for(let s=0;s<i;s++){const r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Pn.min,Uo.min),Pn.expandByPoint(en),en.addVectors(Pn.max,Uo.max),Pn.expandByPoint(en)):(Pn.expandByPoint(Uo.min),Pn.expandByPoint(Uo.max))}Pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),en.add(Mr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new R,l[D]=new R;const c=new R,h=new R,u=new R,d=new ot,f=new ot,g=new ot,_=new R,m=new R;function p(D,E,S){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(_),a[E].add(_),a[S].add(_),l[D].add(m),l[E].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,E=M.length;D<E;++D){const S=M[D],I=S.start,z=S.count;for(let X=I,Q=I+z;X<Q;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const y=new R,v=new R,A=new R,T=new R;function C(D){A.fromBufferAttribute(s,D),T.copy(A);const E=a[D];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),v.crossVectors(T,E);const I=v.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,I)}for(let D=0,E=M.length;D<E;++D){const S=M[D],I=S.start,z=S.count;for(let X=I,Q=I+z;X<Q;X+=3)C(t.getX(X+0)),C(t.getX(X+1)),C(t.getX(X+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _e(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)en.fromBufferAttribute(t,n),en.normalize(),t.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Le,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(n))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pp=new me,Os=new Zl,Va=new or,mp=new R,Ha=new R,Ga=new R,Wa=new R,eh=new R,Xa=new R,gp=new R,Ya=new R;class ce extends Ye{constructor(t=new Le,n=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(eh.fromBufferAttribute(u,t),o?Xa.addScaledVector(eh,h):Xa.addScaledVector(eh.sub(n),h))}n.add(Xa)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Va.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Va,mp)===null||Os.origin.distanceToSquared(mp)>(t.far-t.near)**2))&&(pp.copy(r).invert(),Os.copy(t.ray).applyMatrix4(pp),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Os)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,A=y;v<A;v+=3){const T=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=qa(this,p,t,i,c,h,u,T,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=qa(this,o,t,i,c,h,u,M,y,v),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,A=y;v<A;v+=3){const T=v,C=v+1,D=v+2;s=qa(this,p,t,i,c,h,u,T,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,y=m+1,v=m+2;s=qa(this,o,t,i,c,h,u,M,y,v),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function cv(e,t,n,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===os,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(Ya);return c<n.near||c>n.far?null:{distance:c,point:Ya.clone(),object:e}}function qa(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,Ha),e.getVertexPosition(l,Ga),e.getVertexPosition(c,Wa);const h=cv(e,t,n,i,Ha,Ga,Wa,gp);if(h){const u=new R;Jn.getBarycoord(gp,Ha,Ga,Wa,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,a,l,c,u,new ot)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,l,c,u,new ot)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};Jn.getNormal(Ha,Ga,Wa,d.normal),h.face=d,h.barycoord=u}return h}class pi extends Le{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(_,m,p,M,y,v,A,T,C,D,E){const S=v/C,I=A/D,z=v/2,X=A/2,Q=T/2,B=C+1,H=D+1;let q=0,V=0;const st=new R;for(let at=0;at<H;at++){const ct=at*I-X;for(let vt=0;vt<B;vt++){const Tt=vt*S-z;st[_]=Tt*M,st[m]=ct*y,st[p]=Q,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=T>0?1:-1,h.push(st.x,st.y,st.z),u.push(vt/C),u.push(1-at/D),q+=1}}for(let at=0;at<D;at++)for(let ct=0;ct<C;ct++){const vt=d+ct+B*at,Tt=d+ct+B*(at+1),qt=d+(ct+1)+B*(at+1),jt=d+(ct+1)+B*at;l.push(vt,Tt,jt),l.push(Tt,qt,jt),V+=6}a.addGroup(f,V,E),f+=V,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function eo(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function pn(e){const t={};for(let n=0;n<e.length;n++){const i=eo(e[n]);for(const s in i)t[s]=i[s]}return t}function hv(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ng(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const da={clone:eo,merge:pn};var uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uv,this.fragmentShader=fv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=hv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class ig extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ms=new R,_p=new ot,vp=new ot;class Un extends ig{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=ua*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,n){return this.getViewBounds(t,_p,vp),n.subVectors(vp,_p)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Zo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Sr=-90,br=1;class dv extends Ye{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(Sr,br,t,n);s.layers=this.layers,this.add(s);const r=new Un(Sr,br,t,n);r.layers=this.layers,this.add(r);const o=new Un(Sr,br,t,n);o.layers=this.layers,this.add(o);const a=new Un(Sr,br,t,n);a.layers=this.layers,this.add(a);const l=new Un(Sr,br,t,n);l.layers=this.layers,this.add(l);const c=new Un(Sr,br,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class sg extends un{constructor(t=[],n=Jr,i,s,r,o,a,l,c,h){super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pv extends ni{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sg(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:es});r.uniforms.tEquirect.value=n;const o=new ce(s,r),a=n.minFilter;return n.minFilter===Qi&&(n.minFilter=Qn),new dv(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}class hn extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mv={type:"move"};class nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=n.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class df{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=n}clone(){return new df(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gv extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class _v{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new R;class Ul{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=mi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=mi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=mi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=mi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=ye(n,this.array),i=ye(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new _e(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ul(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ti extends Rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Er;const No=new R,wr=new R,Tr=new R,Ar=new ot,Fo=new ot,rg=new me,ja=new R,Oo=new R,$a=new R,xp=new ot,ih=new ot,yp=new ot;class _i extends Ye{constructor(t=new ti){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new Le;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _v(n,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new Ul(i,3,0,!1)),Er.setAttribute("uv",new Ul(i,2,3,!1))}this.geometry=Er,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),rg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Tr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Ka(ja.set(-.5,-.5,0),Tr,o,wr,s,r),Ka(Oo.set(.5,-.5,0),Tr,o,wr,s,r),Ka($a.set(.5,.5,0),Tr,o,wr,s,r),xp.set(0,0),ih.set(1,0),yp.set(1,1);let a=t.ray.intersectTriangle(ja,Oo,$a,!1,No);if(a===null&&(Ka(Oo.set(-.5,.5,0),Tr,o,wr,s,r),ih.set(0,1),a=t.ray.intersectTriangle(ja,$a,Oo,!1,No),a===null))return;const l=t.ray.origin.distanceTo(No);l<t.near||l>t.far||n.push({distance:l,point:No.clone(),uv:Jn.getInterpolation(No,ja,Oo,$a,xp,ih,yp,new ot),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ka(e,t,n,i,s,r){Ar.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(Fo.x=r*Ar.x-s*Ar.y,Fo.y=s*Ar.x+r*Ar.y):Fo.copy(Ar),e.copy(t),e.x+=Fo.x,e.y+=Fo.y,e.applyMatrix4(rg)}class vv extends un{constructor(t=null,n=1,i=1,s,r,o,a,l,c=Fn,h=Fn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mp extends _e{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cr=new me,Sp=new me,Za=[],bp=new rr,xv=new me,Bo=new ce,ko=new or;class Ja extends ce{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Mp(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new rr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Cr),bp.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(bp)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Cr),ko.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(ko)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,n){const i=this.matrixWorld,s=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(i),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Sp.multiplyMatrices(i,Cr),Bo.matrixWorld=Sp,Bo.raycast(t,Za);for(let o=0,a=Za.length;o<a;o++){const l=Za[o];l.instanceId=r,l.object=this,n.push(l)}Za.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Mp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vv(new Float32Array(s*this.count),s,this.count,rf,Ii));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sh=new R,yv=new R,Mv=new ee;class Hs{constructor(t=new R(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=sh.subVectors(i,n).cross(yv.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(sh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Mv.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bs=new or,Sv=new ot(.5,.5),Qa=new R;class pf{constructor(t=new Hs,n=new Hs,i=new Hs,s=new Hs,r=new Hs,o=new Hs){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Di,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],y=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,p-g,A-M).normalize(),s[1].setComponents(c+o,f+h,p+g,A+M).normalize(),s[2].setComponents(c+a,f+u,p+_,A+y).normalize(),s[3].setComponents(c-a,f-u,p-_,A-y).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,A-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-v).normalize(),n===Di)s[5].setComponents(c+l,f+d,p+m,A+v).normalize();else if(n===Il)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);const n=Sv.distanceTo(t.center);return Bs.radius=.7071067811865476+n,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class og extends Rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Nl=new R,Fl=new R,Ep=new me,zo=new Zl,tl=new or,rh=new R,wp=new R;class bv extends Ye{constructor(t=new Le,n=new og){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Nl.fromBufferAttribute(n,s-1),Fl.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Nl.distanceTo(Fl);t.setAttribute("lineDistance",new le(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,t.ray.intersectsSphere(tl)===!1)return;Ep.copy(s).invert(),zo.copy(t.ray).applyMatrix4(Ep);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),M=h.getX(_+1),y=el(this,t,zo,l,p,M,_);y&&n.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=el(this,t,zo,l,_,m,g-1);p&&n.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=el(this,t,zo,l,_,_+1,_);p&&n.push(p)}if(this.isLineLoop){const _=el(this,t,zo,l,g-1,f,g-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function el(e,t,n,i,s,r,o){const a=e.geometry.attributes.position;if(Nl.fromBufferAttribute(a,s),Fl.fromBufferAttribute(a,r),n.distanceSqToSegment(Nl,Fl,rh,wp)>i)return;rh.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(rh);if(!(c<t.near||c>t.far))return{distance:c,point:wp.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}class ag extends Rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Tp=new me,Mu=new Zl,nl=new or,il=new R;class Kn extends Ye{constructor(t=new Le,n=new ag){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;Tp.copy(s).invert(),Mu.copy(t.ray).applyMatrix4(Tp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);il.fromBufferAttribute(u,m),Ap(il,m,l,s,t,n,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)il.fromBufferAttribute(u,g),Ap(il,g,l,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ap(e,t,n,i,s,r,o){const a=Mu.distanceSqToPoint(e);if(a<n){const l=new R;Mu.closestPointToPoint(e,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class lg extends un{constructor(t,n,i,s,r,o,a,l,c){super(t,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cg extends un{constructor(t,n,i=er,s,r,o,a=Fn,l=Fn,c,h=ca,u=1){if(h!==ca&&h!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:n,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class hg extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class mf extends Le{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],a=[],l=[],c=new R,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){const f=i+u/n*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class gf extends Le{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new R,v=new R,A=new R;for(let T=0;T<n.length;T+=3)f(n[T+0],y),f(n[T+1],v),f(n[T+2],A),l(y,v,A,M)}function l(M,y,v,A){const T=A+1,C=[];for(let D=0;D<=T;D++){C[D]=[];const E=M.clone().lerp(v,D/T),S=y.clone().lerp(v,D/T),I=T-D;for(let z=0;z<=I;z++)z===0&&D===T?C[D][z]=E:C[D][z]=E.clone().lerp(S,z/I)}for(let D=0;D<T;D++)for(let E=0;E<2*(T-D)-1;E++){const S=Math.floor(E/2);E%2===0?(d(C[D][S+1]),d(C[D+1][S]),d(C[D][S])):(d(C[D][S+1]),d(C[D+1][S+1]),d(C[D+1][S]))}}function c(M){const y=new R;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const M=new R;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const v=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(v,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],v=o[M+2],A=o[M+4],T=Math.max(y,v,A),C=Math.min(y,v,A);T>.9&&C<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const M=new R,y=new R,v=new R,A=new R,T=new ot,C=new ot,D=new ot;for(let E=0,S=0;E<r.length;E+=9,S+=6){M.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),T.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),A.copy(M).add(y).add(v).divideScalar(3);const I=m(A);_(T,S+0,M,I),_(C,S+2,y,I),_(D,S+4,v,I)}}function _(M,y,v,A){A<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gf(t.vertices,t.indices,t.radius,t.details)}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const i=this.getLengths();let s=0;const r=i.length;let o;n?o=n:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new ot:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){const i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){const i=new R,s=[],r=[],o=[],a=new R,l=new me;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _f extends zi{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new ot){const i=n,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ev extends _f{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function vf(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return e+t*r+n*o+i*a}}}const sl=new R,oh=new vf,ah=new vf,lh=new vf;class wv extends zi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new R){const i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sl.subVectors(s[0],s[1]).add(s[0]),c=sl);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(sl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),oh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),ah.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),lh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ah.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),lh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(oh.calc(l),ah.calc(l),lh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const s=t.points[n];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cp(e,t,n,i,s){const r=(i-t)*.5,o=(s-n)*.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function Tv(e,t){const n=1-e;return n*n*t}function Av(e,t){return 2*(1-e)*e*t}function Cv(e,t){return e*e*t}function Qo(e,t,n,i){return Tv(e,t)+Av(e,n)+Cv(e,i)}function Rv(e,t){const n=1-e;return n*n*n*t}function Pv(e,t){const n=1-e;return 3*n*n*e*t}function Lv(e,t){return 3*(1-e)*e*e*t}function Iv(e,t){return e*e*e*t}function ta(e,t,n,i,s){return Rv(e,t)+Pv(e,n)+Lv(e,i)+Iv(e,s)}class ug extends zi{constructor(t=new ot,n=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new ot){const i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dv extends zi{constructor(t=new R,n=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new R){const i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fg extends zi{constructor(t=new ot,n=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ot){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ot){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uv extends zi{constructor(t=new R,n=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new R){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new R){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dg extends zi{constructor(t=new ot,n=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new ot){const i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nv extends zi{constructor(t=new R,n=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new R){const i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pg extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ot){const i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Cp(a,l.x,c.x,h.x,u.x),Cp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const s=t.points[n];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const s=t.points[n];this.points.push(new ot().fromArray(s))}return this}}var Su=Object.freeze({__proto__:null,ArcCurve:Ev,CatmullRomCurve3:wv,CubicBezierCurve:ug,CubicBezierCurve3:Dv,EllipseCurve:_f,LineCurve:fg,LineCurve3:Uv,QuadraticBezierCurve:dg,QuadraticBezierCurve3:Nv,SplineCurve:pg});class Fv extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[i](n,t))}return this}getPoint(t,n){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const s=t.curves[n];this.curves.push(new Su[s.type]().fromJSON(s))}return this}}class Rp extends Fv{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const i=new fg(this.currentPoint.clone(),new ot(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){const r=new dg(this.currentPoint.clone(),new ot(t,n),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,o){const a=new ug(this.currentPoint.clone(),new ot(t,n),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),i=new pg(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,n+l,i,s,r,o),this}absarc(t,n,i,s,r,o){return this.absellipse(t,n,i,i,s,r,o),this}ellipse(t,n,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,s,r,o,a,l),this}absellipse(t,n,i,s,r,o,a,l){const c=new _f(t,n,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mg extends Rp{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const s=t.holes[n];this.holes.push(new Rp().fromJSON(s))}return this}}function Ov(e,t,n=2){const i=t&&t.length,s=i?t[0]*n:e.length;let r=gg(e,0,s,n,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Hv(e,t,r,n)),e.length>80*n){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=n;d<s;d+=n){const f=e[d],g=e[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return pa(r,o,n,a,l,c,0),o}function gg(e,t,n,i,s){let r;if(s===Qv(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=Pp(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=Pp(o/i|0,e[o],e[o+1],r);return r&&no(r,r.next)&&(ga(r),r=r.next),r}function nr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(no(n,n.next)||ke(n.prev,n,n.next)===0)){if(ga(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function pa(e,t,n,i,s,r,o){if(!e)return;!o&&r&&qv(e,i,s,r);let a=e;for(;e.prev!==e.next;){const l=e.prev,c=e.next;if(r?kv(e,i,s,r):Bv(e)){t.push(l.i,e.i,c.i),ga(e),e=c.next,a=c.next;continue}if(e=c,e===a){o?o===1?(e=zv(nr(e),t),pa(e,t,n,i,s,r,2)):o===2&&Vv(e,t,n,i,s,r):pa(nr(e),t,n,i,s,r,1);break}}}function Bv(e){const t=e.prev,n=e,i=e.next;if(ke(t,n,i)>=0)return!1;const s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Yo(s,a,r,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kv(e,t,n,i){const s=e.prev,r=e,o=e.next;if(ke(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=bu(f,g,t,n,i),M=bu(_,m,t,n,i);let y=e.prevZ,v=e.nextZ;for(;y&&y.z>=p&&v&&v.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Yo(a,h,l,u,c,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yo(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Yo(a,h,l,u,c,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yo(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zv(e,t){let n=e;do{const i=n.prev,s=n.next.next;!no(i,s)&&vg(i,n,n.next,s)&&ma(i,s)&&ma(s,i)&&(t.push(i.i,n.i,s.i),ga(n),ga(n.next),n=e=s),n=n.next}while(n!==e);return nr(n)}function Vv(e,t,n,i,s,r){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kv(o,a)){let l=xg(o,a);o=nr(o,o.next),l=nr(l,l.next),pa(o,t,n,i,s,r,0),pa(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function Hv(e,t,n,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,c=gg(e,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push($v(c))}s.sort(Gv);for(let r=0;r<s.length;r++)n=Wv(s[r],n);return n}function Gv(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){const i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function Wv(e,t){const n=Xv(e,t);if(!n)return t;const i=xg(n,e);return nr(i,i.next),nr(n,n.next)}function Xv(e,t){let n=t;const i=e.x,s=e.y;let r=-1/0,o;if(no(e,n))return n;do{if(no(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){const u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r&&(r=u,o=n.x<n.next.x?n:n.next,u===i))return o}n=n.next}while(n!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&_g(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){const u=Math.abs(s-n.y)/(i-n.x);ma(n,e)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&Yv(o,n)))&&(o=n,h=u)}n=n.next}while(n!==a);return o}function Yv(e,t){return ke(e.prev,e,t.prev)<0&&ke(t.next,e,e.next)<0}function qv(e,t,n,i){let s=e;do s.z===0&&(s.z=bu(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,jv(s)}function jv(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(t>1);return e}function bu(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function $v(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function _g(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Yo(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&_g(e,t,n,i,s,r,o,a)}function Kv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Zv(e,t)&&(ma(e,t)&&ma(t,e)&&Jv(e,t)&&(ke(e.prev,e,t.prev)||ke(e,t.prev,t))||no(e,t)&&ke(e.prev,e,e.next)>0&&ke(t.prev,t,t.next)>0)}function ke(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function no(e,t){return e.x===t.x&&e.y===t.y}function vg(e,t,n,i){const s=ol(ke(e,t,n)),r=ol(ke(e,t,i)),o=ol(ke(n,i,e)),a=ol(ke(n,i,t));return!!(s!==r&&o!==a||s===0&&rl(e,n,t)||r===0&&rl(e,i,t)||o===0&&rl(n,e,i)||a===0&&rl(n,t,i))}function rl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ol(e){return e>0?1:e<0?-1:0}function Zv(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vg(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ma(e,t){return ke(e.prev,e,e.next)<0?ke(e,t,e.next)>=0&&ke(e,e.prev,t)>=0:ke(e,t,e.prev)<0||ke(e,e.next,t)<0}function Jv(e,t){let n=e,i=!1;const s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function xg(e,t){const n=Eu(e.i,e.x,e.y),i=Eu(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Pp(e,t,n,i){const s=Eu(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ga(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Eu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qv(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}class tx{static triangulate(t,n,i=2){return Ov(t,n,i)}}class Or{static area(t){const n=t.length;let i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Or.area(t)<0}static triangulateShape(t,n){const i=[],s=[],r=[];Lp(t),Ip(i,t);let o=t.length;n.forEach(Lp);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,Ip(i,n[l]);const a=tx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Lp(e){const t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ip(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class xf extends Le{constructor(t=new mg([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:f-.1,_=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const p=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:ex;let y,v=!1,A,T,C,D;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,A=p.computeFrenetFrames(h,!1),T=new R,C=new R,D=new R),d||(m=0,f=0,g=0,_=0);const E=a.extractPoints(c);let S=E.shape;const I=E.holes;if(!Or.isClockWise(S)){S=S.reverse();for(let et=0,$=I.length;et<$;et++){const tt=I[et];Or.isClockWise(tt)&&(I[et]=tt.reverse())}}function X(et){const tt=10000000000000001e-36;let J=et[0];for(let mt=1;mt<=et.length;mt++){const lt=mt%et.length,rt=et[lt],St=rt.x-J.x,xt=rt.y-J.y,w=St*St+xt*xt,x=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(J.x),Math.abs(J.y)),k=tt*x*x;if(w<=k){et.splice(lt,1),mt--;continue}J=rt}}X(S),I.forEach(X);const Q=I.length,B=S;for(let et=0;et<Q;et++){const $=I[et];S=S.concat($)}function H(et,$,tt){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector($,tt)}const q=S.length;function V(et,$,tt){let J,mt,lt;const rt=et.x-$.x,St=et.y-$.y,xt=tt.x-et.x,w=tt.y-et.y,x=rt*rt+St*St,k=rt*w-St*xt;if(Math.abs(k)>Number.EPSILON){const Y=Math.sqrt(x),it=Math.sqrt(xt*xt+w*w),j=$.x-St/Y,Lt=$.y+rt/Y,pt=tt.x-w/it,Ut=tt.y+xt/it,Nt=((pt-j)*w-(Ut-Lt)*xt)/(rt*w-St*xt);J=j+rt*Nt-et.x,mt=Lt+St*Nt-et.y;const ht=J*J+mt*mt;if(ht<=2)return new ot(J,mt);lt=Math.sqrt(ht/2)}else{let Y=!1;rt>Number.EPSILON?xt>Number.EPSILON&&(Y=!0):rt<-Number.EPSILON?xt<-Number.EPSILON&&(Y=!0):Math.sign(St)===Math.sign(w)&&(Y=!0),Y?(J=-St,mt=rt,lt=Math.sqrt(x)):(J=rt,mt=St,lt=Math.sqrt(x/2))}return new ot(J/lt,mt/lt)}const st=[];for(let et=0,$=B.length,tt=$-1,J=et+1;et<$;et++,tt++,J++)tt===$&&(tt=0),J===$&&(J=0),st[et]=V(B[et],B[tt],B[J]);const at=[];let ct,vt=st.concat();for(let et=0,$=Q;et<$;et++){const tt=I[et];ct=[];for(let J=0,mt=tt.length,lt=mt-1,rt=J+1;J<mt;J++,lt++,rt++)lt===mt&&(lt=0),rt===mt&&(rt=0),ct[J]=V(tt[J],tt[lt],tt[rt]);at.push(ct),vt=vt.concat(ct)}let Tt;if(m===0)Tt=Or.triangulateShape(B,I);else{const et=[],$=[];for(let tt=0;tt<m;tt++){const J=tt/m,mt=f*Math.cos(J*Math.PI/2),lt=g*Math.sin(J*Math.PI/2)+_;for(let rt=0,St=B.length;rt<St;rt++){const xt=H(B[rt],st[rt],lt);At(xt.x,xt.y,-mt),J===0&&et.push(xt)}for(let rt=0,St=Q;rt<St;rt++){const xt=I[rt];ct=at[rt];const w=[];for(let x=0,k=xt.length;x<k;x++){const Y=H(xt[x],ct[x],lt);At(Y.x,Y.y,-mt),J===0&&w.push(Y)}J===0&&$.push(w)}}Tt=Or.triangulateShape(et,$)}const qt=Tt.length,jt=g+_;for(let et=0;et<q;et++){const $=d?H(S[et],vt[et],jt):S[et];v?(C.copy(A.normals[0]).multiplyScalar($.x),T.copy(A.binormals[0]).multiplyScalar($.y),D.copy(y[0]).add(C).add(T),At(D.x,D.y,D.z)):At($.x,$.y,0)}for(let et=1;et<=h;et++)for(let $=0;$<q;$++){const tt=d?H(S[$],vt[$],jt):S[$];v?(C.copy(A.normals[et]).multiplyScalar(tt.x),T.copy(A.binormals[et]).multiplyScalar(tt.y),D.copy(y[et]).add(C).add(T),At(D.x,D.y,D.z)):At(tt.x,tt.y,u/h*et)}for(let et=m-1;et>=0;et--){const $=et/m,tt=f*Math.cos($*Math.PI/2),J=g*Math.sin($*Math.PI/2)+_;for(let mt=0,lt=B.length;mt<lt;mt++){const rt=H(B[mt],st[mt],J);At(rt.x,rt.y,u+tt)}for(let mt=0,lt=I.length;mt<lt;mt++){const rt=I[mt];ct=at[mt];for(let St=0,xt=rt.length;St<xt;St++){const w=H(rt[St],ct[St],J);v?At(w.x,w.y+y[h-1].y,y[h-1].x+tt):At(w.x,w.y,u+tt)}}}K(),Z();function K(){const et=s.length/3;if(d){let $=0,tt=q*$;for(let J=0;J<qt;J++){const mt=Tt[J];wt(mt[2]+tt,mt[1]+tt,mt[0]+tt)}$=h+m*2,tt=q*$;for(let J=0;J<qt;J++){const mt=Tt[J];wt(mt[0]+tt,mt[1]+tt,mt[2]+tt)}}else{for(let $=0;$<qt;$++){const tt=Tt[$];wt(tt[2],tt[1],tt[0])}for(let $=0;$<qt;$++){const tt=Tt[$];wt(tt[0]+q*h,tt[1]+q*h,tt[2]+q*h)}}i.addGroup(et,s.length/3-et,0)}function Z(){const et=s.length/3;let $=0;gt(B,$),$+=B.length;for(let tt=0,J=I.length;tt<J;tt++){const mt=I[tt];gt(mt,$),$+=mt.length}i.addGroup(et,s.length/3-et,1)}function gt(et,$){let tt=et.length;for(;--tt>=0;){const J=tt;let mt=tt-1;mt<0&&(mt=et.length-1);for(let lt=0,rt=h+m*2;lt<rt;lt++){const St=q*lt,xt=q*(lt+1),w=$+J+St,x=$+mt+St,k=$+mt+xt,Y=$+J+xt;Jt(w,x,k,Y)}}}function At(et,$,tt){l.push(et),l.push($),l.push(tt)}function wt(et,$,tt){he(et),he($),he(tt);const J=s.length/3,mt=M.generateTopUV(i,s,J-3,J-2,J-1);P(mt[0]),P(mt[1]),P(mt[2])}function Jt(et,$,tt,J){he(et),he($),he(J),he($),he(tt),he(J);const mt=s.length/3,lt=M.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);P(lt[0]),P(lt[1]),P(lt[3]),P(lt[1]),P(lt[2]),P(lt[3])}function he(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function P(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return nx(n,i,t)}static fromJSON(t,n){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=n[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Su[s.type]().fromJSON(s)),new xf(i,t.options)}}const ex={generateTopUV:function(e,t,n,i,s){const r=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){const o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(d,1-g),new ot(_,1-p)]:[new ot(a,1-l),new ot(h,1-u),new ot(f,1-g),new ot(m,1-p)]}};function nx(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){const r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class yf extends Le{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=ie(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/n,u=new R,d=new ot,f=new R,g=new R,_=new R;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=n;M++){const y=i+M*h*s,v=Math.sin(y),A=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*A,o.push(u.x,u.y,u.z),d.x=M/n,d.y=T/(t.length-1),a.push(d.x,d.y);const C=l[3*T+0]*v,D=l[3*T+1],E=l[3*T+0]*A;c.push(C,D,E)}}for(let M=0;M<n;M++)for(let y=0;y<t.length-1;y++){const v=y+M*t.length,A=v,T=v+t.length,C=v+t.length+1,D=v+1;r.push(A,T,D),r.push(C,D,T)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yf(t.points,t.segments,t.phiStart,t.phiLength)}}class Mf extends gf{constructor(t=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Mf(t.radius,t.detail)}}class Bn extends Le{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=n/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*d-o;for(let y=0;y<c;y++){const v=y*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const y=M+c*p,v=M+c*(p+1),A=M+1+c*(p+1),T=M+1+c*p;f.push(y,v,T),f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class xo extends Le{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const M=[],y=p/i;let v=0;p===0&&o===0?v=.5/n:p===i&&l===Math.PI&&(v=-.5/n);for(let A=0;A<=n;A++){const T=A/n;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-y),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<n;M++){const y=h[p][M+1],v=h[p][M],A=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(y,v,T),(p!==i-1||l<Math.PI)&&f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Sf extends Le{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/i*Math.PI*2;u.x=(t+n*Math.cos(m))*Math.cos(_),u.y=(t+n*Math.cos(m))*Math.sin(_),u.z=n*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ix extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Es extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sx extends Es{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class rx extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ox extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class bf extends Ye{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class ax extends bf{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const ch=new me,Dp=new R,Up=new R;class yg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pf,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,i=this.matrix;Dp.setFromMatrixPosition(t.matrixWorld),n.position.copy(Dp),Up.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Up),n.updateMatrixWorld(),ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Np=new me,Vo=new R,hh=new R;class lx extends yg{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,n=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Vo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Vo),hh.copy(i.position),hh.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(hh),i.updateMatrixWorld(),s.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Np.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Np,i.coordinateSystem,i.reversedDepth)}}class Ho extends bf{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ef extends ig{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class cx extends yg{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hx extends bf{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new cx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ux extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class fx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}const Fp=new me;class dx{constructor(t,n,i=0,s=1/0){this.ray=new Zl(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new ff,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Fp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fp),this}intersectObject(t,n=!0,i=[]){return wu(t,this,i,n),i.sort(Op),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wu(t[s],this,i,n);return i.sort(Op),i}}function Op(e,t){return e.distance-t.distance}function wu(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let o=0,a=r.length;o<a;o++)wu(r[o],t,n,!0)}}function Bp(e,t,n,i){const s=px(i);switch(n){case Y0:return e*t;case rf:return e*t/s.components*s.byteLength;case of:return e*t/s.components*s.byteLength;case j0:return e*t*2/s.components*s.byteLength;case af:return e*t*2/s.components*s.byteLength;case q0:return e*t*3/s.components*s.byteLength;case gi:return e*t*4/s.components*s.byteLength;case lf:return e*t*4/s.components*s.byteLength;case vl:case xl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yl:case Ml:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qh:case $h:return Math.max(e,16)*Math.max(t,8)/4;case Yh:case jh:return Math.max(e,8)*Math.max(t,8)/2;case Kh:case Zh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Jh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case eu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case iu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case su:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ru:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ou:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case au:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case lu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case cu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case hu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case uu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case fu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case du:case pu:case mu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gu:case _u:return Math.ceil(e/4)*Math.ceil(t/4)*8;case vu:case xu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function px(e){switch(e){case Oi:case H0:return{byteLength:1,components:1};case aa:case G0:case Ni:return{byteLength:2,components:1};case nf:case sf:return{byteLength:2,components:4};case er:case ef:case Ii:return{byteLength:4,components:1};case W0:case X0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mg(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function mx(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_x=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,zx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iy=`#ifdef USE_GRADIENTMAP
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
}`,sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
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
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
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
#endif`,py=`struct PhysicalMaterial {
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
}`,my=`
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wy=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`#ifdef USE_MORPHTARGETS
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
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,By=`#ifdef USE_NORMALMAP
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
#endif`,ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,eM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nM=`#ifdef USE_SKINNING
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
#endif`,iM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,rM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`#include <common>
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
}`,SM=`#if DEPTH_PACKING == 3200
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
}`,bM=`#define DISTANCE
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
}`,EM=`#define DISTANCE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`uniform float scale;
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
}`,CM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#define LAMBERT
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
}`,IM=`#define LAMBERT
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
}`,DM=`#define MATCAP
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
}`,UM=`#define MATCAP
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
}`,NM=`#define NORMAL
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
}`,FM=`#define NORMAL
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
}`,OM=`#define PHONG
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
}`,BM=`#define PHONG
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
}`,kM=`#define STANDARD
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
}`,zM=`#define STANDARD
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
}`,VM=`#define TOON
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
}`,HM=`#define TOON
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
}`,GM=`uniform float size;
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,YM=`uniform vec3 color;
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
}`,qM=`uniform float rotation;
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
}`,jM=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:gx,alphahash_pars_fragment:_x,alphamap_fragment:vx,alphamap_pars_fragment:xx,alphatest_fragment:yx,alphatest_pars_fragment:Mx,aomap_fragment:Sx,aomap_pars_fragment:bx,batching_pars_vertex:Ex,batching_vertex:wx,begin_vertex:Tx,beginnormal_vertex:Ax,bsdfs:Cx,iridescence_fragment:Rx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Ux,color_fragment:Nx,color_pars_fragment:Fx,color_pars_vertex:Ox,color_vertex:Bx,common:kx,cube_uv_reflection_fragment:zx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Gx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:Yx,colorspace_pars_fragment:qx,envmap_fragment:jx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Kx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:ly,envmap_vertex:Jx,fog_vertex:Qx,fog_pars_vertex:ty,fog_fragment:ey,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:sy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:oy,lights_pars_begin:ay,lights_toon_fragment:cy,lights_toon_pars_fragment:hy,lights_phong_fragment:uy,lights_phong_pars_fragment:fy,lights_physical_fragment:dy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:gy,lights_fragment_end:_y,logdepthbuf_fragment:vy,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:My,map_fragment:Sy,map_pars_fragment:by,map_particle_fragment:Ey,map_particle_pars_fragment:wy,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Cy,morphcolor_vertex:Ry,morphnormal_vertex:Py,morphtarget_pars_vertex:Ly,morphtarget_vertex:Iy,normal_fragment_begin:Dy,normal_fragment_maps:Uy,normal_pars_fragment:Ny,normal_pars_vertex:Fy,normal_vertex:Oy,normalmap_pars_fragment:By,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:Vy,iridescence_pars_fragment:Hy,opaque_fragment:Gy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:Yy,dithering_fragment:qy,dithering_pars_fragment:jy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Jy,shadowmap_vertex:Qy,shadowmask_pars_fragment:tM,skinbase_vertex:eM,skinning_pars_vertex:nM,skinning_vertex:iM,skinnormal_vertex:sM,specularmap_fragment:rM,specularmap_pars_fragment:oM,tonemapping_fragment:aM,tonemapping_pars_fragment:lM,transmission_fragment:cM,transmission_pars_fragment:hM,uv_pars_fragment:uM,uv_pars_vertex:fM,uv_vertex:dM,worldpos_vertex:pM,background_vert:mM,background_frag:gM,backgroundCube_vert:_M,backgroundCube_frag:vM,cube_vert:xM,cube_frag:yM,depth_vert:MM,depth_frag:SM,distanceRGBA_vert:bM,distanceRGBA_frag:EM,equirect_vert:wM,equirect_frag:TM,linedashed_vert:AM,linedashed_frag:CM,meshbasic_vert:RM,meshbasic_frag:PM,meshlambert_vert:LM,meshlambert_frag:IM,meshmatcap_vert:DM,meshmatcap_frag:UM,meshnormal_vert:NM,meshnormal_frag:FM,meshphong_vert:OM,meshphong_frag:BM,meshphysical_vert:kM,meshphysical_frag:zM,meshtoon_vert:VM,meshtoon_frag:HM,points_vert:GM,points_frag:WM,shadow_vert:XM,shadow_frag:YM,sprite_vert:qM,sprite_frag:jM},yt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ri={basic:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:pn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:pn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:pn([yt.points,yt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:pn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:pn([yt.common,yt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:pn([yt.sprite,yt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:pn([yt.common,yt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:pn([yt.lights,yt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Ri.physical={uniforms:pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const al={r:0,b:0,g:0},ks=new Bi,$M=new me;function KM(e,t,n,i,s,r,o){const a=new Ht(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?n:t).get(v)),v}function _(y){let v=!1;const A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);const T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Kl)?(h===void 0&&(h=new ce(new pi(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:eo(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ks.copy(v.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($M.makeRotationFromEuler(ks)),h.material.toneMapped=ue.getTransfer(A.colorSpace)!==xe,(u!==A||d!==A.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ce(new Bn(2,2),new Be({name:"BackgroundMaterial",uniforms:eo(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ue.getTransfer(A.colorSpace)!==xe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(al,ng(e)),i.buffers.color.setClear(al.r,al.g,al.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m,dispose:M}}function ZM(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,I,z,X,Q){let B=!1;const H=u(X,z,I);r!==H&&(r=H,c(r.object)),B=f(S,X,z,Q),B&&g(S,X,z,Q),Q!==null&&t.update(Q,e.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(S,I,z,X),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function h(S){return e.deleteVertexArray(S)}function u(S,I,z){const X=z.wireframe===!0;let Q=i[S.id];Q===void 0&&(Q={},i[S.id]=Q);let B=Q[I.id];B===void 0&&(B={},Q[I.id]=B);let H=B[X];return H===void 0&&(H=d(l()),B[X]=H),H}function d(S){const I=[],z=[],X=[];for(let Q=0;Q<n;Q++)I[Q]=0,z[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:X,object:S,attributes:{},index:null}}function f(S,I,z,X){const Q=r.attributes,B=I.attributes;let H=0;const q=z.getAttributes();for(const V in q)if(q[V].location>=0){const at=Q[V];let ct=B[V];if(ct===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),at===void 0||at.attribute!==ct||ct&&at.data!==ct.data)return!0;H++}return r.attributesNum!==H||r.index!==X}function g(S,I,z,X){const Q={},B=I.attributes;let H=0;const q=z.getAttributes();for(const V in q)if(q[V].location>=0){let at=B[V];at===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const ct={};ct.attribute=at,at&&at.data&&(ct.data=at.data),Q[V]=ct,H++}r.attributes=Q,r.attributesNum=H,r.index=X}function _(){const S=r.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const z=r.newAttributes,X=r.enabledAttributes,Q=r.attributeDivisors;z[S]=1,X[S]===0&&(e.enableVertexAttribArray(S),X[S]=1),Q[S]!==I&&(e.vertexAttribDivisor(S,I),Q[S]=I)}function M(){const S=r.newAttributes,I=r.enabledAttributes;for(let z=0,X=I.length;z<X;z++)I[z]!==S[z]&&(e.disableVertexAttribArray(z),I[z]=0)}function y(S,I,z,X,Q,B,H){H===!0?e.vertexAttribIPointer(S,I,z,Q,B):e.vertexAttribPointer(S,I,z,X,Q,B)}function v(S,I,z,X){_();const Q=X.attributes,B=z.getAttributes(),H=I.defaultAttributeValues;for(const q in B){const V=B[q];if(V.location>=0){let st=Q[q];if(st===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){const at=st.normalized,ct=st.itemSize,vt=t.get(st);if(vt===void 0)continue;const Tt=vt.buffer,qt=vt.type,jt=vt.bytesPerElement,K=qt===e.INT||qt===e.UNSIGNED_INT||st.gpuType===ef;if(st.isInterleavedBufferAttribute){const Z=st.data,gt=Z.stride,At=st.offset;if(Z.isInstancedInterleavedBuffer){for(let wt=0;wt<V.locationSize;wt++)p(V.location+wt,Z.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let wt=0;wt<V.locationSize;wt++)m(V.location+wt);e.bindBuffer(e.ARRAY_BUFFER,Tt);for(let wt=0;wt<V.locationSize;wt++)y(V.location+wt,ct/V.locationSize,qt,at,gt*jt,(At+ct/V.locationSize*wt)*jt,K)}else{if(st.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)p(V.location+Z,st.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);e.bindBuffer(e.ARRAY_BUFFER,Tt);for(let Z=0;Z<V.locationSize;Z++)y(V.location+Z,ct/V.locationSize,qt,at,ct*jt,ct/V.locationSize*Z*jt,K)}}else if(H!==void 0){const at=H[q];if(at!==void 0)switch(at.length){case 2:e.vertexAttrib2fv(V.location,at);break;case 3:e.vertexAttrib3fv(V.location,at);break;case 4:e.vertexAttrib4fv(V.location,at);break;default:e.vertexAttrib1fv(V.location,at)}}}}M()}function A(){D();for(const S in i){const I=i[S];for(const z in I){const X=I[z];for(const Q in X)h(X[Q].object),delete X[Q];delete I[z]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const z in I){const X=I[z];for(const Q in X)h(X[Q].object),delete X[Q];delete I[z]}delete i[S.id]}function C(S){for(const I in i){const z=i[I];if(z[S.id]===void 0)continue;const X=z[S.id];for(const Q in X)h(X[Q].object),delete X[Q];delete z[S.id]}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function JM(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];n.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function QM(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Oi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ii&&!D)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function t3(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new Hs,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,y=M*4;let v=p.clippingState||null;l.value=v,v=h(g,d,y,f);for(let A=0;A!==y;++A)v[A]=n[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function e3(e){let t=new WeakMap;function n(o,a){return a===Pl?o.mapping=Jr:a===Wh&&(o.mapping=Qr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Pl||a===Wh)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pv(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Br=4,kp=[.125,.215,.35,.446,.526,.582],Ys=20,uh=new Ef,zp=new Ht;let fh=null,dh=0,ph=0,mh=!1;const Gs=(1+Math.sqrt(5))/2,Rr=1/Gs,Vp=[new R(-Gs,Rr,0),new R(Gs,Rr,0),new R(-Rr,0,Gs),new R(Rr,0,Gs),new R(0,Gs,-Rr),new R(0,Gs,Rr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],n3=new R;class Tu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=n3}=r;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,t.scissorTest=!1,ll(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Jr||t.mapping===Qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Ni,format:gi,colorSpace:to,depthBuffer:!1},s=Hp(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hp(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i3(r)),this._blurMaterial=s3(r,t,n)}return s}_compileMaterial(t){const n=new ce(this._lodPlanes[0],t);this._renderer.compile(n,uh)}_sceneToCubeUV(t,n,i,s,r){const l=new Un(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(zp),u.toneMapping=Ms,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new vi({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new ce(new pi,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(zp),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;ll(s,v*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===Jr||t.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gp());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ll(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,uh)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vp[(s-r-1)%Vp.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ce(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ys-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ys;m>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ys}`);const p=[];let M=0;for(let C=0;C<Ys;++C){const D=C/_,E=Math.exp(-D*D/2);p.push(E),C===0?M+=E:C<m&&(M+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const v=this._sizeLods[s],A=3*v*(s>y-Br?s-y+Br:0),T=4*(this._cubeSize-v);ll(n,A,T,3*v,2*v),l.setRenderTarget(n),l.render(u,uh)}}function i3(e){const t=[],n=[],i=[];let s=e;const r=e-Br+1+kp.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let l=1/a;o>e-Br?l=kp[o-e+Br-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,D=T>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(E,_*g*T),y.set(d,m*g*T);const S=[T,T,T,T,T,T];v.set(S,p*g*T)}const A=new Le;A.setAttribute("position",new _e(M,_)),A.setAttribute("uv",new _e(y,m)),A.setAttribute("faceIndex",new _e(v,p)),t.push(A),s>Br&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Hp(e,t,n){const i=new ni(e,t,n);return i.texture.mapping=Kl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ll(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function s3(e,t,n){const i=new Float32Array(Ys),s=new R(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Gp(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Wp(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function wf(){return`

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
	`}function r3(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Pl||l===Wh,h=l===Jr||l===Qr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Tu(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(n===null&&(n=new Tu(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function o3(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&fa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function a3(e,t,n,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],e.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let y=0,v=M.length;y<v;y+=3){const A=M[y+0],T=M[y+1],C=M[y+2];d.push(A,T,T,C,C,A)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const A=y+0,T=y+1,C=y+2;d.push(A,T,T,C,C,A)}}else return;const m=new(Z0(d)?eg:tg)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function l3(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,r,d*o),n.update(f,i,1)}function c(d,f,g){g!==0&&(e.drawElementsInstanced(i,f,r,d*o,g),n.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];n.update(m,i,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function c3(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function h3(e,t,n){const i=new WeakMap,s=new be;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let S=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*T*4*u),D=new J0(C,A,T,u);D.type=Ii,D.needsUpdate=!0;const E=v*4;for(let I=0;I<u;I++){const z=p[I],X=M[I],Q=y[I],B=A*T*4*I;for(let H=0;H<z.count;H++){const q=H*E;g===!0&&(s.fromBufferAttribute(z,H),C[B+q+0]=s.x,C[B+q+1]=s.y,C[B+q+2]=s.z,C[B+q+3]=0),_===!0&&(s.fromBufferAttribute(X,H),C[B+q+4]=s.x,C[B+q+5]=s.y,C[B+q+6]=s.z,C[B+q+7]=0),m===!0&&(s.fromBufferAttribute(Q,H),C[B+q+8]=s.x,C[B+q+9]=s.y,C[B+q+10]=s.z,C[B+q+11]=Q.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new ot(A,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function u3(e,t,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}const Sg=new un,Xp=new cg(1,1),bg=new J0,Eg=new J2,wg=new sg,Yp=[],qp=[],jp=new Float32Array(16),$p=new Float32Array(9),Kp=new Float32Array(4);function yo(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Qe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Jl(e,t){let n=qp[t];n===void 0&&(n=new Int32Array(t),qp[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function f3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function d3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2fv(this.addr,t),tn(n,t)}}function p3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qe(n,t))return;e.uniform3fv(this.addr,t),tn(n,t)}}function m3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4fv(this.addr,t),tn(n,t)}}function g3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tn(n,t)}else{if(Qe(n,i))return;Kp.set(i),e.uniformMatrix2fv(this.addr,!1,Kp),tn(n,i)}}function _3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tn(n,t)}else{if(Qe(n,i))return;$p.set(i),e.uniformMatrix3fv(this.addr,!1,$p),tn(n,i)}}function v3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tn(n,t)}else{if(Qe(n,i))return;jp.set(i),e.uniformMatrix4fv(this.addr,!1,jp),tn(n,i)}}function x3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2iv(this.addr,t),tn(n,t)}}function M3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3iv(this.addr,t),tn(n,t)}}function S3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4iv(this.addr,t),tn(n,t)}}function b3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function E3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2uiv(this.addr,t),tn(n,t)}}function w3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3uiv(this.addr,t),tn(n,t)}}function T3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4uiv(this.addr,t),tn(n,t)}}function A3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(Xp.compareFunction=K0,r=Xp):r=Sg,n.setTexture2D(t||r,s)}function C3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Eg,s)}function R3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||wg,s)}function P3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||bg,s)}function L3(e){switch(e){case 5126:return f3;case 35664:return d3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return _3;case 35676:return v3;case 5124:case 35670:return x3;case 35667:case 35671:return y3;case 35668:case 35672:return M3;case 35669:case 35673:return S3;case 5125:return b3;case 36294:return E3;case 36295:return w3;case 36296:return T3;case 35678:case 36198:case 36298:case 36306:case 35682:return A3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return P3}}function I3(e,t){e.uniform1fv(this.addr,t)}function D3(e,t){const n=yo(t,this.size,2);e.uniform2fv(this.addr,n)}function U3(e,t){const n=yo(t,this.size,3);e.uniform3fv(this.addr,n)}function N3(e,t){const n=yo(t,this.size,4);e.uniform4fv(this.addr,n)}function F3(e,t){const n=yo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function O3(e,t){const n=yo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function B3(e,t){const n=yo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function k3(e,t){e.uniform1iv(this.addr,t)}function z3(e,t){e.uniform2iv(this.addr,t)}function V3(e,t){e.uniform3iv(this.addr,t)}function H3(e,t){e.uniform4iv(this.addr,t)}function G3(e,t){e.uniform1uiv(this.addr,t)}function W3(e,t){e.uniform2uiv(this.addr,t)}function X3(e,t){e.uniform3uiv(this.addr,t)}function Y3(e,t){e.uniform4uiv(this.addr,t)}function q3(e,t,n){const i=this.cache,s=t.length,r=Jl(n,s);Qe(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Sg,r[o])}function j3(e,t,n){const i=this.cache,s=t.length,r=Jl(n,s);Qe(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Eg,r[o])}function $3(e,t,n){const i=this.cache,s=t.length,r=Jl(n,s);Qe(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||wg,r[o])}function K3(e,t,n){const i=this.cache,s=t.length,r=Jl(n,s);Qe(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||bg,r[o])}function Z3(e){switch(e){case 5126:return I3;case 35664:return D3;case 35665:return U3;case 35666:return N3;case 35674:return F3;case 35675:return O3;case 35676:return B3;case 5124:case 35670:return k3;case 35667:case 35671:return z3;case 35668:case 35672:return V3;case 35669:case 35673:return H3;case 5125:return G3;case 36294:return W3;case 36295:return X3;case 36296:return Y3;case 35678:case 36198:case 36298:case 36306:case 35682:return q3;case 35679:case 36299:case 36307:return j3;case 35680:case 36300:case 36308:case 36293:return $3;case 36289:case 36303:case 36311:case 36292:return K3}}class J3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=L3(n.type)}}class Q3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Z3(n.type)}}class tS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const gh=/(\w+)(\])?(\[|\.)?/g;function Zp(e,t){e.seq.push(t),e.map[t.id]=t}function eS(e,t,n){const i=e.name,s=i.length;for(gh.lastIndex=0;;){const r=gh.exec(i),o=gh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zp(n,c===void 0?new J3(a,e,t):new Q3(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new tS(a),Zp(n,u)),n=u}}}class Sl{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);eS(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function Jp(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const nS=37297;let iS=0;function sS(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Qp=new ee;function rS(e){ue._getMatrix(Qp,ue.workingColorSpace,e);const t=`mat3( ${Qp.elements.map(n=>n.toFixed(4))} )`;switch(ue.getTransfer(e)){case Ll:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function tm(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+sS(e.getShaderSource(t),a)}else return r}function oS(e,t){const n=rS(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function aS(e,t){let n;switch(t){case N0:n="Linear";break;case F0:n="Reinhard";break;case O0:n="Cineon";break;case tf:n="ACESFilmic";break;case k0:n="AgX";break;case z0:n="Neutral";break;case B0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const cl=new R;function lS(){ue.getLuminanceCoefficients(cl);const e=cl.x.toFixed(4),t=cl.y.toFixed(4),n=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cS(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function hS(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function uS(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function qo(e){return e!==""}function em(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(e){return e.replace(fS,pS)}const dS=new Map;function pS(e,t){let n=ne[t];if(n===void 0){const i=dS.get(t);if(i!==void 0)n=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Au(n)}const mS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function im(e){return e.replace(mS,gS)}function gS(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function _S(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===I0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===D0?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function vS(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Jr:case Qr:t="ENVMAP_TYPE_CUBE";break;case Kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xS(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Qr:t="ENVMAP_MODE_REFRACTION";break}return t}function yS(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case U0:t="ENVMAP_BLENDING_MULTIPLY";break;case g2:t="ENVMAP_BLENDING_MIX";break;case _2:t="ENVMAP_BLENDING_ADD";break}return t}function MS(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function SS(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=_S(n),c=vS(n),h=xS(n),u=yS(n),d=MS(n),f=cS(n),g=hS(r),_=s.createProgram();let m,p,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[sm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[sm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ms?"#define TONE_MAPPING":"",n.toneMapping!==Ms?ne.tonemapping_pars_fragment:"",n.toneMapping!==Ms?aS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,oS("linearToOutputTexel",n.outputColorSpace),lS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qo).join(`
`)),o=Au(o),o=em(o,n),o=nm(o,n),a=Au(a),a=em(a,n),a=nm(a,n),o=im(o),a=im(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+o,v=M+p+a,A=Jp(s,s.VERTEX_SHADER,y),T=Jp(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,T),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(e.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(A)||"",Q=s.getShaderInfoLog(T)||"",B=z.trim(),H=X.trim(),q=Q.trim();let V=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,A,T);else{const at=tm(s,A,"vertex"),ct=tm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+at+`
`+ct)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||q==="")&&(st=!1);st&&(I.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(A),s.deleteShader(T),D=new Sl(s,_),E=uS(s,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,nS)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let bS=0;class ES{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new wS(t),n.set(t,i)),i}}class wS{constructor(t){this.id=bS++,this.code=t,this.usedTimes=0}}function TS(e,t,n,i,s,r,o){const a=new ff,l=new ES,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,I,z,X){const Q=z.fog,B=X.geometry,H=E.isMeshStandardMaterial?z.environment:null,q=(E.isMeshStandardMaterial?n:t).get(E.envMap||H),V=q&&q.mapping===Kl?q.image.height:null,st=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ct=at!==void 0?at.length:0;let vt=0;B.morphAttributes.position!==void 0&&(vt=1),B.morphAttributes.normal!==void 0&&(vt=2),B.morphAttributes.color!==void 0&&(vt=3);let Tt,qt,jt,K;if(st){const ge=Ri[st];Tt=ge.vertexShader,qt=ge.fragmentShader}else Tt=E.vertexShader,qt=E.fragmentShader,l.update(E),jt=l.getVertexShaderID(E),K=l.getFragmentShaderID(E);const Z=e.getRenderTarget(),gt=e.state.buffers.depth.getReversed(),At=X.isInstancedMesh===!0,wt=X.isBatchedMesh===!0,Jt=!!E.map,he=!!E.matcap,P=!!q,et=!!E.aoMap,$=!!E.lightMap,tt=!!E.bumpMap,J=!!E.normalMap,mt=!!E.displacementMap,lt=!!E.emissiveMap,rt=!!E.metalnessMap,St=!!E.roughnessMap,xt=E.anisotropy>0,w=E.clearcoat>0,x=E.dispersion>0,k=E.iridescence>0,Y=E.sheen>0,it=E.transmission>0,j=xt&&!!E.anisotropyMap,Lt=w&&!!E.clearcoatMap,pt=w&&!!E.clearcoatNormalMap,Ut=w&&!!E.clearcoatRoughnessMap,Nt=k&&!!E.iridescenceMap,ht=k&&!!E.iridescenceThicknessMap,Et=Y&&!!E.sheenColorMap,Kt=Y&&!!E.sheenRoughnessMap,kt=!!E.specularMap,Mt=!!E.specularColorMap,te=!!E.specularIntensityMap,U=it&&!!E.transmissionMap,dt=it&&!!E.thicknessMap,_t=!!E.gradientMap,Pt=!!E.alphaMap,ut=E.alphaTest>0,nt=!!E.alphaHash,Ft=!!E.extensions;let Qt=Ms;E.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Qt=e.toneMapping);const Te={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:Tt,fragmentShader:qt,defines:E.defines,customVertexShaderID:jt,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:wt,batchingColor:wt&&X._colorsTexture!==null,instancing:At,instancingColor:At&&X.instanceColor!==null,instancingMorph:At&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:to,alphaToCoverage:!!E.alphaToCoverage,map:Jt,matcap:he,envMap:P,envMapMode:P&&q.mapping,envMapCubeUVHeight:V,aoMap:et,lightMap:$,bumpMap:tt,normalMap:J,displacementMap:d&&mt,emissiveMap:lt,normalMapObjectSpace:J&&E.normalMapType===M2,normalMapTangentSpace:J&&E.normalMapType===$0,metalnessMap:rt,roughnessMap:St,anisotropy:xt,anisotropyMap:j,clearcoat:w,clearcoatMap:Lt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ut,dispersion:x,iridescence:k,iridescenceMap:Nt,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:Et,sheenRoughnessMap:Kt,specularMap:kt,specularColorMap:Mt,specularIntensityMap:te,transmission:it,transmissionMap:U,thicknessMap:dt,gradientMap:_t,opaque:E.transparent===!1&&E.blending===ys&&E.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ut,alphaHash:nt,combine:E.combine,mapUv:Jt&&_(E.map.channel),aoMapUv:et&&_(E.aoMap.channel),lightMapUv:$&&_(E.lightMap.channel),bumpMapUv:tt&&_(E.bumpMap.channel),normalMapUv:J&&_(E.normalMap.channel),displacementMapUv:mt&&_(E.displacementMap.channel),emissiveMapUv:lt&&_(E.emissiveMap.channel),metalnessMapUv:rt&&_(E.metalnessMap.channel),roughnessMapUv:St&&_(E.roughnessMap.channel),anisotropyMapUv:j&&_(E.anisotropyMap.channel),clearcoatMapUv:Lt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&_(E.sheenRoughnessMap.channel),specularMapUv:kt&&_(E.specularMap.channel),specularColorMapUv:Mt&&_(E.specularColorMap.channel),specularIntensityMapUv:te&&_(E.specularIntensityMap.channel),transmissionMapUv:U&&_(E.transmissionMap.channel),thicknessMapUv:dt&&_(E.thicknessMap.channel),alphaMapUv:Pt&&_(E.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(J||xt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!B.attributes.uv&&(Jt||Pt),fog:!!Q,useFog:E.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:X.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Jt&&E.map.isVideoTexture===!0&&ue.getTransfer(E.map.colorSpace)===xe,decodeVideoTextureEmissive:lt&&E.emissiveMap.isVideoTexture===!0&&ue.getTransfer(E.emissiveMap.colorSpace)===xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Nn,flipSided:E.side===_n,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ft&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&E.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(M(S,E),y(S,E),S.push(e.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const S=g[E.type];let I;if(S){const z=Ri[S];I=da.clone(z.uniforms)}else I=E.uniforms;return I}function A(E,S){let I;for(let z=0,X=h.length;z<X;z++){const Q=h[z];if(Q.cacheKey===S){I=Q,++I.usedTimes;break}}return I===void 0&&(I=new SS(e,S,E,r),h.push(I)),I}function T(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:D}}function AS(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function CS(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function rm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function om(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function c(u,d){n.length>1&&n.sort(u||CS),i.length>1&&i.sort(d||rm),s.length>1&&s.sort(d||rm)}function h(){for(let u=t,d=e.length;u<d;u++){const f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function RS(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new om,e.set(i,[o])):s>=r.length?(o=new om,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function PS(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new R,color:new Ht};break;case"SpotLight":n={position:new R,direction:new R,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new R,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":n={direction:new R,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":n={color:new Ht,position:new R,halfWidth:new R,halfHeight:new R};break}return e[t.id]=n,n}}}function LS(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let IS=0;function DS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function US(e){const t=new PS,n=LS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,r=new me,o=new me;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,y=0,v=0,A=0,T=0,C=0;c.sort(DS);for(let E=0,S=c.length;E<S;E++){const I=c[E],z=I.color,X=I.intensity,Q=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*X,u+=z.g*X,d+=z.b*X;else if(I.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(I.sh.coefficients[H],X);C++}else if(I.isDirectionalLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const q=I.shadow,V=n.get(I);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=I.shadow.matrix,M++}i.directional[f]=H,f++}else if(I.isSpotLight){const H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(z).multiplyScalar(X),H.distance=Q,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[_]=H;const q=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,q.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[_]=q.matrix,I.castShadow){const V=n.get(I);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=B,v++}_++}else if(I.isRectAreaLight){const H=t.get(I);H.color.copy(z).multiplyScalar(X),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=H,m++}else if(I.isPointLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){const q=I.shadow,V=n.get(I);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=H,g++}else if(I.isHemisphereLight){const H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(X),H.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[p]=H,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==A||D.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=A,D.numLightProbes=C,i.version=IS++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function am(e){const t=new US(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function NS(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new am(e),t.set(s,[a])):r>=o.length?(a=new am(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const FS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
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
}`;function BS(e,t,n){let i=new pf;const s=new ot,r=new ot,o=new be,a=new rx({depthPacking:y2}),l=new ox,c={},h=n.maxTextureSize,u={[os]:_n,[_n]:os,[Nn]:Nn},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:FS,fragmentShader:OS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I0;let p=this.type;this.render=function(T,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=e.getRenderTarget(),S=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),z=e.state;z.setBlending(es),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const X=p!==ji&&this.type===ji,Q=p===ji&&this.type!==ji;for(let B=0,H=T.length;B<H;B++){const q=T[B],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const st=V.getFrameExtents();if(s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y)),V.map===null||X===!0||Q===!0){const ct=this.type!==ji?{minFilter:Fn,magFilter:Fn}:{};V.map!==null&&V.map.dispose(),V.map=new ni(s.x,s.y,ct),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();const at=V.getViewportCount();for(let ct=0;ct<at;ct++){const vt=V.getViewport(ct);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),z.viewport(o),V.updateMatrices(q,ct),i=V.getFrustum(),v(C,D,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===ji&&M(V,D),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(E,S,I)};function M(T,C){const D=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(C,null,D,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(C,null,D,f,_,null)}function y(T,C,D,E){let S=null;const I=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=D.isPointLight===!0?l:a,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const z=S.uuid,X=C.uuid;let Q=c[z];Q===void 0&&(Q={},c[z]=Q);let B=Q[X];B===void 0&&(B=S.clone(),Q[X]=B,C.addEventListener("dispose",A)),S=B}if(S.visible=C.visible,S.wireframe=C.wireframe,E===ji?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=e.properties.get(S);z.light=D}return S}function v(T,C,D,E,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ji)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const X=t.update(T),Q=T.material;if(Array.isArray(Q)){const B=X.groups;for(let H=0,q=B.length;H<q;H++){const V=B[H],st=Q[V.materialIndex];if(st&&st.visible){const at=y(T,st,E,S);T.onBeforeShadow(e,T,C,D,X,at,V),e.renderBufferDirect(D,null,X,at,T,V),T.onAfterShadow(e,T,C,D,X,at,V)}}}else if(Q.visible){const B=y(T,Q,E,S);T.onBeforeShadow(e,T,C,D,X,B,null),e.renderBufferDirect(D,null,X,B,T,null),T.onAfterShadow(e,T,C,D,X,B,null)}}const z=T.children;for(let X=0,Q=z.length;X<Q;X++)v(z[X],C,D,E,S)}function A(T){T.target.removeEventListener("dispose",A);for(const D in c){const E=c[D],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const kS={[Oh]:Bh,[kh]:Hh,[zh]:Gh,[Zr]:Vh,[Bh]:Oh,[Hh]:kh,[Gh]:zh,[Vh]:Zr};function zS(e,t){function n(){let U=!1;const dt=new be;let _t=null;const Pt=new be(0,0,0,0);return{setMask:function(ut){_t!==ut&&!U&&(e.colorMask(ut,ut,ut,ut),_t=ut)},setLocked:function(ut){U=ut},setClear:function(ut,nt,Ft,Qt,Te){Te===!0&&(ut*=Qt,nt*=Qt,Ft*=Qt),dt.set(ut,nt,Ft,Qt),Pt.equals(dt)===!1&&(e.clearColor(ut,nt,Ft,Qt),Pt.copy(dt))},reset:function(){U=!1,_t=null,Pt.set(-1,0,0,0)}}}function i(){let U=!1,dt=!1,_t=null,Pt=null,ut=null;return{setReversed:function(nt){if(dt!==nt){const Ft=t.get("EXT_clip_control");nt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),dt=nt;const Qt=ut;ut=null,this.setClear(Qt)}},getReversed:function(){return dt},setTest:function(nt){nt?Z(e.DEPTH_TEST):gt(e.DEPTH_TEST)},setMask:function(nt){_t!==nt&&!U&&(e.depthMask(nt),_t=nt)},setFunc:function(nt){if(dt&&(nt=kS[nt]),Pt!==nt){switch(nt){case Oh:e.depthFunc(e.NEVER);break;case Bh:e.depthFunc(e.ALWAYS);break;case kh:e.depthFunc(e.LESS);break;case Zr:e.depthFunc(e.LEQUAL);break;case zh:e.depthFunc(e.EQUAL);break;case Vh:e.depthFunc(e.GEQUAL);break;case Hh:e.depthFunc(e.GREATER);break;case Gh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Pt=nt}},setLocked:function(nt){U=nt},setClear:function(nt){ut!==nt&&(dt&&(nt=1-nt),e.clearDepth(nt),ut=nt)},reset:function(){U=!1,_t=null,Pt=null,ut=null,dt=!1}}}function s(){let U=!1,dt=null,_t=null,Pt=null,ut=null,nt=null,Ft=null,Qt=null,Te=null;return{setTest:function(ge){U||(ge?Z(e.STENCIL_TEST):gt(e.STENCIL_TEST))},setMask:function(ge){dt!==ge&&!U&&(e.stencilMask(ge),dt=ge)},setFunc:function(ge,Hi,Ei){(_t!==ge||Pt!==Hi||ut!==Ei)&&(e.stencilFunc(ge,Hi,Ei),_t=ge,Pt=Hi,ut=Ei)},setOp:function(ge,Hi,Ei){(nt!==ge||Ft!==Hi||Qt!==Ei)&&(e.stencilOp(ge,Hi,Ei),nt=ge,Ft=Hi,Qt=Ei)},setLocked:function(ge){U=ge},setClear:function(ge){Te!==ge&&(e.clearStencil(ge),Te=ge)},reset:function(){U=!1,dt=null,_t=null,Pt=null,ut=null,nt=null,Ft=null,Qt=null,Te=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,A=null,T=null,C=new Ht(0,0,0),D=0,E=!1,S=null,I=null,z=null,X=null,Q=null;const B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,q=0;const V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=q>=2);let st=null,at={};const ct=e.getParameter(e.SCISSOR_BOX),vt=e.getParameter(e.VIEWPORT),Tt=new be().fromArray(ct),qt=new be().fromArray(vt);function jt(U,dt,_t,Pt){const ut=new Uint8Array(4),nt=e.createTexture();e.bindTexture(U,nt),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ft=0;Ft<_t;Ft++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(dt,0,e.RGBA,1,1,Pt,0,e.RGBA,e.UNSIGNED_BYTE,ut):e.texImage2D(dt+Ft,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ut);return nt}const K={};K[e.TEXTURE_2D]=jt(e.TEXTURE_2D,e.TEXTURE_2D,1),K[e.TEXTURE_CUBE_MAP]=jt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[e.TEXTURE_2D_ARRAY]=jt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),K[e.TEXTURE_3D]=jt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(e.DEPTH_TEST),o.setFunc(Zr),tt(!1),J(Kd),Z(e.CULL_FACE),et(es);function Z(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function At(U,dt){return u[U]!==dt?(e.bindFramebuffer(U,dt),u[U]=dt,U===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=dt),U===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=dt),!0):!1}function wt(U,dt){let _t=f,Pt=!1;if(U){_t=d.get(dt),_t===void 0&&(_t=[],d.set(dt,_t));const ut=U.textures;if(_t.length!==ut.length||_t[0]!==e.COLOR_ATTACHMENT0){for(let nt=0,Ft=ut.length;nt<Ft;nt++)_t[nt]=e.COLOR_ATTACHMENT0+nt;_t.length=ut.length,Pt=!0}}else _t[0]!==e.BACK&&(_t[0]=e.BACK,Pt=!0);Pt&&e.drawBuffers(_t)}function Jt(U){return g!==U?(e.useProgram(U),g=U,!0):!1}const he={[Xs]:e.FUNC_ADD,[Q_]:e.FUNC_SUBTRACT,[t2]:e.FUNC_REVERSE_SUBTRACT};he[e2]=e.MIN,he[n2]=e.MAX;const P={[i2]:e.ZERO,[s2]:e.ONE,[r2]:e.SRC_COLOR,[Nh]:e.SRC_ALPHA,[u2]:e.SRC_ALPHA_SATURATE,[c2]:e.DST_COLOR,[a2]:e.DST_ALPHA,[o2]:e.ONE_MINUS_SRC_COLOR,[Fh]:e.ONE_MINUS_SRC_ALPHA,[h2]:e.ONE_MINUS_DST_COLOR,[l2]:e.ONE_MINUS_DST_ALPHA,[f2]:e.CONSTANT_COLOR,[d2]:e.ONE_MINUS_CONSTANT_COLOR,[p2]:e.CONSTANT_ALPHA,[m2]:e.ONE_MINUS_CONSTANT_ALPHA};function et(U,dt,_t,Pt,ut,nt,Ft,Qt,Te,ge){if(U===es){_===!0&&(gt(e.BLEND),_=!1);return}if(_===!1&&(Z(e.BLEND),_=!0),U!==J_){if(U!==m||ge!==E){if((p!==Xs||v!==Xs)&&(e.blendEquation(e.FUNC_ADD),p=Xs,v=Xs),ge)switch(U){case ys:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ae:e.blendFunc(e.ONE,e.ONE);break;case Zd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Jd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ys:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ae:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Zd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,y=null,A=null,T=null,C.set(0,0,0),D=0,m=U,E=ge}return}ut=ut||dt,nt=nt||_t,Ft=Ft||Pt,(dt!==p||ut!==v)&&(e.blendEquationSeparate(he[dt],he[ut]),p=dt,v=ut),(_t!==M||Pt!==y||nt!==A||Ft!==T)&&(e.blendFuncSeparate(P[_t],P[Pt],P[nt],P[Ft]),M=_t,y=Pt,A=nt,T=Ft),(Qt.equals(C)===!1||Te!==D)&&(e.blendColor(Qt.r,Qt.g,Qt.b,Te),C.copy(Qt),D=Te),m=U,E=!1}function $(U,dt){U.side===Nn?gt(e.CULL_FACE):Z(e.CULL_FACE);let _t=U.side===_n;dt&&(_t=!_t),tt(_t),U.blending===ys&&U.transparent===!1?et(es):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Pt=U.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):gt(e.SAMPLE_ALPHA_TO_COVERAGE)}function tt(U){S!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),S=U)}function J(U){U!==K_?(Z(e.CULL_FACE),U!==I&&(U===Kd?e.cullFace(e.BACK):U===Z_?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):gt(e.CULL_FACE),I=U}function mt(U){U!==z&&(H&&e.lineWidth(U),z=U)}function lt(U,dt,_t){U?(Z(e.POLYGON_OFFSET_FILL),(X!==dt||Q!==_t)&&(e.polygonOffset(dt,_t),X=dt,Q=_t)):gt(e.POLYGON_OFFSET_FILL)}function rt(U){U?Z(e.SCISSOR_TEST):gt(e.SCISSOR_TEST)}function St(U){U===void 0&&(U=e.TEXTURE0+B-1),st!==U&&(e.activeTexture(U),st=U)}function xt(U,dt,_t){_t===void 0&&(st===null?_t=e.TEXTURE0+B-1:_t=st);let Pt=at[_t];Pt===void 0&&(Pt={type:void 0,texture:void 0},at[_t]=Pt),(Pt.type!==U||Pt.texture!==dt)&&(st!==_t&&(e.activeTexture(_t),st=_t),e.bindTexture(U,dt||K[U]),Pt.type=U,Pt.texture=dt)}function w(){const U=at[st];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{e.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{e.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{e.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{e.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{e.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{e.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{e.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{e.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(U){Tt.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),Tt.copy(U))}function Kt(U){qt.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),qt.copy(U))}function kt(U,dt){let _t=c.get(dt);_t===void 0&&(_t=new WeakMap,c.set(dt,_t));let Pt=_t.get(U);Pt===void 0&&(Pt=e.getUniformBlockIndex(dt,U.name),_t.set(U,Pt))}function Mt(U,dt){const Pt=c.get(dt).get(U);l.get(dt)!==Pt&&(e.uniformBlockBinding(dt,Pt,U.__bindingPointIndex),l.set(dt,Pt))}function te(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},st=null,at={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,A=null,T=null,C=new Ht(0,0,0),D=0,E=!1,S=null,I=null,z=null,X=null,Q=null,Tt.set(0,0,e.canvas.width,e.canvas.height),qt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:gt,bindFramebuffer:At,drawBuffers:wt,useProgram:Jt,setBlending:et,setMaterial:$,setFlipSided:tt,setCullFace:J,setLineWidth:mt,setPolygonOffset:lt,setScissorTest:rt,activeTexture:St,bindTexture:xt,unbindTexture:w,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:Nt,texImage3D:ht,updateUBOMapping:kt,uniformBlockBinding:Mt,texStorage2D:pt,texStorage3D:Ut,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:j,compressedTexSubImage3D:Lt,scissor:Et,viewport:Kt,reset:te}}function VS(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return f?new OffscreenCanvas(w,x):Dl("canvas")}function _(w,x,k){let Y=1;const it=xt(w);if((it.width>k||it.height>k)&&(Y=k/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const j=Math.floor(Y*it.width),Lt=Math.floor(Y*it.height);u===void 0&&(u=g(j,Lt));const pt=x?g(j,Lt):u;return pt.width=j,pt.height=Lt,pt.getContext("2d").drawImage(w,0,0,j,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Lt+")."),pt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){e.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(w,x,k,Y,it=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=x;if(x===e.RED&&(k===e.FLOAT&&(j=e.R32F),k===e.HALF_FLOAT&&(j=e.R16F),k===e.UNSIGNED_BYTE&&(j=e.R8)),x===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.R8UI),k===e.UNSIGNED_SHORT&&(j=e.R16UI),k===e.UNSIGNED_INT&&(j=e.R32UI),k===e.BYTE&&(j=e.R8I),k===e.SHORT&&(j=e.R16I),k===e.INT&&(j=e.R32I)),x===e.RG&&(k===e.FLOAT&&(j=e.RG32F),k===e.HALF_FLOAT&&(j=e.RG16F),k===e.UNSIGNED_BYTE&&(j=e.RG8)),x===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RG8UI),k===e.UNSIGNED_SHORT&&(j=e.RG16UI),k===e.UNSIGNED_INT&&(j=e.RG32UI),k===e.BYTE&&(j=e.RG8I),k===e.SHORT&&(j=e.RG16I),k===e.INT&&(j=e.RG32I)),x===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RGB8UI),k===e.UNSIGNED_SHORT&&(j=e.RGB16UI),k===e.UNSIGNED_INT&&(j=e.RGB32UI),k===e.BYTE&&(j=e.RGB8I),k===e.SHORT&&(j=e.RGB16I),k===e.INT&&(j=e.RGB32I)),x===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),k===e.UNSIGNED_INT&&(j=e.RGBA32UI),k===e.BYTE&&(j=e.RGBA8I),k===e.SHORT&&(j=e.RGBA16I),k===e.INT&&(j=e.RGBA32I)),x===e.RGB&&(k===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),x===e.RGBA){const Lt=it?Ll:ue.getTransfer(Y);k===e.FLOAT&&(j=e.RGBA32F),k===e.HALF_FLOAT&&(j=e.RGBA16F),k===e.UNSIGNED_BYTE&&(j=Lt===xe?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(w,x){let k;return w?x===null||x===er||x===la?k=e.DEPTH24_STENCIL8:x===Ii?k=e.DEPTH32F_STENCIL8:x===aa&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===er||x===la?k=e.DEPTH_COMPONENT24:x===Ii?k=e.DEPTH_COMPONENT32F:x===aa&&(k=e.DEPTH_COMPONENT16),k}function A(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Fn&&w.minFilter!==Qn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function T(w){const x=w.target;x.removeEventListener("dispose",T),D(x),x.isVideoTexture&&h.delete(x)}function C(w){const x=w.target;x.removeEventListener("dispose",C),S(x)}function D(w){const x=i.get(w);if(x.__webglInit===void 0)return;const k=w.source,Y=d.get(k);if(Y){const it=Y[x.__cacheKey];it.usedTimes--,it.usedTimes===0&&E(w),Object.keys(Y).length===0&&d.delete(k)}i.remove(w)}function E(w){const x=i.get(w);e.deleteTexture(x.__webglTexture);const k=w.source,Y=d.get(k);delete Y[x.__cacheKey],o.memory.textures--}function S(w){const x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let it=0;it<x.__webglFramebuffer[Y].length;it++)e.deleteFramebuffer(x.__webglFramebuffer[Y][it]);else e.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)e.deleteFramebuffer(x.__webglFramebuffer[Y]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=w.textures;for(let Y=0,it=k.length;Y<it;Y++){const j=i.get(k[Y]);j.__webglTexture&&(e.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(w)}let I=0;function z(){I=0}function X(){const w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function Q(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function B(w,x){const k=i.get(w);if(w.isVideoTexture&&rt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,w,x);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+x)}function H(w,x){const k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){K(k,w,x);return}n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+x)}function q(w,x){const k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){K(k,w,x);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+x)}function V(w,x){const k=i.get(w);if(w.version>0&&k.__version!==w.version){Z(k,w,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+x)}const st={[oa]:e.REPEAT,[js]:e.CLAMP_TO_EDGE,[Xh]:e.MIRRORED_REPEAT},at={[Fn]:e.NEAREST,[v2]:e.NEAREST_MIPMAP_NEAREST,[La]:e.NEAREST_MIPMAP_LINEAR,[Qn]:e.LINEAR,[Nc]:e.LINEAR_MIPMAP_NEAREST,[Qi]:e.LINEAR_MIPMAP_LINEAR},ct={[S2]:e.NEVER,[C2]:e.ALWAYS,[b2]:e.LESS,[K0]:e.LEQUAL,[E2]:e.EQUAL,[A2]:e.GEQUAL,[w2]:e.GREATER,[T2]:e.NOTEQUAL};function vt(w,x){if(x.type===Ii&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Qn||x.magFilter===Nc||x.magFilter===La||x.magFilter===Qi||x.minFilter===Qn||x.minFilter===Nc||x.minFilter===La||x.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,st[x.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,st[x.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,st[x.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,at[x.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,at[x.minFilter]),x.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,ct[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Fn||x.minFilter!==La&&x.minFilter!==Qi||x.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Tt(w,x){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",T));const Y=x.source;let it=d.get(Y);it===void 0&&(it={},d.set(Y,it));const j=Q(x);if(j!==w.__cacheKey){it[j]===void 0&&(it[j]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[j].usedTimes++;const Lt=it[w.__cacheKey];Lt!==void 0&&(it[w.__cacheKey].usedTimes--,Lt.usedTimes===0&&E(x)),w.__cacheKey=j,w.__webglTexture=it[j].texture}return k}function qt(w,x,k){return Math.floor(Math.floor(w/k)/x)}function jt(w,x,k,Y){const j=w.updateRanges;if(j.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,k,Y,x.data);else{j.sort((ht,Et)=>ht.start-Et.start);let Lt=0;for(let ht=1;ht<j.length;ht++){const Et=j[Lt],Kt=j[ht],kt=Et.start+Et.count,Mt=qt(Kt.start,x.width,4),te=qt(Et.start,x.width,4);Kt.start<=kt+1&&Mt===te&&qt(Kt.start+Kt.count-1,x.width,4)===Mt?Et.count=Math.max(Et.count,Kt.start+Kt.count-Et.start):(++Lt,j[Lt]=Kt)}j.length=Lt+1;const pt=e.getParameter(e.UNPACK_ROW_LENGTH),Ut=e.getParameter(e.UNPACK_SKIP_PIXELS),Nt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let ht=0,Et=j.length;ht<Et;ht++){const Kt=j[ht],kt=Math.floor(Kt.start/4),Mt=Math.ceil(Kt.count/4),te=kt%x.width,U=Math.floor(kt/x.width),dt=Mt,_t=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,te),e.pixelStorei(e.UNPACK_SKIP_ROWS,U),n.texSubImage2D(e.TEXTURE_2D,0,te,U,dt,_t,k,Y,x.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,pt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(e.UNPACK_SKIP_ROWS,Nt)}}function K(w,x,k){let Y=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=e.TEXTURE_3D);const it=Tt(w,x),j=x.source;n.bindTexture(Y,w.__webglTexture,e.TEXTURE0+k);const Lt=i.get(j);if(j.version!==Lt.__version||it===!0){n.activeTexture(e.TEXTURE0+k);const pt=ue.getPrimaries(ue.workingColorSpace),Ut=x.colorSpace===_s?null:ue.getPrimaries(x.colorSpace),Nt=x.colorSpace===_s||pt===Ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ht=_(x.image,!1,s.maxTextureSize);ht=St(x,ht);const Et=r.convert(x.format,x.colorSpace),Kt=r.convert(x.type);let kt=y(x.internalFormat,Et,Kt,x.colorSpace,x.isVideoTexture);vt(Y,x);let Mt;const te=x.mipmaps,U=x.isVideoTexture!==!0,dt=Lt.__version===void 0||it===!0,_t=j.dataReady,Pt=A(x,ht);if(x.isDepthTexture)kt=v(x.format===ha,x.type),dt&&(U?n.texStorage2D(e.TEXTURE_2D,1,kt,ht.width,ht.height):n.texImage2D(e.TEXTURE_2D,0,kt,ht.width,ht.height,0,Et,Kt,null));else if(x.isDataTexture)if(te.length>0){U&&dt&&n.texStorage2D(e.TEXTURE_2D,Pt,kt,te[0].width,te[0].height);for(let ut=0,nt=te.length;ut<nt;ut++)Mt=te[ut],U?_t&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,Et,Kt,Mt.data):n.texImage2D(e.TEXTURE_2D,ut,kt,Mt.width,Mt.height,0,Et,Kt,Mt.data);x.generateMipmaps=!1}else U?(dt&&n.texStorage2D(e.TEXTURE_2D,Pt,kt,ht.width,ht.height),_t&&jt(x,ht,Et,Kt)):n.texImage2D(e.TEXTURE_2D,0,kt,ht.width,ht.height,0,Et,Kt,ht.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Pt,kt,te[0].width,te[0].height,ht.depth);for(let ut=0,nt=te.length;ut<nt;ut++)if(Mt=te[ut],x.format!==gi)if(Et!==null)if(U){if(_t)if(x.layerUpdates.size>0){const Ft=Bp(Mt.width,Mt.height,x.format,x.type);for(const Qt of x.layerUpdates){const Te=Mt.data.subarray(Qt*Ft/Mt.data.BYTES_PER_ELEMENT,(Qt+1)*Ft/Mt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,Qt,Mt.width,Mt.height,1,Et,Te)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,ht.depth,Et,Mt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ut,kt,Mt.width,Mt.height,ht.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?_t&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,ht.depth,Et,Kt,Mt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ut,kt,Mt.width,Mt.height,ht.depth,0,Et,Kt,Mt.data)}else{U&&dt&&n.texStorage2D(e.TEXTURE_2D,Pt,kt,te[0].width,te[0].height);for(let ut=0,nt=te.length;ut<nt;ut++)Mt=te[ut],x.format!==gi?Et!==null?U?_t&&n.compressedTexSubImage2D(e.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,Et,Mt.data):n.compressedTexImage2D(e.TEXTURE_2D,ut,kt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?_t&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,Et,Kt,Mt.data):n.texImage2D(e.TEXTURE_2D,ut,kt,Mt.width,Mt.height,0,Et,Kt,Mt.data)}else if(x.isDataArrayTexture)if(U){if(dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Pt,kt,ht.width,ht.height,ht.depth),_t)if(x.layerUpdates.size>0){const ut=Bp(ht.width,ht.height,x.format,x.type);for(const nt of x.layerUpdates){const Ft=ht.data.subarray(nt*ut/ht.data.BYTES_PER_ELEMENT,(nt+1)*ut/ht.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,ht.width,ht.height,1,Et,Kt,Ft)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,Kt,ht.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,Et,Kt,ht.data);else if(x.isData3DTexture)U?(dt&&n.texStorage3D(e.TEXTURE_3D,Pt,kt,ht.width,ht.height,ht.depth),_t&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,Kt,ht.data)):n.texImage3D(e.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,Et,Kt,ht.data);else if(x.isFramebufferTexture){if(dt)if(U)n.texStorage2D(e.TEXTURE_2D,Pt,kt,ht.width,ht.height);else{let ut=ht.width,nt=ht.height;for(let Ft=0;Ft<Pt;Ft++)n.texImage2D(e.TEXTURE_2D,Ft,kt,ut,nt,0,Et,Kt,null),ut>>=1,nt>>=1}}else if(te.length>0){if(U&&dt){const ut=xt(te[0]);n.texStorage2D(e.TEXTURE_2D,Pt,kt,ut.width,ut.height)}for(let ut=0,nt=te.length;ut<nt;ut++)Mt=te[ut],U?_t&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,Et,Kt,Mt):n.texImage2D(e.TEXTURE_2D,ut,kt,Et,Kt,Mt);x.generateMipmaps=!1}else if(U){if(dt){const ut=xt(ht);n.texStorage2D(e.TEXTURE_2D,Pt,kt,ut.width,ut.height)}_t&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Et,Kt,ht)}else n.texImage2D(e.TEXTURE_2D,0,kt,Et,Kt,ht);m(x)&&p(Y),Lt.__version=j.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Z(w,x,k){if(x.image.length!==6)return;const Y=Tt(w,x),it=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+k);const j=i.get(it);if(it.version!==j.__version||Y===!0){n.activeTexture(e.TEXTURE0+k);const Lt=ue.getPrimaries(ue.workingColorSpace),pt=x.colorSpace===_s?null:ue.getPrimaries(x.colorSpace),Ut=x.colorSpace===_s||Lt===pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Nt=x.isCompressedTexture||x.image[0].isCompressedTexture,ht=x.image[0]&&x.image[0].isDataTexture,Et=[];for(let nt=0;nt<6;nt++)!Nt&&!ht?Et[nt]=_(x.image[nt],!0,s.maxCubemapSize):Et[nt]=ht?x.image[nt].image:x.image[nt],Et[nt]=St(x,Et[nt]);const Kt=Et[0],kt=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),te=y(x.internalFormat,kt,Mt,x.colorSpace),U=x.isVideoTexture!==!0,dt=j.__version===void 0||Y===!0,_t=it.dataReady;let Pt=A(x,Kt);vt(e.TEXTURE_CUBE_MAP,x);let ut;if(Nt){U&&dt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Pt,te,Kt.width,Kt.height);for(let nt=0;nt<6;nt++){ut=Et[nt].mipmaps;for(let Ft=0;Ft<ut.length;Ft++){const Qt=ut[Ft];x.format!==gi?kt!==null?U?_t&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,0,0,Qt.width,Qt.height,kt,Qt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,te,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,0,0,Qt.width,Qt.height,kt,Mt,Qt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft,te,Qt.width,Qt.height,0,kt,Mt,Qt.data)}}}else{if(ut=x.mipmaps,U&&dt){ut.length>0&&Pt++;const nt=xt(Et[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Pt,te,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ht){U?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Et[nt].width,Et[nt].height,kt,Mt,Et[nt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Et[nt].width,Et[nt].height,0,kt,Mt,Et[nt].data);for(let Ft=0;Ft<ut.length;Ft++){const Te=ut[Ft].image[nt].image;U?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,0,0,Te.width,Te.height,kt,Mt,Te.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,te,Te.width,Te.height,0,kt,Mt,Te.data)}}else{U?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,kt,Mt,Et[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,kt,Mt,Et[nt]);for(let Ft=0;Ft<ut.length;Ft++){const Qt=ut[Ft];U?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,0,0,kt,Mt,Qt.image[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ft+1,te,kt,Mt,Qt.image[nt])}}}m(x)&&p(e.TEXTURE_CUBE_MAP),j.__version=it.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function gt(w,x,k,Y,it,j){const Lt=r.convert(k.format,k.colorSpace),pt=r.convert(k.type),Ut=y(k.internalFormat,Lt,pt,k.colorSpace),Nt=i.get(x),ht=i.get(k);if(ht.__renderTarget=x,!Nt.__hasExternalTextures){const Et=Math.max(1,x.width>>j),Kt=Math.max(1,x.height>>j);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,j,Ut,Et,Kt,x.depth,0,Lt,pt,null):n.texImage2D(it,j,Ut,Et,Kt,0,Lt,pt,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),lt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,it,ht.__webglTexture,0,mt(x)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,it,ht.__webglTexture,j),n.bindFramebuffer(e.FRAMEBUFFER,null)}function At(w,x,k){if(e.bindRenderbuffer(e.RENDERBUFFER,w),x.depthBuffer){const Y=x.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,j=v(x.stencilBuffer,it),Lt=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pt=mt(x);lt(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pt,j,x.width,x.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,pt,j,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,j,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Lt,e.RENDERBUFFER,w)}else{const Y=x.textures;for(let it=0;it<Y.length;it++){const j=Y[it],Lt=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),Ut=y(j.internalFormat,Lt,pt,j.colorSpace),Nt=mt(x);k&&lt(x)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Nt,Ut,x.width,x.height):lt(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Nt,Ut,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Ut,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function wt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),B(x.depthTexture,0);const it=Y.__webglTexture,j=mt(x);if(x.depthTexture.format===ca)lt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,it,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,it,0);else if(x.depthTexture.format===ha)lt(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,it,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Jt(w){const x=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const it=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),x.__depthDisposeCallback=it}x.__boundDepthTexture=Y}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Y=w.texture.mipmaps;Y&&Y.length>0?wt(x.__webglFramebuffer[0],w):wt(x.__webglFramebuffer,w)}else if(k){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=e.createRenderbuffer(),At(x.__webglDepthbuffer[Y],w,!1);else{const it=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,j)}}else{const Y=w.texture.mipmaps;if(Y&&Y.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),At(x.__webglDepthbuffer,w,!1);else{const it=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,j)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(w,x,k){const Y=i.get(w);x!==void 0&&gt(Y.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&Jt(w)}function P(w){const x=w.texture,k=i.get(w),Y=i.get(x);w.addEventListener("dispose",C);const it=w.textures,j=w.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=x.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[pt]=[];for(let Ut=0;Ut<x.mipmaps.length;Ut++)k.__webglFramebuffer[pt][Ut]=e.createFramebuffer()}else k.__webglFramebuffer[pt]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let pt=0;pt<x.mipmaps.length;pt++)k.__webglFramebuffer[pt]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(Lt)for(let pt=0,Ut=it.length;pt<Ut;pt++){const Nt=i.get(it[pt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=e.createTexture(),o.memory.textures++)}if(w.samples>0&&lt(w)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pt=0;pt<it.length;pt++){const Ut=it[pt];k.__webglColorRenderbuffer[pt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[pt]);const Nt=r.convert(Ut.format,Ut.colorSpace),ht=r.convert(Ut.type),Et=y(Ut.internalFormat,Nt,ht,Ut.colorSpace,w.isXRRenderTarget===!0),Kt=mt(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Kt,Et,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.RENDERBUFFER,k.__webglColorRenderbuffer[pt])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),At(k.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),vt(e.TEXTURE_CUBE_MAP,x);for(let pt=0;pt<6;pt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ut=0;Ut<x.mipmaps.length;Ut++)gt(k.__webglFramebuffer[pt][Ut],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut);else gt(k.__webglFramebuffer[pt],w,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(x)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Lt){for(let pt=0,Ut=it.length;pt<Ut;pt++){const Nt=it[pt],ht=i.get(Nt);let Et=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Et=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Et,ht.__webglTexture),vt(Et,Nt),gt(k.__webglFramebuffer,w,Nt,e.COLOR_ATTACHMENT0+pt,Et,0),m(Nt)&&p(Et)}n.unbindTexture()}else{let pt=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pt=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pt,Y.__webglTexture),vt(pt,x),x.mipmaps&&x.mipmaps.length>0)for(let Ut=0;Ut<x.mipmaps.length;Ut++)gt(k.__webglFramebuffer[Ut],w,x,e.COLOR_ATTACHMENT0,pt,Ut);else gt(k.__webglFramebuffer,w,x,e.COLOR_ATTACHMENT0,pt,0);m(x)&&p(pt),n.unbindTexture()}w.depthBuffer&&Jt(w)}function et(w){const x=w.textures;for(let k=0,Y=x.length;k<Y;k++){const it=x[k];if(m(it)){const j=M(w),Lt=i.get(it).__webglTexture;n.bindTexture(j,Lt),p(j),n.unbindTexture()}}}const $=[],tt=[];function J(w){if(w.samples>0){if(lt(w)===!1){const x=w.textures,k=w.width,Y=w.height;let it=e.COLOR_BUFFER_BIT;const j=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Lt=i.get(w),pt=x.length>1;if(pt)for(let Nt=0;Nt<x.length;Nt++)n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Ut=w.texture.mipmaps;Ut&&Ut.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<x.length;Nt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),pt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);const ht=i.get(x[Nt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ht,0)}e.blitFramebuffer(0,0,k,Y,0,0,k,Y,it,e.NEAREST),l===!0&&($.length=0,tt.length=0,$.push(e.COLOR_ATTACHMENT0+Nt),w.depthBuffer&&w.resolveDepthBuffer===!1&&($.push(j),tt.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,tt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,$))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),pt)for(let Nt=0;Nt<x.length;Nt++){n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);const ht=i.get(x[Nt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Nt,e.TEXTURE_2D,ht,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function mt(w){return Math.min(s.maxSamples,w.samples)}function lt(w){const x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function rt(w){const x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function St(w,x){const k=w.colorSpace,Y=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==to&&k!==_s&&(ue.getTransfer(k)===xe?(Y!==gi||it!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function xt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=z,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=he,this.setupRenderTarget=P,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=lt}function HS(e,t){function n(i,s=_s){let r;const o=ue.getTransfer(s);if(i===Oi)return e.UNSIGNED_BYTE;if(i===nf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===sf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===W0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===X0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===H0)return e.BYTE;if(i===G0)return e.SHORT;if(i===aa)return e.UNSIGNED_SHORT;if(i===ef)return e.INT;if(i===er)return e.UNSIGNED_INT;if(i===Ii)return e.FLOAT;if(i===Ni)return e.HALF_FLOAT;if(i===Y0)return e.ALPHA;if(i===q0)return e.RGB;if(i===gi)return e.RGBA;if(i===ca)return e.DEPTH_COMPONENT;if(i===ha)return e.DEPTH_STENCIL;if(i===rf)return e.RED;if(i===of)return e.RED_INTEGER;if(i===j0)return e.RG;if(i===af)return e.RG_INTEGER;if(i===lf)return e.RGBA_INTEGER;if(i===vl||i===xl||i===yl||i===Ml)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yh||i===qh||i===jh||i===$h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kh||i===Zh||i===Jh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kh||i===Zh)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===fu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qh)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===iu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===su)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ru)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ou)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===au)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===du||i===pu||i===mu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===du)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gu||i===_u||i===vu||i===xu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const GS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WS=`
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

}`;class XS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new hg(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Be({vertexShader:GS,fragmentShader:WS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ce(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YS extends _o{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new XS,p={},M=n.getContextAttributes();let y=null,v=null;const A=[],T=[],C=new ot;let D=null;const E=new Un;E.viewport=new be;const S=new Un;S.viewport=new be;const I=[E,S],z=new ux;let X=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Z=A[K];return Z===void 0&&(Z=new nh,A[K]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(K){let Z=A[K];return Z===void 0&&(Z=new nh,A[K]=Z),Z.getGripSpace()},this.getHand=function(K){let Z=A[K];return Z===void 0&&(Z=new nh,A[K]=Z),Z.getHandSpace()};function B(K){const Z=T.indexOf(K.inputSource);if(Z===-1)return;const gt=A[Z];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||o),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let K=0;K<A.length;K++){const Z=T[K];Z!==null&&(T[K]=null,A[K].disconnect(Z))}X=null,Q=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await n.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,At=null,wt=null;M.depth&&(wt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,gt=M.stencil?ha:ca,At=M.stencil?la:er);const Jt={colorFormat:n.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ni(d.textureWidth,d.textureHeight,{format:gi,type:Oi,depthTexture:new cg(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ni(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(K){for(let Z=0;Z<K.removed.length;Z++){const gt=K.removed[Z],At=T.indexOf(gt);At>=0&&(T[At]=null,A[At].disconnect(gt))}for(let Z=0;Z<K.added.length;Z++){const gt=K.added[Z];let At=T.indexOf(gt);if(At===-1){for(let Jt=0;Jt<A.length;Jt++)if(Jt>=T.length){T.push(gt),At=Jt;break}else if(T[Jt]===null){T[Jt]=gt,At=Jt;break}if(At===-1)break}const wt=A[At];wt&&wt.connect(gt)}}const V=new R,st=new R;function at(K,Z,gt){V.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(gt.matrixWorld);const At=V.distanceTo(st),wt=Z.projectionMatrix.elements,Jt=gt.projectionMatrix.elements,he=wt[14]/(wt[10]-1),P=wt[14]/(wt[10]+1),et=(wt[9]+1)/wt[5],$=(wt[9]-1)/wt[5],tt=(wt[8]-1)/wt[0],J=(Jt[8]+1)/Jt[0],mt=he*tt,lt=he*J,rt=At/(-tt+J),St=rt*-tt;if(Z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(St),K.translateZ(rt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const xt=he+rt,w=P+rt,x=mt-St,k=lt+(At-St),Y=et*P/w*xt,it=$*P/w*xt;K.projectionMatrix.makePerspective(x,k,Y,it,xt,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ct(K,Z){Z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Z=K.near,gt=K.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),z.near=S.near=E.near=Z,z.far=S.far=E.far=gt,(X!==z.near||Q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,Q=z.far),z.layers.mask=K.layers.mask|6,E.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;const At=K.parent,wt=z.cameras;ct(z,At);for(let Jt=0;Jt<wt.length;Jt++)ct(wt[Jt],At);wt.length===2?at(z,E,S):z.projectionMatrix.copy(E.projectionMatrix),vt(K,z,At)};function vt(K,Z,gt){gt===null?K.matrix.copy(Z.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ua*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(K){return p[K]};let Tt=null;function qt(K,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let At=!1;gt.length!==z.cameras.length&&(z.cameras.length=0,At=!0);for(let P=0;P<gt.length;P++){const et=gt[P];let $=null;if(f!==null)$=f.getViewport(et);else{const J=u.getViewSubImage(d,et);$=J.viewport,P===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let tt=I[P];tt===void 0&&(tt=new Un,tt.layers.enable(P),tt.viewport=new be,I[P]=tt),tt.matrix.fromArray(et.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(et.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set($.x,$.y,$.width,$.height),P===0&&(z.matrix.copy(tt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),At===!0&&z.cameras.push(tt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const P=u.getDepthInformation(gt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<gt.length;P++){const et=gt[P].camera;if(et){let $=p[et];$||($=new hg,p[et]=$);const tt=u.getCameraImage(et);$.sourceTexture=tt}}}}for(let gt=0;gt<A.length;gt++){const At=T[gt],wt=A[gt];At!==null&&wt!==void 0&&wt.update(At,Z,c||o)}Tt&&Tt(K,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const jt=new Mg;jt.setAnimationLoop(qt),this.setAnimationLoop=function(K){Tt=K},this.dispose=function(){}}}const zs=new Bi,qS=new me;function jS(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ng(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,zs.copy(v),zs.x*=-1,zs.y*=-1,zs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(qS.makeRotationFromEuler(zs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $S(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const v=y.program;i.uniformBlockBinding(M,v)}function c(M,y){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));const A=y.program;i.updateUBOMapping(M,A);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const y=u();M.__bindingPointIndex=y;const v=e.createBuffer(),A=M.__size,T=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,A,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],v=M.uniforms,A=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){const D=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,S=D.length;E<S;E++){const I=D[E];if(f(I,T,E,A)===!0){const z=I.__offset,X=Array.isArray(I.value)?I.value:[I.value];let Q=0;for(let B=0;B<X.length;B++){const H=X[B],q=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,e.bufferSubData(e.UNIFORM_BUFFER,z+Q,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,Q),Q+=q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,z,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(M,y,v,A){const T=M.value,C=y+"_"+v;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const D=A[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return A[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(M){const y=M.uniforms;let v=0;const A=16;for(let C=0,D=y.length;C<D;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,I=E.length;S<I;S++){const z=E[S],X=Array.isArray(z.value)?z.value:[z.value];for(let Q=0,B=X.length;Q<B;Q++){const H=X[Q],q=_(H),V=v%A,st=V%q.boundary,at=V+st;v+=st,at!==0&&A-at<q.storage&&(v+=A-at),z.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=q.storage}}}const T=v%A;return T>0&&(v+=A-T),M.__size=v,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),e.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)e.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class KS{constructor(t={}){const{canvas:n=X2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=mn;let T=0,C=0,D=null,E=-1,S=null;const I=new be,z=new be;let X=null;const Q=new Ht(0);let B=0,H=n.width,q=n.height,V=1,st=null,at=null;const ct=new be(0,0,H,q),vt=new be(0,0,H,q);let Tt=!1;const qt=new pf;let jt=!1,K=!1;const Z=new me,gt=new R,At=new be,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function he(){return D===null?V:1}let P=i;function et(b,F){return n.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qu}`),n.addEventListener("webglcontextlost",_t,!1),n.addEventListener("webglcontextrestored",Pt,!1),n.addEventListener("webglcontextcreationerror",ut,!1),P===null){const F="webgl2";if(P=et(F,b),P===null)throw et(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let $,tt,J,mt,lt,rt,St,xt,w,x,k,Y,it,j,Lt,pt,Ut,Nt,ht,Et,Kt,kt,Mt,te;function U(){$=new o3(P),$.init(),kt=new HS(P,$),tt=new QM(P,$,t,kt),J=new zS(P,$),tt.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),mt=new c3(P),lt=new AS,rt=new VS(P,$,J,lt,tt,kt,mt),St=new e3(v),xt=new r3(v),w=new mx(P),Mt=new ZM(P,w),x=new a3(P,w,mt,Mt),k=new u3(P,x,w,mt),ht=new h3(P,tt,rt),pt=new t3(lt),Y=new TS(v,St,xt,$,tt,Mt,pt),it=new jS(v,lt),j=new RS,Lt=new NS($),Nt=new KM(v,St,xt,J,k,f,l),Ut=new BS(v,k,tt),te=new $S(P,mt,tt,J),Et=new JM(P,$,mt),Kt=new l3(P,$,mt),mt.programs=Y.programs,v.capabilities=tt,v.extensions=$,v.properties=lt,v.renderLists=j,v.shadowMap=Ut,v.state=J,v.info=mt}U();const dt=new YS(v,P);this.xr=dt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=$.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=$.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(H,q,!1))},this.getSize=function(b){return b.set(H,q)},this.setSize=function(b,F,G=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,q=F,n.width=Math.floor(b*V),n.height=Math.floor(F*V),G===!0&&(n.style.width=b+"px",n.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(H*V,q*V).floor()},this.setDrawingBufferSize=function(b,F,G){H=b,q=F,V=G,n.width=Math.floor(b*G),n.height=Math.floor(F*G),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(ct)},this.setViewport=function(b,F,G,W){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,F,G,W),J.viewport(I.copy(ct).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(vt)},this.setScissor=function(b,F,G,W){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,F,G,W),J.scissor(z.copy(vt).multiplyScalar(V).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(b){J.setScissorTest(Tt=b)},this.setOpaqueSort=function(b){st=b},this.setTransparentSort=function(b){at=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,G=!0){let W=0;if(b){let O=!1;if(D!==null){const ft=D.texture.format;O=ft===lf||ft===af||ft===of}if(O){const ft=D.texture.type,bt=ft===Oi||ft===er||ft===aa||ft===la||ft===nf||ft===sf,It=Nt.getClearColor(),Rt=Nt.getClearAlpha(),$t=It.r,Zt=It.g,Wt=It.b;bt?(g[0]=$t,g[1]=Zt,g[2]=Wt,g[3]=Rt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=$t,_[1]=Zt,_[2]=Wt,_[3]=Rt,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}F&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_t,!1),n.removeEventListener("webglcontextrestored",Pt,!1),n.removeEventListener("webglcontextcreationerror",ut,!1),Nt.dispose(),j.dispose(),Lt.dispose(),lt.dispose(),St.dispose(),xt.dispose(),k.dispose(),Mt.dispose(),te.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ei),dt.removeEventListener("sessionend",Wd),Ds.stop()};function _t(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=mt.autoReset,F=Ut.enabled,G=Ut.autoUpdate,W=Ut.needsUpdate,O=Ut.type;U(),mt.autoReset=b,Ut.enabled=F,Ut.autoUpdate=G,Ut.needsUpdate=W,Ut.type=O}function ut(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){const F=b.target;F.removeEventListener("dispose",nt),Ft(F)}function Ft(b){Qt(b),lt.remove(b)}function Qt(b){const F=lt.get(b).programs;F!==void 0&&(F.forEach(function(G){Y.releaseProgram(G)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,G,W,O,ft){F===null&&(F=wt);const bt=O.isMesh&&O.matrixWorld.determinant()<0,It=W_(b,F,G,W,O);J.setMaterial(W,bt);let Rt=G.index,$t=1;if(W.wireframe===!0){if(Rt=x.getWireframeAttribute(G),Rt===void 0)return;$t=2}const Zt=G.drawRange,Wt=G.attributes.position;let re=Zt.start*$t,Se=(Zt.start+Zt.count)*$t;ft!==null&&(re=Math.max(re,ft.start*$t),Se=Math.min(Se,(ft.start+ft.count)*$t)),Rt!==null?(re=Math.max(re,0),Se=Math.min(Se,Rt.count)):Wt!=null&&(re=Math.max(re,0),Se=Math.min(Se,Wt.count));const Ve=Se-re;if(Ve<0||Ve===1/0)return;Mt.setup(O,W,It,G,Rt);let Pe,Ee=Et;if(Rt!==null&&(Pe=w.get(Rt),Ee=Kt,Ee.setIndex(Pe)),O.isMesh)W.wireframe===!0?(J.setLineWidth(W.wireframeLinewidth*he()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(O.isLine){let Xt=W.linewidth;Xt===void 0&&(Xt=1),J.setLineWidth(Xt*he()),O.isLineSegments?Ee.setMode(P.LINES):O.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else O.isPoints?Ee.setMode(P.POINTS):O.isSprite&&Ee.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Ee.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Xt=O._multiDrawStarts,Fe=O._multiDrawCounts,de=O._multiDrawCount,An=Rt?w.get(Rt).bytesPerElement:1,hr=lt.get(W).currentProgram.getUniforms();for(let Cn=0;Cn<de;Cn++)hr.setValue(P,"_gl_DrawID",Cn),Ee.render(Xt[Cn]/An,Fe[Cn])}else if(O.isInstancedMesh)Ee.renderInstances(re,Ve,O.count);else if(G.isInstancedBufferGeometry){const Xt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Fe=Math.min(G.instanceCount,Xt);Ee.renderInstances(re,Ve,Fe)}else Ee.render(re,Ve)};function Te(b,F,G){b.transparent===!0&&b.side===Nn&&b.forceSinglePass===!1?(b.side=_n,b.needsUpdate=!0,Pa(b,F,G),b.side=os,b.needsUpdate=!0,Pa(b,F,G),b.side=Nn):Pa(b,F,G)}this.compile=function(b,F,G=null){G===null&&(G=b),p=Lt.get(G),p.init(F),y.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==G&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ft=O.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const It=ft[bt];Te(It,G,O),W.add(It)}else Te(ft,G,O),W.add(ft)}),p=y.pop(),W},this.compileAsync=function(b,F,G=null){const W=this.compile(b,F,G);return new Promise(O=>{function ft(){if(W.forEach(function(bt){lt.get(bt).currentProgram.isReady()&&W.delete(bt)}),W.size===0){O(b);return}setTimeout(ft,10)}$.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ge=null;function Hi(b){ge&&ge(b)}function Ei(){Ds.stop()}function Wd(){Ds.start()}const Ds=new Mg;Ds.setAnimationLoop(Hi),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(b){ge=b,dt.setAnimationLoop(b),b===null?Ds.stop():Ds.start()},dt.addEventListener("sessionstart",Ei),dt.addEventListener("sessionend",Wd),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,D),p=Lt.get(b,y.length),p.init(F),y.push(p),Z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),qt.setFromProjectionMatrix(Z,Di,F.reversedDepth),K=this.localClippingEnabled,jt=pt.init(this.clippingPlanes,K),m=j.get(b,M.length),m.init(),M.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ft=v.xr.getDepthSensingMesh();ft!==null&&Dc(ft,F,-1/0,v.sortObjects)}Dc(b,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,at),Jt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Jt&&Nt.addToRenderList(m,b),this.info.render.frame++,jt===!0&&pt.beginShadows();const G=p.state.shadowsArray;Ut.render(G,b,F),jt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ft=F.cameras;if(O.length>0)for(let bt=0,It=ft.length;bt<It;bt++){const Rt=ft[bt];Yd(W,O,b,Rt)}Jt&&Nt.render(b);for(let bt=0,It=ft.length;bt<It;bt++){const Rt=ft[bt];Xd(m,b,Rt,Rt.viewport)}}else O.length>0&&Yd(W,O,b,F),Jt&&Nt.render(b),Xd(m,b,F);D!==null&&C===0&&(rt.updateMultisampleRenderTarget(D),rt.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(v,b,F),Mt.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],jt===!0&&pt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Dc(b,F,G,W){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||qt.intersectsSprite(b)){W&&At.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);const bt=k.update(b),It=b.material;It.visible&&m.push(b,bt,It,G,At.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||qt.intersectsObject(b))){const bt=k.update(b),It=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),At.copy(b.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),At.copy(bt.boundingSphere.center)),At.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(It)){const Rt=bt.groups;for(let $t=0,Zt=Rt.length;$t<Zt;$t++){const Wt=Rt[$t],re=It[Wt.materialIndex];re&&re.visible&&m.push(b,bt,re,G,At.z,Wt)}}else It.visible&&m.push(b,bt,It,G,At.z,null)}}const ft=b.children;for(let bt=0,It=ft.length;bt<It;bt++)Dc(ft[bt],F,G,W)}function Xd(b,F,G,W){const O=b.opaque,ft=b.transmissive,bt=b.transparent;p.setupLightsView(G),jt===!0&&pt.setGlobalState(v.clippingPlanes,G),W&&J.viewport(I.copy(W)),O.length>0&&Ra(O,F,G),ft.length>0&&Ra(ft,F,G),bt.length>0&&Ra(bt,F,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Yd(b,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ni(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Ni:Oi,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ft=p.state.transmissionRenderTarget[W.id],bt=W.viewport||I;ft.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);const It=v.getRenderTarget(),Rt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor(Q),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&Nt.render(G);const Zt=v.toneMapping;v.toneMapping=Ms;const Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),jt===!0&&pt.setGlobalState(v.clippingPlanes,W),Ra(b,G,W),rt.updateMultisampleRenderTarget(ft),rt.updateRenderTargetMipmap(ft),$.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Se=0,Ve=F.length;Se<Ve;Se++){const Pe=F[Se],Ee=Pe.object,Xt=Pe.geometry,Fe=Pe.material,de=Pe.group;if(Fe.side===Nn&&Ee.layers.test(W.layers)){const An=Fe.side;Fe.side=_n,Fe.needsUpdate=!0,qd(Ee,G,W,Xt,Fe,de),Fe.side=An,Fe.needsUpdate=!0,re=!0}}re===!0&&(rt.updateMultisampleRenderTarget(ft),rt.updateRenderTargetMipmap(ft))}v.setRenderTarget(It,Rt,$t),v.setClearColor(Q,B),Wt!==void 0&&(W.viewport=Wt),v.toneMapping=Zt}function Ra(b,F,G){const W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ft=b.length;O<ft;O++){const bt=b[O],It=bt.object,Rt=bt.geometry,$t=bt.group;let Zt=bt.material;Zt.allowOverride===!0&&W!==null&&(Zt=W),It.layers.test(G.layers)&&qd(It,F,G,Rt,Zt,$t)}}function qd(b,F,G,W,O,ft){b.onBeforeRender(v,F,G,W,O,ft),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,F,G,W,b,ft),O.transparent===!0&&O.side===Nn&&O.forceSinglePass===!1?(O.side=_n,O.needsUpdate=!0,v.renderBufferDirect(G,F,W,O,b,ft),O.side=os,O.needsUpdate=!0,v.renderBufferDirect(G,F,W,O,b,ft),O.side=Nn):v.renderBufferDirect(G,F,W,O,b,ft),b.onAfterRender(v,F,G,W,O,ft)}function Pa(b,F,G){F.isScene!==!0&&(F=wt);const W=lt.get(b),O=p.state.lights,ft=p.state.shadowsArray,bt=O.state.version,It=Y.getParameters(b,O.state,ft,F,G),Rt=Y.getProgramCacheKey(It);let $t=W.programs;W.environment=b.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(b.isMeshStandardMaterial?xt:St).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,$t===void 0&&(b.addEventListener("dispose",nt),$t=new Map,W.programs=$t);let Zt=$t.get(Rt);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===bt)return $d(b,It),Zt}else It.uniforms=Y.getUniforms(b),b.onBeforeCompile(It,v),Zt=Y.acquireProgram(It,Rt),$t.set(Rt,Zt),W.uniforms=It.uniforms;const Wt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Wt.clippingPlanes=pt.uniform),$d(b,It),W.needsLights=Y_(b),W.lightsStateVersion=bt,W.needsLights&&(Wt.ambientLightColor.value=O.state.ambient,Wt.lightProbe.value=O.state.probe,Wt.directionalLights.value=O.state.directional,Wt.directionalLightShadows.value=O.state.directionalShadow,Wt.spotLights.value=O.state.spot,Wt.spotLightShadows.value=O.state.spotShadow,Wt.rectAreaLights.value=O.state.rectArea,Wt.ltc_1.value=O.state.rectAreaLTC1,Wt.ltc_2.value=O.state.rectAreaLTC2,Wt.pointLights.value=O.state.point,Wt.pointLightShadows.value=O.state.pointShadow,Wt.hemisphereLights.value=O.state.hemi,Wt.directionalShadowMap.value=O.state.directionalShadowMap,Wt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Wt.spotShadowMap.value=O.state.spotShadowMap,Wt.spotLightMatrix.value=O.state.spotLightMatrix,Wt.spotLightMap.value=O.state.spotLightMap,Wt.pointShadowMap.value=O.state.pointShadowMap,Wt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Zt,W.uniformsList=null,Zt}function jd(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Sl.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function $d(b,F){const G=lt.get(b);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function W_(b,F,G,W,O){F.isScene!==!0&&(F=wt),rt.resetTextureUnits();const ft=F.fog,bt=W.isMeshStandardMaterial?F.environment:null,It=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:to,Rt=(W.isMeshStandardMaterial?xt:St).get(W.envMap||bt),$t=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Zt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Wt=!!G.morphAttributes.position,re=!!G.morphAttributes.normal,Se=!!G.morphAttributes.color;let Ve=Ms;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ve=v.toneMapping);const Pe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ee=Pe!==void 0?Pe.length:0,Xt=lt.get(W),Fe=p.state.lights;if(jt===!0&&(K===!0||b!==S)){const fn=b===S&&W.id===E;pt.setState(W,b,fn)}let de=!1;W.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Fe.state.version||Xt.outputColorSpace!==It||O.isBatchedMesh&&Xt.batching===!1||!O.isBatchedMesh&&Xt.batching===!0||O.isBatchedMesh&&Xt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Xt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Xt.instancing===!1||!O.isInstancedMesh&&Xt.instancing===!0||O.isSkinnedMesh&&Xt.skinning===!1||!O.isSkinnedMesh&&Xt.skinning===!0||O.isInstancedMesh&&Xt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Xt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Xt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Xt.instancingMorph===!1&&O.morphTexture!==null||Xt.envMap!==Rt||W.fog===!0&&Xt.fog!==ft||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==pt.numPlanes||Xt.numIntersection!==pt.numIntersection)||Xt.vertexAlphas!==$t||Xt.vertexTangents!==Zt||Xt.morphTargets!==Wt||Xt.morphNormals!==re||Xt.morphColors!==Se||Xt.toneMapping!==Ve||Xt.morphTargetsCount!==Ee)&&(de=!0):(de=!0,Xt.__version=W.version);let An=Xt.currentProgram;de===!0&&(An=Pa(W,F,O));let hr=!1,Cn=!1,Po=!1;const Oe=An.getUniforms(),Wn=Xt.uniforms;if(J.useProgram(An.program)&&(hr=!0,Cn=!0,Po=!0),W.id!==E&&(E=W.id,Cn=!0),hr||S!==b){J.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Oe.setValue(P,"projectionMatrix",b.projectionMatrix),Oe.setValue(P,"viewMatrix",b.matrixWorldInverse);const Mn=Oe.map.cameraPosition;Mn!==void 0&&Mn.setValue(P,gt.setFromMatrixPosition(b.matrixWorld)),tt.logarithmicDepthBuffer&&Oe.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Oe.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Cn=!0,Po=!0)}if(O.isSkinnedMesh){Oe.setOptional(P,O,"bindMatrix"),Oe.setOptional(P,O,"bindMatrixInverse");const fn=O.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Oe.setValue(P,"boneTexture",fn.boneTexture,rt))}O.isBatchedMesh&&(Oe.setOptional(P,O,"batchingTexture"),Oe.setValue(P,"batchingTexture",O._matricesTexture,rt),Oe.setOptional(P,O,"batchingIdTexture"),Oe.setValue(P,"batchingIdTexture",O._indirectTexture,rt),Oe.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(P,"batchingColorTexture",O._colorsTexture,rt));const Xn=G.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&ht.update(O,G,An),(Cn||Xt.receiveShadow!==O.receiveShadow)&&(Xt.receiveShadow=O.receiveShadow,Oe.setValue(P,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Wn.envMap.value=Rt,Wn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Wn.envMapIntensity.value=F.environmentIntensity),Cn&&(Oe.setValue(P,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&X_(Wn,Po),ft&&W.fog===!0&&it.refreshFogUniforms(Wn,ft),it.refreshMaterialUniforms(Wn,W,V,q,p.state.transmissionRenderTarget[b.id]),Sl.upload(P,jd(Xt),Wn,rt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Sl.upload(P,jd(Xt),Wn,rt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Oe.setValue(P,"center",O.center),Oe.setValue(P,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(P,"normalMatrix",O.normalMatrix),Oe.setValue(P,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const fn=W.uniformsGroups;for(let Mn=0,Uc=fn.length;Mn<Uc;Mn++){const Us=fn[Mn];te.update(Us,An),te.bind(Us,An)}}return An}function X_(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Y_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,F,G){const W=lt.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),lt.get(b.texture).__webglTexture=F,lt.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const G=lt.get(b);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const q_=P.createFramebuffer();this.setRenderTarget=function(b,F=0,G=0){D=b,T=F,C=G;let W=!0,O=null,ft=!1,bt=!1;if(b){const Rt=lt.get(b);if(Rt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(Rt.__webglFramebuffer===void 0)rt.setupRenderTarget(b);else if(Rt.__hasExternalTextures)rt.rebindTextures(b,lt.get(b.texture).__webglTexture,lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Wt=b.depthTexture;if(Rt.__boundDepthTexture!==Wt){if(Wt!==null&&lt.has(Wt)&&(b.width!==Wt.image.width||b.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(b)}}const $t=b.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(bt=!0);const Zt=lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[F])?O=Zt[F][G]:O=Zt[F],ft=!0):b.samples>0&&rt.useMultisampledRTT(b)===!1?O=lt.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?O=Zt[G]:O=Zt,I.copy(b.viewport),z.copy(b.scissor),X=b.scissorTest}else I.copy(ct).multiplyScalar(V).floor(),z.copy(vt).multiplyScalar(V).floor(),X=Tt;if(G!==0&&(O=q_),J.bindFramebuffer(P.FRAMEBUFFER,O)&&W&&J.drawBuffers(b,O),J.viewport(I),J.scissor(z),J.setScissorTest(X),ft){const Rt=lt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,G)}else if(bt){const Rt=F;for(let $t=0;$t<b.textures.length;$t++){const Zt=lt.get(b.textures[$t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+$t,Zt.__webglTexture,G,Rt)}}else if(b!==null&&G!==0){const Rt=lt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,G)}E=-1},this.readRenderTargetPixels=function(b,F,G,W,O,ft,bt,It=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){J.bindFramebuffer(P.FRAMEBUFFER,Rt);try{const $t=b.textures[It],Zt=$t.format,Wt=$t.type;if(!tt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-W&&G>=0&&G<=b.height-O&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+It),P.readPixels(F,G,W,O,kt.convert(Zt),kt.convert(Wt),ft))}finally{const $t=D!==null?lt.get(D).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(b,F,G,W,O,ft,bt,It=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt)if(F>=0&&F<=b.width-W&&G>=0&&G<=b.height-O){J.bindFramebuffer(P.FRAMEBUFFER,Rt);const $t=b.textures[It],Zt=$t.format,Wt=$t.type;if(!tt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,re),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+It),P.readPixels(F,G,W,O,kt.convert(Zt),kt.convert(Wt),0);const Se=D!==null?lt.get(D).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Se);const Ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Y2(P,Ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,re),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(re),P.deleteSync(Ve),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,G=0){const W=Math.pow(2,-G),O=Math.floor(b.image.width*W),ft=Math.floor(b.image.height*W),bt=F!==null?F.x:0,It=F!==null?F.y:0;rt.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,bt,It,O,ft),J.unbindTexture()};const j_=P.createFramebuffer(),$_=P.createFramebuffer();this.copyTextureToTexture=function(b,F,G=null,W=null,O=0,ft=null){ft===null&&(O!==0?(fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=O,O=0):ft=0);let bt,It,Rt,$t,Zt,Wt,re,Se,Ve;const Pe=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(G!==null)bt=G.max.x-G.min.x,It=G.max.y-G.min.y,Rt=G.isBox3?G.max.z-G.min.z:1,$t=G.min.x,Zt=G.min.y,Wt=G.isBox3?G.min.z:0;else{const Xn=Math.pow(2,-O);bt=Math.floor(Pe.width*Xn),It=Math.floor(Pe.height*Xn),b.isDataArrayTexture?Rt=Pe.depth:b.isData3DTexture?Rt=Math.floor(Pe.depth*Xn):Rt=1,$t=0,Zt=0,Wt=0}W!==null?(re=W.x,Se=W.y,Ve=W.z):(re=0,Se=0,Ve=0);const Ee=kt.convert(F.format),Xt=kt.convert(F.type);let Fe;F.isData3DTexture?(rt.setTexture3D(F,0),Fe=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(rt.setTexture2DArray(F,0),Fe=P.TEXTURE_2D_ARRAY):(rt.setTexture2D(F,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const de=P.getParameter(P.UNPACK_ROW_LENGTH),An=P.getParameter(P.UNPACK_IMAGE_HEIGHT),hr=P.getParameter(P.UNPACK_SKIP_PIXELS),Cn=P.getParameter(P.UNPACK_SKIP_ROWS),Po=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$t),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt);const Oe=b.isDataArrayTexture||b.isData3DTexture,Wn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const Xn=lt.get(b),fn=lt.get(F),Mn=lt.get(Xn.__renderTarget),Uc=lt.get(fn.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,Mn.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Uc.__webglFramebuffer);for(let Us=0;Us<Rt;Us++)Oe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(b).__webglTexture,O,Wt+Us),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,lt.get(F).__webglTexture,ft,Ve+Us)),P.blitFramebuffer($t,Zt,bt,It,re,Se,bt,It,P.DEPTH_BUFFER_BIT,P.NEAREST);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||lt.has(b)){const Xn=lt.get(b),fn=lt.get(F);J.bindFramebuffer(P.READ_FRAMEBUFFER,j_),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,$_);for(let Mn=0;Mn<Rt;Mn++)Oe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xn.__webglTexture,O,Wt+Mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xn.__webglTexture,O),Wn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fn.__webglTexture,ft,Ve+Mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fn.__webglTexture,ft),O!==0?P.blitFramebuffer($t,Zt,bt,It,re,Se,bt,It,P.COLOR_BUFFER_BIT,P.NEAREST):Wn?P.copyTexSubImage3D(Fe,ft,re,Se,Ve+Mn,$t,Zt,bt,It):P.copyTexSubImage2D(Fe,ft,re,Se,$t,Zt,bt,It);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Wn?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Fe,ft,re,Se,Ve,bt,It,Rt,Ee,Xt,Pe.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,ft,re,Se,Ve,bt,It,Rt,Ee,Pe.data):P.texSubImage3D(Fe,ft,re,Se,Ve,bt,It,Rt,Ee,Xt,Pe):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ft,re,Se,bt,It,Ee,Xt,Pe.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ft,re,Se,Pe.width,Pe.height,Ee,Pe.data):P.texSubImage2D(P.TEXTURE_2D,ft,re,Se,bt,It,Ee,Xt,Pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,de),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,An),P.pixelStorei(P.UNPACK_SKIP_PIXELS,hr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Cn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Po),ft===0&&F.generateMipmaps&&P.generateMipmap(Fe),J.unbindTexture()},this.initRenderTarget=function(b){lt.get(b).__webglFramebuffer===void 0&&rt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?rt.setTextureCube(b,0):b.isData3DTexture?rt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?rt.setTexture2DArray(b,0):rt.setTexture2D(b,0),J.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,J.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),n.unpackColorSpace=ue._getUnpackColorSpace()}}const bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Mo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ZS=new Ef(-1,1,1,-1,0,1);class JS extends Le{constructor(){super(),this.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new le([0,2,0,0,2,0],2))}}const QS=new JS;class Tf{constructor(t){this._mesh=new ce(QS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ZS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class tb extends Mo{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=da.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Tf(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class lm extends Mo{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class eb extends Mo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class nb{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new ot);this._width=i.width,this._height=i.height,n=new ni(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ni}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tb(bl),this.copyPass.material.blending=es,this.clock=new fx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}lm!==void 0&&(o instanceof lm?i=!0:o instanceof eb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ib extends Mo{constructor(t,n,i=null,s=null,r=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ht}render(t,n,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const sb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class io extends Mo{constructor(t,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Ht(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ni(r,o,{type:Ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ni(r,o,{type:Ni});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new ni(r,o,{type:Ni});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=sb;this.highPassUniforms=da.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=da.clone(bl.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:bl.vertexShader,fragmentShader:bl.fragmentShader,blending:Ae,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ht,this._oldClearAlpha=1,this._basic=new vi,this._fsQuad=new Tf(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,n,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}}io.BlurDirectionX=new ot(1,0);io.BlurDirectionY=new ot(0,1);const hl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class rb extends Mo{constructor(){super(),this.uniforms=da.clone(hl.uniforms),this.material=new ix({name:hl.name,uniforms:this.uniforms,vertexShader:hl.vertexShader,fragmentShader:hl.fragmentShader}),this._fsQuad=new Tf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===N0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===F0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===O0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===k0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===z0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===B0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const _a=[{baseY:1.35,height:2.05,radius:3.15,lobes:7,phase:.25,twist:.055},{baseY:2.3,height:1.95,radius:2.68,lobes:8,phase:1.15,twist:-.05},{baseY:3.25,height:1.85,radius:2.22,lobes:7,phase:2.05,twist:.06},{baseY:4.2,height:1.75,radius:1.78,lobes:6,phase:.62,twist:-.055},{baseY:5.1,height:1.65,radius:1.36,lobes:6,phase:1.75,twist:.06},{baseY:5.98,height:1.5,radius:.96,lobes:5,phase:2.6,twist:-.06},{baseY:6.8,height:1.3,radius:.58,lobes:5,phase:.95,twist:.07}].map(e=>({...e,topY:e.baseY+e.height})),kr=_a[_a.length-1].topY,ob=.92;function Tg(e,t){if(t<e.baseY||t>e.topY)return 0;const n=(e.topY-t)/e.height;return e.radius*Math.pow(Math.max(0,n),ob)}function Ui(e){let t=0;for(const n of _a){const i=Tg(n,e);i>t&&(t=i)}return t}function ab(e,t){t<e&&([e,t]=[t,e]);let n=0;for(const i of _a){if(t<i.baseY||e>i.topY)continue;const s=Math.max(e,i.baseY),r=Tg(i,s);r>n&&(n=r)}return n}const Yt=Math.PI*2;function Ql(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const gn=(e,t,n)=>Math.min(n,Math.max(t,e)),Zs=(e,t)=>(e%t+t)%t,di=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function lb(e,t){let n=Zs(t-e+Math.PI,Yt)-Math.PI;return n===-Math.PI&&(n=Math.PI),n}function Ag(e,t,n,i){return e+lb(e,t)*(1-Math.exp(-n*i))}function oi(e,t){const n=document.createElement("canvas");return n.width=e,n.height=t,n}function ai(e,{srgb:t=!0}={}){const n=new lg(e);return t&&(n.colorSpace=mn),n.minFilter=Qi,n.magFilter=Qn,n.generateMipmaps=!0,n}function jo(e,t,n=1){const i=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453123;return i-Math.floor(i)}function cb(e,t,n=1){const i=Math.floor(e),s=Math.floor(t),r=e-i,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=jo(i,s,n),h=jo(i+1,s,n),u=jo(i,s+1,n),d=jo(i+1,s+1,n);return(c+(h-c)*a)*(1-l)+(u+(d-u)*a)*l}function Pi(e,t,n=1,i=4){let s=0,r=.5,o=0;for(let a=0;a<i;a+=1)s+=r*cb(e,t,n+a*13.17),o+=r,e=e*2.07+11.3,t=t*2.07+7.9,r*=.5;return s/o}function tc(e=256){const t=oi(e,e),n=t.getContext("2d"),i=e/2,s=n.createRadialGradient(i,i,0,i,i,i);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.12,"rgba(255,255,255,0.95)"),s.addColorStop(.28,"rgba(255,255,255,0.58)"),s.addColorStop(.55,"rgba(255,255,255,0.16)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,e,e),ai(t)}function hb(e=256){const t=oi(e,e),n=t.getContext("2d"),i=e/2,s=n.createRadialGradient(i,i,0,i,i,i);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.08,"rgba(255,255,255,0.8)"),s.addColorStop(.22,"rgba(190,215,255,0.18)"),s.addColorStop(1,"rgba(160,190,255,0)"),n.fillStyle=s,n.fillRect(0,0,e,e),n.globalCompositeOperation="lighter";function r(o,a,l,c){n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(-a,0,a,0);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,`rgba(255,255,255,${c})`),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(-a,0),n.quadraticCurveTo(0,-l,a,0),n.quadraticCurveTo(0,l,-a,0),n.fill(),n.restore()}return r(0,i*.98,i*.07,.95),r(Math.PI/2,i*.98,i*.07,.95),r(Math.PI/4,i*.42,i*.035,.5),r(-Math.PI/4,i*.42,i*.035,.5),ai(t)}function Cg(e=256){const t=oi(e,e),n=t.getContext("2d"),i=e/2,s=e*.415;n.save(),n.translate(i,i),n.lineCap="round",n.strokeStyle="rgba(255,255,255,0.96)",n.shadowColor="rgba(255,224,170,0.95)",n.shadowBlur=e*.035,n.lineWidth=e*.013;for(let r=0;r<4;r+=1){const o=r*(Math.PI/2)+.22;n.beginPath(),n.arc(0,0,s,o,o+Math.PI/2-.44),n.stroke()}n.fillStyle="rgba(255,255,255,0.98)";for(let r=0;r<4;r+=1){const o=r*(Math.PI/2),a=Math.cos(o)*s,l=Math.sin(o)*s;n.save(),n.translate(a,l),n.rotate(o),n.beginPath(),n.moveTo(e*.022,0),n.lineTo(0,e*.011),n.lineTo(-e*.022,0),n.lineTo(0,-e*.011),n.closePath(),n.fill(),n.restore()}return n.restore(),ai(t)}function ub(e=512){const t=oi(e,e),n=t.getContext("2d"),i=e/2;n.globalCompositeOperation="lighter";const s=n.createRadialGradient(i,i,0,i,i,i);s.addColorStop(0,"rgba(255,232,170,0.95)"),s.addColorStop(.12,"rgba(255,214,125,0.45)"),s.addColorStop(.36,"rgba(255,196,96,0.1)"),s.addColorStop(1,"rgba(255,180,70,0)"),n.fillStyle=s,n.fillRect(0,0,e,e);for(let r=0;r<16;r+=1){const o=r/16*Math.PI*2,a=r%2===0,l=a?i*.96:i*.58,c=a?i*.045:i*.03;n.save(),n.translate(i,i),n.rotate(o);const h=n.createLinearGradient(0,0,l,0);h.addColorStop(0,"rgba(255,240,200,0.7)"),h.addColorStop(.35,"rgba(255,216,140,0.28)"),h.addColorStop(1,"rgba(255,200,100,0)"),n.fillStyle=h,n.beginPath(),n.moveTo(0,-c),n.quadraticCurveTo(l*.5,-c*.2,l,0),n.quadraticCurveTo(l*.5,c*.2,0,c),n.closePath(),n.fill(),n.restore()}return ai(t)}function fb(e=768){const t=oi(e,e),n=t.getContext("2d"),i=e/2,s=e*.315,r=n.createImageData(e,e),o=r.data,a=[[-.34,-.08,.34,.37,-.3,.74],[-.1,-.33,.23,.18,.2,.58],[.15,-.28,.24,.16,-.1,.56],[.34,-.08,.16,.29,.22,.54],[.42,.2,.13,.19,.38,.43],[-.2,.16,.2,.21,.45,.45],[.09,.38,.22,.18,.1,.4],[-.55,.23,.16,.24,-.35,.38],[.54,.01,.09,.14,.15,.34]].map(([M,y,v,A,T,C])=>({mx:M,my:y,rx:v,ry:A,weight:C,cos:Math.cos(T),sin:Math.sin(T)})),l=[-.4,-.46,.79],c=Math.hypot(...l),[h,u,d]=l.map(M=>M/c);for(let M=0;M<e;M+=1){const y=(M+.5-i)/s;for(let v=0;v<e;v+=1){const A=(v+.5-i)/s,T=A*A+y*y;if(T>1)continue;const C=Math.sqrt(T),D=Math.sqrt(Math.max(0,1-T)),E=(M*e+v)*4,S=A+(Pi(A*3+3.7,y*3+1.9,21,3)-.5)*.16,I=y+(Pi(A*3+8.1,y*3+5.6,24,3)-.5)*.16;let z=0;for(const et of a){const $=S-et.mx,tt=I-et.my,J=($*et.cos+tt*et.sin)/et.rx,mt=(-$*et.sin+tt*et.cos)/et.ry;z+=et.weight*Math.exp(-1.55*(J*J+mt*mt))}z=Math.min(1,z*1.24),z=z*z*(3-2*z);const X=Pi(A*7.5+4.2,y*7.5+9.4,33,4),Q=Pi(A*26+1.7,y*26+2.8,41,3),B=Pi(A*64+8.3,y*64+4.1,47,2),H=[232,227,214],q=[104,114,129],V=.94+(X-.5)*.2+(Q-.5)*.14+(B-.5)*.09,st=z*.76;let at=(H[0]*(1-st)+q[0]*st)*V,ct=(H[1]*(1-st)+q[1]*st)*V,vt=(H[2]*(1-st)+q[2]*st)*V;const Tt=A+.045,qt=y-.37,jt=Math.hypot(Tt,qt);if(jt>.025&&jt<1.1){const et=Math.atan2(qt,Tt),$=Math.pow(Math.max(0,Math.sin(et*25+Math.sin(et*5.2)*.8)),24)*Math.exp(-jt*2.8)*.36;at+=220*$,ct+=215*$,vt+=196*$}const K=A-.23,Z=y-.12,gt=Math.hypot(K,Z);if(gt>.018&&gt<.6){const et=Math.atan2(Z,K),$=Math.pow(Math.max(0,Math.sin(et*13+1.3)),16)*Math.exp(-gt*5.2)*.17;at+=220*$,ct+=210*$,vt+=180*$}const At=Math.pow(Pi(A*42+3.1,y*42+7.7,57,2),7)*.38;at+=150*At,ct+=150*At,vt+=145*At;const wt=Math.max(0,A*h+y*u+D*d),he=(.29+.69*Math.pow(wt,.57))*(.84+.16*D)+.035,P=Math.max(0,Math.min(1,(1-C)*s/1.35+.5));o[E]=Math.min(255,at*he),o[E+1]=Math.min(255,ct*he),o[E+2]=Math.min(255,vt*he),o[E+3]=Math.round(P*255)}}n.putImageData(r,0,0);const f=Ql(168935646);n.save(),n.globalCompositeOperation="source-atop";for(let M=0;M<125;M+=1){const y=f()*Math.PI*2,v=Math.sqrt(f())*s*.93,A=i+Math.cos(y)*v,T=i+Math.sin(y)*v,C=s*(.007+Math.pow(f(),2.2)*.05),D=A-C*.16,E=T-C*.18,S=n.createRadialGradient(D,E,C*.05,A,T,C);S.addColorStop(0,"rgba(26,32,44,0.26)"),S.addColorStop(.58,"rgba(35,41,52,0.11)"),S.addColorStop(.82,"rgba(255,247,227,0.17)"),S.addColorStop(1,"rgba(255,247,227,0)"),n.fillStyle=S,n.beginPath(),n.ellipse(A,T,C,C*(.72+f()*.36),f()*Math.PI,0,Math.PI*2),n.fill()}const g=i-.045*s,_=i+.37*s;for(let M=0;M<30;M+=1){const y=M/30*Math.PI*2+(f()-.5)*.2,v=s*(.25+f()*.72);n.strokeStyle=`rgba(255,248,226,${.015+f()*.02})`,n.lineWidth=Math.max(1,s*(.0025+f()*.012)),n.beginPath(),n.moveTo(g,_),n.lineTo(g+Math.cos(y)*v,_+Math.sin(y)*v),n.stroke()}let m=n.createRadialGradient(g,_,0,g,_,s*.055);m.addColorStop(0,"rgba(255,249,229,0.62)"),m.addColorStop(.25,"rgba(255,247,224,0.25)"),m.addColorStop(1,"rgba(255,245,215,0)"),n.fillStyle=m,n.beginPath(),n.arc(g,_,s*.055,0,Math.PI*2),n.fill(),n.restore(),n.globalCompositeOperation="destination-over";const p=n.createRadialGradient(i,i,s*.82,i,i,e*.5);return p.addColorStop(0,"rgba(194,214,255,0.32)"),p.addColorStop(.38,"rgba(138,170,245,0.16)"),p.addColorStop(.72,"rgba(100,130,225,0.05)"),p.addColorStop(1,"rgba(80,100,200,0)"),n.fillStyle=p,n.fillRect(0,0,e,e),n.globalCompositeOperation="source-over",ai(t)}function db(e=128){const t=oi(e,e),n=t.getContext("2d"),i=e/2;n.translate(i,i),n.lineCap="round",n.shadowColor="rgba(210,230,255,0.95)",n.shadowBlur=e*.055;const s=e*.36;for(let o=0;o<6;o+=1){n.save(),n.rotate(o/6*Math.PI*2),n.strokeStyle="rgba(250,253,255,0.97)",n.lineWidth=Math.max(1.4,e*.034),n.beginPath(),n.moveTo(0,0),n.lineTo(s,0),n.stroke(),n.lineWidth=Math.max(1,e*.023);for(const[a,l,c]of[[.42,.24,.92],[.66,.2,.86],[.84,.12,.78]])for(const h of[-1,1])n.beginPath(),n.moveTo(s*a,0),n.lineTo(s*(a+Math.cos(c)*l),h*s*Math.sin(c)*l),n.stroke();n.restore()}const r=n.createRadialGradient(0,0,0,0,0,e*.13);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.36,"rgba(240,248,255,0.85)"),r.addColorStop(1,"rgba(220,236,255,0)"),n.fillStyle=r,n.beginPath(),n.arc(0,0,e*.13,0,Math.PI*2),n.fill(),n.shadowBlur=0,ai(t)}function pb(e=512){const t=oi(e,e),n=t.getContext("2d"),i=n.createImageData(e,e),s=i.data,r=Math.PI*2,o=73;for(let l=0;l<e;l+=1){const c=l/e;for(let h=0;h<e;h+=1){const u=h/e,d=Math.sin(u*r*3+Math.sin(c*r*2)*.8)*.5+Math.sin(c*r*4+Math.sin(u*r*3)*.6)*.34,f=Pi(u*7,c*7,o,4)-.5,g=Pi(u*43,c*43,o+9,2)-.5,_=jo(h,l,o+37);let m=154+d*9+f*30+g*24;_>.9965&&(m+=(_-.9965)*9e3);const p=(l*e+h)*4;s[p]=Math.max(0,Math.min(255,m*.85)),s[p+1]=Math.max(0,Math.min(255,m*.95)),s[p+2]=Math.max(0,Math.min(255,m*1.13)),s[p+3]=255}}n.putImageData(i,0,0);const a=Ql(98629031);for(let l=0;l<1100;l+=1){const c=a()*e,h=a()*e,u=.35+Math.pow(a(),3)*1.6;n.fillStyle=`rgba(238,247,255,${.3+a()*.58})`,n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n.fill()}return ai(t)}function Rg(e=512,t=64){const n=oi(e,t),i=n.getContext("2d"),s=i.createLinearGradient(0,0,e,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.35,"rgba(180,215,255,0.22)"),s.addColorStop(.78,"rgba(240,247,255,0.85)"),s.addColorStop(.93,"rgba(255,255,255,1)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.beginPath(),i.ellipse(e/2,t/2,e/2,t*.22,0,0,Math.PI*2),i.fill();const r=i.createRadialGradient(e*.93,t/2,0,e*.93,t/2,t*.8);return r.addColorStop(0,"rgba(255,255,255,0.95)"),r.addColorStop(.45,"rgba(200,225,255,0.2)"),r.addColorStop(1,"rgba(180,210,255,0)"),i.fillStyle=r,i.fillRect(0,0,e,t),ai(n)}function mb(e=512){const t=oi(e,e),n=t.getContext("2d");n.clearRect(0,0,e,e),n.globalCompositeOperation="lighter";const i=[{x:.5,y:.48,r:.46,color:"rgba(86, 72, 214, 0.5)"},{x:.32,y:.5,r:.34,color:"rgba(34, 158, 178, 0.36)"},{x:.68,y:.46,r:.33,color:"rgba(190, 82, 178, 0.31)"},{x:.56,y:.33,r:.29,color:"rgba(52, 104, 250, 0.32)"},{x:.43,y:.64,r:.36,color:"rgba(132, 72, 218, 0.24)"},{x:.5,y:.5,r:.2,color:"rgba(255, 188, 114, 0.12)"}];for(const s of i){const r=e*s.x,o=e*s.y,a=e*s.r,l=n.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,s.color),l.addColorStop(.45,s.color.replace(/[\d.]+\)$/,"0.18)")),l.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=l,n.fillRect(0,0,e,e)}for(let s=0;s<260;s+=1){const r=s*2.399963%(Math.PI*2),o=e*(.08+s*37%100/100*.38),a=e*.5+Math.cos(r)*o,l=e*.5+Math.sin(r)*o*.72,c=.5+s*7%5*.32;n.fillStyle=`rgba(255, 248, 232, ${.18+s*11%5*.06})`,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}return n.globalCompositeOperation="source-over",ai(t)}function cm(e=512){const t=oi(e,e),n=t.getContext("2d"),i=e/2,s=n.createRadialGradient(i,i,0,i,i,i);return s.addColorStop(0,"rgba(255,255,255,0.75)"),s.addColorStop(.22,"rgba(255,244,220,0.4)"),s.addColorStop(.55,"rgba(255,225,180,0.1)"),s.addColorStop(1,"rgba(255,210,150,0)"),n.fillStyle=s,n.fillRect(0,0,e,e),ai(t)}function gb(e=1024,t=512){const n=oi(e,t),i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"#070c1d"),s.addColorStop(.28,"#152752"),s.addColorStop(.46,"#493b76"),s.addColorStop(.53,"#885e88"),s.addColorStop(.63,"#3f5c8e"),s.addColorStop(.8,"#8ba7ce"),s.addColorStop(1,"#52709b"),i.fillStyle=s,i.fillRect(0,0,e,t),i.globalCompositeOperation="lighter";const r=[[.13,.33,.09,"rgba(255,224,168,0.78)"],[.31,.45,.12,"rgba(255,126,110,0.4)"],[.47,.25,.11,"rgba(138,188,255,0.42)"],[.62,.42,.13,"rgba(255,196,98,0.42)"],[.74,.36,.09,"rgba(126,226,255,0.4)"],[.86,.48,.14,"rgba(184,130,255,0.36)"],[.58,.16,.06,"rgba(230,238,255,0.72)"]];for(const[a,l,c,h]of r){const u=a*e,d=l*t,f=c*t,g=i.createRadialGradient(u,d,0,u,d,f);g.addColorStop(0,h),g.addColorStop(.45,h.replace(/[\d.]+\)$/,"0.18)")),g.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=g,i.fillRect(u-f,d-f,f*2,f*2)}i.globalCompositeOperation="source-over";const o=ai(n);return o.mapping=Pl,o}function _b(e=512,t=128){const n=oi(e,t),i=n.getContext("2d"),s=i.createImageData(e,t),r=s.data;for(let o=0;o<t;o+=1){const a=o/(t-1),l=Math.pow(Math.sin(Math.PI*Math.min(1,a*1.04)),1.4)*(1-.36*Math.max(0,a-.68)/.32);for(let c=0;c<e;c+=1){const h=c/(e-1),u=Pi(h*5.2+.8,a*2.6+1.4,83,4),d=Pi(h*13+4.1,a*6.2+.7,89,2),f=Math.pow(Math.max(0,Math.min(1,(u-.25)*1.6)),1.3)*(.58+d*.6),g=Math.min(1,h/.12)*Math.min(1,(1-h)/.12),_=Math.max(0,Math.min(1,g*l*f*.92)),m=(o*e+c)*4;r[m]=188,r[m+1]=207,r[m+2]=237,r[m+3]=Math.round(_*255)}}return i.putImageData(s,0,0),ai(n)}const vb=`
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
`,xb=`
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
`,yb=`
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
`,Mb=`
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
`,Sb=["#ffd166","#fff1dc","#ff8a7a","#ff7fb2","#5bc7ff","#a78bfa","#55e0b2","#ffb057"],bb={white:"#edf5ff",blue:"#bfe0ff",ice:"#9ad7ff",gold:"#ffe0a0",warm:"#ffefd2",violet:"#d1bfff",pink:"#ffbad8",mint:"#a8f2da"};function Eb(e=.66,t=.29){const n=new mg;for(let i=0;i<10;i+=1){const s=i%2===0?e:t,r=-Math.PI/2+i*Math.PI/5,o=Math.cos(r)*s,a=Math.sin(r)*s;i===0?n.moveTo(o,a):n.lineTo(o,a)}return n.closePath(),n}function wb(){const e=new hn;e.name="star-topper";const t=new xf(Eb(),{depth:.16,bevelEnabled:!0,bevelSegments:2,bevelSize:.035,bevelThickness:.035,curveSegments:1});t.center();const n=new Es({color:"#ffe4a3",emissive:"#ffae42",emissiveIntensity:.55,metalness:.25,roughness:.2}),i=new ce(t,n);i.scale.setScalar(.95),i.castShadow=!1,e.add(i);const s=ub(512),r=new vi({map:s,color:"#ffe4ad",transparent:!0,opacity:.06,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,side:Nn}),o=new ce(new Bn(2.8,2.8),r);o.position.z=-.3,o.renderOrder=8,e.add(o);const a=tc(256),l=new ti({map:a,color:"#ffd58a",transparent:!0,opacity:.055,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),c=new _i(l);c.scale.setScalar(1.85),c.position.z=.12,c.renderOrder=7,e.add(c);const h=new ti({map:a,color:"#fff8e6",transparent:!0,opacity:.1,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),u=new _i(h);return u.scale.setScalar(.72),u.position.z=.25,u.renderOrder=9,e.add(u),{group:e,star:i,rays:o,halo:c,core:u}}function Tb({width:e,height:t,depth:n,color:i,ribbonColor:s,position:r,rotation:o=0}){const a=new hn;a.position.set(r[0],r[1],r[2]),a.rotation.y=o;const l=new Es({color:i,roughness:.56,metalness:.08}),c=new Es({color:s,roughness:.34,metalness:.45,emissive:s,emissiveIntensity:.1}),h=new ce(new pi(e,t,n),l);h.position.y=t/2,h.castShadow=!0,h.receiveShadow=!0,a.add(h);const u=.105,f=t+.014,g=new ce(new pi(u,.024,n+.028),c);g.position.y=f,a.add(g);const _=new ce(new pi(e+.028,.024,u),c);_.position.y=f,a.add(_);const m=new ce(new pi(u,t+.012,.02),c);m.position.set(0,t/2,n/2+.012),a.add(m);const p=m.clone();p.position.z=-n/2-.012,a.add(p);const M=new ce(new pi(.02,t+.012,u),c);M.position.set(e/2+.012,t/2,0),a.add(M);const y=M.clone();y.position.x=-e/2-.012,a.add(y);const v=new hn;v.position.y=f+.05;for(const T of[-1,1]){const C=new ce(new Sf(.115,u*.34,8,20),c);C.scale.set(1,.6,.55),C.position.x=T*.115,C.rotation.y=T*.5,C.rotation.z=T*.25,v.add(C);const D=new ce(new pi(.05,.012,.22),c);D.position.set(T*.12,-.03,.12),D.rotation.y=T*.55,D.rotation.x=-.25,v.add(D)}const A=new ce(new xo(.05,10,8),c);return v.add(A),a.add(v),a}function ul(e,t,n){const i=Math.cos(e.lobes*n+e.phase*1.65),s=Math.cos((e.lobes*2+1)*n+e.phase*.7),r=1+.115*i*Math.pow(t,1.8)+.032*s*Math.pow(t,1.15),o=n+e.twist*t,a=e.radius*Math.pow(t,.92)*r,l=e.baseY+e.height*(1-t)-.16*Math.pow(t,3)*(.55+.45*i);return{x:Math.cos(o)*a,y:l,z:Math.sin(o)*a,lobe:i}}function Ab(e){const t=new hn;t.name="tree-decorations";const n=new Ye,i=new Ht,s=new xo(1,20,14),r=new sx({color:16777215,roughness:.11,metalness:.28,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,transparent:!0,opacity:.94}),o=["#7f2235","#a87533","#1f6658","#2c4e89","#c4c7ce","#873d63","#6c4c9e","#d3bd94"],a=58,l=new Ja(s,r,a);l.name="glass-baubles";for(let y=0;y<a;y+=1){const v=1.65+Math.pow(e(),.86)*(kr-2.15),A=e()*Yt,T=Ui(v)*1.05+.055+e()*.055,C=.035+Math.pow(e(),1.8)*.055;n.position.set(Math.cos(A)*T,v,Math.sin(A)*T),n.rotation.set(e()*.5,e()*Yt,e()*.5),n.scale.set(C,C*(1+e()*.16),C),n.updateMatrix(),l.setMatrixAt(y,n.matrix),i.set(o[Math.floor(e()*o.length)]),l.setColorAt(y,i)}l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.frustumCulled=!1,t.add(l);const c=18,h=new Ja(s,r,c);h.name="glass-drops";const u=["#d1b17a","#c6ccd4","#d8c4a0","#a88b62","#e6dcc4"];for(let y=0;y<c;y+=1){const v=1.95+e()*(kr-2.45),A=e()*Yt,T=Ui(v)*1.06+.06,C=.026+e()*.022;n.position.set(Math.cos(A)*T,v,Math.sin(A)*T),n.rotation.set(0,A,(e()-.5)*.25),n.scale.set(C,C*(1.9+e()*.8),C),n.updateMatrix(),h.setMatrixAt(y,n.matrix),i.set(u[Math.floor(e()*u.length)]),h.setColorAt(y,i)}h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.frustumCulled=!1,t.add(h);const d=new Mf(1,0),f=new Es({color:"#ffd891",metalness:.55,roughness:.17,emissive:"#ffb35a",emissiveIntensity:.46}),g=22,_=new Ja(d,f,g);_.name="gold-star-ornaments";for(let y=0;y<g;y+=1){const v=1.95+e()*(kr-2.65),A=e()*Yt,T=Ui(v)*1.075+.07,C=.036+e()*.035;n.position.set(Math.cos(A)*T,v,Math.sin(A)*T),n.rotation.set(e()*Yt,e()*Yt,e()*Yt),n.scale.set(C,C*1.35,C),n.updateMatrix(),_.setMatrixAt(y,n.matrix)}_.instanceMatrix.needsUpdate=!0,_.frustumCulled=!1,t.add(_);const m=new Es({color:"#c3e0ff",emissive:"#70a9e6",emissiveIntensity:.32,metalness:.2,roughness:.06,transparent:!0,opacity:.72,depthWrite:!1}),p=22,M=new Ja(d,m,p);M.name="crystal-sparks";for(let y=0;y<p;y+=1){const v=1.95+e()*(kr-2.65),A=e()*Yt,T=Ui(v)*1.075+.06,C=.024+e()*.02;n.position.set(Math.cos(A)*T,v,Math.sin(A)*T),n.rotation.set(e()*.6,e()*Yt,e()*.6),n.scale.set(C,C*(1.65+e()*.7),C),n.updateMatrix(),M.setMatrixAt(y,n.matrix)}return M.instanceMatrix.needsUpdate=!0,M.frustumCulled=!1,t.add(M),t}class Cb{constructor({quality:t="high"}={}){this.quality=t,this.root=new hn,this.root.name="starlight-christmas-tree",this.root.position.y=.04,this.rotationGroup=new hn,this.rotationGroup.name="rotating-star-tree",this.root.add(this.rotationGroup),this.lightUniforms=null,this.dustUniforms=null;const n=Ql(133061137),i=B=>new Ht(bb[B]),s=[],r=[],o=[],a=[],l=(B,H,q,V,st)=>{s.push(B,H,q),r.push(V.r,V.g,V.b),o.push(st),a.push(n())},c=B=>{const H=n();let q=0;for(const[V,st]of B)if(q+=st,H<=q)return i(V);return i(B[B.length-1][0])},h=[["white",.28],["gold",.27],["ice",.16],["violet",.15],["pink",.14]],u=[["white",.32],["ice",.22],["violet",.2],["gold",.26]],d=[["white",.37],["blue",.17],["violet",.17],["gold",.24],["warm",.05]],f=[["white",.38],["blue",.16],["violet",.14],["gold",.24],["warm",.08]],g=[["white",.38],["blue",.2],["ice",.16],["violet",.12],["gold",.14]],_=[["gold",.5],["warm",.32],["white",.18]];for(const B of _a){for(let at=0;at<180;at+=1){const ct=at/180*Yt+(n()-.5)*.035,vt=.975+n()*.02,Tt=ul(B,vt,ct),qt=n()>.9;l(Tt.x,Tt.y+(n()-.5)*.04,Tt.z,c(h),(qt?.06:.026)+n()*(qt?.035:.028))}const q=150;for(let at=0;at<q;at+=1){const ct=n()*Yt,vt=.73+n()*.08,Tt=ul(B,vt,ct);l(Tt.x,Tt.y,Tt.z,c(u),.018+n()*.03+(n()>.92?.022:0))}const V=110;for(let at=0;at<V;at+=1){const ct=n()*Yt,vt=.46+n()*.1,Tt=ul(B,vt,ct);l(Tt.x,Tt.y,Tt.z,c(d),.014+n()*.024)}const st=420;for(let at=0;at<st;at+=1){const ct=n()*Yt,vt=.1+Math.pow(n(),.78)*.9,Tt=ul(B,vt,ct);l(Tt.x*(.96+n()*.08),Tt.y+(n()-.5)*.1,Tt.z*(.96+n()*.08),c(f),.009+Math.pow(n(),1.8)*.028)}}for(let B=0;B<2600;B+=1){const H=1.4+n()*6.65,V=Ui(H)*(.06+.9*Math.sqrt(n())),st=n()*Yt;l(Math.cos(st)*V,H,Math.sin(st)*V,c(g),.008+Math.pow(n(),1.8)*.026)}for(let B=0;B<260;B+=1){const H=.38+n()*1.4,q=n()*Yt,V=.05+Math.pow(n(),1.6)*.3;l(Math.cos(q)*V,H,Math.sin(q)*V,c(_),.02+Math.pow(n(),1.5)*.045)}const m=new Le;m.setAttribute("position",new le(s,3)),m.setAttribute("color",new le(r,3)),m.setAttribute("aSize",new le(o,1)),m.setAttribute("aPhase",new le(a,1)),this.dustUniforms={uTime:{value:0},uViewScale:{value:1200}};const p=new Be({vertexShader:yb,fragmentShader:Mb,uniforms:this.dustUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),M=new Kn(m,p);M.name="tree-star-dust",M.renderOrder=4,M.frustumCulled=!1,this.rotationGroup.add(M);const y=[],v=[],A=[],T=[],C=Sb.map(B=>new Ht(B)),D=4,E=118;for(let B=0;B<D;B+=1){for(let at=0;at<E;at+=1){const ct=(at+.35)/E,vt=1.48+ct*6.35,Tt=B/D*Yt+ct*Yt*3.35+Math.sin(ct*8.5+B)*.1,qt=Ui(vt)*1.1+.05;y.push(Math.cos(Tt)*qt,vt,Math.sin(Tt)*qt);const jt=C[(at*3+B*2+Math.floor(ct*5))%C.length];v.push(jt.r,jt.g,jt.b),A.push(.072+n()*.072),T.push(n())}const H=[];for(let at=0;at<=130;at+=1){const ct=at/130,vt=1.48+ct*6.35,Tt=B/D*Yt+ct*Yt*3.35+Math.sin(ct*8.5+B)*.1,qt=Ui(vt)*1.1+.045;H.push(new R(Math.cos(Tt)*qt,vt,Math.sin(Tt)*qt))}const q=new Le().setFromPoints(H),V=new og({color:"#d6b777",transparent:!0,opacity:.075,depthWrite:!1,blending:Ae,fog:!1}),st=new bv(q,V);st.renderOrder=2,this.rotationGroup.add(st)}const S=new Le;S.setAttribute("position",new le(y,3)),S.setAttribute("color",new le(v,3)),S.setAttribute("aSize",new le(A,1)),S.setAttribute("aPhase",new le(T,1)),this.lightUniforms={uTime:{value:0},uViewScale:{value:1200}};const I=new Be({vertexShader:vb,fragmentShader:xb,uniforms:this.lightUniforms,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),z=new Kn(S,I);z.name="fairy-lights",z.renderOrder=6,z.frustumCulled=!1,this.rotationGroup.add(z),this.decorations=Ab(n),this.rotationGroup.add(this.decorations);const X=[{width:.9,height:.62,depth:.82,color:"#a9202e",ribbonColor:"#f0ca83",position:[-2.35,.1,2.2],rotation:.25},{width:.7,height:.48,depth:.7,color:"#0e6249",ribbonColor:"#e8c37a",position:[2.15,.08,1.9],rotation:-.32},{width:.8,height:.55,depth:.64,color:"#263a89",ribbonColor:"#e8e2d4",position:[-3,.04,.35],rotation:.72},{width:.66,height:.44,depth:.68,color:"#b68639",ribbonColor:"#8c1826",position:[2.8,.06,.1],rotation:-.58},{width:.56,height:.36,depth:.54,color:"#9d1e2f",ribbonColor:"#edd9a5",position:[.6,.04,2.65],rotation:.18}];for(const B of X)this.root.add(Tb(B));const Q=wb();this.starPivot=new hn,this.starPivot.position.set(0,kr+.5,0),this.starPivot.add(Q.group),this.root.add(this.starPivot),this.star=Q.star,this.starRays=Q.rays,this.starHalo=Q.halo,this.starCore=Q.core,this.starLight=new Ho("#ffbf66",9.5,16,2),this.starLight.position.set(0,kr+.48,1.1),this.root.add(this.starLight),this.partyLights=[new Ho("#ff7760",20,18,2),new Ho("#66d8ff",17,18,2),new Ho("#b287ff",14,18,2),new Ho("#ffd27a",17,18,2)],this.partyLights[0].position.set(-4.4,4.3,4),this.partyLights[1].position.set(4.5,5.5,3.2),this.partyLights[2].position.set(-3.4,6.6,-.6),this.partyLights[3].position.set(.6,2.6,5),this.partyLights.forEach(B=>this.root.add(B))}setViewport(t,n,i){const s=t/(2*Math.tan(hf.degToRad(n)/2))*i;this.lightUniforms&&(this.lightUniforms.uViewScale.value=s),this.dustUniforms&&(this.dustUniforms.uViewScale.value=s)}update(t,n,i){this.lightUniforms&&(this.lightUniforms.uTime.value=n),this.dustUniforms&&(this.dustUniforms.uTime.value=n),i&&this.starPivot.quaternion.copy(i.quaternion);const s=1+Math.sin(n*1.35)*.035;this.star.scale.setScalar(.95*s),this.star.rotation.z=Math.sin(n*.6)*.075,this.starRays.rotation.z=n*.055;const r=this.starRays.material;r.opacity=.055+Math.sin(n*1.1)*.01,this.starHalo.material.opacity=.05+Math.sin(n*1.35+.4)*.01,this.starHalo.scale.setScalar(1.85+Math.sin(n*1.35)*.05),this.starCore.material.opacity=.1+Math.sin(n*2.1)*.02,this.starLight.intensity=9.5+Math.sin(n*1.6)*2.2,this.partyLights[0].intensity=19+Math.sin(n*1.3)*4.5,this.partyLights[1].intensity=16+Math.sin(n*1.05+1.6)*4,this.partyLights[2].intensity=13+Math.sin(n*.9+3.1)*3.2,this.partyLights[3].intensity=16+Math.sin(n*1.5+4.2)*4}}const Cu=14,Rb=30*1024*1024,Pb=120*1024*1024,xi={worldSize:.48,canvasSize:640,outerRadius:296,innerRadius:154},Lb=/\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i,Ib=/\.(mp4|m4v|webm|mov|ogv)$/i;function Af(e){return e?typeof e.type=="string"&&e.type.startsWith("image/")?!0:Lb.test(e.name||""):!1}function Cf(e){return e?typeof e.type=="string"&&e.type.startsWith("video/")?!0:Ib.test(e.name||""):!1}function Db(e){return Af(e)||Cf(e)}function Ub(e="photo"){return globalThis.crypto?.randomUUID?`${e}-${globalThis.crypto.randomUUID()}`:`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function Rf(e){return new Promise((t,n)=>{const i=new Image;i.decoding="async",i.onload=()=>t(i),i.onerror=()=>n(new Error("图片无法读取")),i.src=e})}function Pf(e){let t=String(e||"").replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();return!t||/^(img|dsc|dcim|pxl|screenshot|wx camera|mmexport|mvimg)[\s-]*\d+/i.test(t)?"藏在星星里的回忆":(t.length>Cu&&(t=`${t.slice(0,Cu-1)}…`),t)}async function Nb(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!Af(e))throw new Error("这不是一张图片");if(e.size>Rb)throw new Error("图片有点大（超过 30 MB）");const n=URL.createObjectURL(e);try{const i=await Rf(n),s=i.naturalWidth||i.width,r=i.naturalHeight||i.height,o=Math.min(s,r),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.drawImage(i,(s-o)/2,(r-o)/2,o,o,0,0,a,a),{kind:"photo",src:l.toDataURL("image/jpeg",.88),caption:Pf(e.name),createdAt:Date.now()}}finally{URL.revokeObjectURL(n)}}function _h(e,t,n){return new Promise((i,s)=>{let r=0;const o=()=>{e.removeEventListener(t,a),e.removeEventListener("error",l),window.clearTimeout(r)},a=()=>{o(),i()},l=()=>{o(),s(new Error("视频无法读取"))};e.addEventListener(t,a,{once:!0}),e.addEventListener("error",l,{once:!0}),r=window.setTimeout(()=>{o(),s(new Error("视频读取超时"))},n)})}function Fb(e,t,n,i,s){const r=Math.min(n,i);e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(n-r)/2,(i-r)/2,r,r,0,0,s,s)}async function Ob(e,{maxSize:t=1200}={}){if(!e)throw new Error("没有选择文件");if(!Cf(e))throw new Error("这不是一段视频");if(e.size>Pb)throw new Error("视频有点大（超过 120 MB）");const n=URL.createObjectURL(e),i=document.createElement("video");i.preload="auto",i.muted=!0,i.playsInline=!0,i.src=n;try{i.readyState<2&&await _h(i,"loadeddata",18e3),i.readyState<2&&await _h(i,"loadeddata",8e3);const s=Number.isFinite(i.duration)&&i.duration>.2?i.duration:0,r=s>0?Math.min(1.5,Math.max(.05,s*.12)):0;if(i.readyState>=1&&r>0)try{const h=_h(i,"seeked",2500).catch(()=>{});i.currentTime=r,await h}catch{}if(!i.videoWidth||!i.videoHeight)throw new Error("视频画面无法读取");const o=Math.min(i.videoWidth,i.videoHeight),a=Math.min(t,o),l=document.createElement("canvas");l.width=a,l.height=a;const c=l.getContext("2d");return Fb(c,i,i.videoWidth,i.videoHeight,a),{kind:"video",src:l.toDataURL("image/jpeg",.88),caption:Pf(e.name),createdAt:Date.now(),videoBlob:e}}finally{i.pause(),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(n)}}async function Bb(e){if(Cf(e))return Ob(e);if(Af(e))return Nb(e);throw new Error("这不是图片或视频")}function Pr(e,t,n,i,s,r=5,o=-Math.PI/2){e.beginPath();for(let a=0;a<r*2;a+=1){const l=a%2===0?i:s,c=o+a*Math.PI/r,h=t+Math.cos(c)*l,u=n+Math.sin(c)*l;a===0?e.moveTo(h,u):e.lineTo(h,u)}e.closePath()}function Lr(e,t,n,i,s="rgba(255,247,224,0.95)"){e.save(),e.translate(t,n),e.fillStyle=s;for(let r=0;r<4;r+=1)e.rotate(Math.PI/4),e.beginPath(),e.ellipse(0,-i*.58,i*.1,i*.58,0,0,Math.PI*2),e.fill();e.beginPath(),e.arc(0,0,i*.2,0,Math.PI*2),e.fill(),e.restore()}function kb(e,t){const n=xi.canvasSize,i=n/2,s=n/2,r=xi.outerRadius,o=xi.innerRadius;e.save(),e.shadowColor="rgba(255, 206, 128, 0.75)",e.shadowBlur=32,Pr(e,i,s,r+4,o+2),e.fillStyle="rgba(255, 225, 172, 0.55)",e.fill(),e.restore();const a=e.createLinearGradient(80,40,580,610);a.addColorStop(0,"#fff9ec"),a.addColorStop(.42,"#ffe5ae"),a.addColorStop(.74,"#e7b468"),a.addColorStop(1,"#fff2d2"),e.save(),e.shadowColor="rgba(255, 192, 104, 0.55)",e.shadowBlur=18,Pr(e,i,s,r,o),e.fillStyle=a,e.fill(),e.restore();const l=r-24,c=o-12,h=t.naturalWidth||t.width,u=t.naturalHeight||t.height,d=Math.min(h,u);e.save(),Pr(e,i,s,l,c),e.clip(),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(t,(h-d)/2,(u-d)/2,d,d,0,0,n,n);const f=e.createLinearGradient(0,40,0,610);f.addColorStop(0,"rgba(255, 236, 196, 0.16)"),f.addColorStop(.45,"rgba(255, 255, 255, 0)"),f.addColorStop(1,"rgba(34, 34, 92, 0.16)"),e.fillStyle=f,e.fillRect(0,0,n,n),e.restore(),e.save(),e.lineJoin="round",e.strokeStyle="rgba(255, 246, 224, 0.95)",e.lineWidth=7,Pr(e,i,s,l,c),e.stroke(),e.strokeStyle="rgba(130, 84, 35, 0.5)",e.lineWidth=2,Pr(e,i,s,l+5,c+3),e.stroke(),e.restore(),e.save(),e.strokeStyle="rgba(255, 250, 235, 0.75)",e.lineWidth=2.5,Pr(e,i,s,r-5,o-2),e.stroke(),e.restore(),Lr(e,320,22,17,"rgba(255, 249, 230, 0.95)"),Lr(e,88,214,12,"rgba(255, 231, 175, 0.85)"),Lr(e,558,238,13,"rgba(210, 234, 255, 0.9)"),Lr(e,610,430,9,"rgba(255, 238, 200, 0.8)"),Lr(e,152,552,10,"rgba(255, 219, 170, 0.8)"),Lr(e,452,604,8,"rgba(206, 230, 255, 0.8)")}function zb(e){e.save();const i=e.createRadialGradient(308,302,4,320,320,54);i.addColorStop(0,"rgba(255, 246, 224, 0.38)"),i.addColorStop(1,"rgba(6, 10, 24, 0.78)"),e.fillStyle=i,e.beginPath(),e.arc(320,320,50,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255, 238, 196, 0.9)",e.lineWidth=3.5,e.stroke(),e.fillStyle="rgba(255, 250, 237, 0.97)",e.beginPath(),e.moveTo(308,297),e.lineTo(347,320),e.lineTo(308,343),e.closePath(),e.fill(),e.restore()}function hm(e,{video:t=!1}={}){const{canvasSize:n}=xi,i=document.createElement("canvas");i.width=n,i.height=n;const s=i.getContext("2d");return s.clearRect(0,0,n,n),kb(s,e),t&&zb(s),i}const Vb={1:[{off:0,y:4.35}],2:[{off:-.35,y:3.3},{off:.34,y:5}],3:[{off:-.37,y:3.15},{off:.02,y:5.15},{off:.38,y:3.6}],4:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:-.22,y:5.05},{off:.22,y:5.15}],5:[{off:-.4,y:3.15},{off:.4,y:3.3},{off:0,y:4.2},{off:-.22,y:5.05},{off:.22,y:5.15}],6:[{off:-.42,y:3},{off:.42,y:3.15},{off:-.23,y:4.05},{off:.23,y:4.2},{off:-.34,y:5.2},{off:.34,y:5.3}]},um=[{off:0,y:4.85},{off:0,y:3.55},{off:0,y:4.35},{off:0,y:5.05},{off:0,y:3.85},{off:0,y:4.65},{off:0,y:5.2},{off:0,y:3.3},{off:0,y:4.5},{off:0,y:3.95}],Hb=new Ht(1,1,1),Gb=new Ht(.7,.76,.88);function Wb(e,t){const n=Array.from({length:t},()=>[]);for(const s of e)Number.isInteger(s.station)&&s.station>=0&&s.station<t&&n[s.station].push(s);const i=new Map;return n.forEach((s,r)=>{if(s.length===0)return;const o=s.filter(h=>!(h.placement&&Number.isFinite(h.placement.angle)&&Number.isFinite(h.placement.y))),a=o.length===0?null:o.length===1?[um[r%um.length]]:Vb[Math.min(o.length,6)],l=new Map(o.map((h,u)=>[h.id,u])),c=r/t*Yt;s.forEach(h=>{if(h.placement&&Number.isFinite(h.placement.angle)&&Number.isFinite(h.placement.y)){const g=gn(h.placement.y,1.55,7.4),_=Ui(g)+xi.worldSize/2+.24;i.set(h.id,{angle:Zs(h.placement.angle,Yt),y:g,radius:_,station:r});return}if(!a)return;const u=l.get(h.id)??0,d=a[Math.min(u,a.length-1)],f=ab(d.y-xi.worldSize/2-.12,d.y+xi.worldSize/2+.12)+.26;i.set(h.id,{angle:c+d.off,y:d.y,radius:f,station:r})})}),i}class Xb{constructor({parent:t,renderer:n}){this.parent=t,this.renderer=n,this.group=new hn,this.group.name="photo-ornaments",this.parent.add(this.group),this.cards=new Map,this.leaving=[],this.heldIds=new Set,this.activeStation=0,this.stationCount=8,this.glowTexture=tc(256),this.selectionTexture=Cg(),this.selectedId=null,this.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),this.planeGeometry=new Bn(xi.worldSize,xi.worldSize),this._targetColor=new Ht}makeCard(t,n){const i=hm(t.image,{video:t.kind==="video"}),s=new lg(i);s.colorSpace=mn,s.anisotropy=this.anisotropy,s.minFilter=Qi,s.magFilter=Qn;const r=new vi({map:s,side:os,alphaTest:.45,toneMapped:!0}),o=new ce(this.planeGeometry,r);o.userData.photoId=t.id,o.castShadow=!1;const a=new ti({map:this.glowTexture,color:"#ffc878",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),l=new _i(a);l.scale.set(.82,.92,1),l.position.set(0,0,-.06),l.renderOrder=2;const c=new ti({map:this.selectionTexture,color:"#ffe2a6",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),h=new _i(c);h.scale.set(.78,.78,1),h.position.set(0,0,-.02),h.renderOrder=3;const u=new hn;return u.rotation.order="YXZ",u.add(l),u.add(o),u.add(h),this.group.add(u),{photoId:t.id,group:u,mesh:o,glow:l,ring:h,material:r,glowMaterial:a,ringMaterial:c,texture:s,canvas:i,image:t.image,caption:t.caption,kind:t.kind||"photo",station:n.station,phase:Math.random()*Yt,reveal:0,targetReveal:1,activeAmount:0,hold:!1,flash:0,current:{angle:n.angle,y:n.y-.34,radius:n.radius},target:{...n},color:new Ht(.7,.76,.88)}}redrawCard(t,n){t.canvas=hm(n.image,{video:n.kind==="video"}),t.texture.image=t.canvas,t.texture.needsUpdate=!0,t.caption=n.caption,t.image=n.image,t.kind=n.kind||"photo"}setPhotos(t,n){this.stationCount=n;const i=Wb(t,n),s=new Set(t.map(r=>r.id));for(const[r,o]of[...this.cards.entries()])s.has(r)||(this.cards.delete(r),this.heldIds.delete(r),o.hold=!1,o.targetReveal=0,this.leaving.push(o));for(const r of t){const o=i.get(r.id);if(!o)continue;let a=this.cards.get(r.id);if(!a){a=this.makeCard(r,o),this.cards.set(r.id,a),a.hold=this.heldIds.has(r.id),a.targetReveal=a.hold?0:1;continue}(r.caption!==a.caption||r.image!==a.image||(r.kind||"photo")!==(a.kind||"photo"))&&this.redrawCard(a,r),a.target={...o},a.station=o.station,a.hold=this.heldIds.has(r.id),a.targetReveal=a.hold?0:1}}hold(t){this.heldIds.add(t);const n=this.cards.get(t);n&&(n.hold=!0,n.targetReveal=0,n.reveal=0,n.flash=0,n.group.visible=!1)}release(t){this.heldIds.delete(t);const n=this.cards.get(t);n&&(n.hold=!1,n.targetReveal=1,n.flash=1)}setCardPlacement(t,n){if(!t||!t.placement)return;const i=this.cards.get(t.id);if(!i||!Number.isFinite(t.placement.angle)||!Number.isFinite(t.placement.y))return;this.stationCount=n;const s=gn(t.placement.y,1.55,7.4),r=Ui(s)+xi.worldSize/2+.24;i.target={angle:Zs(t.placement.angle,Yt),y:s,radius:r,station:t.station},i.station=t.station}setActiveStation(t){this.activeStation=t}setSelectedPhoto(t){this.selectedId=t&&this.cards.has(t)?t:null}getCardForPhoto(t){return this.cards.get(t)||null}getInteractiveMeshes(){const t=[];for(const n of this.cards.values())!n.hold&&n.group.visible&&t.push(n.mesh);return t}update(t,n){const i=1-Math.exp(-4.5*t);for(const s of this.cards.values()){s.current.angle=Ag(s.current.angle,s.target.angle,5.5,t),s.current.y=di(s.current.y,s.target.y,5.5,t),s.current.radius=di(s.current.radius,s.target.radius,5.5,t),s.reveal=di(s.reveal,s.hold?0:1,6.5,t),s.flash=di(s.flash,0,4.5,t);const r=s.station===this.activeStation,o=s.photoId===this.selectedId&&!s.hold&&s.reveal>.6;s.activeAmount=di(s.activeAmount,r?1:0,5,t);const{angle:a,y:l,radius:c}=s.current,h=Math.sin(n*(r?1.15:.7)+s.phase)*(.02+s.activeAmount*.014),u=1+Math.sin(n*1.55+s.phase)*(.012+s.activeAmount*.014),d=Math.max(1e-4,s.reveal*(.955+s.activeAmount*.05+s.flash*.3+(o?.035:0))*u);s.group.position.set(Math.sin(a)*c,l+h,Math.cos(a)*c),s.group.rotation.y=a,s.group.rotation.x=Math.sin(n*.55+s.phase)*.022,s.group.rotation.z=Math.sin(n*.32+s.phase*1.6)*.075,s.group.scale.setScalar(d),s.group.visible=s.reveal>.004||s.flash>.02;const f=r||o;this._targetColor.copy(f?Hb:Gb),s.color.lerp(this._targetColor,i),s.material.color.copy(s.color);const g=f?.1+s.flash*.35+(o?.07:0)+Math.sin(n*1.3+s.phase)*.018:0;s.glowMaterial.opacity=di(s.glowMaterial.opacity,g,4,t);const _=o?.79+Math.sin(n*4.1+s.phase)*.11:0;s.ringMaterial.opacity=di(s.ringMaterial.opacity,_,7,t),s.ring.scale.setScalar(.76+(o?Math.sin(n*3.2+s.phase)*.018:0))}for(let s=this.leaving.length-1;s>=0;s-=1){const r=this.leaving[s];r.reveal=di(r.reveal,0,8,t),r.group.scale.setScalar(Math.max(1e-4,r.reveal)),r.glowMaterial.opacity=di(r.glowMaterial.opacity,0,8,t),r.reveal<.025&&(this.disposeCard(r),this.leaving.splice(s,1))}}disposeCard(t){t.group.removeFromParent(),t.material.dispose(),t.texture.dispose(),t.glowMaterial.dispose(),t.ringMaterial.dispose()}}const Yb=["#ffe6b0","#ffbf7a","#ffe19a","#ffa86d","#ffffff"],qb=["#ffe0ec","#ff9cc4","#ffc9ae","#ffe6b8","#ffffff"],jb=["#eefdff","#b4efff","#8dceff","#ffffff","#d2e5ff"],$b=["#b8ffe0","#8ee6ff","#c2b2ff","#ffffff","#86ffc0"],Kb=["#ffe3b8","#ffa257","#ff6c48","#ffd078","#ffffff"],Zb=["#ffa7dc","#ffe59c","#9ceaFF","#b6ffd6","#ddc8ff","#ffffff"],Jb=["#ffffff","#edf4ff","#ced9ff","#fff4df"],Qb=["#efe2ff","#c2adff","#9b9cff","#8fdcff","#ffffff"],tE=["#fff4c2","#ffe08c","#ffd0a6","#b2f7d5","#a5dcff","#ffa9d6","#ffffff"],Ir={headTexture:"glow",headOpacity:.95,heads:[{offset:0,color:"#fff5df",size:.95}],trails:[{offset:0,color:"#fff2d2",opacity:.88,width:.19,length:2.45}],trailLengthSpread:.9,trailWidthSpread:.07,duration:{base:1.05,spread:.35},start:{distance:6.2,distanceSpread:2.6,height:5.4,heightSpread:2.8,depth:.8,depthSpread:1.6},path:{lift:.55,liftSpread:.2,sway:.35,swaySpread:.15,wiggle:0,wiggleSpread:.2,waves:1},flash:{color:"#ffe6b4",scale:.45,life:.6},burst:{count:28,colors:Yb,size:.16,life:.95,lifeSpread:.2,gravity:2.2,speedMin:.9,speedMax:2.2,spread:.25,upBias:.5},ring:null,sparks:null};function wi(e){return{...Ir,...e,duration:{...Ir.duration,...e.duration||{}},start:{...Ir.start,...e.start||{}},path:{...Ir.path,...e.path||{}},flash:{...Ir.flash,...e.flash||{}},burst:{...Ir.burst,...e.burst||{}}}}const zr=Object.freeze([wi({id:"gilded",label:"金辉"}),wi({id:"rose",label:"玫瑰双尾",headTexture:"glow",heads:[{offset:0,color:"#ffe9f1",size:.9}],trails:[{offset:-.14,color:"#ff9cc4",opacity:.8,width:.13,length:2.25},{offset:.14,color:"#ffd0ae",opacity:.8,width:.13,length:2.25}],path:{sway:.42},burst:{count:34,colors:qb,life:1.05},flash:{color:"#ffc3d7"}}),wi({id:"ice",label:"冰晶长尾",headTexture:"star",heads:[{offset:0,color:"#f2fdff",size:1}],trails:[{offset:0,color:"#a9e8ff",opacity:.75,width:.12,length:3.55},{offset:.06,color:"#ffffff",opacity:.5,width:.05,length:3.95}],duration:{base:1.25,spread:.3},start:{distance:7,height:6.8},path:{lift:.8,liftSpread:.25,sway:.22},burst:{count:36,colors:jb,life:1.25,gravity:1.2,size:.13},flash:{color:"#c9f4ff"},sparks:{count:4,colors:["#ffffff","#b4efff","#8dceff"],sizeMin:.035,sizeMax:.075,backMin:.5,backMax:1.4,lateral:.14,opacity:.5}}),wi({id:"twins",label:"双生星",heads:[{offset:-.2,color:"#ffe3a6",size:.8},{offset:.2,color:"#b9ecff",size:.8}],trails:[{offset:-.2,color:"#ffdca0",opacity:.85,width:.13,length:2.35},{offset:.2,color:"#9bdcff",opacity:.85,width:.13,length:2.35}],path:{lift:.65,sway:.3},burst:{count:34,colors:["#ffe3a6","#b9ecff","#ffffff","#ffd3a1"],life:1},flash:{color:"#fff0d0"}}),wi({id:"aurora",label:"极光螺旋",heads:[{offset:0,color:"#effff8",size:.9}],trails:[{offset:-.16,color:"#7dffc8",opacity:.8,width:.1,length:2.85},{offset:0,color:"#7fdcff",opacity:.8,width:.1,length:2.85},{offset:.16,color:"#b7a4ff",opacity:.8,width:.1,length:2.85}],path:{lift:.7,sway:.5,wiggle:.4,waves:2},duration:{base:1.1,spread:.25},burst:{count:38,colors:$b,life:1.05},flash:{color:"#b7ffe3"}}),wi({id:"ember",label:"红宝余烬",heads:[{offset:0,color:"#ffe3c2",size:1}],trails:[{offset:0,color:"#ff8150",opacity:.9,width:.22,length:2}],path:{lift:.45,sway:.3},burst:{count:40,colors:Kb,gravity:3,speedMin:1.15,speedMax:2.6,life:1},flash:{color:"#ffb07a"},sparks:{count:6,colors:["#ffd58c","#ff9a54","#ff6c48","#ffe0b0"],sizeMin:.05,sizeMax:.13,backMin:.3,backMax:1.5,lateral:.12,opacity:.6}}),wi({id:"prism",label:"幻彩棱镜",heads:[{offset:0,color:"#ffffff",size:.85}],trails:[{offset:-.14,color:"#ff9ed6",opacity:.72,width:.08,length:2.55},{offset:0,color:"#ffe18e",opacity:.72,width:.08,length:2.55},{offset:.14,color:"#8fe6ff",opacity:.72,width:.08,length:2.55}],path:{lift:.6,sway:.4,wiggle:.2,waves:2},duration:{base:.9,spread:.25},burst:{count:36,colors:Zb,life:1},flash:{color:"#fff5d6"}}),wi({id:"silver",label:"银丝月环",headTexture:"star",heads:[{offset:0,color:"#ffffff",size:.92}],trails:[{offset:0,color:"#dfe9ff",opacity:.8,width:.15,length:2.9}],path:{lift:.7,sway:.25},duration:{base:1.15,spread:.3},burst:{count:32,colors:Jb,life:1.05,gravity:1.8},flash:{color:"#eef5ff"},ring:{color:"#e8f2ff",scale:.78,opacity:.7,spin:1.6}}),wi({id:"violet",label:"紫罗兰旋涡",heads:[{offset:0,color:"#f0e2ff",size:.92}],trails:[{offset:-.16,color:"#c8a6ff",opacity:.8,width:.14,length:2.9},{offset:.16,color:"#8ea0ff",opacity:.8,width:.14,length:2.9}],path:{lift:.75,sway:.45,wiggle:.35,waves:2},duration:{base:1.2,spread:.25},burst:{count:36,colors:Qb,life:1.1,gravity:1.5},flash:{color:"#e5d4ff"}}),wi({id:"stardust",label:"星屑花火",headTexture:"star",heads:[{offset:0,color:"#fff4c8",size:.9}],trails:[{offset:0,color:"#ffd79a",opacity:.8,width:.14,length:2.4}],path:{lift:.55,sway:.35},burst:{count:52,colors:tE,size:.13,life:1.1,gravity:1.8,speedMin:1,speedMax:2.8,spread:.27},flash:{color:"#fff2c4",scale:.6,life:.7},sparks:{count:8,colors:["#fff1b8","#b2f7d5","#a5dcff","#ffa9d6"],sizeMin:.04,sizeMax:.115,backMin:.45,backMax:1.9,lateral:.24,opacity:.72}})]);zr.length;function eE(e=Math.random){let t=[],n=-1;function i(){t=Array.from({length:zr.length},(s,r)=>r);for(let s=t.length-1;s>0;s-=1){const r=Math.floor(e()*(s+1));[t[s],t[r]]=[t[r],t[s]]}if(t.length>1&&t[t.length-1]===n){const s=Math.floor(e()*(t.length-1));[t[t.length-1],t[s]]=[t[s],t[t.length-1]]}}return{next(){return t.length===0&&i(),n=t.pop(),n},reset(){t=[],n=-1}}}function vh(e,t,n){return e+(t-e)*n}function fm(e){return e[Math.floor(Math.random()*e.length)]}class nE{constructor({scene:t,camera:n,getTarget:i,onImpact:s}){this.scene=t,this.camera=n,this.getTarget=i,this.onImpact=s||(()=>{}),this.group=new hn,this.group.name="photo-meteors",this.scene.add(this.group),this.queued=[],this.meteors=[],this.bursts=[],this.styles=zr,this.styleBag=eE(),this.glowTexture=tc(128),this.streakTexture=Rg(),this.starTexture=hb(),this.ringTexture=Cg(),this.streakGeometry=new Bn(1,1),this._target=new R,this._head=new R,this._previous=new R,this._direction=new R,this._flightDir=new R,this._flightUp=new R,this._toCamera=new R,this._right=new R,this._up=new R,this._normal=new R,this._basis=new me,this._trailCenter=new R}launch({photoId:t,delay:n=0,side:i=1,styleIndex:s}){const r=zr.length,o=Number.isInteger(s)?(s%r+r)%r:this.styleBag.next();this.queued.push({photoId:t,delay:Math.max(0,n),side:i>=0?1:-1,styleIndex:o})}_targetFor(t){const n=this.getTarget(t);return n?(this._target.copy(n),this._target):null}_spawn(t){const n=this._targetFor(t.photoId);if(!n){this.onImpact(t.photoId);return}const i=zr[t.styleIndex]||zr[0],s=t.side,r=new R(n.x+s*(i.start.distance+Math.random()*i.start.distanceSpread),n.y+i.start.height+Math.random()*i.start.heightSpread,n.z+i.start.depth+Math.random()*i.start.depthSpread),o=i.heads.map(h=>{const u=(h.texture||i.headTexture)==="star",d=new ti({map:u?this.starTexture:this.glowTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),f=new _i(d);return f.scale.setScalar(h.size),f.renderOrder=20,f.position.copy(r),this.group.add(f),{sprite:f,material:d,offset:h.offset||0,scale:h.size}}),a=i.trails.map(h=>{const u=h.length+Math.random()*i.trailLengthSpread,d=Math.max(.02,h.width+Math.random()*i.trailWidthSpread),f=new vi({map:this.streakTexture,color:h.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,side:Nn}),g=new ce(this.streakGeometry,f);return g.renderOrder=19,this.group.add(g),{mesh:g,material:f,offset:h.offset||0,length:u,width:d,opacity:h.opacity}});let l=null;if(i.ring){const h=new ti({map:this.ringTexture,color:i.ring.color,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),u=new _i(h);u.scale.setScalar(i.ring.scale),u.renderOrder=18,u.position.copy(r),this.group.add(u),l={sprite:u,material:h,spec:i.ring}}const c=[];if(i.sparks)for(let h=0;h<i.sparks.count;h+=1){const u=new ti({map:this.glowTexture,color:fm(i.sparks.colors),transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),d=new _i(u),f=vh(i.sparks.sizeMin,i.sparks.sizeMax,Math.random());d.scale.setScalar(f),d.renderOrder=18,d.position.copy(r),this.group.add(d),c.push({sprite:d,material:u,size:f,phase:Math.random()*Math.PI*2,lateral:(Math.random()*2-1)*i.sparks.lateral,back:vh(i.sparks.backMin,i.sparks.backMax,Math.random())})}this.meteors.push({photoId:t.photoId,style:i,styleId:i.id,side:s,start:r,base:r.clone(),heads:o,trails:a,ring:l,sparks:c,age:0,duration:Math.max(.4,i.duration.base+Math.random()*i.duration.spread),lift:i.path.lift+Math.random()*i.path.liftSpread,sway:i.path.sway+Math.random()*i.path.swaySpread,wiggle:i.path.wiggle+Math.random()*i.path.wiggleSpread,waves:i.path.waves||1,heading:new R(n.x-r.x,n.y-r.y,n.z-r.z)})}_alignTrails(t,n,i,s){const r=this._right.copy(i);if(r.lengthSq()<1e-8&&r.copy(t.heading),r.lengthSq()<1e-8)return;r.normalize();const o=this._toCamera.copy(this.camera.position).sub(n);o.lengthSq()<1e-8&&o.set(0,0,1),o.normalize();const a=this._up.crossVectors(o,r);a.lengthSq()<1e-8&&a.set(0,1,0),a.normalize();const l=this._normal.crossVectors(r,a).normalize();this._basis.makeBasis(r,a,l),this._flightDir.copy(r),this._flightUp.copy(a);for(const c of t.trails)this._trailCenter.copy(n).addScaledVector(a,c.offset*s).addScaledVector(r,-c.length*.43),c.mesh.position.copy(this._trailCenter),c.mesh.quaternion.setFromRotationMatrix(this._basis),c.mesh.scale.set(c.length,c.width,1)}_burst(t,n){const i=n.flash,s=n.burst,r=new ti({map:this.glowTexture,color:i.color,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),o=new _i(r);o.position.copy(t),o.scale.setScalar(i.scale),o.renderOrder=22,this.group.add(o);const a=s.count,l=new Float32Array(a*3),c=new Float32Array(a*3),h=[];for(let g=0;g<a;g+=1){l[g*3]=t.x+(Math.random()-.5)*s.spread,l[g*3+1]=t.y+(Math.random()-.5)*s.spread,l[g*3+2]=t.z+(Math.random()-.5)*s.spread;const _=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),p=vh(s.speedMin,s.speedMax,Math.random());h.push(new R(Math.sin(m)*Math.cos(_)*p,Math.cos(m)*p*.9+s.upBias,Math.sin(m)*Math.sin(_)*p));const M=new Ht(fm(s.colors));c[g*3]=M.r,c[g*3+1]=M.g,c[g*3+2]=M.b}const u=new Le;u.setAttribute("position",new _e(l,3)),u.setAttribute("color",new _e(c,3));const d=new ag({size:s.size,map:this.glowTexture,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,depthTest:!0,blending:Ae,sizeAttenuation:!0,fog:!1}),f=new Kn(u,d);f.renderOrder=21,f.frustumCulled=!1,this.group.add(f),this.bursts.push({flash:o,flashAge:0,flashLife:i.life,flashScale:i.scale,points:f,velocities:h,age:0,life:s.life+Math.random()*s.lifeSpread,gravity:s.gravity})}_disposeMeteor(t){for(const n of t.heads)n.sprite.removeFromParent(),n.material.dispose();for(const n of t.trails)n.mesh.removeFromParent(),n.material.dispose();t.ring&&(t.ring.sprite.removeFromParent(),t.ring.material.dispose());for(const n of t.sparks)n.sprite.removeFromParent(),n.material.dispose()}_disposeBurst(t){t.flash.removeFromParent(),t.points.removeFromParent(),t.flash.material.dispose(),t.points.geometry&&t.points.geometry.dispose(),t.points.material.dispose()}update(t){for(let n=this.queued.length-1;n>=0;n-=1){const i=this.queued[n];i.delay-=t,i.delay<=0&&(this.queued.splice(n,1),this._spawn(i))}for(let n=this.meteors.length-1;n>=0;n-=1){const i=this.meteors[n];i.age+=t;const s=gn(i.age/i.duration,0,1),r=i.style,o=this._targetFor(i.photoId);if(!o){this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1);continue}const a=1-Math.pow(1-s,2.15);this._previous.copy(i.base),this._head.lerpVectors(i.start,o,a);const l=Math.sin(Math.PI*s),c=l*Math.sin(Math.PI*s*i.waves)*i.wiggle;this._head.y+=l*i.lift+c*.18,this._head.x+=l*i.sway*i.side+c*.55*i.side,i.base.copy(this._head),s>.04?(this._direction.copy(this._head).sub(this._previous),this._direction.lengthSq()<1e-7&&this._direction.copy(i.heading)):this._direction.copy(i.heading);const h=Math.pow(1-s,.85);this._alignTrails(i,this._head,this._direction,h);for(const g of i.heads)g.sprite.position.copy(this._head).addScaledVector(this._flightUp,g.offset*h);if(i.ring&&(i.ring.sprite.position.copy(this._head),i.ring.material.rotation+=i.ring.spec.spin*t),i.sparks.length>0)for(const g of i.sparks)g.sprite.position.copy(this._head).addScaledVector(this._flightDir,-g.back*h).addScaledVector(this._flightUp,g.lateral*h);const u=s>.94?1-(s-.94)/.06:1,f=gn(s/.14,0,1)*u;for(const g of i.heads)g.material.opacity=f*r.headOpacity,g.sprite.scale.setScalar(g.scale*(.8+(1-a)*.35));for(const g of i.trails)g.material.opacity=f*g.opacity;i.ring&&(i.ring.material.opacity=f*i.ring.spec.opacity,i.ring.sprite.scale.setScalar(i.ring.spec.scale*(.94+.08*Math.sin(i.age*5.2))));for(const g of i.sparks){const _=.62+.38*Math.sin(i.age*12+g.phase);g.material.opacity=f*r.sparks.opacity*_,g.sprite.scale.setScalar(g.size*(.8+.25*_))}s>=1&&(this._burst(o,r),this.onImpact(i.photoId),this._disposeMeteor(i),this.meteors.splice(n,1))}for(let n=this.bursts.length-1;n>=0;n-=1){const i=this.bursts[n];i.age+=t,i.flashAge+=t;const s=i.points.geometry.attributes.position,r=s.array;for(let l=0;l<i.velocities.length;l+=1){const c=i.velocities[l];c.y-=i.gravity*t,r[l*3]+=c.x*t,r[l*3+1]+=c.y*t,r[l*3+2]+=c.z*t}s.needsUpdate=!0;const o=gn(i.age/i.life,0,1);i.points.material.opacity=.95*Math.pow(1-o,1.5);const a=gn(i.flashAge/i.flashLife,0,1);i.flash.scale.setScalar(i.flashScale*(1+4.8*(1-Math.pow(1-a,2)))),i.flash.material.opacity=.95*Math.pow(1-a,1.8),o>=1&&a>=1&&(this._disposeBurst(i),this.bursts.splice(n,1))}}}const iE=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,sE=`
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
    float cloud = fbm(vec2(uv.x * 4.4 + uTime * 0.0015, uv.y * 6.0 + uv.x * 2.2));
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
`,dm=`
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
`,rE=`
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
`,oE=`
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
`,aE=`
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
`,lE=`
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
`,cE=`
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
`,hE=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * uOpacity * (0.65 + 0.35 * vAlpha);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), alpha);
  }
`,uE=`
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
`,fE=`
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = pow(smoothstep(1.0, 0.0, d), 2.4) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42), alpha);
  }
`;function xh(e,t,{radiusMin:n,radiusMax:i,milkyWay:s=!1,bright:r=!1}={}){const o=new Float32Array(e*3),a=new Float32Array(e*3),l=new Float32Array(e),c=new Float32Array(e),h=[[.78,.87,1],[1,.97,.9],[1,.86,.68],[.72,.82,1],[1,.78,.86],[.66,.95,.94]],u=new R(.52,.62,.58).normalize(),d=new R(1,0,0).projectOnPlane(u).normalize(),f=new R().crossVectors(u,d).normalize();for(let _=0;_<e;_+=1){let m,p,M;if(s){const C=t()*Yt,D=(t()+t()+t()-1.5)*.16,E=new R().addScaledVector(d,Math.cos(C)).addScaledVector(f,Math.sin(C)).addScaledVector(u,D).normalize();E.y<.03&&(E.y=Math.abs(E.y)+.03),E.normalize(),m=E.x,p=E.y,M=E.z}else{const C=t()*Yt,D=t()*1.05-.05,E=Math.asin(Math.max(-1,Math.min(1,D))),S=Math.cos(E);m=Math.cos(C)*S,p=Math.sin(E),M=Math.sin(C)*S}const y=n+t()*(i-n);o[_*3]=m*y,o[_*3+1]=p*y,o[_*3+2]=M*y;const v=h[Math.floor(t()*h.length)],A=t();a[_*3]=v[0]*(.8+A*.2),a[_*3+1]=v[1],a[_*3+2]=v[2];const T=t();r?l[_]=5.5+t()*6.5:s?l[_]=.7+T*1.1:l[_]=.8+Math.pow(T,2.8)*2.4,c[_]=t()}const g=new Le;return g.setAttribute("position",new _e(o,3)),g.setAttribute("color",new _e(a,3)),g.setAttribute("aSize",new _e(l,1)),g.setAttribute("aPhase",new _e(c,1)),g}function fl(e,t,n){const i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e),o=new Float32Array(e),a=[[.8,.88,1],[1,.96,.86],[1,.84,.62],[.68,.82,1],[.95,.75,.88],[.66,.95,.9],[.82,.72,1]];for(let c=0;c<e;c+=1){let h,u,d,f;if(n==="ground")h=(t()*2-1)*13,d=-8+t()*19,u=.055+t()*.08,f=.5+Math.pow(t(),2.2)*1.2;else if(n==="swirl-a"){const m=t()*Yt,p=4.8+t()*4.8;h=Math.cos(m)*p,d=Math.sin(m)*p,u=5.7+(t()*2-1)*1+Math.sin(m*3+.8)*.5,f=.45+Math.pow(t(),2)*1.25}else if(n==="swirl-b"){const m=t()*Yt,p=5.4+t()*5.2;h=Math.cos(m)*p,d=Math.sin(m)*p*1.05,u=7+(t()*2-1)*1.2+Math.sin(m*2+2.1)*.65,f=.4+Math.pow(t(),2.2)*1.15}else h=(t()*2-1)*13,u=.8+t()*11.8,d=-11+t()*20,f=.55+Math.pow(t(),2.4)*1.6;i[c*3]=h,i[c*3+1]=u,i[c*3+2]=d;const g=a[Math.floor(t()*a.length)],_=n==="ground"?.86:1;s[c*3]=g[0]*_,s[c*3+1]=g[1]*_,s[c*3+2]=g[2]*_,r[c]=f,o[c]=t()}const l=new Le;return l.setAttribute("position",new _e(i,3)),l.setAttribute("color",new _e(s,3)),l.setAttribute("aSize",new _e(r,1)),l.setAttribute("aPhase",new _e(o,1)),l}function pm(e,t,n=0){const i=new Bn(70,14,96,12),s=new Be({vertexShader:aE,fragmentShader:lE,uniforms:{uTime:{value:0},uSeed:{value:e},uOpacity:{value:t}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,side:Nn,fog:!1}),r=new ce(i,s);return r.renderOrder=-700+n,r.frustumCulled=!1,r}function dE(e){const t=new vi({map:e,color:16777215,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1,toneMapped:!0}),n=new Bn(11,.62),i=new ce(n,t);return i.renderOrder=-650,i.frustumCulled=!1,i}function pE(e){const t=new hn;t.name="environment",e.add(t);const n=Ql(1592639710),i=new xo(120,48,32),s=new Be({vertexShader:iE,fragmentShader:sE,uniforms:{uTime:{value:0},uTop:{value:new Ht("#02040f")},uMid:{value:new Ht("#07142c")},uHorizon:{value:new Ht("#1d2f4c")},uGlow:{value:new Ht("#594878")}},side:_n,depthWrite:!1,fog:!1}),r=new ce(i,s);r.renderOrder=-1e3,r.frustumCulled=!1,t.add(r);const o=new Be({vertexShader:dm,fragmentShader:rE,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),a=new Be({vertexShader:dm,fragmentShader:oE,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),l=xh(3600,n,{radiusMin:62,radiusMax:82}),c=new Kn(l,o);c.renderOrder=-900,c.frustumCulled=!1,t.add(c);const h=xh(2200,n,{radiusMin:66,radiusMax:84,milkyWay:!0}),u=new Kn(h,o);u.renderOrder=-895,u.frustumCulled=!1,t.add(u);const d=xh(64,n,{radiusMin:60,radiusMax:78,bright:!0}),f=new Kn(d,a);f.renderOrder=-890,f.frustumCulled=!1,t.add(f);const g=new Kn(fl(780,n,"near"),o);g.renderOrder=-880,g.frustumCulled=!1,t.add(g);const _=new Kn(fl(560,n,"ground"),o);_.renderOrder=25,_.frustumCulled=!1,t.add(_);const m=new hn;m.name="galaxy-swirl";const p=new Kn(fl(420,n,"swirl-a"),o);p.rotation.set(.36,0,.14),p.frustumCulled=!1;const M=new Kn(fl(380,n,"swirl-b"),o);M.rotation.set(-.26,.4,-.18),M.frustumCulled=!1,m.add(p,M),t.add(m);const y=mb(512),v=new ti({map:y,color:16777215,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),A=new _i(v);A.position.set(.5,6.3,-19),A.scale.set(30,21,1),A.renderOrder=-985,t.add(A);const T=pm(1.7,.13,0);T.position.set(-5,18,-52),t.add(T);const C=pm(4.2,.075,6);C.position.set(11,22,-66),C.scale.set(1.25,1.2,1),C.rotation.z=-.06,t.add(C);const D=tc(256),E=new ti({map:D,color:"#9ebfff",transparent:!0,opacity:.27,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),S=new _i(E);S.position.set(10.1,14,-54.6),S.scale.setScalar(18.5),S.renderOrder=-950,t.add(S);const I=fb(768),z=new ti({map:I,color:16777215,transparent:!0,opacity:1,depthWrite:!1,depthTest:!0,blending:ys,fog:!1,toneMapped:!0}),X=new _i(z);X.position.set(10.1,14,-54.5),X.scale.setScalar(7.8),X.renderOrder=-640,t.add(X);const Q=_b(512,128),B=new vi({map:Q,color:"#b4c8e9",transparent:!0,opacity:.19,depthWrite:!1,depthTest:!0,fog:!1,blending:ys}),H=B.clone();H.color.set("#a8c0e6"),H.opacity=.13;const q=new ce(new Bn(96,10),B);q.position.set(0,2.1,-35),q.renderOrder=-812,t.add(q);const V=new ce(new Bn(64,5.6),H);V.position.set(0,1,-24),V.renderOrder=-806,t.add(V);const st=Rg(),at=[0,1].map(rt=>{const St=dE(st);return St.visible=!1,t.add(St),{mesh:St,startAt:2.5+rt*6+n()*3,duration:1+n()*.45,nextDelay:6+n()*7,active:!1,origin:new R,direction:new R}}),ct=db(),vt=1500,Tt=new Float32Array(vt*3),qt=new Float32Array(vt),jt=new Float32Array(vt),K=new Float32Array(vt);for(let rt=0;rt<vt;rt+=1)Tt[rt*3]=(n()*2-1)*20,Tt[rt*3+1]=n()*19,Tt[rt*3+2]=-14+n()*25,qt[rt]=.024+Math.pow(n(),1.7)*.055,jt[rt]=.6+n()*1.25,K[rt]=n();const Z=new Le;Z.setAttribute("position",new _e(Tt,3)),Z.setAttribute("aSize",new _e(qt,1)),Z.setAttribute("aSpeed",new _e(jt,1)),Z.setAttribute("aPhase",new _e(K,1));const gt=new Be({vertexShader:cE,fragmentShader:hE,uniforms:{uTime:{value:0},uViewScale:{value:1200},uOpacity:{value:.88},uMap:{value:ct}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),At=new Kn(Z,gt);At.renderOrder=30,At.frustumCulled=!1,t.add(At);const wt=170,Jt=new Float32Array(wt*3),he=new Float32Array(wt),P=new Float32Array(wt),et=new Float32Array(wt);for(let rt=0;rt<wt;rt+=1){const St=n()*Yt,xt=.8+n()*4.6;Jt[rt*3]=Math.cos(St)*xt,Jt[rt*3+1]=n()*8.5,Jt[rt*3+2]=Math.sin(St)*xt,he[rt]=.025+n()*.045,P[rt]=.07+n()*.2,et[rt]=n()}const $=new Le;$.setAttribute("position",new _e(Jt,3)),$.setAttribute("aSize",new _e(he,1)),$.setAttribute("aSpeed",new _e(P,1)),$.setAttribute("aPhase",new _e(et,1));const tt=new Be({vertexShader:uE,fragmentShader:fE,uniforms:{uTime:{value:0},uViewScale:{value:1200}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ae,fog:!1}),J=new Kn($,tt);J.renderOrder=20,J.frustumCulled=!1,t.add(J);function mt(rt,St){s.uniforms.uTime.value=St,o.uniforms.uTime.value=St,a.uniforms.uTime.value=St,T.material.uniforms.uTime.value=St,C.material.uniforms.uTime.value=St,gt.uniforms.uTime.value=St,tt.uniforms.uTime.value=St,T.position.x=-5+Math.sin(St*.035)*2.2,C.position.x=11+Math.sin(St*.027+1.8)*2.4,m.rotation.y=St*.022,v.opacity=.35+Math.sin(St*.21)*.035,q.position.x=Math.sin(St*.021)*1.8,V.position.x=Math.sin(St*.028+1.4)*1.3,B.opacity=.19+Math.sin(St*.13)*.018,H.opacity=.13+Math.sin(St*.17+1.1)*.014;for(const xt of at){if(!xt.active){if(St>=xt.startAt){xt.active=!0,xt.startedAt=St,xt.mesh.visible=!0;const it=n()>.3,j=it?-15-n()*5:17+n()*5,Lt=10+n()*9;xt.origin.set(j,Lt,-46-n()*8);const pt=it?1:-1;xt.direction.set(pt,-(.34+n()*.35),0).normalize(),xt.mesh.rotation.z=Math.atan2(xt.direction.y,xt.direction.x)}continue}const x=(St-xt.startedAt)/xt.duration;if(x>=1){xt.active=!1,xt.mesh.visible=!1,xt.startAt=St+xt.nextDelay+n()*6;continue}const k=17+(xt.duration-1)*16;xt.mesh.position.copy(xt.origin).addScaledVector(xt.direction,k*x);const Y=Math.sin(Math.PI*Math.min(1,Math.max(0,x)));xt.mesh.material.opacity=Math.pow(Y,1.2)*.95}}function lt(rt,St,xt){const w=rt/(2*Math.tan(hf.degToRad(St)/2));gt.uniforms.uViewScale.value=w*xt,tt.uniforms.uViewScale.value=w*xt,o.uniforms.uPixelRatio.value=xt,a.uniforms.uPixelRatio.value=xt}return{root:t,update:mt,setViewport:lt,moon:X}}const Pg=4,Lf=6,Lg=10,ea=Lg*Lf;function ba(e,t){const n=new Array(t).fill(0);for(const i of e)Number.isInteger(i.station)&&i.station>=0&&i.station<t&&(n[i.station]+=1);return n}function Ig(e,t){if(e.length>=ea)return null;const n=ba(e,t);let i=-1,s=1/0;for(let r=0;r<t;r+=1)n[r]<Lf&&n[r]<s&&(i=r,s=n[r]);return i!==-1?{station:i,stationCount:t}:t<Lg?{station:t,stationCount:t+1}:null}function mE(e){return!!e&&Number.isFinite(e.angle)&&Number.isFinite(e.y)}function Dg(e,t){if(!Number.isFinite(e)||!Number.isInteger(t)||t<=0)return 0;const n=Yt/t;return(Math.round(e/n)%t+t)%t}function gE(e,t,n){if(mE(e.placement))return{photo:{...e,station:Dg(e.placement.angle,n),placement:{angle:e.placement.angle,y:e.placement.y}},stationCount:n};const i=ba(t,n),s=e.station;if(Number.isInteger(s)&&s>=0&&s<n&&i[s]<Lf)return{photo:{...e,station:s},stationCount:n};const r=Ig(t,n);return r?{photo:{...e,station:r.station},stationCount:r.stationCount}:null}function Ug(e,t){let n=t;for(;n>Pg&&!e.some(s=>s.station===n-1);)n-=1;return n}function Ng(e,t,n){if(e.length===0)return-1;const i=ba(e,t),s=Number.isInteger(n)?n:0;for(let r=0;r<t;r+=1){const o=((s+r)%t+t)%t;if(i[o]>0)return o}return-1}function _E(e,t,n){if(!Number.isFinite(e)||!Array.isArray(t)||t.length===0||!n)return e;const i=1e-5;let s=null;for(const r of t){if(!Number.isFinite(r))continue;const a=((-r-e)%Yt+Yt)%Yt;if(a<=i)continue;const l=n>0?a-Yt:a;(s===null||(n>0?l>s:l<s))&&(s=l)}return s===null?e:e+s}function vE(e,t){if(!Number.isFinite(e)||!Array.isArray(t))return e;let n=e,i=1/0;for(const s of t){if(!Number.isFinite(s))continue;let o=((-s-e)%Yt+Yt)%Yt;o>Math.PI&&(o-=Yt),Math.abs(o)<i&&(i=Math.abs(o),n=e+o)}return n}function xE(e,t,n){const i=[];if(Array.isArray(e))for(const r of e)Number.isFinite(r)&&i.push(r);const s=t instanceof Set?t:new Set(t||[]);if(Number.isInteger(n)&&n>0)for(let r=0;r<n;r+=1)s.has(r)||i.push(r/n*Yt);return i}const yE=.72,ME=4,mm=2.2,SE=.6;function gm(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}class bE{constructor(t,{onStationChange:n,onPhotoClick:i,onPhotoMove:s,onZoomChange:r}={}){this.container=t,this.onStationChange=n||(()=>{}),this.onPhotoClick=i||(()=>{}),this.onPhotoMove=s||(()=>{}),this.onZoomChange=r||(()=>{}),this.stationCount=8,this.stationIndex=0,this.targetRotation=0,this.currentRotation=0,this.targetScale=1,this.currentScale=1,this.panTargetY=0,this.currentPanY=0,this.baseWorldHeight=11.6,this.rotationDirty=!1,this.lastRotationInput=0,this.inputEnabled=!1,this.width=1,this.height=1,this.pixelRatio=1,this.time=0,this.pointers=new Map,this.drag=null,this.pinch=null,this.raycaster=new dx,this.pointerNdc=new ot,this._pickPosition=new R,this._pickNormal=new R,this._pickToCamera=new R,this._pickProjected=new R,this._pickQuaternion=new vo,this.renderer=new KS({antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor("#030613",1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=D0,this.renderer.toneMapping=tf,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=mn,this.renderer.domElement.id="scene-canvas",this.renderer.domElement.setAttribute("aria-label","星夜圣诞树三维场景"),this.renderer.domElement.setAttribute("role","img"),this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new gv,this.scene.fog=new df("#030816",.012),this.camera=new Un(40,1,.1,300),this.cameraTarget=new R(0,4.55,0),this.baseCameraPosition=new R(0,5.35,15),this.baseCameraTargetY=4.55,this.camera.position.copy(this.baseCameraPosition),this.camera.lookAt(this.cameraTarget),this.hemisphereLight=new ax("#93b9ff","#1a1630",.5),this.scene.add(this.hemisphereLight);const o=new hx("#b9d1ff",1.32);o.position.set(-8,17,11),o.target.position.set(0,3.2,0),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-9,o.shadow.camera.right=9,o.shadow.camera.top=11,o.shadow.camera.bottom=-4,o.shadow.camera.near=1,o.shadow.camera.far=45,o.shadow.bias=-5e-4,o.shadow.normalBias=.025,this.scene.add(o),this.scene.add(o.target),this.environment=pE(this.scene);const a=gb(1024,512),l=new Tu(this.renderer);this.scene.environment=l.fromEquirectangular(a).texture,this.scene.environmentIntensity=.72,l.dispose(),a.dispose();const c=pb(512);c.wrapS=oa,c.wrapT=oa,c.repeat.set(9,9),c.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());const h=new Es({color:"#eef4ff",map:c,roughness:.9,metalness:0}),u=new ce(new mf(95,72),h);u.rotation.x=-Math.PI/2,u.position.y=0,u.receiveShadow=!0,this.scene.add(u);const d=new Es({color:"#9fb4d6",roughness:.95,metalness:0}),f=new xo(1,24,14),g=[{position:[-5.2,-.02,.4],scale:[1.9,.26,1],rotation:.3},{position:[5.3,-.02,-.2],scale:[1.7,.22,1.05],rotation:-.2},{position:[-4.5,-.02,3.14],scale:[1.05,.16,.7],rotation:.6},{position:[4.4,-.02,2.9],scale:[1.15,.18,.68],rotation:-.4},{position:[.3,-.02,-3.7],scale:[2.4,.32,1],rotation:.1}];for(const A of g){const T=new ce(f,d);T.position.set(...A.position),T.scale.set(...A.scale),T.rotation.y=A.rotation,T.receiveShadow=!0,T.castShadow=!1,this.scene.add(T)}const _=new vi({map:cm(512),color:"#ffd29a",transparent:!0,opacity:.15,blending:Ae,depthWrite:!1,depthTest:!0,fog:!1}),m=new ce(new Bn(18,18),_);m.rotation.x=-Math.PI/2,m.position.y=.025,m.renderOrder=1,this.scene.add(m);const p=new vi({map:cm(512),color:"#97b9ff",transparent:!0,opacity:.085,blending:Ae,depthWrite:!1,depthTest:!0,fog:!1}),M=new ce(new Bn(17,12),p);M.rotation.x=-Math.PI/2,M.position.set(4.4,.027,-.6),M.renderOrder=1,this.scene.add(M),this.tree=new Cb,this.scene.add(this.tree.root),this.ornaments=new Xb({parent:this.tree.rotationGroup,renderer:this.renderer}),this.meteorFX=new nE({scene:this.scene,camera:this.camera,getTarget:A=>this.getPhotoStarWorldPosition(A),onImpact:A=>this.ornaments.release(A)}),this.placementSurface=this._buildPlacementSurface();const y=new ni(1,1,{type:Ni,samples:4});this.composer=new nb(this.renderer,y),this.composer.addPass(new ib(this.scene,this.camera)),this.bloomPass=new io(new ot(1,1),.5,.64,.82),this.composer.addPass(this.bloomPass),this.composer.addPass(new rb),this._onPointerDown=this.handlePointerDown.bind(this),this._onPointerMove=this.handlePointerMove.bind(this),this._onPointerUp=this.handlePointerUp.bind(this),this._onPointerCancel=this.handlePointerCancel.bind(this),this._onWheel=this.handleWheel.bind(this),this._onResize=this.resize.bind(this);const v=this.renderer.domElement;v.addEventListener("pointerdown",this._onPointerDown),v.addEventListener("pointermove",this._onPointerMove),v.addEventListener("pointerup",this._onPointerUp),v.addEventListener("pointercancel",this._onPointerCancel),v.addEventListener("contextmenu",A=>A.preventDefault()),v.addEventListener("wheel",this._onWheel,{passive:!1}),window.addEventListener("resize",this._onResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.resize(),this._syncStation(!0)}applyPhotos(t,n){this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex),this._syncStation(!0)}movePhotoCard(t){this.ornaments.setCardPlacement(t,this.stationCount)}syncPhotoCards(t,n){this.stationCount=Math.max(1,n),this.ornaments.setPhotos(t,this.stationCount),this.ornaments.setActiveStation(this.stationIndex)}getStationIndex(){const t=Yt/this.stationCount;return Zs(Math.round(-this.targetRotation/t),this.stationCount)}_syncStation(t=!1){const n=this.getStationIndex();(t||n!==this.stationIndex)&&(this.stationIndex=n,this.ornaments.setActiveStation(n),this.onStationChange(n,this.stationCount))}goToStation(t,{immediate:n=!1}={}){const i=Zs(Math.round(t),this.stationCount),s=Yt/this.stationCount,r=-i*s,o=r+Yt*Math.round((this.currentRotation-r)/Yt);this.targetRotation=o,n&&(this.currentRotation=o),this.rotationDirty=!1,this._syncStation(!0)}stepStation(t){this.goToStation(this.getStationIndex()+t)}getPhotoAngles(){const t=[];for(const n of this.ornaments.cards.values()){if(n.hold||n.targetReveal<=.5)continue;const i=n.target?.angle;Number.isFinite(i)&&t.push(i)}return t}getRotationStops(){const t=new Set;for(const n of this.ornaments.cards.values())Number.isInteger(n.station)&&t.add(n.station);return xE(this.getPhotoAngles(),t,this.stationCount)}_photoAtRotation(t){let n=null,i=1e-5;for(const s of this.ornaments.cards.values()){if(s.hold||s.targetReveal<=.5)continue;const r=s.target?.angle;if(!Number.isFinite(r))continue;let o=((-r-t)%Yt+Yt)%Yt;o>Math.PI&&(o-=Yt),Math.abs(o)<i&&(i=Math.abs(o),n=s)}return n}_activatePhotoAtRotation(t){const n=this._photoAtRotation(t);if(!n){this._syncStation(!0);return}this.stationIndex=n.station,this.ornaments.setActiveStation(n.station),this.onStationChange(n.station,this.stationCount)}stepPhoto(t){const n=this.getRotationStops();if(n.length===0)return!1;const i=_E(this.targetRotation,n,t);return!Number.isFinite(i)||Math.abs(i-this.targetRotation)<1e-7?!1:(this.targetRotation=i,this.rotationDirty=!1,this.lastRotationInput=performance.now(),this._activatePhotoAtRotation(i),!0)}snapToNearestStop(){const t=this.getRotationStops();if(t.length===0){this.goToStation(this.getStationIndex());return}this.targetRotation=vE(this.targetRotation,t),this.rotationDirty=!1,this._activatePhotoAtRotation(this.targetRotation)}rotateBy(t){!Number.isFinite(t)||t===0||(this.targetRotation+=t,this.rotationDirty=!1,this._syncStation())}getPhotoStarWorldPosition(t){const n=this.ornaments.getCardForPhoto(t);return n?(this._photoTarget||(this._photoTarget=new R),n.mesh.getWorldPosition(this._photoTarget),this._photoTarget):null}_buildPlacementSurface(){const t=xi.worldSize/2+.24,n=[];for(let o=1.55;o<=7.401;o+=.1){const a=Math.max(.16,Ui(o)+t);n.push(new ot(a,o))}const i=new yf(n,72),s=new vi({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,colorWrite:!1,side:Nn}),r=new ce(i,s);return r.name="photo-placement-surface",r.position.y=this.tree.root.position.y,r.renderOrder=-1,this.scene.add(r),r}placementAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const s=this.raycaster.intersectObject(this.placementSurface,!1);if(s.length===0)return null;const r=s[0].point,o=this.tree.root;let a=Math.atan2(r.x-o.position.x,r.z-o.position.z)-this.currentRotation;a=Zs(a,Yt);const l=r.y-o.position.y;return{angle:a,y:l}}pickCenteredPhoto({currentId:t=null,hysteresis:n=.75,facingMin:i=.3}={}){const s=[];for(const o of this.ornaments.cards.values())o.hold||!o.group.visible||o.reveal<.35||(o.mesh.updateWorldMatrix(!0,!1),o.mesh.getWorldPosition(this._pickPosition),o.mesh.getWorldQuaternion(this._pickQuaternion),this._pickNormal.set(0,0,1).applyQuaternion(this._pickQuaternion),this._pickToCamera.copy(this.camera.position).sub(this._pickPosition).normalize(),!(this._pickNormal.dot(this._pickToCamera)<i)&&(this._pickProjected.copy(this._pickPosition).project(this.camera),!(this._pickProjected.z<-1||this._pickProjected.z>1)&&(Math.abs(this._pickProjected.x)>.92||Math.abs(this._pickProjected.y)>.9||s.push({id:o.photoId,distanceSq:this._pickProjected.x**2+this._pickProjected.y**2}))));if(s.length===0)return null;s.sort((o,a)=>o.distanceSq-a.distanceSq);const r=s[0];if(t&&r.id!==t){const o=s.find(a=>a.id===t);if(o&&r.distanceSq>o.distanceSq*n)return t}return r.id}setSelectedPhoto(t){this.ornaments.setSelectedPhoto(t)}launchPhotoMeteors(t,{startDelay:n=.25,stagger:i=.22}={}){if(typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const s=[...new Set(t)].filter(r=>this.ornaments.getCardForPhoto(r));s.forEach(r=>this.ornaments.hold(r)),s.forEach((r,o)=>{this.meteorFX.launch({photoId:r,delay:n+o*i,side:o%2===0?1:-1})})}setScaleTarget(t){const n=gn(t,yE,ME);Math.abs(n-this.targetScale)<5e-4||(this.targetScale=n,this.onZoomChange(this.targetScale))}zoomBy(t){!Number.isFinite(t)||t<=0||this.setScaleTarget(this.targetScale*t)}resetZoom(){this.setScaleTarget(1),this.panTargetY=0}_visibleWorldHeight(){return this.baseWorldHeight/Math.max(.5,this.currentScale)}panByWorld(t){Number.isFinite(t)&&(this.panTargetY=gn(this.panTargetY+t,-mm,mm))}panByNormalized(t,n=SE){Number.isFinite(t)&&this.panByWorld(t*this._visibleWorldHeight()*n)}panByPixels(t){!Number.isFinite(t)||this.height<=0||this.panByWorld(t/this.height*this._visibleWorldHeight())}_applyZoomCamera(){const t=Math.max(.01,this.currentScale),n=this.cameraTarget,i=this.baseCameraPosition;this.camera.position.set(n.x+(i.x-n.x)/t,n.y+(i.y-n.y)/t,n.z+(i.z-n.z)/t),this.camera.lookAt(n)}_activePhotoFocusY(){let t=1/0,n=-1/0;for(const i of this.ornaments.cards.values()){if(i.station!==this.stationIndex)continue;const s=i.target?.y??i.current.y;s<t&&(t=s),s>n&&(n=s)}return Number.isFinite(t)?(t+n)/2:this.baseCameraTargetY}setInputEnabled(t){this.inputEnabled=!!t,this.inputEnabled||(this.pointers.clear(),this.drag=null,this.pinch=null),this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"}pickPhotoAt(t,n){const i=this.renderer.domElement.getBoundingClientRect();if(i.width===0||i.height===0)return null;this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((n-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const s=this.ornaments.getInteractiveMeshes();if(s.length===0)return null;const r=this.raycaster.intersectObjects(s,!1);return r.length>0?r[0].object.userData.photoId:null}handlePointerDown(t){if(this.inputEnabled&&!(t.pointerType==="mouse"&&t.button!==0)){if(this.renderer.domElement.setPointerCapture?.(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===1){const n=this.pickPhotoAt(t.clientX,t.clientY);this.drag={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,distance:0,rotated:!1,axis:null,photoId:n,photoMoved:!1,photoPlacement:null},this.pinch=null,this.renderer.domElement.style.cursor="grabbing"}else if(this.pointers.size===2){this._finishPhotoDrag(this.drag),this.drag=null;const[n,i]=[...this.pointers.values()];this.pinch={startDistance:gm(n,i),startScale:this.targetScale}}else this.drag=null,this.pinch=null;t.preventDefault()}}handlePointerMove(t){const n=this.pointers.get(t.pointerId);if(!n){if(!this.inputEnabled)return;if(t.pointerType==="mouse"){const i=this.pickPhotoAt(t.clientX,t.clientY);this.renderer.domElement.style.cursor=i?"pointer":"grab"}return}if(n.x=t.clientX,n.y=t.clientY,this.pointers.size===2&&this.pinch){const[i,s]=[...this.pointers.values()],r=gm(i,s);this.pinch.startDistance>0&&this.setScaleTarget(this.pinch.startScale*(r/this.pinch.startDistance));return}if(this.pointers.size===1&&this.drag&&this.drag.pointerId===t.pointerId){const i=t.clientX-this.drag.lastX,s=t.clientY-this.drag.lastY;this.drag.lastX=t.clientX,this.drag.lastY=t.clientY;const r=t.clientX-this.drag.startX,o=t.clientY-this.drag.startY;if(this.drag.distance=Math.hypot(r,o),this.drag.photoId){if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis="photo",this.drag.rotated=!0,this.drag.photoMoved=!0}const a=this.placementAt(t.clientX,t.clientY);a&&(this.drag.photoPlacement=a,this.onPhotoMove(this.drag.photoId,a,!1));return}if(this.drag.axis===null){if(this.drag.distance<=6)return;this.drag.axis=Math.abs(r)>=Math.abs(o)?"rotate":"pan",this.drag.rotated=!0}this.drag.axis==="rotate"?this.rotateBy(i*.0068):this.panByPixels(s)}}_finishPhotoDrag(t){t&&t.photoId&&t.photoMoved&&t.photoPlacement&&this.onPhotoMove(t.photoId,t.photoPlacement,!0)}handlePointerUp(t){if(!this.pointers.has(t.pointerId))return;const n=this.drag;if(this.pointers.delete(t.pointerId),this.renderer.domElement.releasePointerCapture?.(t.pointerId),this.pointers.size===0){this._finishPhotoDrag(n),this.drag=null,this.pinch=null;const i=this.renderer.domElement;if(n&&n.pointerId===t.pointerId&&!n.rotated&&n.distance<6&&this.inputEnabled){const s=this.pickPhotoAt(t.clientX,t.clientY);s&&this.onPhotoClick(s)}i.style.cursor=this.inputEnabled?"grab":"default"}else this.drag=null,this.pinch=null}handlePointerCancel(t){this.pointers.has(t.pointerId)&&(this._finishPhotoDrag(this.drag),this.pointers.delete(t.pointerId),this.drag=null,this.pinch=null,this.pointers.size===0&&(this.renderer.domElement.style.cursor=this.inputEnabled?"grab":"default"))}handleWheel(t){this.inputEnabled&&(t.preventDefault(),this.zoomBy(Math.exp(-t.deltaY*9e-4)))}update(t,n,i){const s=gn(t,0,.05);this.time=n,this.currentRotation=Ag(this.currentRotation,this.targetRotation,28,s),this.tree.rotationGroup.rotation.y=this.currentRotation,this.currentScale=di(this.currentScale,this.targetScale,14,s),this.currentPanY=di(this.currentPanY,this.panTargetY,12,s),this.cameraTarget.set(0,this.baseCameraTargetY+this.currentPanY,0),this._applyZoomCamera(),this.tree.update(s,n,this.camera),this.ornaments.update(s,n),this.meteorFX.update(s),this.environment.update(s,n)}render(){this.composer.render()}resize(){const t=Math.max(1,this.container.clientWidth||window.innerWidth),n=Math.max(1,this.container.clientHeight||window.innerHeight);if(t===this.width&&n===this.height&&this.pixelRatio===Math.min(window.devicePixelRatio||1,2))return;this.width=t,this.height=n,this.pixelRatio=Math.min(window.devicePixelRatio||1,2);const i=t/n,s=i<.9?46:40,r=Math.tan(hf.degToRad(s)/2),o=i<.9?11.8:11.6,a=i<.9?9.2:9.8,l=o/(2*r),c=a/(2*r*Math.max(.3,i)),h=Math.max(l,c);this.baseWorldHeight=2*h*r,this.camera.fov=s,this.camera.aspect=i,this.baseCameraPosition.set(0,i<.9?5.9:5.35,h),this.baseCameraTargetY=i<.9?4.6:4.55,this.cameraTarget.set(0,this.baseCameraTargetY,0),this._applyZoomCamera(),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(t,n,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(t,n),this.environment.setViewport(n,s,this.pixelRatio),this.tree.setViewport(n,s,this.pixelRatio)}}var ir=typeof self<"u"?self:{};function Vs(){throw Error("Invalid UTF8")}function _m(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let dl,yh;const EE=typeof TextDecoder<"u";let wE;const TE=typeof TextEncoder<"u";function Fg(e){if(TE)e=(wE||(wE=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var If,Ol;t:{for(var vm=["CLOSURE_FLAGS"],Mh=ir,Sh=0;Sh<vm.length;Sh++)if((Mh=Mh[vm[Sh]])==null){Ol=null;break t}Ol=Mh}var va,xm=Ol&&Ol[610401301];If=xm!=null&&xm;const ym=ir.navigator;function Ru(e){return!!If&&!!va&&va.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Zn(e){var t;return(t=ir.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function vs(){return!!If&&!!va&&va.brands.length>0}function bh(){return vs()?Ru("Chromium"):(Zn("Chrome")||Zn("CriOS"))&&!(!vs()&&Zn("Edge"))||Zn("Silk")}function Df(e){return Df[" "](e),e}va=ym&&ym.userAgentData||null,Df[" "]=function(){};var AE=!vs()&&(Zn("Trident")||Zn("MSIE"));!Zn("Android")||bh(),bh(),Zn("Safari")&&(bh()||!vs()&&Zn("Coast")||!vs()&&Zn("Opera")||!vs()&&Zn("Edge")||(vs()?Ru("Microsoft Edge"):Zn("Edg/"))||vs()&&Ru("Opera"));var Og={},$o=null;function CE(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=$o[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Bg();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Bg(){if(!$o){$o={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));Og[n]=i;for(let s=0;s<i.length;s++){const r=i[s];$o[r]===void 0&&($o[r]=s)}}}}var kg=typeof Uint8Array<"u",zg=!AE&&typeof btoa=="function";function Mm(e){if(!zg){var t;t===void 0&&(t=0),Bg(),t=Og[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let l=0,c=0;for(;l<e.length-2;l+=3){var s=e[l],r=e[l+1],o=e[l+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[c++]=a+s+r+o}switch(a=0,o=i,e.length-l){case 2:o=t[(15&(a=e[l+1]))<<2]||i;case 1:e=e[l],n[c]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}const Sm=/[-_.]/g,RE={"-":"+",_:"/",".":"="};function PE(e){return RE[e]||""}function Vg(e){if(!zg)return CE(e);Sm.test(e)&&(e=e.replace(Sm,PE)),e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Ea(e){return kg&&e!=null&&e instanceof Uint8Array}var so={};function sr(){return LE||(LE=new is(null,so))}function Uf(e){Hg(so);var t=e.g;return(t=t==null||Ea(t)?t:typeof t=="string"?Vg(t):null)==null?t:e.g=t}var is=class{h(){return new Uint8Array(Uf(this)||0)}constructor(e,t){if(Hg(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let LE,IE;function Hg(e){if(e!==so)throw Error("illegal external caller")}function Gg(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Pu(e){return Gg(e=Error(e),"warning"),e}var ec=typeof Symbol=="function"&&typeof Symbol()=="symbol",DE=new Set;function wa(e,t,n=!1,i=!1){return e=typeof Symbol=="function"&&typeof Symbol()=="symbol"?i&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t,n&&DE.add(e),e}var UE=wa("jas",void 0,!0,!0),bm=wa(void 0,"0di"),Eh=wa(void 0,"2ex"),Go=wa(void 0,"1oa",!0),ro=wa(void 0,Symbol(),!0);const Vt=ec?UE:"Ga",Wg={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Xg=Object.defineProperties;function nc(e,t){ec||Vt in e||Xg(e,Wg),e[Vt]|=t}function $e(e,t){ec||Vt in e||Xg(e,Wg),e[Vt]=t}function So(e){return nc(e,34),e}function NE(e,t){$e(t,-30975&(0|e))}function Lu(e,t){$e(t,-30941&(34|e))}function Nf(){return typeof BigInt=="function"}function En(e){return Array.prototype.slice.call(e)}var Ff,Ta={},Yg={};function Em(e){return!(!e||typeof e!="object"||e.Ia!==Yg)}function Of(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function Bf(e,t){if(e!=null){if(typeof e=="string")e=e?new is(e,so):sr();else if(e.constructor!==is)if(Ea(e))e=e.length?new is(new Uint8Array(e),so):sr();else{if(!t)throw Error();e=void 0}}return e}function Bl(e){return!(!Array.isArray(e)||e.length)&&!!(1&(0|e[Vt]))}const wm=[];function Ps(e){if(2&e)throw Error()}$e(wm,55),Ff=Object.freeze(wm);class kl{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){const t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new kl(this.g,this.h,this.m)}}function kf(e){return ro?e[ro]:void 0}var FE=Object.freeze({});function ic(e){return e.Qa=!0,e}var OE=ic((e=>typeof e=="number")),Tm=ic((e=>typeof e=="string")),BE=ic((e=>typeof e=="boolean")),sc=typeof ir.BigInt=="function"&&typeof ir.BigInt(0)=="bigint",Iu=ic((e=>sc?e>=zE&&e<=HE:e[0]==="-"?Am(e,kE):Am(e,VE)));const kE=Number.MIN_SAFE_INTEGER.toString(),zE=sc?BigInt(Number.MIN_SAFE_INTEGER):void 0,VE=Number.MAX_SAFE_INTEGER.toString(),HE=sc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Am(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const GE=typeof Uint8Array.prototype.slice=="function";let qg,we=0,Ge=0;function Cm(e){const t=e>>>0;we=t,Ge=(e-t)/4294967296>>>0}function oo(e){if(e<0){Cm(-e);const[t,n]=Gf(we,Ge);we=t>>>0,Ge=n>>>0}else Cm(e)}function zf(e){const t=qg||(qg=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Ge=0,we=t.getUint32(0,!0)}function Vf(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:xa(e,t)}function Hf(e,t){const n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=Vf(e,t))=="number"?n?-e:e:n?"-"+e:e}function xa(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Nf()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+Rm(n)+Rm(e));return n}function Rm(e){return e=String(e),"0000000".slice(e.length)+e}function rc(e){if(e.length<16)oo(Number(e));else if(Nf())e=BigInt(e),we=Number(e&BigInt(4294967295))>>>0,Ge=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Ge=we=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));Ge*=1e6,we=1e6*we+r,we>=4294967296&&(Ge+=Math.trunc(we/4294967296),Ge>>>=0,we>>>=0)}if(t){const[i,s]=Gf(we,Ge);we=i,Ge=s}}}function Gf(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}const Wf=typeof BigInt=="function"?BigInt.asIntN:void 0,WE=typeof BigInt=="function"?BigInt.asUintN:void 0,Wr=Number.isSafeInteger,oc=Number.isFinite,zl=Math.trunc;function Ls(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function jg(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const XE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function ac(e){switch(typeof e){case"bigint":return!0;case"number":return oc(e);case"string":return XE.test(e);default:return!1}}function bo(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return oc(e)?0|e:void 0}function $g(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return oc(e)?e>>>0:void 0}function Pm(e){if(e[0]==="-")return!1;const t=e.length;return t<20||t===20&&Number(e.substring(0,6))<184467}function Xf(e){return e=zl(e),Wr(e)||(oo(e),e=Hf(we,Ge)),e}function Yf(e){var t=zl(Number(e));if(Wr(t))return String(t);if((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),t=e.length,!(e[0]==="-"?t<20||t===20&&Number(e.substring(0,7))>-922337:t<19||t===19&&Number(e.substring(0,6))<922337))if(rc(e),e=we,2147483648&(t=Ge))if(Nf())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Gf(e,t);e="-"+xa(n,i)}else e=xa(e,t);return e}function Vl(e){return e==null?e:typeof e=="bigint"?(Iu(e)?e=Number(e):(e=Wf(64,e),e=Iu(e)?Number(e):String(e)),e):ac(e)?typeof e=="number"?Xf(e):Yf(e):void 0}function YE(e){if(e==null)return e;var t=typeof e;if(t==="bigint")return String(WE(64,e));if(ac(e)){if(t==="string")return t=zl(Number(e)),Wr(t)&&t>=0?e=String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Pm(e)||(rc(e),e=xa(we,Ge))),e;if(t==="number")return(e=zl(e))>=0&&Wr(e)?e:(function(n){if(n<0){oo(n);var i=xa(we,Ge);return n=Number(i),Wr(n)?n:i}return Pm(i=String(n))?i:(oo(n),Vf(we,Ge))})(e)}}function Kg(e){if(typeof e!="string")throw Error();return e}function Eo(e){if(e!=null&&typeof e!="string")throw Error();return e}function ao(e){return e==null||typeof e=="string"?e:void 0}function qf(e,t,n,i){if(e!=null&&typeof e=="object"&&e.W===Ta)return e;if(!Array.isArray(e))return n?2&i?((e=t[bm])||(So((e=new t).u),e=t[bm]=e),t=e):t=new t:t=void 0,t;let s=n=0|e[Vt];return s===0&&(s|=32&i),s|=2&i,s!==n&&$e(e,s),new t(e)}function qE(e,t,n){if(t)t:{if(!ac(t=e))throw Pu("int64");switch(typeof t){case"string":t=Yf(t);break t;case"bigint":if(e=t=Wf(64,t),Tm(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(OE(e)&&!Number.isSafeInteger(e))throw Error(String(e));t=sc?BigInt(t):BE(t)?t?"1":"0":Tm(t)?t.trim()||"0":String(t);break t;default:t=Xf(t)}}else t=Vl(e);return typeof(n=(e=t)==null?n?0:void 0:e)=="string"&&Wr(t=+n)?t:n}const jE={};let $E=(function(){try{return Df(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class wh{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const KE=$E?(Object.setPrototypeOf(wh.prototype,Map.prototype),Object.defineProperties(wh.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),wh):class extends Map{constructor(){super()}};function Lm(e){return e}function Th(e){if(2&e.L)throw Error("Cannot mutate an immutable Map")}var ii=class extends KE{constructor(e,t,n=Lm,i=Lm){super();let s=0|e[Vt];s|=64,$e(e,s),this.L=s,this.S=t,this.R=n,this.Y=this.S?ZE:i;for(let r=0;r<e.length;r++){const o=e[r],a=n(o[0],!1,!0);let l=o[1];t?l===void 0&&(l=null):l=i(o[1],!1,!0,void 0,void 0,s),super.set(a,l)}}na(e=Im){if(this.size!==0)return this.X(e)}X(e=Im){const t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){Th(this),super.clear()}delete(e){return Th(this),super.delete(this.R(e,!0,!1))}entries(){var e=this.ma();return new kl(e,JE,this)}keys(){return this.Ha()}values(){var e=this.ma();return new kl(e,ii.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return Th(this),(e=this.R(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Y(t,!0,!0,this.S,!1,this.L))}Na(e){const t=this.R(e[0],!1,!0);e=e[1],e=this.S?e===void 0?null:e:this.Y(e,!1,!0,void 0,!1,this.L),super.set(t,e)}has(e){return super.has(this.R(e,!1,!1))}get(e){e=this.R(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.S;return n?((n=this.Y(t,!1,!0,n,this.ra,this.L))!==t&&super.set(e,n),n):t}}ma(){return Array.from(super.keys())}Ha(){return super.keys()}[Symbol.iterator](){return this.entries()}};function ZE(e,t,n,i,s,r){return e=qf(e,i,n,r),s&&(e=cc(e)),e}function Im(e){return e}function JE(e){return[e,this.get(e)]}let QE,Zg,tw;function Dm(){return QE||(QE=new ii(So([]),void 0,void 0,void 0,jE))}function jf(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=Bl(e)?void 0:s&&2&(0|e[Vt])?e:$f(e,t,n,i!==void 0,s);else if(Of(e)){const r={};for(let o in e)r[o]=jf(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function $f(e,t,n,i,s){const r=i||n?0|e[Vt]:0,o=i?!!(32&r):void 0;i=En(e);for(let a=0;a<i.length;a++)i[a]=jf(i[a],t,n,o,s);return n&&((e=kf(e))&&(i[ro]=En(e)),n(r,i)),i}function ew(e){return jf(e,Jg,void 0,void 0,!1)}function Jg(e){return e.W===Ta?e.toJSON():e instanceof ii?e.na(ew):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"bigint":return Iu(t)?Number(t):String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(Bl(t))return}else{if(Ea(t))return Mm(t);if(t instanceof is){const n=t.g;return n==null?"":typeof n=="string"?n:t.g=Mm(n)}if(t instanceof ii)return t.na()}}return t})(e)}function Qg(e){return $f(e,Jg,void 0,void 0,!1)}function Ss(e,t,n){return e=t1(e,t[0],t[1],n?1:2),t!==Zg&&n&&nc(e,16384),e}function t1(e,t,n,i){if(e==null){var s=96;n?(e=[n],s|=512):e=[],t&&(s=-33521665&s|(1023&t)<<15)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(s=0|e[Vt]))throw Error("farr");if(64&s)return e;if(i===1||i===2||(s|=64),n&&(s|=512,n!==e[0]))throw Error("mid");t:{if(i=(n=e).length){const r=i-1;if(Of(n[r])){if((t=r-(512&(s|=256)?0:-1))>=1024)throw Error("pvtlmt");s=-33521665&s|(1023&t)<<15;break t}}if(t){if((t=Math.max(t,i-(512&s?0:-1)))>1024)throw Error("spvt");s=-33521665&s|(1023&t)<<15}}}return $e(e,s),e}function Du(e,t,n=Lu){if(e!=null){if(kg&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=0|e[Vt];return 2&i?e:(t&&(t=i===0||!!(32&i)&&!(64&i||!(16&i))),t?($e(e,-12293&(34|i)),e):$f(e,Du,4&i?Lu:n,!0,!0))}return e.W===Ta?e=2&(i=0|(n=e.u)[Vt])?e:new e.constructor(lc(n,i,!0)):e instanceof ii&&!(2&e.L)&&(n=So(e.X(Du)),e=new ii(n,e.S,e.R,e.Y)),e}}function lc(e,t,n){const i=n||2&t?Lu:NE,s=!!(32&t);return e=(function(r,o,a){const l=En(r);var c=l.length;const h=256&o?l[c-1]:void 0;for(c+=h?-1:0,o=512&o?1:0;o<c;o++)l[o]=a(l[o]);if(h){o=l[o]={};for(const u in h)o[u]=a(h[u])}return(r=kf(r))&&(l[ro]=En(r)),l})(e,t,(r=>Du(r,s,i))),nc(e,32|(n?2:0)),e}function cc(e){const t=e.u,n=0|t[Vt];return 2&n?new e.constructor(lc(t,n,!1)):e}function lo(e,t){return cs(e=e.u,0|e[Vt],t)}function cs(e,t,n,i){if(n===-1)return null;var s=n+(512&t?0:-1);const r=e.length-1;return s>=r&&256&t?e[r][n]:i&&256&t&&(t=e[r][n])!=null?(e[s]!=null&&Eh!=null&&((s=(e=IE??(IE={}))[Eh]||0)>=4||(e[Eh]=s+1,Gg(e=Error(),"incident"),(function(o){ir.setTimeout((()=>{throw o}),0)})(e))),t):s<=r?e[s]:void 0}function Ce(e,t,n){const i=e.u;let s=0|i[Vt];return Ps(s),ze(i,s,t,n),e}function ze(e,t,n,i){const s=512&t?0:-1,r=n+s;var o=e.length-1;return r>=o&&256&t?(e[o][n]=i,t):r<=o?(e[r]=i,256&t&&n in(e=e[o])&&delete e[n],t):(i!==void 0&&(n>=(o=t>>15&1023||536870912)?i!=null&&(e[o+s]={[n]:i},$e(e,t|=256)):e[r]=i),t)}function El(e,t){let n=0|(e=e.u)[Vt];const i=cs(e,n,t),s=Ls(i);return s!=null&&s!==i&&ze(e,n,t,s),s}function e1(e){let t=0|(e=e.u)[Vt];const n=cs(e,t,1),i=Bf(n,!0);return i!=null&&i!==n&&ze(e,t,1,i),i}function $s(){return FE===void 0?2:4}function Ks(e,t,n,i,s){const r=e.u,o=2&(e=0|r[Vt])?1:i;s=!!s;let a=0|(i=Kf(r,e,t))[Vt];if(!(4&a)){4&a&&(i=En(i),a=ss(a,e),e=ze(r,e,t,i));let l=0,c=0;for(;l<i.length;l++){const h=n(i[l]);h!=null&&(i[c++]=h)}c<l&&(i.length=c),a=Zf(a,e),n=-4097&(20|a),a=n&=-8193,$e(i,a),2&a&&Object.freeze(i)}return o===1||o===4&&32&a?ts(a)||(s=a,a|=2,a!==s&&$e(i,a),Object.freeze(i)):(o===2&&ts(a)&&(i=En(i),a=ss(a,e),a=bs(a,e,s),$e(i,a),e=ze(r,e,t,i)),ts(a)||(t=a,a=bs(a,e,s),a!==t&&$e(i,a))),i}function Kf(e,t,n,i){return e=cs(e,t,n,i),Array.isArray(e)?e:Ff}function Zf(e,t){return e===0&&(e=ss(e,t)),1|e}function ts(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function n1(e){e=En(e);for(let t=0;t<e.length;t++){const n=e[t]=En(e[t]);Array.isArray(n[1])&&(n[1]=So(n[1]))}return e}function Uu(e,t,n,i){let s=0|(e=e.u)[Vt];Ps(s),ze(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function wo(e,t,n,i,s){Ps(t);var r=!(!(64&t)&&16384&t);const o=(s=Kf(e,t,n,s))!==Ff;if(r||!o){let a=r=o?0|s[Vt]:0;(!o||2&a||ts(a)||4&a&&!(32&a))&&(s=En(s),a=ss(a,t),t=ze(e,t,n,s)),a=-13&Zf(a,t),a=bs(i?-17&a:16|a,t,!0),a!==r&&$e(s,a)}return s}function Ah(e,t){var n=X1;return Qf(Jf(e=e.u),e,0|e[Vt],n)===t?t:-1}function Jf(e){if(ec)return e[Go]??(e[Go]=new Map);if(Go in e)return e[Go];const t=new Map;return Object.defineProperty(e,Go,{value:t}),t}function i1(e,t,n,i){const s=Jf(e),r=Qf(s,e,t,n);return r!==i&&(r&&(t=ze(e,t,r)),s.set(n,i)),t}function Qf(e,t,n,i){let s=e.get(i);if(s!=null)return s;s=0;for(let r=0;r<i.length;r++){const o=i[r];cs(t,n,o)!=null&&(s!==0&&(n=ze(t,n,s)),s=o)}return e.set(i,s),s}function td(e,t,n,i){let s,r=0|e[Vt];if((i=cs(e,r,n,i))!=null&&i.W===Ta)return(t=cc(i))!==i&&ze(e,r,n,t),t.u;if(Array.isArray(i)){const o=0|i[Vt];s=2&o?Ss(lc(i,o,!1),t,!0):64&o?i:Ss(s,t,!0)}else s=Ss(void 0,t,!0);return s!==i&&ze(e,r,n,s),s}function s1(e,t,n,i){let s=0|(e=e.u)[Vt];return(t=qf(i=cs(e,s,n,i),t,!1,s))!==i&&t!=null&&ze(e,s,n,t),t}function fe(e,t,n,i=!1){if((t=s1(e,t,n,i))==null)return t;if(!(2&(i=0|(e=e.u)[Vt]))){const s=cc(t);s!==t&&ze(e,i,n,t=s)}return t}function r1(e,t,n,i,s,r,o){e=e.u;var a=!!(2&t);const l=a?1:s;r=!!r,o&&(o=!a);var c=0|(s=Kf(e,t,i))[Vt];if(!(a=!!(4&c))){var h=s,u=t;const d=!!(2&(c=Zf(c,t)));d&&(u|=2);let f=!d,g=!0,_=0,m=0;for(;_<h.length;_++){const p=qf(h[_],n,!1,u);if(p instanceof n){if(!d){const M=!!(2&(0|p.u[Vt]));f&&(f=!M),g&&(g=M)}h[m++]=p}}m<_&&(h.length=m),c|=4,c=g?16|c:-17&c,$e(h,c=f?8|c:-9&c),d&&Object.freeze(h)}if(o&&!(8&c||!s.length&&(l===1||l===4&&32&c))){for(ts(c)&&(s=En(s),c=ss(c,t),t=ze(e,t,i,s)),n=s,o=c,h=0;h<n.length;h++)(c=n[h])!==(u=cc(c))&&(n[h]=u);o|=8,$e(n,o=n.length?-17&o:16|o),c=o}return l===1||l===4&&32&c?ts(c)||(t=c,(c|=!s.length||16&c&&(!a||32&c)?2:2048)!==t&&$e(s,c),Object.freeze(s)):(l===2&&ts(c)&&($e(s=En(s),c=bs(c=ss(c,t),t,r)),t=ze(e,t,i,s)),ts(c)||(i=c,(c=bs(c,t,r))!==i&&$e(s,c))),s}function as(e,t,n){const i=0|e.u[Vt];return r1(e,i,t,n,$s(),!1,!(2&i))}function Gt(e,t,n,i){return i==null&&(i=void 0),Ce(e,n,i)}function na(e,t,n,i){i==null&&(i=void 0);t:{let s=0|(e=e.u)[Vt];if(Ps(s),i==null){const r=Jf(e);if(Qf(r,e,s,n)!==t)break t;r.set(n,0)}else s=i1(e,s,n,t);ze(e,s,t,i)}}function ss(e,t){return-2049&(e=32|(2&t?2|e:-3&e))}function bs(e,t,n){return 32&t&&n||(e&=-33),e}function Hl(e,t,n,i){const s=0|e.u[Vt];Ps(s),e=r1(e,s,n,t,2,!0),i=i??new n,e.push(i),e[Vt]=2&(0|i.u[Vt])?-9&e[Vt]:-17&e[Vt]}function ei(e,t){return bo(lo(e,t))}function si(e,t){return ao(lo(e,t))}function Xe(e,t){return El(e,t)??0}function ya(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);Ce(e,t,n)}function ki(e,t,n){if(n!=null){if(typeof n!="number"||!oc(n))throw Pu("int32");n|=0}Ce(e,t,n)}function Bt(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);Ce(e,t,n)}function Gl(e,t,n){{const o=e.u;let a=0|o[Vt];if(Ps(a),n==null)ze(o,a,t);else{var i=e=0|n[Vt],s=ts(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=En(n),i=0,e=bs(e=ss(e,a),a,!0),r=!1),e|=21,s=0;s<n.length;s++){const l=n[s],c=Kg(l);Object.is(l,c)||(r&&(n=En(n),i=0,e=bs(e=ss(e,a),a,!0),r=!1),n[s]=c)}e!==i&&(r&&(n=En(n),e=bs(e=ss(e,a),a,!0)),$e(n,e)),ze(o,a,t,n)}}}function hc(e,t,n){Ps(0|e.u[Vt]),Ks(e,t,ao,2,!0).push(Kg(n))}function o1(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function ed(){return Error("Failed to read varint, encoding is invalid.")}function a1(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function nd(e){if(typeof e=="string")return{buffer:Vg(e),N:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),N:!1};if(e.constructor===Uint8Array)return{buffer:e,N:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),N:!1};if(e.constructor===is)return{buffer:Uf(e)||new Uint8Array(0),N:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),N:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function id(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);for(r>32&&(s|=(127&n)>>4),r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Js(e,a),n<128)return t(i>>>0,s>>>0);throw ed()}function sd(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return Js(e,n),!!(127&t)}throw ed()}function ws(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw ed();return Js(e,n),s}function ls(e){return ws(e)>>>0}function Nu(e){var t=e.h;const n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],Js(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function Fu(e){var t=Nu(e);e=2*(t>>31)+1;const n=t>>>23&255;return t&=8388607,n==255?t?NaN:e*(1/0):n==0?1401298464324817e-60*e*t:e*Math.pow(2,n-150)*(t+8388608)}function nw(e){return ws(e)}function Ch(e,t,{ba:n=!1}={}){e.ba=n,t&&(t=nd(t),e.h=t.buffer,e.m=t.N,e.j=0,e.l=e.h.length,e.g=e.j)}function Js(e,t){if(e.g=t,t>e.l)throw a1(e.l,t)}function l1(e,t){if(t<0)throw Error(`Tried to read a negative byte length: ${t}`);const n=e.g,i=n+t;if(i>e.l)throw a1(t,e.l-n);return e.g=i,n}function c1(e,t){if(t==0)return sr();var n=l1(e,t);return e.ba&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):GE?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?sr():new is(n,so)}ii.prototype.toJSON=void 0,ii.prototype.Ia=Yg;var Um=[];function h1(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=ls(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5))throw o1(n,e.l);if(t<1)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function wl(e){switch(e.h){case 0:e.h!=0?wl(e):sd(e.g);break;case 1:Js(e=e.g,e.g+8);break;case 2:if(e.h!=2)wl(e);else{var t=ls(e.g);Js(e=e.g,e.g+t)}break;case 5:Js(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!h1(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}wl(e)}break;default:throw o1(e.h,e.l)}}function Aa(e,t,n){const i=e.g.l,s=ls(e.g),r=e.g.g+s;let o=r-i;if(o<=0&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function rd(e){var t=ls(e.g),n=l1(e=e.g,t);if(e=e.h,EE){var i,s=e;(i=yh)||(i=yh=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(dl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),dl=!0}catch{dl=!1}}throw!dl&&(yh=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?Vs():(a=e[r++],o<194||(192&a)!=128?(r--,Vs()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?Vs():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,Vs()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Vs():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Vs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Vs(),n.length>=8192&&(l=_m(l,n),n.length=0)}r=_m(l,n)}return r}function u1(e){const t=ls(e.g);return c1(e.g,t)}function uc(e,t,n){var i=ls(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var pl=[];function iw(e){return e}let Xr;function yi(e,t,n){t.g?t.m(e,t.g,t.h,n):t.m(e,t.h,n)}var Dt=class{constructor(e,t){this.u=t1(e,t)}toJSON(){const e=!Xr;try{return e&&(Xr=Qg),f1(this)}finally{e&&(Xr=void 0)}}l(){var e=kw;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){const e=this.u;return new this.constructor(lc(e,0|e[Vt],!1))}N(){return!!(2&(0|this.u[Vt]))}};function f1(e){var t=e.u;{t=(e=Xr(t))!==t;let c=e.length;if(c){var n=e[c-1],i=Of(n);i?c--:n=void 0;var s=e;if(i){t:{var r,o=n,a=!1;if(o)for(let h in o)isNaN(+h)?(r??(r={}))[h]=o[h]:(i=o[h],Array.isArray(i)&&(Bl(i)||Em(i)&&i.size===0)&&(i=null),i==null&&(a=!0),i!=null&&((r??(r={}))[h]=i));if(a||(r=o),r)for(let h in r){a=r;break t}a=null}o=a==null?n!=null:a!==n}for(;c>0&&((r=s[c-1])==null||Bl(r)||Em(r)&&r.size===0);c--)var l=!0;(s!==e||o||l)&&(t?(l||o||a)&&(s.length=c):s=Array.prototype.slice.call(s,0,c),a&&s.push(a)),l=s}else l=e}return l}function Nm(e){return e?/^\d+$/.test(e)?(rc(e),new Ou(we,Ge)):null:sw||(sw=new Ou(0,0))}Dt.prototype.W=Ta,Dt.prototype.toString=function(){try{return Xr=iw,f1(this).toString()}finally{Xr=void 0}};var Ou=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let sw;function Fm(e){return e?/^-?\d+$/.test(e)?(rc(e),new Bu(we,Ge)):null:rw||(rw=new Bu(0,0))}var Bu=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let rw;function Yr(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function To(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function fc(e,t){if(t>=0)To(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Ma(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function co(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function zn(e,t,n){To(e.g,8*t+n)}function od(e,t){return zn(e,t,2),t=e.g.end(),co(e,t),t.push(e.h),t}function ad(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function dc(e,t,n){zn(e,t,2),To(e.g,n.length),co(e,e.g.end()),co(e,n)}function Wl(e,t,n,i){n!=null&&(t=od(e,t),i(n,e),ad(e,t))}function Mi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var ld=Mi(),d1=Mi(),cd=Mi(),hd=Mi(),p1=Mi(),m1=Mi(),ud=Mi(),g1=Mi(),_1=Mi(),Ao=class{constructor(e,t,n){this.g=e,this.h=t,e=ld,this.l=!!e&&n===e||!1}};function pc(e,t){return new Ao(e,t,ld)}function v1(e,t,n,i,s){Wl(e,n,S1(t,i),s)}const ow=pc((function(e,t,n,i,s){return e.h===2&&(Aa(e,td(t,i,n),s),!0)}),v1),aw=pc((function(e,t,n,i,s){return e.h===2&&(Aa(e,td(t,i,n,!0),s),!0)}),v1);var mc=Symbol(),fd=Symbol(),Om=Symbol(),Bm=Symbol();let x1,y1;function ar(e,t,n,i){var s=i[e];if(s)return s;(s={}).Pa=i,s.V=(function(u){switch(typeof u){case"boolean":return Zg||(Zg=[0,void 0,!0]);case"number":return u>0?void 0:u===0?tw||(tw=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ga=r,typeof(r=i[++o])=="function"&&(s.la=!0,x1??(x1=r),y1??(y1=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Ao?u=r:(u=ow,o--),u?.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?n(s,l,u,c,d):t(s,l,u,d)}}return i[e]=s}function M1(e){return Array.isArray(e)?e[0]instanceof Ao?e:[aw,e]:[e,void 0]}function S1(e,t){return e instanceof Dt?e.u:Array.isArray(e)?Ss(e,t,!1):void 0}function dd(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function pd(e,t,n,i,s){const r=n.g;let o,a;e[t]=(l,c,h)=>r(l,c,h,a||(a=ar(fd,dd,pd,i).V),o||(o=md(i)),s)}function md(e){let t=e[Om];if(t!=null)return t;const n=ar(fd,dd,pd,e);return t=n.la?(i,s)=>x1(i,s,n):(i,s)=>{const r=0|i[Vt];for(;h1(s)&&s.h!=4;){var o=s.m,a=n[o];if(a==null){var l=n.ga;l&&(l=l[o])&&(l=lw(l))!=null&&(a=n[o]=l)}a!=null&&a(s,i,o)||(o=(a=s).l,wl(a),a.fa?a=void 0:(l=a.g.g-o,a.g.g=o,a=c1(a.g,l)),o=i,a&&((l=o[ro])?l.push(a):o[ro]=[a]))}return 16384&r&&So(i),!0},e[Om]=t}function lw(e){const t=(e=M1(e))[0].g;if(e=e[1]){const n=md(e),i=ar(fd,dd,pd,e).V;return(s,r,o)=>t(s,r,o,i,n)}return t}function gc(e,t,n){e[t]=n.h}function _c(e,t,n,i){let s,r;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||(r=ar(mc,gc,_c,i).V),s||(s=b1(i)))}function b1(e){let t=e[Bm];if(!t){const n=ar(mc,gc,_c,e);t=(i,s)=>E1(i,s,n),e[Bm]=t}return t}function E1(e,t,n){for(var i=0|e[Vt],s=512&i?0:-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){const l=e[o];if(l==null)continue;const c=o-s,h=km(n,c);h&&h(t,l,c)}if(256&i){i=e[r-1];for(const l in i)s=+l,Number.isNaN(s)||(r=i[s])!=null&&(a=km(n,s))&&a(t,r,s)}if(e=kf(e))for(co(t,t.g.end()),n=0;n<e.length;n++)co(t,Uf(e[n])||new Uint8Array(0))}function km(e,t){var n=e[t];if(n)return n;if((n=e.ga)&&(n=n[t])){var i=(n=M1(n))[0].h;if(n=n[1]){const s=b1(n),r=ar(mc,gc,_c,n).V;n=e.la?y1(r,s):(o,a,l)=>i(o,a,l,r,s)}else n=i;return e[t]=n}}function Co(e,t){if(Array.isArray(t)){var n=0|t[Vt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),$e(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}function xn(e,t,n){return new Ao(e,t,n)}function Ro(e,t,n){return new Ao(e,t,n)}function yn(e,t,n){ze(e,0|e[Vt],t,n)}var cw=pc((function(e,t,n,i,s){return e.h===2&&(e=Aa(e,Ss([void 0,void 0],i,!0),s),Ps(i=0|t[Vt]),(s=cs(t,i,n))instanceof ii?(2&s.L)!=0?((s=s.X()).push(e),ze(t,i,n,s)):s.Na(e):Array.isArray(s)?(2&(0|s[Vt])&&ze(t,i,n,s=n1(s)),s.push(e)):ze(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof ii)t.forEach(((r,o)=>{Wl(e,n,Ss([o,r],i,!1),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&Wl(e,n,Ss(o,i,!1),s)}}));function w1(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Wf(64,i));if(ac(i)){if(s==="string")return Yf(i);if(s==="number")return Xf(i)}})(t),t!=null&&(typeof t=="string"&&Fm(t),t!=null))switch(zn(e,n,0),typeof t){case"number":e=e.g,oo(t),Yr(e,we,Ge);break;case"bigint":n=BigInt.asUintN(64,t),n=new Bu(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Yr(e.g,n.h,n.g);break;default:n=Fm(t),Yr(e.g,n.h,n.g)}}function T1(e,t,n){(t=bo(t))!=null&&t!=null&&(zn(e,n,0),fc(e.g,t))}function A1(e,t,n){(t=jg(t))!=null&&(zn(e,n,0),e.g.g.push(t?1:0))}function C1(e,t,n){(t=ao(t))!=null&&dc(e,n,Fg(t))}function R1(e,t,n,i,s){Wl(e,n,S1(t,i),s)}function P1(e,t,n){(t=t==null||typeof t=="string"||Ea(t)||t instanceof is?t:void 0)!=null&&dc(e,n,nd(t).buffer)}function L1(e,t,n){return(e.h===5||e.h===2)&&(t=wo(t,0|t[Vt],n,!1,!1),e.h==2?uc(e,Fu,t):t.push(Fu(e.g)),!0)}var Ki=xn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=Nu(i);const s=Nu(i);i=2*(s>>31)+1;const r=s>>>20&2047;return e=4294967296*(1048575&s)+e,yn(t,n,r==2047?e?NaN:i*(1/0):r==0?5e-324*i*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=Ls(t))!=null&&(zn(e,n,1),e=e.g,(n=qg||(qg=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),we=n.getUint32(0,!0),Ge=n.getUint32(4,!0),Ma(e,we),Ma(e,Ge))}),Mi()),Ke=xn((function(e,t,n){return e.h===5&&(yn(t,n,Fu(e.g)),!0)}),(function(e,t,n){(t=Ls(t))!=null&&(zn(e,n,5),e=e.g,zf(t),Ma(e,we))}),ud),hw=Ro(L1,(function(e,t,n){if((t=Co(Ls,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(zn(i,s,5),i=i.g,zf(r),Ma(i,we))}}),ud),gd=Ro(L1,(function(e,t,n){if((t=Co(Ls,t))!=null&&t.length){zn(e,n,2),To(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,zf(t[i]),Ma(n,we)}}),ud),Ts=xn((function(e,t,n){return e.h===0&&(yn(t,n,id(e.g,Hf)),!0)}),w1,m1),Rh=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=id(e.g,Hf))===0?void 0:e),!0)}),w1,m1),uw=xn((function(e,t,n){return e.h===0&&(yn(t,n,id(e.g,Vf)),!0)}),(function(e,t,n){if((t=YE(t))!=null&&(typeof t=="string"&&Nm(t),t!=null))switch(zn(e,n,0),typeof t){case"number":e=e.g,oo(t),Yr(e,we,Ge);break;case"bigint":n=BigInt.asUintN(64,t),n=new Ou(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Yr(e.g,n.h,n.g);break;default:n=Nm(t),Yr(e.g,n.h,n.g)}}),Mi()),We=xn((function(e,t,n){return e.h===0&&(yn(t,n,ws(e.g)),!0)}),T1,hd),vc=Ro((function(e,t,n){return(e.h===0||e.h===2)&&(t=wo(t,0|t[Vt],n,!1,!1),e.h==2?uc(e,ws,t):t.push(ws(e.g)),!0)}),(function(e,t,n){if((t=Co(bo,t))!=null&&t.length){n=od(e,n);for(let i=0;i<t.length;i++)fc(e.g,t[i]);ad(e,n)}}),hd),Vr=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=ws(e.g))===0?void 0:e),!0)}),T1,hd),Ue=xn((function(e,t,n){return e.h===0&&(yn(t,n,sd(e.g)),!0)}),A1,d1),qr=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=sd(e.g))===!1?void 0:e),!0)}),A1,d1),ln=Ro((function(e,t,n){return e.h===2&&(e=rd(e),wo(t,0|t[Vt],n,!1).push(e),!0)}),(function(e,t,n){if((t=Co(ao,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&dc(i,s,Fg(r))}}),cd),xs=xn((function(e,t,n){return e.h===2&&(yn(t,n,(e=rd(e))===""?void 0:e),!0)}),C1,cd),ve=xn((function(e,t,n){return e.h===2&&(yn(t,n,rd(e)),!0)}),C1,cd),Je=(function(e,t,n=ld){return new Ao(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Ss(void 0,i,!0),wo(t,0|t[Vt],n,!0).push(i),Aa(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)R1(e,t[r],n,i,s)})),Me=pc((function(e,t,n,i,s,r){return e.h===2&&(i1(t,0|t[Vt],r,n),Aa(e,t=td(t,i,n),s),!0)}),R1),I1=xn((function(e,t,n){return e.h===2&&(yn(t,n,u1(e)),!0)}),P1,g1),fw=Ro((function(e,t,n){return(e.h===0||e.h===2)&&(t=wo(t,0|t[Vt],n,!1,!1),e.h==2?uc(e,ls,t):t.push(ls(e.g)),!0)}),(function(e,t,n){if((t=Co($g,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(zn(i,s,0),To(i.g,r))}}),p1),dw=xn((function(e,t,n){return e.h===0&&(yn(t,n,(e=ls(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=$g(t))!=null&&t!=null&&(zn(e,n,0),To(e.g,t))}),p1),ri=xn((function(e,t,n){return e.h===0&&(yn(t,n,ws(e.g)),!0)}),(function(e,t,n){(t=bo(t))!=null&&(t=parseInt(t,10),zn(e,n,0),fc(e.g,t))}),_1);class pw{constructor(t,n){this.h=t,this.g=n,this.l=fe,this.m=Gt,this.defaultValue=void 0}}function Si(e,t){return new pw(e,t)}function Is(e,t){return(n,i)=>{if(pl.length){const r=pl.pop();r.o(i),Ch(r.g,n,i),n=r}else n=new class{constructor(r,o){if(Um.length){const a=Um.pop();Ch(a,r,o),r=a}else r=new class{constructor(a,l){this.h=null,this.m=!1,this.g=this.l=this.j=0,Ch(this,a,l)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ba=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({fa:r=!1}={}){this.fa=r}}(n,i);try{const r=new e,o=r.u;md(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,pl.length<100&&pl.push(n)}return s}}function xc(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};E1(this.u,t,ar(mc,gc,_c,e)),co(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var zm=class extends Dt{constructor(e){super(e)}},Vm=[0,xs,xn((function(e,t,n){return e.h===2&&(yn(t,n,(e=u1(e))===sr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Dt){const i=t.Ra;return void(i&&(t=i(t),t!=null&&dc(e,n,nd(t).buffer)))}if(Array.isArray(t))return}P1(e,t,n)}),g1)];let Ph,Hm=globalThis.trustedTypes;function Gm(e){Ph===void 0&&(Ph=(function(){let n=null;if(!Hm)return n;try{const i=s=>s;n=Hm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})());var t=Ph;return new class{constructor(n){this.g=n}toString(){return this.g+""}}(t?t.createScriptURL(e):e)}function mw(e,...t){if(t.length===0)return Gm(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Gm(n)}var D1=[0,We,ri,Ue,-1,vc,ri,-1],gw=class extends Dt{constructor(e){super(e)}},U1=[0,Ue,ve,Ue,ri,-1,Ro((function(e,t,n){return(e.h===0||e.h===2)&&(t=wo(t,0|t[Vt],n,!1,!1),e.h==2?uc(e,nw,t):t.push(ws(e.g)),!0)}),(function(e,t,n){if((t=Co(bo,t))!=null&&t.length){n=od(e,n);for(let i=0;i<t.length;i++)fc(e.g,t[i]);ad(e,n)}}),_1),ve,-1,[0,Ue,-1],ri,Ue,-1],N1=[0,ve,-2],Wm=class extends Dt{constructor(e){super(e)}},F1=[0],O1=[0,We,Ue,1,Ue,-3],kn=class extends Dt{constructor(e){super(e,2)}},Ze={};Ze[336783863]=[0,ve,Ue,-1,We,[0,[1,2,3,4,5,6,7,8],Me,F1,Me,U1,Me,N1,Me,O1,Me,D1,Me,[0,ve,-2],Me,[0,ve,ri],Me,[0,ri,ve]],[0,ve],Ue,[0,[1,3],[2,4],Me,[0,vc],-1,Me,[0,ln],-1,Je,[0,ve,-1]],ve];var Xm=[0,Rh,-1,qr,-3,Rh,vc,xs,Vr,Rh,-1,qr,Vr,qr,-2,xs];function Vn(e,t){Uu(e,2,Eo(t),"")}function Re(e,t){hc(e,3,t)}function ae(e,t){hc(e,4,t)}var vn=class extends Dt{constructor(e){super(e,500)}o(e){return Gt(this,0,7,e)}},ia=[-1,{}],Ym=[0,ve,1,ia],qm=[0,ve,ln,ia];function Hn(e,t){Hl(e,1,vn,t)}function Ie(e,t){hc(e,10,t)}function pe(e,t){hc(e,15,t)}var Tn=class extends Dt{constructor(e){super(e,500)}o(e){return Gt(this,0,1001,e)}},B1=[-500,Je,[-500,xs,-1,ln,-3,[-2,Ze,Ue],Je,Vm,Vr,-1,Ym,qm,Je,[0,xs,qr],xs,Xm,Vr,ln,987,ln],4,Je,[-500,ve,-1,[-1,{}],998,ve],Je,[-500,ve,ln,-1,[-2,{},Ue],997,ln,-1],Vr,Je,[-500,ve,ln,ia,998,ln],ln,Vr,Ym,qm,Je,[0,xs,-1,ia],ln,-2,Xm,xs,-1,qr,[0,qr,dw],978,ia,Je,Vm];Tn.prototype.g=xc(B1);var _w=Is(Tn,B1),vw=class extends Dt{constructor(e){super(e)}},k1=class extends Dt{constructor(e){super(e)}g(){return as(this,vw,1)}},z1=[0,Je,[0,We,Ke,ve,-1]],yc=Is(k1,z1),xw=class extends Dt{constructor(e){super(e)}},yw=class extends Dt{constructor(e){super(e)}},Lh=class extends Dt{constructor(e){super(e)}h(){return fe(this,xw,2)}g(){return as(this,yw,5)}},V1=Is(class extends Dt{constructor(e){super(e)}},[0,ln,vc,gd,[0,ri,[0,We,-3],[0,Ke,-3],[0,We,-1,[0,Je,[0,We,-2]]],Je,[0,Ke,-1,ve,Ke]],ve,-1,Ts,Je,[0,We,Ke],ln,Ts]),H1=class extends Dt{constructor(e){super(e)}},jr=Is(class extends Dt{constructor(e){super(e)}},[0,Je,[0,Ke,-4]]),G1=class extends Dt{constructor(e){super(e)}},Ca=Is(class extends Dt{constructor(e){super(e)}},[0,Je,[0,Ke,-4]]),Mw=class extends Dt{constructor(e){super(e)}},Sw=[0,We,-1,gd,ri],W1=class extends Dt{constructor(e){super(e)}};W1.prototype.g=xc([0,Ke,-4,Ts]);var bw=class extends Dt{constructor(e){super(e)}},Ew=Is(class extends Dt{constructor(e){super(e)}},[0,Je,[0,1,We,ve,z1],Ts]),jm=class extends Dt{constructor(e){super(e)}},ww=class extends Dt{constructor(e){super(e)}oa(){const e=e1(this);return e??sr()}},Tw=class extends Dt{constructor(e){super(e)}},X1=[1,2],Aw=Is(class extends Dt{constructor(e){super(e)}},[0,Je,[0,X1,Me,[0,gd],Me,[0,I1],We,ve],Ts]),_d=class extends Dt{constructor(e){super(e)}},Y1=[0,ve,We,Ke,ln,-1],$m=class extends Dt{constructor(e){super(e)}},Cw=[0,Ue,-1],Km=class extends Dt{constructor(e){super(e)}},Tl=[1,2,3,4,5],Xl=class extends Dt{constructor(e){super(e)}g(){return e1(this)!=null}h(){return si(this,2)!=null}},Ne=class extends Dt{constructor(e){super(e)}g(){return jg(lo(this,2))??!1}},q1=[0,I1,ve,[0,We,Ts,-1],[0,uw,Ts]],qe=[0,q1,Ue,[0,Tl,Me,O1,Me,U1,Me,D1,Me,F1,Me,N1],ri],Mc=class extends Dt{constructor(e){super(e)}},vd=[0,qe,Ke,-1,We],Rw=Si(502141897,Mc);Ze[502141897]=vd;var Pw=Is(class extends Dt{constructor(e){super(e)}},[0,[0,ri,-1,hw,fw],Sw]),j1=class extends Dt{constructor(e){super(e)}},$1=class extends Dt{constructor(e){super(e)}},xd=[0,qe,Ke,[0,qe],Ue],K1=[0,qe,vd,xd,Ke,[0,[0,q1]]],Lw=Si(508968150,$1);Ze[508968150]=K1,Ze[508968149]=xd;var Z1=class extends Dt{constructor(e){super(e)}},Iw=Si(513916220,Z1);Ze[513916220]=[0,qe,K1,We];var Dr=class extends Dt{constructor(e){super(e)}h(){return fe(this,_d,2)}g(){Ce(this,2)}},J1=[0,qe,Y1];Ze[478825465]=J1;var Dw=class extends Dt{constructor(e){super(e)}},Q1=class extends Dt{constructor(e){super(e)}},yd=class extends Dt{constructor(e){super(e)}},Md=class extends Dt{constructor(e){super(e)}},t_=class extends Dt{constructor(e){super(e)}},Zm=[0,qe,[0,qe],J1,-1],e_=[0,qe,Ke,We],Sd=[0,qe,Ke],n_=[0,qe,e_,Sd,Ke],Uw=Si(479097054,t_);Ze[479097054]=[0,qe,n_,Zm],Ze[463370452]=Zm,Ze[464864288]=e_;var Nw=Si(462713202,Md);Ze[462713202]=n_,Ze[474472470]=Sd;var Fw=class extends Dt{constructor(e){super(e)}},i_=class extends Dt{constructor(e){super(e)}},s_=class extends Dt{constructor(e){super(e)}},r_=class extends Dt{constructor(e){super(e)}},bd=[0,qe,Ke,-1,We],ku=[0,qe,Ke,Ue];r_.prototype.g=xc([0,qe,Sd,[0,qe],vd,xd,bd,ku]);var o_=class extends Dt{constructor(e){super(e)}},Ow=Si(456383383,o_);Ze[456383383]=[0,qe,Y1];var a_=class extends Dt{constructor(e){super(e)}},Bw=Si(476348187,a_);Ze[476348187]=[0,qe,Cw];var l_=class extends Dt{constructor(e){super(e)}},Jm=class extends Dt{constructor(e){super(e)}},c_=[0,ri,-1],kw=Si(458105876,class extends Dt{constructor(e){super(e)}g(){var e=this.u;const t=0|e[Vt],n=2&t;return e=(function(i,s,r){var o=Jm;const a=2&s;let l=!1;if(r==null){if(a)return Dm();r=[]}else if(r.constructor===ii){if((2&r.L)==0||a)return r;r=r.X()}else Array.isArray(r)?l=!!(2&(0|r[Vt])):r=[];if(a){if(!r.length)return Dm();l||(l=!0,So(r))}else l&&(l=!1,r=n1(r));return l||(64&(0|r[Vt])?r[Vt]&=-33:32&s&&nc(r,32)),ze(i,s,2,o=new ii(r,o,qE,void 0)),o})(e,t,cs(e,t,2)),!n&&Jm&&(e.ra=!0),e}});Ze[458105876]=[0,c_,cw,[!0,Ts,[0,ve,-1,ln]]];var Ed=class extends Dt{constructor(e){super(e)}},h_=Si(458105758,Ed);Ze[458105758]=[0,qe,ve,c_];var u_=class extends Dt{constructor(e){super(e)}},zw=Si(443442058,u_);Ze[443442058]=[0,qe,ve,We,Ke,ln,-1,Ue,Ke],Ze[514774813]=bd;var f_=class extends Dt{constructor(e){super(e)}},Vw=Si(516587230,f_);function zu(e,t){return t=t?t.clone():new _d,e.displayNamesLocale!==void 0?Ce(t,1,Eo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Ce(t,1),e.maxResults!==void 0?ki(t,2,e.maxResults):"maxResults"in e&&Ce(t,2),e.scoreThreshold!==void 0?Bt(t,3,e.scoreThreshold):"scoreThreshold"in e&&Ce(t,3),e.categoryAllowlist!==void 0?Gl(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Ce(t,4),e.categoryDenylist!==void 0?Gl(t,5,e.categoryDenylist):"categoryDenylist"in e&&Ce(t,5),t}function wd(e,t=-1,n=""){return{categories:e.map((i=>({index:ei(i,1)??0??-1,score:Xe(i,2)??0,categoryName:si(i,3)??""??"",displayName:si(i,4)??""??""}))),headIndex:t,headName:n}}function d_(e){var t=Ks(e,3,Ls,$s()),n=Ks(e,2,bo,$s()),i=Ks(e,1,ao,$s()),s=Ks(e,9,ao,$s());const r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=fe(e,Lh,4)?.h())&&(r.boundingBox={originX:ei(t,1)??0,originY:ei(t,2)??0,width:ei(t,3)??0,height:ei(t,4)??0,angle:0}),fe(e,Lh,4)?.g().length)for(const o of fe(e,Lh,4).g())r.keypoints.push({x:El(o,1)??0,y:El(o,2)??0,score:El(o,4)??0,label:si(o,3)??""});return r}function Sc(e){const t=[];for(const n of as(e,G1,1))t.push({x:Xe(n,1)??0,y:Xe(n,2)??0,z:Xe(n,3)??0,visibility:Xe(n,4)??0});return t}function sa(e){const t=[];for(const n of as(e,H1,1))t.push({x:Xe(n,1)??0,y:Xe(n,2)??0,z:Xe(n,3)??0,visibility:Xe(n,4)??0});return t}function Qm(e){return Array.from(e,(t=>t>127?t-256:t))}function t0(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let ml;Ze[516587230]=[0,qe,bd,ku,Ke],Ze[518928384]=ku;const Hw=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function p_(){if(ml===void 0)try{await WebAssembly.instantiate(Hw),ml=!0}catch{ml=!1}return ml}async function Wo(e,t=mw``){const n=await p_()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var Ws=class{};function m_(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function e0(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function g_(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function zt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function n0(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=g_(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function i0(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function Ti(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function gs(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}Ws.forVisionTasks=function(e){return Wo("vision",e)},Ws.forTextTasks=function(e){return Wo("text",e)},Ws.forGenAiExperimentalTasks=function(e){return Wo("genai_experimental",e)},Ws.forGenAiTasks=function(e){return Wo("genai",e)},Ws.forAudioTasks=function(e){return Wo("audio",e)},Ws.isSimdSupported=function(){return p_()};async function Gw(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await e0(r),!self.ModuleFactory||o&&(await e0(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Ih(e,t){const n=fe(e.baseOptions,Xl,1)||new Xl;typeof t=="string"?(Ce(n,2,Eo(t)),Ce(n,1)):t instanceof Uint8Array&&(Ce(n,1,Bf(t,!1)),Ce(n,2)),Gt(e.baseOptions,0,1,n)}function s0(e){try{const t=e.G.length;if(t===1)throw Error(e.G[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.G.map((n=>n.message)).join(", "))}finally{e.G=[]}}function Ct(e,t){e.B=Math.max(e.B,t)}function bc(e,t){e.A=new vn,Vn(e.A,"PassThroughCalculator"),Re(e.A,"free_memory"),ae(e.A,"free_memory_unused_out"),Ie(t,"free_memory"),Hn(t,e.A)}function ho(e,t){Re(e.A,t),ae(e.A,t+"_unused_out")}function Ec(e){e.g.addBoolToStream(!0,"free_memory",e.B)}var Al=class{constructor(e){this.g=e,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){const n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(fe(this.baseOptions,Xl,1)?.g()||fe(this.baseOptions,Xl,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=fe(i.baseOptions,Km,3);if(!r){var o=r=new Km,a=new Wm;na(o,4,Tl,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new gw,na(s,2,Tl,o)):(s=r,o=new Wm,na(s,4,Tl,o))),Gt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Ih(this,"/model.dat"),this.m(),this.I()}));if(n.modelAssetBuffer instanceof Uint8Array)Ih(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){const s=[];for(var r=0;;){const{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{Ih(this,i),this.m(),this.I()}))}return this.m(),this.I(),Promise.resolve()}I(){}da(){let e;if(this.g.da((t=>{e=_w(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.G.push(Error(i))})),this.g.La(),this.g.setGraph(e,t),this.A=void 0,s0(this)}finishProcessing(){this.g.finishProcessing(),s0(this)}close(){this.A=void 0,this.g.closeGraph()}};function rs(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Al.prototype.close=Al.prototype.close,(function(e,t){e=e.split(".");var n,i=ir;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",Al);class Ww{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function r0(e,t,n){const i=e.g;if(n=rs(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function o0(e,t){const n=e.g,i=rs(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=rs(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=rs(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.I),n.vertexAttribPointer(e.I,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Ww(n,i,s,r)}function Td(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Ad(e,t,n,i){return Td(e,t),e.h||(e.m(),e.C()),n?(e.s||(e.s=o0(e,!0)),n=e.s):(e.v||(e.v=o0(e,!1)),n=e.v),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function wc(e,t,n){return Td(e,t),e=rs(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Tc(e,t,n){Td(e,t),e.A||(e.A=rs(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Cd(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Rd=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=rs(e.createProgram(),"Failed to create WebGL program"),this.aa=r0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.Z=r0(this,this.G(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.I=e.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.aa),e.deleteShader(this.Z)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}};function Zi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Vu(e){var t=Zi(e,1);if(!t){if(t=Zi(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=uo(e);var n=Pd(e);if(Tc(n,i,__(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function __(e){let t=Zi(e,2);if(!t){const n=uo(e);t=x_(e);const i=Vu(e),s=v_(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Hu(e)}return t}function uo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=rs(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function v_(e){if(e=uo(e),!gl)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))gl=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");gl=e.R16F}return gl}function Pd(e){return e.l||(e.l=new Rd),e.l}function x_(e){const t=uo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Zi(e,2);return n||(n=wc(Pd(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Hu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var gl,nn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--a0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Zi(this,0)}ja(){return!!Zi(this,1)}P(){return!!Zi(this,2)}ia(){return(t=Zi(e=this,0))||(t=Vu(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ha(){return Vu(this)}M(){return __(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=uo(this),s=Pd(this);i.activeTexture(i.TEXTURE1),n=wc(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=v_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Tc(s,i,n),Ad(s,i,!1,(()=>{x_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Hu(this)})),Cd(s),Hu(this)}}e.push(n)}return new nn(e,this.m,this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&uo(this).deleteTexture(Zi(this,2)),a0=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.M,nn.prototype.getAsFloat32Array=nn.prototype.ha,nn.prototype.getAsUint8Array=nn.prototype.ia,nn.prototype.hasWebGLTexture=nn.prototype.P,nn.prototype.hasFloat32Array=nn.prototype.ja,nn.prototype.hasUint8Array=nn.prototype.Fa;var a0=250;function Li(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function y_(e){var t=Li(e,0);if(!t){t=fo(e);const n=Ac(e),i=new Uint8Array(e.width*e.height*4);Tc(n,t,Cl(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Cd(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Cl(e){let t=Li(e,2);if(!t){const n=fo(e);t=Rl(e);const i=Li(e,1)||y_(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Ko(e)}return t}function fo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=rs(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Ac(e){return e.l||(e.l=new Rd),e.l}function Rl(e){const t=fo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Li(e,2);return n||(n=wc(Ac(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Ko(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function l0(e){const t=fo(e);return Ad(Ac(e),t,!0,(()=>(function(n,i){const s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();const r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}var sn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--c0===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Li(this,0)}ka(){return!!Li(this,1)}P(){return!!Li(this,2)}Ca(){return y_(this)}Ba(){var e=Li(this,1);return e||(Cl(this),Rl(this),e=l0(this),Ko(this),this.g.push(e),this.j=!0),e}M(){return Cl(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){const i=fo(this),s=Ac(this);i.activeTexture(i.TEXTURE1),n=wc(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Tc(s,i,n),Ad(s,i,!1,(()=>{Rl(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ko(this)})),Cd(s),Ko(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Cl(this),Rl(this),n=l0(this),Ko(this)}e.push(n)}return new sn(e,this.ka(),this.P(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Li(this,1).close(),this.m&&fo(this).deleteTexture(Li(this,2)),c0=-1}};sn.prototype.close=sn.prototype.close,sn.prototype.clone=sn.prototype.clone,sn.prototype.getAsWebGLTexture=sn.prototype.M,sn.prototype.getAsImageBitmap=sn.prototype.Ba,sn.prototype.getAsImageData=sn.prototype.Ca,sn.prototype.hasWebGLTexture=sn.prototype.P,sn.prototype.hasImageBitmap=sn.prototype.ka,sn.prototype.hasImageData=sn.prototype.Ea;var c0=250;function bi(...e){return e.map((([t,n])=>({start:t,end:n})))}const Xw=(function(e){return class extends e{La(){this.i._registerModelResourcesGraphService()}}})((h0=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:m_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),zt(this,i||"input_audio",(r=>{zt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}da(e){Ti(this,"__graph_config__",(t=>{e(t)})),zt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),zt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){zt(this,t,(i=>{const[s,r]=n0(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){zt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){zt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){zt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){zt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){zt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){zt(this,t,(i=>{zt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){zt(this,t,(i=>{i0(this,Object.keys(e),(s=>{i0(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){zt(this,n,(s=>{zt(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){zt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){zt(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){zt(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){zt(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){zt(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){zt(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){zt(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)zt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){zt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){zt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){zt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){zt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){zt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){zt(this,t,(n=>{zt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){zt(this,n,(i=>{zt(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){zt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){zt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){zt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){zt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){zt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){zt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)zt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Ti(this,e,t),zt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){gs(this,e,t),zt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Ti(this,e,t),zt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){gs(this,e,t),zt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Ti(this,e,t),zt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){gs(this,e,t),zt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Ti(this,e,t),zt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){gs(this,e,t),zt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Ti(this,e,t),zt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){gs(this,e,t),zt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Ti(this,e,t),zt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){gs(this,e,t),zt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Ti(this,e,t),zt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){gs(this,e,t),zt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ti(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),zt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends h0{get ea(){return this.i}qa(e,t,n){zt(this,t,(i=>{const[s,r]=n0(this,e,i);this.ea._addBoundTextureAsImageToStream(i,s,r,n)}))}U(e,t){Ti(this,e,t),zt(this,e,(n=>{this.ea._attachImageListener(n)}))}ca(e,t){gs(this,e,t),zt(this,e,(n=>{this.ea._attachImageVectorListener(n)}))}}));var h0,li=class extends Xw{};async function oe(e,t,n){return(async function(i,s,r,o){return Gw(i,s,r,o)})(e,n.canvas??(m_()?void 0:document.createElement("canvas")),t,n)}function M_(e,t,n,i){if(e.T){const r=new W1;if(n?.regionOfInterest){if(!e.pa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Bt(r,1,(s.left+s.right)/2),Bt(r,2,(s.top+s.bottom)/2),Bt(r,4,s.right-s.left),Bt(r,3,s.bottom-s.top)}else Bt(r,1,.5),Bt(r,2,.5),Bt(r,4,1),Bt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Bt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[o,a]=g_(t);n=Xe(r,3)*a/o,s=Xe(r,4)*o/a,Bt(r,4,n),Bt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.T,i)}e.g.qa(t,e.aa,i??performance.now()),e.finishProcessing()}function ci(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");M_(e,t,n,e.B+1)}function Vi(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");M_(e,t,n,i)}function po(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new nn([s],n,!1,e.g.i.canvas,e.O,r,t),i?e.clone():e}var wn=class extends Al{constructor(e,t,n,i){super(e),this.g=e,this.aa=t,this.T=n,this.pa=i,this.O=new Rd}l(e,t=!0){if("runningMode"in e&&ya(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.O.close(),super.close()}};wn.prototype.close=wn.prototype.close;var qn=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Gt(e=this.h=new Mc,0,1,t=new Ne),Bt(this.h,2,.5),Bt(this.h,3,.3)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Bt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Bt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}D(e,t){return this.j={detections:[]},ci(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Vi(this,e,n,t),this.j}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect_in"),pe(e,"detections");const t=new kn;yi(t,Rw,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect_in"),ae(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=V1(r),this.j.detections.push(d_(i));Ct(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};qn.prototype.detectForVideo=qn.prototype.F,qn.prototype.detect=qn.prototype.D,qn.prototype.setOptions=qn.prototype.o,qn.createFromModelPath=async function(e,t){return oe(qn,e,{baseOptions:{modelAssetPath:t}})},qn.createFromModelBuffer=function(e,t){return oe(qn,e,{baseOptions:{modelAssetBuffer:t}})},qn.createFromOptions=function(e,t){return oe(qn,e,t)};var Ld=bi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Id=bi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Dd=bi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),S_=bi([474,475],[475,476],[476,477],[477,474]),Ud=bi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Nd=bi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),b_=bi([469,470],[470,471],[471,472],[472,469]),Fd=bi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),E_=[...Ld,...Id,...Dd,...Ud,...Nd,...Fd],w_=bi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function u0(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var He=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Gt(e=this.h=new $1,0,1,t=new Ne),this.v=new j1,Gt(this.h,0,3,this.v),this.s=new Mc,Gt(this.h,0,2,this.s),ki(this.s,4,1),Bt(this.s,2,.5),Bt(this.v,2,.5),Bt(this.h,4,.5)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return"numFaces"in e&&ki(this.s,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Bt(this.s,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Bt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Bt(this.v,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}D(e,t){return u0(this),ci(this,e,t),this.j}F(e,t,n){return u0(this),Vi(this,e,n,t),this.j}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect"),pe(e,"face_landmarks");const t=new kn;yi(t,Lw,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect"),ae(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Ca(r),this.j.faceLandmarks.push(Sc(i));Ct(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Ct(this,i)})),this.outputFaceBlendshapes&&(pe(e,"blendshapes"),ae(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=yc(r),this.j.faceBlendshapes.push(wd(i.g()??[]));Ct(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Ct(this,i)}))),this.outputFacialTransformationMatrixes&&(pe(e,"face_geometry"),ae(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=fe(Pw(r),Mw,2))&&this.j.facialTransformationMatrixes.push({rows:ei(i,1)??0??0,columns:ei(i,2)??0??0,data:Ks(i,3,Ls,$s()).slice()??[]});Ct(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Ct(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};He.prototype.detectForVideo=He.prototype.F,He.prototype.detect=He.prototype.D,He.prototype.setOptions=He.prototype.o,He.createFromModelPath=function(e,t){return oe(He,e,{baseOptions:{modelAssetPath:t}})},He.createFromModelBuffer=function(e,t){return oe(He,e,{baseOptions:{modelAssetBuffer:t}})},He.createFromOptions=function(e,t){return oe(He,e,t)},He.FACE_LANDMARKS_LIPS=Ld,He.FACE_LANDMARKS_LEFT_EYE=Id,He.FACE_LANDMARKS_LEFT_EYEBROW=Dd,He.FACE_LANDMARKS_LEFT_IRIS=S_,He.FACE_LANDMARKS_RIGHT_EYE=Ud,He.FACE_LANDMARKS_RIGHT_EYEBROW=Nd,He.FACE_LANDMARKS_RIGHT_IRIS=b_,He.FACE_LANDMARKS_FACE_OVAL=Fd,He.FACE_LANDMARKS_CONTOURS=E_,He.FACE_LANDMARKS_TESSELATION=w_;var Ai=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect",!0),Gt(e=this.j=new Z1,0,1,t=new Ne)}get baseOptions(){return fe(this.j,Ne,1)}set baseOptions(e){Gt(this.j,0,1,e)}o(e){return super.l(e)}Oa(e,t,n){const i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,ci(this,e,i??{}),!this.h)return this.s}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect"),pe(e,"stylized_image");const t=new kn;yi(t,Iw,this.j);const n=new vn;Vn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect"),ae(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Hn(e,n),this.g.U("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;const l=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*l){const c=new Uint8ClampedArray(4*l);for(let h=0;h<l;++h)c[4*h]=o[3*h],c[4*h+1]=o[3*h+1],c[4*h+2]=o[3*h+2],c[4*h+3]=255;o=new ImageData(c,a,i)}else{if(o.length!==4*l)throw Error("Unsupported channel count: "+o.length/l);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new sn([o],!1,!1,this.g.i.canvas,this.O,a,i),this.s=r=r?a.clone():a,this.h&&this.h(r),Ct(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ai.prototype.stylize=Ai.prototype.Oa,Ai.prototype.setOptions=Ai.prototype.o,Ai.createFromModelPath=function(e,t){return oe(Ai,e,{baseOptions:{modelAssetPath:t}})},Ai.createFromModelBuffer=function(e,t){return oe(Ai,e,{baseOptions:{modelAssetBuffer:t}})},Ai.createFromOptions=function(e,t){return oe(Ai,e,t)};var Od=bi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function f0(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function d0(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function p0(e,t=!0){const n=[];for(const s of e){var i=yc(s);e=[];for(const r of i.g())i=t&&ei(r,1)!=null?ei(r,1)??0:-1,e.push({score:Xe(r,2)??0,index:i,categoryName:si(r,3)??""??"",displayName:si(r,4)??""??""});n.push(e)}return n}var Ln=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Gt(e=this.j=new t_,0,1,t=new Ne),this.s=new Md,Gt(this.j,0,2,this.s),this.C=new yd,Gt(this.s,0,3,this.C),this.v=new Q1,Gt(this.s,0,2,this.v),this.h=new Dw,Gt(this.j,0,3,this.h),Bt(this.v,2,.5),Bt(this.s,4,.5),Bt(this.C,2,.5)}get baseOptions(){return fe(this.j,Ne,1)}set baseOptions(e){Gt(this.j,0,1,e)}o(e){if(ki(this.v,3,e.numHands??1),"minHandDetectionConfidence"in e&&Bt(this.v,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Bt(this.s,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Bt(this.C,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Dr,n=t,i=zu(e.cannedGesturesClassifierOptions,fe(this.h,Dr,3)?.h());Gt(n,0,2,i),Gt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&fe(this.h,Dr,3)?.g();return e.customGesturesClassifierOptions?(Gt(n=t=new Dr,0,2,i=zu(e.customGesturesClassifierOptions,fe(this.h,Dr,4)?.h())),Gt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&fe(this.h,Dr,4)?.g(),this.l(e)}Ja(e,t){return f0(this),ci(this,e,t),d0(this)}Ka(e,t,n){return f0(this),Vi(this,e,n,t),d0(this)}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect"),pe(e,"hand_gestures"),pe(e,"hand_landmarks"),pe(e,"world_hand_landmarks"),pe(e,"handedness");const t=new kn;yi(t,Uw,this.j);const n=new vn;Vn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect"),ae(n,"HAND_GESTURES:hand_gestures"),ae(n,"LANDMARKS:hand_landmarks"),ae(n,"WORLD_LANDMARKS:world_hand_landmarks"),ae(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Ca(r);const o=[];for(const a of as(i,G1,1))o.push({x:Xe(a,1)??0,y:Xe(a,2)??0,z:Xe(a,3)??0,visibility:Xe(a,4)??0});this.landmarks.push(o)}Ct(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=jr(r);const o=[];for(const a of as(i,H1,1))o.push({x:Xe(a,1)??0,y:Xe(a,2)??0,z:Xe(a,3)??0,visibility:Xe(a,4)??0});this.worldLandmarks.push(o)}Ct(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...p0(i,!1)),Ct(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...p0(i)),Ct(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function m0(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Ln.prototype.recognizeForVideo=Ln.prototype.Ka,Ln.prototype.recognize=Ln.prototype.Ja,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(e,t){return oe(Ln,e,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(e,t){return oe(Ln,e,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(e,t){return oe(Ln,e,t)},Ln.HAND_CONNECTIONS=Od;var bn=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Gt(e=this.h=new Md,0,1,t=new Ne),this.s=new yd,Gt(this.h,0,3,this.s),this.j=new Q1,Gt(this.h,0,2,this.j),ki(this.j,3,1),Bt(this.j,2,.5),Bt(this.s,2,.5),Bt(this.h,4,.5)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return"numHands"in e&&ki(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Bt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Bt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Bt(this.s,2,e.minHandPresenceConfidence??.5),this.l(e)}D(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ci(this,e,t),m0(this)}F(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Vi(this,e,n,t),m0(this)}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect"),pe(e,"hand_landmarks"),pe(e,"world_hand_landmarks"),pe(e,"handedness");const t=new kn;yi(t,Nw,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect"),ae(n,"LANDMARKS:hand_landmarks"),ae(n,"WORLD_LANDMARKS:world_hand_landmarks"),ae(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Ca(r),this.landmarks.push(Sc(i));Ct(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=jr(r),this.worldLandmarks.push(sa(i));Ct(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=yc(l);const c=[];for(const h of i.g())c.push({score:Xe(h,2)??0,index:ei(h,1)??0??-1,categoryName:si(h,3)??""??"",displayName:si(h,4)??""??""});a.push(c)}o.call(r,...a),Ct(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};bn.prototype.detectForVideo=bn.prototype.F,bn.prototype.detect=bn.prototype.D,bn.prototype.setOptions=bn.prototype.o,bn.createFromModelPath=function(e,t){return oe(bn,e,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(e,t){return oe(bn,e,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(e,t){return oe(bn,e,t)},bn.HAND_CONNECTIONS=Od;var T_=bi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function g0(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function _0(e){try{if(!e.C)return e.h;e.C(e.h)}finally{Ec(e)}}function _l(e,t){e=Ca(e),t.push(Sc(e))}var De=class extends wn{constructor(e,t){super(new li(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Gt(e=this.j=new r_,0,1,t=new Ne),this.J=new yd,Gt(this.j,0,2,this.J),this.Z=new Fw,Gt(this.j,0,3,this.Z),this.s=new Mc,Gt(this.j,0,4,this.s),this.H=new j1,Gt(this.j,0,5,this.H),this.v=new i_,Gt(this.j,0,6,this.v),this.K=new s_,Gt(this.j,0,7,this.K),Bt(this.s,2,.5),Bt(this.s,3,.3),Bt(this.H,2,.5),Bt(this.v,2,.5),Bt(this.v,3,.3),Bt(this.K,2,.5),Bt(this.J,2,.5)}get baseOptions(){return fe(this.j,Ne,1)}set baseOptions(e){Gt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Bt(this.s,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Bt(this.s,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Bt(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Bt(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Bt(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Bt(this.K,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Bt(this.J,2,e.minHandLandmarksConfidence??.5),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:n,g0(this),ci(this,e,i),_0(this)}F(e,t,n,i){const s=typeof n!="function"?n:{};return this.C=typeof n=="function"?n:i,g0(this),Vi(this,e,s,t),_0(this)}m(){var e=new Tn;Ie(e,"input_frames_image"),pe(e,"pose_landmarks"),pe(e,"pose_world_landmarks"),pe(e,"face_landmarks"),pe(e,"left_hand_landmarks"),pe(e,"left_hand_world_landmarks"),pe(e,"right_hand_landmarks"),pe(e,"right_hand_world_landmarks");const t=new kn,n=new zm;Uu(n,1,Eo("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))Ce(s,2,Qg(r));else{if(!(typeof r=="string"||r instanceof is||Ea(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Uu(s,2,Bf(r,!1),sr())}})(n,this.j.g());const i=new vn;Vn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Hl(i,8,zm,n),Re(i,"IMAGE:input_frames_image"),ae(i,"POSE_LANDMARKS:pose_landmarks"),ae(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ae(i,"FACE_LANDMARKS:face_landmarks"),ae(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ae(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ae(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ae(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Hn(e,i),bc(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{_l(s,this.h.poseLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=jr(s),o.push(sa(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Ct(this,s)})),this.outputPoseSegmentationMasks&&(ae(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),ho(this,"pose_segmentation_mask"),this.g.U("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[po(this,s,!0,!this.C)],Ct(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Ct(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{_l(s,this.h.faceLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Ct(this,s)})),this.outputFaceBlendshapes&&(pe(e,"extra_blendshapes"),ae(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=yc(s),o.push(wd(s.g()??[]))),Ct(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Ct(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{_l(s,this.h.leftHandLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=jr(s),o.push(sa(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{_l(s,this.h.rightHandLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=jr(s),o.push(sa(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Ct(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};De.prototype.detectForVideo=De.prototype.F,De.prototype.detect=De.prototype.D,De.prototype.setOptions=De.prototype.o,De.createFromModelPath=function(e,t){return oe(De,e,{baseOptions:{modelAssetPath:t}})},De.createFromModelBuffer=function(e,t){return oe(De,e,{baseOptions:{modelAssetBuffer:t}})},De.createFromOptions=function(e,t){return oe(De,e,t)},De.HAND_CONNECTIONS=Od,De.POSE_CONNECTIONS=T_,De.FACE_LANDMARKS_LIPS=Ld,De.FACE_LANDMARKS_LEFT_EYE=Id,De.FACE_LANDMARKS_LEFT_EYEBROW=Dd,De.FACE_LANDMARKS_LEFT_IRIS=S_,De.FACE_LANDMARKS_RIGHT_EYE=Ud,De.FACE_LANDMARKS_RIGHT_EYEBROW=Nd,De.FACE_LANDMARKS_RIGHT_IRIS=b_,De.FACE_LANDMARKS_FACE_OVAL=Fd,De.FACE_LANDMARKS_CONTOURS=E_,De.FACE_LANDMARKS_TESSELATION=w_;var jn=class extends wn{constructor(e,t){super(new li(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Gt(e=this.h=new o_,0,1,t=new Ne)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return Gt(this.h,0,2,zu(e,fe(this.h,_d,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},ci(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Vi(this,e,n,t),this.j}m(){var e=new Tn;Ie(e,"input_image"),Ie(e,"norm_rect"),pe(e,"classifications");const t=new kn;yi(t,Ow,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Re(n,"IMAGE:input_image"),Re(n,"NORM_RECT:norm_rect"),ae(n,"CLASSIFICATIONS:classifications"),n.o(t),Hn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){const o={classifications:as(r,bw,1).map((a=>wd(fe(a,k1,4)?.g()??[],ei(a,2)??0,si(a,3)??"")))};return Vl(lo(r,2))!=null&&(o.timestampMs=Vl(lo(r,2))??0),o})(Ew(i)),Ct(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};jn.prototype.classifyForVideo=jn.prototype.ta,jn.prototype.classify=jn.prototype.sa,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=function(e,t){return oe(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return oe(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return oe(jn,e,t)};var In=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect",!0),this.h=new a_,this.embeddings={embeddings:[]},Gt(e=this.h,0,1,t=new Ne)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){var t=this.h,n=fe(this.h,$m,2);return n=n?n.clone():new $m,e.l2Normalize!==void 0?ya(n,1,e.l2Normalize):"l2Normalize"in e&&Ce(n,1),e.quantize!==void 0?ya(n,2,e.quantize):"quantize"in e&&Ce(n,2),Gt(t,0,2,n),this.l(e)}za(e,t){return ci(this,e,t),this.embeddings}Aa(e,t,n){return Vi(this,e,n,t),this.embeddings}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect"),pe(e,"embeddings_out");const t=new kn;yi(t,Bw,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect"),ae(n,"EMBEDDINGS:embeddings_out"),n.o(t),Hn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Aw(i),this.embeddings=(function(r){return{embeddings:as(r,Tw,1).map((o=>{const a={headIndex:ei(o,3)??0??-1,headName:si(o,4)??""??""};if(s1(o,jm,Ah(o,1))!==void 0)o=Ks(o=fe(o,jm,Ah(o,1)),1,Ls,$s()),a.floatEmbedding=o.slice();else{const l=new Uint8Array(0);a.quantizedEmbedding=fe(o,ww,Ah(o,2))?.oa()?.h()??l}return a})),timestampMs:Vl(lo(r,2))??0}})(i),Ct(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};In.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=t0(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=t0(Qm(e.quantizedEmbedding),Qm(t.quantizedEmbedding))}return e},In.prototype.embedForVideo=In.prototype.Aa,In.prototype.embed=In.prototype.za,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(e,t){return oe(In,e,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(e,t){return oe(In,e,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(e,t){return oe(In,e,t)};var Gu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function v0(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function x0(e){try{const t=new Gu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Ec(e)}}Gu.prototype.close=Gu.prototype.close;var Sn=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Ed,this.v=new l_,Gt(this.h,0,3,this.v),Gt(e=this.h,0,1,t=new Ne)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Ce(this.h,2,Eo(e.displayNamesLocale)):"displayNamesLocale"in e&&Ce(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}I(){(function(e){const t=as(e.da(),vn,1).filter((n=>(si(n,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.s=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(fe(t[0],kn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.s[Number(i)]=si(n,1)??""}))})(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,v0(this),ci(this,e,i),x0(this)}Ma(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,v0(this),Vi(this,e,s,t),x0(this)}Da(){return this.s}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect");const t=new kn;yi(t,h_,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect"),n.o(t),Hn(e,n),bc(this,e),this.outputConfidenceMasks&&(pe(e,"confidence_masks"),ae(n,"CONFIDENCE_MASKS:confidence_masks"),ho(this,"confidence_masks"),this.g.ca("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>po(this,r,!0,!this.j))),Ct(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ct(this,i)}))),this.outputCategoryMask&&(pe(e,"category_mask"),ae(n,"CATEGORY_MASK:category_mask"),ho(this,"category_mask"),this.g.U("category_mask",((i,s)=>{this.categoryMask=po(this,i,!1,!this.j),Ct(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ct(this,i)}))),pe(e,"quality_scores"),ae(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ct(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Sn.prototype.getLabels=Sn.prototype.Da,Sn.prototype.segmentForVideo=Sn.prototype.Ma,Sn.prototype.segment=Sn.prototype.segment,Sn.prototype.setOptions=Sn.prototype.o,Sn.createFromModelPath=function(e,t){return oe(Sn,e,{baseOptions:{modelAssetPath:t}})},Sn.createFromModelBuffer=function(e,t){return oe(Sn,e,{baseOptions:{modelAssetBuffer:t}})},Sn.createFromOptions=function(e,t){return oe(Sn,e,t)};var Wu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Wu.prototype.close=Wu.prototype.close;var Yw=class extends Dt{constructor(e){super(e)}},Ur=[0,We,-2],Yl=[0,Ki,-3,Ue,Ki,-1],y0=[0,Yl],M0=[0,Yl,We,-1],Dh=class extends Dt{constructor(e){super(e)}},S0=[0,Ki,-1,Ue],qw=class extends Dt{constructor(e){super(e)}},b0=class extends Dt{constructor(e){super(e)}},Xu=[1,2,3,4,5,6,7,8,9,10,14,15],A_=class extends Dt{constructor(e){super(e)}};A_.prototype.g=xc([0,Je,[0,Xu,Me,Yl,Me,[0,Yl,Ur],Me,y0,Me,[0,y0,Ur],Me,S0,Me,[0,Ki,-3,Ue,ri],Me,[0,Ki,-3,Ue],Me,[0,ve,Ki,-2,Ue,We,Ue,-1,2,Ki,Ur],Me,M0,Me,[0,M0,Ur],Ki,Ur,ve,Me,[0,Ki,-3,Ue,Ur,-1],Me,[0,Je,S0]],ve,[0,ve,We,-1,Ue]]);var Ci=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Ed,this.s=new l_,Gt(this.h,0,3,this.s),Gt(e=this.h,0,1,t=new Ne)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.B+1,i=new A_;const r=new b0;var o=new Yw;if(ki(o,1,255),Gt(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new Dh;ya(a,3,!0),Bt(a,1,t.keypoint.x),Bt(a,2,t.keypoint.y),na(r,5,Xu,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new qw,t.scribble))ya(t=new Dh,3,!0),Bt(t,1,a.x),Bt(t,2,a.y),Hl(o,1,Dh,t);na(r,15,Xu,o)}Hl(i,1,b0,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),ci(this,e,s);t:{try{const c=new Wu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var l=c;break t}this.j(c)}finally{Ec(this)}l=void 0}return l}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"roi_in"),Ie(e,"norm_rect_in");const t=new kn;yi(t,h_,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Re(n,"IMAGE:image_in"),Re(n,"ROI:roi_in"),Re(n,"NORM_RECT:norm_rect_in"),n.o(t),Hn(e,n),bc(this,e),this.outputConfidenceMasks&&(pe(e,"confidence_masks"),ae(n,"CONFIDENCE_MASKS:confidence_masks"),ho(this,"confidence_masks"),this.g.ca("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>po(this,r,!0,!this.j))),Ct(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ct(this,i)}))),this.outputCategoryMask&&(pe(e,"category_mask"),ae(n,"CATEGORY_MASK:category_mask"),ho(this,"category_mask"),this.g.U("category_mask",((i,s)=>{this.categoryMask=po(this,i,!1,!this.j),Ct(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ct(this,i)}))),pe(e,"quality_scores"),ae(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ct(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ci.prototype.segment=Ci.prototype.segment,Ci.prototype.setOptions=Ci.prototype.o,Ci.createFromModelPath=function(e,t){return oe(Ci,e,{baseOptions:{modelAssetPath:t}})},Ci.createFromModelBuffer=function(e,t){return oe(Ci,e,{baseOptions:{modelAssetBuffer:t}})},Ci.createFromOptions=function(e,t){return oe(Ci,e,t)};var $n=class extends wn{constructor(e,t){super(new li(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Gt(e=this.h=new u_,0,1,t=new Ne)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Ce(this.h,2,Eo(e.displayNamesLocale)):"displayNamesLocale"in e&&Ce(this.h,2),e.maxResults!==void 0?ki(this.h,3,e.maxResults):"maxResults"in e&&Ce(this.h,3),e.scoreThreshold!==void 0?Bt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Ce(this.h,4),e.categoryAllowlist!==void 0?Gl(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Ce(this.h,5),e.categoryDenylist!==void 0?Gl(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Ce(this.h,6),this.l(e)}D(e,t){return this.j={detections:[]},ci(this,e,t),this.j}F(e,t,n){return this.j={detections:[]},Vi(this,e,n,t),this.j}m(){var e=new Tn;Ie(e,"input_frame_gpu"),Ie(e,"norm_rect"),pe(e,"detections");const t=new kn;yi(t,zw,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),Re(n,"IMAGE:input_frame_gpu"),Re(n,"NORM_RECT:norm_rect"),ae(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=V1(r),this.j.detections.push(d_(i));Ct(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};$n.prototype.detectForVideo=$n.prototype.F,$n.prototype.detect=$n.prototype.D,$n.prototype.setOptions=$n.prototype.o,$n.createFromModelPath=async function(e,t){return oe($n,e,{baseOptions:{modelAssetPath:t}})},$n.createFromModelBuffer=function(e,t){return oe($n,e,{baseOptions:{modelAssetBuffer:t}})},$n.createFromOptions=function(e,t){return oe($n,e,t)};var Yu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function E0(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function w0(e){try{const t=new Yu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.s)return t;e.s(t)}finally{Ec(e)}}Yu.prototype.close=Yu.prototype.close;var Dn=class extends wn{constructor(e,t){super(new li(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Gt(e=this.h=new f_,0,1,t=new Ne),this.v=new s_,Gt(this.h,0,3,this.v),this.j=new i_,Gt(this.h,0,2,this.j),ki(this.j,4,1),Bt(this.j,2,.5),Bt(this.v,2,.5),Bt(this.h,4,.5)}get baseOptions(){return fe(this.h,Ne,1)}set baseOptions(e){Gt(this.h,0,1,e)}o(e){return"numPoses"in e&&ki(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Bt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Bt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Bt(this.v,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}D(e,t,n){const i=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:n,E0(this),ci(this,e,i),w0(this)}F(e,t,n,i){const s=typeof n!="function"?n:{};return this.s=typeof n=="function"?n:i,E0(this),Vi(this,e,s,t),w0(this)}m(){var e=new Tn;Ie(e,"image_in"),Ie(e,"norm_rect"),pe(e,"normalized_landmarks"),pe(e,"world_landmarks"),pe(e,"segmentation_masks");const t=new kn;yi(t,Vw,this.h);const n=new vn;Vn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Re(n,"IMAGE:image_in"),Re(n,"NORM_RECT:norm_rect"),ae(n,"NORM_LANDMARKS:normalized_landmarks"),ae(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Hn(e,n),bc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Ca(r),this.landmarks.push(Sc(i));Ct(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Ct(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=jr(r),this.worldLandmarks.push(sa(i));Ct(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Ct(this,i)})),this.outputSegmentationMasks&&(ae(n,"SEGMENTATION_MASK:segmentation_masks"),ho(this,"segmentation_masks"),this.g.ca("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>po(this,r,!0,!this.s))),Ct(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Ct(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Dn.prototype.detectForVideo=Dn.prototype.F,Dn.prototype.detect=Dn.prototype.D,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(e,t){return oe(Dn,e,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(e,t){return oe(Dn,e,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(e,t){return oe(Dn,e,t)},Dn.POSE_CONNECTIONS=T_;const C_=Object.freeze({rotateSensitivity:6,zoomRate:1.3,deadZoneX:.001,deadZoneY:.001,cursorSmoothing:.93,pointerJumpThreshold:.24,homeBand:.012,resetTravel:.02,resetRearm:.16,gestureRest:.2,poseDwell:.16,horizontalTiltEnter:.4,horizontalTiltExit:.55,fingerOpen:1.15,fingerFold:.95,okPinchEnter:.22,okIndexMax:1.2,okOtherFingerEnter:1.15,okHold:.18,waveAmplitude:.035,waveReversals:1,waveWindow:1.4,motionWindow:.18,motionTravelX:.022,motionTravelY:.022}),jw=[[6,8],[10,12],[14,16],[18,20]];function Ji(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function $r(e){return e&&Number.isFinite(e.x)&&Number.isFinite(e.y)}function T0(e){return{hasHand:!1,mode:"idle",rotate:0,pan:0,zoom:1,openness:0,pointerActive:!1,resetting:!1,paused:!1,oneFinger:!1,twoFinger:!1,ok:!1,okTriggered:!1,okHeld:0,waveTriggered:!1,hadHand:e}}function $w(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0];if(!$r(t))return null;let n=0,i=0;for(const[s,r]of jw){const o=e[s],a=e[r];if(!$r(o)||!$r(a))return null;const l=Ji(t,o);l<1e-4||(n+=Ji(t,a)/l,i+=1)}return i===0?null:n/i}function Kw(e){if(!Array.isArray(e)||e.length<21)return null;const t=e[0],n=e[6],i=e[8];if(!$r(t)||!$r(n)||!$r(i))return null;const s=Ji(t,n);return s<1e-4?null:Ji(t,i)/s}class Zw{constructor(t={}){this.options={...C_,...t},this.reset()}reset(){this.tracking=!1,this.cursorX=0,this.cursorY=0,this.lastX=0,this.lastY=0,this.okHoldSeconds=0,this.okLatched=!1,this.pointerAxis=null,this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1,this.handHorizontal=!1,this.stillSeconds=0,this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,this.motionClock=0,this.motionHistory=[],this.intentX=!1,this.intentY=!1,this.zoomStillSeconds=0,this.zoomPoseType=0,this.sourceType=0}update(t,n=1/30){if(!Array.isArray(t)||t.length<21){const Z=this.tracking;return this.reset(),T0(Z)}const i=$w(t),s=Kw(t);if(i===null||s===null){const Z=this.tracking;return this.reset(),T0(Z)}const r=Math.max(1/240,Math.min(.12,n));this.motionClock+=r;const o=t[0],a=Ji(o,t[9]),l=a>1e-4?Ji(t[4],t[8])/a:1/0,c=[[10,12],[14,16],[18,20]].map(([Z,gt])=>Ji(o,t[Z])>1e-4?Ji(o,t[gt])/Ji(o,t[Z]):0),h=c.filter(Z=>Z>this.options.okOtherFingerEnter).length,u=l<this.options.okPinchEnter&&s<this.options.okIndexMax&&h>=2;this.okHoldSeconds=u?this.okHoldSeconds+r:0,u||(this.okLatched=!1);const d=u&&this.okHoldSeconds>=this.options.okHold&&!this.okLatched;d&&(this.okLatched=!0);const f=s>this.options.fingerOpen,g=c[0]>this.options.fingerOpen,_=c[0]<this.options.fingerFold,m=c[1]<this.options.fingerFold,p=c[2]<this.options.fingerFold,M=f&&_&&m&&p,y=f&&g&&m&&p,v=s<this.options.fingerFold&&_&&m&&p,A=M?1:v?2:0;this.handHorizontal=!1;const T=t[8],C=1-(T.x+t[12].x)/2,D=[o,t[5],t[9],t[13],t[17]],E=D.reduce((Z,gt)=>Z+gt.y,0)/D.length,S=1-T.x,I=E,z=this._updateWave(C,y&&!u,r);if(!this.tracking)return this.tracking=!0,this.cursorX=S,this.cursorY=I,this.lastX=S,this.lastY=I,this.motionHistory=[{t:this.motionClock,x:S,y:I}],this.zoomPoseType=A,this._result({mode:u?"ok":"idle",openness:i,okNow:u,okTriggered:d,oneFinger:M,twoFinger:y,waveTriggered:z});const X=this.options.cursorSmoothing;this.cursorX+=(S-this.cursorX)*X,this.cursorY+=(I-this.cursorY)*X;const Q=this.cursorX-this.lastX,B=this.cursorY-this.lastY,H=Math.abs(Q)>this.options.deadZoneX,q=Math.abs(B)>this.options.deadZoneY,V=H||q,st=Math.abs(Q)>this.options.pointerJumpThreshold||Math.abs(B)>this.options.pointerJumpThreshold;this.motionHistory.push({t:this.motionClock,x:this.cursorX,y:this.cursorY});const at=this.motionClock-this.options.motionWindow;for(;this.motionHistory.length>1&&this.motionHistory[0].t<at;)this.motionHistory.shift();const ct=this.motionHistory[0];this.intentX=Math.abs(this.cursorX-ct.x)>=this.options.motionTravelX,this.intentY=Math.abs(this.cursorY-ct.y)>=this.options.motionTravelY;let vt="idle",Tt=0,qt=0,jt=1;const K=this.intentX||this.intentY;if(u)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(st)this._resetMotion(),this.stillSeconds=0,this.motionHistory=[];else if(V){if(this.stillSeconds=0,this.pointerAxis===null){const gt=this.intentX&&H,At=this.intentY&&q;if(gt||At){const wt=Math.abs(this.cursorX-ct.x),Jt=Math.abs(this.cursorY-ct.y);gt&&!At?this.pointerAxis="x":At&&!gt?this.pointerAxis="y":this.pointerAxis=wt/this.options.motionTravelX>=Jt/this.options.motionTravelY?"x":"y"}}this.pointerAxis==="x"?H&&(vt="rotate",Tt=Q*this.options.rotateSensitivity):this.pointerAxis==="y"&&q&&(qt=B-Math.sign(B)*this.options.deadZoneY,vt="pan"),(this.pointerAxis==="x"?this.intentX:this.pointerAxis==="y"&&this.intentY)||(vt="idle",Tt=0,qt=0)}else this.stillSeconds+=r,this.rotateReturning&&this.stillSeconds>=this.options.resetRearm&&(this._clearRotationSegment(),this.pointerAxis=null),this.stillSeconds>=this.options.gestureRest&&(this.pointerAxis=null);return A===0||A!==this.zoomPoseType||this.handHorizontal||u||st||K?this.zoomStillSeconds=0:(this.zoomStillSeconds+=r,this.zoomStillSeconds>=this.options.poseDwell&&(A===1?(jt=Math.exp(this.options.zoomRate*r),vt="zoom-in"):(jt=Math.exp(-this.options.zoomRate*r),vt="zoom-out"))),this.zoomPoseType=A,this.lastX=this.cursorX,this.lastY=this.cursorY,u&&(vt="ok",Tt=0,qt=0,jt=1,this._resetMotion(),this.stillSeconds=0,this.zoomStillSeconds=0),this._result({mode:vt,rotate:Tt,pan:qt,zoom:jt,openness:i,okNow:u,okTriggered:d,oneFinger:M,twoFinger:y,waveTriggered:z})}_updateWave(t,n,i){if(!n)return this.waveDirection=0,this.waveExtreme=null,this.waveReversals=0,this.waveElapsed=0,this.waveLatched=!1,this.waveTriggered=!1,!1;this.waveDirection!==0&&(this.waveElapsed+=i,this.waveElapsed>this.options.waveWindow&&(this.waveDirection=0,this.waveExtreme=t,this.waveReversals=0,this.waveElapsed=0)),this.waveExtreme===null&&(this.waveExtreme=t),this.waveDirection===0?(this.waveElapsed=0,t-this.waveExtreme>=this.options.waveAmplitude?(this.waveDirection=1,this.waveExtreme=t):this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t)):this.waveDirection===1?t>this.waveExtreme?this.waveExtreme=t:this.waveExtreme-t>=this.options.waveAmplitude&&(this.waveDirection=-1,this.waveExtreme=t,this.waveReversals+=1):t<this.waveExtreme?this.waveExtreme=t:t-this.waveExtreme>=this.options.waveAmplitude&&(this.waveDirection=1,this.waveExtreme=t,this.waveReversals+=1);const s=this.waveReversals>=this.options.waveReversals&&!this.waveLatched;return s&&(this.waveLatched=!0),this.waveTriggered=s,s}_rotateFromHorizontal(){if(this.rotateReturning)return this.lastSwipeOffset=this.swipeHomeX===null?0:this.cursorX-this.swipeHomeX,0;this.swipeHomeX===null&&(this.swipeHomeX=this.lastX,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0);const t=this.cursorX-this.swipeHomeX;let n=0;if(this.swipeDirection===0)Math.abs(t)>this.options.homeBand&&(this.swipeDirection=Math.sign(t),this.swipeExtreme=Math.abs(t),n=t*this.options.rotateSensitivity);else{const i=t*this.swipeDirection;i>this.swipeExtreme?(n=(i-this.swipeExtreme)*this.options.rotateSensitivity*this.swipeDirection,this.swipeExtreme=i):(this.swipeExtreme-i>=this.options.resetTravel||Math.abs(t)<=this.options.homeBand)&&(this.rotateReturning=!0)}return this.lastSwipeOffset=t,n}_clearRotationSegment(){this.swipeHomeX=null,this.swipeDirection=0,this.swipeExtreme=0,this.lastSwipeOffset=0,this.rotateReturning=!1}_resetMotion(){this.pointerAxis=null,this._clearRotationSegment()}_result({mode:t,rotate:n=0,pan:i=0,zoom:s=1,openness:r,okNow:o,okTriggered:a,oneFinger:l,twoFinger:c,waveTriggered:h=!1}){return{hasHand:!0,mode:t,rotate:n,pan:i,zoom:s,openness:r,pointerActive:!0,resetting:this.rotateReturning,paused:this.handHorizontal&&t==="idle",oneFinger:!!l,twoFinger:!!c,ok:o,okTriggered:a,okHeld:this.okHoldSeconds,waveTriggered:!!h,hadHand:!1}}}function Jw(e){const t=Array.isArray(e?.landmarks)?e.landmarks:[],n=Array.isArray(e?.handedness)?e.handedness:Array.isArray(e?.handednesses)?e.handednesses:[];let i=null,s=-1/0;for(let r=0;r<t.length;r+=1){const o=Array.isArray(n[r])?n[r]:[];for(const a of o){if(!a||String(a.categoryName||"").toLowerCase()!=="right")continue;const l=Number.isFinite(a.score)?a.score:1;l>s&&(i=t[r],s=l)}}return i}const Qw=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],tT=16;function Uh(e,t){const n=new Error(e);return n.code=t,n}function R_(e){if(!e)return"摄像头暂时无法使用，请稍后再试。";if(e.code==="gesture-model")return"手势模型没有加载成功，请刷新页面再试，或先用下方按钮和拖动来操作。";if(e.code==="camera-unsupported")return"这个浏览器不支持调用摄像头，请换用较新的 Edge 或 Chrome。";switch(e.name){case"NotAllowedError":case"PermissionDeniedError":case"SecurityError":return"摄像头权限没有开启。允许浏览器使用摄像头后再试一次。";case"NotFoundError":case"DevicesNotFoundError":return"没有找到可用的摄像头。";case"NotReadableError":case"TrackStartError":return"摄像头正被其他程序占用，关掉它后再试一次。";case"OverconstrainedError":return"摄像头不支持当前分辨率，换一个摄像头试试。";case"AbortError":return"摄像头启动被中断了，再试一次。";default:return"摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。"}}class eT{constructor({video:t,canvas:n,onFrame:i,onPhase:s,onVideoSize:r,onError:o}){this.video=t,this.canvas=n,this.ctx=n.getContext("2d"),this.onFrame=i||(()=>{}),this.onPhase=s||(()=>{}),this.onVideoSize=r||(()=>{}),this.onError=o||(()=>{}),this.mapper=new Zw,this.running=!1,this.starting=!1,this.phase="idle",this.stream=null,this.model=null,this.vision=null,this.delegate=null,this.modelPromise=null,this.recovering=!1,this.startPromise=null,this.session=0,this.lastDetectAt=0,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.videoWidth=0,this.videoHeight=0,this.previewEnabled=!0,this.handedness="right",this._onVideoMetadata=this.handleVideoMetadata.bind(this),this.video.addEventListener("loadedmetadata",this._onVideoMetadata)}get active(){return this.running}handleVideoMetadata(){const t=this.video.videoWidth||640,n=this.video.videoHeight||480;t===this.videoWidth&&n===this.videoHeight||(this.videoWidth=t,this.videoHeight=n,this.canvas.width=t,this.canvas.height=n,this.onVideoSize(t,n))}async createModel(t){const n={baseOptions:{modelAssetPath:new URL("models/hand_landmarker.task",document.baseURI).href,delegate:t},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55};return bn.createFromOptions(this.vision,n)}prepareModel(){return this.model?Promise.resolve(this.model):this.modelPromise?this.modelPromise:(this.modelPromise=(async()=>{try{if(!this.vision){const t=new URL("mediapipe/wasm/",document.baseURI).href;this.vision=await Ws.forVisionTasks(t)}try{this.model=await this.createModel("GPU"),this.delegate="GPU"}catch{this.model=await this.createModel("CPU"),this.delegate="CPU"}return this.model}catch(t){throw this.modelPromise=null,Uh(t?.message||"gesture model failed","gesture-model")}})(),this.modelPromise)}async recoverToCpu(){if(this.recovering||this.delegate==="CPU"||!this.vision)return;this.recovering=!0;const t=this.session;try{const n=await this.createModel("CPU");if(t!==this.session){n.close?.();return}const i=this.model;this.model=n,this.delegate="CPU",i?.close?.(),this.mapper.reset(),this.lastDetectAt=0}catch(n){t===this.session&&this.onError(Uh(n?.message||"gesture model failed","gesture-model"))}finally{this.recovering=!1}}async start(){if(this.running)return;if(this.starting&&this.startPromise)return this.startPromise;this.session+=1;const t=this.session;return this.starting=!0,this.phase="requesting",this.onPhase("requesting"),this.startPromise=(async()=>{let n=null;try{if(!navigator.mediaDevices?.getUserMedia)throw Uh("getUserMedia unavailable","camera-unsupported");if(n=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:60,max:60}}}),t!==this.session){n.getTracks().forEach(i=>i.stop());return}if(this.stream=n,this.video.srcObject=n,this.video.muted=!0,this.video.playsInline=!0,await this.video.play(),t!==this.session||(this.phase="loading",this.onPhase("loading"),await this.prepareModel(),t!==this.session))return;this.mapper.reset(),this.lastDetectAt=0,this.lastVideoTime=-1,this.lastMapAt=0,this.lastHandPresent=!1,this.hasDrawn=!1,this.running=!0,this.starting=!1,this.phase="active",this.onPhase("active")}catch(i){if(n?.getTracks?.().forEach(s=>s.stop()),this.stream===n&&(this.stream=null),this.video.srcObject===n&&(this.video.srcObject=null),t===this.session)throw this.starting=!1,this.phase="error",this.onPhase("error",i),i}finally{t===this.session&&(this.startPromise=null)}})(),this.startPromise}stop(){this.session+=1,this.running=!1,this.starting=!1,this.startPromise=null,this.phase="stopped",this.mapper.reset(),this.stream?.getTracks?.().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.clearOverlay(),this.onPhase("stopped")}clearOverlay(){!this.ctx||!this.canvas.width||!this.canvas.height||(this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.lastHandPresent=!1,this.hasDrawn=!1)}setPreviewEnabled(t){this.previewEnabled=!!t,this.previewEnabled||this.clearOverlay()}update(t){if(!this.running||this.recovering||!this.model)return;const n=this.video;if(n.readyState<2||n.videoWidth===0||t-this.lastDetectAt<tT||(this.lastDetectAt=t,n.currentTime===this.lastVideoTime))return;this.lastVideoTime=n.currentTime;let i;try{i=this.model.detectForVideo(n,t)}catch{this.delegate==="GPU"&&this.recoverToCpu();return}const s=Jw(i),r=this.lastMapAt?(t-this.lastMapAt)/1e3:1/30;this.lastMapAt=t;const o=this.mapper.update(s,r);this.previewEnabled&&this.drawPreview(s,o),this.onFrame(o,i)}drawPreview(t,n){const i=this.ctx,s=this.canvas.width,r=this.canvas.height;if(!i||!s||!r)return;if(!t){(this.lastHandPresent||this.hasDrawn)&&(i.clearRect(0,0,s,r),this.hasDrawn=!1),this.lastHandPresent=!1;return}this.hasDrawn=!0,this.lastHandPresent=!0,i.clearRect(0,0,s,r);const o=Math.max(1,s/640),a=h=>h.x*s,l=h=>h.y*r;i.save(),i.lineCap="round",i.lineJoin="round",i.shadowColor="rgba(255, 191, 94, 0.85)",i.shadowBlur=9*o,i.lineWidth=2.4*o;for(const[h,u]of Qw){const d=t[h],f=t[u];!d||!f||(i.strokeStyle="rgba(255, 235, 199, 0.72)",i.beginPath(),i.moveTo(a(d),l(d)),i.lineTo(a(f),l(f)),i.stroke())}const c=n.mode==="ok"||n.mode==="zoom-in"?"#ffd27a":n.mode==="zoom-out"?"#ff9bc9":n.mode==="pan"?"#a8f2c8":n.mode==="rotate"?"#9fe8ff":"#ffe1ae";if(i.strokeStyle=c,i.lineWidth=2*o,i.shadowColor=c,t.forEach((h,u)=>{const d=(u===4||u===8?5.2:u===0?4.6:3.2)*o;i.beginPath(),i.arc(a(h),l(h),d,0,Math.PI*2),i.fillStyle=u===4||u===8?c:"rgba(255, 246, 230, 0.94)",i.fill()}),n.pointerActive){const h=t[8];i.strokeStyle=c,i.globalAlpha=.9,i.lineWidth=1.7*o,i.beginPath(),i.arc(a(h),l(h),12*o,0,Math.PI*2),i.stroke()}i.restore()}}const nT="starry-christmas-tree",iT=2,mo="photos",go="videos";let Nr=null;function Bd(){return Nr||(typeof indexedDB>"u"?Promise.reject(new Error("IndexedDB is not available")):(Nr=new Promise((e,t)=>{const n=indexedDB.open(nT,iT);n.onupgradeneeded=()=>{const i=n.result;i.objectStoreNames.contains(mo)||i.createObjectStore(mo,{keyPath:"id"}).createIndex("createdAt","createdAt"),i.objectStoreNames.contains(go)||i.createObjectStore(go,{keyPath:"id"})},n.onsuccess=()=>{const i=n.result;i.onversionchange=()=>{i.close(),Nr=null},e(i)},n.onerror=()=>t(n.error||new Error("Unable to open photo store")),n.onblocked=()=>t(new Error("Photo store is blocked"))}).catch(e=>{throw Nr=null,e}),Nr))}function P_(e,t,n){return Bd().then(i=>new Promise((s,r)=>{const o=i.transaction(t,e);let a;try{a=n(t.map(l=>o.objectStore(l)))}catch(l){r(l);return}o.oncomplete=()=>s(a),o.onerror=()=>r(o.error||new Error("Photo store error")),o.onabort=()=>r(o.error||new Error("Photo store aborted"))}))}async function sT(){let e=[];try{const t=await Bd();e=await new Promise((n,i)=>{const s=t.transaction(mo,"readonly"),r=s.objectStore(mo).getAll();r.onsuccess=()=>n(r.result||[]),r.onerror=()=>i(r.error||new Error("Unable to read photos")),s.onerror=()=>i(s.error||new Error("Photo store error"))})}catch{e=[]}return e.filter(t=>t&&typeof t.src=="string").sort((t,n)=>(t.createdAt||0)-(n.createdAt||0))}async function rT(e){try{const t=await Bd(),n=await new Promise((i,s)=>{const r=t.transaction(go,"readonly"),o=r.objectStore(go).get(e);o.onsuccess=()=>i(o.result||null),o.onerror=()=>s(o.error||new Error("Unable to read video")),r.onerror=()=>s(r.error||new Error("Video store error"))});return n&&n.blob instanceof Blob?n.blob:null}catch{return null}}function oT(e){const t={id:e.id,caption:e.caption,src:e.src,station:e.station,createdAt:e.createdAt||Date.now(),kind:e.kind==="video"?"video":"photo"};return e.placement&&Number.isFinite(e.placement.angle)&&Number.isFinite(e.placement.y)&&(t.placement={angle:e.placement.angle,y:e.placement.y}),P_("readwrite",[mo,go],([n,i])=>(n.put(t),t.kind==="video"?e.videoBlob instanceof Blob&&i.put({id:t.id,type:e.videoBlob.type||"video/mp4",blob:e.videoBlob}):i.delete(t.id),t))}function L_(e){return P_("readwrite",[mo,go],([t,n])=>(t.delete(e),n.delete(e),!0))}const Ot=e=>document.querySelector(e),N={stage:Ot("#stage"),boot:Ot("#boot"),entrance:Ot("#entrance"),entranceError:Ot("#entrance-error"),enterCamera:Ot("#enter-camera"),enterBrowse:Ot("#enter-browse"),btnUpload:Ot("#btn-upload"),btnManage:Ot("#btn-manage"),btnFullscreen:Ot("#btn-fullscreen"),fileInput:Ot("#file-input"),photoCount:Ot("#photo-count"),stageHint:Ot("#stage-hint"),prevStation:Ot("#prev-station"),nextStation:Ot("#next-station"),zoomOut:Ot("#zoom-out"),zoomIn:Ot("#zoom-in"),zoomReadout:Ot("#zoom-readout"),cameraPanel:Ot("#camera-panel"),cameraIdle:Ot("#camera-idle"),cameraLoading:Ot("#camera-loading"),cameraLoadingTitle:Ot("#camera-loading-title"),cameraLoadingText:Ot("#camera-loading-text"),cameraLive:Ot("#camera-live"),camStatus:Ot("#cam-status"),camMedia:Ot("#cam-media"),camVideo:Ot("#cam-video"),camCanvas:Ot("#cam-canvas"),cameraError:Ot("#camera-error"),cameraErrorText:Ot("#camera-error-text"),startCamera:Ot("#start-camera"),stopCamera:Ot("#stop-camera"),retryCamera:Ot("#retry-camera"),dismissCameraError:Ot("#dismiss-camera-error"),gestureSelection:Ot("#gesture-selection"),gestureThumb:Ot("#gesture-thumb"),gestureSelectionLabel:Ot("#gesture-selection-label"),gestureSelectionHint:Ot("#gesture-selection-hint"),gestureSelectionStop:Ot("#gesture-selection-stop"),lightbox:Ot("#lightbox"),lightboxViewport:Ot(".lb-media-viewport"),lightboxImg:Ot("#lightbox-img"),lightboxVideo:Ot("#lightbox-video"),lightboxCaption:Ot("#lightbox-caption"),lightboxCount:Ot("#lightbox-count"),lightboxStation:Ot("#lightbox-station"),lightboxClose:Ot("#lightbox-close"),lightboxPrev:Ot("#lightbox-prev"),lightboxNext:Ot("#lightbox-next"),lightboxDelete:Ot("#lightbox-delete"),manageModal:Ot("#manage-modal"),manageList:Ot("#manage-list"),manageSummary:Ot("#manage-summary"),manageClose:Ot("#manage-close"),manageCancel:Ot("#manage-cancel"),manageSelectAll:Ot("#manage-select-all"),manageDelete:Ot("#manage-delete"),dropOverlay:Ot("#drop-overlay"),toast:Ot("#toast"),fatal:Ot("#fatal"),fatalText:Ot("#fatal-text")},L={photos:[],stationCount:4,activeStation:0,uiStationCount:0,entranceOpen:!0,cameraPhase:"idle",cameraError:null,lightboxPhotoId:null,lightboxReturnFocus:null,lightboxVideoToken:0,lightboxZoom:1,lightboxPanX:0,lightboxPanY:0,lightboxDrag:null,gestureRotationAccum:0,gestureRotationSign:0,gestureCooldownUntil:0,manageSelection:new Set,manageOpen:!1,uploadBusy:!1,persistFailed:!1,hintDismissed:!1,gestureLabel:"",selectedPhotoId:null,debug:new URLSearchParams(window.location.search).has("debug")};let se=null,On=null,A0=null,qu=null,As=null,Kr=null,Qs=null,ra=0,C0=!1;const aT=4,lT=450,ql=Yt/16;function Gn(e){return L.photos.find(t=>t.id===e)||null}function rn(e,t=3400){N.toast&&(window.clearTimeout(A0),N.toast.textContent=e,N.toast.classList.add("is-visible"),A0=window.setTimeout(()=>{N.toast.classList.remove("is-visible")},t))}function cn(){L.hintDismissed||(L.hintDismissed=!0,N.stageHint.classList.add("is-hidden"),window.clearTimeout(qu))}function cT(){window.clearTimeout(qu),!L.hintDismissed&&(qu=window.setTimeout(()=>cn(),12e3))}function I_(){const e=L.photos.length;N.photoCount.textContent=`${e} 颗回忆星`}function D_(e){const t=Math.round(e*100);N.zoomReadout.textContent=`${t}%`,N.zoomReadout.classList.toggle("is-custom",t!==100),N.zoomReadout.setAttribute("aria-label",`当前视图放大 ${t}%，点击恢复 100%`)}function U_(e,t){I_(),L.lightboxPhotoId&&z_()}function hT(e,t){L.activeStation=e,L.stationCount=t,U_()}function uT(e){D_(e)}function fT(e){Hd(e)}function R0(e,t,n){if(!se||!t)return;const i=Gn(e);if(!i||!Number.isFinite(t.angle)||!Number.isFinite(t.y))return;const s=Zs(t.angle,Yt),r=gn(t.y,1.55,7.4);i.placement={angle:s,y:r},i.station=Dg(s,L.stationCount),se.movePhotoCard(i),n&&!i.sample&&zd(i).then(o=>{o||(L.persistFailed=!0,rn("新位置没保存成功，刷新后这段回忆会回到原处"))})}function lr(){se&&se.setInputEnabled(!L.entranceOpen&&!L.lightboxPhotoId&&!L.manageOpen)}function ju(){const e=L.photos.length,t=L.manageSelection.size;N.manageSummary.textContent=e===0?"现在还没有回忆星，回到树上添加照片或视频吧。":t>0?`已选 ${t} / ${e} 段回忆`:`共 ${e} 段回忆，勾选后可以一起取下`,N.manageDelete.disabled=t===0,N.manageDelete.textContent=t>0?`取下所选 (${t})`:"取下所选",N.manageSelectAll.disabled=e===0,N.manageSelectAll.textContent=e>0&&t===e?"取消全选":"全选"}function N_(){for(const t of[...L.manageSelection])Gn(t)||L.manageSelection.delete(t);if(N.manageList.replaceChildren(),L.photos.length===0){const t=document.createElement("p");t.className="manage-empty",t.textContent="树上的回忆星都被取下来了，重新添加一段回忆吧。",N.manageList.append(t),ju();return}const e=document.createDocumentFragment();for(const t of L.photos){const n=document.createElement("label");n.className="manage-item",n.dataset.photoId=t.id;const i=document.createElement("input");i.type="checkbox",i.className="manage-check",i.checked=L.manageSelection.has(t.id),i.setAttribute("aria-label",`选择：${t.caption||"我们的回忆"}`);const s=document.createElement("span");s.className="manage-thumb";const r=document.createElement("img");r.src=t.src,r.alt="",r.loading="lazy",r.decoding="async",s.append(r);const o=document.createElement("span");o.className="manage-badge",o.textContent=t.kind==="video"?"视频":"照片",s.append(o);const a=document.createElement("span");a.className="manage-copy";const l=document.createElement("strong");l.textContent=t.caption||"我们的回忆";const c=document.createElement("small");c.textContent=t.kind==="video"?"视频回忆":"照片回忆",a.append(l,c),n.append(i,s,a),n.classList.toggle("is-selected",i.checked),e.append(n)}N.manageList.append(e),ju()}function F_(){L.entranceOpen||(L.lightboxPhotoId&&Cs({restoreFocus:!1}),L.manageOpen=!0,L.manageSelection.clear(),N_(),N.manageModal.classList.add("is-open"),N.manageModal.setAttribute("aria-hidden","false"),lr(),$i(),window.requestAnimationFrame(()=>{N.manageClose.focus({preventScroll:!0})}))}function tr({restoreFocus:e=!0}={}){L.manageOpen&&(L.manageOpen=!1,L.manageSelection.clear(),N.manageModal.classList.remove("is-open"),N.manageModal.setAttribute("aria-hidden","true"),lr(),e&&N.btnManage&&document.contains(N.btnManage)&&N.btnManage.focus({preventScroll:!0}))}function O_(){const e=new Set(L.manageSelection);if(e.size===0)return;L.lightboxPhotoId&&Cs({restoreFocus:!1});for(const i of e){const s=Gn(i);s&&(s.sample||L_(i).catch(()=>{}),s.videoUrl&&(URL.revokeObjectURL(s.videoUrl),s.videoUrl=null))}L.photos=L.photos.filter(i=>!e.has(i.id)),L.stationCount=Ug(L.photos,L.stationCount),L.manageSelection.clear(),L.selectedPhotoId&&e.has(L.selectedPhotoId)&&(L.selectedPhotoId=null,se.setSelectedPhoto(null),$l());let t=gn(L.activeStation,0,L.stationCount-1);if(ba(L.photos,L.stationCount)[t]===0){const i=Ng(L.photos,L.stationCount,t);t=i>=0?i:0}Rc({focusStation:t,animated:!0}),tr({restoreFocus:!0}),rn(`已取下 ${e.size} 段回忆`)}function B_(e){N.entranceError.textContent=e,N.entranceError.classList.remove("is-hidden")}function jl(){N.entranceError.classList.add("is-hidden"),N.entranceError.textContent=""}function qs(e){const t=N.enterCamera.querySelector("span");N.enterCamera.disabled=e,N.enterBrowse.disabled=e,N.enterCamera.classList.toggle("is-busy",e),N.enterCamera.setAttribute("aria-busy",e?"true":"false"),t&&(t.textContent=e?"正在打开摄像头…":"开启手势 · 进入星海")}function Cc(){L.entranceOpen&&(L.entranceOpen=!1,N.entrance.classList.add("is-closed"),N.entrance.setAttribute("aria-hidden","true"),document.body.classList.remove("entrance-open"),document.body.classList.add("ui-reveal"),window.setTimeout(()=>{N.entrance.hidden=!0},900),lr(),cT())}function kd(){return L.cameraPhase==="requesting"||L.cameraPhase==="loading"}async function dT(){if(L.lastCameraStart="entrance",L.cameraPhase==="active"){Cc();return}if(!(kd()||!On)){jl(),qs(!0);try{await On.start()}catch(e){L.entranceOpen&&B_(R_(e)),qs(!1)}}}async function $u(){if(L.lastCameraStart="panel",!(kd()||L.cameraPhase==="active"||!On))try{await On.start()}catch(e){L.cameraPhase!=="error"&&Ku("error",e)}}const pT={idle:N.cameraIdle,loading:N.cameraLoading,live:N.cameraLive,error:N.cameraError};function Fr(e,t={}){N.cameraPanel.dataset.state=e;for(const[n,i]of Object.entries(pT))i.classList.toggle("is-hidden",n!==e);e==="loading"&&(t.title&&(N.cameraLoadingTitle.textContent=t.title),t.text&&(N.cameraLoadingText.textContent=t.text))}function $l(){if(!(L.cameraPhase==="active"&&!L.entranceOpen&&!L.lightboxPhotoId)){N.gestureSelection.classList.add("is-hidden");return}N.gestureSelection.classList.remove("is-hidden");const t=L.selectedPhotoId?Gn(L.selectedPhotoId):null,n=L.photos.length===0;if(t){N.gestureThumb.hidden=!1,N.gestureThumb.getAttribute("src")!==t.src&&(N.gestureThumb.src=t.src),N.gestureThumb.alt="";const s=`已标记 · ${t.kind==="video"?"视频 · ":""}${t.caption||"我们的回忆"}`;N.gestureSelectionLabel.textContent!==s&&(N.gestureSelectionLabel.textContent=s);const r=t.kind==="video"?"比个 OK 播放这段视频":"比个 OK 打开这张照片";N.gestureSelectionHint.textContent!==r&&(N.gestureSelectionHint.textContent=r)}else{N.gestureThumb.hidden=!0,N.gestureSelectionLabel.textContent!=="手势后台运行中"&&(N.gestureSelectionLabel.textContent="手势后台运行中");const s=n?"先点右上角「添加回忆」，再用手势打开":"把想看的回忆星移到画面中央";N.gestureSelectionHint.textContent!==s&&(N.gestureSelectionHint.textContent=s)}}function mT(){if(!se)return;if(!(L.cameraPhase==="active"&&!L.entranceOpen&&!L.lightboxPhotoId)){L.selectedPhotoId!==null&&(L.selectedPhotoId=null,se.setSelectedPhoto(null)),$l();return}const t=se.pickCenteredPhoto({currentId:L.selectedPhotoId});t!==L.selectedPhotoId&&(L.selectedPhotoId=t,se.setSelectedPhoto(t)),$l()}function Xo(e){const t=!!e;N.cameraPanel.classList.toggle("is-background",t),N.cameraPanel.setAttribute("aria-hidden","false"),N.cameraPanel.setAttribute("aria-label",t?"摄像头预览，手势在后台识别":"摄像头手势控制"),document.body.classList.toggle("gesture-background",t),t||(L.selectedPhotoId!==null&&(L.selectedPhotoId=null,se&&se.setSelectedPhoto(null)),$l())}function gT(){if(L.cameraPhase!=="active"||L.entranceOpen||L.lightboxPhotoId)return;const e=Gn(L.selectedPhotoId);if(!e){rn(L.photos.length===0?"先点右上角「添加回忆」，把第一颗回忆星挂上去":"先把想看的回忆星移到画面中央，再比 OK");return}Hd(e.id,{fromGesture:!0})}function Hr(e){let t="idle",n="伸出手掌，开始互动";e.hasHand?e.mode==="ok"?(t="ok",n="OK · 正在打开标记的回忆"):e.mode==="zoom-in"?(t="zoom-in",n="一根手指 · 正在放大"):e.mode==="zoom-out"?(t="zoom-out",n="握拳 · 正在缩小"):e.mode==="rotate"?(t="rotate",n=L.lightboxPhotoId?e.twoFinger?"观看中 · 双指左右挥动退出":"观看中 · 左右移动照片":"左右移动 · 转动星夜"):e.mode==="pan"?(t="pan",n=L.lightboxPhotoId?"观看中 · 上下移动照片":"上下移动 · 移动画面"):e.pointerActive?n=L.lightboxPhotoId?"观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出":"左右移动转动 · 上下移动画面":n="左右移动转动 · 握拳缩小":e.hadHand&&(n="把手放回画面里"),N.cameraLive.dataset.gesture=t,n!==L.gestureLabel&&(L.gestureLabel=n,N.camStatus.textContent=n)}function Ku(e,t){if(L.cameraPhase=e,e==="requesting"){Xo(!1),Fr("loading",{title:"正在唤醒摄像头…",text:"请在浏览器弹窗中允许使用摄像头"}),L.entranceOpen&&(jl(),qs(!0));return}if(e==="loading"){Xo(!1),Fr("loading",{title:"正在准备手势识别…",text:"第一次打开会加载手势模型，请稍等片刻"}),L.entranceOpen&&qs(!0);return}if(e==="active"){L.cameraError=null,Fr("live"),Xo(!0),qs(!1),Hr({hasHand:!1,hadHand:!1,mode:"idle"}),L.entranceOpen&&(jl(),Cc()),rn(L.photos.length===0?"手势已在后台运行 · 先点右上角「添加回忆」":"手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开");return}if(e==="error"){const n=R_(t);L.cameraError=n,N.cameraErrorText.textContent=n,Xo(!1),Fr("error"),qs(!1),L.entranceOpen?B_(n):rn(n,4600);return}e==="stopped"&&(Xo(!1),Fr("idle"),qs(!1),Hr({hasHand:!1,hadHand:!1,mode:"idle"}))}function $i(){L.gestureRotationAccum=0,L.gestureRotationSign=0}function P0(e){if(L.manageOpen){$i(),Hr(e);return}if(L.lightboxPhotoId){const t=L.lightboxZoom>1.0001;e.hasHand&&e.waveTriggered?(L.gestureCooldownUntil=performance.now()+lT,Cs()):e.hasHand&&(e.mode==="zoom-in"||e.mode==="zoom-out")?k_(e.zoom):e.hasHand&&t&&!e.twoFinger&&e.mode==="rotate"&&e.rotate!==0?Zu(-e.rotate/C_.rotateSensitivity,0):e.hasHand&&t&&e.mode==="pan"&&e.pan!==0&&Zu(0,e.pan),$i(),Hr(e);return}if((!e.hasHand||e.resetting||e.paused||performance.now()<L.gestureCooldownUntil)&&$i(),!e.hasHand||performance.now()<L.gestureCooldownUntil){Hr(e);return}!L.entranceOpen&&e.hasHand?e.okTriggered?($i(),gT()):e.mode==="rotate"?e.rotate!==0&&($i(),se.rotateBy(e.rotate)):e.mode==="pan"&&e.pan!==0?($i(),se.panByNormalized(e.pan,1)):e.mode==="pan"?$i():e.zoom!==1&&(e.mode==="zoom-in"||e.mode==="zoom-out")&&se.zoomBy(e.zoom):(!e.hasHand||L.entranceOpen)&&$i(),Hr(e)}async function _T(){L.photos=[],L.stationCount=Pg;const e=await sT();for(const t of e){if(L.photos.length>=ea)break;if(!t||!t.src||L.photos.some(o=>o.id===t.id))continue;let n;try{n=await Rf(t.src)}catch{continue}const i=t.kind==="video"?"video":"photo",s={id:t.id,src:t.src,caption:Pf(t.caption||"")||"我们的回忆",sample:!1,kind:i,station:t.station,placement:t.placement,createdAt:t.createdAt||Date.now(),image:n};i==="video"&&t.videoBlob instanceof Blob&&(s.videoBlob=t.videoBlob);const r=gE(s,L.photos,L.stationCount);r&&(L.photos.push(r.photo),L.stationCount=r.stationCount)}}function Rc({focusStation:e=null,animated:t=!0}={}){se.applyPhotos(L.photos,L.stationCount,{focusStation:e,immediate:!t,preserveStation:!0}),I_()}async function zd(e){if(!e||e.sample)return!0;try{return await oT({id:e.id,caption:e.caption,src:e.src,kind:e.kind==="video"?"video":"photo",station:e.station,placement:e.placement,videoBlob:e.kind==="video"?e.videoBlob:null,createdAt:e.createdAt}),!0}catch{return!1}}async function Vd(e){const t=Array.from(e||[]);if(t.length===0)return;if(L.uploadBusy){rn("正在把回忆藏进星星，稍等一下…");return}const n=t.filter(d=>Db(d));if(n.length===0){rn("这些文件不是图片或视频，换 JPG / PNG / WebP / MP4 / WebM 试试。");return}const i=Math.max(0,ea-L.photos.length);if(i===0){rn(`星海里已经藏满 ${ea} 段回忆啦，点开一颗星星可以把它取下来。`,4600);return}L.uploadBusy=!0,L.persistFailed=!1,N.btnUpload.disabled=!0;let s=n,r=0;s.length>i&&(r=s.length-i,s=s.slice(0,i));const o=[];let a=0,l="";for(const d of s){if(L.photos.length>=ea){r+=1;continue}try{const f=await Bb(d),g=await Rf(f.src),_=Ig(L.photos,L.stationCount);if(!_){r+=1;continue}const m={id:Ub("memory"),src:f.src,caption:f.caption,sample:!1,kind:f.kind==="video"?"video":"photo",station:_.station,createdAt:f.createdAt,image:g};m.kind==="video"&&(m.videoBlob=f.videoBlob),L.photos.push(m),L.stationCount=_.stationCount,o.push(m),await zd(m)||(L.persistFailed=!0)}catch(f){a+=1,!l&&f?.message&&(l=f.message)}}if(L.uploadBusy=!1,N.btnUpload.disabled=!1,o.length===0){l?rn(`${l}。试试 JPG / PNG / WebP / MP4 / WebM 格式。`,4600):rn("这些回忆没有添加成功，再试一次吧。");return}L.lightboxPhotoId&&Cs(),L.entranceOpen&&(jl(),Cc()),Rc({focusStation:o[0].station,animated:!0});const c=o.map(d=>d.id);se.launchPhotoMeteors(c,{startDelay:.3,stagger:c.length>8?.14:.22});const h=[];a>0&&h.push(`${a} 项读取失败${l?`（${l}）`:""}`),r>0&&h.push(`${r} 项超出容量未添加`),L.persistFailed&&h.push("浏览器没有保存成功，刷新后需要重新添加");let u=o.length===1?"流星划过 · 回忆正落进星星里":`流星划过 · ${o.length} 段回忆正落进星星里`;h.length>0&&(u+=`（${h.join("，")}）`),rn(u,4600)}function cr(){if(window.clearTimeout(As),As=null,!Kr)return;const e=Gn(Kr);if(Kr=null,!e)return;const t=(N.lightboxCaption.value.trim()||"我们的回忆").slice(0,Cu);e.caption=t,L.lightboxPhotoId===e.id&&(N.lightboxCaption.value=t,N.lightboxImg.alt=t,e.kind==="video"&&N.lightboxVideo.setAttribute("aria-label",t||"视频")),se&&se.syncPhotoCards(L.photos,L.stationCount),e.sample||zd(e).then(n=>{n||rn("标题改好了，但浏览器没有保存成功。",3e3)})}function Pc(){const e=L.lightboxZoom,t=e>1.0001;if(t&&N.lightboxViewport){const{width:i,height:s}=N.lightboxViewport.getBoundingClientRect(),r=Math.max(0,i*(e-1)/2),o=Math.max(0,s*(e-1)/2);L.lightboxPanX=gn(L.lightboxPanX,-r,r),L.lightboxPanY=gn(L.lightboxPanY,-o,o)}else L.lightboxPanX=0,L.lightboxPanY=0;const n=t?`translate3d(${L.lightboxPanX.toFixed(2)}px, ${L.lightboxPanY.toFixed(2)}px, 0) scale(${e})`:"";N.lightboxImg&&(N.lightboxImg.style.transform=n),N.lightboxVideo&&(N.lightboxVideo.style.transform=n),N.lightboxViewport?.classList.toggle("is-zoomed",t)}function Lc(){L.lightboxZoom=1,L.lightboxPanX=0,L.lightboxPanY=0,L.lightboxDrag=null,N.lightboxViewport?.classList.remove("is-panning"),Pc()}function k_(e){!L.lightboxPhotoId||!Number.isFinite(e)||e<=0||(L.lightboxZoom=gn(L.lightboxZoom*e,1,aT),Pc())}function Zu(e,t){if(!L.lightboxPhotoId||L.lightboxZoom<=1.0001||!Number.isFinite(e)||!Number.isFinite(t))return;const n=N.lightboxViewport?.getBoundingClientRect();n&&(L.lightboxPanX+=e*n.width,L.lightboxPanY+=t*n.height,Pc())}function vT(e){if(!(!L.lightboxPhotoId||L.lightboxZoom<=1.0001)&&!(e.pointerType==="mouse"&&e.button!==0)){L.lightboxDrag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,panX:L.lightboxPanX,panY:L.lightboxPanY},N.lightboxViewport?.classList.add("is-panning");try{N.lightboxImg.setPointerCapture(e.pointerId)}catch{}e.preventDefault()}}function xT(e){const t=L.lightboxDrag;!t||t.pointerId!==e.pointerId||(L.lightboxPanX=t.panX+e.clientX-t.startX,L.lightboxPanY=t.panY+e.clientY-t.startY,Pc(),e.preventDefault())}function L0(e){const t=L.lightboxDrag;if(!(!t||t.pointerId!==e.pointerId)){L.lightboxDrag=null,N.lightboxViewport?.classList.remove("is-panning");try{N.lightboxImg.releasePointerCapture(e.pointerId)}catch{}}}function z_(){if(!L.lightboxPhotoId)return;const e=Gn(L.lightboxPhotoId);if(!e)return;const t=L.photos.findIndex(i=>i.id===e.id);N.lightboxCount.textContent=`${t+1} / ${L.photos.length}`,N.lightboxStation.textContent=e.kind==="video"?"视频回忆":"照片回忆";const n=L.photos.length<=1;N.lightboxPrev.disabled=n,N.lightboxNext.disabled=n}function Ic({clearSource:e=!1}={}){const t=N.lightboxVideo;t&&(t.pause(),e&&(t.getAttribute("src")&&(t.removeAttribute("src"),t.removeAttribute("poster"),t.load()),t.dataset.photoId="",t.hidden=!0))}function Ju(e){N.lightboxVideo.hidden=!0,N.lightboxImg.hidden=!1,N.lightboxImg.src!==e.src&&(N.lightboxImg.src=e.src),N.lightboxImg.alt=e.caption||"视频封面"}async function yT(e){const t=++L.lightboxVideoToken;Ic({clearSource:!0}),N.lightboxImg.hidden=!0,N.lightboxVideo.hidden=!1,N.lightboxVideo.dataset.photoId=e.id,N.lightboxVideo.poster=e.src;try{let n=e.videoBlob;if(n instanceof Blob||(n=await rT(e.id),n instanceof Blob&&(e.videoBlob=n)),t!==L.lightboxVideoToken||L.lightboxPhotoId!==e.id)return;if(!(n instanceof Blob)){Ju(e),rn("这段视频的文件没有找到，只能先看封面。",3600);return}e.videoUrl||(e.videoUrl=URL.createObjectURL(n)),N.lightboxVideo.src=e.videoUrl,N.lightboxVideo.load();const i=N.lightboxVideo.play?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{t===L.lightboxVideoToken&&L.lightboxPhotoId===e.id&&(Ju(e),rn("这段视频暂时无法播放，只能看到封面。",3600))}}function V_(){if(!L.lightboxPhotoId)return;const e=Gn(L.lightboxPhotoId);e&&(e.kind==="video"?(N.lightbox.setAttribute("aria-label","查看视频"),N.lightboxVideo.setAttribute("aria-label",e.caption||"视频"),yT(e)):(L.lightboxVideoToken+=1,Ic({clearSource:!0}),N.lightbox.setAttribute("aria-label","查看照片"),N.lightboxVideo.setAttribute("aria-label","视频"),N.lightboxImg.hidden=!1,N.lightboxImg.src!==e.src&&(N.lightboxImg.src=e.src),N.lightboxImg.alt=e.caption||"照片"),N.lightboxCaption.value=e.caption||"我们的回忆",N.lightboxCaption.title="点击可以修改回忆标题",z_())}function Hd(e,{fromGesture:t=!1}={}){!Gn(e)||L.entranceOpen||(L.manageOpen&&tr({restoreFocus:!1}),cr(),L.lightboxPhotoId=e,Lc(),L.lightboxReturnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,V_(),window.clearTimeout(Qs),N.lightbox.classList.toggle("from-gesture",t),N.lightbox.classList.add("is-open"),t&&(Qs=window.setTimeout(()=>{N.lightbox.classList.remove("from-gesture"),Qs=null},700)),N.lightbox.setAttribute("aria-hidden","false"),lr(),cn(),window.requestAnimationFrame(()=>{N.lightboxClose.focus({preventScroll:!0})}))}function Cs({restoreFocus:e=!0,skipCaption:t=!1}={}){if(L.lightboxPhotoId){if(t||cr(),window.clearTimeout(As),As=null,Kr=null,L.lightboxPhotoId=null,L.lightboxVideoToken+=1,Lc(),Ic({clearSource:!0}),N.lightboxImg.hidden=!1,window.clearTimeout(Qs),Qs=null,N.lightbox.classList.remove("is-open","from-gesture"),N.lightbox.setAttribute("aria-hidden","true"),document.activeElement===N.lightboxCaption&&N.lightboxCaption.blur(),lr(),e&&L.lightboxReturnFocus&&document.contains(L.lightboxReturnFocus)){const n=L.lightboxReturnFocus;typeof n.focus=="function"&&n.focus({preventScroll:!0})}L.lightboxReturnFocus=null}}function Sa(e){if(!L.lightboxPhotoId)return;cr();const t=L.photos.findIndex(i=>i.id===L.lightboxPhotoId);if(t<0||L.photos.length===0)return;const n=(t+e+L.photos.length)%L.photos.length;L.lightboxPhotoId=L.photos[n].id,Lc(),V_(),N.lightboxCaption.blur(),Gn(L.lightboxPhotoId)?.kind==="video"&&N.lightboxClose.focus({preventScroll:!0})}function H_(){const e=L.lightboxPhotoId;if(!e)return;const t=Gn(e);if(!t)return;window.clearTimeout(As),As=null,Kr=null,L.photos=L.photos.filter(s=>s.id!==e),t.sample||L_(e).catch(()=>{}),L.stationCount=Ug(L.photos,L.stationCount),L.lightboxPhotoId=null,L.lightboxVideoToken+=1,Lc(),Ic({clearSource:!0}),t.videoUrl&&(URL.revokeObjectURL(t.videoUrl),t.videoUrl=null),window.clearTimeout(Qs),Qs=null,N.lightbox.classList.remove("is-open","from-gesture"),N.lightbox.setAttribute("aria-hidden","true"),document.activeElement===N.lightboxCaption&&N.lightboxCaption.blur(),lr();let n=gn(L.activeStation,0,L.stationCount-1);if(ba(L.photos,L.stationCount)[n]===0){const s=Ng(L.photos,L.stationCount,n);n=s>=0?s:0}Rc({focusStation:n,animated:!0}),rn(L.photos.length===0?"回忆已取下，可以随时添上新的回忆星":"这段回忆已从星星里取回")}function MT(){const e=Gn(L.lightboxPhotoId);e&&(Kr=e.id,window.clearTimeout(As),As=window.setTimeout(()=>cr(),420))}function ST(e){e.key==="Enter"&&(e.preventDefault(),N.lightboxCaption.blur(),cr())}function bT(){N.prevStation.addEventListener("click",()=>{se.rotateBy(ql),cn()}),N.nextStation.addEventListener("click",()=>{se.rotateBy(-ql),cn()}),N.zoomOut.addEventListener("click",()=>{se.zoomBy(1/1.16),cn()}),N.zoomIn.addEventListener("click",()=>{se.zoomBy(1.16),cn()}),N.zoomReadout.addEventListener("click",()=>{se.resetZoom(),cn()}),N.btnUpload.addEventListener("click",()=>{N.fileInput.click()}),N.fileInput.addEventListener("change",()=>{const e=N.fileInput.files;e&&e.length>0&&Vd(e),N.fileInput.value=""}),N.enterCamera.addEventListener("click",dT),N.enterBrowse.addEventListener("click",()=>{kd()||Cc()}),N.startCamera.addEventListener("click",$u),N.retryCamera.addEventListener("click",$u),N.stopCamera.addEventListener("click",()=>On?.stop()),N.gestureSelectionStop.addEventListener("click",()=>On?.stop()),N.dismissCameraError.addEventListener("click",()=>{L.cameraPhase="idle",L.cameraError=null,Fr("idle")}),N.btnManage.addEventListener("click",F_),N.manageClose.addEventListener("click",()=>tr()),N.manageCancel.addEventListener("click",()=>tr()),N.manageDelete.addEventListener("click",O_),N.manageSelectAll.addEventListener("click",()=>{const e=L.photos.length>0&&L.manageSelection.size===L.photos.length;L.manageSelection=e?new Set:new Set(L.photos.map(t=>t.id)),N_()}),N.manageList.addEventListener("change",e=>{const t=e.target instanceof HTMLElement?e.target.closest(".manage-check"):null;if(!t)return;const n=t.closest(".manage-item"),i=n?.dataset.photoId;i&&(t.checked?L.manageSelection.add(i):L.manageSelection.delete(i),n.classList.toggle("is-selected",t.checked),ju())}),N.manageModal.addEventListener("click",e=>{e.target===N.manageModal&&tr()}),N.btnFullscreen.addEventListener("click",G_),document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;N.btnFullscreen.title=e?"退出全屏":"全屏",N.btnFullscreen.setAttribute("aria-label",e?"退出全屏":"切换全屏")}),N.lightboxClose.addEventListener("click",()=>Cs()),N.lightboxPrev.addEventListener("click",()=>Sa(-1)),N.lightboxNext.addEventListener("click",()=>Sa(1)),N.lightboxDelete.addEventListener("click",H_),N.lightboxCaption.addEventListener("input",MT),N.lightboxCaption.addEventListener("keydown",ST),N.lightboxCaption.addEventListener("blur",cr),N.lightboxImg.addEventListener("pointerdown",vT),N.lightboxImg.addEventListener("pointermove",xT),N.lightboxImg.addEventListener("pointerup",L0),N.lightboxImg.addEventListener("pointercancel",L0),N.lightboxVideo.addEventListener("error",()=>{if(!N.lightboxVideo.getAttribute("src")||N.lightboxVideo.hidden)return;const e=Gn(L.lightboxPhotoId);!e||e.kind!=="video"||(L.lightboxVideoToken+=1,Ju(e),rn("这段视频在当前浏览器里播放不了，只能看到封面。",3600))}),N.lightbox.addEventListener("click",e=>{e.target===N.lightbox&&Cs()}),N.stage.addEventListener("pointerdown",cn,!0),N.stage.addEventListener("wheel",cn,{capture:!0,passive:!0}),window.addEventListener("keydown",ET),window.addEventListener("dragenter",TT),window.addEventListener("dragover",AT),window.addEventListener("dragleave",CT),window.addEventListener("drop",RT),window.addEventListener("beforeunload",()=>On?.stop())}function ET(e){const t=e.target,n=t instanceof HTMLElement&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable||t===N.lightboxVideo);if(L.manageOpen){e.key==="Escape"&&(e.preventDefault(),tr());return}if(L.lightboxPhotoId){if(e.key==="Escape"){e.preventDefault(),Cs();return}if(n)return;if(e.key==="c"||e.key==="C"){if(e.repeat)return;L.cameraPhase==="active"&&On?.stop();return}e.key==="ArrowLeft"?(e.preventDefault(),Sa(-1)):e.key==="ArrowRight"&&(e.preventDefault(),Sa(1));return}if(!(L.entranceOpen||n)&&!(e.ctrlKey||e.metaKey||e.altKey))if(e.key==="ArrowLeft")e.preventDefault(),se.rotateBy(ql),cn();else if(e.key==="ArrowRight")e.preventDefault(),se.rotateBy(-ql),cn();else if(e.key==="+"||e.key==="="){if(e.repeat)return;e.preventDefault(),se.zoomBy(1.16),cn()}else if(e.key==="-"||e.key==="_"){if(e.repeat)return;e.preventDefault(),se.zoomBy(1/1.16),cn()}else if(e.key==="ArrowUp")e.preventDefault(),se.panByWorld(-.38),cn();else if(e.key==="ArrowDown")e.preventDefault(),se.panByWorld(.38),cn();else if(e.key==="0")wT();else if(e.key==="u"||e.key==="U")e.repeat||N.fileInput.click();else if(e.key==="c"||e.key==="C"){if(e.repeat)return;L.cameraPhase==="active"?On?.stop():$u()}else(e.key==="f"||e.key==="F")&&(e.repeat||G_())}function wT(){se.resetZoom(),cn()}async function G_(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{rn("当前浏览器没有允许进入全屏。")}}function Gd(e){const t=e.dataTransfer?.types;return!!t&&Array.from(t).includes("Files")}function TT(e){Gd(e)&&(e.preventDefault(),ra+=1,document.body.classList.add("is-dragging"))}function AT(e){Gd(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="copy"))}function CT(e){Gd(e)&&(ra=Math.max(0,ra-1),ra===0&&document.body.classList.remove("is-dragging"))}function RT(e){e.dataTransfer&&(e.preventDefault(),ra=0,document.body.classList.remove("is-dragging"),e.dataTransfer.files&&e.dataTransfer.files.length>0&&Vd(e.dataTransfer.files))}function PT(e){console.error(e),N.boot&&(N.boot.classList.add("is-done"),N.boot.hidden=!0),N.fatal.classList.remove("is-hidden"),e&&/webgl|context/i.test(String(e.message))&&(N.fatalText.textContent="这个浏览器无法启动 3D 场景。请换用较新的 Edge、Chrome 或 Safari，并确认已开启硬件加速。")}function LT(){if(C0)return;C0=!0;let e=performance.now();const t=n=>{window.requestAnimationFrame(t);const i=Math.min(.05,Math.max(0,(n-e)/1e3));e=n,On?.update(n),se.update(i,n/1e3,n),se.render(),mT()};window.requestAnimationFrame(t)}async function IT(){await _T();const e=L.stationCount;se=new bE(N.stage,{onStationChange:hT,onPhotoClick:fT,onPhotoMove:R0,onZoomChange:uT}),On=new eT({video:N.camVideo,canvas:N.camCanvas,onFrame:P0,onPhase:Ku,onVideoSize:(t,n)=>{N.camMedia.style.aspectRatio=`${t} / ${n}`},onError:t=>{Ku("error",t)}}),On.setPreviewEnabled(!1),bT(),L.stationCount=e,se.applyPhotos(L.photos,e,{focusStation:0,immediate:!0,preserveStation:!1}),L.activeStation=se.stationIndex,L.stationCount=se.stationCount,L.uiStationCount=0,U_(L.stationCount,L.activeStation),D_(se.targetScale),lr(),LT(),window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{N.boot.classList.add("is-done"),window.setTimeout(()=>{N.boot.hidden=!0},900)})}),L.debug&&(window.__xmas={stage:se,camera:On,state:L,dom:N,refreshPhotos:Rc,handleFiles:Vd,openLightbox:Hd,closeLightbox:Cs,navigateLightbox:Sa,removeCurrentPhoto:H_,finalizeCaption:cr,openManageModal:F_,closeManageModal:tr,deleteSelectedPhotos:O_,zoomLightboxBy:k_,panLightboxByNormalized:Zu,handleGestureFrame:P0,handlePhotoMove:R0})}IT().catch(PT);
